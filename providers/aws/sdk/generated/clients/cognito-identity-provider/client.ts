import { AwsClient } from "@nomoss/aws";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws/http-operation";
import type { AwsServiceDefinition } from "@nomoss/aws/model";
import * as Fx from "effect";
import { HttpApiSchema } from "effect/http-api";
import {
  AccessDeniedException,
  AddCustomAttributesRequest,
  AddUserPoolClientSecretRequest,
  AddUserPoolClientSecretResponse,
  AdminAddUserToGroupRequest,
  AdminConfirmSignUpRequest,
  AdminCreateUserRequest,
  AdminCreateUserResponse,
  AdminDeleteSoftwareTokenRequest,
  AdminDeleteUserAttributesRequest,
  AdminDeleteUserRequest,
  AdminDisableProviderForUserRequest,
  AdminDisableUserRequest,
  AdminEnableUserRequest,
  AdminForgetDeviceRequest,
  AdminGetDeviceRequest,
  AdminGetDeviceResponse,
  AdminGetUserAuthFactorsRequest,
  AdminGetUserAuthFactorsResponse,
  AdminGetUserRequest,
  AdminGetUserResponse,
  AdminInitiateAuthRequest,
  AdminInitiateAuthResponse,
  AdminLinkProviderForUserRequest,
  AdminListDevicesRequest,
  AdminListDevicesResponse,
  AdminListGroupsForUserRequest,
  AdminListGroupsForUserResponse,
  AdminListUserAuthEventsRequest,
  AdminListUserAuthEventsResponse,
  AdminRemoveUserFromGroupRequest,
  AdminResetUserPasswordRequest,
  AdminRespondToAuthChallengeRequest,
  AdminRespondToAuthChallengeResponse,
  AdminSetUserMFAPreferenceRequest,
  AdminSetUserPasswordRequest,
  AdminSetUserSettingsRequest,
  AdminUpdateAuthEventFeedbackRequest,
  AdminUpdateDeviceStatusRequest,
  AdminUpdateUserAttributesRequest,
  AdminUserGlobalSignOutRequest,
  AliasExistsException,
  AssociateSoftwareTokenRequest,
  AssociateSoftwareTokenResponse,
  ChangePasswordRequest,
  CodeDeliveryFailureException,
  CodeMismatchException,
  CompleteWebAuthnRegistrationRequest,
  ConcurrentModificationException,
  ConfirmDeviceRequest,
  ConfirmDeviceResponse,
  ConfirmForgotPasswordRequest,
  ConfirmSignUpRequest,
  ConfirmSignUpResponse,
  CreateGroupRequest,
  CreateGroupResponse,
  CreateIdentityProviderRequest,
  CreateIdentityProviderResponse,
  CreateManagedLoginBrandingRequest,
  CreateManagedLoginBrandingResponse,
  CreateResourceServerRequest,
  CreateResourceServerResponse,
  CreateTermsRequest,
  CreateTermsResponse,
  CreateUserImportJobRequest,
  CreateUserImportJobResponse,
  CreateUserPoolClientRequest,
  CreateUserPoolClientResponse,
  CreateUserPoolDomainRequest,
  CreateUserPoolDomainResponse,
  CreateUserPoolReplicaRequest,
  CreateUserPoolReplicaResponse,
  CreateUserPoolRequest,
  CreateUserPoolResponse,
  DeleteGroupRequest,
  DeleteIdentityProviderRequest,
  DeleteManagedLoginBrandingRequest,
  DeleteResourceServerRequest,
  DeleteTermsRequest,
  DeleteUserAttributesRequest,
  DeleteUserPoolClientRequest,
  DeleteUserPoolClientSecretRequest,
  DeleteUserPoolDomainRequest,
  DeleteUserPoolReplicaRequest,
  DeleteUserPoolReplicaResponse,
  DeleteUserPoolRequest,
  DeleteUserRequest,
  DeleteWebAuthnCredentialRequest,
  DescribeIdentityProviderRequest,
  DescribeIdentityProviderResponse,
  DescribeManagedLoginBrandingByClientRequest,
  DescribeManagedLoginBrandingByClientResponse,
  DescribeManagedLoginBrandingRequest,
  DescribeManagedLoginBrandingResponse,
  DescribeResourceServerRequest,
  DescribeResourceServerResponse,
  DescribeRiskConfigurationRequest,
  DescribeRiskConfigurationResponse,
  DescribeTermsByClientRequest,
  DescribeTermsByClientResponse,
  DescribeTermsRequest,
  DescribeTermsResponse,
  DescribeUserImportJobRequest,
  DescribeUserImportJobResponse,
  DescribeUserPoolClientRequest,
  DescribeUserPoolClientResponse,
  DescribeUserPoolDomainRequest,
  DescribeUserPoolDomainResponse,
  DescribeUserPoolRequest,
  DescribeUserPoolResponse,
  DeviceKeyExistsException,
  DuplicateProviderException,
  EnableSoftwareTokenMFAException,
  ExpiredCodeException,
  FeatureUnavailableInTierException,
  ForbiddenException,
  ForgetDeviceRequest,
  ForgotPasswordRequest,
  ForgotPasswordResponse,
  GetClientTokenRequest,
  GetClientTokenResponse,
  GetCSVHeaderRequest,
  GetCSVHeaderResponse,
  GetDeviceRequest,
  GetDeviceResponse,
  GetGroupRequest,
  GetGroupResponse,
  GetIdentityProviderByIdentifierRequest,
  GetIdentityProviderByIdentifierResponse,
  GetLogDeliveryConfigurationRequest,
  GetLogDeliveryConfigurationResponse,
  GetProvisionedLimitRequest,
  GetProvisionedLimitResponse,
  GetSigningCertificateRequest,
  GetSigningCertificateResponse,
  GetTokensFromRefreshTokenRequest,
  GetTokensFromRefreshTokenResponse,
  GetUICustomizationRequest,
  GetUICustomizationResponse,
  GetUserAttributeVerificationCodeRequest,
  GetUserAttributeVerificationCodeResponse,
  GetUserAuthFactorsRequest,
  GetUserAuthFactorsResponse,
  GetUserPoolMfaConfigRequest,
  GetUserPoolMfaConfigResponse,
  GetUserRequest,
  GetUserResponse,
  GlobalSignOutRequest,
  GroupExistsException,
  InitiateAuthRequest,
  InitiateAuthResponse,
  InternalErrorException,
  InternalServerException,
  InvalidEmailRoleAccessPolicyException,
  InvalidLambdaResponseException,
  InvalidOAuthFlowException,
  InvalidParameterException,
  InvalidPasswordException,
  InvalidSmsRoleAccessPolicyException,
  InvalidSmsRoleTrustRelationshipException,
  InvalidUserPoolConfigurationException,
  LimitExceededException,
  ListDevicesRequest,
  ListDevicesResponse,
  ListGroupsRequest,
  ListGroupsResponse,
  ListIdentityProvidersRequest,
  ListIdentityProvidersResponse,
  ListResourceServersRequest,
  ListResourceServersResponse,
  ListTagsForResourceRequest,
  ListTagsForResourceResponse,
  ListTermsRequest,
  ListTermsResponse,
  ListUserImportJobsRequest,
  ListUserImportJobsResponse,
  ListUserPoolClientSecretsRequest,
  ListUserPoolClientSecretsResponse,
  ListUserPoolClientsRequest,
  ListUserPoolClientsResponse,
  ListUserPoolReplicasRequest,
  ListUserPoolReplicasResponse,
  ListUserPoolsRequest,
  ListUserPoolsResponse,
  ListUsersInGroupRequest,
  ListUsersInGroupResponse,
  ListUsersRequest,
  ListUsersResponse,
  ListWebAuthnCredentialsRequest,
  ListWebAuthnCredentialsResponse,
  ManagedLoginBrandingExistsException,
  MFAMethodNotFoundException,
  NotAuthorizedException,
  OperationNotEnabledException,
  PasswordHistoryPolicyViolationException,
  PasswordResetRequiredException,
  PreconditionNotMetException,
  RefreshTokenReuseException,
  ResendConfirmationCodeRequest,
  ResendConfirmationCodeResponse,
  ResourceNotFoundException,
  RespondToAuthChallengeRequest,
  RespondToAuthChallengeResponse,
  RevokeTokenRequest,
  ScopeDoesNotExistException,
  ServiceQuotaExceededException,
  SetLogDeliveryConfigurationRequest,
  SetLogDeliveryConfigurationResponse,
  SetRiskConfigurationRequest,
  SetRiskConfigurationResponse,
  SetUICustomizationRequest,
  SetUICustomizationResponse,
  SetUserMFAPreferenceRequest,
  SetUserPoolMfaConfigRequest,
  SetUserPoolMfaConfigResponse,
  SetUserSettingsRequest,
  SignUpRequest,
  SignUpResponse,
  SoftwareTokenMFANotFoundException,
  StartUserImportJobRequest,
  StartUserImportJobResponse,
  StartWebAuthnRegistrationRequest,
  StartWebAuthnRegistrationResponse,
  StopUserImportJobRequest,
  StopUserImportJobResponse,
  TagResourceRequest,
  TermsExistsException,
  TierChangeNotAllowedException,
  TooManyFailedAttemptsException,
  TooManyRequestsException,
  UnauthorizedException,
  UnexpectedLambdaException,
  UnsupportedIdentityProviderException,
  UnsupportedOperationException,
  UnsupportedTokenTypeException,
  UnsupportedUserStateException,
  UntagResourceRequest,
  UpdateAuthEventFeedbackRequest,
  UpdateDeviceStatusRequest,
  UpdateGroupRequest,
  UpdateGroupResponse,
  UpdateIdentityProviderRequest,
  UpdateIdentityProviderResponse,
  UpdateManagedLoginBrandingRequest,
  UpdateManagedLoginBrandingResponse,
  UpdateProvisionedLimitRequest,
  UpdateProvisionedLimitResponse,
  UpdateResourceServerRequest,
  UpdateResourceServerResponse,
  UpdateTermsRequest,
  UpdateTermsResponse,
  UpdateUserAttributesRequest,
  UpdateUserAttributesResponse,
  UpdateUserPoolClientRequest,
  UpdateUserPoolClientResponse,
  UpdateUserPoolDomainRequest,
  UpdateUserPoolDomainResponse,
  UpdateUserPoolReplicaRequest,
  UpdateUserPoolReplicaResponse,
  UpdateUserPoolRequest,
  UserImportInProgressException,
  UserLambdaValidationException,
  UserNotConfirmedException,
  UserNotFoundException,
  UsernameExistsException,
  UserPoolAddOnNotEnabledException,
  UserPoolTaggingException,
  VerifySoftwareTokenRequest,
  VerifySoftwareTokenResponse,
  VerifyUserAttributeRequest,
  WebAuthnChallengeNotFoundException,
  WebAuthnClientMismatchException,
  WebAuthnConfigurationMissingException,
  WebAuthnCredentialNotSupportedException,
  WebAuthnNotEnabledException,
  WebAuthnOriginNotAllowedException,
  WebAuthnRelyingPartyMismatchException,
} from "./schemas.js";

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
        locations: [
          "af-south-1",
          "ap-east-1",
          "ap-east-2",
          "ap-northeast-1",
          "ap-northeast-2",
          "ap-northeast-3",
          "ap-south-1",
          "ap-south-2",
          "ap-southeast-1",
          "ap-southeast-2",
          "ap-southeast-3",
          "ap-southeast-4",
          "ap-southeast-5",
          "ap-southeast-6",
          "ap-southeast-7",
          "ca-central-1",
          "ca-west-1",
          "eu-central-1",
          "eu-central-2",
          "eu-north-1",
          "eu-south-1",
          "eu-south-2",
          "eu-west-1",
          "eu-west-2",
          "eu-west-3",
          "il-central-1",
          "me-central-1",
          "me-south-1",
          "mx-central-1",
          "sa-east-1",
          "aws-global",
          "aws-us-gov",
        ],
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

