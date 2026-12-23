import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { asJson } from "effect/http-api/HttpApiSchema";
import {
  AccessDeniedException,
  AddRegionRequest,
  AddRegionResponse,
  AttachCustomerManagedPolicyReferenceToPermissionSetRequest,
  AttachManagedPolicyToPermissionSetRequest,
  ConflictException,
  CreateAccountAssignmentRequest,
  CreateAccountAssignmentResponse,
  CreateApplicationAssignmentRequest,
  CreateApplicationRequest,
  CreateApplicationResponse,
  CreateInstanceAccessControlAttributeConfigurationRequest,
  CreateInstanceRequest,
  CreateInstanceResponse,
  CreatePermissionSetRequest,
  CreatePermissionSetResponse,
  CreateTrustedTokenIssuerRequest,
  CreateTrustedTokenIssuerResponse,
  DeleteAccountAssignmentRequest,
  DeleteAccountAssignmentResponse,
  DeleteApplicationAccessScopeRequest,
  DeleteApplicationAssignmentRequest,
  DeleteApplicationAuthenticationMethodRequest,
  DeleteApplicationGrantRequest,
  DeleteApplicationRequest,
  DeleteInlinePolicyFromPermissionSetRequest,
  DeleteInstanceAccessControlAttributeConfigurationRequest,
  DeleteInstanceRequest,
  DeletePermissionSetRequest,
  DeletePermissionsBoundaryFromPermissionSetRequest,
  DeleteTrustedTokenIssuerRequest,
  DescribeAccountAssignmentCreationStatusRequest,
  DescribeAccountAssignmentCreationStatusResponse,
  DescribeAccountAssignmentDeletionStatusRequest,
  DescribeAccountAssignmentDeletionStatusResponse,
  DescribeApplicationAssignmentRequest,
  DescribeApplicationAssignmentResponse,
  DescribeApplicationProviderRequest,
  DescribeApplicationProviderResponse,
  DescribeApplicationRequest,
  DescribeApplicationResponse,
  DescribeInstanceAccessControlAttributeConfigurationRequest,
  DescribeInstanceAccessControlAttributeConfigurationResponse,
  DescribeInstanceRequest,
  DescribeInstanceResponse,
  DescribePermissionSetProvisioningStatusRequest,
  DescribePermissionSetProvisioningStatusResponse,
  DescribePermissionSetRequest,
  DescribePermissionSetResponse,
  DescribeRegionRequest,
  DescribeRegionResponse,
  DescribeTrustedTokenIssuerRequest,
  DescribeTrustedTokenIssuerResponse,
  DetachCustomerManagedPolicyReferenceFromPermissionSetRequest,
  DetachManagedPolicyFromPermissionSetRequest,
  GetApplicationAccessScopeRequest,
  GetApplicationAccessScopeResponse,
  GetApplicationAssignmentConfigurationRequest,
  GetApplicationAssignmentConfigurationResponse,
  GetApplicationAuthenticationMethodRequest,
  GetApplicationAuthenticationMethodResponse,
  GetApplicationGrantRequest,
  GetApplicationGrantResponse,
  GetApplicationSessionConfigurationRequest,
  GetApplicationSessionConfigurationResponse,
  GetInlinePolicyForPermissionSetRequest,
  GetInlinePolicyForPermissionSetResponse,
  GetPermissionsBoundaryForPermissionSetRequest,
  GetPermissionsBoundaryForPermissionSetResponse,
  InternalServerException,
  ListAccountAssignmentCreationStatusRequest,
  ListAccountAssignmentCreationStatusResponse,
  ListAccountAssignmentDeletionStatusRequest,
  ListAccountAssignmentDeletionStatusResponse,
  ListAccountAssignmentsForPrincipalRequest,
  ListAccountAssignmentsForPrincipalResponse,
  ListAccountAssignmentsRequest,
  ListAccountAssignmentsResponse,
  ListAccountsForProvisionedPermissionSetRequest,
  ListAccountsForProvisionedPermissionSetResponse,
  ListApplicationAccessScopesRequest,
  ListApplicationAccessScopesResponse,
  ListApplicationAssignmentsForPrincipalRequest,
  ListApplicationAssignmentsForPrincipalResponse,
  ListApplicationAssignmentsRequest,
  ListApplicationAssignmentsResponse,
  ListApplicationAuthenticationMethodsRequest,
  ListApplicationAuthenticationMethodsResponse,
  ListApplicationGrantsRequest,
  ListApplicationGrantsResponse,
  ListApplicationProvidersRequest,
  ListApplicationProvidersResponse,
  ListApplicationsRequest,
  ListApplicationsResponse,
  ListCustomerManagedPolicyReferencesInPermissionSetRequest,
  ListCustomerManagedPolicyReferencesInPermissionSetResponse,
  ListInstancesRequest,
  ListInstancesResponse,
  ListManagedPoliciesInPermissionSetRequest,
  ListManagedPoliciesInPermissionSetResponse,
  ListPermissionSetProvisioningStatusRequest,
  ListPermissionSetProvisioningStatusResponse,
  ListPermissionSetsProvisionedToAccountRequest,
  ListPermissionSetsProvisionedToAccountResponse,
  ListPermissionSetsRequest,
  ListPermissionSetsResponse,
  ListRegionsRequest,
  ListRegionsResponse,
  ListTagsForResourceRequest,
  ListTagsForResourceResponse,
  ListTrustedTokenIssuersRequest,
  ListTrustedTokenIssuersResponse,
  ProvisionPermissionSetRequest,
  ProvisionPermissionSetResponse,
  PutApplicationAccessScopeRequest,
  PutApplicationAssignmentConfigurationRequest,
  PutApplicationAuthenticationMethodRequest,
  PutApplicationGrantRequest,
  PutApplicationSessionConfigurationRequest,
  PutInlinePolicyToPermissionSetRequest,
  PutPermissionsBoundaryToPermissionSetRequest,
  RemoveRegionRequest,
  RemoveRegionResponse,
  ResourceNotFoundException,
  ServiceQuotaExceededException,
  TagResourceRequest,
  ThrottlingException,
  UntagResourceRequest,
  UpdateApplicationRequest,
  UpdateInstanceAccessControlAttributeConfigurationRequest,
  UpdateInstanceRequest,
  UpdatePermissionSetRequest,
  UpdateTrustedTokenIssuerRequest,
  ValidationException,
} from "./schemas.js";

export const ssoAdminService: AwsServiceDefinition = {
  service: "com.amazonaws.ssoadmin#SWBExternalService",
  version: "2020-07-20",
  protocol: "awsJson1_1",
  signingName: "sso",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://sso.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://sso.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://sso.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://sso.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://sso.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://sso.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://sso-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://sso.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://sso-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://sso-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://sso-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://sso-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://sso-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://sso.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://sso.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://sso.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://sso.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://sso.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://sso.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://sso-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://sso-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://sso-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://sso-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://sso-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://sso-fips.{region}.api.amazonwebservices.eu",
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

const ssoAdminErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const ssoAdminErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const ssoAdminErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const ssoAdminErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const ssoAdminErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: ThrottlingException,
};

const ssoAdminErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: InternalServerException,
};

const ssoAdminErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const addRegionOperation = () =>
  ({
    name: "AddRegion",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SWBExternalService.AddRegion",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: AddRegionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AddRegionRequest,
    output: AddRegionResponse,
    errors: [
      ssoAdminErrorValidationException,
      ssoAdminErrorServiceQuotaExceededException,
      ssoAdminErrorAccessDeniedException,
      ssoAdminErrorConflictException,
      ssoAdminErrorThrottlingException,
      ssoAdminErrorInternalServerException,
    ],
  }) as const;

const attachCustomerManagedPolicyReferenceToPermissionSetOperation = () =>
  ({
    name: "AttachCustomerManagedPolicyReferenceToPermissionSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "SWBExternalService.AttachCustomerManagedPolicyReferenceToPermissionSet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: AttachCustomerManagedPolicyReferenceToPermissionSetRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AttachCustomerManagedPolicyReferenceToPermissionSetRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssoAdminErrorValidationException,
      ssoAdminErrorServiceQuotaExceededException,
      ssoAdminErrorAccessDeniedException,
      ssoAdminErrorResourceNotFoundException,
      ssoAdminErrorConflictException,
      ssoAdminErrorThrottlingException,
      ssoAdminErrorInternalServerException,
    ],
  }) as const;

const attachManagedPolicyToPermissionSetOperation = () =>
  ({
    name: "AttachManagedPolicyToPermissionSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SWBExternalService.AttachManagedPolicyToPermissionSet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: AttachManagedPolicyToPermissionSetRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AttachManagedPolicyToPermissionSetRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssoAdminErrorValidationException,
      ssoAdminErrorServiceQuotaExceededException,
      ssoAdminErrorAccessDeniedException,
      ssoAdminErrorResourceNotFoundException,
      ssoAdminErrorConflictException,
      ssoAdminErrorThrottlingException,
      ssoAdminErrorInternalServerException,
    ],
  }) as const;

const createAccountAssignmentOperation = () =>
  ({
    name: "CreateAccountAssignment",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SWBExternalService.CreateAccountAssignment",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateAccountAssignmentRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateAccountAssignmentRequest,
    output: CreateAccountAssignmentResponse,
    errors: [
      ssoAdminErrorValidationException,
      ssoAdminErrorServiceQuotaExceededException,
      ssoAdminErrorAccessDeniedException,
      ssoAdminErrorResourceNotFoundException,
      ssoAdminErrorConflictException,
      ssoAdminErrorThrottlingException,
      ssoAdminErrorInternalServerException,
    ],
  }) as const;

const createApplicationOperation = () =>
  ({
    name: "CreateApplication",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SWBExternalService.CreateApplication",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: CreateApplicationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateApplicationRequest,
    output: CreateApplicationResponse,
    errors: [
      ssoAdminErrorValidationException,
      ssoAdminErrorServiceQuotaExceededException,
      ssoAdminErrorAccessDeniedException,
      ssoAdminErrorResourceNotFoundException,
      ssoAdminErrorConflictException,
      ssoAdminErrorThrottlingException,
      ssoAdminErrorInternalServerException,
    ],
  }) as const;

const createApplicationAssignmentOperation = () =>
  ({
    name: "CreateApplicationAssignment",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SWBExternalService.CreateApplicationAssignment",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateApplicationAssignmentRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateApplicationAssignmentRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssoAdminErrorValidationException,
      ssoAdminErrorServiceQuotaExceededException,
      ssoAdminErrorAccessDeniedException,
      ssoAdminErrorResourceNotFoundException,
      ssoAdminErrorConflictException,
      ssoAdminErrorThrottlingException,
      ssoAdminErrorInternalServerException,
    ],
  }) as const;

const createInstanceOperation = () =>
  ({
    name: "CreateInstance",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SWBExternalService.CreateInstance",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: CreateInstanceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateInstanceRequest,
    output: CreateInstanceResponse,
    errors: [
      ssoAdminErrorValidationException,
      ssoAdminErrorServiceQuotaExceededException,
      ssoAdminErrorAccessDeniedException,
      ssoAdminErrorConflictException,
      ssoAdminErrorThrottlingException,
      ssoAdminErrorInternalServerException,
    ],
  }) as const;

const createInstanceAccessControlAttributeConfigurationOperation = () =>
  ({
    name: "CreateInstanceAccessControlAttributeConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "SWBExternalService.CreateInstanceAccessControlAttributeConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateInstanceAccessControlAttributeConfigurationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateInstanceAccessControlAttributeConfigurationRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssoAdminErrorValidationException,
      ssoAdminErrorAccessDeniedException,
      ssoAdminErrorResourceNotFoundException,
      ssoAdminErrorConflictException,
      ssoAdminErrorThrottlingException,
      ssoAdminErrorInternalServerException,
    ],
  }) as const;

