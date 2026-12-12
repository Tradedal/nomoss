import { awsHttpApiClient as AwsClient } from "@nomoss/aws-sdk-core";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import * as FxEffect from "effect/Effect";
import * as HttpApiSchema from "effect/http-api/HttpApiSchema";
import * as Schemas from "./schemas.js";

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
  schema: Schemas.ValidationException,
};

const ssoAdminErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas.ServiceQuotaExceededException,
};

const ssoAdminErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas.AccessDeniedException,
};

const ssoAdminErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas.ConflictException,
};

const ssoAdminErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas.ThrottlingException,
};

const ssoAdminErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas.InternalServerException,
};

const ssoAdminErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas.ResourceNotFoundException,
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
      payload: Schemas.AddRegionRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.AddRegionRequest,
    output: Schemas.AddRegionResponse,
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
      payload:
        Schemas.AttachCustomerManagedPolicyReferenceToPermissionSetRequest.pipe(
          HttpApiSchema.asJson({
            contentType: "application/x-amz-json-1.1",
          }),
        ),
    },
    input: Schemas.AttachCustomerManagedPolicyReferenceToPermissionSetRequest,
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
      payload: Schemas.AttachManagedPolicyToPermissionSetRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.AttachManagedPolicyToPermissionSetRequest,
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
      payload: Schemas.CreateAccountAssignmentRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateAccountAssignmentRequest,
    output: Schemas.CreateAccountAssignmentResponse,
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
      payload: Schemas.CreateApplicationRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateApplicationRequest,
    output: Schemas.CreateApplicationResponse,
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
      payload: Schemas.CreateApplicationAssignmentRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateApplicationAssignmentRequest,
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
      payload: Schemas.CreateInstanceRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateInstanceRequest,
    output: Schemas.CreateInstanceResponse,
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
      payload:
        Schemas.CreateInstanceAccessControlAttributeConfigurationRequest.pipe(
          HttpApiSchema.asJson({
            contentType: "application/x-amz-json-1.1",
          }),
        ),
    },
    input: Schemas.CreateInstanceAccessControlAttributeConfigurationRequest,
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
      payload: Schemas.CreatePermissionSetRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreatePermissionSetRequest,
    output: Schemas.CreatePermissionSetResponse,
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
      payload: Schemas.CreateTrustedTokenIssuerRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateTrustedTokenIssuerRequest,
    output: Schemas.CreateTrustedTokenIssuerResponse,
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
      payload: Schemas.DeleteAccountAssignmentRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteAccountAssignmentRequest,
    output: Schemas.DeleteAccountAssignmentResponse,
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
      payload: Schemas.DeleteApplicationRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteApplicationRequest,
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
      payload: Schemas.DeleteApplicationAccessScopeRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteApplicationAccessScopeRequest,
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
      payload: Schemas.DeleteApplicationAssignmentRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteApplicationAssignmentRequest,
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
      payload: Schemas.DeleteApplicationAuthenticationMethodRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteApplicationAuthenticationMethodRequest,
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
      payload: Schemas.DeleteApplicationGrantRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteApplicationGrantRequest,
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
      payload: Schemas.DeleteInlinePolicyFromPermissionSetRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteInlinePolicyFromPermissionSetRequest,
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
      payload: Schemas.DeleteInstanceRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteInstanceRequest,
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
      payload:
        Schemas.DeleteInstanceAccessControlAttributeConfigurationRequest.pipe(
          HttpApiSchema.asJson({
            contentType: "application/x-amz-json-1.1",
          }),
        ),
    },
    input: Schemas.DeleteInstanceAccessControlAttributeConfigurationRequest,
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
      payload: Schemas.DeletePermissionSetRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeletePermissionSetRequest,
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
      payload: Schemas.DeletePermissionsBoundaryFromPermissionSetRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeletePermissionsBoundaryFromPermissionSetRequest,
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
      payload: Schemas.DeleteTrustedTokenIssuerRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteTrustedTokenIssuerRequest,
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
      payload: Schemas.DescribeAccountAssignmentCreationStatusRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeAccountAssignmentCreationStatusRequest,
    output: Schemas.DescribeAccountAssignmentCreationStatusResponse,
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
      payload: Schemas.DescribeAccountAssignmentDeletionStatusRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeAccountAssignmentDeletionStatusRequest,
    output: Schemas.DescribeAccountAssignmentDeletionStatusResponse,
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
      payload: Schemas.DescribeApplicationRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeApplicationRequest,
    output: Schemas.DescribeApplicationResponse,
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
      payload: Schemas.DescribeApplicationAssignmentRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeApplicationAssignmentRequest,
    output: Schemas.DescribeApplicationAssignmentResponse,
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
      payload: Schemas.DescribeApplicationProviderRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeApplicationProviderRequest,
    output: Schemas.DescribeApplicationProviderResponse,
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
      payload: Schemas.DescribeInstanceRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeInstanceRequest,
    output: Schemas.DescribeInstanceResponse,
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
      payload:
        Schemas.DescribeInstanceAccessControlAttributeConfigurationRequest.pipe(
          HttpApiSchema.asJson({
            contentType: "application/x-amz-json-1.1",
          }),
        ),
    },
    input: Schemas.DescribeInstanceAccessControlAttributeConfigurationRequest,
    output: Schemas.DescribeInstanceAccessControlAttributeConfigurationResponse,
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
      payload: Schemas.DescribePermissionSetRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribePermissionSetRequest,
    output: Schemas.DescribePermissionSetResponse,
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
      payload: Schemas.DescribePermissionSetProvisioningStatusRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribePermissionSetProvisioningStatusRequest,
    output: Schemas.DescribePermissionSetProvisioningStatusResponse,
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
      payload: Schemas.DescribeRegionRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeRegionRequest,
    output: Schemas.DescribeRegionResponse,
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
      payload: Schemas.DescribeTrustedTokenIssuerRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeTrustedTokenIssuerRequest,
    output: Schemas.DescribeTrustedTokenIssuerResponse,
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
        Schemas.DetachCustomerManagedPolicyReferenceFromPermissionSetRequest.pipe(
          HttpApiSchema.asJson({
            contentType: "application/x-amz-json-1.1",
          }),
        ),
    },
    input: Schemas.DetachCustomerManagedPolicyReferenceFromPermissionSetRequest,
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
      payload: Schemas.DetachManagedPolicyFromPermissionSetRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DetachManagedPolicyFromPermissionSetRequest,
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
      payload: Schemas.GetApplicationAccessScopeRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetApplicationAccessScopeRequest,
    output: Schemas.GetApplicationAccessScopeResponse,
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
      payload: Schemas.GetApplicationAssignmentConfigurationRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetApplicationAssignmentConfigurationRequest,
    output: Schemas.GetApplicationAssignmentConfigurationResponse,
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
      payload: Schemas.GetApplicationAuthenticationMethodRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetApplicationAuthenticationMethodRequest,
    output: Schemas.GetApplicationAuthenticationMethodResponse,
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
      payload: Schemas.GetApplicationGrantRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetApplicationGrantRequest,
    output: Schemas.GetApplicationGrantResponse,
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
      payload: Schemas.GetApplicationSessionConfigurationRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetApplicationSessionConfigurationRequest,
    output: Schemas.GetApplicationSessionConfigurationResponse,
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
      payload: Schemas.GetInlinePolicyForPermissionSetRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetInlinePolicyForPermissionSetRequest,
    output: Schemas.GetInlinePolicyForPermissionSetResponse,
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
      payload: Schemas.GetPermissionsBoundaryForPermissionSetRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetPermissionsBoundaryForPermissionSetRequest,
    output: Schemas.GetPermissionsBoundaryForPermissionSetResponse,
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
      payload: Schemas.ListAccountAssignmentCreationStatusRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListAccountAssignmentCreationStatusRequest,
    output: Schemas.ListAccountAssignmentCreationStatusResponse,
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
      payload: Schemas.ListAccountAssignmentDeletionStatusRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListAccountAssignmentDeletionStatusRequest,
    output: Schemas.ListAccountAssignmentDeletionStatusResponse,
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
      payload: Schemas.ListAccountAssignmentsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListAccountAssignmentsRequest,
    output: Schemas.ListAccountAssignmentsResponse,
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
      payload: Schemas.ListAccountAssignmentsForPrincipalRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListAccountAssignmentsForPrincipalRequest,
    output: Schemas.ListAccountAssignmentsForPrincipalResponse,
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
      payload: Schemas.ListAccountsForProvisionedPermissionSetRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListAccountsForProvisionedPermissionSetRequest,
    output: Schemas.ListAccountsForProvisionedPermissionSetResponse,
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
      payload: Schemas.ListApplicationAccessScopesRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListApplicationAccessScopesRequest,
    output: Schemas.ListApplicationAccessScopesResponse,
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
      payload: Schemas.ListApplicationAssignmentsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListApplicationAssignmentsRequest,
    output: Schemas.ListApplicationAssignmentsResponse,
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
      payload: Schemas.ListApplicationAssignmentsForPrincipalRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListApplicationAssignmentsForPrincipalRequest,
    output: Schemas.ListApplicationAssignmentsForPrincipalResponse,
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
      payload: Schemas.ListApplicationAuthenticationMethodsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListApplicationAuthenticationMethodsRequest,
    output: Schemas.ListApplicationAuthenticationMethodsResponse,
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
      payload: Schemas.ListApplicationGrantsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListApplicationGrantsRequest,
    output: Schemas.ListApplicationGrantsResponse,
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
      payload: Schemas.ListApplicationProvidersRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListApplicationProvidersRequest,
    output: Schemas.ListApplicationProvidersResponse,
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
      payload: Schemas.ListApplicationsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListApplicationsRequest,
    output: Schemas.ListApplicationsResponse,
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
      payload:
        Schemas.ListCustomerManagedPolicyReferencesInPermissionSetRequest.pipe(
          HttpApiSchema.asJson({
            contentType: "application/x-amz-json-1.1",
          }),
        ),
    },
    input: Schemas.ListCustomerManagedPolicyReferencesInPermissionSetRequest,
    output: Schemas.ListCustomerManagedPolicyReferencesInPermissionSetResponse,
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
      payload: Schemas.ListInstancesRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListInstancesRequest,
    output: Schemas.ListInstancesResponse,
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
      payload: Schemas.ListManagedPoliciesInPermissionSetRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListManagedPoliciesInPermissionSetRequest,
    output: Schemas.ListManagedPoliciesInPermissionSetResponse,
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
      payload: Schemas.ListPermissionSetProvisioningStatusRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListPermissionSetProvisioningStatusRequest,
    output: Schemas.ListPermissionSetProvisioningStatusResponse,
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
      payload: Schemas.ListPermissionSetsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListPermissionSetsRequest,
    output: Schemas.ListPermissionSetsResponse,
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
      payload: Schemas.ListPermissionSetsProvisionedToAccountRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListPermissionSetsProvisionedToAccountRequest,
    output: Schemas.ListPermissionSetsProvisionedToAccountResponse,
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
      payload: Schemas.ListRegionsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListRegionsRequest,
    output: Schemas.ListRegionsResponse,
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
      payload: Schemas.ListTagsForResourceRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListTagsForResourceRequest,
    output: Schemas.ListTagsForResourceResponse,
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
      payload: Schemas.ListTrustedTokenIssuersRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListTrustedTokenIssuersRequest,
    output: Schemas.ListTrustedTokenIssuersResponse,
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
      payload: Schemas.ProvisionPermissionSetRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ProvisionPermissionSetRequest,
    output: Schemas.ProvisionPermissionSetResponse,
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
      payload: Schemas.PutApplicationAccessScopeRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.PutApplicationAccessScopeRequest,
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
      payload: Schemas.PutApplicationAssignmentConfigurationRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.PutApplicationAssignmentConfigurationRequest,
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
      payload: Schemas.PutApplicationAuthenticationMethodRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.PutApplicationAuthenticationMethodRequest,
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
      payload: Schemas.PutApplicationGrantRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.PutApplicationGrantRequest,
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
      payload: Schemas.PutApplicationSessionConfigurationRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.PutApplicationSessionConfigurationRequest,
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
      payload: Schemas.PutInlinePolicyToPermissionSetRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.PutInlinePolicyToPermissionSetRequest,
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
      payload: Schemas.PutPermissionsBoundaryToPermissionSetRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.PutPermissionsBoundaryToPermissionSetRequest,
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
      payload: Schemas.RemoveRegionRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.RemoveRegionRequest,
    output: Schemas.RemoveRegionResponse,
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
      payload: Schemas.TagResourceRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.TagResourceRequest,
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
      payload: Schemas.UntagResourceRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UntagResourceRequest,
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
      payload: Schemas.UpdateApplicationRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateApplicationRequest,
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
      payload: Schemas.UpdateInstanceRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateInstanceRequest,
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
      payload:
        Schemas.UpdateInstanceAccessControlAttributeConfigurationRequest.pipe(
          HttpApiSchema.asJson({
            contentType: "application/x-amz-json-1.1",
          }),
        ),
    },
    input: Schemas.UpdateInstanceAccessControlAttributeConfigurationRequest,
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
      payload: Schemas.UpdatePermissionSetRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdatePermissionSetRequest,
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
      payload: Schemas.UpdateTrustedTokenIssuerRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateTrustedTokenIssuerRequest,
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
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssoAdminService)(addRegionOperation()),
  );

