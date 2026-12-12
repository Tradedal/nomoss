import { awsHttpApiClient as AwsClient } from "@nomoss/aws-sdk-core";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import * as FxEffect from "effect/Effect";
import * as HttpApiSchema from "effect/http-api/HttpApiSchema";
import * as Schemas from "./schemas.js";

export const cognitoIdentityProviderService: AwsServiceDefinition = {
  service:
    "com.amazonaws.cognitoidentityprovider#AWSCognitoIdentityProviderService",
  version: "2016-04-18",
  protocol: "awsJson1_1",
  signingName: "cognito-idp",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://cognito-idp.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://cognito-idp.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cognito-idp.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cognito-idp.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cognito-idp.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cognito-idp.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://cognito-idp-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://cognito-idp-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cognito-idp-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cognito-idp-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cognito-idp-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cognito-idp-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws"],
        url: "https://cognito-idp.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://cognito-idp.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://cognito-idp.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cognito-idp.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cognito-idp.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cognito-idp.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cognito-idp.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://cognito-idp-fips.{region}.api.aws",
      },
      {
        locations: ["us-east-1", "us-east-2", "us-west-1", "us-west-2"],
        url: "https://cognito-idp-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://cognito-idp-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cognito-idp-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cognito-idp-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cognito-idp-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cognito-idp-fips.{region}.api.amazonwebservices.eu",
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

const cognitoIdentityProviderErrorInvalidParameterException = {
  name: "InvalidParameterException",
  retryable: null,
  schema: Schemas.InvalidParameterException,
};

const cognitoIdentityProviderErrorOperationNotEnabledException = {
  name: "OperationNotEnabledException",
  retryable: null,
  schema: Schemas.OperationNotEnabledException,
};

const cognitoIdentityProviderErrorUserImportInProgressException = {
  name: "UserImportInProgressException",
  retryable: null,
  schema: Schemas.UserImportInProgressException,
};

const cognitoIdentityProviderErrorNotAuthorizedException = {
  name: "NotAuthorizedException",
  retryable: null,
  schema: Schemas.NotAuthorizedException,
};

const cognitoIdentityProviderErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas.ResourceNotFoundException,
};

const cognitoIdentityProviderErrorTooManyRequestsException = {
  name: "TooManyRequestsException",
  retryable: null,
  schema: Schemas.TooManyRequestsException,
};

const cognitoIdentityProviderErrorInternalErrorException = {
  name: "InternalErrorException",
  retryable: null,
  schema: Schemas.InternalErrorException,
};

const cognitoIdentityProviderErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: Schemas.LimitExceededException,
};

const cognitoIdentityProviderErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas.AccessDeniedException,
};

const cognitoIdentityProviderErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas.InternalServerException,
};

const cognitoIdentityProviderErrorUserNotFoundException = {
  name: "UserNotFoundException",
  retryable: null,
  schema: Schemas.UserNotFoundException,
};

const cognitoIdentityProviderErrorInvalidLambdaResponseException = {
  name: "InvalidLambdaResponseException",
  retryable: null,
  schema: Schemas.InvalidLambdaResponseException,
};

const cognitoIdentityProviderErrorTooManyFailedAttemptsException = {
  name: "TooManyFailedAttemptsException",
  retryable: null,
  schema: Schemas.TooManyFailedAttemptsException,
};

const cognitoIdentityProviderErrorUnexpectedLambdaException = {
  name: "UnexpectedLambdaException",
  retryable: null,
  schema: Schemas.UnexpectedLambdaException,
};

const cognitoIdentityProviderErrorUserLambdaValidationException = {
  name: "UserLambdaValidationException",
  retryable: null,
  schema: Schemas.UserLambdaValidationException,
};

const cognitoIdentityProviderErrorCodeDeliveryFailureException = {
  name: "CodeDeliveryFailureException",
  retryable: null,
  schema: Schemas.CodeDeliveryFailureException,
};

const cognitoIdentityProviderErrorInvalidPasswordException = {
  name: "InvalidPasswordException",
  retryable: null,
  schema: Schemas.InvalidPasswordException,
};

const cognitoIdentityProviderErrorInvalidSmsRoleAccessPolicyException = {
  name: "InvalidSmsRoleAccessPolicyException",
  retryable: null,
  schema: Schemas.InvalidSmsRoleAccessPolicyException,
};

const cognitoIdentityProviderErrorInvalidSmsRoleTrustRelationshipException = {
  name: "InvalidSmsRoleTrustRelationshipException",
  retryable: null,
  schema: Schemas.InvalidSmsRoleTrustRelationshipException,
};

const cognitoIdentityProviderErrorPreconditionNotMetException = {
  name: "PreconditionNotMetException",
  retryable: null,
  schema: Schemas.PreconditionNotMetException,
};

const cognitoIdentityProviderErrorUnsupportedUserStateException = {
  name: "UnsupportedUserStateException",
  retryable: null,
  schema: Schemas.UnsupportedUserStateException,
};

const cognitoIdentityProviderErrorUsernameExistsException = {
  name: "UsernameExistsException",
  retryable: null,
  schema: Schemas.UsernameExistsException,
};

const cognitoIdentityProviderErrorUserNotConfirmedException = {
  name: "UserNotConfirmedException",
  retryable: null,
  schema: Schemas.UserNotConfirmedException,
};

const cognitoIdentityProviderErrorAliasExistsException = {
  name: "AliasExistsException",
  retryable: null,
  schema: Schemas.AliasExistsException,
};

const cognitoIdentityProviderErrorInvalidUserPoolConfigurationException = {
  name: "InvalidUserPoolConfigurationException",
  retryable: null,
  schema: Schemas.InvalidUserPoolConfigurationException,
};

const cognitoIdentityProviderErrorInvalidEmailRoleAccessPolicyException = {
  name: "InvalidEmailRoleAccessPolicyException",
  retryable: null,
  schema: Schemas.InvalidEmailRoleAccessPolicyException,
};

const cognitoIdentityProviderErrorMFAMethodNotFoundException = {
  name: "MFAMethodNotFoundException",
  retryable: null,
  schema: Schemas.MFAMethodNotFoundException,
};

const cognitoIdentityProviderErrorPasswordResetRequiredException = {
  name: "PasswordResetRequiredException",
  retryable: null,
  schema: Schemas.PasswordResetRequiredException,
};

const cognitoIdentityProviderErrorUnsupportedOperationException = {
  name: "UnsupportedOperationException",
  retryable: null,
  schema: Schemas.UnsupportedOperationException,
};

const cognitoIdentityProviderErrorFeatureUnavailableInTierException = {
  name: "FeatureUnavailableInTierException",
  retryable: null,
  schema: Schemas.FeatureUnavailableInTierException,
};

const cognitoIdentityProviderErrorUserPoolAddOnNotEnabledException = {
  name: "UserPoolAddOnNotEnabledException",
  retryable: null,
  schema: Schemas.UserPoolAddOnNotEnabledException,
};

const cognitoIdentityProviderErrorCodeMismatchException = {
  name: "CodeMismatchException",
  retryable: null,
  schema: Schemas.CodeMismatchException,
};

const cognitoIdentityProviderErrorExpiredCodeException = {
  name: "ExpiredCodeException",
  retryable: null,
  schema: Schemas.ExpiredCodeException,
};

const cognitoIdentityProviderErrorPasswordHistoryPolicyViolationException = {
  name: "PasswordHistoryPolicyViolationException",
  retryable: null,
  schema: Schemas.PasswordHistoryPolicyViolationException,
};

const cognitoIdentityProviderErrorSoftwareTokenMFANotFoundException = {
  name: "SoftwareTokenMFANotFoundException",
  retryable: null,
  schema: Schemas.SoftwareTokenMFANotFoundException,
};

const cognitoIdentityProviderErrorConcurrentModificationException = {
  name: "ConcurrentModificationException",
  retryable: null,
  schema: Schemas.ConcurrentModificationException,
};

const cognitoIdentityProviderErrorForbiddenException = {
  name: "ForbiddenException",
  retryable: null,
  schema: Schemas.ForbiddenException,
};

const cognitoIdentityProviderErrorWebAuthnChallengeNotFoundException = {
  name: "WebAuthnChallengeNotFoundException",
  retryable: null,
  schema: Schemas.WebAuthnChallengeNotFoundException,
};

const cognitoIdentityProviderErrorWebAuthnClientMismatchException = {
  name: "WebAuthnClientMismatchException",
  retryable: null,
  schema: Schemas.WebAuthnClientMismatchException,
};

const cognitoIdentityProviderErrorWebAuthnCredentialNotSupportedException = {
  name: "WebAuthnCredentialNotSupportedException",
  retryable: null,
  schema: Schemas.WebAuthnCredentialNotSupportedException,
};

const cognitoIdentityProviderErrorWebAuthnNotEnabledException = {
  name: "WebAuthnNotEnabledException",
  retryable: null,
  schema: Schemas.WebAuthnNotEnabledException,
};

const cognitoIdentityProviderErrorWebAuthnOriginNotAllowedException = {
  name: "WebAuthnOriginNotAllowedException",
  retryable: null,
  schema: Schemas.WebAuthnOriginNotAllowedException,
};

const cognitoIdentityProviderErrorWebAuthnRelyingPartyMismatchException = {
  name: "WebAuthnRelyingPartyMismatchException",
  retryable: null,
  schema: Schemas.WebAuthnRelyingPartyMismatchException,
};

const cognitoIdentityProviderErrorDeviceKeyExistsException = {
  name: "DeviceKeyExistsException",
  retryable: null,
  schema: Schemas.DeviceKeyExistsException,
};

const cognitoIdentityProviderErrorGroupExistsException = {
  name: "GroupExistsException",
  retryable: null,
  schema: Schemas.GroupExistsException,
};

const cognitoIdentityProviderErrorDuplicateProviderException = {
  name: "DuplicateProviderException",
  retryable: null,
  schema: Schemas.DuplicateProviderException,
};

const cognitoIdentityProviderErrorManagedLoginBrandingExistsException = {
  name: "ManagedLoginBrandingExistsException",
  retryable: null,
  schema: Schemas.ManagedLoginBrandingExistsException,
};

const cognitoIdentityProviderErrorTermsExistsException = {
  name: "TermsExistsException",
  retryable: null,
  schema: Schemas.TermsExistsException,
};

const cognitoIdentityProviderErrorUserPoolTaggingException = {
  name: "UserPoolTaggingException",
  retryable: null,
  schema: Schemas.UserPoolTaggingException,
};

const cognitoIdentityProviderErrorTierChangeNotAllowedException = {
  name: "TierChangeNotAllowedException",
  retryable: null,
  schema: Schemas.TierChangeNotAllowedException,
};

const cognitoIdentityProviderErrorInvalidOAuthFlowException = {
  name: "InvalidOAuthFlowException",
  retryable: null,
  schema: Schemas.InvalidOAuthFlowException,
};

const cognitoIdentityProviderErrorScopeDoesNotExistException = {
  name: "ScopeDoesNotExistException",
  retryable: null,
  schema: Schemas.ScopeDoesNotExistException,
};

const cognitoIdentityProviderErrorUnsupportedIdentityProviderException = {
  name: "UnsupportedIdentityProviderException",
  retryable: null,
  schema: Schemas.UnsupportedIdentityProviderException,
};

const cognitoIdentityProviderErrorRefreshTokenReuseException = {
  name: "RefreshTokenReuseException",
  retryable: null,
  schema: Schemas.RefreshTokenReuseException,
};

const cognitoIdentityProviderErrorUnsupportedTokenTypeException = {
  name: "UnsupportedTokenTypeException",
  retryable: null,
  schema: Schemas.UnsupportedTokenTypeException,
};

const cognitoIdentityProviderErrorUnauthorizedException = {
  name: "UnauthorizedException",
  retryable: null,
  schema: Schemas.UnauthorizedException,
};

const cognitoIdentityProviderErrorWebAuthnConfigurationMissingException = {
  name: "WebAuthnConfigurationMissingException",
  retryable: null,
  schema: Schemas.WebAuthnConfigurationMissingException,
};

const cognitoIdentityProviderErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas.ServiceQuotaExceededException,
};

const cognitoIdentityProviderErrorEnableSoftwareTokenMFAException = {
  name: "EnableSoftwareTokenMFAException",
  retryable: null,
  schema: Schemas.EnableSoftwareTokenMFAException,
};