const createPermissionSetOperation = () =>
  ({
    name: "CreatePermissionSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SWBExternalService.CreatePermissionSet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreatePermissionSetRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreatePermissionSetRequest,
    output: CreatePermissionSetResponse,
    errors: [
      ssoAdminErrorValidationException,
      ssoAdminErrorServiceQuotaExceededException,
      ssoAdminErrorAccessDeniedException,
      ssoAdminErrorResourceNotFoundException,
      ssoAdminErrorConflictException,
      ssoAdminErrorThrottlingException,
      ssoAdminErrorInternalServerException,
    ],
  }) as const;

const createTrustedTokenIssuerOperation = () =>
  ({
    name: "CreateTrustedTokenIssuer",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SWBExternalService.CreateTrustedTokenIssuer",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: CreateTrustedTokenIssuerRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateTrustedTokenIssuerRequest,
    output: CreateTrustedTokenIssuerResponse,
    errors: [
      ssoAdminErrorValidationException,
      ssoAdminErrorServiceQuotaExceededException,
      ssoAdminErrorAccessDeniedException,
      ssoAdminErrorConflictException,
      ssoAdminErrorThrottlingException,
      ssoAdminErrorInternalServerException,
    ],
  }) as const;

const deleteAccountAssignmentOperation = () =>
  ({
    name: "DeleteAccountAssignment",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SWBExternalService.DeleteAccountAssignment",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteAccountAssignmentRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteAccountAssignmentRequest,
    output: DeleteAccountAssignmentResponse,
    errors: [
      ssoAdminErrorValidationException,
      ssoAdminErrorAccessDeniedException,
      ssoAdminErrorResourceNotFoundException,
      ssoAdminErrorConflictException,
      ssoAdminErrorThrottlingException,
      ssoAdminErrorInternalServerException,
    ],
  }) as const;

const deleteApplicationOperation = () =>
  ({
    name: "DeleteApplication",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SWBExternalService.DeleteApplication",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteApplicationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteApplicationRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssoAdminErrorValidationException,
      ssoAdminErrorAccessDeniedException,
      ssoAdminErrorResourceNotFoundException,
      ssoAdminErrorConflictException,
      ssoAdminErrorThrottlingException,
      ssoAdminErrorInternalServerException,
    ],
  }) as const;

const deleteApplicationAccessScopeOperation = () =>
  ({
    name: "DeleteApplicationAccessScope",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SWBExternalService.DeleteApplicationAccessScope",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteApplicationAccessScopeRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteApplicationAccessScopeRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssoAdminErrorValidationException,
      ssoAdminErrorAccessDeniedException,
      ssoAdminErrorResourceNotFoundException,
      ssoAdminErrorConflictException,
      ssoAdminErrorThrottlingException,
      ssoAdminErrorInternalServerException,
    ],
  }) as const;

const deleteApplicationAssignmentOperation = () =>
  ({
    name: "DeleteApplicationAssignment",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SWBExternalService.DeleteApplicationAssignment",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteApplicationAssignmentRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteApplicationAssignmentRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssoAdminErrorValidationException,
      ssoAdminErrorAccessDeniedException,
      ssoAdminErrorResourceNotFoundException,
      ssoAdminErrorConflictException,
      ssoAdminErrorThrottlingException,
      ssoAdminErrorInternalServerException,
    ],
  }) as const;

const deleteApplicationAuthenticationMethodOperation = () =>
  ({
    name: "DeleteApplicationAuthenticationMethod",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "SWBExternalService.DeleteApplicationAuthenticationMethod",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteApplicationAuthenticationMethodRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteApplicationAuthenticationMethodRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssoAdminErrorValidationException,
      ssoAdminErrorAccessDeniedException,
      ssoAdminErrorResourceNotFoundException,
      ssoAdminErrorConflictException,
      ssoAdminErrorThrottlingException,
      ssoAdminErrorInternalServerException,
    ],
  }) as const;

const deleteApplicationGrantOperation = () =>
  ({
    name: "DeleteApplicationGrant",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SWBExternalService.DeleteApplicationGrant",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteApplicationGrantRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteApplicationGrantRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssoAdminErrorValidationException,
      ssoAdminErrorAccessDeniedException,
      ssoAdminErrorResourceNotFoundException,
      ssoAdminErrorConflictException,
      ssoAdminErrorThrottlingException,
      ssoAdminErrorInternalServerException,
    ],
  }) as const;

const deleteInlinePolicyFromPermissionSetOperation = () =>
  ({
    name: "DeleteInlinePolicyFromPermissionSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SWBExternalService.DeleteInlinePolicyFromPermissionSet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteInlinePolicyFromPermissionSetRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteInlinePolicyFromPermissionSetRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssoAdminErrorValidationException,
      ssoAdminErrorAccessDeniedException,
      ssoAdminErrorResourceNotFoundException,
      ssoAdminErrorConflictException,
      ssoAdminErrorThrottlingException,
      ssoAdminErrorInternalServerException,
    ],
  }) as const;

const deleteInstanceOperation = () =>
  ({
    name: "DeleteInstance",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SWBExternalService.DeleteInstance",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteInstanceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteInstanceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssoAdminErrorValidationException,
      ssoAdminErrorAccessDeniedException,
      ssoAdminErrorConflictException,
      ssoAdminErrorThrottlingException,
      ssoAdminErrorInternalServerException,
    ],
  }) as const;

const deleteInstanceAccessControlAttributeConfigurationOperation = () =>
  ({
    name: "DeleteInstanceAccessControlAttributeConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "SWBExternalService.DeleteInstanceAccessControlAttributeConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteInstanceAccessControlAttributeConfigurationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteInstanceAccessControlAttributeConfigurationRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssoAdminErrorValidationException,
      ssoAdminErrorAccessDeniedException,
      ssoAdminErrorResourceNotFoundException,
      ssoAdminErrorConflictException,
      ssoAdminErrorThrottlingException,
      ssoAdminErrorInternalServerException,
    ],
  }) as const;

const deletePermissionSetOperation = () =>
  ({
    name: "DeletePermissionSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SWBExternalService.DeletePermissionSet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeletePermissionSetRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeletePermissionSetRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssoAdminErrorValidationException,
      ssoAdminErrorAccessDeniedException,
      ssoAdminErrorResourceNotFoundException,
      ssoAdminErrorConflictException,
      ssoAdminErrorThrottlingException,
      ssoAdminErrorInternalServerException,
    ],
  }) as const;

const deletePermissionsBoundaryFromPermissionSetOperation = () =>
  ({
    name: "DeletePermissionsBoundaryFromPermissionSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "SWBExternalService.DeletePermissionsBoundaryFromPermissionSet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeletePermissionsBoundaryFromPermissionSetRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeletePermissionsBoundaryFromPermissionSetRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssoAdminErrorValidationException,
      ssoAdminErrorAccessDeniedException,
      ssoAdminErrorResourceNotFoundException,
      ssoAdminErrorConflictException,
      ssoAdminErrorThrottlingException,
      ssoAdminErrorInternalServerException,
    ],
  }) as const;

const deleteTrustedTokenIssuerOperation = () =>
  ({
    name: "DeleteTrustedTokenIssuer",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SWBExternalService.DeleteTrustedTokenIssuer",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteTrustedTokenIssuerRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteTrustedTokenIssuerRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssoAdminErrorValidationException,
      ssoAdminErrorAccessDeniedException,
      ssoAdminErrorResourceNotFoundException,
      ssoAdminErrorConflictException,
      ssoAdminErrorThrottlingException,
      ssoAdminErrorInternalServerException,
    ],
  }) as const;

const describeAccountAssignmentCreationStatusOperation = () =>
  ({
    name: "DescribeAccountAssignmentCreationStatus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "SWBExternalService.DescribeAccountAssignmentCreationStatus",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeAccountAssignmentCreationStatusRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeAccountAssignmentCreationStatusRequest,
    output: DescribeAccountAssignmentCreationStatusResponse,
    errors: [
      ssoAdminErrorValidationException,
      ssoAdminErrorAccessDeniedException,
      ssoAdminErrorResourceNotFoundException,
      ssoAdminErrorThrottlingException,
      ssoAdminErrorInternalServerException,
    ],
  }) as const;

const describeAccountAssignmentDeletionStatusOperation = () =>
  ({
    name: "DescribeAccountAssignmentDeletionStatus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "SWBExternalService.DescribeAccountAssignmentDeletionStatus",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeAccountAssignmentDeletionStatusRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeAccountAssignmentDeletionStatusRequest,
    output: DescribeAccountAssignmentDeletionStatusResponse,
    errors: [
      ssoAdminErrorValidationException,
      ssoAdminErrorAccessDeniedException,
      ssoAdminErrorResourceNotFoundException,
      ssoAdminErrorThrottlingException,
      ssoAdminErrorInternalServerException,
    ],
  }) as const;

const describeApplicationOperation = () =>
  ({
    name: "DescribeApplication",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SWBExternalService.DescribeApplication",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeApplicationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeApplicationRequest,
    output: DescribeApplicationResponse,
    errors: [
      ssoAdminErrorValidationException,
      ssoAdminErrorAccessDeniedException,
      ssoAdminErrorResourceNotFoundException,
      ssoAdminErrorThrottlingException,
      ssoAdminErrorInternalServerException,
    ],
  }) as const;

const describeApplicationAssignmentOperation = () =>
  ({
    name: "DescribeApplicationAssignment",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SWBExternalService.DescribeApplicationAssignment",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeApplicationAssignmentRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeApplicationAssignmentRequest,
    output: DescribeApplicationAssignmentResponse,
    errors: [
      ssoAdminErrorValidationException,
      ssoAdminErrorAccessDeniedException,
      ssoAdminErrorResourceNotFoundException,
      ssoAdminErrorThrottlingException,
      ssoAdminErrorInternalServerException,
    ],
  }) as const;

const describeApplicationProviderOperation = () =>
  ({
    name: "DescribeApplicationProvider",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SWBExternalService.DescribeApplicationProvider",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeApplicationProviderRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeApplicationProviderRequest,
    output: DescribeApplicationProviderResponse,
    errors: [
      ssoAdminErrorValidationException,
      ssoAdminErrorAccessDeniedException,
      ssoAdminErrorResourceNotFoundException,
      ssoAdminErrorThrottlingException,
      ssoAdminErrorInternalServerException,
    ],
  }) as const;

const describeInstanceOperation = () =>
  ({
    name: "DescribeInstance",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SWBExternalService.DescribeInstance",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeInstanceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeInstanceRequest,
    output: DescribeInstanceResponse,
    errors: [
      ssoAdminErrorValidationException,
      ssoAdminErrorAccessDeniedException,
      ssoAdminErrorThrottlingException,
      ssoAdminErrorInternalServerException,
    ],
  }) as const;

const describeInstanceAccessControlAttributeConfigurationOperation = () =>
  ({
    name: "DescribeInstanceAccessControlAttributeConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "SWBExternalService.DescribeInstanceAccessControlAttributeConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeInstanceAccessControlAttributeConfigurationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeInstanceAccessControlAttributeConfigurationRequest,
    output: DescribeInstanceAccessControlAttributeConfigurationResponse,
    errors: [
      ssoAdminErrorValidationException,
      ssoAdminErrorAccessDeniedException,
      ssoAdminErrorResourceNotFoundException,
      ssoAdminErrorThrottlingException,
      ssoAdminErrorInternalServerException,
    ],
  }) as const;

const describePermissionSetOperation = () =>
  ({
    name: "DescribePermissionSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SWBExternalService.DescribePermissionSet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribePermissionSetRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribePermissionSetRequest,
    output: DescribePermissionSetResponse,
    errors: [
      ssoAdminErrorValidationException,
      ssoAdminErrorAccessDeniedException,
      ssoAdminErrorResourceNotFoundException,
      ssoAdminErrorThrottlingException,
      ssoAdminErrorInternalServerException,
    ],
  }) as const;