/** Attaches the specified customer managed policy to the specified PermissionSet. Success means AWS accepted the request. */
export const makeAttachCustomerManagedPolicyReferenceToPermissionSet = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssoAdminService)(
      attachCustomerManagedPolicyReferenceToPermissionSetOperation(),
    ),
  );

/** Attaches an Amazon Web Services managed policy ARN to a permission set. Success means AWS accepted the request. */
export const makeAttachManagedPolicyToPermissionSet = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssoAdminService)(
      attachManagedPolicyToPermissionSetOperation(),
    ),
  );

/** Assigns access to a principal for a specified Amazon Web Services account using a specified permission set. */
export const makeCreateAccountAssignment = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssoAdminService)(createAccountAssignmentOperation()),
  );

/** Creates an OAuth 2.0 customer managed application in IAM Identity Center for the given application provider. */
export const makeCreateApplication = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssoAdminService)(createApplicationOperation()),
  );

/** Grant application access to a user or group. Success means AWS accepted the request. */
export const makeCreateApplicationAssignment = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssoAdminService)(createApplicationAssignmentOperation()),
  );

/** Creates an instance of IAM Identity Center for a standalone Amazon Web Services account that is not managed by Organizations or a member Amazon Web Services account in an organization. You can create only one instance per account and across all Amazon Web Services Regions. */
export const makeCreateInstance = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssoAdminService)(createInstanceOperation()),
  );