const cognitoIdentityProviderErrors = {
  InvalidParameterException: {
    name: "InvalidParameterException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidParameterException,
  },
  OperationNotEnabledException: {
    name: "OperationNotEnabledException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: OperationNotEnabledException,
  },
  UserImportInProgressException: {
    name: "UserImportInProgressException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: UserImportInProgressException,
  },
  NotAuthorizedException: {
    name: "NotAuthorizedException",
    fault: "client",
    httpStatus: 403,
    retryable: null,
    schema: NotAuthorizedException,
  },
  ResourceNotFoundException: {
    name: "ResourceNotFoundException",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: ResourceNotFoundException,
  },
  TooManyRequestsException: {
    name: "TooManyRequestsException",
    fault: "client",
    httpStatus: 429,
    retryable: null,
    schema: TooManyRequestsException,
  },
  InternalErrorException: {
    name: "InternalErrorException",
    fault: "server",
    httpStatus: 500,
    retryable: null,
    schema: InternalErrorException,
  },
  LimitExceededException: {
    name: "LimitExceededException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: LimitExceededException,
  },
  AccessDeniedException: {
    name: "AccessDeniedException",
    fault: "client",
    httpStatus: 403,
    retryable: null,
    schema: AccessDeniedException,
  },
  InternalServerException: {
    name: "InternalServerException",
    fault: "server",
    httpStatus: 500,
    retryable: null,
    schema: InternalServerException,
  },
  UserNotFoundException: {
    name: "UserNotFoundException",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: UserNotFoundException,
  },
  InvalidLambdaResponseException: {
    name: "InvalidLambdaResponseException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidLambdaResponseException,
  },
  TooManyFailedAttemptsException: {
    name: "TooManyFailedAttemptsException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: TooManyFailedAttemptsException,
  },
  UnexpectedLambdaException: {
    name: "UnexpectedLambdaException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: UnexpectedLambdaException,
  },
  UserLambdaValidationException: {
    name: "UserLambdaValidationException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: UserLambdaValidationException,
  },
  CodeDeliveryFailureException: {
    name: "CodeDeliveryFailureException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: CodeDeliveryFailureException,
  },
  InvalidPasswordException: {
    name: "InvalidPasswordException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidPasswordException,
  },
  InvalidSmsRoleAccessPolicyException: {
    name: "InvalidSmsRoleAccessPolicyException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidSmsRoleAccessPolicyException,
  },
  InvalidSmsRoleTrustRelationshipException: {
    name: "InvalidSmsRoleTrustRelationshipException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidSmsRoleTrustRelationshipException,
  },
  PreconditionNotMetException: {
    name: "PreconditionNotMetException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: PreconditionNotMetException,
  },
  UnsupportedUserStateException: {
    name: "UnsupportedUserStateException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: UnsupportedUserStateException,
  },
  UsernameExistsException: {
    name: "UsernameExistsException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: UsernameExistsException,
  },
  UserNotConfirmedException: {
    name: "UserNotConfirmedException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: UserNotConfirmedException,
  },
  AliasExistsException: {
    name: "AliasExistsException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: AliasExistsException,
  },
  InvalidUserPoolConfigurationException: {
    name: "InvalidUserPoolConfigurationException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidUserPoolConfigurationException,
  },
  InvalidEmailRoleAccessPolicyException: {
    name: "InvalidEmailRoleAccessPolicyException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidEmailRoleAccessPolicyException,
  },
  MFAMethodNotFoundException: {
    name: "MFAMethodNotFoundException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: MFAMethodNotFoundException,
  },
  PasswordResetRequiredException: {
    name: "PasswordResetRequiredException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: PasswordResetRequiredException,
  },
  UnsupportedOperationException: {
    name: "UnsupportedOperationException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: UnsupportedOperationException,
  },
  FeatureUnavailableInTierException: {
    name: "FeatureUnavailableInTierException",
    fault: "client",
    httpStatus: 403,
    retryable: null,
    schema: FeatureUnavailableInTierException,
  },
  UserPoolAddOnNotEnabledException: {
    name: "UserPoolAddOnNotEnabledException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: UserPoolAddOnNotEnabledException,
  },
  CodeMismatchException: {
    name: "CodeMismatchException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: CodeMismatchException,
  },
  ExpiredCodeException: {
    name: "ExpiredCodeException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ExpiredCodeException,
  },
  PasswordHistoryPolicyViolationException: {
    name: "PasswordHistoryPolicyViolationException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: PasswordHistoryPolicyViolationException,
  },
  SoftwareTokenMFANotFoundException: {
    name: "SoftwareTokenMFANotFoundException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: SoftwareTokenMFANotFoundException,
  },
  ConcurrentModificationException: {
    name: "ConcurrentModificationException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ConcurrentModificationException,
  },
  ForbiddenException: {
    name: "ForbiddenException",
    fault: "client",
    httpStatus: 403,
    retryable: null,
    schema: ForbiddenException,
  },
  WebAuthnChallengeNotFoundException: {
    name: "WebAuthnChallengeNotFoundException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: WebAuthnChallengeNotFoundException,
  },
  WebAuthnClientMismatchException: {
    name: "WebAuthnClientMismatchException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: WebAuthnClientMismatchException,
  },
  WebAuthnCredentialNotSupportedException: {
    name: "WebAuthnCredentialNotSupportedException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: WebAuthnCredentialNotSupportedException,
  },
  WebAuthnNotEnabledException: {
    name: "WebAuthnNotEnabledException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: WebAuthnNotEnabledException,
  },
  WebAuthnOriginNotAllowedException: {
    name: "WebAuthnOriginNotAllowedException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: WebAuthnOriginNotAllowedException,
  },
  WebAuthnRelyingPartyMismatchException: {
    name: "WebAuthnRelyingPartyMismatchException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: WebAuthnRelyingPartyMismatchException,
  },
  DeviceKeyExistsException: {
    name: "DeviceKeyExistsException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: DeviceKeyExistsException,
  },
  GroupExistsException: {
    name: "GroupExistsException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: GroupExistsException,
  },
  DuplicateProviderException: {
    name: "DuplicateProviderException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: DuplicateProviderException,
  },
  ManagedLoginBrandingExistsException: {
    name: "ManagedLoginBrandingExistsException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ManagedLoginBrandingExistsException,
  },
  TermsExistsException: {
    name: "TermsExistsException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: TermsExistsException,
  },
  UserPoolTaggingException: {
    name: "UserPoolTaggingException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: UserPoolTaggingException,
  },
  TierChangeNotAllowedException: {
    name: "TierChangeNotAllowedException",
    fault: "client",
    httpStatus: 403,
    retryable: null,
    schema: TierChangeNotAllowedException,
  },
  InvalidOAuthFlowException: {
    name: "InvalidOAuthFlowException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidOAuthFlowException,
  },
  ScopeDoesNotExistException: {
    name: "ScopeDoesNotExistException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ScopeDoesNotExistException,
  },
  UnsupportedIdentityProviderException: {
    name: "UnsupportedIdentityProviderException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: UnsupportedIdentityProviderException,
  },
  RefreshTokenReuseException: {
    name: "RefreshTokenReuseException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: RefreshTokenReuseException,
  },
  UnsupportedTokenTypeException: {
    name: "UnsupportedTokenTypeException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: UnsupportedTokenTypeException,
  },
  UnauthorizedException: {
    name: "UnauthorizedException",
    fault: "client",
    httpStatus: 401,
    retryable: null,
    schema: UnauthorizedException,
  },
  WebAuthnConfigurationMissingException: {
    name: "WebAuthnConfigurationMissingException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: WebAuthnConfigurationMissingException,
  },
  ServiceQuotaExceededException: {
    name: "ServiceQuotaExceededException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ServiceQuotaExceededException,
  },
  EnableSoftwareTokenMFAException: {
    name: "EnableSoftwareTokenMFAException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: EnableSoftwareTokenMFAException,
  },
};

const addCustomAttributesOperation = {
  name: "AddCustomAttributes",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.AddCustomAttributes",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: AddCustomAttributesRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: AddCustomAttributesRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.UserImportInProgressException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const addUserPoolClientSecretOperation = {
  name: "AddUserPoolClientSecret",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.AddUserPoolClientSecret",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: AddUserPoolClientSecretRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: AddUserPoolClientSecretRequest,
  output: AddUserPoolClientSecretResponse,
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.LimitExceededException,
    cognitoIdentityProviderErrors.AccessDeniedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalServerException,
  ],
} as const;