const describePermissionSetProvisioningStatusOperation = () =>
  ({
    name: "DescribePermissionSetProvisioningStatus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "SWBExternalService.DescribePermissionSetProvisioningStatus",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribePermissionSetProvisioningStatusRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribePermissionSetProvisioningStatusRequest,
    output: DescribePermissionSetProvisioningStatusResponse,
    errors: [
      ssoAdminErrorValidationException,
      ssoAdminErrorAccessDeniedException,
      ssoAdminErrorResourceNotFoundException,
      ssoAdminErrorThrottlingException,
      ssoAdminErrorInternalServerException,
    ],
  }) as const;

const describeRegionOperation = () =>
  ({
    name: "DescribeRegion",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SWBExternalService.DescribeRegion",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeRegionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeRegionRequest,
    output: DescribeRegionResponse,
    errors: [
      ssoAdminErrorValidationException,
      ssoAdminErrorAccessDeniedException,
      ssoAdminErrorResourceNotFoundException,
      ssoAdminErrorThrottlingException,
      ssoAdminErrorInternalServerException,
    ],
  }) as const;

const describeTrustedTokenIssuerOperation = () =>
  ({
    name: "DescribeTrustedTokenIssuer",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SWBExternalService.DescribeTrustedTokenIssuer",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeTrustedTokenIssuerRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeTrustedTokenIssuerRequest,
    output: DescribeTrustedTokenIssuerResponse,
    errors: [
      ssoAdminErrorValidationException,
      ssoAdminErrorAccessDeniedException,
      ssoAdminErrorResourceNotFoundException,
      ssoAdminErrorThrottlingException,
      ssoAdminErrorInternalServerException,
    ],
  }) as const;

const detachCustomerManagedPolicyReferenceFromPermissionSetOperation = () =>
  ({
    name: "DetachCustomerManagedPolicyReferenceFromPermissionSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "SWBExternalService.DetachCustomerManagedPolicyReferenceFromPermissionSet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload:
        DetachCustomerManagedPolicyReferenceFromPermissionSetRequest.pipe(
          asJson({
            contentType: "application/x-amz-json-1.1",
          }),
        ),
    },
    input: DetachCustomerManagedPolicyReferenceFromPermissionSetRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssoAdminErrorValidationException,
      ssoAdminErrorAccessDeniedException,
      ssoAdminErrorResourceNotFoundException,
      ssoAdminErrorConflictException,
      ssoAdminErrorThrottlingException,
      ssoAdminErrorInternalServerException,
    ],
  }) as const;

const detachManagedPolicyFromPermissionSetOperation = () =>
  ({
    name: "DetachManagedPolicyFromPermissionSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SWBExternalService.DetachManagedPolicyFromPermissionSet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DetachManagedPolicyFromPermissionSetRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DetachManagedPolicyFromPermissionSetRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssoAdminErrorValidationException,
      ssoAdminErrorAccessDeniedException,
      ssoAdminErrorResourceNotFoundException,
      ssoAdminErrorConflictException,
      ssoAdminErrorThrottlingException,
      ssoAdminErrorInternalServerException,
    ],
  }) as const;

const getApplicationAccessScopeOperation = () =>
  ({
    name: "GetApplicationAccessScope",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SWBExternalService.GetApplicationAccessScope",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetApplicationAccessScopeRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetApplicationAccessScopeRequest,
    output: GetApplicationAccessScopeResponse,
    errors: [
      ssoAdminErrorValidationException,
      ssoAdminErrorAccessDeniedException,
      ssoAdminErrorResourceNotFoundException,
      ssoAdminErrorThrottlingException,
      ssoAdminErrorInternalServerException,
    ],
  }) as const;

const getApplicationAssignmentConfigurationOperation = () =>
  ({
    name: "GetApplicationAssignmentConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "SWBExternalService.GetApplicationAssignmentConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetApplicationAssignmentConfigurationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetApplicationAssignmentConfigurationRequest,
    output: GetApplicationAssignmentConfigurationResponse,
    errors: [
      ssoAdminErrorValidationException,
      ssoAdminErrorAccessDeniedException,
      ssoAdminErrorResourceNotFoundException,
      ssoAdminErrorThrottlingException,
      ssoAdminErrorInternalServerException,
    ],
  }) as const;

const getApplicationAuthenticationMethodOperation = () =>
  ({
    name: "GetApplicationAuthenticationMethod",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SWBExternalService.GetApplicationAuthenticationMethod",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetApplicationAuthenticationMethodRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetApplicationAuthenticationMethodRequest,
    output: GetApplicationAuthenticationMethodResponse,
    errors: [
      ssoAdminErrorValidationException,
      ssoAdminErrorAccessDeniedException,
      ssoAdminErrorResourceNotFoundException,
      ssoAdminErrorThrottlingException,
      ssoAdminErrorInternalServerException,
    ],
  }) as const;

const getApplicationGrantOperation = () =>
  ({
    name: "GetApplicationGrant",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SWBExternalService.GetApplicationGrant",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetApplicationGrantRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetApplicationGrantRequest,
    output: GetApplicationGrantResponse,
    errors: [
      ssoAdminErrorValidationException,
      ssoAdminErrorAccessDeniedException,
      ssoAdminErrorResourceNotFoundException,
      ssoAdminErrorThrottlingException,
      ssoAdminErrorInternalServerException,
    ],
  }) as const;

const getApplicationSessionConfigurationOperation = () =>
  ({
    name: "GetApplicationSessionConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SWBExternalService.GetApplicationSessionConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetApplicationSessionConfigurationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetApplicationSessionConfigurationRequest,
    output: GetApplicationSessionConfigurationResponse,
    errors: [
      ssoAdminErrorValidationException,
      ssoAdminErrorAccessDeniedException,
      ssoAdminErrorResourceNotFoundException,
      ssoAdminErrorThrottlingException,
      ssoAdminErrorInternalServerException,
    ],
  }) as const;

const getInlinePolicyForPermissionSetOperation = () =>
  ({
    name: "GetInlinePolicyForPermissionSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SWBExternalService.GetInlinePolicyForPermissionSet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetInlinePolicyForPermissionSetRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetInlinePolicyForPermissionSetRequest,
    output: GetInlinePolicyForPermissionSetResponse,
    errors: [
      ssoAdminErrorValidationException,
      ssoAdminErrorAccessDeniedException,
      ssoAdminErrorResourceNotFoundException,
      ssoAdminErrorThrottlingException,
      ssoAdminErrorInternalServerException,
    ],
  }) as const;

const getPermissionsBoundaryForPermissionSetOperation = () =>
  ({
    name: "GetPermissionsBoundaryForPermissionSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "SWBExternalService.GetPermissionsBoundaryForPermissionSet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetPermissionsBoundaryForPermissionSetRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetPermissionsBoundaryForPermissionSetRequest,
    output: GetPermissionsBoundaryForPermissionSetResponse,
    errors: [
      ssoAdminErrorValidationException,
      ssoAdminErrorAccessDeniedException,
      ssoAdminErrorResourceNotFoundException,
      ssoAdminErrorThrottlingException,
      ssoAdminErrorInternalServerException,
    ],
  }) as const;

const listAccountAssignmentCreationStatusOperation = () =>
  ({
    name: "ListAccountAssignmentCreationStatus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SWBExternalService.ListAccountAssignmentCreationStatus",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListAccountAssignmentCreationStatusRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListAccountAssignmentCreationStatusRequest,
    output: ListAccountAssignmentCreationStatusResponse,
    errors: [
      ssoAdminErrorValidationException,
      ssoAdminErrorAccessDeniedException,
      ssoAdminErrorResourceNotFoundException,
      ssoAdminErrorThrottlingException,
      ssoAdminErrorInternalServerException,
    ],
  }) as const;

const listAccountAssignmentDeletionStatusOperation = () =>
  ({
    name: "ListAccountAssignmentDeletionStatus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SWBExternalService.ListAccountAssignmentDeletionStatus",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListAccountAssignmentDeletionStatusRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListAccountAssignmentDeletionStatusRequest,
    output: ListAccountAssignmentDeletionStatusResponse,
    errors: [
      ssoAdminErrorValidationException,
      ssoAdminErrorAccessDeniedException,
      ssoAdminErrorResourceNotFoundException,
      ssoAdminErrorThrottlingException,
      ssoAdminErrorInternalServerException,
    ],
  }) as const;

const listAccountAssignmentsOperation = () =>
  ({
    name: "ListAccountAssignments",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SWBExternalService.ListAccountAssignments",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListAccountAssignmentsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListAccountAssignmentsRequest,
    output: ListAccountAssignmentsResponse,
    errors: [
      ssoAdminErrorValidationException,
      ssoAdminErrorAccessDeniedException,
      ssoAdminErrorResourceNotFoundException,
      ssoAdminErrorThrottlingException,
      ssoAdminErrorInternalServerException,
    ],
  }) as const;

const listAccountAssignmentsForPrincipalOperation = () =>
  ({
    name: "ListAccountAssignmentsForPrincipal",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SWBExternalService.ListAccountAssignmentsForPrincipal",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListAccountAssignmentsForPrincipalRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListAccountAssignmentsForPrincipalRequest,
    output: ListAccountAssignmentsForPrincipalResponse,
    errors: [
      ssoAdminErrorValidationException,
      ssoAdminErrorAccessDeniedException,
      ssoAdminErrorResourceNotFoundException,
      ssoAdminErrorThrottlingException,
      ssoAdminErrorInternalServerException,
    ],
  }) as const;

const listAccountsForProvisionedPermissionSetOperation = () =>
  ({
    name: "ListAccountsForProvisionedPermissionSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "SWBExternalService.ListAccountsForProvisionedPermissionSet",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListAccountsForProvisionedPermissionSetRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListAccountsForProvisionedPermissionSetRequest,
    output: ListAccountsForProvisionedPermissionSetResponse,
    errors: [
      ssoAdminErrorValidationException,
      ssoAdminErrorAccessDeniedException,
      ssoAdminErrorResourceNotFoundException,
      ssoAdminErrorThrottlingException,
      ssoAdminErrorInternalServerException,
    ],
  }) as const;

const listApplicationAccessScopesOperation = () =>
  ({
    name: "ListApplicationAccessScopes",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SWBExternalService.ListApplicationAccessScopes",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListApplicationAccessScopesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListApplicationAccessScopesRequest,
    output: ListApplicationAccessScopesResponse,
    errors: [
      ssoAdminErrorValidationException,
      ssoAdminErrorAccessDeniedException,
      ssoAdminErrorResourceNotFoundException,
      ssoAdminErrorThrottlingException,
      ssoAdminErrorInternalServerException,
    ],
  }) as const;

const listApplicationAssignmentsOperation = () =>
  ({
    name: "ListApplicationAssignments",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SWBExternalService.ListApplicationAssignments",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListApplicationAssignmentsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListApplicationAssignmentsRequest,
    output: ListApplicationAssignmentsResponse,
    errors: [
      ssoAdminErrorValidationException,
      ssoAdminErrorAccessDeniedException,
      ssoAdminErrorResourceNotFoundException,
      ssoAdminErrorThrottlingException,
      ssoAdminErrorInternalServerException,
    ],
  }) as const;

const listApplicationAssignmentsForPrincipalOperation = () =>
  ({
    name: "ListApplicationAssignmentsForPrincipal",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "SWBExternalService.ListApplicationAssignmentsForPrincipal",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListApplicationAssignmentsForPrincipalRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListApplicationAssignmentsForPrincipalRequest,
    output: ListApplicationAssignmentsForPrincipalResponse,
    errors: [
      ssoAdminErrorValidationException,
      ssoAdminErrorAccessDeniedException,
      ssoAdminErrorResourceNotFoundException,
      ssoAdminErrorThrottlingException,
      ssoAdminErrorInternalServerException,
    ],
  }) as const;