/** Enables the attributes-based access control (ABAC) feature for the specified IAM Identity Center instance. You can also specify new attributes to add to your ABAC configuration during the enabling process. For more information about ABAC, see Attribute-Based Access Control in the IAM Identity Center User Guide. Success means AWS accepted the request. */
export const makeCreateInstanceAccessControlAttributeConfiguration = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssoAdminService)(
      createInstanceAccessControlAttributeConfigurationOperation(),
    ),
  );

/** Creates a permission set within a specified IAM Identity Center instance. */
export const makeCreatePermissionSet = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssoAdminService)(createPermissionSetOperation()),
  );

/** Creates a connection to a trusted token issuer in an instance of IAM Identity Center. A trusted token issuer enables trusted identity propagation to be used with applications that authenticate outside of Amazon Web Services. */
export const makeCreateTrustedTokenIssuer = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssoAdminService)(createTrustedTokenIssuerOperation()),
  );

/** Deletes a principal's access from a specified Amazon Web Services account using a specified permission set. */
export const makeDeleteAccountAssignment = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssoAdminService)(deleteAccountAssignmentOperation()),
  );

/** Deletes the association with the application. The connected service resource still exists. Success means AWS accepted the request. */
export const makeDeleteApplication = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssoAdminService)(deleteApplicationOperation()),
  );