const adminAddUserToGroupOperation = {
  name: "AdminAddUserToGroup",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.AdminAddUserToGroup",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: AdminAddUserToGroupRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: AdminAddUserToGroupRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.UserNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const adminConfirmSignUpOperation = {
  name: "AdminConfirmSignUp",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.AdminConfirmSignUp",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: AdminConfirmSignUpRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: AdminConfirmSignUpRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cognitoIdentityProviderErrors.InvalidLambdaResponseException,
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.LimitExceededException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.TooManyFailedAttemptsException,
    cognitoIdentityProviderErrors.UnexpectedLambdaException,
    cognitoIdentityProviderErrors.UserLambdaValidationException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.UserNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const adminCreateUserOperation = {
  name: "AdminCreateUser",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.AdminCreateUser",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: AdminCreateUserRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: AdminCreateUserRequest,
  output: AdminCreateUserResponse,
  errors: [
    cognitoIdentityProviderErrors.CodeDeliveryFailureException,
    cognitoIdentityProviderErrors.InvalidLambdaResponseException,
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.InvalidPasswordException,
    cognitoIdentityProviderErrors.InvalidSmsRoleAccessPolicyException,
    cognitoIdentityProviderErrors.InvalidSmsRoleTrustRelationshipException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.PreconditionNotMetException,
    cognitoIdentityProviderErrors.UnexpectedLambdaException,
    cognitoIdentityProviderErrors.UnsupportedUserStateException,
    cognitoIdentityProviderErrors.UserLambdaValidationException,
    cognitoIdentityProviderErrors.UsernameExistsException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.UserNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const adminDeleteSoftwareTokenOperation = {
  name: "AdminDeleteSoftwareToken",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AWSCognitoIdentityProviderService.AdminDeleteSoftwareToken",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: AdminDeleteSoftwareTokenRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: AdminDeleteSoftwareTokenRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.UserNotConfirmedException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.UserNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const adminDeleteUserOperation = {
  name: "AdminDeleteUser",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.AdminDeleteUser",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: AdminDeleteUserRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: AdminDeleteUserRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.UserNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const adminDeleteUserAttributesOperation = {
  name: "AdminDeleteUserAttributes",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AWSCognitoIdentityProviderService.AdminDeleteUserAttributes",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: AdminDeleteUserAttributesRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: AdminDeleteUserAttributesRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.UserNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const adminDisableProviderForUserOperation = {
  name: "AdminDisableProviderForUser",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AWSCognitoIdentityProviderService.AdminDisableProviderForUser",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: AdminDisableProviderForUserRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: AdminDisableProviderForUserRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cognitoIdentityProviderErrors.AliasExistsException,
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.UserNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const adminDisableUserOperation = {
  name: "AdminDisableUser",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.AdminDisableUser",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: AdminDisableUserRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: AdminDisableUserRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.UserNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const adminEnableUserOperation = {
  name: "AdminEnableUser",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.AdminEnableUser",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: AdminEnableUserRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: AdminEnableUserRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.UserNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const adminForgetDeviceOperation = {
  name: "AdminForgetDevice",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.AdminForgetDevice",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: AdminForgetDeviceRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: AdminForgetDeviceRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.InvalidUserPoolConfigurationException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.UserNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const adminGetDeviceOperation = {
  name: "AdminGetDevice",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.AdminGetDevice",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: AdminGetDeviceRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: AdminGetDeviceRequest,
  output: AdminGetDeviceResponse,
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.InvalidUserPoolConfigurationException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const adminGetUserOperation = {
  name: "AdminGetUser",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.AdminGetUser",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: AdminGetUserRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: AdminGetUserRequest,
  output: AdminGetUserResponse,
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.UserNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const adminGetUserAuthFactorsOperation = {
  name: "AdminGetUserAuthFactors",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.AdminGetUserAuthFactors",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: AdminGetUserAuthFactorsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: AdminGetUserAuthFactorsRequest,
  output: AdminGetUserAuthFactorsResponse,
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.UserNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const adminInitiateAuthOperation = {
  name: "AdminInitiateAuth",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.AdminInitiateAuth",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: AdminInitiateAuthRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: AdminInitiateAuthRequest,
  output: AdminInitiateAuthResponse,
  errors: [
    cognitoIdentityProviderErrors.InvalidEmailRoleAccessPolicyException,
    cognitoIdentityProviderErrors.InvalidLambdaResponseException,
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.InvalidSmsRoleAccessPolicyException,
    cognitoIdentityProviderErrors.InvalidSmsRoleTrustRelationshipException,
    cognitoIdentityProviderErrors.InvalidUserPoolConfigurationException,
    cognitoIdentityProviderErrors.MFAMethodNotFoundException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.PasswordResetRequiredException,
    cognitoIdentityProviderErrors.UnexpectedLambdaException,
    cognitoIdentityProviderErrors.UnsupportedOperationException,
    cognitoIdentityProviderErrors.UserLambdaValidationException,
    cognitoIdentityProviderErrors.UserNotConfirmedException,
    cognitoIdentityProviderErrors.FeatureUnavailableInTierException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.UserNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const adminLinkProviderForUserOperation = {
  name: "AdminLinkProviderForUser",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AWSCognitoIdentityProviderService.AdminLinkProviderForUser",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: AdminLinkProviderForUserRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: AdminLinkProviderForUserRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cognitoIdentityProviderErrors.AliasExistsException,
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.LimitExceededException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.UserNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const adminListDevicesOperation = {
  name: "AdminListDevices",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.AdminListDevices",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: AdminListDevicesRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: AdminListDevicesRequest,
  output: AdminListDevicesResponse,
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.InvalidUserPoolConfigurationException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const adminListGroupsForUserOperation = {
  name: "AdminListGroupsForUser",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.AdminListGroupsForUser",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "Groups",
    pageSize: "Limit",
  },
  requestFields: {
    payload: AdminListGroupsForUserRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: AdminListGroupsForUserRequest,
  output: AdminListGroupsForUserResponse,
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.UserNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const adminListUserAuthEventsOperation = {
  name: "AdminListUserAuthEvents",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.AdminListUserAuthEvents",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "AuthEvents",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: AdminListUserAuthEventsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: AdminListUserAuthEventsRequest,
  output: AdminListUserAuthEventsResponse,
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.UserPoolAddOnNotEnabledException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.UserNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const adminRemoveUserFromGroupOperation = {
  name: "AdminRemoveUserFromGroup",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AWSCognitoIdentityProviderService.AdminRemoveUserFromGroup",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: AdminRemoveUserFromGroupRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: AdminRemoveUserFromGroupRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.UserNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const adminResetUserPasswordOperation = {
  name: "AdminResetUserPassword",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.AdminResetUserPassword",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: AdminResetUserPasswordRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: AdminResetUserPasswordRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cognitoIdentityProviderErrors.InvalidEmailRoleAccessPolicyException,
    cognitoIdentityProviderErrors.InvalidLambdaResponseException,
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.InvalidSmsRoleAccessPolicyException,
    cognitoIdentityProviderErrors.InvalidSmsRoleTrustRelationshipException,
    cognitoIdentityProviderErrors.LimitExceededException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.UnexpectedLambdaException,
    cognitoIdentityProviderErrors.UserLambdaValidationException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.UserNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const adminRespondToAuthChallengeOperation = {
  name: "AdminRespondToAuthChallenge",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AWSCognitoIdentityProviderService.AdminRespondToAuthChallenge",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: AdminRespondToAuthChallengeRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: AdminRespondToAuthChallengeRequest,
  output: AdminRespondToAuthChallengeResponse,
  errors: [
    cognitoIdentityProviderErrors.AliasExistsException,
    cognitoIdentityProviderErrors.CodeMismatchException,
    cognitoIdentityProviderErrors.ExpiredCodeException,
    cognitoIdentityProviderErrors.InvalidEmailRoleAccessPolicyException,
    cognitoIdentityProviderErrors.InvalidLambdaResponseException,
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.InvalidPasswordException,
    cognitoIdentityProviderErrors.InvalidSmsRoleAccessPolicyException,
    cognitoIdentityProviderErrors.InvalidSmsRoleTrustRelationshipException,
    cognitoIdentityProviderErrors.InvalidUserPoolConfigurationException,
    cognitoIdentityProviderErrors.MFAMethodNotFoundException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.PasswordHistoryPolicyViolationException,
    cognitoIdentityProviderErrors.PasswordResetRequiredException,
    cognitoIdentityProviderErrors.SoftwareTokenMFANotFoundException,
    cognitoIdentityProviderErrors.UnexpectedLambdaException,
    cognitoIdentityProviderErrors.UserLambdaValidationException,
    cognitoIdentityProviderErrors.UserNotConfirmedException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.UserNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const adminSetUserMFAPreferenceOperation = {
  name: "AdminSetUserMFAPreference",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AWSCognitoIdentityProviderService.AdminSetUserMFAPreference",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: AdminSetUserMFAPreferenceRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: AdminSetUserMFAPreferenceRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.PasswordResetRequiredException,
    cognitoIdentityProviderErrors.UserNotConfirmedException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.UserNotFoundException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const adminSetUserPasswordOperation = {
  name: "AdminSetUserPassword",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.AdminSetUserPassword",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: AdminSetUserPasswordRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: AdminSetUserPasswordRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.InvalidPasswordException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.PasswordHistoryPolicyViolationException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.UserNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const adminSetUserSettingsOperation = {
  name: "AdminSetUserSettings",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.AdminSetUserSettings",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: AdminSetUserSettingsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: AdminSetUserSettingsRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.UserNotFoundException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const adminUpdateAuthEventFeedbackOperation = {
  name: "AdminUpdateAuthEventFeedback",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AWSCognitoIdentityProviderService.AdminUpdateAuthEventFeedback",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: AdminUpdateAuthEventFeedbackRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: AdminUpdateAuthEventFeedbackRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.UserPoolAddOnNotEnabledException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.UserNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const adminUpdateDeviceStatusOperation = {
  name: "AdminUpdateDeviceStatus",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.AdminUpdateDeviceStatus",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: AdminUpdateDeviceStatusRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: AdminUpdateDeviceStatusRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.InvalidUserPoolConfigurationException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.UserNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const adminUpdateUserAttributesOperation = {
  name: "AdminUpdateUserAttributes",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AWSCognitoIdentityProviderService.AdminUpdateUserAttributes",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: AdminUpdateUserAttributesRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: AdminUpdateUserAttributesRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cognitoIdentityProviderErrors.AliasExistsException,
    cognitoIdentityProviderErrors.InvalidEmailRoleAccessPolicyException,
    cognitoIdentityProviderErrors.InvalidLambdaResponseException,
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.InvalidSmsRoleAccessPolicyException,
    cognitoIdentityProviderErrors.InvalidSmsRoleTrustRelationshipException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.UnexpectedLambdaException,
    cognitoIdentityProviderErrors.UserLambdaValidationException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.UserNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const adminUserGlobalSignOutOperation = {
  name: "AdminUserGlobalSignOut",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.AdminUserGlobalSignOut",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: AdminUserGlobalSignOutRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: AdminUserGlobalSignOutRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.UserNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const associateSoftwareTokenOperation = {
  name: "AssociateSoftwareToken",
  unsigned: true,
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.AssociateSoftwareToken",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: AssociateSoftwareTokenRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: AssociateSoftwareTokenRequest,
  output: AssociateSoftwareTokenResponse,
  errors: [
    cognitoIdentityProviderErrors.ConcurrentModificationException,
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.SoftwareTokenMFANotFoundException,
    cognitoIdentityProviderErrors.ForbiddenException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const changePasswordOperation = {
  name: "ChangePassword",
  unsigned: true,
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.ChangePassword",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: ChangePasswordRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ChangePasswordRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.InvalidPasswordException,
    cognitoIdentityProviderErrors.LimitExceededException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.PasswordHistoryPolicyViolationException,
    cognitoIdentityProviderErrors.PasswordResetRequiredException,
    cognitoIdentityProviderErrors.UserNotConfirmedException,
    cognitoIdentityProviderErrors.ForbiddenException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.UserNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const completeWebAuthnRegistrationOperation = {
  name: "CompleteWebAuthnRegistration",
  unsigned: true,
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AWSCognitoIdentityProviderService.CompleteWebAuthnRegistration",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CompleteWebAuthnRegistrationRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CompleteWebAuthnRegistrationRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.LimitExceededException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.PasswordResetRequiredException,
    cognitoIdentityProviderErrors.WebAuthnChallengeNotFoundException,
    cognitoIdentityProviderErrors.WebAuthnClientMismatchException,
    cognitoIdentityProviderErrors.WebAuthnCredentialNotSupportedException,
    cognitoIdentityProviderErrors.WebAuthnNotEnabledException,
    cognitoIdentityProviderErrors.WebAuthnOriginNotAllowedException,
    cognitoIdentityProviderErrors.WebAuthnRelyingPartyMismatchException,
    cognitoIdentityProviderErrors.ForbiddenException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const confirmDeviceOperation = {
  name: "ConfirmDevice",
  unsigned: true,
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.ConfirmDevice",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: ConfirmDeviceRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ConfirmDeviceRequest,
  output: ConfirmDeviceResponse,
  errors: [
    cognitoIdentityProviderErrors.DeviceKeyExistsException,
    cognitoIdentityProviderErrors.InvalidLambdaResponseException,
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.InvalidPasswordException,
    cognitoIdentityProviderErrors.InvalidUserPoolConfigurationException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.PasswordResetRequiredException,
    cognitoIdentityProviderErrors.UsernameExistsException,
    cognitoIdentityProviderErrors.UserNotConfirmedException,
    cognitoIdentityProviderErrors.ForbiddenException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.UserNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const confirmForgotPasswordOperation = {
  name: "ConfirmForgotPassword",
  unsigned: true,
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.ConfirmForgotPassword",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: ConfirmForgotPasswordRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ConfirmForgotPasswordRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cognitoIdentityProviderErrors.CodeMismatchException,
    cognitoIdentityProviderErrors.ExpiredCodeException,
    cognitoIdentityProviderErrors.InvalidLambdaResponseException,
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.InvalidPasswordException,
    cognitoIdentityProviderErrors.LimitExceededException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.PasswordHistoryPolicyViolationException,
    cognitoIdentityProviderErrors.TooManyFailedAttemptsException,
    cognitoIdentityProviderErrors.UnexpectedLambdaException,
    cognitoIdentityProviderErrors.UserLambdaValidationException,
    cognitoIdentityProviderErrors.UserNotConfirmedException,
    cognitoIdentityProviderErrors.ForbiddenException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.UserNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const confirmSignUpOperation = {
  name: "ConfirmSignUp",
  unsigned: true,
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.ConfirmSignUp",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: ConfirmSignUpRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ConfirmSignUpRequest,
  output: ConfirmSignUpResponse,
  errors: [
    cognitoIdentityProviderErrors.AliasExistsException,
    cognitoIdentityProviderErrors.CodeMismatchException,
    cognitoIdentityProviderErrors.ExpiredCodeException,
    cognitoIdentityProviderErrors.InvalidLambdaResponseException,
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.LimitExceededException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.TooManyFailedAttemptsException,
    cognitoIdentityProviderErrors.UnexpectedLambdaException,
    cognitoIdentityProviderErrors.UserLambdaValidationException,
    cognitoIdentityProviderErrors.ForbiddenException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.UserNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const createGroupOperation = {
  name: "CreateGroup",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.CreateGroup",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateGroupRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreateGroupRequest,
  output: CreateGroupResponse,
  errors: [
    cognitoIdentityProviderErrors.GroupExistsException,
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.LimitExceededException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const createIdentityProviderOperation = {
  name: "CreateIdentityProvider",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.CreateIdentityProvider",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateIdentityProviderRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreateIdentityProviderRequest,
  output: CreateIdentityProviderResponse,
  errors: [
    cognitoIdentityProviderErrors.DuplicateProviderException,
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.LimitExceededException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const createManagedLoginBrandingOperation = {
  name: "CreateManagedLoginBranding",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AWSCognitoIdentityProviderService.CreateManagedLoginBranding",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateManagedLoginBrandingRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreateManagedLoginBrandingRequest,
  output: CreateManagedLoginBrandingResponse,
  errors: [
    cognitoIdentityProviderErrors.ConcurrentModificationException,
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.LimitExceededException,
    cognitoIdentityProviderErrors.ManagedLoginBrandingExistsException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const createResourceServerOperation = {
  name: "CreateResourceServer",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.CreateResourceServer",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateResourceServerRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreateResourceServerRequest,
  output: CreateResourceServerResponse,
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.LimitExceededException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const createTermsOperation = {
  name: "CreateTerms",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.CreateTerms",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateTermsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreateTermsRequest,
  output: CreateTermsResponse,
  errors: [
    cognitoIdentityProviderErrors.ConcurrentModificationException,
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.LimitExceededException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.TermsExistsException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const createUserImportJobOperation = {
  name: "CreateUserImportJob",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.CreateUserImportJob",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateUserImportJobRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreateUserImportJobRequest,
  output: CreateUserImportJobResponse,
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.LimitExceededException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.PreconditionNotMetException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const createUserPoolOperation = {
  name: "CreateUserPool",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.CreateUserPool",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateUserPoolRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreateUserPoolRequest,
  output: CreateUserPoolResponse,
  errors: [
    cognitoIdentityProviderErrors.InvalidEmailRoleAccessPolicyException,
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.InvalidSmsRoleAccessPolicyException,
    cognitoIdentityProviderErrors.InvalidSmsRoleTrustRelationshipException,
    cognitoIdentityProviderErrors.LimitExceededException,
    cognitoIdentityProviderErrors.UserPoolTaggingException,
    cognitoIdentityProviderErrors.FeatureUnavailableInTierException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.TierChangeNotAllowedException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const createUserPoolClientOperation = {
  name: "CreateUserPoolClient",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.CreateUserPoolClient",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateUserPoolClientRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreateUserPoolClientRequest,
  output: CreateUserPoolClientResponse,
  errors: [
    cognitoIdentityProviderErrors.InvalidOAuthFlowException,
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.LimitExceededException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.ScopeDoesNotExistException,
    cognitoIdentityProviderErrors.FeatureUnavailableInTierException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const createUserPoolDomainOperation = {
  name: "CreateUserPoolDomain",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.CreateUserPoolDomain",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateUserPoolDomainRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreateUserPoolDomainRequest,
  output: CreateUserPoolDomainResponse,
  errors: [
    cognitoIdentityProviderErrors.ConcurrentModificationException,
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.LimitExceededException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.FeatureUnavailableInTierException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const createUserPoolReplicaOperation = {
  name: "CreateUserPoolReplica",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.CreateUserPoolReplica",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateUserPoolReplicaRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreateUserPoolReplicaRequest,
  output: CreateUserPoolReplicaResponse,
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.LimitExceededException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.UserPoolTaggingException,
    cognitoIdentityProviderErrors.FeatureUnavailableInTierException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const deleteGroupOperation = {
  name: "DeleteGroup",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.DeleteGroup",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteGroupRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteGroupRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const deleteIdentityProviderOperation = {
  name: "DeleteIdentityProvider",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.DeleteIdentityProvider",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteIdentityProviderRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteIdentityProviderRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cognitoIdentityProviderErrors.ConcurrentModificationException,
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.UnsupportedIdentityProviderException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const deleteManagedLoginBrandingOperation = {
  name: "DeleteManagedLoginBranding",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AWSCognitoIdentityProviderService.DeleteManagedLoginBranding",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteManagedLoginBrandingRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteManagedLoginBrandingRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cognitoIdentityProviderErrors.ConcurrentModificationException,
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const deleteResourceServerOperation = {
  name: "DeleteResourceServer",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.DeleteResourceServer",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteResourceServerRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteResourceServerRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const deleteTermsOperation = {
  name: "DeleteTerms",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.DeleteTerms",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteTermsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteTermsRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cognitoIdentityProviderErrors.ConcurrentModificationException,
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const deleteUserOperation = {
  name: "DeleteUser",
  unsigned: true,
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.DeleteUser",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteUserRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteUserRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.PasswordResetRequiredException,
    cognitoIdentityProviderErrors.UserNotConfirmedException,
    cognitoIdentityProviderErrors.ForbiddenException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.UserNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const deleteUserAttributesOperation = {
  name: "DeleteUserAttributes",
  unsigned: true,
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.DeleteUserAttributes",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteUserAttributesRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteUserAttributesRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.PasswordResetRequiredException,
    cognitoIdentityProviderErrors.UserNotConfirmedException,
    cognitoIdentityProviderErrors.ForbiddenException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.UserNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const deleteUserPoolOperation = {
  name: "DeleteUserPool",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.DeleteUserPool",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteUserPoolRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteUserPoolRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.UserImportInProgressException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const deleteUserPoolClientOperation = {
  name: "DeleteUserPoolClient",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.DeleteUserPoolClient",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteUserPoolClientRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteUserPoolClientRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cognitoIdentityProviderErrors.ConcurrentModificationException,
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const deleteUserPoolClientSecretOperation = {
  name: "DeleteUserPoolClientSecret",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AWSCognitoIdentityProviderService.DeleteUserPoolClientSecret",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteUserPoolClientSecretRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteUserPoolClientSecretRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.LimitExceededException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalServerException,
  ],
} as const;

const deleteUserPoolDomainOperation = {
  name: "DeleteUserPoolDomain",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.DeleteUserPoolDomain",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteUserPoolDomainRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteUserPoolDomainRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cognitoIdentityProviderErrors.ConcurrentModificationException,
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const deleteUserPoolReplicaOperation = {
  name: "DeleteUserPoolReplica",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.DeleteUserPoolReplica",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteUserPoolReplicaRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteUserPoolReplicaRequest,
  output: DeleteUserPoolReplicaResponse,
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const deleteWebAuthnCredentialOperation = {
  name: "DeleteWebAuthnCredential",
  unsigned: true,
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AWSCognitoIdentityProviderService.DeleteWebAuthnCredential",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteWebAuthnCredentialRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteWebAuthnCredentialRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.LimitExceededException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.PasswordResetRequiredException,
    cognitoIdentityProviderErrors.ForbiddenException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const describeIdentityProviderOperation = {
  name: "DescribeIdentityProvider",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AWSCognitoIdentityProviderService.DescribeIdentityProvider",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeIdentityProviderRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeIdentityProviderRequest,
  output: DescribeIdentityProviderResponse,
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const describeManagedLoginBrandingOperation = {
  name: "DescribeManagedLoginBranding",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AWSCognitoIdentityProviderService.DescribeManagedLoginBranding",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeManagedLoginBrandingRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeManagedLoginBrandingRequest,
  output: DescribeManagedLoginBrandingResponse,
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const describeManagedLoginBrandingByClientOperation = {
  name: "DescribeManagedLoginBrandingByClient",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AWSCognitoIdentityProviderService.DescribeManagedLoginBrandingByClient",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeManagedLoginBrandingByClientRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeManagedLoginBrandingByClientRequest,
  output: DescribeManagedLoginBrandingByClientResponse,
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const describeResourceServerOperation = {
  name: "DescribeResourceServer",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.DescribeResourceServer",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeResourceServerRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeResourceServerRequest,
  output: DescribeResourceServerResponse,
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const describeRiskConfigurationOperation = {
  name: "DescribeRiskConfiguration",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AWSCognitoIdentityProviderService.DescribeRiskConfiguration",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeRiskConfigurationRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeRiskConfigurationRequest,
  output: DescribeRiskConfigurationResponse,
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.UserPoolAddOnNotEnabledException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const describeTermsOperation = {
  name: "DescribeTerms",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.DescribeTerms",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeTermsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeTermsRequest,
  output: DescribeTermsResponse,
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const describeTermsByClientOperation = {
  name: "DescribeTermsByClient",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.DescribeTermsByClient",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeTermsByClientRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeTermsByClientRequest,
  output: DescribeTermsByClientResponse,
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const describeUserImportJobOperation = {
  name: "DescribeUserImportJob",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.DescribeUserImportJob",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeUserImportJobRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeUserImportJobRequest,
  output: DescribeUserImportJobResponse,
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const describeUserPoolOperation = {
  name: "DescribeUserPool",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.DescribeUserPool",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeUserPoolRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeUserPoolRequest,
  output: DescribeUserPoolResponse,
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.UserPoolTaggingException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const describeUserPoolClientOperation = {
  name: "DescribeUserPoolClient",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.DescribeUserPoolClient",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeUserPoolClientRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeUserPoolClientRequest,
  output: DescribeUserPoolClientResponse,
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const describeUserPoolDomainOperation = {
  name: "DescribeUserPoolDomain",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.DescribeUserPoolDomain",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeUserPoolDomainRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeUserPoolDomainRequest,
  output: DescribeUserPoolDomainResponse,
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const forgetDeviceOperation = {
  name: "ForgetDevice",
  unsigned: true,
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.ForgetDevice",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: ForgetDeviceRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ForgetDeviceRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.InvalidUserPoolConfigurationException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.PasswordResetRequiredException,
    cognitoIdentityProviderErrors.UserNotConfirmedException,
    cognitoIdentityProviderErrors.ForbiddenException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.UserNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const forgotPasswordOperation = {
  name: "ForgotPassword",
  unsigned: true,
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.ForgotPassword",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: ForgotPasswordRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ForgotPasswordRequest,
  output: ForgotPasswordResponse,
  errors: [
    cognitoIdentityProviderErrors.CodeDeliveryFailureException,
    cognitoIdentityProviderErrors.InvalidEmailRoleAccessPolicyException,
    cognitoIdentityProviderErrors.InvalidLambdaResponseException,
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.InvalidSmsRoleAccessPolicyException,
    cognitoIdentityProviderErrors.InvalidSmsRoleTrustRelationshipException,
    cognitoIdentityProviderErrors.LimitExceededException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.UnexpectedLambdaException,
    cognitoIdentityProviderErrors.UserLambdaValidationException,
    cognitoIdentityProviderErrors.ForbiddenException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.UserNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const getCSVHeaderOperation = {
  name: "GetCSVHeader",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.GetCSVHeader",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetCSVHeaderRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetCSVHeaderRequest,
  output: GetCSVHeaderResponse,
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const getClientTokenOperation = {
  name: "GetClientToken",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.GetClientToken",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetClientTokenRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetClientTokenRequest,
  output: GetClientTokenResponse,
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.ForbiddenException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const getDeviceOperation = {
  name: "GetDevice",
  unsigned: true,
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.GetDevice",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetDeviceRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetDeviceRequest,
  output: GetDeviceResponse,
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.InvalidUserPoolConfigurationException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.PasswordResetRequiredException,
    cognitoIdentityProviderErrors.UserNotConfirmedException,
    cognitoIdentityProviderErrors.ForbiddenException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.UserNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const getGroupOperation = {
  name: "GetGroup",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.GetGroup",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetGroupRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetGroupRequest,
  output: GetGroupResponse,
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const getIdentityProviderByIdentifierOperation = {
  name: "GetIdentityProviderByIdentifier",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AWSCognitoIdentityProviderService.GetIdentityProviderByIdentifier",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetIdentityProviderByIdentifierRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetIdentityProviderByIdentifierRequest,
  output: GetIdentityProviderByIdentifierResponse,
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const getLogDeliveryConfigurationOperation = {
  name: "GetLogDeliveryConfiguration",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AWSCognitoIdentityProviderService.GetLogDeliveryConfiguration",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetLogDeliveryConfigurationRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetLogDeliveryConfigurationRequest,
  output: GetLogDeliveryConfigurationResponse,
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const getProvisionedLimitOperation = {
  name: "GetProvisionedLimit",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.GetProvisionedLimit",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetProvisionedLimitRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetProvisionedLimitRequest,
  output: GetProvisionedLimitResponse,
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const getSigningCertificateOperation = {
  name: "GetSigningCertificate",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.GetSigningCertificate",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetSigningCertificateRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetSigningCertificateRequest,
  output: GetSigningCertificateResponse,
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const getTokensFromRefreshTokenOperation = {
  name: "GetTokensFromRefreshToken",
  unsigned: true,
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AWSCognitoIdentityProviderService.GetTokensFromRefreshToken",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetTokensFromRefreshTokenRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetTokensFromRefreshTokenRequest,
  output: GetTokensFromRefreshTokenResponse,
  errors: [
    cognitoIdentityProviderErrors.InvalidLambdaResponseException,
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.RefreshTokenReuseException,
    cognitoIdentityProviderErrors.UnexpectedLambdaException,
    cognitoIdentityProviderErrors.UserLambdaValidationException,
    cognitoIdentityProviderErrors.ForbiddenException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.UserNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const getUICustomizationOperation = {
  name: "GetUICustomization",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.GetUICustomization",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetUICustomizationRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetUICustomizationRequest,
  output: GetUICustomizationResponse,
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const getUserOperation = {
  name: "GetUser",
  unsigned: true,
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.GetUser",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetUserRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetUserRequest,
  output: GetUserResponse,
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.PasswordResetRequiredException,
    cognitoIdentityProviderErrors.UserNotConfirmedException,
    cognitoIdentityProviderErrors.ForbiddenException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.UserNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const getUserAttributeVerificationCodeOperation = {
  name: "GetUserAttributeVerificationCode",
  unsigned: true,
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AWSCognitoIdentityProviderService.GetUserAttributeVerificationCode",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetUserAttributeVerificationCodeRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetUserAttributeVerificationCodeRequest,
  output: GetUserAttributeVerificationCodeResponse,
  errors: [
    cognitoIdentityProviderErrors.CodeDeliveryFailureException,
    cognitoIdentityProviderErrors.InvalidEmailRoleAccessPolicyException,
    cognitoIdentityProviderErrors.InvalidLambdaResponseException,
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.InvalidSmsRoleAccessPolicyException,
    cognitoIdentityProviderErrors.InvalidSmsRoleTrustRelationshipException,
    cognitoIdentityProviderErrors.LimitExceededException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.PasswordResetRequiredException,
    cognitoIdentityProviderErrors.UnexpectedLambdaException,
    cognitoIdentityProviderErrors.UserLambdaValidationException,
    cognitoIdentityProviderErrors.UserNotConfirmedException,
    cognitoIdentityProviderErrors.ForbiddenException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.UserNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const getUserAuthFactorsOperation = {
  name: "GetUserAuthFactors",
  unsigned: true,
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.GetUserAuthFactors",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetUserAuthFactorsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetUserAuthFactorsRequest,
  output: GetUserAuthFactorsResponse,
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.PasswordResetRequiredException,
    cognitoIdentityProviderErrors.UserNotConfirmedException,
    cognitoIdentityProviderErrors.ForbiddenException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.UserNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const getUserPoolMfaConfigOperation = {
  name: "GetUserPoolMfaConfig",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.GetUserPoolMfaConfig",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetUserPoolMfaConfigRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetUserPoolMfaConfigRequest,
  output: GetUserPoolMfaConfigResponse,
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const globalSignOutOperation = {
  name: "GlobalSignOut",
  unsigned: true,
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.GlobalSignOut",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GlobalSignOutRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GlobalSignOutRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.PasswordResetRequiredException,
    cognitoIdentityProviderErrors.UserNotConfirmedException,
    cognitoIdentityProviderErrors.ForbiddenException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const initiateAuthOperation = {
  name: "InitiateAuth",
  unsigned: true,
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.InitiateAuth",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: InitiateAuthRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: InitiateAuthRequest,
  output: InitiateAuthResponse,
  errors: [
    cognitoIdentityProviderErrors.InvalidEmailRoleAccessPolicyException,
    cognitoIdentityProviderErrors.InvalidLambdaResponseException,
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.InvalidSmsRoleAccessPolicyException,
    cognitoIdentityProviderErrors.InvalidSmsRoleTrustRelationshipException,
    cognitoIdentityProviderErrors.InvalidUserPoolConfigurationException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.PasswordResetRequiredException,
    cognitoIdentityProviderErrors.UnexpectedLambdaException,
    cognitoIdentityProviderErrors.UnsupportedOperationException,
    cognitoIdentityProviderErrors.UserLambdaValidationException,
    cognitoIdentityProviderErrors.UserNotConfirmedException,
    cognitoIdentityProviderErrors.FeatureUnavailableInTierException,
    cognitoIdentityProviderErrors.ForbiddenException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.UserNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const listDevicesOperation = {
  name: "ListDevices",
  unsigned: true,
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.ListDevices",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: ListDevicesRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListDevicesRequest,
  output: ListDevicesResponse,
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.InvalidUserPoolConfigurationException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.PasswordResetRequiredException,
    cognitoIdentityProviderErrors.UserNotConfirmedException,
    cognitoIdentityProviderErrors.ForbiddenException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.UserNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const listGroupsOperation = {
  name: "ListGroups",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.ListGroups",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "Groups",
    pageSize: "Limit",
  },
  requestFields: {
    payload: ListGroupsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListGroupsRequest,
  output: ListGroupsResponse,
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const listIdentityProvidersOperation = {
  name: "ListIdentityProviders",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.ListIdentityProviders",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "Providers",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: ListIdentityProvidersRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListIdentityProvidersRequest,
  output: ListIdentityProvidersResponse,
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const listResourceServersOperation = {
  name: "ListResourceServers",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.ListResourceServers",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "ResourceServers",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: ListResourceServersRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListResourceServersRequest,
  output: ListResourceServersResponse,
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const listTagsForResourceOperation = {
  name: "ListTagsForResource",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.ListTagsForResource",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: ListTagsForResourceRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListTagsForResourceRequest,
  output: ListTagsForResourceResponse,
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const listTermsOperation = {
  name: "ListTerms",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.ListTerms",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: ListTermsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListTermsRequest,
  output: ListTermsResponse,
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const listUserImportJobsOperation = {
  name: "ListUserImportJobs",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.ListUserImportJobs",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: ListUserImportJobsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListUserImportJobsRequest,
  output: ListUserImportJobsResponse,
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const listUserPoolClientSecretsOperation = {
  name: "ListUserPoolClientSecrets",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AWSCognitoIdentityProviderService.ListUserPoolClientSecrets",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: ListUserPoolClientSecretsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListUserPoolClientSecretsRequest,
  output: ListUserPoolClientSecretsResponse,
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.LimitExceededException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalServerException,
  ],
} as const;

const listUserPoolClientsOperation = {
  name: "ListUserPoolClients",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.ListUserPoolClients",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "UserPoolClients",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: ListUserPoolClientsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListUserPoolClientsRequest,
  output: ListUserPoolClientsResponse,
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const listUserPoolReplicasOperation = {
  name: "ListUserPoolReplicas",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.ListUserPoolReplicas",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: ListUserPoolReplicasRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListUserPoolReplicasRequest,
  output: ListUserPoolReplicasResponse,
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const listUserPoolsOperation = {
  name: "ListUserPools",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.ListUserPools",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "UserPools",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: ListUserPoolsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListUserPoolsRequest,
  output: ListUserPoolsResponse,
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const listUsersOperation = {
  name: "ListUsers",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.ListUsers",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "PaginationToken",
    outputToken: "PaginationToken",
    items: "Users",
    pageSize: "Limit",
  },
  requestFields: {
    payload: ListUsersRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListUsersRequest,
  output: ListUsersResponse,
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const listUsersInGroupOperation = {
  name: "ListUsersInGroup",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.ListUsersInGroup",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "Users",
    pageSize: "Limit",
  },
  requestFields: {
    payload: ListUsersInGroupRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListUsersInGroupRequest,
  output: ListUsersInGroupResponse,
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const listWebAuthnCredentialsOperation = {
  name: "ListWebAuthnCredentials",
  unsigned: true,
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.ListWebAuthnCredentials",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: ListWebAuthnCredentialsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListWebAuthnCredentialsRequest,
  output: ListWebAuthnCredentialsResponse,
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.LimitExceededException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.PasswordResetRequiredException,
    cognitoIdentityProviderErrors.ForbiddenException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const resendConfirmationCodeOperation = {
  name: "ResendConfirmationCode",
  unsigned: true,
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.ResendConfirmationCode",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: ResendConfirmationCodeRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ResendConfirmationCodeRequest,
  output: ResendConfirmationCodeResponse,
  errors: [
    cognitoIdentityProviderErrors.CodeDeliveryFailureException,
    cognitoIdentityProviderErrors.InvalidEmailRoleAccessPolicyException,
    cognitoIdentityProviderErrors.InvalidLambdaResponseException,
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.InvalidSmsRoleAccessPolicyException,
    cognitoIdentityProviderErrors.InvalidSmsRoleTrustRelationshipException,
    cognitoIdentityProviderErrors.LimitExceededException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.UnexpectedLambdaException,
    cognitoIdentityProviderErrors.UserLambdaValidationException,
    cognitoIdentityProviderErrors.ForbiddenException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.UserNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const respondToAuthChallengeOperation = {
  name: "RespondToAuthChallenge",
  unsigned: true,
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.RespondToAuthChallenge",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: RespondToAuthChallengeRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: RespondToAuthChallengeRequest,
  output: RespondToAuthChallengeResponse,
  errors: [
    cognitoIdentityProviderErrors.AliasExistsException,
    cognitoIdentityProviderErrors.CodeMismatchException,
    cognitoIdentityProviderErrors.ExpiredCodeException,
    cognitoIdentityProviderErrors.InvalidEmailRoleAccessPolicyException,
    cognitoIdentityProviderErrors.InvalidLambdaResponseException,
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.InvalidPasswordException,
    cognitoIdentityProviderErrors.InvalidSmsRoleAccessPolicyException,
    cognitoIdentityProviderErrors.InvalidSmsRoleTrustRelationshipException,
    cognitoIdentityProviderErrors.InvalidUserPoolConfigurationException,
    cognitoIdentityProviderErrors.MFAMethodNotFoundException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.PasswordHistoryPolicyViolationException,
    cognitoIdentityProviderErrors.PasswordResetRequiredException,
    cognitoIdentityProviderErrors.SoftwareTokenMFANotFoundException,
    cognitoIdentityProviderErrors.UnexpectedLambdaException,
    cognitoIdentityProviderErrors.UserLambdaValidationException,
    cognitoIdentityProviderErrors.UserNotConfirmedException,
    cognitoIdentityProviderErrors.ForbiddenException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.UserNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const revokeTokenOperation = {
  name: "RevokeToken",
  unsigned: true,
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.RevokeToken",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: RevokeTokenRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: RevokeTokenRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.UnsupportedOperationException,
    cognitoIdentityProviderErrors.UnsupportedTokenTypeException,
    cognitoIdentityProviderErrors.UnauthorizedException,
    cognitoIdentityProviderErrors.ForbiddenException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const setLogDeliveryConfigurationOperation = {
  name: "SetLogDeliveryConfiguration",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AWSCognitoIdentityProviderService.SetLogDeliveryConfiguration",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: SetLogDeliveryConfigurationRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: SetLogDeliveryConfigurationRequest,
  output: SetLogDeliveryConfigurationResponse,
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.FeatureUnavailableInTierException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const setRiskConfigurationOperation = {
  name: "SetRiskConfiguration",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.SetRiskConfiguration",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: SetRiskConfigurationRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: SetRiskConfigurationRequest,
  output: SetRiskConfigurationResponse,
  errors: [
    cognitoIdentityProviderErrors.CodeDeliveryFailureException,
    cognitoIdentityProviderErrors.InvalidEmailRoleAccessPolicyException,
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.UserPoolAddOnNotEnabledException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const setUICustomizationOperation = {
  name: "SetUICustomization",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.SetUICustomization",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: SetUICustomizationRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: SetUICustomizationRequest,
  output: SetUICustomizationResponse,
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const setUserMFAPreferenceOperation = {
  name: "SetUserMFAPreference",
  unsigned: true,
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.SetUserMFAPreference",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: SetUserMFAPreferenceRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: SetUserMFAPreferenceRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.PasswordResetRequiredException,
    cognitoIdentityProviderErrors.UserNotConfirmedException,
    cognitoIdentityProviderErrors.ForbiddenException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.UserNotFoundException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const setUserPoolMfaConfigOperation = {
  name: "SetUserPoolMfaConfig",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.SetUserPoolMfaConfig",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: SetUserPoolMfaConfigRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: SetUserPoolMfaConfigRequest,
  output: SetUserPoolMfaConfigResponse,
  errors: [
    cognitoIdentityProviderErrors.ConcurrentModificationException,
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.InvalidSmsRoleAccessPolicyException,
    cognitoIdentityProviderErrors.InvalidSmsRoleTrustRelationshipException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.FeatureUnavailableInTierException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const setUserSettingsOperation = {
  name: "SetUserSettings",
  unsigned: true,
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.SetUserSettings",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: SetUserSettingsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: SetUserSettingsRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.PasswordResetRequiredException,
    cognitoIdentityProviderErrors.UserNotConfirmedException,
    cognitoIdentityProviderErrors.ForbiddenException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.UserNotFoundException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const signUpOperation = {
  name: "SignUp",
  unsigned: true,
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.SignUp",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: SignUpRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: SignUpRequest,
  output: SignUpResponse,
  errors: [
    cognitoIdentityProviderErrors.CodeDeliveryFailureException,
    cognitoIdentityProviderErrors.InvalidEmailRoleAccessPolicyException,
    cognitoIdentityProviderErrors.InvalidLambdaResponseException,
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.InvalidPasswordException,
    cognitoIdentityProviderErrors.InvalidSmsRoleAccessPolicyException,
    cognitoIdentityProviderErrors.InvalidSmsRoleTrustRelationshipException,
    cognitoIdentityProviderErrors.LimitExceededException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.UnexpectedLambdaException,
    cognitoIdentityProviderErrors.UserLambdaValidationException,
    cognitoIdentityProviderErrors.UsernameExistsException,
    cognitoIdentityProviderErrors.ForbiddenException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const startUserImportJobOperation = {
  name: "StartUserImportJob",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.StartUserImportJob",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: StartUserImportJobRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: StartUserImportJobRequest,
  output: StartUserImportJobResponse,
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.PreconditionNotMetException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const startWebAuthnRegistrationOperation = {
  name: "StartWebAuthnRegistration",
  unsigned: true,
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AWSCognitoIdentityProviderService.StartWebAuthnRegistration",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: StartWebAuthnRegistrationRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: StartWebAuthnRegistrationRequest,
  output: StartWebAuthnRegistrationResponse,
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.LimitExceededException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.PasswordResetRequiredException,
    cognitoIdentityProviderErrors.WebAuthnConfigurationMissingException,
    cognitoIdentityProviderErrors.WebAuthnNotEnabledException,
    cognitoIdentityProviderErrors.ForbiddenException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const stopUserImportJobOperation = {
  name: "StopUserImportJob",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.StopUserImportJob",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: StopUserImportJobRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: StopUserImportJobRequest,
  output: StopUserImportJobResponse,
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.PreconditionNotMetException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const tagResourceOperation = {
  name: "TagResource",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.TagResource",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: TagResourceRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: TagResourceRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const untagResourceOperation = {
  name: "UntagResource",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.UntagResource",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UntagResourceRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UntagResourceRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const updateAuthEventFeedbackOperation = {
  name: "UpdateAuthEventFeedback",
  unsigned: true,
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.UpdateAuthEventFeedback",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateAuthEventFeedbackRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UpdateAuthEventFeedbackRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.UserPoolAddOnNotEnabledException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.UserNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const updateDeviceStatusOperation = {
  name: "UpdateDeviceStatus",
  unsigned: true,
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.UpdateDeviceStatus",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateDeviceStatusRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UpdateDeviceStatusRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.InvalidUserPoolConfigurationException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.PasswordResetRequiredException,
    cognitoIdentityProviderErrors.UserNotConfirmedException,
    cognitoIdentityProviderErrors.ForbiddenException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.UserNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const updateGroupOperation = {
  name: "UpdateGroup",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.UpdateGroup",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateGroupRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UpdateGroupRequest,
  output: UpdateGroupResponse,
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const updateIdentityProviderOperation = {
  name: "UpdateIdentityProvider",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.UpdateIdentityProvider",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateIdentityProviderRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UpdateIdentityProviderRequest,
  output: UpdateIdentityProviderResponse,
  errors: [
    cognitoIdentityProviderErrors.ConcurrentModificationException,
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.UnsupportedIdentityProviderException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const updateManagedLoginBrandingOperation = {
  name: "UpdateManagedLoginBranding",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AWSCognitoIdentityProviderService.UpdateManagedLoginBranding",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateManagedLoginBrandingRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UpdateManagedLoginBrandingRequest,
  output: UpdateManagedLoginBrandingResponse,
  errors: [
    cognitoIdentityProviderErrors.ConcurrentModificationException,
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const updateProvisionedLimitOperation = {
  name: "UpdateProvisionedLimit",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.UpdateProvisionedLimit",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateProvisionedLimitRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UpdateProvisionedLimitRequest,
  output: UpdateProvisionedLimitResponse,
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.ServiceQuotaExceededException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const updateResourceServerOperation = {
  name: "UpdateResourceServer",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.UpdateResourceServer",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateResourceServerRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UpdateResourceServerRequest,
  output: UpdateResourceServerResponse,
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const updateTermsOperation = {
  name: "UpdateTerms",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.UpdateTerms",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateTermsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UpdateTermsRequest,
  output: UpdateTermsResponse,
  errors: [
    cognitoIdentityProviderErrors.ConcurrentModificationException,
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.TermsExistsException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const updateUserAttributesOperation = {
  name: "UpdateUserAttributes",
  unsigned: true,
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.UpdateUserAttributes",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateUserAttributesRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UpdateUserAttributesRequest,
  output: UpdateUserAttributesResponse,
  errors: [
    cognitoIdentityProviderErrors.AliasExistsException,
    cognitoIdentityProviderErrors.CodeDeliveryFailureException,
    cognitoIdentityProviderErrors.CodeMismatchException,
    cognitoIdentityProviderErrors.ExpiredCodeException,
    cognitoIdentityProviderErrors.InvalidEmailRoleAccessPolicyException,
    cognitoIdentityProviderErrors.InvalidLambdaResponseException,
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.InvalidSmsRoleAccessPolicyException,
    cognitoIdentityProviderErrors.InvalidSmsRoleTrustRelationshipException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.PasswordResetRequiredException,
    cognitoIdentityProviderErrors.UnexpectedLambdaException,
    cognitoIdentityProviderErrors.UserLambdaValidationException,
    cognitoIdentityProviderErrors.UserNotConfirmedException,
    cognitoIdentityProviderErrors.ForbiddenException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.UserNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const updateUserPoolOperation = {
  name: "UpdateUserPool",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.UpdateUserPool",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateUserPoolRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UpdateUserPoolRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cognitoIdentityProviderErrors.ConcurrentModificationException,
    cognitoIdentityProviderErrors.InvalidEmailRoleAccessPolicyException,
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.InvalidSmsRoleAccessPolicyException,
    cognitoIdentityProviderErrors.InvalidSmsRoleTrustRelationshipException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.UserImportInProgressException,
    cognitoIdentityProviderErrors.UserPoolTaggingException,
    cognitoIdentityProviderErrors.FeatureUnavailableInTierException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.TierChangeNotAllowedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const updateUserPoolClientOperation = {
  name: "UpdateUserPoolClient",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.UpdateUserPoolClient",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateUserPoolClientRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UpdateUserPoolClientRequest,
  output: UpdateUserPoolClientResponse,
  errors: [
    cognitoIdentityProviderErrors.ConcurrentModificationException,
    cognitoIdentityProviderErrors.InvalidOAuthFlowException,
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.ScopeDoesNotExistException,
    cognitoIdentityProviderErrors.FeatureUnavailableInTierException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const updateUserPoolDomainOperation = {
  name: "UpdateUserPoolDomain",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.UpdateUserPoolDomain",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateUserPoolDomainRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UpdateUserPoolDomainRequest,
  output: UpdateUserPoolDomainResponse,
  errors: [
    cognitoIdentityProviderErrors.ConcurrentModificationException,
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.FeatureUnavailableInTierException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const updateUserPoolReplicaOperation = {
  name: "UpdateUserPoolReplica",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.UpdateUserPoolReplica",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateUserPoolReplicaRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UpdateUserPoolReplicaRequest,
  output: UpdateUserPoolReplicaResponse,
  errors: [
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const verifySoftwareTokenOperation = {
  name: "VerifySoftwareToken",
  unsigned: true,
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.VerifySoftwareToken",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: VerifySoftwareTokenRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: VerifySoftwareTokenRequest,
  output: VerifySoftwareTokenResponse,
  errors: [
    cognitoIdentityProviderErrors.CodeMismatchException,
    cognitoIdentityProviderErrors.EnableSoftwareTokenMFAException,
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.InvalidUserPoolConfigurationException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.PasswordResetRequiredException,
    cognitoIdentityProviderErrors.SoftwareTokenMFANotFoundException,
    cognitoIdentityProviderErrors.UserNotConfirmedException,
    cognitoIdentityProviderErrors.ForbiddenException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.UserNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

const verifyUserAttributeOperation = {
  name: "VerifyUserAttribute",
  unsigned: true,
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityProviderService.VerifyUserAttribute",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: VerifyUserAttributeRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: VerifyUserAttributeRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cognitoIdentityProviderErrors.AliasExistsException,
    cognitoIdentityProviderErrors.CodeMismatchException,
    cognitoIdentityProviderErrors.ExpiredCodeException,
    cognitoIdentityProviderErrors.InvalidParameterException,
    cognitoIdentityProviderErrors.LimitExceededException,
    cognitoIdentityProviderErrors.OperationNotEnabledException,
    cognitoIdentityProviderErrors.PasswordResetRequiredException,
    cognitoIdentityProviderErrors.UserNotConfirmedException,
    cognitoIdentityProviderErrors.ForbiddenException,
    cognitoIdentityProviderErrors.NotAuthorizedException,
    cognitoIdentityProviderErrors.ResourceNotFoundException,
    cognitoIdentityProviderErrors.UserNotFoundException,
    cognitoIdentityProviderErrors.TooManyRequestsException,
    cognitoIdentityProviderErrors.InternalErrorException,
  ],
} as const;

/** The makeCognitoIdentityProviderClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeCognitoIdentityProviderClient = Fx.Effect.map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(cognitoIdentityProviderService);
    const bindOperationPages = aws.bindOperationPages(
      cognitoIdentityProviderService,
    );
    return {
      /** Adds additional user attributes to the user pool schema. Custom attributes can be mutable or immutable and have a custom: or dev: prefix. For more information, see Custom attributes. Success means AWS accepted the request. */
      addCustomAttributes: bindOperation(addCustomAttributesOperation),
      /** Creates a new client secret for an existing confidential user pool app client. Supports up to 2 active secrets per app client for zero-downtime credential rotation workflows. */
      addUserPoolClientSecret: bindOperation(addUserPoolClientSecretOperation),
      /** Adds a user to a group. A user who is in a group can present a preferred-role claim to an identity pool, and populates a cognito:groups claim to their access and identity tokens. Success means AWS accepted the request. */
      adminAddUserToGroup: bindOperation(adminAddUserToGroupOperation),
      /** Confirms user sign-up as an administrator. Success means AWS accepted the request. */
      adminConfirmSignUp: bindOperation(adminConfirmSignUpOperation),
      /** Creates a new user in the specified user pool. */
      adminCreateUser: bindOperation(adminCreateUserOperation),
      /** Deletes a user's registered time-based one-time password (TOTP) multi-factor authentication (MFA) factor, also known as a software token. After this operation, the user can no longer sign in with TOTP MFA, and can register a new TOTP factor with AssociateSoftwareToken. Use this operation when a user loses access to their TOTP-generating device, for example, a lost or reset phone, and needs to register a new one. Success means AWS accepted the request. */
      adminDeleteSoftwareToken: bindOperation(
        adminDeleteSoftwareTokenOperation,
      ),
      /** Deletes a user profile in your user pool. Success means AWS accepted the request. */
      adminDeleteUser: bindOperation(adminDeleteUserOperation),
      /** Deletes attribute values from a user. This operation doesn't affect tokens for existing user sessions. The next ID token that the user receives will no longer have the deleted attributes. Success means AWS accepted the request. */
      adminDeleteUserAttributes: bindOperation(
        adminDeleteUserAttributesOperation,
      ),
      /** Prevents the user from signing in with the specified external (SAML or social) identity provider (IdP). If the user that you want to deactivate is a Amazon Cognito user pools native username + password user, they can't use their password to sign in. If the user to deactivate is a linked external IdP user, any link between that user and an existing user is removed. When the external user signs in again, and the user is no longer attached to the previously linked DestinationUser, the user must create a new user account. Success means AWS accepted the request. */
      adminDisableProviderForUser: bindOperation(
        adminDisableProviderForUserOperation,
      ),
      /** Deactivates a user profile and revokes all access tokens for the user. A deactivated user can't sign in, but still appears in the responses to ListUsers API requests. Success means AWS accepted the request. */
      adminDisableUser: bindOperation(adminDisableUserOperation),
      /** Activates sign-in for a user profile that previously had sign-in access disabled. Success means AWS accepted the request. */
      adminEnableUser: bindOperation(adminEnableUserOperation),
      /** Forgets, or deletes, a remembered device from a user's profile. After you forget the device, the user can no longer complete device authentication with that device and when applicable, must submit MFA codes again. For more information, see Working with devices. Success means AWS accepted the request. */
      adminForgetDevice: bindOperation(adminForgetDeviceOperation),
      /** Given the device key, returns details for a user's device. For more information, see Working with devices. */
      adminGetDevice: bindOperation(adminGetDeviceOperation),
      /** Given a username, returns details about a user profile in a user pool. You can specify alias attributes in the Username request parameter. */
      adminGetUser: bindOperation(adminGetUserOperation),
      /** Lists the authentication options for a user in a user pool. Returns the following: */
      adminGetUserAuthFactors: bindOperation(adminGetUserAuthFactorsOperation),
      /** Starts sign-in for applications with a server-side component, for example a traditional web application. This operation specifies the authentication flow that you'd like to begin. The authentication flow that you specify must be supported in your app client configuration. For more information about authentication flows, see Authentication flows. */
      adminInitiateAuth: bindOperation(adminInitiateAuthOperation),
      /** Links an existing user account in a user pool, or DestinationUser, to an identity from an external IdP, or SourceUser, based on a specified attribute name and value from the external IdP. Success means AWS accepted the request. */
      adminLinkProviderForUser: bindOperation(
        adminLinkProviderForUserOperation,
      ),
      /** Lists a user's registered devices. Remembered devices are used in authentication services where you offer a "Remember me" option for users who you want to permit to sign in without MFA from a trusted device. Users can bypass MFA while your application performs device SRP authentication on the back end. For more information, see Working with devices. */
      adminListDevices: bindOperation(adminListDevicesOperation),
      /** Lists the groups that a user belongs to. User pool groups are identifiers that you can reference from the contents of ID and access tokens, and set preferred IAM roles for identity-pool authentication. For more information, see Adding groups to a user pool. This call returns one page. Use adminListGroupsForUserPages to read subsequent pages. */
      adminListGroupsForUser: bindOperation(adminListGroupsForUserOperation),
      /** Requests a history of user activity and any risks detected as part of Amazon Cognito threat protection. For more information, see Viewing user event history. This call returns one page. Use adminListUserAuthEventsPages to read subsequent pages. */
      adminListUserAuthEvents: bindOperation(adminListUserAuthEventsOperation),
      /** Given a username and a group name, removes them from the group. User pool groups are identifiers that you can reference from the contents of ID and access tokens, and set preferred IAM roles for identity-pool authentication. For more information, see Adding groups to a user pool. Success means AWS accepted the request. */
      adminRemoveUserFromGroup: bindOperation(
        adminRemoveUserFromGroupOperation,
      ),
      /** Begins the password reset process. Sets the requested user’s account into a RESET_REQUIRED status, and sends them a password-reset code. Your user pool also sends the user a notification with a reset code and the information that their password has been reset. At sign-in, your application or the managed login session receives a challenge to complete the reset by confirming the code and setting a new password. Success means AWS accepted the request. */
      adminResetUserPassword: bindOperation(adminResetUserPasswordOperation),
      /** Some API operations in a user pool generate a challenge, like a prompt for an MFA code, for device authentication that bypasses MFA, or for a custom authentication challenge. An AdminRespondToAuthChallenge API request provides the answer to that challenge, like a code or a secure remote password (SRP). The parameters of a response to an authentication challenge vary with the type of challenge. */
      adminRespondToAuthChallenge: bindOperation(
        adminRespondToAuthChallengeOperation,
      ),
      /** Sets the user's multi-factor authentication (MFA) preference, including which MFA options are activated, and if any are preferred. Only one factor can be set as preferred. The preferred MFA factor will be used to authenticate a user if multiple factors are activated. If multiple options are activated and no preference is set, a challenge to choose an MFA option will be returned during sign-in. Success means AWS accepted the request. */
      adminSetUserMFAPreference: bindOperation(
        adminSetUserMFAPreferenceOperation,
      ),
      /** Sets the specified user's password in a user pool. This operation administratively sets a temporary or permanent password for a user. With this operation, you can bypass self-service password changes and permit immediate sign-in with the password that you set. To do this, set Permanent to true. Success means AWS accepted the request. */
      adminSetUserPassword: bindOperation(adminSetUserPasswordOperation),
      /** This action is no longer supported. You can use it to configure only SMS MFA. You can't use it to configure time-based one-time password (TOTP) software token MFA. Success means AWS accepted the request. */
      adminSetUserSettings: bindOperation(adminSetUserSettingsOperation),
      /** Provides the feedback for an authentication event generated by threat protection features. Your response indicates that you think that the event either was from a valid user or was an unwanted authentication attempt. This feedback improves the risk evaluation decision for the user pool as part of Amazon Cognito threat protection. To activate this setting, your user pool must be on the Plus tier. Success means AWS accepted the request. */
      adminUpdateAuthEventFeedback: bindOperation(
        adminUpdateAuthEventFeedbackOperation,
      ),
      /** Updates the status of a user's device so that it is marked as remembered or not remembered for the purpose of device authentication. Device authentication is a "remember me" mechanism that silently completes sign-in from trusted devices with a device key instead of a user-provided MFA code. This operation changes the status of a device without deleting it, so you can enable it again later. For more information about device authentication, see Working with devices. Success means AWS accepted the request. */
      adminUpdateDeviceStatus: bindOperation(adminUpdateDeviceStatusOperation),
      /** Updates the specified user's attributes. To delete an attribute from your user, submit the attribute in your API request with a blank value. Success means AWS accepted the request. */
      adminUpdateUserAttributes: bindOperation(
        adminUpdateUserAttributesOperation,
      ),
      /** Invalidates the identity, access, and refresh tokens that Amazon Cognito issued to a user. Call this operation with your administrative credentials when your user signs out of your app. This results in the following behavior. Success means AWS accepted the request. */
      adminUserGlobalSignOut: bindOperation(adminUserGlobalSignOutOperation),
      /** Begins setup of time-based one-time password (TOTP) multi-factor authentication (MFA) for a user, with a unique private key that Amazon Cognito generates and returns in the API response. You can authorize an AssociateSoftwareToken request with either the user's access token, or a session string from a challenge response that you received from Amazon Cognito. */
      associateSoftwareToken: bindOperation(associateSoftwareTokenOperation),
      /** Changes the password for the currently signed-in user. Success means AWS accepted the request. */
      changePassword: bindOperation(changePasswordOperation),
      /** Completes registration of a passkey authenticator for the currently signed-in user. Success means AWS accepted the request. */
      completeWebAuthnRegistration: bindOperation(
        completeWebAuthnRegistrationOperation,
      ),
      /** Confirms a device that a user wants to remember. A remembered device is a "Remember me on this device" option for user pools that perform authentication with the device key of a trusted device in the back end, instead of a user-provided MFA code. For more information about device authentication, see Working with user devices in your user pool. */
      confirmDevice: bindOperation(confirmDeviceOperation),
      /** This public API operation accepts a confirmation code that Amazon Cognito sent to a user and accepts a new password for that user. Success means AWS accepted the request. */
      confirmForgotPassword: bindOperation(confirmForgotPasswordOperation),
      /** Confirms the account of a new user. This public API operation submits a code that Amazon Cognito sent to your user when they signed up in your user pool. After your user enters their code, they confirm ownership of the email address or phone number that they provided, and their user account becomes active. Depending on your user pool configuration, your users will receive their confirmation code in an email or SMS message. */
      confirmSignUp: bindOperation(confirmSignUpOperation),
      /** Creates a new group in the specified user pool. For more information about user pool groups, see Adding groups to a user pool. */
      createGroup: bindOperation(createGroupOperation),
      /** Adds a configuration and trust relationship between a third-party identity provider (IdP) and a user pool. Amazon Cognito accepts sign-in with third-party identity providers through managed login and OIDC relying-party libraries. For more information, see Third-party IdP sign-in. */
      createIdentityProvider: bindOperation(createIdentityProviderOperation),
      /** Creates a new set of branding settings for a user pool style and associates it with an app client. This operation is the programmatic option for the creation of a new style in the branding editor. */
      createManagedLoginBranding: bindOperation(
        createManagedLoginBrandingOperation,
      ),
      /** Creates a new OAuth2.0 resource server and defines custom scopes within it. Resource servers are associated with custom scopes and machine-to-machine (M2M) authorization. For more information, see Access control with resource servers. */
      createResourceServer: bindOperation(createResourceServerOperation),
      /** Creates terms documents for the requested app client. When Terms and conditions and Privacy policy documents are configured, the app client displays links to them in the sign-up page of managed login for the app client. */
      createTerms: bindOperation(createTermsOperation),
      /** Creates a user import job. You can import users into user pools from a comma-separated values (CSV) file without adding Amazon Cognito MAU costs to your Amazon Web Services bill. */
      createUserImportJob: bindOperation(createUserImportJobOperation),
      /** Creates a new Amazon Cognito user pool. This operation sets basic and advanced configuration options. */
      createUserPool: bindOperation(createUserPoolOperation),
      /** Creates an app client in a user pool. This operation sets basic and advanced configuration options. */
      createUserPoolClient: bindOperation(createUserPoolClientOperation),
      /** A user pool domain hosts managed login, an authorization server and web server for authentication in your application. This operation creates a new user pool prefix domain or custom domain and sets the managed login branding version. Set the branding version to 1 for hosted UI (classic) or 2 for managed login. When you choose a custom domain, you must provide an SSL certificate in the US East (N. Virginia) Amazon Web Services Region in your request. */
      createUserPoolDomain: bindOperation(createUserPoolDomainOperation),
      /** Creates a replica of an existing user pool in a specified Amazon Web Services Region. The replica enables multi-region replication for high availability and disaster recovery. To create a replica, you must have permissions to create user pools in the target Region. */
      createUserPoolReplica: bindOperation(createUserPoolReplicaOperation),
      /** Deletes a group from the specified user pool. When you delete a group, that group no longer contributes to users' cognito:preferred_group or cognito:groups claims, and no longer influence access-control decision that are based on group membership. For more information about user pool groups, see Adding groups to a user pool. Success means AWS accepted the request. */
      deleteGroup: bindOperation(deleteGroupOperation),
      /** Deletes a user pool identity provider (IdP). After you delete an IdP, users can no longer sign in to your user pool through that IdP. For more information about user pool IdPs, see Third-party IdP sign-in. Success means AWS accepted the request. */
      deleteIdentityProvider: bindOperation(deleteIdentityProviderOperation),
      /** Deletes a managed login branding style. When you delete a style, you delete the branding association for an app client. When an app client doesn't have a style assigned, your managed login pages for that app client are nonfunctional until you create a new style or switch the domain branding version. Success means AWS accepted the request. */
      deleteManagedLoginBranding: bindOperation(
        deleteManagedLoginBrandingOperation,
      ),
      /** Deletes a resource server. After you delete a resource server, users can no longer generate access tokens with scopes that are associate with that resource server. Success means AWS accepted the request. */
      deleteResourceServer: bindOperation(deleteResourceServerOperation),
      /** Deletes the terms documents with the requested ID from your app client. Success means AWS accepted the request. */
      deleteTerms: bindOperation(deleteTermsOperation),
      /** Deletes the profile of the currently signed-in user. A deleted user profile can no longer be used to sign in and can't be restored. Success means AWS accepted the request. */
      deleteUser: bindOperation(deleteUserOperation),
      /** Deletes attributes from the currently signed-in user. For example, your application can submit a request to this operation when a user wants to remove their birthdate attribute value. Success means AWS accepted the request. */
      deleteUserAttributes: bindOperation(deleteUserAttributesOperation),
      /** Deletes a user pool. After you delete a user pool, users can no longer sign in to any associated applications. Success means AWS accepted the request. */
      deleteUserPool: bindOperation(deleteUserPoolOperation),
      /** Deletes a user pool app client. After you delete an app client, users can no longer sign in to the associated application. Success means AWS accepted the request. */
      deleteUserPoolClient: bindOperation(deleteUserPoolClientOperation),
      /** Deletes a specific client secret from a user pool app client. You cannot delete the last remaining secret for an app client. Success means AWS accepted the request. */
      deleteUserPoolClientSecret: bindOperation(
        deleteUserPoolClientSecretOperation,
      ),
      /** Given a user pool ID and domain identifier, deletes a user pool domain. After you delete a user pool domain, your managed login pages and authorization server are no longer available. Success means AWS accepted the request. */
      deleteUserPoolDomain: bindOperation(deleteUserPoolDomainOperation),
      /** Deletes a secondary replica user pool. You can only delete replicas that are in the INACTIVE status. This operation must be called from the primary Region. */
      deleteUserPoolReplica: bindOperation(deleteUserPoolReplicaOperation),
      /** Deletes a registered passkey, or WebAuthn, authenticator for the currently signed-in user. Success means AWS accepted the request. */
      deleteWebAuthnCredential: bindOperation(
        deleteWebAuthnCredentialOperation,
      ),
      /** Given a user pool ID and identity provider (IdP) name, returns details about the IdP. */
      describeIdentityProvider: bindOperation(
        describeIdentityProviderOperation,
      ),
      /** Given the ID of a managed login branding style, returns detailed information about the style. */
      describeManagedLoginBranding: bindOperation(
        describeManagedLoginBrandingOperation,
      ),
      /** Given the ID of a user pool app client, returns detailed information about the style assigned to the app client. */
      describeManagedLoginBrandingByClient: bindOperation(
        describeManagedLoginBrandingByClientOperation,
      ),
      /** Describes a resource server. For more information about resource servers, see Access control with resource servers. */
      describeResourceServer: bindOperation(describeResourceServerOperation),
      /** Given an app client or user pool ID where threat protection is configured, describes the risk configuration. This operation returns details about adaptive authentication, compromised credentials, and IP-address allow- and denylists. For more information about threat protection, see Threat protection. */
      describeRiskConfiguration: bindOperation(
        describeRiskConfigurationOperation,
      ),
      /** Returns details for the requested terms documents ID. For more information, see Terms documents. */
      describeTerms: bindOperation(describeTermsOperation),
      /** Returns details for the terms documents that are associated with an app client, identified by the app client ID, user pool ID, and terms name. For more information, see Terms documents. */
      describeTermsByClient: bindOperation(describeTermsByClientOperation),
      /** Describes a user import job. For more information about user CSV import, see Importing users from a CSV file. */
      describeUserImportJob: bindOperation(describeUserImportJobOperation),
      /** Given a user pool ID, returns configuration information. This operation is useful when you want to inspect an existing user pool and programmatically replicate the configuration to another user pool. */
      describeUserPool: bindOperation(describeUserPoolOperation),
      /** Given an app client ID, returns configuration information. This operation is useful when you want to inspect an existing app client and programmatically replicate the configuration to another app client. For more information about app clients, see App clients. */
      describeUserPoolClient: bindOperation(describeUserPoolClientOperation),
      /** Given a user pool domain name, returns information about the domain configuration. */
      describeUserPoolDomain: bindOperation(describeUserPoolDomainOperation),
      /** Given a device key, deletes a remembered device as the currently signed-in user. For more information about device authentication, see Working with user devices in your user pool. Success means AWS accepted the request. */
      forgetDevice: bindOperation(forgetDeviceOperation),
      /** Sends a password-reset confirmation code to the email address or phone number of the requested username. The message delivery method is determined by the user's available attributes and the AccountRecoverySetting configuration of the user pool. */
      forgotPassword: bindOperation(forgotPasswordOperation),
      /** Given a user pool ID, generates a comma-separated value (CSV) list populated with available user attributes in the user pool. This list is the header for the CSV file that determines the users in a user import job. Save the content of CSVHeader in the response as a .csv file and populate it with the usernames and attributes of users that you want to import. For more information about CSV user import, see Importing users from a CSV file. */
      getCSVHeader: bindOperation(getCSVHeaderOperation),
      /** Issues an access token for machine-to-machine (M2M) authorization. Your app client provides its client ID and secret, and receives an access token that authorizes requests to your resource servers. */
      getClientToken: bindOperation(getClientTokenOperation),
      /** Given a device key, returns information about a remembered device for the current user. For more information about device authentication, see Working with user devices in your user pool. */
      getDevice: bindOperation(getDeviceOperation),
      /** Given a user pool ID and a group name, returns information about the user group. */
      getGroup: bindOperation(getGroupOperation),
      /** Given the identifier of an identity provider (IdP), for example examplecorp, returns information about the user pool configuration for that IdP. For more information about IdPs, see Third-party IdP sign-in. */
      getIdentityProviderByIdentifier: bindOperation(
        getIdentityProviderByIdentifierOperation,
      ),
      /** Given a user pool ID, returns the logging configuration. User pools can export message-delivery error and threat-protection activity logs to external Amazon Web Services services. For more information, see Exporting user pool logs. */
      getLogDeliveryConfiguration: bindOperation(
        getLogDeliveryConfigurationOperation,
      ),
      /** Returns the current provisioned limit for a specific API category. */
      getProvisionedLimit: bindOperation(getProvisionedLimitOperation),
      /** Given a user pool ID, returns the signing certificate for SAML 2.0 federation. */
      getSigningCertificate: bindOperation(getSigningCertificateOperation),
      /** Given a refresh token, issues new ID, access, and optionally refresh tokens for the user who owns the submitted token. This operation issues a new refresh token and invalidates the original refresh token after an optional grace period when refresh token rotation is enabled. If refresh token rotation is disabled, issues new ID and access tokens only. */
      getTokensFromRefreshToken: bindOperation(
        getTokensFromRefreshTokenOperation,
      ),
      /** Given a user pool ID or app client, returns information about classic hosted UI branding that you applied, if any. Returns user-pool level branding information if no app client branding is applied, or if you don't specify an app client ID. Returns an empty object if you haven't applied hosted UI branding to either the client or the user pool. For more information, see Hosted UI (classic) branding. */
      getUICustomization: bindOperation(getUICustomizationOperation),
      /** Gets user attributes and and MFA settings for the currently signed-in user. */
      getUser: bindOperation(getUserOperation),
      /** Given an attribute name, sends a user attribute verification code for the specified attribute name to the currently signed-in user. */
      getUserAttributeVerificationCode: bindOperation(
        getUserAttributeVerificationCodeOperation,
      ),
      /** Lists the authentication options for the currently signed-in user. Returns the following: */
      getUserAuthFactors: bindOperation(getUserAuthFactorsOperation),
      /** Given a user pool ID, returns configuration for sign-in with WebAuthn authenticators and for multi-factor authentication (MFA). This operation describes the following: */
      getUserPoolMfaConfig: bindOperation(getUserPoolMfaConfigOperation),
      /** Invalidates the identity, access, and refresh tokens that Amazon Cognito issued to a user. Call this operation when your user signs out of your app. This results in the following behavior. Success means AWS accepted the request. */
      globalSignOut: bindOperation(globalSignOutOperation),
      /** Declares an authentication flow and initiates sign-in for a user in the Amazon Cognito user directory. Amazon Cognito might respond with an additional challenge or an AuthenticationResult that contains the outcome of a successful authentication. You can't sign in a user with a federated IdP with InitiateAuth. For more information, see Authentication. */
      initiateAuth: bindOperation(initiateAuthOperation),
      /** Lists the devices that Amazon Cognito has registered to the currently signed-in user. For more information about device authentication, see Working with user devices in your user pool. */
      listDevices: bindOperation(listDevicesOperation),
      /** Given a user pool ID, returns user pool groups and their details. This call returns one page. Use listGroupsPages to read subsequent pages. */
      listGroups: bindOperation(listGroupsOperation),
      /** Given a user pool ID, returns information about configured identity providers (IdPs). For more information about IdPs, see Third-party IdP sign-in. This call returns one page. Use listIdentityProvidersPages to read subsequent pages. */
      listIdentityProviders: bindOperation(listIdentityProvidersOperation),
      /** Given a user pool ID, returns all resource servers and their details. For more information about resource servers, see Access control with resource servers. This call returns one page. Use listResourceServersPages to read subsequent pages. */
      listResourceServers: bindOperation(listResourceServersOperation),
      /** Lists the tags that are assigned to an Amazon Cognito user pool. For more information, see Tagging resources. */
      listTagsForResource: bindOperation(listTagsForResourceOperation),
      /** Returns details about all terms documents for the requested user pool. */
      listTerms: bindOperation(listTermsOperation),
      /** Given a user pool ID, returns user import jobs and their details. Import jobs are retained in user pool configuration so that you can stage, stop, start, review, and delete them. For more information about user import, see Importing users from a CSV file. */
      listUserImportJobs: bindOperation(listUserImportJobsOperation),
      /** Lists all client secrets associated with a user pool app client. Returns metadata about the secrets. The response does not include pagination tokens as there are only 2 secrets at any given time and we return both with every ListUserPoolClientSecrets call. For security reasons, the response never reveals the actual secret value in ClientSecretValue. */
      listUserPoolClientSecrets: bindOperation(
        listUserPoolClientSecretsOperation,
      ),
      /** Given a user pool ID, lists app clients. App clients are sets of rules for the access that you want a user pool to grant to one application. For more information, see App clients. This call returns one page. Use listUserPoolClientsPages to read subsequent pages. */
      listUserPoolClients: bindOperation(listUserPoolClientsOperation),
      /** Lists all replicas for a user pool, including both primary and secondary replicas. We recommend using pagination to ensure that the operation returns quickly and successfully. */
      listUserPoolReplicas: bindOperation(listUserPoolReplicasOperation),
      /** Lists user pools and their details in the current Amazon Web Services account. This call returns one page. Use listUserPoolsPages to read subsequent pages. */
      listUserPools: bindOperation(listUserPoolsOperation),
      /** Given a user pool ID, returns a list of users and their basic details in a user pool. This call returns one page. Use listUsersPages to read subsequent pages. */
      listUsers: bindOperation(listUsersOperation),
      /** Given a user pool ID and a group name, returns a list of users in the group. For more information about user pool groups, see Adding groups to a user pool. This call returns one page. Use listUsersInGroupPages to read subsequent pages. */
      listUsersInGroup: bindOperation(listUsersInGroupOperation),
      /** Generates a list of the currently signed-in user's registered passkey, or WebAuthn, credentials. */
      listWebAuthnCredentials: bindOperation(listWebAuthnCredentialsOperation),
      /** Resends the code that confirms a new account for a user who has signed up in your user pool. Amazon Cognito sends confirmation codes to the user attribute in the AutoVerifiedAttributes property of your user pool. When you prompt new users for the confirmation code, include a "Resend code" option that generates a call to this API operation. */
      resendConfirmationCode: bindOperation(resendConfirmationCodeOperation),
      /** Some API operations in a user pool generate a challenge, like a prompt for an MFA code, for device authentication that bypasses MFA, or for a custom authentication challenge. A RespondToAuthChallenge API request provides the answer to that challenge, like a code or a secure remote password (SRP). The parameters of a response to an authentication challenge vary with the type of challenge. */
      respondToAuthChallenge: bindOperation(respondToAuthChallengeOperation),
      /** Revokes all of the access tokens generated by, and at the same time as, the specified refresh token. After a token is revoked, you can't use the revoked token to access Amazon Cognito user APIs, or to authorize access to your resource server. Success means AWS accepted the request. */
      revokeToken: bindOperation(revokeTokenOperation),
      /** Sets up or modifies the logging configuration of a user pool. User pools can export user notification logs and, when threat protection is active, user-activity logs. For more information, see Exporting user pool logs. */
      setLogDeliveryConfiguration: bindOperation(
        setLogDeliveryConfigurationOperation,
      ),
      /** Configures threat protection for a user pool or app client. Sets configuration for the following. */
      setRiskConfiguration: bindOperation(setRiskConfigurationOperation),
      /** Configures UI branding settings for domains with the hosted UI (classic) branding version. Your user pool must have a domain. Configure a domain with . */
      setUICustomization: bindOperation(setUICustomizationOperation),
      /** Set the user's multi-factor authentication (MFA) method preference, including which MFA factors are activated and if any are preferred. Only one factor can be set as preferred. The preferred MFA factor will be used to authenticate a user if multiple factors are activated. If multiple options are activated and no preference is set, a challenge to choose an MFA option will be returned during sign-in. If an MFA type is activated for a user, the user will be prompted for MFA during all sign-in attempts unless device tracking is turned on and the device has been trusted. If you want MFA to be applied selectively based on the assessed risk level of sign-in attempts, deactivate MFA for users and turn on Adaptive Authentication for the user pool. Success means AWS accepted the request. */
      setUserMFAPreference: bindOperation(setUserMFAPreferenceOperation),
      /** Sets user pool multi-factor authentication (MFA) and passkey configuration. For more information about user pool MFA, see Adding MFA. For more information about WebAuthn passkeys see Authentication flows. */
      setUserPoolMfaConfig: bindOperation(setUserPoolMfaConfigOperation),
      /** This action is no longer supported. You can use it to configure only SMS MFA. You can't use it to configure time-based one-time password (TOTP) software token or email MFA. Success means AWS accepted the request. */
      setUserSettings: bindOperation(setUserSettingsOperation),
      /** Registers a user with an app client and requests a user name, password, and user attributes in the user pool. */
      signUp: bindOperation(signUpOperation),
      /** Instructs your user pool to start importing users from a CSV file that contains their usernames and attributes. For more information about importing users from a CSV file, see Importing users from a CSV file. */
      startUserImportJob: bindOperation(startUserImportJobOperation),
      /** Requests credential creation options from your user pool for the currently signed-in user. Returns information about the user pool, the user profile, and authentication requirements. Users must provide this information in their request to enroll your application with their passkey provider. */
      startWebAuthnRegistration: bindOperation(
        startWebAuthnRegistrationOperation,
      ),
      /** Instructs your user pool to stop a running job that's importing users from a CSV file that contains their usernames and attributes. For more information about importing users from a CSV file, see Importing users from a CSV file. */
      stopUserImportJob: bindOperation(stopUserImportJobOperation),
      /** Assigns a set of tags to an Amazon Cognito user pool. A tag is a label that you can use to categorize and manage user pools in different ways, such as by purpose, owner, environment, or other criteria. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation),
      /** Given tag IDs that you previously assigned to a user pool, removes them. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation),
      /** Provides the feedback for an authentication event generated by threat protection features. The user's response indicates that you think that the event either was from a valid user or was an unwanted authentication attempt. This feedback improves the risk evaluation decision for the user pool as part of Amazon Cognito threat protection. To activate this setting, your user pool must be on the Plus tier. Success means AWS accepted the request. */
      updateAuthEventFeedback: bindOperation(updateAuthEventFeedbackOperation),
      /** Updates the status of a the currently signed-in user's device so that it is marked as remembered or not remembered for the purpose of device authentication. Device authentication is a "remember me" mechanism that silently completes sign-in from trusted devices with a device key instead of a user-provided MFA code. This operation changes the status of a device without deleting it, so you can enable it again later. For more information about device authentication, see Working with devices. Success means AWS accepted the request. */
      updateDeviceStatus: bindOperation(updateDeviceStatusOperation),
      /** Given the name of a user pool group, updates any of the properties for precedence, IAM role, or description. For more information about user pool groups, see Adding groups to a user pool. */
      updateGroup: bindOperation(updateGroupOperation),
      /** Modifies the configuration and trust relationship between a third-party identity provider (IdP) and a user pool. Amazon Cognito accepts sign-in with third-party identity providers through managed login and OIDC relying-party libraries. For more information, see Third-party IdP sign-in. */
      updateIdentityProvider: bindOperation(updateIdentityProviderOperation),
      /** Configures the branding settings for a user pool style. This operation is the programmatic option for the configuration of a style in the branding editor. */
      updateManagedLoginBranding: bindOperation(
        updateManagedLoginBrandingOperation,
      ),
      /** Sets the provisioned limit for a specific API category. The value must be between the default limit and your account-level maximum limit in Service Quotas. */
      updateProvisionedLimit: bindOperation(updateProvisionedLimitOperation),
      /** Updates the name and scopes of a resource server. All other fields are read-only. For more information about resource servers, see Access control with resource servers. */
      updateResourceServer: bindOperation(updateResourceServerOperation),
      /** Modifies existing terms documents for the requested app client. When Terms and conditions and Privacy policy documents are configured, the app client displays links to them in the sign-up page of managed login for the app client. */
      updateTerms: bindOperation(updateTermsOperation),
      /** Updates the currently signed-in user's attributes. To delete an attribute from the user, submit the attribute in your API request with a blank value. */
      updateUserAttributes: bindOperation(updateUserAttributesOperation),
      /** Updates the configuration of a user pool. To avoid setting parameters to Amazon Cognito defaults, construct this API request to pass the existing configuration of your user pool, modified to include the changes that you want to make. Success means AWS accepted the request. */
      updateUserPool: bindOperation(updateUserPoolOperation),
      /** Given a user pool app client ID, updates the configuration. To avoid setting parameters to Amazon Cognito defaults, construct this API request to pass the existing configuration of your app client, modified to include the changes that you want to make. */
      updateUserPoolClient: bindOperation(updateUserPoolClientOperation),
      /** A user pool domain hosts managed login, an authorization server and web server for authentication in your application. This operation updates the branding version for user pool domains between 1 for hosted UI (classic) and 2 for managed login. It also updates the SSL certificate for user pool custom domains. */
      updateUserPoolDomain: bindOperation(updateUserPoolDomainOperation),
      /** Updates replica-specific settings for a user pool replica. You can modify the status to activate or deactivate the replica. This request can be made in both primary and secondary regions of the user pool. */
      updateUserPoolReplica: bindOperation(updateUserPoolReplicaOperation),
      /** Registers the current user's time-based one-time password (TOTP) authenticator with a code generated in their authenticator app from a private key that's supplied by your user pool. Marks the user's software token MFA status as "verified" if successful. The request takes an access token or a session string, but not both. */
      verifySoftwareToken: bindOperation(verifySoftwareTokenOperation),
      /** Submits a verification code for a signed-in user who has added or changed a value of an auto-verified attribute. When successful, the user's attribute becomes verified and the attribute email_verified or phone_number_verified becomes true. Success means AWS accepted the request. */
      verifyUserAttribute: bindOperation(verifyUserAttributeOperation),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      adminListGroupsForUserPages: bindOperationPages(
        adminListGroupsForUserOperation,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      adminListUserAuthEventsPages: bindOperationPages(
        adminListUserAuthEventsOperation,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listGroupsPages: bindOperationPages(listGroupsOperation),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listIdentityProvidersPages: bindOperationPages(
        listIdentityProvidersOperation,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listResourceServersPages: bindOperationPages(
        listResourceServersOperation,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listUserPoolClientsPages: bindOperationPages(
        listUserPoolClientsOperation,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listUserPoolsPages: bindOperationPages(listUserPoolsOperation),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listUsersPages: bindOperationPages(listUsersOperation),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listUsersInGroupPages: bindOperationPages(listUsersInGroupOperation),
    };
  },
);