const listApplicationAuthenticationMethodsOperation = () =>
  ({
    name: "ListApplicationAuthenticationMethods",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SWBExternalService.ListApplicationAuthenticationMethods",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListApplicationAuthenticationMethodsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListApplicationAuthenticationMethodsRequest,
    output: ListApplicationAuthenticationMethodsResponse,
    errors: [
      ssoAdminErrorValidationException,
      ssoAdminErrorAccessDeniedException,
      ssoAdminErrorResourceNotFoundException,
      ssoAdminErrorThrottlingException,
      ssoAdminErrorInternalServerException,
    ],
  }) as const;

const listApplicationGrantsOperation = () =>
  ({
    name: "ListApplicationGrants",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SWBExternalService.ListApplicationGrants",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListApplicationGrantsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListApplicationGrantsRequest,
    output: ListApplicationGrantsResponse,
    errors: [
      ssoAdminErrorValidationException,
      ssoAdminErrorAccessDeniedException,
      ssoAdminErrorResourceNotFoundException,
      ssoAdminErrorThrottlingException,
      ssoAdminErrorInternalServerException,
    ],
  }) as const;

const listApplicationProvidersOperation = () =>
  ({
    name: "ListApplicationProviders",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SWBExternalService.ListApplicationProviders",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListApplicationProvidersRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListApplicationProvidersRequest,
    output: ListApplicationProvidersResponse,
    errors: [
      ssoAdminErrorValidationException,
      ssoAdminErrorAccessDeniedException,
      ssoAdminErrorThrottlingException,
      ssoAdminErrorInternalServerException,
    ],
  }) as const;

const listApplicationsOperation = () =>
  ({
    name: "ListApplications",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SWBExternalService.ListApplications",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListApplicationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListApplicationsRequest,
    output: ListApplicationsResponse,
    errors: [
      ssoAdminErrorValidationException,
      ssoAdminErrorAccessDeniedException,
      ssoAdminErrorThrottlingException,
      ssoAdminErrorInternalServerException,
    ],
  }) as const;

const listCustomerManagedPolicyReferencesInPermissionSetOperation = () =>
  ({
    name: "ListCustomerManagedPolicyReferencesInPermissionSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "SWBExternalService.ListCustomerManagedPolicyReferencesInPermissionSet",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListCustomerManagedPolicyReferencesInPermissionSetRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListCustomerManagedPolicyReferencesInPermissionSetRequest,
    output: ListCustomerManagedPolicyReferencesInPermissionSetResponse,
    errors: [
      ssoAdminErrorValidationException,
      ssoAdminErrorAccessDeniedException,
      ssoAdminErrorResourceNotFoundException,
      ssoAdminErrorThrottlingException,
      ssoAdminErrorInternalServerException,
    ],
  }) as const;

const listInstancesOperation = () =>
  ({
    name: "ListInstances",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SWBExternalService.ListInstances",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListInstancesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListInstancesRequest,
    output: ListInstancesResponse,
    errors: [
      ssoAdminErrorValidationException,
      ssoAdminErrorAccessDeniedException,
      ssoAdminErrorThrottlingException,
      ssoAdminErrorInternalServerException,
    ],
  }) as const;

const listManagedPoliciesInPermissionSetOperation = () =>
  ({
    name: "ListManagedPoliciesInPermissionSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SWBExternalService.ListManagedPoliciesInPermissionSet",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListManagedPoliciesInPermissionSetRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListManagedPoliciesInPermissionSetRequest,
    output: ListManagedPoliciesInPermissionSetResponse,
    errors: [
      ssoAdminErrorValidationException,
      ssoAdminErrorAccessDeniedException,
      ssoAdminErrorResourceNotFoundException,
      ssoAdminErrorThrottlingException,
      ssoAdminErrorInternalServerException,
    ],
  }) as const;

const listPermissionSetProvisioningStatusOperation = () =>
  ({
    name: "ListPermissionSetProvisioningStatus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SWBExternalService.ListPermissionSetProvisioningStatus",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListPermissionSetProvisioningStatusRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListPermissionSetProvisioningStatusRequest,
    output: ListPermissionSetProvisioningStatusResponse,
    errors: [
      ssoAdminErrorValidationException,
      ssoAdminErrorAccessDeniedException,
      ssoAdminErrorResourceNotFoundException,
      ssoAdminErrorThrottlingException,
      ssoAdminErrorInternalServerException,
    ],
  }) as const;

const listPermissionSetsOperation = () =>
  ({
    name: "ListPermissionSets",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SWBExternalService.ListPermissionSets",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListPermissionSetsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListPermissionSetsRequest,
    output: ListPermissionSetsResponse,
    errors: [
      ssoAdminErrorValidationException,
      ssoAdminErrorAccessDeniedException,
      ssoAdminErrorResourceNotFoundException,
      ssoAdminErrorThrottlingException,
      ssoAdminErrorInternalServerException,
    ],
  }) as const;

const listPermissionSetsProvisionedToAccountOperation = () =>
  ({
    name: "ListPermissionSetsProvisionedToAccount",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "SWBExternalService.ListPermissionSetsProvisionedToAccount",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListPermissionSetsProvisionedToAccountRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListPermissionSetsProvisionedToAccountRequest,
    output: ListPermissionSetsProvisionedToAccountResponse,
    errors: [
      ssoAdminErrorValidationException,
      ssoAdminErrorAccessDeniedException,
      ssoAdminErrorResourceNotFoundException,
      ssoAdminErrorThrottlingException,
      ssoAdminErrorInternalServerException,
    ],
  }) as const;

const listRegionsOperation = () =>
  ({
    name: "ListRegions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SWBExternalService.ListRegions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListRegionsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListRegionsRequest,
    output: ListRegionsResponse,
    errors: [
      ssoAdminErrorValidationException,
      ssoAdminErrorAccessDeniedException,
      ssoAdminErrorThrottlingException,
      ssoAdminErrorInternalServerException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SWBExternalService.ListTagsForResource",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListTagsForResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponse,
    errors: [
      ssoAdminErrorValidationException,
      ssoAdminErrorAccessDeniedException,
      ssoAdminErrorResourceNotFoundException,
      ssoAdminErrorThrottlingException,
      ssoAdminErrorInternalServerException,
    ],
  }) as const;

const listTrustedTokenIssuersOperation = () =>
  ({
    name: "ListTrustedTokenIssuers",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SWBExternalService.ListTrustedTokenIssuers",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListTrustedTokenIssuersRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListTrustedTokenIssuersRequest,
    output: ListTrustedTokenIssuersResponse,
    errors: [
      ssoAdminErrorValidationException,
      ssoAdminErrorAccessDeniedException,
      ssoAdminErrorThrottlingException,
      ssoAdminErrorInternalServerException,
    ],
  }) as const;

const provisionPermissionSetOperation = () =>
  ({
    name: "ProvisionPermissionSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SWBExternalService.ProvisionPermissionSet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: ProvisionPermissionSetRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ProvisionPermissionSetRequest,
    output: ProvisionPermissionSetResponse,
    errors: [
      ssoAdminErrorValidationException,
      ssoAdminErrorAccessDeniedException,
      ssoAdminErrorResourceNotFoundException,
      ssoAdminErrorConflictException,
      ssoAdminErrorThrottlingException,
      ssoAdminErrorInternalServerException,
    ],
  }) as const;

const putApplicationAccessScopeOperation = () =>
  ({
    name: "PutApplicationAccessScope",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SWBExternalService.PutApplicationAccessScope",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: PutApplicationAccessScopeRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PutApplicationAccessScopeRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssoAdminErrorValidationException,
      ssoAdminErrorAccessDeniedException,
      ssoAdminErrorResourceNotFoundException,
      ssoAdminErrorConflictException,
      ssoAdminErrorThrottlingException,
      ssoAdminErrorInternalServerException,
    ],
  }) as const;

const putApplicationAssignmentConfigurationOperation = () =>
  ({
    name: "PutApplicationAssignmentConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "SWBExternalService.PutApplicationAssignmentConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: PutApplicationAssignmentConfigurationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PutApplicationAssignmentConfigurationRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssoAdminErrorValidationException,
      ssoAdminErrorAccessDeniedException,
      ssoAdminErrorResourceNotFoundException,
      ssoAdminErrorConflictException,
      ssoAdminErrorThrottlingException,
      ssoAdminErrorInternalServerException,
    ],
  }) as const;

const putApplicationAuthenticationMethodOperation = () =>
  ({
    name: "PutApplicationAuthenticationMethod",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SWBExternalService.PutApplicationAuthenticationMethod",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: PutApplicationAuthenticationMethodRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PutApplicationAuthenticationMethodRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssoAdminErrorValidationException,
      ssoAdminErrorAccessDeniedException,
      ssoAdminErrorResourceNotFoundException,
      ssoAdminErrorConflictException,
      ssoAdminErrorThrottlingException,
      ssoAdminErrorInternalServerException,
    ],
  }) as const;

const putApplicationGrantOperation = () =>
  ({
    name: "PutApplicationGrant",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SWBExternalService.PutApplicationGrant",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: PutApplicationGrantRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PutApplicationGrantRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssoAdminErrorValidationException,
      ssoAdminErrorAccessDeniedException,
      ssoAdminErrorResourceNotFoundException,
      ssoAdminErrorConflictException,
      ssoAdminErrorThrottlingException,
      ssoAdminErrorInternalServerException,
    ],
  }) as const;

const putApplicationSessionConfigurationOperation = () =>
  ({
    name: "PutApplicationSessionConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SWBExternalService.PutApplicationSessionConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: PutApplicationSessionConfigurationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PutApplicationSessionConfigurationRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssoAdminErrorValidationException,
      ssoAdminErrorAccessDeniedException,
      ssoAdminErrorResourceNotFoundException,
      ssoAdminErrorConflictException,
      ssoAdminErrorThrottlingException,
      ssoAdminErrorInternalServerException,
    ],
  }) as const;

const putInlinePolicyToPermissionSetOperation = () =>
  ({
    name: "PutInlinePolicyToPermissionSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SWBExternalService.PutInlinePolicyToPermissionSet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: PutInlinePolicyToPermissionSetRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PutInlinePolicyToPermissionSetRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssoAdminErrorValidationException,
      ssoAdminErrorServiceQuotaExceededException,
      ssoAdminErrorAccessDeniedException,
      ssoAdminErrorResourceNotFoundException,
      ssoAdminErrorConflictException,
      ssoAdminErrorThrottlingException,
      ssoAdminErrorInternalServerException,
    ],
  }) as const;

const putPermissionsBoundaryToPermissionSetOperation = () =>
  ({
    name: "PutPermissionsBoundaryToPermissionSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "SWBExternalService.PutPermissionsBoundaryToPermissionSet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: PutPermissionsBoundaryToPermissionSetRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PutPermissionsBoundaryToPermissionSetRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssoAdminErrorValidationException,
      ssoAdminErrorAccessDeniedException,
      ssoAdminErrorResourceNotFoundException,
      ssoAdminErrorConflictException,
      ssoAdminErrorThrottlingException,
      ssoAdminErrorInternalServerException,
    ],
  }) as const;

const removeRegionOperation = () =>
  ({
    name: "RemoveRegion",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SWBExternalService.RemoveRegion",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: RemoveRegionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: RemoveRegionRequest,
    output: RemoveRegionResponse,
    errors: [
      ssoAdminErrorValidationException,
      ssoAdminErrorAccessDeniedException,
      ssoAdminErrorResourceNotFoundException,
      ssoAdminErrorConflictException,
      ssoAdminErrorThrottlingException,
      ssoAdminErrorInternalServerException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SWBExternalService.TagResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: TagResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: TagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssoAdminErrorValidationException,
      ssoAdminErrorServiceQuotaExceededException,
      ssoAdminErrorAccessDeniedException,
      ssoAdminErrorResourceNotFoundException,
      ssoAdminErrorConflictException,
      ssoAdminErrorThrottlingException,
      ssoAdminErrorInternalServerException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SWBExternalService.UntagResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UntagResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UntagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssoAdminErrorValidationException,
      ssoAdminErrorAccessDeniedException,
      ssoAdminErrorResourceNotFoundException,
      ssoAdminErrorConflictException,
      ssoAdminErrorThrottlingException,
      ssoAdminErrorInternalServerException,
    ],
  }) as const;