/** Deletes an IAM Identity Center access scope from an application. Success means AWS accepted the request. */
export const makeDeleteApplicationAccessScope = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssoAdminService)(deleteApplicationAccessScopeOperation()),
  );

/** Revoke application access to an application by deleting application assignments for a user or group. Success means AWS accepted the request. */
export const makeDeleteApplicationAssignment = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssoAdminService)(deleteApplicationAssignmentOperation()),
  );

/** Deletes an authentication method from an application. Success means AWS accepted the request. */
export const makeDeleteApplicationAuthenticationMethod = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssoAdminService)(
      deleteApplicationAuthenticationMethodOperation(),
    ),
  );

/** Deletes a grant from an application. Success means AWS accepted the request. */
export const makeDeleteApplicationGrant = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssoAdminService)(deleteApplicationGrantOperation()),
  );

/** Deletes the inline policy from a specified permission set. Success means AWS accepted the request. */
export const makeDeleteInlinePolicyFromPermissionSet = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssoAdminService)(
      deleteInlinePolicyFromPermissionSetOperation(),
    ),
  );

/** Deletes the instance of IAM Identity Center. Only the account that owns the instance can call this API. Neither the delegated administrator nor member account can delete the organization instance, but those roles can delete their own instance. Success means AWS accepted the request. */
export const makeDeleteInstance = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssoAdminService)(deleteInstanceOperation()),
  );