const addCustomAttributesOperation = () =>
  ({
    name: "AddCustomAttributes",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.AddCustomAttributes",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.AddCustomAttributesRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.AddCustomAttributesRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorUserImportInProgressException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const addUserPoolClientSecretOperation = () =>
  ({
    name: "AddUserPoolClientSecret",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSCognitoIdentityProviderService.AddUserPoolClientSecret",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.AddUserPoolClientSecretRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.AddUserPoolClientSecretRequest,
    output: Schemas.AddUserPoolClientSecretResponse,
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorLimitExceededException,
      cognitoIdentityProviderErrorAccessDeniedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalServerException,
    ],
  }) as const;

const adminAddUserToGroupOperation = () =>
  ({
    name: "AdminAddUserToGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.AdminAddUserToGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.AdminAddUserToGroupRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.AdminAddUserToGroupRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorUserNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const adminConfirmSignUpOperation = () =>
  ({
    name: "AdminConfirmSignUp",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.AdminConfirmSignUp",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.AdminConfirmSignUpRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.AdminConfirmSignUpRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      cognitoIdentityProviderErrorInvalidLambdaResponseException,
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorLimitExceededException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorTooManyFailedAttemptsException,
      cognitoIdentityProviderErrorUnexpectedLambdaException,
      cognitoIdentityProviderErrorUserLambdaValidationException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorUserNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const adminCreateUserOperation = () =>
  ({
    name: "AdminCreateUser",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.AdminCreateUser",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.AdminCreateUserRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.AdminCreateUserRequest,
    output: Schemas.AdminCreateUserResponse,
    errors: [
      cognitoIdentityProviderErrorCodeDeliveryFailureException,
      cognitoIdentityProviderErrorInvalidLambdaResponseException,
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorInvalidPasswordException,
      cognitoIdentityProviderErrorInvalidSmsRoleAccessPolicyException,
      cognitoIdentityProviderErrorInvalidSmsRoleTrustRelationshipException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorPreconditionNotMetException,
      cognitoIdentityProviderErrorUnexpectedLambdaException,
      cognitoIdentityProviderErrorUnsupportedUserStateException,
      cognitoIdentityProviderErrorUserLambdaValidationException,
      cognitoIdentityProviderErrorUsernameExistsException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorUserNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const adminDeleteSoftwareTokenOperation = () =>
  ({
    name: "AdminDeleteSoftwareToken",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSCognitoIdentityProviderService.AdminDeleteSoftwareToken",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.AdminDeleteSoftwareTokenRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.AdminDeleteSoftwareTokenRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorUserNotConfirmedException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorUserNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const adminDeleteUserOperation = () =>
  ({
    name: "AdminDeleteUser",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.AdminDeleteUser",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.AdminDeleteUserRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.AdminDeleteUserRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorUserNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const adminDeleteUserAttributesOperation = () =>
  ({
    name: "AdminDeleteUserAttributes",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSCognitoIdentityProviderService.AdminDeleteUserAttributes",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.AdminDeleteUserAttributesRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.AdminDeleteUserAttributesRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorUserNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const adminDisableProviderForUserOperation = () =>
  ({
    name: "AdminDisableProviderForUser",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSCognitoIdentityProviderService.AdminDisableProviderForUser",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.AdminDisableProviderForUserRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.AdminDisableProviderForUserRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      cognitoIdentityProviderErrorAliasExistsException,
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorUserNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const adminDisableUserOperation = () =>
  ({
    name: "AdminDisableUser",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.AdminDisableUser",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.AdminDisableUserRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.AdminDisableUserRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorUserNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const adminEnableUserOperation = () =>
  ({
    name: "AdminEnableUser",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.AdminEnableUser",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.AdminEnableUserRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.AdminEnableUserRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorUserNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const adminForgetDeviceOperation = () =>
  ({
    name: "AdminForgetDevice",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.AdminForgetDevice",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.AdminForgetDeviceRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.AdminForgetDeviceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorInvalidUserPoolConfigurationException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorUserNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const adminGetDeviceOperation = () =>
  ({
    name: "AdminGetDevice",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.AdminGetDevice",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.AdminGetDeviceRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.AdminGetDeviceRequest,
    output: Schemas.AdminGetDeviceResponse,
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorInvalidUserPoolConfigurationException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const adminGetUserOperation = () =>
  ({
    name: "AdminGetUser",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.AdminGetUser",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.AdminGetUserRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.AdminGetUserRequest,
    output: Schemas.AdminGetUserResponse,
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorUserNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const adminGetUserAuthFactorsOperation = () =>
  ({
    name: "AdminGetUserAuthFactors",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSCognitoIdentityProviderService.AdminGetUserAuthFactors",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.AdminGetUserAuthFactorsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.AdminGetUserAuthFactorsRequest,
    output: Schemas.AdminGetUserAuthFactorsResponse,
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorUserNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const adminInitiateAuthOperation = () =>
  ({
    name: "AdminInitiateAuth",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.AdminInitiateAuth",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.AdminInitiateAuthRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.AdminInitiateAuthRequest,
    output: Schemas.AdminInitiateAuthResponse,
    errors: [
      cognitoIdentityProviderErrorInvalidEmailRoleAccessPolicyException,
      cognitoIdentityProviderErrorInvalidLambdaResponseException,
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorInvalidSmsRoleAccessPolicyException,
      cognitoIdentityProviderErrorInvalidSmsRoleTrustRelationshipException,
      cognitoIdentityProviderErrorInvalidUserPoolConfigurationException,
      cognitoIdentityProviderErrorMFAMethodNotFoundException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorPasswordResetRequiredException,
      cognitoIdentityProviderErrorUnexpectedLambdaException,
      cognitoIdentityProviderErrorUnsupportedOperationException,
      cognitoIdentityProviderErrorUserLambdaValidationException,
      cognitoIdentityProviderErrorUserNotConfirmedException,
      cognitoIdentityProviderErrorFeatureUnavailableInTierException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorUserNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const adminLinkProviderForUserOperation = () =>
  ({
    name: "AdminLinkProviderForUser",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSCognitoIdentityProviderService.AdminLinkProviderForUser",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.AdminLinkProviderForUserRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.AdminLinkProviderForUserRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      cognitoIdentityProviderErrorAliasExistsException,
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorLimitExceededException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorUserNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const adminListDevicesOperation = () =>
  ({
    name: "AdminListDevices",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.AdminListDevices",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.AdminListDevicesRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.AdminListDevicesRequest,
    output: Schemas.AdminListDevicesResponse,
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorInvalidUserPoolConfigurationException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const adminListGroupsForUserOperation = () =>
  ({
    name: "AdminListGroupsForUser",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSCognitoIdentityProviderService.AdminListGroupsForUser",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.AdminListGroupsForUserRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.AdminListGroupsForUserRequest,
    output: Schemas.AdminListGroupsForUserResponse,
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorUserNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const adminListUserAuthEventsOperation = () =>
  ({
    name: "AdminListUserAuthEvents",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSCognitoIdentityProviderService.AdminListUserAuthEvents",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.AdminListUserAuthEventsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.AdminListUserAuthEventsRequest,
    output: Schemas.AdminListUserAuthEventsResponse,
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorUserPoolAddOnNotEnabledException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorUserNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const adminRemoveUserFromGroupOperation = () =>
  ({
    name: "AdminRemoveUserFromGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSCognitoIdentityProviderService.AdminRemoveUserFromGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.AdminRemoveUserFromGroupRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.AdminRemoveUserFromGroupRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorUserNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const adminResetUserPasswordOperation = () =>
  ({
    name: "AdminResetUserPassword",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSCognitoIdentityProviderService.AdminResetUserPassword",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.AdminResetUserPasswordRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.AdminResetUserPasswordRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      cognitoIdentityProviderErrorInvalidEmailRoleAccessPolicyException,
      cognitoIdentityProviderErrorInvalidLambdaResponseException,
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorInvalidSmsRoleAccessPolicyException,
      cognitoIdentityProviderErrorInvalidSmsRoleTrustRelationshipException,
      cognitoIdentityProviderErrorLimitExceededException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorUnexpectedLambdaException,
      cognitoIdentityProviderErrorUserLambdaValidationException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorUserNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const adminRespondToAuthChallengeOperation = () =>
  ({
    name: "AdminRespondToAuthChallenge",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSCognitoIdentityProviderService.AdminRespondToAuthChallenge",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.AdminRespondToAuthChallengeRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.AdminRespondToAuthChallengeRequest,
    output: Schemas.AdminRespondToAuthChallengeResponse,
    errors: [
      cognitoIdentityProviderErrorAliasExistsException,
      cognitoIdentityProviderErrorCodeMismatchException,
      cognitoIdentityProviderErrorExpiredCodeException,
      cognitoIdentityProviderErrorInvalidEmailRoleAccessPolicyException,
      cognitoIdentityProviderErrorInvalidLambdaResponseException,
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorInvalidPasswordException,
      cognitoIdentityProviderErrorInvalidSmsRoleAccessPolicyException,
      cognitoIdentityProviderErrorInvalidSmsRoleTrustRelationshipException,
      cognitoIdentityProviderErrorInvalidUserPoolConfigurationException,
      cognitoIdentityProviderErrorMFAMethodNotFoundException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorPasswordHistoryPolicyViolationException,
      cognitoIdentityProviderErrorPasswordResetRequiredException,
      cognitoIdentityProviderErrorSoftwareTokenMFANotFoundException,
      cognitoIdentityProviderErrorUnexpectedLambdaException,
      cognitoIdentityProviderErrorUserLambdaValidationException,
      cognitoIdentityProviderErrorUserNotConfirmedException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorUserNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const adminSetUserMFAPreferenceOperation = () =>
  ({
    name: "AdminSetUserMFAPreference",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSCognitoIdentityProviderService.AdminSetUserMFAPreference",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.AdminSetUserMFAPreferenceRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.AdminSetUserMFAPreferenceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorPasswordResetRequiredException,
      cognitoIdentityProviderErrorUserNotConfirmedException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorUserNotFoundException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const adminSetUserPasswordOperation = () =>
  ({
    name: "AdminSetUserPassword",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.AdminSetUserPassword",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.AdminSetUserPasswordRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.AdminSetUserPasswordRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorInvalidPasswordException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorPasswordHistoryPolicyViolationException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorUserNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const adminSetUserSettingsOperation = () =>
  ({
    name: "AdminSetUserSettings",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.AdminSetUserSettings",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.AdminSetUserSettingsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.AdminSetUserSettingsRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorUserNotFoundException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const adminUpdateAuthEventFeedbackOperation = () =>
  ({
    name: "AdminUpdateAuthEventFeedback",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSCognitoIdentityProviderService.AdminUpdateAuthEventFeedback",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.AdminUpdateAuthEventFeedbackRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.AdminUpdateAuthEventFeedbackRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorUserPoolAddOnNotEnabledException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorUserNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const adminUpdateDeviceStatusOperation = () =>
  ({
    name: "AdminUpdateDeviceStatus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSCognitoIdentityProviderService.AdminUpdateDeviceStatus",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.AdminUpdateDeviceStatusRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.AdminUpdateDeviceStatusRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorInvalidUserPoolConfigurationException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorUserNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const adminUpdateUserAttributesOperation = () =>
  ({
    name: "AdminUpdateUserAttributes",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSCognitoIdentityProviderService.AdminUpdateUserAttributes",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.AdminUpdateUserAttributesRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.AdminUpdateUserAttributesRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      cognitoIdentityProviderErrorAliasExistsException,
      cognitoIdentityProviderErrorInvalidEmailRoleAccessPolicyException,
      cognitoIdentityProviderErrorInvalidLambdaResponseException,
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorInvalidSmsRoleAccessPolicyException,
      cognitoIdentityProviderErrorInvalidSmsRoleTrustRelationshipException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorUnexpectedLambdaException,
      cognitoIdentityProviderErrorUserLambdaValidationException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorUserNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const adminUserGlobalSignOutOperation = () =>
  ({
    name: "AdminUserGlobalSignOut",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSCognitoIdentityProviderService.AdminUserGlobalSignOut",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.AdminUserGlobalSignOutRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.AdminUserGlobalSignOutRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorUserNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const associateSoftwareTokenOperation = () =>
  ({
    name: "AssociateSoftwareToken",
    unsigned: true,
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSCognitoIdentityProviderService.AssociateSoftwareToken",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.AssociateSoftwareTokenRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.AssociateSoftwareTokenRequest,
    output: Schemas.AssociateSoftwareTokenResponse,
    errors: [
      cognitoIdentityProviderErrorConcurrentModificationException,
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorSoftwareTokenMFANotFoundException,
      cognitoIdentityProviderErrorForbiddenException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const changePasswordOperation = () =>
  ({
    name: "ChangePassword",
    unsigned: true,
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.ChangePassword",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.ChangePasswordRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ChangePasswordRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorInvalidPasswordException,
      cognitoIdentityProviderErrorLimitExceededException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorPasswordHistoryPolicyViolationException,
      cognitoIdentityProviderErrorPasswordResetRequiredException,
      cognitoIdentityProviderErrorUserNotConfirmedException,
      cognitoIdentityProviderErrorForbiddenException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorUserNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const completeWebAuthnRegistrationOperation = () =>
  ({
    name: "CompleteWebAuthnRegistration",
    unsigned: true,
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSCognitoIdentityProviderService.CompleteWebAuthnRegistration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CompleteWebAuthnRegistrationRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CompleteWebAuthnRegistrationRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorLimitExceededException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorPasswordResetRequiredException,
      cognitoIdentityProviderErrorWebAuthnChallengeNotFoundException,
      cognitoIdentityProviderErrorWebAuthnClientMismatchException,
      cognitoIdentityProviderErrorWebAuthnCredentialNotSupportedException,
      cognitoIdentityProviderErrorWebAuthnNotEnabledException,
      cognitoIdentityProviderErrorWebAuthnOriginNotAllowedException,
      cognitoIdentityProviderErrorWebAuthnRelyingPartyMismatchException,
      cognitoIdentityProviderErrorForbiddenException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const confirmDeviceOperation = () =>
  ({
    name: "ConfirmDevice",
    unsigned: true,
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.ConfirmDevice",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.ConfirmDeviceRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ConfirmDeviceRequest,
    output: Schemas.ConfirmDeviceResponse,
    errors: [
      cognitoIdentityProviderErrorDeviceKeyExistsException,
      cognitoIdentityProviderErrorInvalidLambdaResponseException,
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorInvalidPasswordException,
      cognitoIdentityProviderErrorInvalidUserPoolConfigurationException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorPasswordResetRequiredException,
      cognitoIdentityProviderErrorUsernameExistsException,
      cognitoIdentityProviderErrorUserNotConfirmedException,
      cognitoIdentityProviderErrorForbiddenException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorUserNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const confirmForgotPasswordOperation = () =>
  ({
    name: "ConfirmForgotPassword",
    unsigned: true,
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.ConfirmForgotPassword",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.ConfirmForgotPasswordRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ConfirmForgotPasswordRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      cognitoIdentityProviderErrorCodeMismatchException,
      cognitoIdentityProviderErrorExpiredCodeException,
      cognitoIdentityProviderErrorInvalidLambdaResponseException,
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorInvalidPasswordException,
      cognitoIdentityProviderErrorLimitExceededException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorPasswordHistoryPolicyViolationException,
      cognitoIdentityProviderErrorTooManyFailedAttemptsException,
      cognitoIdentityProviderErrorUnexpectedLambdaException,
      cognitoIdentityProviderErrorUserLambdaValidationException,
      cognitoIdentityProviderErrorUserNotConfirmedException,
      cognitoIdentityProviderErrorForbiddenException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorUserNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const confirmSignUpOperation = () =>
  ({
    name: "ConfirmSignUp",
    unsigned: true,
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.ConfirmSignUp",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.ConfirmSignUpRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ConfirmSignUpRequest,
    output: Schemas.ConfirmSignUpResponse,
    errors: [
      cognitoIdentityProviderErrorAliasExistsException,
      cognitoIdentityProviderErrorCodeMismatchException,
      cognitoIdentityProviderErrorExpiredCodeException,
      cognitoIdentityProviderErrorInvalidLambdaResponseException,
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorLimitExceededException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorTooManyFailedAttemptsException,
      cognitoIdentityProviderErrorUnexpectedLambdaException,
      cognitoIdentityProviderErrorUserLambdaValidationException,
      cognitoIdentityProviderErrorForbiddenException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorUserNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const createGroupOperation = () =>
  ({
    name: "CreateGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.CreateGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CreateGroupRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateGroupRequest,
    output: Schemas.CreateGroupResponse,
    errors: [
      cognitoIdentityProviderErrorGroupExistsException,
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorLimitExceededException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const createIdentityProviderOperation = () =>
  ({
    name: "CreateIdentityProvider",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSCognitoIdentityProviderService.CreateIdentityProvider",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CreateIdentityProviderRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateIdentityProviderRequest,
    output: Schemas.CreateIdentityProviderResponse,
    errors: [
      cognitoIdentityProviderErrorDuplicateProviderException,
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorLimitExceededException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const createManagedLoginBrandingOperation = () =>
  ({
    name: "CreateManagedLoginBranding",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSCognitoIdentityProviderService.CreateManagedLoginBranding",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CreateManagedLoginBrandingRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateManagedLoginBrandingRequest,
    output: Schemas.CreateManagedLoginBrandingResponse,
    errors: [
      cognitoIdentityProviderErrorConcurrentModificationException,
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorLimitExceededException,
      cognitoIdentityProviderErrorManagedLoginBrandingExistsException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const createResourceServerOperation = () =>
  ({
    name: "CreateResourceServer",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.CreateResourceServer",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CreateResourceServerRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateResourceServerRequest,
    output: Schemas.CreateResourceServerResponse,
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorLimitExceededException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const createTermsOperation = () =>
  ({
    name: "CreateTerms",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.CreateTerms",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CreateTermsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateTermsRequest,
    output: Schemas.CreateTermsResponse,
    errors: [
      cognitoIdentityProviderErrorConcurrentModificationException,
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorLimitExceededException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorTermsExistsException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const createUserImportJobOperation = () =>
  ({
    name: "CreateUserImportJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.CreateUserImportJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CreateUserImportJobRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateUserImportJobRequest,
    output: Schemas.CreateUserImportJobResponse,
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorLimitExceededException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorPreconditionNotMetException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const createUserPoolOperation = () =>
  ({
    name: "CreateUserPool",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.CreateUserPool",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CreateUserPoolRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateUserPoolRequest,
    output: Schemas.CreateUserPoolResponse,
    errors: [
      cognitoIdentityProviderErrorInvalidEmailRoleAccessPolicyException,
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorInvalidSmsRoleAccessPolicyException,
      cognitoIdentityProviderErrorInvalidSmsRoleTrustRelationshipException,
      cognitoIdentityProviderErrorLimitExceededException,
      cognitoIdentityProviderErrorUserPoolTaggingException,
      cognitoIdentityProviderErrorFeatureUnavailableInTierException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorTierChangeNotAllowedException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const createUserPoolClientOperation = () =>
  ({
    name: "CreateUserPoolClient",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.CreateUserPoolClient",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CreateUserPoolClientRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateUserPoolClientRequest,
    output: Schemas.CreateUserPoolClientResponse,
    errors: [
      cognitoIdentityProviderErrorInvalidOAuthFlowException,
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorLimitExceededException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorScopeDoesNotExistException,
      cognitoIdentityProviderErrorFeatureUnavailableInTierException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const createUserPoolDomainOperation = () =>
  ({
    name: "CreateUserPoolDomain",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.CreateUserPoolDomain",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CreateUserPoolDomainRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateUserPoolDomainRequest,
    output: Schemas.CreateUserPoolDomainResponse,
    errors: [
      cognitoIdentityProviderErrorConcurrentModificationException,
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorLimitExceededException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorFeatureUnavailableInTierException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const createUserPoolReplicaOperation = () =>
  ({
    name: "CreateUserPoolReplica",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.CreateUserPoolReplica",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CreateUserPoolReplicaRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateUserPoolReplicaRequest,
    output: Schemas.CreateUserPoolReplicaResponse,
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorLimitExceededException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorUserPoolTaggingException,
      cognitoIdentityProviderErrorFeatureUnavailableInTierException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const deleteGroupOperation = () =>
  ({
    name: "DeleteGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.DeleteGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteGroupRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteGroupRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const deleteIdentityProviderOperation = () =>
  ({
    name: "DeleteIdentityProvider",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSCognitoIdentityProviderService.DeleteIdentityProvider",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteIdentityProviderRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteIdentityProviderRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      cognitoIdentityProviderErrorConcurrentModificationException,
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorUnsupportedIdentityProviderException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const deleteManagedLoginBrandingOperation = () =>
  ({
    name: "DeleteManagedLoginBranding",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSCognitoIdentityProviderService.DeleteManagedLoginBranding",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteManagedLoginBrandingRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteManagedLoginBrandingRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      cognitoIdentityProviderErrorConcurrentModificationException,
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const deleteResourceServerOperation = () =>
  ({
    name: "DeleteResourceServer",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.DeleteResourceServer",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteResourceServerRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteResourceServerRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const deleteTermsOperation = () =>
  ({
    name: "DeleteTerms",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.DeleteTerms",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteTermsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteTermsRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      cognitoIdentityProviderErrorConcurrentModificationException,
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const deleteUserOperation = () =>
  ({
    name: "DeleteUser",
    unsigned: true,
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.DeleteUser",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteUserRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteUserRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorPasswordResetRequiredException,
      cognitoIdentityProviderErrorUserNotConfirmedException,
      cognitoIdentityProviderErrorForbiddenException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorUserNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const deleteUserAttributesOperation = () =>
  ({
    name: "DeleteUserAttributes",
    unsigned: true,
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.DeleteUserAttributes",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteUserAttributesRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteUserAttributesRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorPasswordResetRequiredException,
      cognitoIdentityProviderErrorUserNotConfirmedException,
      cognitoIdentityProviderErrorForbiddenException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorUserNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const deleteUserPoolOperation = () =>
  ({
    name: "DeleteUserPool",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.DeleteUserPool",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteUserPoolRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteUserPoolRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorUserImportInProgressException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const deleteUserPoolClientOperation = () =>
  ({
    name: "DeleteUserPoolClient",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.DeleteUserPoolClient",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteUserPoolClientRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteUserPoolClientRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      cognitoIdentityProviderErrorConcurrentModificationException,
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const deleteUserPoolClientSecretOperation = () =>
  ({
    name: "DeleteUserPoolClientSecret",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSCognitoIdentityProviderService.DeleteUserPoolClientSecret",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteUserPoolClientSecretRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteUserPoolClientSecretRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorLimitExceededException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalServerException,
    ],
  }) as const;

const deleteUserPoolDomainOperation = () =>
  ({
    name: "DeleteUserPoolDomain",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.DeleteUserPoolDomain",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteUserPoolDomainRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteUserPoolDomainRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      cognitoIdentityProviderErrorConcurrentModificationException,
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const deleteUserPoolReplicaOperation = () =>
  ({
    name: "DeleteUserPoolReplica",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.DeleteUserPoolReplica",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteUserPoolReplicaRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteUserPoolReplicaRequest,
    output: Schemas.DeleteUserPoolReplicaResponse,
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const deleteWebAuthnCredentialOperation = () =>
  ({
    name: "DeleteWebAuthnCredential",
    unsigned: true,
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSCognitoIdentityProviderService.DeleteWebAuthnCredential",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteWebAuthnCredentialRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteWebAuthnCredentialRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorLimitExceededException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorPasswordResetRequiredException,
      cognitoIdentityProviderErrorForbiddenException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const describeIdentityProviderOperation = () =>
  ({
    name: "DescribeIdentityProvider",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSCognitoIdentityProviderService.DescribeIdentityProvider",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeIdentityProviderRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeIdentityProviderRequest,
    output: Schemas.DescribeIdentityProviderResponse,
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const describeManagedLoginBrandingOperation = () =>
  ({
    name: "DescribeManagedLoginBranding",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSCognitoIdentityProviderService.DescribeManagedLoginBranding",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeManagedLoginBrandingRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeManagedLoginBrandingRequest,
    output: Schemas.DescribeManagedLoginBrandingResponse,
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const describeManagedLoginBrandingByClientOperation = () =>
  ({
    name: "DescribeManagedLoginBrandingByClient",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSCognitoIdentityProviderService.DescribeManagedLoginBrandingByClient",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeManagedLoginBrandingByClientRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeManagedLoginBrandingByClientRequest,
    output: Schemas.DescribeManagedLoginBrandingByClientResponse,
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const describeResourceServerOperation = () =>
  ({
    name: "DescribeResourceServer",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSCognitoIdentityProviderService.DescribeResourceServer",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeResourceServerRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeResourceServerRequest,
    output: Schemas.DescribeResourceServerResponse,
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const describeRiskConfigurationOperation = () =>
  ({
    name: "DescribeRiskConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSCognitoIdentityProviderService.DescribeRiskConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeRiskConfigurationRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeRiskConfigurationRequest,
    output: Schemas.DescribeRiskConfigurationResponse,
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorUserPoolAddOnNotEnabledException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const describeTermsOperation = () =>
  ({
    name: "DescribeTerms",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.DescribeTerms",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeTermsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeTermsRequest,
    output: Schemas.DescribeTermsResponse,
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const describeTermsByClientOperation = () =>
  ({
    name: "DescribeTermsByClient",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.DescribeTermsByClient",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeTermsByClientRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeTermsByClientRequest,
    output: Schemas.DescribeTermsByClientResponse,
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const describeUserImportJobOperation = () =>
  ({
    name: "DescribeUserImportJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.DescribeUserImportJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeUserImportJobRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeUserImportJobRequest,
    output: Schemas.DescribeUserImportJobResponse,
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const describeUserPoolOperation = () =>
  ({
    name: "DescribeUserPool",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.DescribeUserPool",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeUserPoolRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeUserPoolRequest,
    output: Schemas.DescribeUserPoolResponse,
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorUserPoolTaggingException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const describeUserPoolClientOperation = () =>
  ({
    name: "DescribeUserPoolClient",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSCognitoIdentityProviderService.DescribeUserPoolClient",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeUserPoolClientRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeUserPoolClientRequest,
    output: Schemas.DescribeUserPoolClientResponse,
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const describeUserPoolDomainOperation = () =>
  ({
    name: "DescribeUserPoolDomain",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSCognitoIdentityProviderService.DescribeUserPoolDomain",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeUserPoolDomainRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeUserPoolDomainRequest,
    output: Schemas.DescribeUserPoolDomainResponse,
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const forgetDeviceOperation = () =>
  ({
    name: "ForgetDevice",
    unsigned: true,
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.ForgetDevice",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.ForgetDeviceRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ForgetDeviceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorInvalidUserPoolConfigurationException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorPasswordResetRequiredException,
      cognitoIdentityProviderErrorUserNotConfirmedException,
      cognitoIdentityProviderErrorForbiddenException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorUserNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const forgotPasswordOperation = () =>
  ({
    name: "ForgotPassword",
    unsigned: true,
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.ForgotPassword",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.ForgotPasswordRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ForgotPasswordRequest,
    output: Schemas.ForgotPasswordResponse,
    errors: [
      cognitoIdentityProviderErrorCodeDeliveryFailureException,
      cognitoIdentityProviderErrorInvalidEmailRoleAccessPolicyException,
      cognitoIdentityProviderErrorInvalidLambdaResponseException,
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorInvalidSmsRoleAccessPolicyException,
      cognitoIdentityProviderErrorInvalidSmsRoleTrustRelationshipException,
      cognitoIdentityProviderErrorLimitExceededException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorUnexpectedLambdaException,
      cognitoIdentityProviderErrorUserLambdaValidationException,
      cognitoIdentityProviderErrorForbiddenException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorUserNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const getCSVHeaderOperation = () =>
  ({
    name: "GetCSVHeader",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.GetCSVHeader",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.GetCSVHeaderRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetCSVHeaderRequest,
    output: Schemas.GetCSVHeaderResponse,
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const getClientTokenOperation = () =>
  ({
    name: "GetClientToken",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.GetClientToken",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.GetClientTokenRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetClientTokenRequest,
    output: Schemas.GetClientTokenResponse,
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorForbiddenException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const getDeviceOperation = () =>
  ({
    name: "GetDevice",
    unsigned: true,
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.GetDevice",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.GetDeviceRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetDeviceRequest,
    output: Schemas.GetDeviceResponse,
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorInvalidUserPoolConfigurationException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorPasswordResetRequiredException,
      cognitoIdentityProviderErrorUserNotConfirmedException,
      cognitoIdentityProviderErrorForbiddenException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorUserNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const getGroupOperation = () =>
  ({
    name: "GetGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.GetGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.GetGroupRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetGroupRequest,
    output: Schemas.GetGroupResponse,
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const getIdentityProviderByIdentifierOperation = () =>
  ({
    name: "GetIdentityProviderByIdentifier",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSCognitoIdentityProviderService.GetIdentityProviderByIdentifier",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.GetIdentityProviderByIdentifierRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetIdentityProviderByIdentifierRequest,
    output: Schemas.GetIdentityProviderByIdentifierResponse,
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const getLogDeliveryConfigurationOperation = () =>
  ({
    name: "GetLogDeliveryConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSCognitoIdentityProviderService.GetLogDeliveryConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.GetLogDeliveryConfigurationRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetLogDeliveryConfigurationRequest,
    output: Schemas.GetLogDeliveryConfigurationResponse,
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const getProvisionedLimitOperation = () =>
  ({
    name: "GetProvisionedLimit",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.GetProvisionedLimit",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.GetProvisionedLimitRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetProvisionedLimitRequest,
    output: Schemas.GetProvisionedLimitResponse,
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const getSigningCertificateOperation = () =>
  ({
    name: "GetSigningCertificate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.GetSigningCertificate",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.GetSigningCertificateRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetSigningCertificateRequest,
    output: Schemas.GetSigningCertificateResponse,
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const getTokensFromRefreshTokenOperation = () =>
  ({
    name: "GetTokensFromRefreshToken",
    unsigned: true,
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSCognitoIdentityProviderService.GetTokensFromRefreshToken",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.GetTokensFromRefreshTokenRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetTokensFromRefreshTokenRequest,
    output: Schemas.GetTokensFromRefreshTokenResponse,
    errors: [
      cognitoIdentityProviderErrorInvalidLambdaResponseException,
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorRefreshTokenReuseException,
      cognitoIdentityProviderErrorUnexpectedLambdaException,
      cognitoIdentityProviderErrorUserLambdaValidationException,
      cognitoIdentityProviderErrorForbiddenException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorUserNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const getUICustomizationOperation = () =>
  ({
    name: "GetUICustomization",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.GetUICustomization",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.GetUICustomizationRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetUICustomizationRequest,
    output: Schemas.GetUICustomizationResponse,
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const getUserOperation = () =>
  ({
    name: "GetUser",
    unsigned: true,
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.GetUser",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.GetUserRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetUserRequest,
    output: Schemas.GetUserResponse,
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorPasswordResetRequiredException,
      cognitoIdentityProviderErrorUserNotConfirmedException,
      cognitoIdentityProviderErrorForbiddenException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorUserNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const getUserAttributeVerificationCodeOperation = () =>
  ({
    name: "GetUserAttributeVerificationCode",
    unsigned: true,
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSCognitoIdentityProviderService.GetUserAttributeVerificationCode",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.GetUserAttributeVerificationCodeRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetUserAttributeVerificationCodeRequest,
    output: Schemas.GetUserAttributeVerificationCodeResponse,
    errors: [
      cognitoIdentityProviderErrorCodeDeliveryFailureException,
      cognitoIdentityProviderErrorInvalidEmailRoleAccessPolicyException,
      cognitoIdentityProviderErrorInvalidLambdaResponseException,
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorInvalidSmsRoleAccessPolicyException,
      cognitoIdentityProviderErrorInvalidSmsRoleTrustRelationshipException,
      cognitoIdentityProviderErrorLimitExceededException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorPasswordResetRequiredException,
      cognitoIdentityProviderErrorUnexpectedLambdaException,
      cognitoIdentityProviderErrorUserLambdaValidationException,
      cognitoIdentityProviderErrorUserNotConfirmedException,
      cognitoIdentityProviderErrorForbiddenException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorUserNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const getUserAuthFactorsOperation = () =>
  ({
    name: "GetUserAuthFactors",
    unsigned: true,
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.GetUserAuthFactors",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.GetUserAuthFactorsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetUserAuthFactorsRequest,
    output: Schemas.GetUserAuthFactorsResponse,
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorPasswordResetRequiredException,
      cognitoIdentityProviderErrorUserNotConfirmedException,
      cognitoIdentityProviderErrorForbiddenException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorUserNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const getUserPoolMfaConfigOperation = () =>
  ({
    name: "GetUserPoolMfaConfig",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.GetUserPoolMfaConfig",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.GetUserPoolMfaConfigRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetUserPoolMfaConfigRequest,
    output: Schemas.GetUserPoolMfaConfigResponse,
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const globalSignOutOperation = () =>
  ({
    name: "GlobalSignOut",
    unsigned: true,
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.GlobalSignOut",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.GlobalSignOutRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GlobalSignOutRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorPasswordResetRequiredException,
      cognitoIdentityProviderErrorUserNotConfirmedException,
      cognitoIdentityProviderErrorForbiddenException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const initiateAuthOperation = () =>
  ({
    name: "InitiateAuth",
    unsigned: true,
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.InitiateAuth",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.InitiateAuthRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.InitiateAuthRequest,
    output: Schemas.InitiateAuthResponse,
    errors: [
      cognitoIdentityProviderErrorInvalidEmailRoleAccessPolicyException,
      cognitoIdentityProviderErrorInvalidLambdaResponseException,
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorInvalidSmsRoleAccessPolicyException,
      cognitoIdentityProviderErrorInvalidSmsRoleTrustRelationshipException,
      cognitoIdentityProviderErrorInvalidUserPoolConfigurationException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorPasswordResetRequiredException,
      cognitoIdentityProviderErrorUnexpectedLambdaException,
      cognitoIdentityProviderErrorUnsupportedOperationException,
      cognitoIdentityProviderErrorUserLambdaValidationException,
      cognitoIdentityProviderErrorUserNotConfirmedException,
      cognitoIdentityProviderErrorFeatureUnavailableInTierException,
      cognitoIdentityProviderErrorForbiddenException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorUserNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const listDevicesOperation = () =>
  ({
    name: "ListDevices",
    unsigned: true,
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.ListDevices",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.ListDevicesRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListDevicesRequest,
    output: Schemas.ListDevicesResponse,
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorInvalidUserPoolConfigurationException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorPasswordResetRequiredException,
      cognitoIdentityProviderErrorUserNotConfirmedException,
      cognitoIdentityProviderErrorForbiddenException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorUserNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const listGroupsOperation = () =>
  ({
    name: "ListGroups",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.ListGroups",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.ListGroupsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListGroupsRequest,
    output: Schemas.ListGroupsResponse,
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const listIdentityProvidersOperation = () =>
  ({
    name: "ListIdentityProviders",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.ListIdentityProviders",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.ListIdentityProvidersRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListIdentityProvidersRequest,
    output: Schemas.ListIdentityProvidersResponse,
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const listResourceServersOperation = () =>
  ({
    name: "ListResourceServers",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.ListResourceServers",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.ListResourceServersRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListResourceServersRequest,
    output: Schemas.ListResourceServersResponse,
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.ListTagsForResource",
      "content-type": "application/x-amz-json-1.1",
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
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const listTermsOperation = () =>
  ({
    name: "ListTerms",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.ListTerms",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.ListTermsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListTermsRequest,
    output: Schemas.ListTermsResponse,
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const listUserImportJobsOperation = () =>
  ({
    name: "ListUserImportJobs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.ListUserImportJobs",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.ListUserImportJobsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListUserImportJobsRequest,
    output: Schemas.ListUserImportJobsResponse,
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const listUserPoolClientSecretsOperation = () =>
  ({
    name: "ListUserPoolClientSecrets",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSCognitoIdentityProviderService.ListUserPoolClientSecrets",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.ListUserPoolClientSecretsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListUserPoolClientSecretsRequest,
    output: Schemas.ListUserPoolClientSecretsResponse,
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorLimitExceededException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalServerException,
    ],
  }) as const;

const listUserPoolClientsOperation = () =>
  ({
    name: "ListUserPoolClients",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.ListUserPoolClients",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.ListUserPoolClientsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListUserPoolClientsRequest,
    output: Schemas.ListUserPoolClientsResponse,
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const listUserPoolReplicasOperation = () =>
  ({
    name: "ListUserPoolReplicas",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.ListUserPoolReplicas",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.ListUserPoolReplicasRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListUserPoolReplicasRequest,
    output: Schemas.ListUserPoolReplicasResponse,
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const listUserPoolsOperation = () =>
  ({
    name: "ListUserPools",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.ListUserPools",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.ListUserPoolsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListUserPoolsRequest,
    output: Schemas.ListUserPoolsResponse,
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const listUsersOperation = () =>
  ({
    name: "ListUsers",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.ListUsers",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "PaginationToken",
      outputToken: "PaginationToken",
    },
    requestFields: {
      payload: Schemas.ListUsersRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListUsersRequest,
    output: Schemas.ListUsersResponse,
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const listUsersInGroupOperation = () =>
  ({
    name: "ListUsersInGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.ListUsersInGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.ListUsersInGroupRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListUsersInGroupRequest,
    output: Schemas.ListUsersInGroupResponse,
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const listWebAuthnCredentialsOperation = () =>
  ({
    name: "ListWebAuthnCredentials",
    unsigned: true,
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSCognitoIdentityProviderService.ListWebAuthnCredentials",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.ListWebAuthnCredentialsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListWebAuthnCredentialsRequest,
    output: Schemas.ListWebAuthnCredentialsResponse,
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorLimitExceededException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorPasswordResetRequiredException,
      cognitoIdentityProviderErrorForbiddenException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const resendConfirmationCodeOperation = () =>
  ({
    name: "ResendConfirmationCode",
    unsigned: true,
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSCognitoIdentityProviderService.ResendConfirmationCode",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.ResendConfirmationCodeRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ResendConfirmationCodeRequest,
    output: Schemas.ResendConfirmationCodeResponse,
    errors: [
      cognitoIdentityProviderErrorCodeDeliveryFailureException,
      cognitoIdentityProviderErrorInvalidEmailRoleAccessPolicyException,
      cognitoIdentityProviderErrorInvalidLambdaResponseException,
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorInvalidSmsRoleAccessPolicyException,
      cognitoIdentityProviderErrorInvalidSmsRoleTrustRelationshipException,
      cognitoIdentityProviderErrorLimitExceededException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorUnexpectedLambdaException,
      cognitoIdentityProviderErrorUserLambdaValidationException,
      cognitoIdentityProviderErrorForbiddenException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorUserNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const respondToAuthChallengeOperation = () =>
  ({
    name: "RespondToAuthChallenge",
    unsigned: true,
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSCognitoIdentityProviderService.RespondToAuthChallenge",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.RespondToAuthChallengeRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.RespondToAuthChallengeRequest,
    output: Schemas.RespondToAuthChallengeResponse,
    errors: [
      cognitoIdentityProviderErrorAliasExistsException,
      cognitoIdentityProviderErrorCodeMismatchException,
      cognitoIdentityProviderErrorExpiredCodeException,
      cognitoIdentityProviderErrorInvalidEmailRoleAccessPolicyException,
      cognitoIdentityProviderErrorInvalidLambdaResponseException,
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorInvalidPasswordException,
      cognitoIdentityProviderErrorInvalidSmsRoleAccessPolicyException,
      cognitoIdentityProviderErrorInvalidSmsRoleTrustRelationshipException,
      cognitoIdentityProviderErrorInvalidUserPoolConfigurationException,
      cognitoIdentityProviderErrorMFAMethodNotFoundException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorPasswordHistoryPolicyViolationException,
      cognitoIdentityProviderErrorPasswordResetRequiredException,
      cognitoIdentityProviderErrorSoftwareTokenMFANotFoundException,
      cognitoIdentityProviderErrorUnexpectedLambdaException,
      cognitoIdentityProviderErrorUserLambdaValidationException,
      cognitoIdentityProviderErrorUserNotConfirmedException,
      cognitoIdentityProviderErrorForbiddenException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorUserNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const revokeTokenOperation = () =>
  ({
    name: "RevokeToken",
    unsigned: true,
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.RevokeToken",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.RevokeTokenRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.RevokeTokenRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorUnsupportedOperationException,
      cognitoIdentityProviderErrorUnsupportedTokenTypeException,
      cognitoIdentityProviderErrorUnauthorizedException,
      cognitoIdentityProviderErrorForbiddenException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const setLogDeliveryConfigurationOperation = () =>
  ({
    name: "SetLogDeliveryConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSCognitoIdentityProviderService.SetLogDeliveryConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.SetLogDeliveryConfigurationRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.SetLogDeliveryConfigurationRequest,
    output: Schemas.SetLogDeliveryConfigurationResponse,
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorFeatureUnavailableInTierException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const setRiskConfigurationOperation = () =>
  ({
    name: "SetRiskConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.SetRiskConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.SetRiskConfigurationRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.SetRiskConfigurationRequest,
    output: Schemas.SetRiskConfigurationResponse,
    errors: [
      cognitoIdentityProviderErrorCodeDeliveryFailureException,
      cognitoIdentityProviderErrorInvalidEmailRoleAccessPolicyException,
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorUserPoolAddOnNotEnabledException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const setUICustomizationOperation = () =>
  ({
    name: "SetUICustomization",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.SetUICustomization",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.SetUICustomizationRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.SetUICustomizationRequest,
    output: Schemas.SetUICustomizationResponse,
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const setUserMFAPreferenceOperation = () =>
  ({
    name: "SetUserMFAPreference",
    unsigned: true,
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.SetUserMFAPreference",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.SetUserMFAPreferenceRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.SetUserMFAPreferenceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorPasswordResetRequiredException,
      cognitoIdentityProviderErrorUserNotConfirmedException,
      cognitoIdentityProviderErrorForbiddenException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorUserNotFoundException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const setUserPoolMfaConfigOperation = () =>
  ({
    name: "SetUserPoolMfaConfig",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.SetUserPoolMfaConfig",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.SetUserPoolMfaConfigRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.SetUserPoolMfaConfigRequest,
    output: Schemas.SetUserPoolMfaConfigResponse,
    errors: [
      cognitoIdentityProviderErrorConcurrentModificationException,
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorInvalidSmsRoleAccessPolicyException,
      cognitoIdentityProviderErrorInvalidSmsRoleTrustRelationshipException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorFeatureUnavailableInTierException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const setUserSettingsOperation = () =>
  ({
    name: "SetUserSettings",
    unsigned: true,
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.SetUserSettings",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.SetUserSettingsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.SetUserSettingsRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorPasswordResetRequiredException,
      cognitoIdentityProviderErrorUserNotConfirmedException,
      cognitoIdentityProviderErrorForbiddenException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorUserNotFoundException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const signUpOperation = () =>
  ({
    name: "SignUp",
    unsigned: true,
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.SignUp",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.SignUpRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.SignUpRequest,
    output: Schemas.SignUpResponse,
    errors: [
      cognitoIdentityProviderErrorCodeDeliveryFailureException,
      cognitoIdentityProviderErrorInvalidEmailRoleAccessPolicyException,
      cognitoIdentityProviderErrorInvalidLambdaResponseException,
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorInvalidPasswordException,
      cognitoIdentityProviderErrorInvalidSmsRoleAccessPolicyException,
      cognitoIdentityProviderErrorInvalidSmsRoleTrustRelationshipException,
      cognitoIdentityProviderErrorLimitExceededException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorUnexpectedLambdaException,
      cognitoIdentityProviderErrorUserLambdaValidationException,
      cognitoIdentityProviderErrorUsernameExistsException,
      cognitoIdentityProviderErrorForbiddenException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const startUserImportJobOperation = () =>
  ({
    name: "StartUserImportJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.StartUserImportJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.StartUserImportJobRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.StartUserImportJobRequest,
    output: Schemas.StartUserImportJobResponse,
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorPreconditionNotMetException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const startWebAuthnRegistrationOperation = () =>
  ({
    name: "StartWebAuthnRegistration",
    unsigned: true,
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSCognitoIdentityProviderService.StartWebAuthnRegistration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.StartWebAuthnRegistrationRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.StartWebAuthnRegistrationRequest,
    output: Schemas.StartWebAuthnRegistrationResponse,
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorLimitExceededException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorPasswordResetRequiredException,
      cognitoIdentityProviderErrorWebAuthnConfigurationMissingException,
      cognitoIdentityProviderErrorWebAuthnNotEnabledException,
      cognitoIdentityProviderErrorForbiddenException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const stopUserImportJobOperation = () =>
  ({
    name: "StopUserImportJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.StopUserImportJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.StopUserImportJobRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.StopUserImportJobRequest,
    output: Schemas.StopUserImportJobResponse,
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorPreconditionNotMetException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.TagResource",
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
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.UntagResource",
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
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const updateAuthEventFeedbackOperation = () =>
  ({
    name: "UpdateAuthEventFeedback",
    unsigned: true,
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSCognitoIdentityProviderService.UpdateAuthEventFeedback",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateAuthEventFeedbackRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateAuthEventFeedbackRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorUserPoolAddOnNotEnabledException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorUserNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const updateDeviceStatusOperation = () =>
  ({
    name: "UpdateDeviceStatus",
    unsigned: true,
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.UpdateDeviceStatus",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateDeviceStatusRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateDeviceStatusRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorInvalidUserPoolConfigurationException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorPasswordResetRequiredException,
      cognitoIdentityProviderErrorUserNotConfirmedException,
      cognitoIdentityProviderErrorForbiddenException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorUserNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const updateGroupOperation = () =>
  ({
    name: "UpdateGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.UpdateGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateGroupRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateGroupRequest,
    output: Schemas.UpdateGroupResponse,
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const updateIdentityProviderOperation = () =>
  ({
    name: "UpdateIdentityProvider",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSCognitoIdentityProviderService.UpdateIdentityProvider",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateIdentityProviderRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateIdentityProviderRequest,
    output: Schemas.UpdateIdentityProviderResponse,
    errors: [
      cognitoIdentityProviderErrorConcurrentModificationException,
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorUnsupportedIdentityProviderException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const updateManagedLoginBrandingOperation = () =>
  ({
    name: "UpdateManagedLoginBranding",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSCognitoIdentityProviderService.UpdateManagedLoginBranding",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateManagedLoginBrandingRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateManagedLoginBrandingRequest,
    output: Schemas.UpdateManagedLoginBrandingResponse,
    errors: [
      cognitoIdentityProviderErrorConcurrentModificationException,
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const updateProvisionedLimitOperation = () =>
  ({
    name: "UpdateProvisionedLimit",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSCognitoIdentityProviderService.UpdateProvisionedLimit",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateProvisionedLimitRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateProvisionedLimitRequest,
    output: Schemas.UpdateProvisionedLimitResponse,
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorServiceQuotaExceededException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const updateResourceServerOperation = () =>
  ({
    name: "UpdateResourceServer",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.UpdateResourceServer",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateResourceServerRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateResourceServerRequest,
    output: Schemas.UpdateResourceServerResponse,
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const updateTermsOperation = () =>
  ({
    name: "UpdateTerms",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.UpdateTerms",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateTermsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateTermsRequest,
    output: Schemas.UpdateTermsResponse,
    errors: [
      cognitoIdentityProviderErrorConcurrentModificationException,
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorTermsExistsException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const updateUserAttributesOperation = () =>
  ({
    name: "UpdateUserAttributes",
    unsigned: true,
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.UpdateUserAttributes",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateUserAttributesRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateUserAttributesRequest,
    output: Schemas.UpdateUserAttributesResponse,
    errors: [
      cognitoIdentityProviderErrorAliasExistsException,
      cognitoIdentityProviderErrorCodeDeliveryFailureException,
      cognitoIdentityProviderErrorCodeMismatchException,
      cognitoIdentityProviderErrorExpiredCodeException,
      cognitoIdentityProviderErrorInvalidEmailRoleAccessPolicyException,
      cognitoIdentityProviderErrorInvalidLambdaResponseException,
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorInvalidSmsRoleAccessPolicyException,
      cognitoIdentityProviderErrorInvalidSmsRoleTrustRelationshipException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorPasswordResetRequiredException,
      cognitoIdentityProviderErrorUnexpectedLambdaException,
      cognitoIdentityProviderErrorUserLambdaValidationException,
      cognitoIdentityProviderErrorUserNotConfirmedException,
      cognitoIdentityProviderErrorForbiddenException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorUserNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const updateUserPoolOperation = () =>
  ({
    name: "UpdateUserPool",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.UpdateUserPool",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateUserPoolRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateUserPoolRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      cognitoIdentityProviderErrorConcurrentModificationException,
      cognitoIdentityProviderErrorInvalidEmailRoleAccessPolicyException,
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorInvalidSmsRoleAccessPolicyException,
      cognitoIdentityProviderErrorInvalidSmsRoleTrustRelationshipException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorUserImportInProgressException,
      cognitoIdentityProviderErrorUserPoolTaggingException,
      cognitoIdentityProviderErrorFeatureUnavailableInTierException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorTierChangeNotAllowedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const updateUserPoolClientOperation = () =>
  ({
    name: "UpdateUserPoolClient",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.UpdateUserPoolClient",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateUserPoolClientRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateUserPoolClientRequest,
    output: Schemas.UpdateUserPoolClientResponse,
    errors: [
      cognitoIdentityProviderErrorConcurrentModificationException,
      cognitoIdentityProviderErrorInvalidOAuthFlowException,
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorScopeDoesNotExistException,
      cognitoIdentityProviderErrorFeatureUnavailableInTierException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const updateUserPoolDomainOperation = () =>
  ({
    name: "UpdateUserPoolDomain",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.UpdateUserPoolDomain",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateUserPoolDomainRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateUserPoolDomainRequest,
    output: Schemas.UpdateUserPoolDomainResponse,
    errors: [
      cognitoIdentityProviderErrorConcurrentModificationException,
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorFeatureUnavailableInTierException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const updateUserPoolReplicaOperation = () =>
  ({
    name: "UpdateUserPoolReplica",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.UpdateUserPoolReplica",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateUserPoolReplicaRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateUserPoolReplicaRequest,
    output: Schemas.UpdateUserPoolReplicaResponse,
    errors: [
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const verifySoftwareTokenOperation = () =>
  ({
    name: "VerifySoftwareToken",
    unsigned: true,
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.VerifySoftwareToken",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.VerifySoftwareTokenRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.VerifySoftwareTokenRequest,
    output: Schemas.VerifySoftwareTokenResponse,
    errors: [
      cognitoIdentityProviderErrorCodeMismatchException,
      cognitoIdentityProviderErrorEnableSoftwareTokenMFAException,
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorInvalidUserPoolConfigurationException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorPasswordResetRequiredException,
      cognitoIdentityProviderErrorSoftwareTokenMFANotFoundException,
      cognitoIdentityProviderErrorUserNotConfirmedException,
      cognitoIdentityProviderErrorForbiddenException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorUserNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

const verifyUserAttributeOperation = () =>
  ({
    name: "VerifyUserAttribute",
    unsigned: true,
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCognitoIdentityProviderService.VerifyUserAttribute",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.VerifyUserAttributeRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.VerifyUserAttributeRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      cognitoIdentityProviderErrorAliasExistsException,
      cognitoIdentityProviderErrorCodeMismatchException,
      cognitoIdentityProviderErrorExpiredCodeException,
      cognitoIdentityProviderErrorInvalidParameterException,
      cognitoIdentityProviderErrorLimitExceededException,
      cognitoIdentityProviderErrorOperationNotEnabledException,
      cognitoIdentityProviderErrorPasswordResetRequiredException,
      cognitoIdentityProviderErrorUserNotConfirmedException,
      cognitoIdentityProviderErrorForbiddenException,
      cognitoIdentityProviderErrorNotAuthorizedException,
      cognitoIdentityProviderErrorResourceNotFoundException,
      cognitoIdentityProviderErrorUserNotFoundException,
      cognitoIdentityProviderErrorTooManyRequestsException,
      cognitoIdentityProviderErrorInternalErrorException,
    ],
  }) as const;

/** Adds additional user attributes to the user pool schema. Custom attributes can be mutable or immutable and have a custom: or dev: prefix. For more information, see Custom attributes. Success means AWS accepted the request. */
export const makeAddCustomAttributes = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      addCustomAttributesOperation(),
    ),
  );

/** Creates a new client secret for an existing confidential user pool app client. Supports up to 2 active secrets per app client for zero-downtime credential rotation workflows. */
export const makeAddUserPoolClientSecret = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      addUserPoolClientSecretOperation(),
    ),
  );

/** Adds a user to a group. A user who is in a group can present a preferred-role claim to an identity pool, and populates a cognito:groups claim to their access and identity tokens. Success means AWS accepted the request. */
export const makeAdminAddUserToGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      adminAddUserToGroupOperation(),
    ),
  );

/** Confirms user sign-up as an administrator. Success means AWS accepted the request. */
export const makeAdminConfirmSignUp = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      adminConfirmSignUpOperation(),
    ),
  );

/** Creates a new user in the specified user pool. */
export const makeAdminCreateUser = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      adminCreateUserOperation(),
    ),
  );

/** Deletes a user's registered time-based one-time password (TOTP) multi-factor authentication (MFA) factor, also known as a software token. After this operation, the user can no longer sign in with TOTP MFA, and can register a new TOTP factor with AssociateSoftwareToken. Use this operation when a user loses access to their TOTP-generating device, for example, a lost or reset phone, and needs to register a new one. Success means AWS accepted the request. */
export const makeAdminDeleteSoftwareToken = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      adminDeleteSoftwareTokenOperation(),
    ),
  );

/** Deletes a user profile in your user pool. Success means AWS accepted the request. */
export const makeAdminDeleteUser = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      adminDeleteUserOperation(),
    ),
  );

/** Deletes attribute values from a user. This operation doesn't affect tokens for existing user sessions. The next ID token that the user receives will no longer have the deleted attributes. Success means AWS accepted the request. */
export const makeAdminDeleteUserAttributes = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      adminDeleteUserAttributesOperation(),
    ),
  );

/** Prevents the user from signing in with the specified external (SAML or social) identity provider (IdP). If the user that you want to deactivate is a Amazon Cognito user pools native username + password user, they can't use their password to sign in. If the user to deactivate is a linked external IdP user, any link between that user and an existing user is removed. When the external user signs in again, and the user is no longer attached to the previously linked DestinationUser, the user must create a new user account. Success means AWS accepted the request. */
export const makeAdminDisableProviderForUser = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      adminDisableProviderForUserOperation(),
    ),
  );

/** Deactivates a user profile and revokes all access tokens for the user. A deactivated user can't sign in, but still appears in the responses to ListUsers API requests. Success means AWS accepted the request. */
export const makeAdminDisableUser = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      adminDisableUserOperation(),
    ),
  );

/** Activates sign-in for a user profile that previously had sign-in access disabled. Success means AWS accepted the request. */
export const makeAdminEnableUser = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      adminEnableUserOperation(),
    ),
  );

/** Forgets, or deletes, a remembered device from a user's profile. After you forget the device, the user can no longer complete device authentication with that device and when applicable, must submit MFA codes again. For more information, see Working with devices. Success means AWS accepted the request. */
export const makeAdminForgetDevice = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      adminForgetDeviceOperation(),
    ),
  );

/** Given the device key, returns details for a user's device. For more information, see Working with devices. */
export const makeAdminGetDevice = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      adminGetDeviceOperation(),
    ),
  );

/** Given a username, returns details about a user profile in a user pool. You can specify alias attributes in the Username request parameter. */
export const makeAdminGetUser = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(adminGetUserOperation()),
  );

/** Lists the authentication options for a user in a user pool. Returns the following: */
export const makeAdminGetUserAuthFactors = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      adminGetUserAuthFactorsOperation(),
    ),
  );

/** Starts sign-in for applications with a server-side component, for example a traditional web application. This operation specifies the authentication flow that you'd like to begin. The authentication flow that you specify must be supported in your app client configuration. For more information about authentication flows, see Authentication flows. */
export const makeAdminInitiateAuth = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      adminInitiateAuthOperation(),
    ),
  );

/** Links an existing user account in a user pool, or DestinationUser, to an identity from an external IdP, or SourceUser, based on a specified attribute name and value from the external IdP. Success means AWS accepted the request. */
export const makeAdminLinkProviderForUser = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      adminLinkProviderForUserOperation(),
    ),
  );

/** Lists a user's registered devices. Remembered devices are used in authentication services where you offer a "Remember me" option for users who you want to permit to sign in without MFA from a trusted device. Users can bypass MFA while your application performs device SRP authentication on the back end. For more information, see Working with devices. */
export const makeAdminListDevices = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      adminListDevicesOperation(),
    ),
  );

/** Lists the groups that a user belongs to. User pool groups are identifiers that you can reference from the contents of ID and access tokens, and set preferred IAM roles for identity-pool authentication. For more information, see Adding groups to a user pool. This call returns one page. Use adminListGroupsForUserPages to read subsequent pages. */
export const makeAdminListGroupsForUser = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      adminListGroupsForUserOperation(),
    ),
  );

/** Requests a history of user activity and any risks detected as part of Amazon Cognito threat protection. For more information, see Viewing user event history. This call returns one page. Use adminListUserAuthEventsPages to read subsequent pages. */
export const makeAdminListUserAuthEvents = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      adminListUserAuthEventsOperation(),
    ),
  );

/** Given a username and a group name, removes them from the group. User pool groups are identifiers that you can reference from the contents of ID and access tokens, and set preferred IAM roles for identity-pool authentication. For more information, see Adding groups to a user pool. Success means AWS accepted the request. */
export const makeAdminRemoveUserFromGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      adminRemoveUserFromGroupOperation(),
    ),
  );

/** Begins the password reset process. Sets the requested user’s account into a RESET_REQUIRED status, and sends them a password-reset code. Your user pool also sends the user a notification with a reset code and the information that their password has been reset. At sign-in, your application or the managed login session receives a challenge to complete the reset by confirming the code and setting a new password. Success means AWS accepted the request. */
export const makeAdminResetUserPassword = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      adminResetUserPasswordOperation(),
    ),
  );

/** Some API operations in a user pool generate a challenge, like a prompt for an MFA code, for device authentication that bypasses MFA, or for a custom authentication challenge. An AdminRespondToAuthChallenge API request provides the answer to that challenge, like a code or a secure remote password (SRP). The parameters of a response to an authentication challenge vary with the type of challenge. */
export const makeAdminRespondToAuthChallenge = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      adminRespondToAuthChallengeOperation(),
    ),
  );

/** Sets the user's multi-factor authentication (MFA) preference, including which MFA options are activated, and if any are preferred. Only one factor can be set as preferred. The preferred MFA factor will be used to authenticate a user if multiple factors are activated. If multiple options are activated and no preference is set, a challenge to choose an MFA option will be returned during sign-in. Success means AWS accepted the request. */
export const makeAdminSetUserMFAPreference = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      adminSetUserMFAPreferenceOperation(),
    ),
  );

/** Sets the specified user's password in a user pool. This operation administratively sets a temporary or permanent password for a user. With this operation, you can bypass self-service password changes and permit immediate sign-in with the password that you set. To do this, set Permanent to true. Success means AWS accepted the request. */
export const makeAdminSetUserPassword = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      adminSetUserPasswordOperation(),
    ),
  );

/** This action is no longer supported. You can use it to configure only SMS MFA. You can't use it to configure time-based one-time password (TOTP) software token MFA. Success means AWS accepted the request. */
export const makeAdminSetUserSettings = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      adminSetUserSettingsOperation(),
    ),
  );

/** Provides the feedback for an authentication event generated by threat protection features. Your response indicates that you think that the event either was from a valid user or was an unwanted authentication attempt. This feedback improves the risk evaluation decision for the user pool as part of Amazon Cognito threat protection. To activate this setting, your user pool must be on the Plus tier. Success means AWS accepted the request. */
export const makeAdminUpdateAuthEventFeedback = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      adminUpdateAuthEventFeedbackOperation(),
    ),
  );

/** Updates the status of a user's device so that it is marked as remembered or not remembered for the purpose of device authentication. Device authentication is a "remember me" mechanism that silently completes sign-in from trusted devices with a device key instead of a user-provided MFA code. This operation changes the status of a device without deleting it, so you can enable it again later. For more information about device authentication, see Working with devices. Success means AWS accepted the request. */
export const makeAdminUpdateDeviceStatus = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      adminUpdateDeviceStatusOperation(),
    ),
  );

/** Updates the specified user's attributes. To delete an attribute from your user, submit the attribute in your API request with a blank value. Success means AWS accepted the request. */
export const makeAdminUpdateUserAttributes = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      adminUpdateUserAttributesOperation(),
    ),
  );

/** Invalidates the identity, access, and refresh tokens that Amazon Cognito issued to a user. Call this operation with your administrative credentials when your user signs out of your app. This results in the following behavior. Success means AWS accepted the request. */
export const makeAdminUserGlobalSignOut = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      adminUserGlobalSignOutOperation(),
    ),
  );

/** Begins setup of time-based one-time password (TOTP) multi-factor authentication (MFA) for a user, with a unique private key that Amazon Cognito generates and returns in the API response. You can authorize an AssociateSoftwareToken request with either the user's access token, or a session string from a challenge response that you received from Amazon Cognito. */
export const makeAssociateSoftwareToken = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      associateSoftwareTokenOperation(),
    ),
  );

/** Changes the password for the currently signed-in user. Success means AWS accepted the request. */
export const makeChangePassword = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      changePasswordOperation(),
    ),
  );

/** Completes registration of a passkey authenticator for the currently signed-in user. Success means AWS accepted the request. */
export const makeCompleteWebAuthnRegistration = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      completeWebAuthnRegistrationOperation(),
    ),
  );

/** Confirms a device that a user wants to remember. A remembered device is a "Remember me on this device" option for user pools that perform authentication with the device key of a trusted device in the back end, instead of a user-provided MFA code. For more information about device authentication, see Working with user devices in your user pool. */
export const makeConfirmDevice = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(confirmDeviceOperation()),
  );

/** This public API operation accepts a confirmation code that Amazon Cognito sent to a user and accepts a new password for that user. Success means AWS accepted the request. */
export const makeConfirmForgotPassword = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      confirmForgotPasswordOperation(),
    ),
  );

/** Confirms the account of a new user. This public API operation submits a code that Amazon Cognito sent to your user when they signed up in your user pool. After your user enters their code, they confirm ownership of the email address or phone number that they provided, and their user account becomes active. Depending on your user pool configuration, your users will receive their confirmation code in an email or SMS message. */
export const makeConfirmSignUp = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(confirmSignUpOperation()),
  );

/** Creates a new group in the specified user pool. For more information about user pool groups, see Adding groups to a user pool. */
export const makeCreateGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(createGroupOperation()),
  );

/** Adds a configuration and trust relationship between a third-party identity provider (IdP) and a user pool. Amazon Cognito accepts sign-in with third-party identity providers through managed login and OIDC relying-party libraries. For more information, see Third-party IdP sign-in. */
export const makeCreateIdentityProvider = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      createIdentityProviderOperation(),
    ),
  );

/** Creates a new set of branding settings for a user pool style and associates it with an app client. This operation is the programmatic option for the creation of a new style in the branding editor. */
export const makeCreateManagedLoginBranding = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      createManagedLoginBrandingOperation(),
    ),
  );

/** Creates a new OAuth2.0 resource server and defines custom scopes within it. Resource servers are associated with custom scopes and machine-to-machine (M2M) authorization. For more information, see Access control with resource servers. */
export const makeCreateResourceServer = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      createResourceServerOperation(),
    ),
  );

/** Creates terms documents for the requested app client. When Terms and conditions and Privacy policy documents are configured, the app client displays links to them in the sign-up page of managed login for the app client. */
export const makeCreateTerms = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(createTermsOperation()),
  );

/** Creates a user import job. You can import users into user pools from a comma-separated values (CSV) file without adding Amazon Cognito MAU costs to your Amazon Web Services bill. */
export const makeCreateUserImportJob = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      createUserImportJobOperation(),
    ),
  );

/** Creates a new Amazon Cognito user pool. This operation sets basic and advanced configuration options. */
export const makeCreateUserPool = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      createUserPoolOperation(),
    ),
  );

/** Creates an app client in a user pool. This operation sets basic and advanced configuration options. */
export const makeCreateUserPoolClient = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      createUserPoolClientOperation(),
    ),
  );

/** A user pool domain hosts managed login, an authorization server and web server for authentication in your application. This operation creates a new user pool prefix domain or custom domain and sets the managed login branding version. Set the branding version to 1 for hosted UI (classic) or 2 for managed login. When you choose a custom domain, you must provide an SSL certificate in the US East (N. Virginia) Amazon Web Services Region in your request. */
export const makeCreateUserPoolDomain = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      createUserPoolDomainOperation(),
    ),
  );

/** Creates a replica of an existing user pool in a specified Amazon Web Services Region. The replica enables multi-region replication for high availability and disaster recovery. To create a replica, you must have permissions to create user pools in the target Region. */
export const makeCreateUserPoolReplica = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      createUserPoolReplicaOperation(),
    ),
  );

/** Deletes a group from the specified user pool. When you delete a group, that group no longer contributes to users' cognito:preferred_group or cognito:groups claims, and no longer influence access-control decision that are based on group membership. For more information about user pool groups, see Adding groups to a user pool. Success means AWS accepted the request. */
export const makeDeleteGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(deleteGroupOperation()),
  );

/** Deletes a user pool identity provider (IdP). After you delete an IdP, users can no longer sign in to your user pool through that IdP. For more information about user pool IdPs, see Third-party IdP sign-in. Success means AWS accepted the request. */
export const makeDeleteIdentityProvider = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      deleteIdentityProviderOperation(),
    ),
  );

/** Deletes a managed login branding style. When you delete a style, you delete the branding association for an app client. When an app client doesn't have a style assigned, your managed login pages for that app client are nonfunctional until you create a new style or switch the domain branding version. Success means AWS accepted the request. */
export const makeDeleteManagedLoginBranding = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      deleteManagedLoginBrandingOperation(),
    ),
  );

/** Deletes a resource server. After you delete a resource server, users can no longer generate access tokens with scopes that are associate with that resource server. Success means AWS accepted the request. */
export const makeDeleteResourceServer = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      deleteResourceServerOperation(),
    ),
  );

/** Deletes the terms documents with the requested ID from your app client. Success means AWS accepted the request. */
export const makeDeleteTerms = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(deleteTermsOperation()),
  );

/** Deletes the profile of the currently signed-in user. A deleted user profile can no longer be used to sign in and can't be restored. Success means AWS accepted the request. */
export const makeDeleteUser = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(deleteUserOperation()),
  );

/** Deletes attributes from the currently signed-in user. For example, your application can submit a request to this operation when a user wants to remove their birthdate attribute value. Success means AWS accepted the request. */
export const makeDeleteUserAttributes = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      deleteUserAttributesOperation(),
    ),
  );

/** Deletes a user pool. After you delete a user pool, users can no longer sign in to any associated applications. Success means AWS accepted the request. */
export const makeDeleteUserPool = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      deleteUserPoolOperation(),
    ),
  );

/** Deletes a user pool app client. After you delete an app client, users can no longer sign in to the associated application. Success means AWS accepted the request. */
export const makeDeleteUserPoolClient = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      deleteUserPoolClientOperation(),
    ),
  );

/** Deletes a specific client secret from a user pool app client. You cannot delete the last remaining secret for an app client. Success means AWS accepted the request. */
export const makeDeleteUserPoolClientSecret = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      deleteUserPoolClientSecretOperation(),
    ),
  );

/** Given a user pool ID and domain identifier, deletes a user pool domain. After you delete a user pool domain, your managed login pages and authorization server are no longer available. Success means AWS accepted the request. */
export const makeDeleteUserPoolDomain = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      deleteUserPoolDomainOperation(),
    ),
  );

/** Deletes a secondary replica user pool. You can only delete replicas that are in the INACTIVE status. This operation must be called from the primary Region. */
export const makeDeleteUserPoolReplica = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      deleteUserPoolReplicaOperation(),
    ),
  );

/** Deletes a registered passkey, or WebAuthn, authenticator for the currently signed-in user. Success means AWS accepted the request. */
export const makeDeleteWebAuthnCredential = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      deleteWebAuthnCredentialOperation(),
    ),
  );

/** Given a user pool ID and identity provider (IdP) name, returns details about the IdP. */
export const makeDescribeIdentityProvider = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      describeIdentityProviderOperation(),
    ),
  );

/** Given the ID of a managed login branding style, returns detailed information about the style. */
export const makeDescribeManagedLoginBranding = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      describeManagedLoginBrandingOperation(),
    ),
  );

/** Given the ID of a user pool app client, returns detailed information about the style assigned to the app client. */
export const makeDescribeManagedLoginBrandingByClient = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      describeManagedLoginBrandingByClientOperation(),
    ),
  );

/** Describes a resource server. For more information about resource servers, see Access control with resource servers. */
export const makeDescribeResourceServer = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      describeResourceServerOperation(),
    ),
  );

/** Given an app client or user pool ID where threat protection is configured, describes the risk configuration. This operation returns details about adaptive authentication, compromised credentials, and IP-address allow- and denylists. For more information about threat protection, see Threat protection. */
export const makeDescribeRiskConfiguration = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      describeRiskConfigurationOperation(),
    ),
  );

/** Returns details for the requested terms documents ID. For more information, see Terms documents. */
export const makeDescribeTerms = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(describeTermsOperation()),
  );

/** Returns details for the terms documents that are associated with an app client, identified by the app client ID, user pool ID, and terms name. For more information, see Terms documents. */
export const makeDescribeTermsByClient = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      describeTermsByClientOperation(),
    ),
  );

/** Describes a user import job. For more information about user CSV import, see Importing users from a CSV file. */
export const makeDescribeUserImportJob = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      describeUserImportJobOperation(),
    ),
  );

/** Given a user pool ID, returns configuration information. This operation is useful when you want to inspect an existing user pool and programmatically replicate the configuration to another user pool. */
export const makeDescribeUserPool = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      describeUserPoolOperation(),
    ),
  );

/** Given an app client ID, returns configuration information. This operation is useful when you want to inspect an existing app client and programmatically replicate the configuration to another app client. For more information about app clients, see App clients. */
export const makeDescribeUserPoolClient = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      describeUserPoolClientOperation(),
    ),
  );

/** Given a user pool domain name, returns information about the domain configuration. */
export const makeDescribeUserPoolDomain = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      describeUserPoolDomainOperation(),
    ),
  );

/** Given a device key, deletes a remembered device as the currently signed-in user. For more information about device authentication, see Working with user devices in your user pool. Success means AWS accepted the request. */
export const makeForgetDevice = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(forgetDeviceOperation()),
  );

/** Sends a password-reset confirmation code to the email address or phone number of the requested username. The message delivery method is determined by the user's available attributes and the AccountRecoverySetting configuration of the user pool. */
export const makeForgotPassword = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      forgotPasswordOperation(),
    ),
  );

/** Given a user pool ID, generates a comma-separated value (CSV) list populated with available user attributes in the user pool. This list is the header for the CSV file that determines the users in a user import job. Save the content of CSVHeader in the response as a .csv file and populate it with the usernames and attributes of users that you want to import. For more information about CSV user import, see Importing users from a CSV file. */
export const makeGetCSVHeader = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(getCSVHeaderOperation()),
  );

/** Issues an access token for machine-to-machine (M2M) authorization. Your app client provides its client ID and secret, and receives an access token that authorizes requests to your resource servers. */
export const makeGetClientToken = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      getClientTokenOperation(),
    ),
  );

/** Given a device key, returns information about a remembered device for the current user. For more information about device authentication, see Working with user devices in your user pool. */
export const makeGetDevice = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(getDeviceOperation()),
  );

/** Given a user pool ID and a group name, returns information about the user group. */
export const makeGetGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(getGroupOperation()),
  );

/** Given the identifier of an identity provider (IdP), for example examplecorp, returns information about the user pool configuration for that IdP. For more information about IdPs, see Third-party IdP sign-in. */
export const makeGetIdentityProviderByIdentifier = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      getIdentityProviderByIdentifierOperation(),
    ),
  );

/** Given a user pool ID, returns the logging configuration. User pools can export message-delivery error and threat-protection activity logs to external Amazon Web Services services. For more information, see Exporting user pool logs. */
export const makeGetLogDeliveryConfiguration = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      getLogDeliveryConfigurationOperation(),
    ),
  );

/** Returns the current provisioned limit for a specific API category. */
export const makeGetProvisionedLimit = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      getProvisionedLimitOperation(),
    ),
  );

/** Given a user pool ID, returns the signing certificate for SAML 2.0 federation. */
export const makeGetSigningCertificate = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      getSigningCertificateOperation(),
    ),
  );

/** Given a refresh token, issues new ID, access, and optionally refresh tokens for the user who owns the submitted token. This operation issues a new refresh token and invalidates the original refresh token after an optional grace period when refresh token rotation is enabled. If refresh token rotation is disabled, issues new ID and access tokens only. */
export const makeGetTokensFromRefreshToken = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      getTokensFromRefreshTokenOperation(),
    ),
  );

/** Given a user pool ID or app client, returns information about classic hosted UI branding that you applied, if any. Returns user-pool level branding information if no app client branding is applied, or if you don't specify an app client ID. Returns an empty object if you haven't applied hosted UI branding to either the client or the user pool. For more information, see Hosted UI (classic) branding. */
export const makeGetUICustomization = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      getUICustomizationOperation(),
    ),
  );

/** Gets user attributes and and MFA settings for the currently signed-in user. */
export const makeGetUser = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(getUserOperation()),
  );

/** Given an attribute name, sends a user attribute verification code for the specified attribute name to the currently signed-in user. */
export const makeGetUserAttributeVerificationCode = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      getUserAttributeVerificationCodeOperation(),
    ),
  );

/** Lists the authentication options for the currently signed-in user. Returns the following: */
export const makeGetUserAuthFactors = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      getUserAuthFactorsOperation(),
    ),
  );

/** Given a user pool ID, returns configuration for sign-in with WebAuthn authenticators and for multi-factor authentication (MFA). This operation describes the following: */
export const makeGetUserPoolMfaConfig = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      getUserPoolMfaConfigOperation(),
    ),
  );

/** Invalidates the identity, access, and refresh tokens that Amazon Cognito issued to a user. Call this operation when your user signs out of your app. This results in the following behavior. Success means AWS accepted the request. */
export const makeGlobalSignOut = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(globalSignOutOperation()),
  );

/** Declares an authentication flow and initiates sign-in for a user in the Amazon Cognito user directory. Amazon Cognito might respond with an additional challenge or an AuthenticationResult that contains the outcome of a successful authentication. You can't sign in a user with a federated IdP with InitiateAuth. For more information, see Authentication. */
export const makeInitiateAuth = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(initiateAuthOperation()),
  );

/** Lists the devices that Amazon Cognito has registered to the currently signed-in user. For more information about device authentication, see Working with user devices in your user pool. */
export const makeListDevices = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(listDevicesOperation()),
  );

/** Given a user pool ID, returns user pool groups and their details. This call returns one page. Use listGroupsPages to read subsequent pages. */
export const makeListGroups = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(listGroupsOperation()),
  );

/** Given a user pool ID, returns information about configured identity providers (IdPs). For more information about IdPs, see Third-party IdP sign-in. This call returns one page. Use listIdentityProvidersPages to read subsequent pages. */
export const makeListIdentityProviders = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      listIdentityProvidersOperation(),
    ),
  );

/** Given a user pool ID, returns all resource servers and their details. For more information about resource servers, see Access control with resource servers. This call returns one page. Use listResourceServersPages to read subsequent pages. */
export const makeListResourceServers = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      listResourceServersOperation(),
    ),
  );

/** Lists the tags that are assigned to an Amazon Cognito user pool. For more information, see Tagging resources. */
export const makeListTagsForResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      listTagsForResourceOperation(),
    ),
  );

/** Returns details about all terms documents for the requested user pool. */
export const makeListTerms = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(listTermsOperation()),
  );

/** Given a user pool ID, returns user import jobs and their details. Import jobs are retained in user pool configuration so that you can stage, stop, start, review, and delete them. For more information about user import, see Importing users from a CSV file. */
export const makeListUserImportJobs = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      listUserImportJobsOperation(),
    ),
  );

/** Lists all client secrets associated with a user pool app client. Returns metadata about the secrets. The response does not include pagination tokens as there are only 2 secrets at any given time and we return both with every ListUserPoolClientSecrets call. For security reasons, the response never reveals the actual secret value in ClientSecretValue. */
export const makeListUserPoolClientSecrets = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      listUserPoolClientSecretsOperation(),
    ),
  );

/** Given a user pool ID, lists app clients. App clients are sets of rules for the access that you want a user pool to grant to one application. For more information, see App clients. This call returns one page. Use listUserPoolClientsPages to read subsequent pages. */
export const makeListUserPoolClients = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      listUserPoolClientsOperation(),
    ),
  );

/** Lists all replicas for a user pool, including both primary and secondary replicas. We recommend using pagination to ensure that the operation returns quickly and successfully. */
export const makeListUserPoolReplicas = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      listUserPoolReplicasOperation(),
    ),
  );

/** Lists user pools and their details in the current Amazon Web Services account. This call returns one page. Use listUserPoolsPages to read subsequent pages. */
export const makeListUserPools = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(listUserPoolsOperation()),
  );

/** Given a user pool ID, returns a list of users and their basic details in a user pool. This call returns one page. Use listUsersPages to read subsequent pages. */
export const makeListUsers = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(listUsersOperation()),
  );

/** Given a user pool ID and a group name, returns a list of users in the group. For more information about user pool groups, see Adding groups to a user pool. This call returns one page. Use listUsersInGroupPages to read subsequent pages. */
export const makeListUsersInGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      listUsersInGroupOperation(),
    ),
  );

/** Generates a list of the currently signed-in user's registered passkey, or WebAuthn, credentials. */
export const makeListWebAuthnCredentials = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      listWebAuthnCredentialsOperation(),
    ),
  );

/** Resends the code that confirms a new account for a user who has signed up in your user pool. Amazon Cognito sends confirmation codes to the user attribute in the AutoVerifiedAttributes property of your user pool. When you prompt new users for the confirmation code, include a "Resend code" option that generates a call to this API operation. */
export const makeResendConfirmationCode = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      resendConfirmationCodeOperation(),
    ),
  );

/** Some API operations in a user pool generate a challenge, like a prompt for an MFA code, for device authentication that bypasses MFA, or for a custom authentication challenge. A RespondToAuthChallenge API request provides the answer to that challenge, like a code or a secure remote password (SRP). The parameters of a response to an authentication challenge vary with the type of challenge. */
export const makeRespondToAuthChallenge = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      respondToAuthChallengeOperation(),
    ),
  );

/** Revokes all of the access tokens generated by, and at the same time as, the specified refresh token. After a token is revoked, you can't use the revoked token to access Amazon Cognito user APIs, or to authorize access to your resource server. Success means AWS accepted the request. */
export const makeRevokeToken = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(revokeTokenOperation()),
  );

/** Sets up or modifies the logging configuration of a user pool. User pools can export user notification logs and, when threat protection is active, user-activity logs. For more information, see Exporting user pool logs. */
export const makeSetLogDeliveryConfiguration = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      setLogDeliveryConfigurationOperation(),
    ),
  );

/** Configures threat protection for a user pool or app client. Sets configuration for the following. */
export const makeSetRiskConfiguration = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      setRiskConfigurationOperation(),
    ),
  );

/** Configures UI branding settings for domains with the hosted UI (classic) branding version. Your user pool must have a domain. Configure a domain with . */
export const makeSetUICustomization = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      setUICustomizationOperation(),
    ),
  );

/** Set the user's multi-factor authentication (MFA) method preference, including which MFA factors are activated and if any are preferred. Only one factor can be set as preferred. The preferred MFA factor will be used to authenticate a user if multiple factors are activated. If multiple options are activated and no preference is set, a challenge to choose an MFA option will be returned during sign-in. If an MFA type is activated for a user, the user will be prompted for MFA during all sign-in attempts unless device tracking is turned on and the device has been trusted. If you want MFA to be applied selectively based on the assessed risk level of sign-in attempts, deactivate MFA for users and turn on Adaptive Authentication for the user pool. Success means AWS accepted the request. */
export const makeSetUserMFAPreference = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      setUserMFAPreferenceOperation(),
    ),
  );

/** Sets user pool multi-factor authentication (MFA) and passkey configuration. For more information about user pool MFA, see Adding MFA. For more information about WebAuthn passkeys see Authentication flows. */
export const makeSetUserPoolMfaConfig = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      setUserPoolMfaConfigOperation(),
    ),
  );

/** This action is no longer supported. You can use it to configure only SMS MFA. You can't use it to configure time-based one-time password (TOTP) software token or email MFA. Success means AWS accepted the request. */
export const makeSetUserSettings = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      setUserSettingsOperation(),
    ),
  );

/** Registers a user with an app client and requests a user name, password, and user attributes in the user pool. */
export const makeSignUp = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(signUpOperation()),
  );

/** Instructs your user pool to start importing users from a CSV file that contains their usernames and attributes. For more information about importing users from a CSV file, see Importing users from a CSV file. */
export const makeStartUserImportJob = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      startUserImportJobOperation(),
    ),
  );

/** Requests credential creation options from your user pool for the currently signed-in user. Returns information about the user pool, the user profile, and authentication requirements. Users must provide this information in their request to enroll your application with their passkey provider. */
export const makeStartWebAuthnRegistration = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      startWebAuthnRegistrationOperation(),
    ),
  );

/** Instructs your user pool to stop a running job that's importing users from a CSV file that contains their usernames and attributes. For more information about importing users from a CSV file, see Importing users from a CSV file. */
export const makeStopUserImportJob = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      stopUserImportJobOperation(),
    ),
  );

/** Assigns a set of tags to an Amazon Cognito user pool. A tag is a label that you can use to categorize and manage user pools in different ways, such as by purpose, owner, environment, or other criteria. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(tagResourceOperation()),
  );

/** Given tag IDs that you previously assigned to a user pool, removes them. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(untagResourceOperation()),
  );

/** Provides the feedback for an authentication event generated by threat protection features. The user's response indicates that you think that the event either was from a valid user or was an unwanted authentication attempt. This feedback improves the risk evaluation decision for the user pool as part of Amazon Cognito threat protection. To activate this setting, your user pool must be on the Plus tier. Success means AWS accepted the request. */
export const makeUpdateAuthEventFeedback = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      updateAuthEventFeedbackOperation(),
    ),
  );

/** Updates the status of a the currently signed-in user's device so that it is marked as remembered or not remembered for the purpose of device authentication. Device authentication is a "remember me" mechanism that silently completes sign-in from trusted devices with a device key instead of a user-provided MFA code. This operation changes the status of a device without deleting it, so you can enable it again later. For more information about device authentication, see Working with devices. Success means AWS accepted the request. */
export const makeUpdateDeviceStatus = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      updateDeviceStatusOperation(),
    ),
  );

/** Given the name of a user pool group, updates any of the properties for precedence, IAM role, or description. For more information about user pool groups, see Adding groups to a user pool. */
export const makeUpdateGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(updateGroupOperation()),
  );

/** Modifies the configuration and trust relationship between a third-party identity provider (IdP) and a user pool. Amazon Cognito accepts sign-in with third-party identity providers through managed login and OIDC relying-party libraries. For more information, see Third-party IdP sign-in. */
export const makeUpdateIdentityProvider = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      updateIdentityProviderOperation(),
    ),
  );

/** Configures the branding settings for a user pool style. This operation is the programmatic option for the configuration of a style in the branding editor. */
export const makeUpdateManagedLoginBranding = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      updateManagedLoginBrandingOperation(),
    ),
  );

/** Sets the provisioned limit for a specific API category. The value must be between the default limit and your account-level maximum limit in Service Quotas. */
export const makeUpdateProvisionedLimit = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      updateProvisionedLimitOperation(),
    ),
  );

/** Updates the name and scopes of a resource server. All other fields are read-only. For more information about resource servers, see Access control with resource servers. */
export const makeUpdateResourceServer = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      updateResourceServerOperation(),
    ),
  );

/** Modifies existing terms documents for the requested app client. When Terms and conditions and Privacy policy documents are configured, the app client displays links to them in the sign-up page of managed login for the app client. */
export const makeUpdateTerms = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(updateTermsOperation()),
  );

/** Updates the currently signed-in user's attributes. To delete an attribute from the user, submit the attribute in your API request with a blank value. */
export const makeUpdateUserAttributes = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      updateUserAttributesOperation(),
    ),
  );

/** Updates the configuration of a user pool. To avoid setting parameters to Amazon Cognito defaults, construct this API request to pass the existing configuration of your user pool, modified to include the changes that you want to make. Success means AWS accepted the request. */
export const makeUpdateUserPool = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      updateUserPoolOperation(),
    ),
  );

/** Given a user pool app client ID, updates the configuration. To avoid setting parameters to Amazon Cognito defaults, construct this API request to pass the existing configuration of your app client, modified to include the changes that you want to make. */
export const makeUpdateUserPoolClient = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      updateUserPoolClientOperation(),
    ),
  );

/** A user pool domain hosts managed login, an authorization server and web server for authentication in your application. This operation updates the branding version for user pool domains between 1 for hosted UI (classic) and 2 for managed login. It also updates the SSL certificate for user pool custom domains. */
export const makeUpdateUserPoolDomain = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      updateUserPoolDomainOperation(),
    ),
  );

/** Updates replica-specific settings for a user pool replica. You can modify the status to activate or deactivate the replica. This request can be made in both primary and secondary regions of the user pool. */
export const makeUpdateUserPoolReplica = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      updateUserPoolReplicaOperation(),
    ),
  );

/** Registers the current user's time-based one-time password (TOTP) authenticator with a code generated in their authenticator app from a private key that's supplied by your user pool. Marks the user's software token MFA status as "verified" if successful. The request takes an access token or a session string, but not both. */
export const makeVerifySoftwareToken = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      verifySoftwareTokenOperation(),
    ),
  );

/** Submits a verification code for a signed-in user who has added or changed a value of an auto-verified attribute. When successful, the user's attribute becomes verified and the attribute email_verified or phone_number_verified becomes true. Success means AWS accepted the request. */
export const makeVerifyUserAttribute = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cognitoIdentityProviderService)(
      verifyUserAttributeOperation(),
    ),
  );

/** The makeCognitoIdentityProviderClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeCognitoIdentityProviderClient = /* @__PURE__ */ FxEffect.map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(cognitoIdentityProviderService);
    const bindOperationPages = aws.bindOperationPages(
      cognitoIdentityProviderService,
    );
    const adminListGroupsForUserOperationDefinition =
      adminListGroupsForUserOperation();
    const adminListUserAuthEventsOperationDefinition =
      adminListUserAuthEventsOperation();
    const listGroupsOperationDefinition = listGroupsOperation();
    const listIdentityProvidersOperationDefinition =
      listIdentityProvidersOperation();
    const listResourceServersOperationDefinition =
      listResourceServersOperation();
    const listUserPoolClientsOperationDefinition =
      listUserPoolClientsOperation();
    const listUserPoolsOperationDefinition = listUserPoolsOperation();
    const listUsersOperationDefinition = listUsersOperation();
    const listUsersInGroupOperationDefinition = listUsersInGroupOperation();
    return {
      /** Adds additional user attributes to the user pool schema. Custom attributes can be mutable or immutable and have a custom: or dev: prefix. For more information, see Custom attributes. Success means AWS accepted the request. */
      addCustomAttributes: bindOperation(addCustomAttributesOperation()),
      /** Creates a new client secret for an existing confidential user pool app client. Supports up to 2 active secrets per app client for zero-downtime credential rotation workflows. */
      addUserPoolClientSecret: bindOperation(
        addUserPoolClientSecretOperation(),
      ),
      /** Adds a user to a group. A user who is in a group can present a preferred-role claim to an identity pool, and populates a cognito:groups claim to their access and identity tokens. Success means AWS accepted the request. */
      adminAddUserToGroup: bindOperation(adminAddUserToGroupOperation()),
      /** Confirms user sign-up as an administrator. Success means AWS accepted the request. */
      adminConfirmSignUp: bindOperation(adminConfirmSignUpOperation()),
      /** Creates a new user in the specified user pool. */
      adminCreateUser: bindOperation(adminCreateUserOperation()),
      /** Deletes a user's registered time-based one-time password (TOTP) multi-factor authentication (MFA) factor, also known as a software token. After this operation, the user can no longer sign in with TOTP MFA, and can register a new TOTP factor with AssociateSoftwareToken. Use this operation when a user loses access to their TOTP-generating device, for example, a lost or reset phone, and needs to register a new one. Success means AWS accepted the request. */
      adminDeleteSoftwareToken: bindOperation(
        adminDeleteSoftwareTokenOperation(),
      ),
      /** Deletes a user profile in your user pool. Success means AWS accepted the request. */
      adminDeleteUser: bindOperation(adminDeleteUserOperation()),
      /** Deletes attribute values from a user. This operation doesn't affect tokens for existing user sessions. The next ID token that the user receives will no longer have the deleted attributes. Success means AWS accepted the request. */
      adminDeleteUserAttributes: bindOperation(
        adminDeleteUserAttributesOperation(),
      ),
      /** Prevents the user from signing in with the specified external (SAML or social) identity provider (IdP). If the user that you want to deactivate is a Amazon Cognito user pools native username + password user, they can't use their password to sign in. If the user to deactivate is a linked external IdP user, any link between that user and an existing user is removed. When the external user signs in again, and the user is no longer attached to the previously linked DestinationUser, the user must create a new user account. Success means AWS accepted the request. */
      adminDisableProviderForUser: bindOperation(
        adminDisableProviderForUserOperation(),
      ),
      /** Deactivates a user profile and revokes all access tokens for the user. A deactivated user can't sign in, but still appears in the responses to ListUsers API requests. Success means AWS accepted the request. */
      adminDisableUser: bindOperation(adminDisableUserOperation()),
      /** Activates sign-in for a user profile that previously had sign-in access disabled. Success means AWS accepted the request. */
      adminEnableUser: bindOperation(adminEnableUserOperation()),
      /** Forgets, or deletes, a remembered device from a user's profile. After you forget the device, the user can no longer complete device authentication with that device and when applicable, must submit MFA codes again. For more information, see Working with devices. Success means AWS accepted the request. */
      adminForgetDevice: bindOperation(adminForgetDeviceOperation()),
      /** Given the device key, returns details for a user's device. For more information, see Working with devices. */
      adminGetDevice: bindOperation(adminGetDeviceOperation()),
      /** Given a username, returns details about a user profile in a user pool. You can specify alias attributes in the Username request parameter. */
      adminGetUser: bindOperation(adminGetUserOperation()),
      /** Lists the authentication options for a user in a user pool. Returns the following: */
      adminGetUserAuthFactors: bindOperation(
        adminGetUserAuthFactorsOperation(),
      ),
      /** Starts sign-in for applications with a server-side component, for example a traditional web application. This operation specifies the authentication flow that you'd like to begin. The authentication flow that you specify must be supported in your app client configuration. For more information about authentication flows, see Authentication flows. */
      adminInitiateAuth: bindOperation(adminInitiateAuthOperation()),
      /** Links an existing user account in a user pool, or DestinationUser, to an identity from an external IdP, or SourceUser, based on a specified attribute name and value from the external IdP. Success means AWS accepted the request. */
      adminLinkProviderForUser: bindOperation(
        adminLinkProviderForUserOperation(),
      ),
      /** Lists a user's registered devices. Remembered devices are used in authentication services where you offer a "Remember me" option for users who you want to permit to sign in without MFA from a trusted device. Users can bypass MFA while your application performs device SRP authentication on the back end. For more information, see Working with devices. */
      adminListDevices: bindOperation(adminListDevicesOperation()),
      /** Lists the groups that a user belongs to. User pool groups are identifiers that you can reference from the contents of ID and access tokens, and set preferred IAM roles for identity-pool authentication. For more information, see Adding groups to a user pool. This call returns one page. Use adminListGroupsForUserPages to read subsequent pages. */
      adminListGroupsForUser: bindOperation(
        adminListGroupsForUserOperationDefinition,
      ),
      /** Requests a history of user activity and any risks detected as part of Amazon Cognito threat protection. For more information, see Viewing user event history. This call returns one page. Use adminListUserAuthEventsPages to read subsequent pages. */
      adminListUserAuthEvents: bindOperation(
        adminListUserAuthEventsOperationDefinition,
      ),
      /** Given a username and a group name, removes them from the group. User pool groups are identifiers that you can reference from the contents of ID and access tokens, and set preferred IAM roles for identity-pool authentication. For more information, see Adding groups to a user pool. Success means AWS accepted the request. */
      adminRemoveUserFromGroup: bindOperation(
        adminRemoveUserFromGroupOperation(),
      ),
      /** Begins the password reset process. Sets the requested user’s account into a RESET_REQUIRED status, and sends them a password-reset code. Your user pool also sends the user a notification with a reset code and the information that their password has been reset. At sign-in, your application or the managed login session receives a challenge to complete the reset by confirming the code and setting a new password. Success means AWS accepted the request. */
      adminResetUserPassword: bindOperation(adminResetUserPasswordOperation()),
      /** Some API operations in a user pool generate a challenge, like a prompt for an MFA code, for device authentication that bypasses MFA, or for a custom authentication challenge. An AdminRespondToAuthChallenge API request provides the answer to that challenge, like a code or a secure remote password (SRP). The parameters of a response to an authentication challenge vary with the type of challenge. */
      adminRespondToAuthChallenge: bindOperation(
        adminRespondToAuthChallengeOperation(),
      ),
      /** Sets the user's multi-factor authentication (MFA) preference, including which MFA options are activated, and if any are preferred. Only one factor can be set as preferred. The preferred MFA factor will be used to authenticate a user if multiple factors are activated. If multiple options are activated and no preference is set, a challenge to choose an MFA option will be returned during sign-in. Success means AWS accepted the request. */
      adminSetUserMFAPreference: bindOperation(
        adminSetUserMFAPreferenceOperation(),
      ),
      /** Sets the specified user's password in a user pool. This operation administratively sets a temporary or permanent password for a user. With this operation, you can bypass self-service password changes and permit immediate sign-in with the password that you set. To do this, set Permanent to true. Success means AWS accepted the request. */
      adminSetUserPassword: bindOperation(adminSetUserPasswordOperation()),
      /** This action is no longer supported. You can use it to configure only SMS MFA. You can't use it to configure time-based one-time password (TOTP) software token MFA. Success means AWS accepted the request. */
      adminSetUserSettings: bindOperation(adminSetUserSettingsOperation()),
      /** Provides the feedback for an authentication event generated by threat protection features. Your response indicates that you think that the event either was from a valid user or was an unwanted authentication attempt. This feedback improves the risk evaluation decision for the user pool as part of Amazon Cognito threat protection. To activate this setting, your user pool must be on the Plus tier. Success means AWS accepted the request. */
      adminUpdateAuthEventFeedback: bindOperation(
        adminUpdateAuthEventFeedbackOperation(),
      ),
      /** Updates the status of a user's device so that it is marked as remembered or not remembered for the purpose of device authentication. Device authentication is a "remember me" mechanism that silently completes sign-in from trusted devices with a device key instead of a user-provided MFA code. This operation changes the status of a device without deleting it, so you can enable it again later. For more information about device authentication, see Working with devices. Success means AWS accepted the request. */
      adminUpdateDeviceStatus: bindOperation(
        adminUpdateDeviceStatusOperation(),
      ),
      /** Updates the specified user's attributes. To delete an attribute from your user, submit the attribute in your API request with a blank value. Success means AWS accepted the request. */
      adminUpdateUserAttributes: bindOperation(
        adminUpdateUserAttributesOperation(),
      ),
      /** Invalidates the identity, access, and refresh tokens that Amazon Cognito issued to a user. Call this operation with your administrative credentials when your user signs out of your app. This results in the following behavior. Success means AWS accepted the request. */
      adminUserGlobalSignOut: bindOperation(adminUserGlobalSignOutOperation()),
      /** Begins setup of time-based one-time password (TOTP) multi-factor authentication (MFA) for a user, with a unique private key that Amazon Cognito generates and returns in the API response. You can authorize an AssociateSoftwareToken request with either the user's access token, or a session string from a challenge response that you received from Amazon Cognito. */
      associateSoftwareToken: bindOperation(associateSoftwareTokenOperation()),
      /** Changes the password for the currently signed-in user. Success means AWS accepted the request. */
      changePassword: bindOperation(changePasswordOperation()),
      /** Completes registration of a passkey authenticator for the currently signed-in user. Success means AWS accepted the request. */
      completeWebAuthnRegistration: bindOperation(
        completeWebAuthnRegistrationOperation(),
      ),
      /** Confirms a device that a user wants to remember. A remembered device is a "Remember me on this device" option for user pools that perform authentication with the device key of a trusted device in the back end, instead of a user-provided MFA code. For more information about device authentication, see Working with user devices in your user pool. */
      confirmDevice: bindOperation(confirmDeviceOperation()),
      /** This public API operation accepts a confirmation code that Amazon Cognito sent to a user and accepts a new password for that user. Success means AWS accepted the request. */
      confirmForgotPassword: bindOperation(confirmForgotPasswordOperation()),
      /** Confirms the account of a new user. This public API operation submits a code that Amazon Cognito sent to your user when they signed up in your user pool. After your user enters their code, they confirm ownership of the email address or phone number that they provided, and their user account becomes active. Depending on your user pool configuration, your users will receive their confirmation code in an email or SMS message. */
      confirmSignUp: bindOperation(confirmSignUpOperation()),
      /** Creates a new group in the specified user pool. For more information about user pool groups, see Adding groups to a user pool. */
      createGroup: bindOperation(createGroupOperation()),
      /** Adds a configuration and trust relationship between a third-party identity provider (IdP) and a user pool. Amazon Cognito accepts sign-in with third-party identity providers through managed login and OIDC relying-party libraries. For more information, see Third-party IdP sign-in. */
      createIdentityProvider: bindOperation(createIdentityProviderOperation()),
      /** Creates a new set of branding settings for a user pool style and associates it with an app client. This operation is the programmatic option for the creation of a new style in the branding editor. */
      createManagedLoginBranding: bindOperation(
        createManagedLoginBrandingOperation(),
      ),
      /** Creates a new OAuth2.0 resource server and defines custom scopes within it. Resource servers are associated with custom scopes and machine-to-machine (M2M) authorization. For more information, see Access control with resource servers. */
      createResourceServer: bindOperation(createResourceServerOperation()),
      /** Creates terms documents for the requested app client. When Terms and conditions and Privacy policy documents are configured, the app client displays links to them in the sign-up page of managed login for the app client. */
      createTerms: bindOperation(createTermsOperation()),
      /** Creates a user import job. You can import users into user pools from a comma-separated values (CSV) file without adding Amazon Cognito MAU costs to your Amazon Web Services bill. */
      createUserImportJob: bindOperation(createUserImportJobOperation()),
      /** Creates a new Amazon Cognito user pool. This operation sets basic and advanced configuration options. */
      createUserPool: bindOperation(createUserPoolOperation()),
      /** Creates an app client in a user pool. This operation sets basic and advanced configuration options. */
      createUserPoolClient: bindOperation(createUserPoolClientOperation()),
      /** A user pool domain hosts managed login, an authorization server and web server for authentication in your application. This operation creates a new user pool prefix domain or custom domain and sets the managed login branding version. Set the branding version to 1 for hosted UI (classic) or 2 for managed login. When you choose a custom domain, you must provide an SSL certificate in the US East (N. Virginia) Amazon Web Services Region in your request. */
      createUserPoolDomain: bindOperation(createUserPoolDomainOperation()),
      /** Creates a replica of an existing user pool in a specified Amazon Web Services Region. The replica enables multi-region replication for high availability and disaster recovery. To create a replica, you must have permissions to create user pools in the target Region. */
      createUserPoolReplica: bindOperation(createUserPoolReplicaOperation()),
      /** Deletes a group from the specified user pool. When you delete a group, that group no longer contributes to users' cognito:preferred_group or cognito:groups claims, and no longer influence access-control decision that are based on group membership. For more information about user pool groups, see Adding groups to a user pool. Success means AWS accepted the request. */
      deleteGroup: bindOperation(deleteGroupOperation()),
      /** Deletes a user pool identity provider (IdP). After you delete an IdP, users can no longer sign in to your user pool through that IdP. For more information about user pool IdPs, see Third-party IdP sign-in. Success means AWS accepted the request. */
      deleteIdentityProvider: bindOperation(deleteIdentityProviderOperation()),
      /** Deletes a managed login branding style. When you delete a style, you delete the branding association for an app client. When an app client doesn't have a style assigned, your managed login pages for that app client are nonfunctional until you create a new style or switch the domain branding version. Success means AWS accepted the request. */
      deleteManagedLoginBranding: bindOperation(
        deleteManagedLoginBrandingOperation(),
      ),
      /** Deletes a resource server. After you delete a resource server, users can no longer generate access tokens with scopes that are associate with that resource server. Success means AWS accepted the request. */
      deleteResourceServer: bindOperation(deleteResourceServerOperation()),
      /** Deletes the terms documents with the requested ID from your app client. Success means AWS accepted the request. */
      deleteTerms: bindOperation(deleteTermsOperation()),
      /** Deletes the profile of the currently signed-in user. A deleted user profile can no longer be used to sign in and can't be restored. Success means AWS accepted the request. */
      deleteUser: bindOperation(deleteUserOperation()),
      /** Deletes attributes from the currently signed-in user. For example, your application can submit a request to this operation when a user wants to remove their birthdate attribute value. Success means AWS accepted the request. */
      deleteUserAttributes: bindOperation(deleteUserAttributesOperation()),
      /** Deletes a user pool. After you delete a user pool, users can no longer sign in to any associated applications. Success means AWS accepted the request. */
      deleteUserPool: bindOperation(deleteUserPoolOperation()),
      /** Deletes a user pool app client. After you delete an app client, users can no longer sign in to the associated application. Success means AWS accepted the request. */
      deleteUserPoolClient: bindOperation(deleteUserPoolClientOperation()),
      /** Deletes a specific client secret from a user pool app client. You cannot delete the last remaining secret for an app client. Success means AWS accepted the request. */
      deleteUserPoolClientSecret: bindOperation(
        deleteUserPoolClientSecretOperation(),
      ),
      /** Given a user pool ID and domain identifier, deletes a user pool domain. After you delete a user pool domain, your managed login pages and authorization server are no longer available. Success means AWS accepted the request. */
      deleteUserPoolDomain: bindOperation(deleteUserPoolDomainOperation()),
      /** Deletes a secondary replica user pool. You can only delete replicas that are in the INACTIVE status. This operation must be called from the primary Region. */
      deleteUserPoolReplica: bindOperation(deleteUserPoolReplicaOperation()),
      /** Deletes a registered passkey, or WebAuthn, authenticator for the currently signed-in user. Success means AWS accepted the request. */
      deleteWebAuthnCredential: bindOperation(
        deleteWebAuthnCredentialOperation(),
      ),
      /** Given a user pool ID and identity provider (IdP) name, returns details about the IdP. */
      describeIdentityProvider: bindOperation(
        describeIdentityProviderOperation(),
      ),
      /** Given the ID of a managed login branding style, returns detailed information about the style. */
      describeManagedLoginBranding: bindOperation(
        describeManagedLoginBrandingOperation(),
      ),
      /** Given the ID of a user pool app client, returns detailed information about the style assigned to the app client. */
      describeManagedLoginBrandingByClient: bindOperation(
        describeManagedLoginBrandingByClientOperation(),
      ),
      /** Describes a resource server. For more information about resource servers, see Access control with resource servers. */
      describeResourceServer: bindOperation(describeResourceServerOperation()),
      /** Given an app client or user pool ID where threat protection is configured, describes the risk configuration. This operation returns details about adaptive authentication, compromised credentials, and IP-address allow- and denylists. For more information about threat protection, see Threat protection. */
      describeRiskConfiguration: bindOperation(
        describeRiskConfigurationOperation(),
      ),
      /** Returns details for the requested terms documents ID. For more information, see Terms documents. */
      describeTerms: bindOperation(describeTermsOperation()),
      /** Returns details for the terms documents that are associated with an app client, identified by the app client ID, user pool ID, and terms name. For more information, see Terms documents. */
      describeTermsByClient: bindOperation(describeTermsByClientOperation()),
      /** Describes a user import job. For more information about user CSV import, see Importing users from a CSV file. */
      describeUserImportJob: bindOperation(describeUserImportJobOperation()),
      /** Given a user pool ID, returns configuration information. This operation is useful when you want to inspect an existing user pool and programmatically replicate the configuration to another user pool. */
      describeUserPool: bindOperation(describeUserPoolOperation()),
      /** Given an app client ID, returns configuration information. This operation is useful when you want to inspect an existing app client and programmatically replicate the configuration to another app client. For more information about app clients, see App clients. */
      describeUserPoolClient: bindOperation(describeUserPoolClientOperation()),
      /** Given a user pool domain name, returns information about the domain configuration. */
      describeUserPoolDomain: bindOperation(describeUserPoolDomainOperation()),
      /** Given a device key, deletes a remembered device as the currently signed-in user. For more information about device authentication, see Working with user devices in your user pool. Success means AWS accepted the request. */
      forgetDevice: bindOperation(forgetDeviceOperation()),
      /** Sends a password-reset confirmation code to the email address or phone number of the requested username. The message delivery method is determined by the user's available attributes and the AccountRecoverySetting configuration of the user pool. */
      forgotPassword: bindOperation(forgotPasswordOperation()),
      /** Given a user pool ID, generates a comma-separated value (CSV) list populated with available user attributes in the user pool. This list is the header for the CSV file that determines the users in a user import job. Save the content of CSVHeader in the response as a .csv file and populate it with the usernames and attributes of users that you want to import. For more information about CSV user import, see Importing users from a CSV file. */
      getCSVHeader: bindOperation(getCSVHeaderOperation()),
      /** Issues an access token for machine-to-machine (M2M) authorization. Your app client provides its client ID and secret, and receives an access token that authorizes requests to your resource servers. */
      getClientToken: bindOperation(getClientTokenOperation()),
      /** Given a device key, returns information about a remembered device for the current user. For more information about device authentication, see Working with user devices in your user pool. */
      getDevice: bindOperation(getDeviceOperation()),
      /** Given a user pool ID and a group name, returns information about the user group. */
      getGroup: bindOperation(getGroupOperation()),
      /** Given the identifier of an identity provider (IdP), for example examplecorp, returns information about the user pool configuration for that IdP. For more information about IdPs, see Third-party IdP sign-in. */
      getIdentityProviderByIdentifier: bindOperation(
        getIdentityProviderByIdentifierOperation(),
      ),
      /** Given a user pool ID, returns the logging configuration. User pools can export message-delivery error and threat-protection activity logs to external Amazon Web Services services. For more information, see Exporting user pool logs. */
      getLogDeliveryConfiguration: bindOperation(
        getLogDeliveryConfigurationOperation(),
      ),
      /** Returns the current provisioned limit for a specific API category. */
      getProvisionedLimit: bindOperation(getProvisionedLimitOperation()),
      /** Given a user pool ID, returns the signing certificate for SAML 2.0 federation. */
      getSigningCertificate: bindOperation(getSigningCertificateOperation()),
      /** Given a refresh token, issues new ID, access, and optionally refresh tokens for the user who owns the submitted token. This operation issues a new refresh token and invalidates the original refresh token after an optional grace period when refresh token rotation is enabled. If refresh token rotation is disabled, issues new ID and access tokens only. */
      getTokensFromRefreshToken: bindOperation(
        getTokensFromRefreshTokenOperation(),
      ),
      /** Given a user pool ID or app client, returns information about classic hosted UI branding that you applied, if any. Returns user-pool level branding information if no app client branding is applied, or if you don't specify an app client ID. Returns an empty object if you haven't applied hosted UI branding to either the client or the user pool. For more information, see Hosted UI (classic) branding. */
      getUICustomization: bindOperation(getUICustomizationOperation()),
      /** Gets user attributes and and MFA settings for the currently signed-in user. */
      getUser: bindOperation(getUserOperation()),
      /** Given an attribute name, sends a user attribute verification code for the specified attribute name to the currently signed-in user. */
      getUserAttributeVerificationCode: bindOperation(
        getUserAttributeVerificationCodeOperation(),
      ),
      /** Lists the authentication options for the currently signed-in user. Returns the following: */
      getUserAuthFactors: bindOperation(getUserAuthFactorsOperation()),
      /** Given a user pool ID, returns configuration for sign-in with WebAuthn authenticators and for multi-factor authentication (MFA). This operation describes the following: */
      getUserPoolMfaConfig: bindOperation(getUserPoolMfaConfigOperation()),
      /** Invalidates the identity, access, and refresh tokens that Amazon Cognito issued to a user. Call this operation when your user signs out of your app. This results in the following behavior. Success means AWS accepted the request. */
      globalSignOut: bindOperation(globalSignOutOperation()),
      /** Declares an authentication flow and initiates sign-in for a user in the Amazon Cognito user directory. Amazon Cognito might respond with an additional challenge or an AuthenticationResult that contains the outcome of a successful authentication. You can't sign in a user with a federated IdP with InitiateAuth. For more information, see Authentication. */
      initiateAuth: bindOperation(initiateAuthOperation()),
      /** Lists the devices that Amazon Cognito has registered to the currently signed-in user. For more information about device authentication, see Working with user devices in your user pool. */
      listDevices: bindOperation(listDevicesOperation()),
      /** Given a user pool ID, returns user pool groups and their details. This call returns one page. Use listGroupsPages to read subsequent pages. */
      listGroups: bindOperation(listGroupsOperationDefinition),
      /** Given a user pool ID, returns information about configured identity providers (IdPs). For more information about IdPs, see Third-party IdP sign-in. This call returns one page. Use listIdentityProvidersPages to read subsequent pages. */
      listIdentityProviders: bindOperation(
        listIdentityProvidersOperationDefinition,
      ),
      /** Given a user pool ID, returns all resource servers and their details. For more information about resource servers, see Access control with resource servers. This call returns one page. Use listResourceServersPages to read subsequent pages. */
      listResourceServers: bindOperation(
        listResourceServersOperationDefinition,
      ),
      /** Lists the tags that are assigned to an Amazon Cognito user pool. For more information, see Tagging resources. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Returns details about all terms documents for the requested user pool. */
      listTerms: bindOperation(listTermsOperation()),
      /** Given a user pool ID, returns user import jobs and their details. Import jobs are retained in user pool configuration so that you can stage, stop, start, review, and delete them. For more information about user import, see Importing users from a CSV file. */
      listUserImportJobs: bindOperation(listUserImportJobsOperation()),
      /** Lists all client secrets associated with a user pool app client. Returns metadata about the secrets. The response does not include pagination tokens as there are only 2 secrets at any given time and we return both with every ListUserPoolClientSecrets call. For security reasons, the response never reveals the actual secret value in ClientSecretValue. */
      listUserPoolClientSecrets: bindOperation(
        listUserPoolClientSecretsOperation(),
      ),
      /** Given a user pool ID, lists app clients. App clients are sets of rules for the access that you want a user pool to grant to one application. For more information, see App clients. This call returns one page. Use listUserPoolClientsPages to read subsequent pages. */
      listUserPoolClients: bindOperation(
        listUserPoolClientsOperationDefinition,
      ),
      /** Lists all replicas for a user pool, including both primary and secondary replicas. We recommend using pagination to ensure that the operation returns quickly and successfully. */
      listUserPoolReplicas: bindOperation(listUserPoolReplicasOperation()),
      /** Lists user pools and their details in the current Amazon Web Services account. This call returns one page. Use listUserPoolsPages to read subsequent pages. */
      listUserPools: bindOperation(listUserPoolsOperationDefinition),
      /** Given a user pool ID, returns a list of users and their basic details in a user pool. This call returns one page. Use listUsersPages to read subsequent pages. */
      listUsers: bindOperation(listUsersOperationDefinition),
      /** Given a user pool ID and a group name, returns a list of users in the group. For more information about user pool groups, see Adding groups to a user pool. This call returns one page. Use listUsersInGroupPages to read subsequent pages. */
      listUsersInGroup: bindOperation(listUsersInGroupOperationDefinition),
      /** Generates a list of the currently signed-in user's registered passkey, or WebAuthn, credentials. */
      listWebAuthnCredentials: bindOperation(
        listWebAuthnCredentialsOperation(),
      ),
      /** Resends the code that confirms a new account for a user who has signed up in your user pool. Amazon Cognito sends confirmation codes to the user attribute in the AutoVerifiedAttributes property of your user pool. When you prompt new users for the confirmation code, include a "Resend code" option that generates a call to this API operation. */
      resendConfirmationCode: bindOperation(resendConfirmationCodeOperation()),
      /** Some API operations in a user pool generate a challenge, like a prompt for an MFA code, for device authentication that bypasses MFA, or for a custom authentication challenge. A RespondToAuthChallenge API request provides the answer to that challenge, like a code or a secure remote password (SRP). The parameters of a response to an authentication challenge vary with the type of challenge. */
      respondToAuthChallenge: bindOperation(respondToAuthChallengeOperation()),
      /** Revokes all of the access tokens generated by, and at the same time as, the specified refresh token. After a token is revoked, you can't use the revoked token to access Amazon Cognito user APIs, or to authorize access to your resource server. Success means AWS accepted the request. */
      revokeToken: bindOperation(revokeTokenOperation()),
      /** Sets up or modifies the logging configuration of a user pool. User pools can export user notification logs and, when threat protection is active, user-activity logs. For more information, see Exporting user pool logs. */
      setLogDeliveryConfiguration: bindOperation(
        setLogDeliveryConfigurationOperation(),
      ),
      /** Configures threat protection for a user pool or app client. Sets configuration for the following. */
      setRiskConfiguration: bindOperation(setRiskConfigurationOperation()),
      /** Configures UI branding settings for domains with the hosted UI (classic) branding version. Your user pool must have a domain. Configure a domain with . */
      setUICustomization: bindOperation(setUICustomizationOperation()),
      /** Set the user's multi-factor authentication (MFA) method preference, including which MFA factors are activated and if any are preferred. Only one factor can be set as preferred. The preferred MFA factor will be used to authenticate a user if multiple factors are activated. If multiple options are activated and no preference is set, a challenge to choose an MFA option will be returned during sign-in. If an MFA type is activated for a user, the user will be prompted for MFA during all sign-in attempts unless device tracking is turned on and the device has been trusted. If you want MFA to be applied selectively based on the assessed risk level of sign-in attempts, deactivate MFA for users and turn on Adaptive Authentication for the user pool. Success means AWS accepted the request. */
      setUserMFAPreference: bindOperation(setUserMFAPreferenceOperation()),
      /** Sets user pool multi-factor authentication (MFA) and passkey configuration. For more information about user pool MFA, see Adding MFA. For more information about WebAuthn passkeys see Authentication flows. */
      setUserPoolMfaConfig: bindOperation(setUserPoolMfaConfigOperation()),
      /** This action is no longer supported. You can use it to configure only SMS MFA. You can't use it to configure time-based one-time password (TOTP) software token or email MFA. Success means AWS accepted the request. */
      setUserSettings: bindOperation(setUserSettingsOperation()),
      /** Registers a user with an app client and requests a user name, password, and user attributes in the user pool. */
      signUp: bindOperation(signUpOperation()),
      /** Instructs your user pool to start importing users from a CSV file that contains their usernames and attributes. For more information about importing users from a CSV file, see Importing users from a CSV file. */
      startUserImportJob: bindOperation(startUserImportJobOperation()),
      /** Requests credential creation options from your user pool for the currently signed-in user. Returns information about the user pool, the user profile, and authentication requirements. Users must provide this information in their request to enroll your application with their passkey provider. */
      startWebAuthnRegistration: bindOperation(
        startWebAuthnRegistrationOperation(),
      ),
      /** Instructs your user pool to stop a running job that's importing users from a CSV file that contains their usernames and attributes. For more information about importing users from a CSV file, see Importing users from a CSV file. */
      stopUserImportJob: bindOperation(stopUserImportJobOperation()),
      /** Assigns a set of tags to an Amazon Cognito user pool. A tag is a label that you can use to categorize and manage user pools in different ways, such as by purpose, owner, environment, or other criteria. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Given tag IDs that you previously assigned to a user pool, removes them. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Provides the feedback for an authentication event generated by threat protection features. The user's response indicates that you think that the event either was from a valid user or was an unwanted authentication attempt. This feedback improves the risk evaluation decision for the user pool as part of Amazon Cognito threat protection. To activate this setting, your user pool must be on the Plus tier. Success means AWS accepted the request. */
      updateAuthEventFeedback: bindOperation(
        updateAuthEventFeedbackOperation(),
      ),
      /** Updates the status of a the currently signed-in user's device so that it is marked as remembered or not remembered for the purpose of device authentication. Device authentication is a "remember me" mechanism that silently completes sign-in from trusted devices with a device key instead of a user-provided MFA code. This operation changes the status of a device without deleting it, so you can enable it again later. For more information about device authentication, see Working with devices. Success means AWS accepted the request. */
      updateDeviceStatus: bindOperation(updateDeviceStatusOperation()),
      /** Given the name of a user pool group, updates any of the properties for precedence, IAM role, or description. For more information about user pool groups, see Adding groups to a user pool. */
      updateGroup: bindOperation(updateGroupOperation()),
      /** Modifies the configuration and trust relationship between a third-party identity provider (IdP) and a user pool. Amazon Cognito accepts sign-in with third-party identity providers through managed login and OIDC relying-party libraries. For more information, see Third-party IdP sign-in. */
      updateIdentityProvider: bindOperation(updateIdentityProviderOperation()),
      /** Configures the branding settings for a user pool style. This operation is the programmatic option for the configuration of a style in the branding editor. */
      updateManagedLoginBranding: bindOperation(
        updateManagedLoginBrandingOperation(),
      ),
      /** Sets the provisioned limit for a specific API category. The value must be between the default limit and your account-level maximum limit in Service Quotas. */
      updateProvisionedLimit: bindOperation(updateProvisionedLimitOperation()),
      /** Updates the name and scopes of a resource server. All other fields are read-only. For more information about resource servers, see Access control with resource servers. */
      updateResourceServer: bindOperation(updateResourceServerOperation()),
      /** Modifies existing terms documents for the requested app client. When Terms and conditions and Privacy policy documents are configured, the app client displays links to them in the sign-up page of managed login for the app client. */
      updateTerms: bindOperation(updateTermsOperation()),
      /** Updates the currently signed-in user's attributes. To delete an attribute from the user, submit the attribute in your API request with a blank value. */
      updateUserAttributes: bindOperation(updateUserAttributesOperation()),
      /** Updates the configuration of a user pool. To avoid setting parameters to Amazon Cognito defaults, construct this API request to pass the existing configuration of your user pool, modified to include the changes that you want to make. Success means AWS accepted the request. */
      updateUserPool: bindOperation(updateUserPoolOperation()),
      /** Given a user pool app client ID, updates the configuration. To avoid setting parameters to Amazon Cognito defaults, construct this API request to pass the existing configuration of your app client, modified to include the changes that you want to make. */
      updateUserPoolClient: bindOperation(updateUserPoolClientOperation()),
      /** A user pool domain hosts managed login, an authorization server and web server for authentication in your application. This operation updates the branding version for user pool domains between 1 for hosted UI (classic) and 2 for managed login. It also updates the SSL certificate for user pool custom domains. */
      updateUserPoolDomain: bindOperation(updateUserPoolDomainOperation()),
      /** Updates replica-specific settings for a user pool replica. You can modify the status to activate or deactivate the replica. This request can be made in both primary and secondary regions of the user pool. */
      updateUserPoolReplica: bindOperation(updateUserPoolReplicaOperation()),
      /** Registers the current user's time-based one-time password (TOTP) authenticator with a code generated in their authenticator app from a private key that's supplied by your user pool. Marks the user's software token MFA status as "verified" if successful. The request takes an access token or a session string, but not both. */
      verifySoftwareToken: bindOperation(verifySoftwareTokenOperation()),
      /** Submits a verification code for a signed-in user who has added or changed a value of an auto-verified attribute. When successful, the user's attribute becomes verified and the attribute email_verified or phone_number_verified becomes true. Success means AWS accepted the request. */
      verifyUserAttribute: bindOperation(verifyUserAttributeOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      adminListGroupsForUserPages: bindOperationPages(
        adminListGroupsForUserOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      adminListUserAuthEventsPages: bindOperationPages(
        adminListUserAuthEventsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listGroupsPages: bindOperationPages(listGroupsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listIdentityProvidersPages: bindOperationPages(
        listIdentityProvidersOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listResourceServersPages: bindOperationPages(
        listResourceServersOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listUserPoolClientsPages: bindOperationPages(
        listUserPoolClientsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listUserPoolsPages: bindOperationPages(listUserPoolsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listUsersPages: bindOperationPages(listUsersOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listUsersInGroupPages: bindOperationPages(
        listUsersInGroupOperationDefinition,
      ),
    };
  },
);