const updateApplicationOperation = () =>
  ({
    name: "UpdateApplication",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SWBExternalService.UpdateApplication",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateApplicationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateApplicationRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssoAdminErrorValidationException,
      ssoAdminErrorAccessDeniedException,
      ssoAdminErrorResourceNotFoundException,
      ssoAdminErrorConflictException,
      ssoAdminErrorThrottlingException,
      ssoAdminErrorInternalServerException,
    ],
  }) as const;

const updateInstanceOperation = () =>
  ({
    name: "UpdateInstance",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SWBExternalService.UpdateInstance",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateInstanceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateInstanceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssoAdminErrorValidationException,
      ssoAdminErrorAccessDeniedException,
      ssoAdminErrorResourceNotFoundException,
      ssoAdminErrorConflictException,
      ssoAdminErrorThrottlingException,
      ssoAdminErrorInternalServerException,
    ],
  }) as const;

const updateInstanceAccessControlAttributeConfigurationOperation = () =>
  ({
    name: "UpdateInstanceAccessControlAttributeConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "SWBExternalService.UpdateInstanceAccessControlAttributeConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateInstanceAccessControlAttributeConfigurationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateInstanceAccessControlAttributeConfigurationRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssoAdminErrorValidationException,
      ssoAdminErrorAccessDeniedException,
      ssoAdminErrorResourceNotFoundException,
      ssoAdminErrorConflictException,
      ssoAdminErrorThrottlingException,
      ssoAdminErrorInternalServerException,
    ],
  }) as const;

const updatePermissionSetOperation = () =>
  ({
    name: "UpdatePermissionSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SWBExternalService.UpdatePermissionSet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdatePermissionSetRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdatePermissionSetRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssoAdminErrorValidationException,
      ssoAdminErrorAccessDeniedException,
      ssoAdminErrorResourceNotFoundException,
      ssoAdminErrorConflictException,
      ssoAdminErrorThrottlingException,
      ssoAdminErrorInternalServerException,
    ],
  }) as const;

const updateTrustedTokenIssuerOperation = () =>
  ({
    name: "UpdateTrustedTokenIssuer",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SWBExternalService.UpdateTrustedTokenIssuer",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateTrustedTokenIssuerRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateTrustedTokenIssuerRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssoAdminErrorValidationException,
      ssoAdminErrorAccessDeniedException,
      ssoAdminErrorResourceNotFoundException,
      ssoAdminErrorConflictException,
      ssoAdminErrorThrottlingException,
      ssoAdminErrorInternalServerException,
    ],
  }) as const;

/** Adds a Region to an IAM Identity Center instance. This operation initiates an asynchronous workflow to replicate the IAM Identity Center instance to the target Region. The Region status is set to ADDING at first and changes to ACTIVE when the workflow completes. */
export const makeAddRegion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoAdminService)(addRegionOperation()),
  );

/** Attaches the specified customer managed policy to the specified PermissionSet. Success means AWS accepted the request. */
export const makeAttachCustomerManagedPolicyReferenceToPermissionSet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoAdminService)(
      attachCustomerManagedPolicyReferenceToPermissionSetOperation(),
    ),
  );

/** Attaches an Amazon Web Services managed policy ARN to a permission set. Success means AWS accepted the request. */
export const makeAttachManagedPolicyToPermissionSet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoAdminService)(
      attachManagedPolicyToPermissionSetOperation(),
    ),
  );

/** Assigns access to a principal for a specified Amazon Web Services account using a specified permission set. */
export const makeCreateAccountAssignment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoAdminService)(createAccountAssignmentOperation()),
  );

/** Creates an OAuth 2.0 customer managed application in IAM Identity Center for the given application provider. */
export const makeCreateApplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoAdminService)(createApplicationOperation()),
  );

/** Grant application access to a user or group. Success means AWS accepted the request. */
export const makeCreateApplicationAssignment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoAdminService)(createApplicationAssignmentOperation()),
  );

/** Creates an instance of IAM Identity Center for a standalone Amazon Web Services account that is not managed by Organizations or a member Amazon Web Services account in an organization. You can create only one instance per account and across all Amazon Web Services Regions. */
export const makeCreateInstance = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoAdminService)(createInstanceOperation()),
  );

/** Enables the attributes-based access control (ABAC) feature for the specified IAM Identity Center instance. You can also specify new attributes to add to your ABAC configuration during the enabling process. For more information about ABAC, see Attribute-Based Access Control in the IAM Identity Center User Guide. Success means AWS accepted the request. */
export const makeCreateInstanceAccessControlAttributeConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoAdminService)(
      createInstanceAccessControlAttributeConfigurationOperation(),
    ),
  );

/** Creates a permission set within a specified IAM Identity Center instance. */
export const makeCreatePermissionSet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoAdminService)(createPermissionSetOperation()),
  );

/** Creates a connection to a trusted token issuer in an instance of IAM Identity Center. A trusted token issuer enables trusted identity propagation to be used with applications that authenticate outside of Amazon Web Services. */
export const makeCreateTrustedTokenIssuer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoAdminService)(createTrustedTokenIssuerOperation()),
  );

/** Deletes a principal's access from a specified Amazon Web Services account using a specified permission set. */
export const makeDeleteAccountAssignment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoAdminService)(deleteAccountAssignmentOperation()),
  );

/** Deletes the association with the application. The connected service resource still exists. Success means AWS accepted the request. */
export const makeDeleteApplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoAdminService)(deleteApplicationOperation()),
  );

/** Deletes an IAM Identity Center access scope from an application. Success means AWS accepted the request. */
export const makeDeleteApplicationAccessScope = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoAdminService)(deleteApplicationAccessScopeOperation()),
  );

/** Revoke application access to an application by deleting application assignments for a user or group. Success means AWS accepted the request. */
export const makeDeleteApplicationAssignment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoAdminService)(deleteApplicationAssignmentOperation()),
  );

/** Deletes an authentication method from an application. Success means AWS accepted the request. */
export const makeDeleteApplicationAuthenticationMethod = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoAdminService)(
      deleteApplicationAuthenticationMethodOperation(),
    ),
  );

/** Deletes a grant from an application. Success means AWS accepted the request. */
export const makeDeleteApplicationGrant = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoAdminService)(deleteApplicationGrantOperation()),
  );

/** Deletes the inline policy from a specified permission set. Success means AWS accepted the request. */
export const makeDeleteInlinePolicyFromPermissionSet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoAdminService)(
      deleteInlinePolicyFromPermissionSetOperation(),
    ),
  );

/** Deletes the instance of IAM Identity Center. Only the account that owns the instance can call this API. Neither the delegated administrator nor member account can delete the organization instance, but those roles can delete their own instance. Success means AWS accepted the request. */
export const makeDeleteInstance = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoAdminService)(deleteInstanceOperation()),
  );

/** Disables the attributes-based access control (ABAC) feature for the specified IAM Identity Center instance and deletes all of the attribute mappings that have been configured. Once deleted, any attributes that are received from an identity source and any custom attributes you have previously configured will not be passed. For more information about ABAC, see Attribute-Based Access Control in the IAM Identity Center User Guide. Success means AWS accepted the request. */
export const makeDeleteInstanceAccessControlAttributeConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoAdminService)(
      deleteInstanceAccessControlAttributeConfigurationOperation(),
    ),
  );

/** Deletes the specified permission set. Success means AWS accepted the request. */
export const makeDeletePermissionSet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoAdminService)(deletePermissionSetOperation()),
  );

/** Deletes the permissions boundary from a specified PermissionSet. Success means AWS accepted the request. */
export const makeDeletePermissionsBoundaryFromPermissionSet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoAdminService)(
      deletePermissionsBoundaryFromPermissionSetOperation(),
    ),
  );

/** Deletes a trusted token issuer configuration from an instance of IAM Identity Center. Success means AWS accepted the request. */
export const makeDeleteTrustedTokenIssuer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoAdminService)(deleteTrustedTokenIssuerOperation()),
  );

/** Describes the status of the assignment creation request. */
export const makeDescribeAccountAssignmentCreationStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoAdminService)(
      describeAccountAssignmentCreationStatusOperation(),
    ),
  );

/** Describes the status of the assignment deletion request. */
export const makeDescribeAccountAssignmentDeletionStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoAdminService)(
      describeAccountAssignmentDeletionStatusOperation(),
    ),
  );

/** Retrieves the details of an application associated with an instance of IAM Identity Center. */
export const makeDescribeApplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoAdminService)(describeApplicationOperation()),
  );

/** Retrieves a direct assignment of a user or group to an application. If the user doesn’t have a direct assignment to the application, the user may still have access to the application through a group. Therefore, don’t use this API to test access to an application for a user. Instead use ListApplicationAssignmentsForPrincipal. */
export const makeDescribeApplicationAssignment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoAdminService)(
      describeApplicationAssignmentOperation(),
    ),
  );

/** Retrieves details about a provider that can be used to connect an Amazon Web Services managed application or customer managed application to IAM Identity Center. */
export const makeDescribeApplicationProvider = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoAdminService)(describeApplicationProviderOperation()),
  );

/** Returns the details of an instance of IAM Identity Center. The status can be one of the following: */
export const makeDescribeInstance = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoAdminService)(describeInstanceOperation()),
  );

/** Returns the list of IAM Identity Center identity store attributes that have been configured to work with attributes-based access control (ABAC) for the specified IAM Identity Center instance. This will not return attributes configured and sent by an external identity provider. For more information about ABAC, see Attribute-Based Access Control in the IAM Identity Center User Guide. */
export const makeDescribeInstanceAccessControlAttributeConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoAdminService)(
      describeInstanceAccessControlAttributeConfigurationOperation(),
    ),
  );

/** Gets the details of the permission set. */
export const makeDescribePermissionSet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoAdminService)(describePermissionSetOperation()),
  );

/** Describes the status for the given permission set provisioning request. */
export const makeDescribePermissionSetProvisioningStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoAdminService)(
      describePermissionSetProvisioningStatusOperation(),
    ),
  );

/** Retrieves details about a specific Region enabled in an IAM Identity Center instance. Details include the Region name, current status (ACTIVE, ADDING, or REMOVING), the date when the Region was added, and whether it is the primary Region. The request must be made from one of the enabled Regions of the IAM Identity Center instance. */
export const makeDescribeRegion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoAdminService)(describeRegionOperation()),
  );

/** Retrieves details about a trusted token issuer configuration stored in an instance of IAM Identity Center. Details include the name of the trusted token issuer, the issuer URL, and the path of the source attribute and the destination attribute for a trusted token issuer configuration. */
export const makeDescribeTrustedTokenIssuer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoAdminService)(describeTrustedTokenIssuerOperation()),
  );

/** Detaches the specified customer managed policy from the specified PermissionSet. Success means AWS accepted the request. */
export const makeDetachCustomerManagedPolicyReferenceFromPermissionSet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoAdminService)(
      detachCustomerManagedPolicyReferenceFromPermissionSetOperation(),
    ),
  );

/** Detaches the attached Amazon Web Services managed policy ARN from the specified permission set. Success means AWS accepted the request. */
export const makeDetachManagedPolicyFromPermissionSet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoAdminService)(
      detachManagedPolicyFromPermissionSetOperation(),
    ),
  );

/** Retrieves the authorized targets for an IAM Identity Center access scope for an application. */
export const makeGetApplicationAccessScope = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoAdminService)(getApplicationAccessScopeOperation()),
  );