/** Disables the attributes-based access control (ABAC) feature for the specified IAM Identity Center instance and deletes all of the attribute mappings that have been configured. Once deleted, any attributes that are received from an identity source and any custom attributes you have previously configured will not be passed. For more information about ABAC, see Attribute-Based Access Control in the IAM Identity Center User Guide. Success means AWS accepted the request. */
export const makeDeleteInstanceAccessControlAttributeConfiguration = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssoAdminService)(
      deleteInstanceAccessControlAttributeConfigurationOperation(),
    ),
  );

/** Deletes the specified permission set. Success means AWS accepted the request. */
export const makeDeletePermissionSet = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssoAdminService)(deletePermissionSetOperation()),
  );

/** Deletes the permissions boundary from a specified PermissionSet. Success means AWS accepted the request. */
export const makeDeletePermissionsBoundaryFromPermissionSet = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssoAdminService)(
      deletePermissionsBoundaryFromPermissionSetOperation(),
    ),
  );

/** Deletes a trusted token issuer configuration from an instance of IAM Identity Center. Success means AWS accepted the request. */
export const makeDeleteTrustedTokenIssuer = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssoAdminService)(deleteTrustedTokenIssuerOperation()),
  );

/** Describes the status of the assignment creation request. */
export const makeDescribeAccountAssignmentCreationStatus = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssoAdminService)(
      describeAccountAssignmentCreationStatusOperation(),
    ),
  );

/** Describes the status of the assignment deletion request. */
export const makeDescribeAccountAssignmentDeletionStatus = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssoAdminService)(
      describeAccountAssignmentDeletionStatusOperation(),
    ),
  );

/** Retrieves the details of an application associated with an instance of IAM Identity Center. */
export const makeDescribeApplication = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssoAdminService)(describeApplicationOperation()),
  );

/** Retrieves a direct assignment of a user or group to an application. If the user doesn’t have a direct assignment to the application, the user may still have access to the application through a group. Therefore, don’t use this API to test access to an application for a user. Instead use ListApplicationAssignmentsForPrincipal. */
export const makeDescribeApplicationAssignment = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssoAdminService)(
      describeApplicationAssignmentOperation(),
    ),
  );

/** Retrieves details about a provider that can be used to connect an Amazon Web Services managed application or customer managed application to IAM Identity Center. */
export const makeDescribeApplicationProvider = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssoAdminService)(describeApplicationProviderOperation()),
  );

/** Returns the details of an instance of IAM Identity Center. The status can be one of the following: */
export const makeDescribeInstance = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssoAdminService)(describeInstanceOperation()),
  );

/** Returns the list of IAM Identity Center identity store attributes that have been configured to work with attributes-based access control (ABAC) for the specified IAM Identity Center instance. This will not return attributes configured and sent by an external identity provider. For more information about ABAC, see Attribute-Based Access Control in the IAM Identity Center User Guide. */
export const makeDescribeInstanceAccessControlAttributeConfiguration = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssoAdminService)(
      describeInstanceAccessControlAttributeConfigurationOperation(),
    ),
  );

/** Gets the details of the permission set. */
export const makeDescribePermissionSet = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssoAdminService)(describePermissionSetOperation()),
  );

/** Describes the status for the given permission set provisioning request. */
export const makeDescribePermissionSetProvisioningStatus = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssoAdminService)(
      describePermissionSetProvisioningStatusOperation(),
    ),
  );

/** Retrieves details about a specific Region enabled in an IAM Identity Center instance. Details include the Region name, current status (ACTIVE, ADDING, or REMOVING), the date when the Region was added, and whether it is the primary Region. The request must be made from one of the enabled Regions of the IAM Identity Center instance. */
export const makeDescribeRegion = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssoAdminService)(describeRegionOperation()),
  );

/** Retrieves details about a trusted token issuer configuration stored in an instance of IAM Identity Center. Details include the name of the trusted token issuer, the issuer URL, and the path of the source attribute and the destination attribute for a trusted token issuer configuration. */
export const makeDescribeTrustedTokenIssuer = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssoAdminService)(describeTrustedTokenIssuerOperation()),
  );

/** Detaches the specified customer managed policy from the specified PermissionSet. Success means AWS accepted the request. */
export const makeDetachCustomerManagedPolicyReferenceFromPermissionSet = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssoAdminService)(
      detachCustomerManagedPolicyReferenceFromPermissionSetOperation(),
    ),
  );

/** Detaches the attached Amazon Web Services managed policy ARN from the specified permission set. Success means AWS accepted the request. */
export const makeDetachManagedPolicyFromPermissionSet = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssoAdminService)(
      detachManagedPolicyFromPermissionSetOperation(),
    ),
  );

/** Retrieves the authorized targets for an IAM Identity Center access scope for an application. */
export const makeGetApplicationAccessScope = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssoAdminService)(getApplicationAccessScopeOperation()),
  );

/** Retrieves the configuration of PutApplicationAssignmentConfiguration. */
export const makeGetApplicationAssignmentConfiguration = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssoAdminService)(
      getApplicationAssignmentConfigurationOperation(),
    ),
  );

/** Retrieves details about an authentication method used by an application. */
export const makeGetApplicationAuthenticationMethod = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssoAdminService)(
      getApplicationAuthenticationMethodOperation(),
    ),
  );

/** Retrieves details about an application grant. */
export const makeGetApplicationGrant = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssoAdminService)(getApplicationGrantOperation()),
  );

/** Retrieves the session configuration for an application in IAM Identity Center. */
export const makeGetApplicationSessionConfiguration = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssoAdminService)(
      getApplicationSessionConfigurationOperation(),
    ),
  );

/** Obtains the inline policy assigned to the permission set. */
export const makeGetInlinePolicyForPermissionSet = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssoAdminService)(
      getInlinePolicyForPermissionSetOperation(),
    ),
  );

/** Obtains the permissions boundary for a specified PermissionSet. */
export const makeGetPermissionsBoundaryForPermissionSet = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssoAdminService)(
      getPermissionsBoundaryForPermissionSetOperation(),
    ),
  );

/** Lists the status of the Amazon Web Services account assignment creation requests for a specified IAM Identity Center instance. This call returns one page. Use listAccountAssignmentCreationStatusPages to read subsequent pages. */
export const makeListAccountAssignmentCreationStatus = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssoAdminService)(
      listAccountAssignmentCreationStatusOperation(),
    ),
  );

/** Lists the status of the Amazon Web Services account assignment deletion requests for a specified IAM Identity Center instance. This call returns one page. Use listAccountAssignmentDeletionStatusPages to read subsequent pages. */
export const makeListAccountAssignmentDeletionStatus = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssoAdminService)(
      listAccountAssignmentDeletionStatusOperation(),
    ),
  );

/** Lists the assignee of the specified Amazon Web Services account with the specified permission set. This call returns one page. Use listAccountAssignmentsPages to read subsequent pages. */
export const makeListAccountAssignments = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssoAdminService)(listAccountAssignmentsOperation()),
  );

/** Retrieves a list of the IAM Identity Center associated Amazon Web Services accounts that the principal has access to. This action must be called from the management account containing your organization instance of IAM Identity Center. This action is not valid for account instances of IAM Identity Center. This call returns one page. Use listAccountAssignmentsForPrincipalPages to read subsequent pages. */
export const makeListAccountAssignmentsForPrincipal = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssoAdminService)(
      listAccountAssignmentsForPrincipalOperation(),
    ),
  );

/** Lists all the Amazon Web Services accounts where the specified permission set is provisioned. This call returns one page. Use listAccountsForProvisionedPermissionSetPages to read subsequent pages. */
export const makeListAccountsForProvisionedPermissionSet = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssoAdminService)(
      listAccountsForProvisionedPermissionSetOperation(),
    ),
  );

/** Lists the access scopes and authorized targets associated with an application. This call returns one page. Use listApplicationAccessScopesPages to read subsequent pages. */
export const makeListApplicationAccessScopes = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssoAdminService)(listApplicationAccessScopesOperation()),
  );

/** Lists Amazon Web Services account users that are assigned to an application. This call returns one page. Use listApplicationAssignmentsPages to read subsequent pages. */
export const makeListApplicationAssignments = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssoAdminService)(listApplicationAssignmentsOperation()),
  );

/** Lists the applications to which a specified principal is assigned. You must provide a filter when calling this action from a member account against your organization instance of IAM Identity Center. A filter is not required when called from the management account against an organization instance of IAM Identity Center, or from a member account against an account instance of IAM Identity Center in the same account. This call returns one page. Use listApplicationAssignmentsForPrincipalPages to read subsequent pages. */
export const makeListApplicationAssignmentsForPrincipal = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssoAdminService)(
      listApplicationAssignmentsForPrincipalOperation(),
    ),
  );