/** Retrieves the configuration of PutApplicationAssignmentConfiguration. */
export const makeGetApplicationAssignmentConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoAdminService)(
      getApplicationAssignmentConfigurationOperation(),
    ),
  );

/** Retrieves details about an authentication method used by an application. */
export const makeGetApplicationAuthenticationMethod = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoAdminService)(
      getApplicationAuthenticationMethodOperation(),
    ),
  );

/** Retrieves details about an application grant. */
export const makeGetApplicationGrant = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoAdminService)(getApplicationGrantOperation()),
  );

/** Retrieves the session configuration for an application in IAM Identity Center. */
export const makeGetApplicationSessionConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoAdminService)(
      getApplicationSessionConfigurationOperation(),
    ),
  );

/** Obtains the inline policy assigned to the permission set. */
export const makeGetInlinePolicyForPermissionSet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoAdminService)(
      getInlinePolicyForPermissionSetOperation(),
    ),
  );

/** Obtains the permissions boundary for a specified PermissionSet. */
export const makeGetPermissionsBoundaryForPermissionSet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoAdminService)(
      getPermissionsBoundaryForPermissionSetOperation(),
    ),
  );

/** Lists the status of the Amazon Web Services account assignment creation requests for a specified IAM Identity Center instance. This call returns one page. Use listAccountAssignmentCreationStatusPages to read subsequent pages. */
export const makeListAccountAssignmentCreationStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoAdminService)(
      listAccountAssignmentCreationStatusOperation(),
    ),
  );

/** Lists the status of the Amazon Web Services account assignment deletion requests for a specified IAM Identity Center instance. This call returns one page. Use listAccountAssignmentDeletionStatusPages to read subsequent pages. */
export const makeListAccountAssignmentDeletionStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoAdminService)(
      listAccountAssignmentDeletionStatusOperation(),
    ),
  );

/** Lists the assignee of the specified Amazon Web Services account with the specified permission set. This call returns one page. Use listAccountAssignmentsPages to read subsequent pages. */
export const makeListAccountAssignments = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoAdminService)(listAccountAssignmentsOperation()),
  );

/** Retrieves a list of the IAM Identity Center associated Amazon Web Services accounts that the principal has access to. This action must be called from the management account containing your organization instance of IAM Identity Center. This action is not valid for account instances of IAM Identity Center. This call returns one page. Use listAccountAssignmentsForPrincipalPages to read subsequent pages. */
export const makeListAccountAssignmentsForPrincipal = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoAdminService)(
      listAccountAssignmentsForPrincipalOperation(),
    ),
  );

/** Lists all the Amazon Web Services accounts where the specified permission set is provisioned. This call returns one page. Use listAccountsForProvisionedPermissionSetPages to read subsequent pages. */
export const makeListAccountsForProvisionedPermissionSet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoAdminService)(
      listAccountsForProvisionedPermissionSetOperation(),
    ),
  );

/** Lists the access scopes and authorized targets associated with an application. This call returns one page. Use listApplicationAccessScopesPages to read subsequent pages. */
export const makeListApplicationAccessScopes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoAdminService)(listApplicationAccessScopesOperation()),
  );

/** Lists Amazon Web Services account users that are assigned to an application. This call returns one page. Use listApplicationAssignmentsPages to read subsequent pages. */
export const makeListApplicationAssignments = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoAdminService)(listApplicationAssignmentsOperation()),
  );

/** Lists the applications to which a specified principal is assigned. You must provide a filter when calling this action from a member account against your organization instance of IAM Identity Center. A filter is not required when called from the management account against an organization instance of IAM Identity Center, or from a member account against an account instance of IAM Identity Center in the same account. This call returns one page. Use listApplicationAssignmentsForPrincipalPages to read subsequent pages. */
export const makeListApplicationAssignmentsForPrincipal = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoAdminService)(
      listApplicationAssignmentsForPrincipalOperation(),
    ),
  );

/** Lists all of the authentication methods supported by the specified application. This call returns one page. Use listApplicationAuthenticationMethodsPages to read subsequent pages. */
export const makeListApplicationAuthenticationMethods = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoAdminService)(
      listApplicationAuthenticationMethodsOperation(),
    ),
  );

/** List the grants associated with an application. This call returns one page. Use listApplicationGrantsPages to read subsequent pages. */
export const makeListApplicationGrants = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoAdminService)(listApplicationGrantsOperation()),
  );

/** Lists the application providers configured in the IAM Identity Center identity store. This call returns one page. Use listApplicationProvidersPages to read subsequent pages. */
export const makeListApplicationProviders = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoAdminService)(listApplicationProvidersOperation()),
  );

/** Lists all applications associated with the instance of IAM Identity Center. When listing applications for an organization instance in the management account, member accounts must use the applicationAccount parameter to filter the list to only applications created from that account. When listing applications for an account instance in the same member account, a filter is not required. This call returns one page. Use listApplicationsPages to read subsequent pages. */
export const makeListApplications = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoAdminService)(listApplicationsOperation()),
  );

/** Lists all customer managed policies attached to a specified PermissionSet. This call returns one page. Use listCustomerManagedPolicyReferencesInPermissionSetPages to read subsequent pages. */
export const makeListCustomerManagedPolicyReferencesInPermissionSet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoAdminService)(
      listCustomerManagedPolicyReferencesInPermissionSetOperation(),
    ),
  );

/** Lists the details of the organization and account instances of IAM Identity Center that were created in or visible to the account calling this API. This call returns one page. Use listInstancesPages to read subsequent pages. */
export const makeListInstances = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoAdminService)(listInstancesOperation()),
  );

/** Lists the Amazon Web Services managed policy that is attached to a specified permission set. This call returns one page. Use listManagedPoliciesInPermissionSetPages to read subsequent pages. */
export const makeListManagedPoliciesInPermissionSet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoAdminService)(
      listManagedPoliciesInPermissionSetOperation(),
    ),
  );

/** Lists the status of the permission set provisioning requests for a specified IAM Identity Center instance. This call returns one page. Use listPermissionSetProvisioningStatusPages to read subsequent pages. */
export const makeListPermissionSetProvisioningStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoAdminService)(
      listPermissionSetProvisioningStatusOperation(),
    ),
  );

/** Lists the PermissionSets in an IAM Identity Center instance. This call returns one page. Use listPermissionSetsPages to read subsequent pages. */
export const makeListPermissionSets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoAdminService)(listPermissionSetsOperation()),
  );

/** Lists all the permission sets that are provisioned to a specified Amazon Web Services account. This call returns one page. Use listPermissionSetsProvisionedToAccountPages to read subsequent pages. */
export const makeListPermissionSetsProvisionedToAccount = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoAdminService)(
      listPermissionSetsProvisionedToAccountOperation(),
    ),
  );

/** Lists all enabled Regions of an IAM Identity Center instance, including those that are being added or removed. This operation returns Regions with ACTIVE, ADDING, or REMOVING status. This call returns one page. Use listRegionsPages to read subsequent pages. */
export const makeListRegions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoAdminService)(listRegionsOperation()),
  );

/** Lists the tags that are attached to a specified resource. This call returns one page. Use listTagsForResourcePages to read subsequent pages. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoAdminService)(listTagsForResourceOperation()),
  );

/** Lists all the trusted token issuers configured in an instance of IAM Identity Center. This call returns one page. Use listTrustedTokenIssuersPages to read subsequent pages. */
export const makeListTrustedTokenIssuers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoAdminService)(listTrustedTokenIssuersOperation()),
  );

/** The process by which a specified permission set is provisioned to the specified target. */
export const makeProvisionPermissionSet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoAdminService)(provisionPermissionSetOperation()),
  );

/** Adds or updates the list of authorized targets for an IAM Identity Center access scope for an application. Success means AWS accepted the request. */
export const makePutApplicationAccessScope = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoAdminService)(putApplicationAccessScopeOperation()),
  );

/** Configure how users gain access to an application. If AssignmentsRequired is true (default value), users don’t have access to the application unless an assignment is created using the CreateApplicationAssignment API. If false, all users have access to the application. If an assignment is created using CreateApplicationAssignment., the user retains access if AssignmentsRequired is set to true. Success means AWS accepted the request. */
export const makePutApplicationAssignmentConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoAdminService)(
      putApplicationAssignmentConfigurationOperation(),
    ),
  );

/** Adds or updates an authentication method for an application. Success means AWS accepted the request. */
export const makePutApplicationAuthenticationMethod = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoAdminService)(
      putApplicationAuthenticationMethodOperation(),
    ),
  );

/** Creates a configuration for an application to use grants. Conceptually grants are authorization to request actions related to tokens. This configuration will be used when parties are requesting and receiving tokens during the trusted identity propagation process. For more information on the IAM Identity Center supported grant workflows, see SAML 2.0 and OAuth 2.0. Success means AWS accepted the request. */
export const makePutApplicationGrant = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoAdminService)(putApplicationGrantOperation()),
  );

/** Updates the session configuration for an application in IAM Identity Center. Success means AWS accepted the request. */
export const makePutApplicationSessionConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoAdminService)(
      putApplicationSessionConfigurationOperation(),
    ),
  );

/** Attaches an inline policy to a permission set. Success means AWS accepted the request. */
export const makePutInlinePolicyToPermissionSet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoAdminService)(
      putInlinePolicyToPermissionSetOperation(),
    ),
  );

/** Attaches an Amazon Web Services managed or customer managed policy to the specified PermissionSet as a permissions boundary. Success means AWS accepted the request. */
export const makePutPermissionsBoundaryToPermissionSet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoAdminService)(
      putPermissionsBoundaryToPermissionSetOperation(),
    ),
  );

/** Removes an additional Region from an IAM Identity Center instance. This operation initiates an asynchronous workflow to clean up IAM Identity Center resources in the specified additional Region. The Region status is set to REMOVING and the Region record is deleted when the workflow completes. The request must be made from the primary Region. The target Region cannot be the primary Region, and no other add or remove Region workflows can be in progress. */
export const makeRemoveRegion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoAdminService)(removeRegionOperation()),
  );

/** Associates a set of tags with a specified resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoAdminService)(tagResourceOperation()),
  );

/** Disassociates a set of tags from a specified resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoAdminService)(untagResourceOperation()),
  );

/** Updates application properties. Success means AWS accepted the request. */
export const makeUpdateApplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoAdminService)(updateApplicationOperation()),
  );

/** Update the details for the instance of IAM Identity Center that is owned by the Amazon Web Services account. Success means AWS accepted the request. */
export const makeUpdateInstance = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoAdminService)(updateInstanceOperation()),
  );

/** Updates the IAM Identity Center identity store attributes that you can use with the IAM Identity Center instance for attributes-based access control (ABAC). When using an external identity provider as an identity source, you can pass attributes through the SAML assertion as an alternative to configuring attributes from the IAM Identity Center identity store. If a SAML assertion passes any of these attributes, IAM Identity Center replaces the attribute value with the value from the IAM Identity Center identity store. For more information about ABAC, see Attribute-Based Access Control in the IAM Identity Center User Guide. Success means AWS accepted the request. */
export const makeUpdateInstanceAccessControlAttributeConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoAdminService)(
      updateInstanceAccessControlAttributeConfigurationOperation(),
    ),
  );

/** Updates an existing permission set. Success means AWS accepted the request. */
export const makeUpdatePermissionSet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoAdminService)(updatePermissionSetOperation()),
  );

/** Updates the name of the trusted token issuer, or the path of a source attribute or destination attribute for a trusted token issuer configuration. Success means AWS accepted the request. */
export const makeUpdateTrustedTokenIssuer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssoAdminService)(updateTrustedTokenIssuerOperation()),
  );