/** Lists all of the authentication methods supported by the specified application. This call returns one page. Use listApplicationAuthenticationMethodsPages to read subsequent pages. */
export const makeListApplicationAuthenticationMethods = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssoAdminService)(
      listApplicationAuthenticationMethodsOperation(),
    ),
  );

/** List the grants associated with an application. This call returns one page. Use listApplicationGrantsPages to read subsequent pages. */
export const makeListApplicationGrants = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssoAdminService)(listApplicationGrantsOperation()),
  );

/** Lists the application providers configured in the IAM Identity Center identity store. This call returns one page. Use listApplicationProvidersPages to read subsequent pages. */
export const makeListApplicationProviders = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssoAdminService)(listApplicationProvidersOperation()),
  );

/** Lists all applications associated with the instance of IAM Identity Center. When listing applications for an organization instance in the management account, member accounts must use the applicationAccount parameter to filter the list to only applications created from that account. When listing applications for an account instance in the same member account, a filter is not required. This call returns one page. Use listApplicationsPages to read subsequent pages. */
export const makeListApplications = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssoAdminService)(listApplicationsOperation()),
  );

/** Lists all customer managed policies attached to a specified PermissionSet. This call returns one page. Use listCustomerManagedPolicyReferencesInPermissionSetPages to read subsequent pages. */
export const makeListCustomerManagedPolicyReferencesInPermissionSet = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssoAdminService)(
      listCustomerManagedPolicyReferencesInPermissionSetOperation(),
    ),
  );

/** Lists the details of the organization and account instances of IAM Identity Center that were created in or visible to the account calling this API. This call returns one page. Use listInstancesPages to read subsequent pages. */
export const makeListInstances = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssoAdminService)(listInstancesOperation()),
  );

/** Lists the Amazon Web Services managed policy that is attached to a specified permission set. This call returns one page. Use listManagedPoliciesInPermissionSetPages to read subsequent pages. */
export const makeListManagedPoliciesInPermissionSet = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssoAdminService)(
      listManagedPoliciesInPermissionSetOperation(),
    ),
  );

/** Lists the status of the permission set provisioning requests for a specified IAM Identity Center instance. This call returns one page. Use listPermissionSetProvisioningStatusPages to read subsequent pages. */
export const makeListPermissionSetProvisioningStatus = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssoAdminService)(
      listPermissionSetProvisioningStatusOperation(),
    ),
  );

/** Lists the PermissionSets in an IAM Identity Center instance. This call returns one page. Use listPermissionSetsPages to read subsequent pages. */
export const makeListPermissionSets = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssoAdminService)(listPermissionSetsOperation()),
  );

/** Lists all the permission sets that are provisioned to a specified Amazon Web Services account. This call returns one page. Use listPermissionSetsProvisionedToAccountPages to read subsequent pages. */
export const makeListPermissionSetsProvisionedToAccount = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssoAdminService)(
      listPermissionSetsProvisionedToAccountOperation(),
    ),
  );

/** Lists all enabled Regions of an IAM Identity Center instance, including those that are being added or removed. This operation returns Regions with ACTIVE, ADDING, or REMOVING status. This call returns one page. Use listRegionsPages to read subsequent pages. */
export const makeListRegions = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssoAdminService)(listRegionsOperation()),
  );

/** Lists the tags that are attached to a specified resource. This call returns one page. Use listTagsForResourcePages to read subsequent pages. */
export const makeListTagsForResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssoAdminService)(listTagsForResourceOperation()),
  );

/** Lists all the trusted token issuers configured in an instance of IAM Identity Center. This call returns one page. Use listTrustedTokenIssuersPages to read subsequent pages. */
export const makeListTrustedTokenIssuers = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssoAdminService)(listTrustedTokenIssuersOperation()),
  );

/** The process by which a specified permission set is provisioned to the specified target. */
export const makeProvisionPermissionSet = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssoAdminService)(provisionPermissionSetOperation()),
  );

/** Adds or updates the list of authorized targets for an IAM Identity Center access scope for an application. Success means AWS accepted the request. */
export const makePutApplicationAccessScope = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssoAdminService)(putApplicationAccessScopeOperation()),
  );