/** The makeSSOAdminClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeSSOAdminClient = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(ssoAdminService);
  const bindOperationPages = aws.bindOperationPages(ssoAdminService);
  const listAccountAssignmentCreationStatusOperationDefinition =
    listAccountAssignmentCreationStatusOperation();
  const listAccountAssignmentDeletionStatusOperationDefinition =
    listAccountAssignmentDeletionStatusOperation();
  const listAccountAssignmentsOperationDefinition =
    listAccountAssignmentsOperation();
  const listAccountAssignmentsForPrincipalOperationDefinition =
    listAccountAssignmentsForPrincipalOperation();
  const listAccountsForProvisionedPermissionSetOperationDefinition =
    listAccountsForProvisionedPermissionSetOperation();
  const listApplicationAccessScopesOperationDefinition =
    listApplicationAccessScopesOperation();
  const listApplicationAssignmentsOperationDefinition =
    listApplicationAssignmentsOperation();
  const listApplicationAssignmentsForPrincipalOperationDefinition =
    listApplicationAssignmentsForPrincipalOperation();
  const listApplicationAuthenticationMethodsOperationDefinition =
    listApplicationAuthenticationMethodsOperation();
  const listApplicationGrantsOperationDefinition =
    listApplicationGrantsOperation();
  const listApplicationProvidersOperationDefinition =
    listApplicationProvidersOperation();
  const listApplicationsOperationDefinition = listApplicationsOperation();
  const listCustomerManagedPolicyReferencesInPermissionSetOperationDefinition =
    listCustomerManagedPolicyReferencesInPermissionSetOperation();
  const listInstancesOperationDefinition = listInstancesOperation();
  const listManagedPoliciesInPermissionSetOperationDefinition =
    listManagedPoliciesInPermissionSetOperation();
  const listPermissionSetProvisioningStatusOperationDefinition =
    listPermissionSetProvisioningStatusOperation();
  const listPermissionSetsOperationDefinition = listPermissionSetsOperation();
  const listPermissionSetsProvisionedToAccountOperationDefinition =
    listPermissionSetsProvisionedToAccountOperation();
  const listRegionsOperationDefinition = listRegionsOperation();
  const listTagsForResourceOperationDefinition = listTagsForResourceOperation();
  const listTrustedTokenIssuersOperationDefinition =
    listTrustedTokenIssuersOperation();
  return {
    /** Adds a Region to an IAM Identity Center instance. This operation initiates an asynchronous workflow to replicate the IAM Identity Center instance to the target Region. The Region status is set to ADDING at first and changes to ACTIVE when the workflow completes. */
    addRegion: bindOperation(addRegionOperation()),
    /** Attaches the specified customer managed policy to the specified PermissionSet. Success means AWS accepted the request. */
    attachCustomerManagedPolicyReferenceToPermissionSet: bindOperation(
      attachCustomerManagedPolicyReferenceToPermissionSetOperation(),
    ),
    /** Attaches an Amazon Web Services managed policy ARN to a permission set. Success means AWS accepted the request. */
    attachManagedPolicyToPermissionSet: bindOperation(
      attachManagedPolicyToPermissionSetOperation(),
    ),
    /** Assigns access to a principal for a specified Amazon Web Services account using a specified permission set. */
    createAccountAssignment: bindOperation(createAccountAssignmentOperation()),
    /** Creates an OAuth 2.0 customer managed application in IAM Identity Center for the given application provider. */
    createApplication: bindOperation(createApplicationOperation()),
    /** Grant application access to a user or group. Success means AWS accepted the request. */
    createApplicationAssignment: bindOperation(
      createApplicationAssignmentOperation(),
    ),
    /** Creates an instance of IAM Identity Center for a standalone Amazon Web Services account that is not managed by Organizations or a member Amazon Web Services account in an organization. You can create only one instance per account and across all Amazon Web Services Regions. */
    createInstance: bindOperation(createInstanceOperation()),
    /** Enables the attributes-based access control (ABAC) feature for the specified IAM Identity Center instance. You can also specify new attributes to add to your ABAC configuration during the enabling process. For more information about ABAC, see Attribute-Based Access Control in the IAM Identity Center User Guide. Success means AWS accepted the request. */
    createInstanceAccessControlAttributeConfiguration: bindOperation(
      createInstanceAccessControlAttributeConfigurationOperation(),
    ),
    /** Creates a permission set within a specified IAM Identity Center instance. */
    createPermissionSet: bindOperation(createPermissionSetOperation()),
    /** Creates a connection to a trusted token issuer in an instance of IAM Identity Center. A trusted token issuer enables trusted identity propagation to be used with applications that authenticate outside of Amazon Web Services. */
    createTrustedTokenIssuer: bindOperation(
      createTrustedTokenIssuerOperation(),
    ),
    /** Deletes a principal's access from a specified Amazon Web Services account using a specified permission set. */
    deleteAccountAssignment: bindOperation(deleteAccountAssignmentOperation()),
    /** Deletes the association with the application. The connected service resource still exists. Success means AWS accepted the request. */
    deleteApplication: bindOperation(deleteApplicationOperation()),
    /** Deletes an IAM Identity Center access scope from an application. Success means AWS accepted the request. */
    deleteApplicationAccessScope: bindOperation(
      deleteApplicationAccessScopeOperation(),
    ),
    /** Revoke application access to an application by deleting application assignments for a user or group. Success means AWS accepted the request. */
    deleteApplicationAssignment: bindOperation(
      deleteApplicationAssignmentOperation(),
    ),
    /** Deletes an authentication method from an application. Success means AWS accepted the request. */
    deleteApplicationAuthenticationMethod: bindOperation(
      deleteApplicationAuthenticationMethodOperation(),
    ),
    /** Deletes a grant from an application. Success means AWS accepted the request. */
    deleteApplicationGrant: bindOperation(deleteApplicationGrantOperation()),
    /** Deletes the inline policy from a specified permission set. Success means AWS accepted the request. */
    deleteInlinePolicyFromPermissionSet: bindOperation(
      deleteInlinePolicyFromPermissionSetOperation(),
    ),
    /** Deletes the instance of IAM Identity Center. Only the account that owns the instance can call this API. Neither the delegated administrator nor member account can delete the organization instance, but those roles can delete their own instance. Success means AWS accepted the request. */
    deleteInstance: bindOperation(deleteInstanceOperation()),
    /** Disables the attributes-based access control (ABAC) feature for the specified IAM Identity Center instance and deletes all of the attribute mappings that have been configured. Once deleted, any attributes that are received from an identity source and any custom attributes you have previously configured will not be passed. For more information about ABAC, see Attribute-Based Access Control in the IAM Identity Center User Guide. Success means AWS accepted the request. */
    deleteInstanceAccessControlAttributeConfiguration: bindOperation(
      deleteInstanceAccessControlAttributeConfigurationOperation(),
    ),
    /** Deletes the specified permission set. Success means AWS accepted the request. */
    deletePermissionSet: bindOperation(deletePermissionSetOperation()),
    /** Deletes the permissions boundary from a specified PermissionSet. Success means AWS accepted the request. */
    deletePermissionsBoundaryFromPermissionSet: bindOperation(
      deletePermissionsBoundaryFromPermissionSetOperation(),
    ),
    /** Deletes a trusted token issuer configuration from an instance of IAM Identity Center. Success means AWS accepted the request. */
    deleteTrustedTokenIssuer: bindOperation(
      deleteTrustedTokenIssuerOperation(),
    ),
    /** Describes the status of the assignment creation request. */
    describeAccountAssignmentCreationStatus: bindOperation(
      describeAccountAssignmentCreationStatusOperation(),
    ),
    /** Describes the status of the assignment deletion request. */
    describeAccountAssignmentDeletionStatus: bindOperation(
      describeAccountAssignmentDeletionStatusOperation(),
    ),
    /** Retrieves the details of an application associated with an instance of IAM Identity Center. */
    describeApplication: bindOperation(describeApplicationOperation()),
    /** Retrieves a direct assignment of a user or group to an application. If the user doesn’t have a direct assignment to the application, the user may still have access to the application through a group. Therefore, don’t use this API to test access to an application for a user. Instead use ListApplicationAssignmentsForPrincipal. */
    describeApplicationAssignment: bindOperation(
      describeApplicationAssignmentOperation(),
    ),
    /** Retrieves details about a provider that can be used to connect an Amazon Web Services managed application or customer managed application to IAM Identity Center. */
    describeApplicationProvider: bindOperation(
      describeApplicationProviderOperation(),
    ),
    /** Returns the details of an instance of IAM Identity Center. The status can be one of the following: */
    describeInstance: bindOperation(describeInstanceOperation()),
    /** Returns the list of IAM Identity Center identity store attributes that have been configured to work with attributes-based access control (ABAC) for the specified IAM Identity Center instance. This will not return attributes configured and sent by an external identity provider. For more information about ABAC, see Attribute-Based Access Control in the IAM Identity Center User Guide. */
    describeInstanceAccessControlAttributeConfiguration: bindOperation(
      describeInstanceAccessControlAttributeConfigurationOperation(),
    ),
    /** Gets the details of the permission set. */
    describePermissionSet: bindOperation(describePermissionSetOperation()),
    /** Describes the status for the given permission set provisioning request. */
    describePermissionSetProvisioningStatus: bindOperation(
      describePermissionSetProvisioningStatusOperation(),
    ),
    /** Retrieves details about a specific Region enabled in an IAM Identity Center instance. Details include the Region name, current status (ACTIVE, ADDING, or REMOVING), the date when the Region was added, and whether it is the primary Region. The request must be made from one of the enabled Regions of the IAM Identity Center instance. */
    describeRegion: bindOperation(describeRegionOperation()),
    /** Retrieves details about a trusted token issuer configuration stored in an instance of IAM Identity Center. Details include the name of the trusted token issuer, the issuer URL, and the path of the source attribute and the destination attribute for a trusted token issuer configuration. */
    describeTrustedTokenIssuer: bindOperation(
      describeTrustedTokenIssuerOperation(),
    ),
    /** Detaches the specified customer managed policy from the specified PermissionSet. Success means AWS accepted the request. */
    detachCustomerManagedPolicyReferenceFromPermissionSet: bindOperation(
      detachCustomerManagedPolicyReferenceFromPermissionSetOperation(),
    ),
    /** Detaches the attached Amazon Web Services managed policy ARN from the specified permission set. Success means AWS accepted the request. */
    detachManagedPolicyFromPermissionSet: bindOperation(
      detachManagedPolicyFromPermissionSetOperation(),
    ),
    /** Retrieves the authorized targets for an IAM Identity Center access scope for an application. */
    getApplicationAccessScope: bindOperation(
      getApplicationAccessScopeOperation(),
    ),
    /** Retrieves the configuration of PutApplicationAssignmentConfiguration. */
    getApplicationAssignmentConfiguration: bindOperation(
      getApplicationAssignmentConfigurationOperation(),
    ),
    /** Retrieves details about an authentication method used by an application. */
    getApplicationAuthenticationMethod: bindOperation(
      getApplicationAuthenticationMethodOperation(),
    ),
    /** Retrieves details about an application grant. */
    getApplicationGrant: bindOperation(getApplicationGrantOperation()),
    /** Retrieves the session configuration for an application in IAM Identity Center. */
    getApplicationSessionConfiguration: bindOperation(
      getApplicationSessionConfigurationOperation(),
    ),
    /** Obtains the inline policy assigned to the permission set. */
    getInlinePolicyForPermissionSet: bindOperation(
      getInlinePolicyForPermissionSetOperation(),
    ),
    /** Obtains the permissions boundary for a specified PermissionSet. */
    getPermissionsBoundaryForPermissionSet: bindOperation(
      getPermissionsBoundaryForPermissionSetOperation(),
    ),
    /** Lists the status of the Amazon Web Services account assignment creation requests for a specified IAM Identity Center instance. This call returns one page. Use listAccountAssignmentCreationStatusPages to read subsequent pages. */
    listAccountAssignmentCreationStatus: bindOperation(
      listAccountAssignmentCreationStatusOperationDefinition,
    ),
    /** Lists the status of the Amazon Web Services account assignment deletion requests for a specified IAM Identity Center instance. This call returns one page. Use listAccountAssignmentDeletionStatusPages to read subsequent pages. */
    listAccountAssignmentDeletionStatus: bindOperation(
      listAccountAssignmentDeletionStatusOperationDefinition,
    ),
    /** Lists the assignee of the specified Amazon Web Services account with the specified permission set. This call returns one page. Use listAccountAssignmentsPages to read subsequent pages. */
    listAccountAssignments: bindOperation(
      listAccountAssignmentsOperationDefinition,
    ),
    /** Retrieves a list of the IAM Identity Center associated Amazon Web Services accounts that the principal has access to. This action must be called from the management account containing your organization instance of IAM Identity Center. This action is not valid for account instances of IAM Identity Center. This call returns one page. Use listAccountAssignmentsForPrincipalPages to read subsequent pages. */
    listAccountAssignmentsForPrincipal: bindOperation(
      listAccountAssignmentsForPrincipalOperationDefinition,
    ),
    /** Lists all the Amazon Web Services accounts where the specified permission set is provisioned. This call returns one page. Use listAccountsForProvisionedPermissionSetPages to read subsequent pages. */
    listAccountsForProvisionedPermissionSet: bindOperation(
      listAccountsForProvisionedPermissionSetOperationDefinition,
    ),
    /** Lists the access scopes and authorized targets associated with an application. This call returns one page. Use listApplicationAccessScopesPages to read subsequent pages. */
    listApplicationAccessScopes: bindOperation(
      listApplicationAccessScopesOperationDefinition,
    ),
    /** Lists Amazon Web Services account users that are assigned to an application. This call returns one page. Use listApplicationAssignmentsPages to read subsequent pages. */
    listApplicationAssignments: bindOperation(
      listApplicationAssignmentsOperationDefinition,
    ),
    /** Lists the applications to which a specified principal is assigned. You must provide a filter when calling this action from a member account against your organization instance of IAM Identity Center. A filter is not required when called from the management account against an organization instance of IAM Identity Center, or from a member account against an account instance of IAM Identity Center in the same account. This call returns one page. Use listApplicationAssignmentsForPrincipalPages to read subsequent pages. */
    listApplicationAssignmentsForPrincipal: bindOperation(
      listApplicationAssignmentsForPrincipalOperationDefinition,
    ),
    /** Lists all of the authentication methods supported by the specified application. This call returns one page. Use listApplicationAuthenticationMethodsPages to read subsequent pages. */
    listApplicationAuthenticationMethods: bindOperation(
      listApplicationAuthenticationMethodsOperationDefinition,
    ),
    /** List the grants associated with an application. This call returns one page. Use listApplicationGrantsPages to read subsequent pages. */
    listApplicationGrants: bindOperation(
      listApplicationGrantsOperationDefinition,
    ),
    /** Lists the application providers configured in the IAM Identity Center identity store. This call returns one page. Use listApplicationProvidersPages to read subsequent pages. */
    listApplicationProviders: bindOperation(
      listApplicationProvidersOperationDefinition,
    ),
    /** Lists all applications associated with the instance of IAM Identity Center. When listing applications for an organization instance in the management account, member accounts must use the applicationAccount parameter to filter the list to only applications created from that account. When listing applications for an account instance in the same member account, a filter is not required. This call returns one page. Use listApplicationsPages to read subsequent pages. */
    listApplications: bindOperation(listApplicationsOperationDefinition),
    /** Lists all customer managed policies attached to a specified PermissionSet. This call returns one page. Use listCustomerManagedPolicyReferencesInPermissionSetPages to read subsequent pages. */
    listCustomerManagedPolicyReferencesInPermissionSet: bindOperation(
      listCustomerManagedPolicyReferencesInPermissionSetOperationDefinition,
    ),
    /** Lists the details of the organization and account instances of IAM Identity Center that were created in or visible to the account calling this API. This call returns one page. Use listInstancesPages to read subsequent pages. */
    listInstances: bindOperation(listInstancesOperationDefinition),
    /** Lists the Amazon Web Services managed policy that is attached to a specified permission set. This call returns one page. Use listManagedPoliciesInPermissionSetPages to read subsequent pages. */
    listManagedPoliciesInPermissionSet: bindOperation(
      listManagedPoliciesInPermissionSetOperationDefinition,
    ),
    /** Lists the status of the permission set provisioning requests for a specified IAM Identity Center instance. This call returns one page. Use listPermissionSetProvisioningStatusPages to read subsequent pages. */
    listPermissionSetProvisioningStatus: bindOperation(
      listPermissionSetProvisioningStatusOperationDefinition,
    ),
    /** Lists the PermissionSets in an IAM Identity Center instance. This call returns one page. Use listPermissionSetsPages to read subsequent pages. */
    listPermissionSets: bindOperation(listPermissionSetsOperationDefinition),
    /** Lists all the permission sets that are provisioned to a specified Amazon Web Services account. This call returns one page. Use listPermissionSetsProvisionedToAccountPages to read subsequent pages. */
    listPermissionSetsProvisionedToAccount: bindOperation(
      listPermissionSetsProvisionedToAccountOperationDefinition,
    ),
    /** Lists all enabled Regions of an IAM Identity Center instance, including those that are being added or removed. This operation returns Regions with ACTIVE, ADDING, or REMOVING status. This call returns one page. Use listRegionsPages to read subsequent pages. */
    listRegions: bindOperation(listRegionsOperationDefinition),
    /** Lists the tags that are attached to a specified resource. This call returns one page. Use listTagsForResourcePages to read subsequent pages. */
    listTagsForResource: bindOperation(listTagsForResourceOperationDefinition),
    /** Lists all the trusted token issuers configured in an instance of IAM Identity Center. This call returns one page. Use listTrustedTokenIssuersPages to read subsequent pages. */
    listTrustedTokenIssuers: bindOperation(
      listTrustedTokenIssuersOperationDefinition,
    ),
    /** The process by which a specified permission set is provisioned to the specified target. */
    provisionPermissionSet: bindOperation(provisionPermissionSetOperation()),
    /** Adds or updates the list of authorized targets for an IAM Identity Center access scope for an application. Success means AWS accepted the request. */
    putApplicationAccessScope: bindOperation(
      putApplicationAccessScopeOperation(),
    ),
    /** Configure how users gain access to an application. If AssignmentsRequired is true (default value), users don’t have access to the application unless an assignment is created using the CreateApplicationAssignment API. If false, all users have access to the application. If an assignment is created using CreateApplicationAssignment., the user retains access if AssignmentsRequired is set to true. Success means AWS accepted the request. */
    putApplicationAssignmentConfiguration: bindOperation(
      putApplicationAssignmentConfigurationOperation(),
    ),
    /** Adds or updates an authentication method for an application. Success means AWS accepted the request. */
    putApplicationAuthenticationMethod: bindOperation(
      putApplicationAuthenticationMethodOperation(),
    ),
    /** Creates a configuration for an application to use grants. Conceptually grants are authorization to request actions related to tokens. This configuration will be used when parties are requesting and receiving tokens during the trusted identity propagation process. For more information on the IAM Identity Center supported grant workflows, see SAML 2.0 and OAuth 2.0. Success means AWS accepted the request. */
    putApplicationGrant: bindOperation(putApplicationGrantOperation()),
    /** Updates the session configuration for an application in IAM Identity Center. Success means AWS accepted the request. */
    putApplicationSessionConfiguration: bindOperation(
      putApplicationSessionConfigurationOperation(),
    ),
    /** Attaches an inline policy to a permission set. Success means AWS accepted the request. */
    putInlinePolicyToPermissionSet: bindOperation(
      putInlinePolicyToPermissionSetOperation(),
    ),
    /** Attaches an Amazon Web Services managed or customer managed policy to the specified PermissionSet as a permissions boundary. Success means AWS accepted the request. */
    putPermissionsBoundaryToPermissionSet: bindOperation(
      putPermissionsBoundaryToPermissionSetOperation(),
    ),
    /** Removes an additional Region from an IAM Identity Center instance. This operation initiates an asynchronous workflow to clean up IAM Identity Center resources in the specified additional Region. The Region status is set to REMOVING and the Region record is deleted when the workflow completes. The request must be made from the primary Region. The target Region cannot be the primary Region, and no other add or remove Region workflows can be in progress. */
    removeRegion: bindOperation(removeRegionOperation()),
    /** Associates a set of tags with a specified resource. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation()),
    /** Disassociates a set of tags from a specified resource. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation()),
    /** Updates application properties. Success means AWS accepted the request. */
    updateApplication: bindOperation(updateApplicationOperation()),
    /** Update the details for the instance of IAM Identity Center that is owned by the Amazon Web Services account. Success means AWS accepted the request. */
    updateInstance: bindOperation(updateInstanceOperation()),
    /** Updates the IAM Identity Center identity store attributes that you can use with the IAM Identity Center instance for attributes-based access control (ABAC). When using an external identity provider as an identity source, you can pass attributes through the SAML assertion as an alternative to configuring attributes from the IAM Identity Center identity store. If a SAML assertion passes any of these attributes, IAM Identity Center replaces the attribute value with the value from the IAM Identity Center identity store. For more information about ABAC, see Attribute-Based Access Control in the IAM Identity Center User Guide. Success means AWS accepted the request. */
    updateInstanceAccessControlAttributeConfiguration: bindOperation(
      updateInstanceAccessControlAttributeConfigurationOperation(),
    ),
    /** Updates an existing permission set. Success means AWS accepted the request. */
    updatePermissionSet: bindOperation(updatePermissionSetOperation()),
    /** Updates the name of the trusted token issuer, or the path of a source attribute or destination attribute for a trusted token issuer configuration. Success means AWS accepted the request. */
    updateTrustedTokenIssuer: bindOperation(
      updateTrustedTokenIssuerOperation(),
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAccountAssignmentCreationStatusPages: bindOperationPages(
      listAccountAssignmentCreationStatusOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAccountAssignmentDeletionStatusPages: bindOperationPages(
      listAccountAssignmentDeletionStatusOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAccountAssignmentsPages: bindOperationPages(
      listAccountAssignmentsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAccountAssignmentsForPrincipalPages: bindOperationPages(
      listAccountAssignmentsForPrincipalOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAccountsForProvisionedPermissionSetPages: bindOperationPages(
      listAccountsForProvisionedPermissionSetOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listApplicationAccessScopesPages: bindOperationPages(
      listApplicationAccessScopesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listApplicationAssignmentsPages: bindOperationPages(
      listApplicationAssignmentsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listApplicationAssignmentsForPrincipalPages: bindOperationPages(
      listApplicationAssignmentsForPrincipalOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listApplicationAuthenticationMethodsPages: bindOperationPages(
      listApplicationAuthenticationMethodsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listApplicationGrantsPages: bindOperationPages(
      listApplicationGrantsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listApplicationProvidersPages: bindOperationPages(
      listApplicationProvidersOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listApplicationsPages: bindOperationPages(
      listApplicationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listCustomerManagedPolicyReferencesInPermissionSetPages: bindOperationPages(
      listCustomerManagedPolicyReferencesInPermissionSetOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listInstancesPages: bindOperationPages(listInstancesOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listManagedPoliciesInPermissionSetPages: bindOperationPages(
      listManagedPoliciesInPermissionSetOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPermissionSetProvisioningStatusPages: bindOperationPages(
      listPermissionSetProvisioningStatusOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPermissionSetsPages: bindOperationPages(
      listPermissionSetsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPermissionSetsProvisionedToAccountPages: bindOperationPages(
      listPermissionSetsProvisionedToAccountOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listRegionsPages: bindOperationPages(listRegionsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTagsForResourcePages: bindOperationPages(
      listTagsForResourceOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTrustedTokenIssuersPages: bindOperationPages(
      listTrustedTokenIssuersOperationDefinition,
    ),
  };
});