/** Configure how users gain access to an application. If AssignmentsRequired is true (default value), users don’t have access to the application unless an assignment is created using the CreateApplicationAssignment API. If false, all users have access to the application. If an assignment is created using CreateApplicationAssignment., the user retains access if AssignmentsRequired is set to true. Success means AWS accepted the request. */
export const makePutApplicationAssignmentConfiguration = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssoAdminService)(
      putApplicationAssignmentConfigurationOperation(),
    ),
  );

/** Adds or updates an authentication method for an application. Success means AWS accepted the request. */
export const makePutApplicationAuthenticationMethod = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssoAdminService)(
      putApplicationAuthenticationMethodOperation(),
    ),
  );

/** Creates a configuration for an application to use grants. Conceptually grants are authorization to request actions related to tokens. This configuration will be used when parties are requesting and receiving tokens during the trusted identity propagation process. For more information on the IAM Identity Center supported grant workflows, see SAML 2.0 and OAuth 2.0. Success means AWS accepted the request. */
export const makePutApplicationGrant = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssoAdminService)(putApplicationGrantOperation()),
  );

/** Updates the session configuration for an application in IAM Identity Center. Success means AWS accepted the request. */
export const makePutApplicationSessionConfiguration = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssoAdminService)(
      putApplicationSessionConfigurationOperation(),
    ),
  );

/** Attaches an inline policy to a permission set. Success means AWS accepted the request. */
export const makePutInlinePolicyToPermissionSet = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssoAdminService)(
      putInlinePolicyToPermissionSetOperation(),
    ),
  );

/** Attaches an Amazon Web Services managed or customer managed policy to the specified PermissionSet as a permissions boundary. Success means AWS accepted the request. */
export const makePutPermissionsBoundaryToPermissionSet = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssoAdminService)(
      putPermissionsBoundaryToPermissionSetOperation(),
    ),
  );

/** Removes an additional Region from an IAM Identity Center instance. This operation initiates an asynchronous workflow to clean up IAM Identity Center resources in the specified additional Region. The Region status is set to REMOVING and the Region record is deleted when the workflow completes. The request must be made from the primary Region. The target Region cannot be the primary Region, and no other add or remove Region workflows can be in progress. */
export const makeRemoveRegion = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssoAdminService)(removeRegionOperation()),
  );

/** Associates a set of tags with a specified resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssoAdminService)(tagResourceOperation()),
  );

/** Disassociates a set of tags from a specified resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssoAdminService)(untagResourceOperation()),
  );

/** Updates application properties. Success means AWS accepted the request. */
export const makeUpdateApplication = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssoAdminService)(updateApplicationOperation()),
  );

/** Update the details for the instance of IAM Identity Center that is owned by the Amazon Web Services account. Success means AWS accepted the request. */
export const makeUpdateInstance = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssoAdminService)(updateInstanceOperation()),
  );

/** Updates the IAM Identity Center identity store attributes that you can use with the IAM Identity Center instance for attributes-based access control (ABAC). When using an external identity provider as an identity source, you can pass attributes through the SAML assertion as an alternative to configuring attributes from the IAM Identity Center identity store. If a SAML assertion passes any of these attributes, IAM Identity Center replaces the attribute value with the value from the IAM Identity Center identity store. For more information about ABAC, see Attribute-Based Access Control in the IAM Identity Center User Guide. Success means AWS accepted the request. */
export const makeUpdateInstanceAccessControlAttributeConfiguration = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssoAdminService)(
      updateInstanceAccessControlAttributeConfigurationOperation(),
    ),
  );

/** Updates an existing permission set. Success means AWS accepted the request. */
export const makeUpdatePermissionSet = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssoAdminService)(updatePermissionSetOperation()),
  );

/** Updates the name of the trusted token issuer, or the path of a source attribute or destination attribute for a trusted token issuer configuration. Success means AWS accepted the request. */
export const makeUpdateTrustedTokenIssuer = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssoAdminService)(updateTrustedTokenIssuerOperation()),
  );

/** The makeSSOAdminClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeSSOAdminClient = /* @__PURE__ */ FxEffect.map(
  AwsClient,
  (aws) => {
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
    const listTagsForResourceOperationDefinition =
      listTagsForResourceOperation();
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
      createAccountAssignment: bindOperation(
        createAccountAssignmentOperation(),
      ),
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
      deleteAccountAssignment: bindOperation(
        deleteAccountAssignmentOperation(),
      ),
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
      listTagsForResource: bindOperation(
        listTagsForResourceOperationDefinition,
      ),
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
      listCustomerManagedPolicyReferencesInPermissionSetPages:
        bindOperationPages(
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
  },
);
