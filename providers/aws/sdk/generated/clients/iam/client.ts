import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import {
  awsQueryClient as AwsClient,
  awsQueryOperation,
} from "@nomoss/aws-sdk/rest-xml-codecs";
import * as FxEffect from "effect/Effect";
import * as FxSchema from "effect/Schema";
import * as Schemas from "./schemas.js";

export const iamService: AwsServiceDefinition = {
  service: "com.amazonaws.iam#AWSIdentityManagementV20100508",
  version: "2010-05-08",
  protocol: "awsQuery",
  signingName: "iam",
  routes: {
    standard: [
      {
        locations: ["aws"],
        url: "https://iam.amazonaws.com",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1"],
        url: "https://iam.amazonaws.com",
      },
      {
        locations: ["us-gov-west-1"],
        url: "https://iam.us-gov.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://iam.us-gov.amazonaws.com",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["cn-north-1"],
        url: "https://iam.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-cn"],
        url: "https://iam.cn-north-1.amazonaws.com.cn",
        signingRegion: "cn-north-1",
      },
      {
        locations: ["us-iso-east-1"],
        url: "https://iam.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso"],
        url: "https://iam.us-iso-east-1.c2s.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://iam.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-b-global"],
        url: "https://iam.us-isob-east-1.sc2s.sgov.gov",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://iam.us-isof-south-1.csp.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["us-isof-south-1"],
        url: "https://iam.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://iam.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://iam-fips.amazonaws.com",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1"],
        url: "https://iam-fips.amazonaws.com",
      },
      {
        locations: ["us-gov-west-1"],
        url: "https://iam.us-gov.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://iam.us-gov.amazonaws.com",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["cn-north-1"],
        url: "https://iam-fips.amazonaws.com.cn",
      },
      {
        locations: ["aws-cn"],
        url: "https://iam-fips.amazonaws.com.cn",
        signingRegion: "cn-north-1",
      },
      {
        locations: ["us-iso-east-1"],
        url: "https://iam-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso"],
        url: "https://iam-fips.us-iso-east-1.c2s.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://iam-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-b-global"],
        url: "https://iam-fips.us-isob-east-1.sc2s.sgov.gov",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://iam-fips.csp.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["us-isof-south-1"],
        url: "https://iam-fips.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://iam-fips.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws"],
        url: "https://iam.global.api.aws",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1"],
        url: "https://iam.global.api.aws",
      },
      {
        locations: ["us-gov-west-1"],
        url: "https://iam.us-gov.api.aws",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://iam.us-gov.api.aws",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["cn-north-1"],
        url: "https://iam.global.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-cn"],
        url: "https://iam.global.api.amazonwebservices.com.cn",
        signingRegion: "cn-north-1",
      },
      {
        locations: ["us-iso-east-1"],
        url: "https://iam.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso"],
        url: "https://iam.api.aws.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://iam.api.aws.scloud",
      },
      {
        locations: ["aws-iso-b-global"],
        url: "https://iam.api.aws.scloud",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://iam.api.aws.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["us-isof-south-1"],
        url: "https://iam.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://iam.global.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws"],
        url: "https://iam-fips.global.api.aws",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1"],
        url: "https://iam-fips.global.api.aws",
      },
      {
        locations: ["us-gov-west-1"],
        url: "https://iam.us-gov.api.aws",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://iam.us-gov.api.aws",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["cn-north-1"],
        url: "https://iam-fips.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-cn"],
        url: "https://iam-fips.api.amazonwebservices.com.cn",
        signingRegion: "cn-north-1",
      },
      {
        locations: ["us-iso-east-1"],
        url: "https://iam-fips.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso"],
        url: "https://iam-fips.api.aws.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://iam-fips.api.aws.scloud",
      },
      {
        locations: ["aws-iso-b-global"],
        url: "https://iam-fips.api.aws.scloud",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://iam-fips.api.aws.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["us-isof-south-1"],
        url: "https://iam-fips.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://iam-fips.api.amazonwebservices.eu",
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
  xmlNamespace: "https://iam.amazonaws.com/doc/2010-05-08/",
};

const iamErrorConcurrentModificationException = {
  name: "ConcurrentModificationException",
  code: "ConcurrentModification",
  retryable: null,
  schema: Schemas.ConcurrentModificationException,
};

const iamErrorNoSuchEntityException = {
  name: "NoSuchEntityException",
  code: "NoSuchEntity",
  retryable: null,
  schema: Schemas.NoSuchEntityException,
};

const iamErrorServiceFailureException = {
  name: "ServiceFailureException",
  code: "ServiceFailure",
  retryable: null,
  schema: Schemas.ServiceFailureException,
};

const iamErrorEntityAlreadyExistsException = {
  name: "EntityAlreadyExistsException",
  code: "EntityAlreadyExists",
  retryable: null,
  schema: Schemas.EntityAlreadyExistsException,
};

const iamErrorInvalidInputException = {
  name: "InvalidInputException",
  code: "InvalidInput",
  retryable: null,
  schema: Schemas.InvalidInputException,
};

const iamErrorLimitExceededException = {
  name: "LimitExceededException",
  code: "LimitExceeded",
  retryable: null,
  schema: Schemas.LimitExceededException,
};

const iamErrorMalformedPolicyDocumentException = {
  name: "MalformedPolicyDocumentException",
  code: "MalformedPolicyDocument",
  retryable: null,
  schema: Schemas.MalformedPolicyDocumentException,
};

const iamErrorNameConflictException = {
  name: "NameConflictException",
  code: "NameConflict",
  retryable: null,
  schema: Schemas.NameConflictException,
};

const iamErrorRoleModifiedException = {
  name: "RoleModifiedException",
  code: "RoleModified",
  retryable: null,
  schema: Schemas.RoleModifiedException,
};

const iamErrorRoleTemplateDisabledException = {
  name: "RoleTemplateDisabledException",
  code: "RoleTemplateDisabled",
  retryable: null,
  schema: Schemas.RoleTemplateDisabledException,
};

const iamErrorUnmodifiableEntityException = {
  name: "UnmodifiableEntityException",
  code: "UnmodifiableEntity",
  retryable: null,
  schema: Schemas.UnmodifiableEntityException,
};

const iamErrorPolicyNotAttachableException = {
  name: "PolicyNotAttachableException",
  code: "PolicyNotAttachable",
  retryable: null,
  schema: Schemas.PolicyNotAttachableException,
};

const iamErrorEntityTemporarilyUnmodifiableException = {
  name: "EntityTemporarilyUnmodifiableException",
  code: "EntityTemporarilyUnmodifiable",
  retryable: null,
  schema: Schemas.EntityTemporarilyUnmodifiableException,
};

const iamErrorInvalidUserTypeException = {
  name: "InvalidUserTypeException",
  code: "InvalidUserType",
  retryable: null,
  schema: Schemas.InvalidUserTypeException,
};

const iamErrorPasswordPolicyViolationException = {
  name: "PasswordPolicyViolationException",
  code: "PasswordPolicyViolation",
  retryable: null,
  schema: Schemas.PasswordPolicyViolationException,
};

const iamErrorOpenIdIdpCommunicationErrorException = {
  name: "OpenIdIdpCommunicationErrorException",
  code: "OpenIdIdpCommunicationError",
  retryable: null,
  schema: Schemas.OpenIdIdpCommunicationErrorException,
};

const iamErrorServiceNotSupportedException = {
  name: "ServiceNotSupportedException",
  code: "NotSupportedService",
  retryable: null,
  schema: Schemas.ServiceNotSupportedException,
};

const iamErrorDeleteConflictException = {
  name: "DeleteConflictException",
  code: "DeleteConflict",
  retryable: null,
  schema: Schemas.DeleteConflictException,
};

const iamErrorAccountNotManagementOrDelegatedAdministratorException = {
  name: "AccountNotManagementOrDelegatedAdministratorException",
  retryable: null,
  schema: Schemas.AccountNotManagementOrDelegatedAdministratorException,
};

const iamErrorOrganizationNotFoundException = {
  name: "OrganizationNotFoundException",
  retryable: null,
  schema: Schemas.OrganizationNotFoundException,
};

const iamErrorOrganizationNotInAllFeaturesModeException = {
  name: "OrganizationNotInAllFeaturesModeException",
  retryable: null,
  schema: Schemas.OrganizationNotInAllFeaturesModeException,
};

const iamErrorServiceAccessNotEnabledException = {
  name: "ServiceAccessNotEnabledException",
  retryable: null,
  schema: Schemas.ServiceAccessNotEnabledException,
};

const iamErrorFeatureDisabledException = {
  name: "FeatureDisabledException",
  code: "FeatureDisabled",
  retryable: null,
  schema: Schemas.FeatureDisabledException,
};

const iamErrorInvalidAuthenticationCodeException = {
  name: "InvalidAuthenticationCodeException",
  code: "InvalidAuthenticationCode",
  retryable: null,
  schema: Schemas.InvalidAuthenticationCodeException,
};

const iamErrorCallerIsNotManagementAccountException = {
  name: "CallerIsNotManagementAccountException",
  retryable: null,
  schema: Schemas.CallerIsNotManagementAccountException,
};

const iamErrorFeatureEnabledException = {
  name: "FeatureEnabledException",
  code: "FeatureEnabled",
  retryable: null,
  schema: Schemas.FeatureEnabledException,
};

const iamErrorReportGenerationLimitExceededException = {
  name: "ReportGenerationLimitExceededException",
  code: "ReportGenerationLimitExceeded",
  retryable: null,
  schema: Schemas.ReportGenerationLimitExceededException,
};

const iamErrorCredentialReportExpiredException = {
  name: "CredentialReportExpiredException",
  code: "ReportExpired",
  retryable: null,
  schema: Schemas.CredentialReportExpiredException,
};

const iamErrorCredentialReportNotPresentException = {
  name: "CredentialReportNotPresentException",
  code: "ReportNotPresent",
  retryable: null,
  schema: Schemas.CredentialReportNotPresentException,
};

const iamErrorCredentialReportNotReadyException = {
  name: "CredentialReportNotReadyException",
  code: "ReportInProgress",
  retryable: null,
  schema: Schemas.CredentialReportNotReadyException,
};

const iamErrorUnrecognizedPublicKeyEncodingException = {
  name: "UnrecognizedPublicKeyEncodingException",
  code: "UnrecognizedPublicKeyEncoding",
  retryable: null,
  schema: Schemas.UnrecognizedPublicKeyEncodingException,
};

const iamErrorPolicyEvaluationException = {
  name: "PolicyEvaluationException",
  code: "PolicyEvaluation",
  retryable: null,
  schema: Schemas.PolicyEvaluationException,
};

const iamErrorDuplicateSSHPublicKeyException = {
  name: "DuplicateSSHPublicKeyException",
  code: "DuplicateSSHPublicKey",
  retryable: null,
  schema: Schemas.DuplicateSSHPublicKeyException,
};

const iamErrorInvalidPublicKeyException = {
  name: "InvalidPublicKeyException",
  code: "InvalidPublicKey",
  retryable: null,
  schema: Schemas.InvalidPublicKeyException,
};

const iamErrorKeyPairMismatchException = {
  name: "KeyPairMismatchException",
  code: "KeyPairMismatch",
  retryable: null,
  schema: Schemas.KeyPairMismatchException,
};

const iamErrorMalformedCertificateException = {
  name: "MalformedCertificateException",
  code: "MalformedCertificate",
  retryable: null,
  schema: Schemas.MalformedCertificateException,
};

const iamErrorDuplicateCertificateException = {
  name: "DuplicateCertificateException",
  code: "DuplicateCertificate",
  retryable: null,
  schema: Schemas.DuplicateCertificateException,
};

const iamErrorInvalidCertificateException = {
  name: "InvalidCertificateException",
  code: "InvalidCertificate",
  retryable: null,
  schema: Schemas.InvalidCertificateException,
};

const acceptDelegationRequestOperation = () =>
  queryOperation({
    name: "AcceptDelegationRequest",
    input: Schemas.AcceptDelegationRequestRequest,
    output: FxSchema.Void,
    errors: [
      iamErrorConcurrentModificationException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const acquireRoleOperation = () =>
  queryOperation({
    name: "AcquireRole",
    input: Schemas.AcquireRoleRequest,
    output: Schemas.AcquireRoleResponse,
    errors: [
      iamErrorConcurrentModificationException,
      iamErrorEntityAlreadyExistsException,
      iamErrorInvalidInputException,
      iamErrorLimitExceededException,
      iamErrorMalformedPolicyDocumentException,
      iamErrorNameConflictException,
      iamErrorNoSuchEntityException,
      iamErrorRoleModifiedException,
      iamErrorRoleTemplateDisabledException,
      iamErrorServiceFailureException,
    ],
  } as const);

const addClientIDToOpenIDConnectProviderOperation = () =>
  queryOperation({
    name: "AddClientIDToOpenIDConnectProvider",
    input: Schemas.AddClientIDToOpenIDConnectProviderRequest,
    output: FxSchema.Void,
    errors: [
      iamErrorConcurrentModificationException,
      iamErrorInvalidInputException,
      iamErrorLimitExceededException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const addRoleToInstanceProfileOperation = () =>
  queryOperation({
    name: "AddRoleToInstanceProfile",
    input: Schemas.AddRoleToInstanceProfileRequest,
    output: FxSchema.Void,
    errors: [
      iamErrorEntityAlreadyExistsException,
      iamErrorLimitExceededException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
      iamErrorUnmodifiableEntityException,
    ],
  } as const);

const addUserToGroupOperation = () =>
  queryOperation({
    name: "AddUserToGroup",
    input: Schemas.AddUserToGroupRequest,
    output: FxSchema.Void,
    errors: [
      iamErrorLimitExceededException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const associateDelegationRequestOperation = () =>
  queryOperation({
    name: "AssociateDelegationRequest",
    input: Schemas.AssociateDelegationRequestRequest,
    output: FxSchema.Void,
    errors: [
      iamErrorConcurrentModificationException,
      iamErrorInvalidInputException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const attachGroupPolicyOperation = () =>
  queryOperation({
    name: "AttachGroupPolicy",
    input: Schemas.AttachGroupPolicyRequest,
    output: FxSchema.Void,
    errors: [
      iamErrorInvalidInputException,
      iamErrorLimitExceededException,
      iamErrorNoSuchEntityException,
      iamErrorPolicyNotAttachableException,
      iamErrorServiceFailureException,
    ],
  } as const);

const attachRolePolicyOperation = () =>
  queryOperation({
    name: "AttachRolePolicy",
    input: Schemas.AttachRolePolicyRequest,
    output: FxSchema.Void,
    errors: [
      iamErrorInvalidInputException,
      iamErrorLimitExceededException,
      iamErrorNoSuchEntityException,
      iamErrorPolicyNotAttachableException,
      iamErrorServiceFailureException,
      iamErrorUnmodifiableEntityException,
    ],
  } as const);

const attachUserPolicyOperation = () =>
  queryOperation({
    name: "AttachUserPolicy",
    input: Schemas.AttachUserPolicyRequest,
    output: FxSchema.Void,
    errors: [
      iamErrorInvalidInputException,
      iamErrorLimitExceededException,
      iamErrorNoSuchEntityException,
      iamErrorPolicyNotAttachableException,
      iamErrorServiceFailureException,
    ],
  } as const);

const changePasswordOperation = () =>
  queryOperation({
    name: "ChangePassword",
    input: Schemas.ChangePasswordRequest,
    output: FxSchema.Void,
    errors: [
      iamErrorEntityTemporarilyUnmodifiableException,
      iamErrorInvalidUserTypeException,
      iamErrorLimitExceededException,
      iamErrorNoSuchEntityException,
      iamErrorPasswordPolicyViolationException,
      iamErrorServiceFailureException,
    ],
  } as const);

const createAccessKeyOperation = () =>
  queryOperation({
    name: "CreateAccessKey",
    input: Schemas.CreateAccessKeyRequest,
    output: Schemas.CreateAccessKeyResponse,
    errors: [
      iamErrorLimitExceededException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const createAccountAliasOperation = () =>
  queryOperation({
    name: "CreateAccountAlias",
    input: Schemas.CreateAccountAliasRequest,
    output: FxSchema.Void,
    errors: [
      iamErrorConcurrentModificationException,
      iamErrorEntityAlreadyExistsException,
      iamErrorLimitExceededException,
      iamErrorServiceFailureException,
    ],
  } as const);

const createDelegationRequestOperation = () =>
  queryOperation({
    name: "CreateDelegationRequest",
    input: Schemas.CreateDelegationRequestRequest,
    output: Schemas.CreateDelegationRequestResponse,
    errors: [
      iamErrorConcurrentModificationException,
      iamErrorEntityAlreadyExistsException,
      iamErrorInvalidInputException,
      iamErrorLimitExceededException,
      iamErrorServiceFailureException,
    ],
  } as const);

const createGroupOperation = () =>
  queryOperation({
    name: "CreateGroup",
    input: Schemas.CreateGroupRequest,
    output: Schemas.CreateGroupResponse,
    errors: [
      iamErrorEntityAlreadyExistsException,
      iamErrorLimitExceededException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const createInstanceProfileOperation = () =>
  queryOperation({
    name: "CreateInstanceProfile",
    input: Schemas.CreateInstanceProfileRequest,
    output: Schemas.CreateInstanceProfileResponse,
    errors: [
      iamErrorConcurrentModificationException,
      iamErrorEntityAlreadyExistsException,
      iamErrorInvalidInputException,
      iamErrorLimitExceededException,
      iamErrorServiceFailureException,
    ],
  } as const);

const createLoginProfileOperation = () =>
  queryOperation({
    name: "CreateLoginProfile",
    input: Schemas.CreateLoginProfileRequest,
    output: Schemas.CreateLoginProfileResponse,
    errors: [
      iamErrorEntityAlreadyExistsException,
      iamErrorLimitExceededException,
      iamErrorNoSuchEntityException,
      iamErrorPasswordPolicyViolationException,
      iamErrorServiceFailureException,
    ],
  } as const);

const createOpenIDConnectProviderOperation = () =>
  queryOperation({
    name: "CreateOpenIDConnectProvider",
    input: Schemas.CreateOpenIDConnectProviderRequest,
    output: Schemas.CreateOpenIDConnectProviderResponse,
    errors: [
      iamErrorConcurrentModificationException,
      iamErrorEntityAlreadyExistsException,
      iamErrorInvalidInputException,
      iamErrorLimitExceededException,
      iamErrorOpenIdIdpCommunicationErrorException,
      iamErrorServiceFailureException,
    ],
  } as const);

const createPolicyOperation = () =>
  queryOperation({
    name: "CreatePolicy",
    input: Schemas.CreatePolicyRequest,
    output: Schemas.CreatePolicyResponse,
    errors: [
      iamErrorConcurrentModificationException,
      iamErrorEntityAlreadyExistsException,
      iamErrorInvalidInputException,
      iamErrorLimitExceededException,
      iamErrorMalformedPolicyDocumentException,
      iamErrorServiceFailureException,
    ],
  } as const);

const createPolicyVersionOperation = () =>
  queryOperation({
    name: "CreatePolicyVersion",
    input: Schemas.CreatePolicyVersionRequest,
    output: Schemas.CreatePolicyVersionResponse,
    errors: [
      iamErrorInvalidInputException,
      iamErrorLimitExceededException,
      iamErrorMalformedPolicyDocumentException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const createRoleOperation = () =>
  queryOperation({
    name: "CreateRole",
    input: Schemas.CreateRoleRequest,
    output: Schemas.CreateRoleResponse,
    errors: [
      iamErrorConcurrentModificationException,
      iamErrorEntityAlreadyExistsException,
      iamErrorInvalidInputException,
      iamErrorLimitExceededException,
      iamErrorMalformedPolicyDocumentException,
      iamErrorServiceFailureException,
    ],
  } as const);

const createSAMLProviderOperation = () =>
  queryOperation({
    name: "CreateSAMLProvider",
    input: Schemas.CreateSAMLProviderRequest,
    output: Schemas.CreateSAMLProviderResponse,
    errors: [
      iamErrorConcurrentModificationException,
      iamErrorEntityAlreadyExistsException,
      iamErrorInvalidInputException,
      iamErrorLimitExceededException,
      iamErrorServiceFailureException,
    ],
  } as const);

const createServiceLinkedRoleOperation = () =>
  queryOperation({
    name: "CreateServiceLinkedRole",
    input: Schemas.CreateServiceLinkedRoleRequest,
    output: Schemas.CreateServiceLinkedRoleResponse,
    errors: [
      iamErrorInvalidInputException,
      iamErrorLimitExceededException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const createServiceSpecificCredentialOperation = () =>
  queryOperation({
    name: "CreateServiceSpecificCredential",
    input: Schemas.CreateServiceSpecificCredentialRequest,
    output: Schemas.CreateServiceSpecificCredentialResponse,
    errors: [
      iamErrorLimitExceededException,
      iamErrorNoSuchEntityException,
      iamErrorServiceNotSupportedException,
    ],
  } as const);

const createUserOperation = () =>
  queryOperation({
    name: "CreateUser",
    input: Schemas.CreateUserRequest,
    output: Schemas.CreateUserResponse,
    errors: [
      iamErrorConcurrentModificationException,
      iamErrorEntityAlreadyExistsException,
      iamErrorInvalidInputException,
      iamErrorLimitExceededException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const createVirtualMFADeviceOperation = () =>
  queryOperation({
    name: "CreateVirtualMFADevice",
    input: Schemas.CreateVirtualMFADeviceRequest,
    output: Schemas.CreateVirtualMFADeviceResponse,
    errors: [
      iamErrorConcurrentModificationException,
      iamErrorEntityAlreadyExistsException,
      iamErrorInvalidInputException,
      iamErrorLimitExceededException,
      iamErrorServiceFailureException,
    ],
  } as const);

const deactivateMFADeviceOperation = () =>
  queryOperation({
    name: "DeactivateMFADevice",
    input: Schemas.DeactivateMFADeviceRequest,
    output: FxSchema.Void,
    errors: [
      iamErrorConcurrentModificationException,
      iamErrorEntityTemporarilyUnmodifiableException,
      iamErrorLimitExceededException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const deleteAccessKeyOperation = () =>
  queryOperation({
    name: "DeleteAccessKey",
    input: Schemas.DeleteAccessKeyRequest,
    output: FxSchema.Void,
    errors: [
      iamErrorLimitExceededException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const deleteAccountAliasOperation = () =>
  queryOperation({
    name: "DeleteAccountAlias",
    input: Schemas.DeleteAccountAliasRequest,
    output: FxSchema.Void,
    errors: [
      iamErrorConcurrentModificationException,
      iamErrorLimitExceededException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const deleteAccountPasswordPolicyOperation = () =>
  queryOperation({
    name: "DeleteAccountPasswordPolicy",
    input: Schemas.Unit,
    output: FxSchema.Void,
    errors: [
      iamErrorLimitExceededException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const deleteGroupOperation = () =>
  queryOperation({
    name: "DeleteGroup",
    input: Schemas.DeleteGroupRequest,
    output: FxSchema.Void,
    errors: [
      iamErrorDeleteConflictException,
      iamErrorLimitExceededException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const deleteGroupPolicyOperation = () =>
  queryOperation({
    name: "DeleteGroupPolicy",
    input: Schemas.DeleteGroupPolicyRequest,
    output: FxSchema.Void,
    errors: [
      iamErrorLimitExceededException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const deleteInstanceProfileOperation = () =>
  queryOperation({
    name: "DeleteInstanceProfile",
    input: Schemas.DeleteInstanceProfileRequest,
    output: FxSchema.Void,
    errors: [
      iamErrorDeleteConflictException,
      iamErrorLimitExceededException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const deleteLoginProfileOperation = () =>
  queryOperation({
    name: "DeleteLoginProfile",
    input: Schemas.DeleteLoginProfileRequest,
    output: FxSchema.Void,
    errors: [
      iamErrorEntityTemporarilyUnmodifiableException,
      iamErrorLimitExceededException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const deleteOpenIDConnectProviderOperation = () =>
  queryOperation({
    name: "DeleteOpenIDConnectProvider",
    input: Schemas.DeleteOpenIDConnectProviderRequest,
    output: FxSchema.Void,
    errors: [
      iamErrorInvalidInputException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const deletePolicyOperation = () =>
  queryOperation({
    name: "DeletePolicy",
    input: Schemas.DeletePolicyRequest,
    output: FxSchema.Void,
    errors: [
      iamErrorDeleteConflictException,
      iamErrorInvalidInputException,
      iamErrorLimitExceededException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const deletePolicyVersionOperation = () =>
  queryOperation({
    name: "DeletePolicyVersion",
    input: Schemas.DeletePolicyVersionRequest,
    output: FxSchema.Void,
    errors: [
      iamErrorDeleteConflictException,
      iamErrorInvalidInputException,
      iamErrorLimitExceededException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const deleteRoleOperation = () =>
  queryOperation({
    name: "DeleteRole",
    input: Schemas.DeleteRoleRequest,
    output: FxSchema.Void,
    errors: [
      iamErrorConcurrentModificationException,
      iamErrorDeleteConflictException,
      iamErrorLimitExceededException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
      iamErrorUnmodifiableEntityException,
    ],
  } as const);

const deleteRolePermissionsBoundaryOperation = () =>
  queryOperation({
    name: "DeleteRolePermissionsBoundary",
    input: Schemas.DeleteRolePermissionsBoundaryRequest,
    output: FxSchema.Void,
    errors: [
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
      iamErrorUnmodifiableEntityException,
    ],
  } as const);

const deleteRolePolicyOperation = () =>
  queryOperation({
    name: "DeleteRolePolicy",
    input: Schemas.DeleteRolePolicyRequest,
    output: FxSchema.Void,
    errors: [
      iamErrorLimitExceededException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
      iamErrorUnmodifiableEntityException,
    ],
  } as const);

const deleteSAMLProviderOperation = () =>
  queryOperation({
    name: "DeleteSAMLProvider",
    input: Schemas.DeleteSAMLProviderRequest,
    output: FxSchema.Void,
    errors: [
      iamErrorInvalidInputException,
      iamErrorLimitExceededException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const deleteSSHPublicKeyOperation = () =>
  queryOperation({
    name: "DeleteSSHPublicKey",
    input: Schemas.DeleteSSHPublicKeyRequest,
    output: FxSchema.Void,
    errors: [iamErrorNoSuchEntityException],
  } as const);

const deleteServerCertificateOperation = () =>
  queryOperation({
    name: "DeleteServerCertificate",
    input: Schemas.DeleteServerCertificateRequest,
    output: FxSchema.Void,
    errors: [
      iamErrorDeleteConflictException,
      iamErrorLimitExceededException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const deleteServiceLinkedRoleOperation = () =>
  queryOperation({
    name: "DeleteServiceLinkedRole",
    input: Schemas.DeleteServiceLinkedRoleRequest,
    output: Schemas.DeleteServiceLinkedRoleResponse,
    errors: [
      iamErrorLimitExceededException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const deleteServiceSpecificCredentialOperation = () =>
  queryOperation({
    name: "DeleteServiceSpecificCredential",
    input: Schemas.DeleteServiceSpecificCredentialRequest,
    output: FxSchema.Void,
    errors: [iamErrorNoSuchEntityException],
  } as const);

const deleteSigningCertificateOperation = () =>
  queryOperation({
    name: "DeleteSigningCertificate",
    input: Schemas.DeleteSigningCertificateRequest,
    output: FxSchema.Void,
    errors: [
      iamErrorConcurrentModificationException,
      iamErrorLimitExceededException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const deleteUserOperation = () =>
  queryOperation({
    name: "DeleteUser",
    input: Schemas.DeleteUserRequest,
    output: FxSchema.Void,
    errors: [
      iamErrorConcurrentModificationException,
      iamErrorDeleteConflictException,
      iamErrorLimitExceededException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const deleteUserPermissionsBoundaryOperation = () =>
  queryOperation({
    name: "DeleteUserPermissionsBoundary",
    input: Schemas.DeleteUserPermissionsBoundaryRequest,
    output: FxSchema.Void,
    errors: [iamErrorNoSuchEntityException, iamErrorServiceFailureException],
  } as const);

const deleteUserPolicyOperation = () =>
  queryOperation({
    name: "DeleteUserPolicy",
    input: Schemas.DeleteUserPolicyRequest,
    output: FxSchema.Void,
    errors: [
      iamErrorLimitExceededException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const deleteVirtualMFADeviceOperation = () =>
  queryOperation({
    name: "DeleteVirtualMFADevice",
    input: Schemas.DeleteVirtualMFADeviceRequest,
    output: FxSchema.Void,
    errors: [
      iamErrorConcurrentModificationException,
      iamErrorDeleteConflictException,
      iamErrorLimitExceededException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const detachGroupPolicyOperation = () =>
  queryOperation({
    name: "DetachGroupPolicy",
    input: Schemas.DetachGroupPolicyRequest,
    output: FxSchema.Void,
    errors: [
      iamErrorInvalidInputException,
      iamErrorLimitExceededException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const detachRolePolicyOperation = () =>
  queryOperation({
    name: "DetachRolePolicy",
    input: Schemas.DetachRolePolicyRequest,
    output: FxSchema.Void,
    errors: [
      iamErrorInvalidInputException,
      iamErrorLimitExceededException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
      iamErrorUnmodifiableEntityException,
    ],
  } as const);

const detachUserPolicyOperation = () =>
  queryOperation({
    name: "DetachUserPolicy",
    input: Schemas.DetachUserPolicyRequest,
    output: FxSchema.Void,
    errors: [
      iamErrorInvalidInputException,
      iamErrorLimitExceededException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const disableOrganizationsRootCredentialsManagementOperation = () =>
  queryOperation({
    name: "DisableOrganizationsRootCredentialsManagement",
    input: Schemas.DisableOrganizationsRootCredentialsManagementRequest,
    output: Schemas.DisableOrganizationsRootCredentialsManagementResponse,
    errors: [
      iamErrorAccountNotManagementOrDelegatedAdministratorException,
      iamErrorOrganizationNotFoundException,
      iamErrorOrganizationNotInAllFeaturesModeException,
      iamErrorServiceAccessNotEnabledException,
    ],
  } as const);

const disableOrganizationsRootSessionsOperation = () =>
  queryOperation({
    name: "DisableOrganizationsRootSessions",
    input: Schemas.DisableOrganizationsRootSessionsRequest,
    output: Schemas.DisableOrganizationsRootSessionsResponse,
    errors: [
      iamErrorAccountNotManagementOrDelegatedAdministratorException,
      iamErrorOrganizationNotFoundException,
      iamErrorOrganizationNotInAllFeaturesModeException,
      iamErrorServiceAccessNotEnabledException,
    ],
  } as const);

const disableOutboundWebIdentityFederationOperation = () =>
  queryOperation({
    name: "DisableOutboundWebIdentityFederation",
    input: Schemas.Unit,
    output: FxSchema.Void,
    errors: [iamErrorFeatureDisabledException],
  } as const);

const enableMFADeviceOperation = () =>
  queryOperation({
    name: "EnableMFADevice",
    input: Schemas.EnableMFADeviceRequest,
    output: FxSchema.Void,
    errors: [
      iamErrorConcurrentModificationException,
      iamErrorEntityAlreadyExistsException,
      iamErrorEntityTemporarilyUnmodifiableException,
      iamErrorInvalidAuthenticationCodeException,
      iamErrorLimitExceededException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const enableOrganizationsRootCredentialsManagementOperation = () =>
  queryOperation({
    name: "EnableOrganizationsRootCredentialsManagement",
    input: Schemas.EnableOrganizationsRootCredentialsManagementRequest,
    output: Schemas.EnableOrganizationsRootCredentialsManagementResponse,
    errors: [
      iamErrorAccountNotManagementOrDelegatedAdministratorException,
      iamErrorCallerIsNotManagementAccountException,
      iamErrorOrganizationNotFoundException,
      iamErrorOrganizationNotInAllFeaturesModeException,
      iamErrorServiceAccessNotEnabledException,
    ],
  } as const);

const enableOrganizationsRootSessionsOperation = () =>
  queryOperation({
    name: "EnableOrganizationsRootSessions",
    input: Schemas.EnableOrganizationsRootSessionsRequest,
    output: Schemas.EnableOrganizationsRootSessionsResponse,
    errors: [
      iamErrorAccountNotManagementOrDelegatedAdministratorException,
      iamErrorCallerIsNotManagementAccountException,
      iamErrorOrganizationNotFoundException,
      iamErrorOrganizationNotInAllFeaturesModeException,
      iamErrorServiceAccessNotEnabledException,
    ],
  } as const);

const enableOutboundWebIdentityFederationOperation = () =>
  queryOperation({
    name: "EnableOutboundWebIdentityFederation",
    input: Schemas.Unit,
    output: Schemas.EnableOutboundWebIdentityFederationResponse,
    errors: [iamErrorFeatureEnabledException],
  } as const);

const generateCredentialReportOperation = () =>
  queryOperation({
    name: "GenerateCredentialReport",
    input: Schemas.Unit,
    output: Schemas.GenerateCredentialReportResponse,
    errors: [iamErrorLimitExceededException, iamErrorServiceFailureException],
  } as const);

const generateOrganizationsAccessReportOperation = () =>
  queryOperation({
    name: "GenerateOrganizationsAccessReport",
    input: Schemas.GenerateOrganizationsAccessReportRequest,
    output: Schemas.GenerateOrganizationsAccessReportResponse,
    errors: [iamErrorReportGenerationLimitExceededException],
  } as const);

const generateServiceLastAccessedDetailsOperation = () =>
  queryOperation({
    name: "GenerateServiceLastAccessedDetails",
    input: Schemas.GenerateServiceLastAccessedDetailsRequest,
    output: Schemas.GenerateServiceLastAccessedDetailsResponse,
    errors: [iamErrorInvalidInputException, iamErrorNoSuchEntityException],
  } as const);

const getAccessKeyLastUsedOperation = () =>
  queryOperation({
    name: "GetAccessKeyLastUsed",
    input: Schemas.GetAccessKeyLastUsedRequest,
    output: Schemas.GetAccessKeyLastUsedResponse,
    errors: [],
  } as const);

const getAccountAuthorizationDetailsOperation = () =>
  queryOperation({
    name: "GetAccountAuthorizationDetails",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas.GetAccountAuthorizationDetailsRequest,
    output: Schemas.GetAccountAuthorizationDetailsResponse,
    errors: [iamErrorServiceFailureException],
  } as const);

const getAccountPasswordPolicyOperation = () =>
  queryOperation({
    name: "GetAccountPasswordPolicy",
    input: Schemas.Unit,
    output: Schemas.GetAccountPasswordPolicyResponse,
    errors: [iamErrorNoSuchEntityException, iamErrorServiceFailureException],
  } as const);

const getAccountPropertiesOperation = () =>
  queryOperation({
    name: "GetAccountProperties",
    input: Schemas.GetAccountPropertiesRequest,
    output: Schemas.GetAccountPropertiesResponse,
    errors: [iamErrorInvalidInputException, iamErrorServiceFailureException],
  } as const);

const getAccountSummaryOperation = () =>
  queryOperation({
    name: "GetAccountSummary",
    input: Schemas.Unit,
    output: Schemas.GetAccountSummaryResponse,
    errors: [iamErrorServiceFailureException],
  } as const);

const getContextKeysForCustomPolicyOperation = () =>
  queryOperation({
    name: "GetContextKeysForCustomPolicy",
    input: Schemas.GetContextKeysForCustomPolicyRequest,
    output: Schemas.GetContextKeysForPolicyResponse,
    errors: [iamErrorInvalidInputException],
  } as const);

const getContextKeysForPrincipalPolicyOperation = () =>
  queryOperation({
    name: "GetContextKeysForPrincipalPolicy",
    input: Schemas.GetContextKeysForPrincipalPolicyRequest,
    output: Schemas.GetContextKeysForPolicyResponse,
    errors: [iamErrorInvalidInputException, iamErrorNoSuchEntityException],
  } as const);

const getCredentialReportOperation = () =>
  queryOperation({
    name: "GetCredentialReport",
    input: Schemas.Unit,
    output: Schemas.GetCredentialReportResponse,
    errors: [
      iamErrorCredentialReportExpiredException,
      iamErrorCredentialReportNotPresentException,
      iamErrorCredentialReportNotReadyException,
      iamErrorServiceFailureException,
    ],
  } as const);

const getDelegationRequestOperation = () =>
  queryOperation({
    name: "GetDelegationRequest",
    input: Schemas.GetDelegationRequestRequest,
    output: Schemas.GetDelegationRequestResponse,
    errors: [iamErrorNoSuchEntityException, iamErrorServiceFailureException],
  } as const);

const getGroupOperation = () =>
  queryOperation({
    name: "GetGroup",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas.GetGroupRequest,
    output: Schemas.GetGroupResponse,
    errors: [iamErrorNoSuchEntityException, iamErrorServiceFailureException],
  } as const);

const getGroupPolicyOperation = () =>
  queryOperation({
    name: "GetGroupPolicy",
    input: Schemas.GetGroupPolicyRequest,
    output: Schemas.GetGroupPolicyResponse,
    errors: [iamErrorNoSuchEntityException, iamErrorServiceFailureException],
  } as const);

const getHumanReadableSummaryOperation = () =>
  queryOperation({
    name: "GetHumanReadableSummary",
    input: Schemas.GetHumanReadableSummaryRequest,
    output: Schemas.GetHumanReadableSummaryResponse,
    errors: [
      iamErrorInvalidInputException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const getInstanceProfileOperation = () =>
  queryOperation({
    name: "GetInstanceProfile",
    input: Schemas.GetInstanceProfileRequest,
    output: Schemas.GetInstanceProfileResponse,
    errors: [iamErrorNoSuchEntityException, iamErrorServiceFailureException],
  } as const);

const getLoginProfileOperation = () =>
  queryOperation({
    name: "GetLoginProfile",
    input: Schemas.GetLoginProfileRequest,
    output: Schemas.GetLoginProfileResponse,
    errors: [iamErrorNoSuchEntityException, iamErrorServiceFailureException],
  } as const);

const getMFADeviceOperation = () =>
  queryOperation({
    name: "GetMFADevice",
    input: Schemas.GetMFADeviceRequest,
    output: Schemas.GetMFADeviceResponse,
    errors: [iamErrorNoSuchEntityException, iamErrorServiceFailureException],
  } as const);

const getOpenIDConnectProviderOperation = () =>
  queryOperation({
    name: "GetOpenIDConnectProvider",
    input: Schemas.GetOpenIDConnectProviderRequest,
    output: Schemas.GetOpenIDConnectProviderResponse,
    errors: [
      iamErrorInvalidInputException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const getOrganizationsAccessReportOperation = () =>
  queryOperation({
    name: "GetOrganizationsAccessReport",
    input: Schemas.GetOrganizationsAccessReportRequest,
    output: Schemas.GetOrganizationsAccessReportResponse,
    errors: [iamErrorNoSuchEntityException],
  } as const);

const getOutboundWebIdentityFederationInfoOperation = () =>
  queryOperation({
    name: "GetOutboundWebIdentityFederationInfo",
    input: Schemas.Unit,
    output: Schemas.GetOutboundWebIdentityFederationInfoResponse,
    errors: [iamErrorFeatureDisabledException],
  } as const);

const getPolicyOperation = () =>
  queryOperation({
    name: "GetPolicy",
    input: Schemas.GetPolicyRequest,
    output: Schemas.GetPolicyResponse,
    errors: [
      iamErrorInvalidInputException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const getPolicyVersionOperation = () =>
  queryOperation({
    name: "GetPolicyVersion",
    input: Schemas.GetPolicyVersionRequest,
    output: Schemas.GetPolicyVersionResponse,
    errors: [
      iamErrorInvalidInputException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const getRoleOperation = () =>
  queryOperation({
    name: "GetRole",
    input: Schemas.GetRoleRequest,
    output: Schemas.GetRoleResponse,
    errors: [iamErrorNoSuchEntityException, iamErrorServiceFailureException],
  } as const);

const getRolePolicyOperation = () =>
  queryOperation({
    name: "GetRolePolicy",
    input: Schemas.GetRolePolicyRequest,
    output: Schemas.GetRolePolicyResponse,
    errors: [iamErrorNoSuchEntityException, iamErrorServiceFailureException],
  } as const);

const getRoleTemplateVersionOperation = () =>
  queryOperation({
    name: "GetRoleTemplateVersion",
    input: Schemas.GetRoleTemplateVersionRequest,
    output: Schemas.GetRoleTemplateVersionResponse,
    errors: [
      iamErrorInvalidInputException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const getSAMLProviderOperation = () =>
  queryOperation({
    name: "GetSAMLProvider",
    input: Schemas.GetSAMLProviderRequest,
    output: Schemas.GetSAMLProviderResponse,
    errors: [
      iamErrorInvalidInputException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const getSSHPublicKeyOperation = () =>
  queryOperation({
    name: "GetSSHPublicKey",
    input: Schemas.GetSSHPublicKeyRequest,
    output: Schemas.GetSSHPublicKeyResponse,
    errors: [
      iamErrorNoSuchEntityException,
      iamErrorUnrecognizedPublicKeyEncodingException,
    ],
  } as const);

const getServerCertificateOperation = () =>
  queryOperation({
    name: "GetServerCertificate",
    input: Schemas.GetServerCertificateRequest,
    output: Schemas.GetServerCertificateResponse,
    errors: [iamErrorNoSuchEntityException, iamErrorServiceFailureException],
  } as const);

const getServiceLastAccessedDetailsOperation = () =>
  queryOperation({
    name: "GetServiceLastAccessedDetails",
    input: Schemas.GetServiceLastAccessedDetailsRequest,
    output: Schemas.GetServiceLastAccessedDetailsResponse,
    errors: [iamErrorInvalidInputException, iamErrorNoSuchEntityException],
  } as const);

const getServiceLastAccessedDetailsWithEntitiesOperation = () =>
  queryOperation({
    name: "GetServiceLastAccessedDetailsWithEntities",
    input: Schemas.GetServiceLastAccessedDetailsWithEntitiesRequest,
    output: Schemas.GetServiceLastAccessedDetailsWithEntitiesResponse,
    errors: [iamErrorInvalidInputException, iamErrorNoSuchEntityException],
  } as const);

const getServiceLinkedRoleDeletionStatusOperation = () =>
  queryOperation({
    name: "GetServiceLinkedRoleDeletionStatus",
    input: Schemas.GetServiceLinkedRoleDeletionStatusRequest,
    output: Schemas.GetServiceLinkedRoleDeletionStatusResponse,
    errors: [
      iamErrorInvalidInputException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const getUserOperation = () =>
  queryOperation({
    name: "GetUser",
    input: Schemas.GetUserRequest,
    output: Schemas.GetUserResponse,
    errors: [iamErrorNoSuchEntityException, iamErrorServiceFailureException],
  } as const);

const getUserPolicyOperation = () =>
  queryOperation({
    name: "GetUserPolicy",
    input: Schemas.GetUserPolicyRequest,
    output: Schemas.GetUserPolicyResponse,
    errors: [iamErrorNoSuchEntityException, iamErrorServiceFailureException],
  } as const);

const listAccessKeysOperation = () =>
  queryOperation({
    name: "ListAccessKeys",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas.ListAccessKeysRequest,
    output: Schemas.ListAccessKeysResponse,
    errors: [iamErrorNoSuchEntityException, iamErrorServiceFailureException],
  } as const);

const listAccountAliasesOperation = () =>
  queryOperation({
    name: "ListAccountAliases",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas.ListAccountAliasesRequest,
    output: Schemas.ListAccountAliasesResponse,
    errors: [iamErrorServiceFailureException],
  } as const);

const listAttachedGroupPoliciesOperation = () =>
  queryOperation({
    name: "ListAttachedGroupPolicies",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas.ListAttachedGroupPoliciesRequest,
    output: Schemas.ListAttachedGroupPoliciesResponse,
    errors: [
      iamErrorInvalidInputException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const listAttachedRolePoliciesOperation = () =>
  queryOperation({
    name: "ListAttachedRolePolicies",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas.ListAttachedRolePoliciesRequest,
    output: Schemas.ListAttachedRolePoliciesResponse,
    errors: [
      iamErrorInvalidInputException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const listAttachedUserPoliciesOperation = () =>
  queryOperation({
    name: "ListAttachedUserPolicies",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas.ListAttachedUserPoliciesRequest,
    output: Schemas.ListAttachedUserPoliciesResponse,
    errors: [
      iamErrorInvalidInputException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const listDelegationRequestsOperation = () =>
  queryOperation({
    name: "ListDelegationRequests",
    input: Schemas.ListDelegationRequestsRequest,
    output: Schemas.ListDelegationRequestsResponse,
    errors: [
      iamErrorInvalidInputException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const listEntitiesForPolicyOperation = () =>
  queryOperation({
    name: "ListEntitiesForPolicy",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas.ListEntitiesForPolicyRequest,
    output: Schemas.ListEntitiesForPolicyResponse,
    errors: [
      iamErrorInvalidInputException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const listGroupPoliciesOperation = () =>
  queryOperation({
    name: "ListGroupPolicies",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas.ListGroupPoliciesRequest,
    output: Schemas.ListGroupPoliciesResponse,
    errors: [iamErrorNoSuchEntityException, iamErrorServiceFailureException],
  } as const);

const listGroupsOperation = () =>
  queryOperation({
    name: "ListGroups",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas.ListGroupsRequest,
    output: Schemas.ListGroupsResponse,
    errors: [iamErrorServiceFailureException],
  } as const);

const listGroupsForUserOperation = () =>
  queryOperation({
    name: "ListGroupsForUser",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas.ListGroupsForUserRequest,
    output: Schemas.ListGroupsForUserResponse,
    errors: [iamErrorNoSuchEntityException, iamErrorServiceFailureException],
  } as const);

const listInstanceProfileTagsOperation = () =>
  queryOperation({
    name: "ListInstanceProfileTags",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas.ListInstanceProfileTagsRequest,
    output: Schemas.ListInstanceProfileTagsResponse,
    errors: [iamErrorNoSuchEntityException, iamErrorServiceFailureException],
  } as const);

const listInstanceProfilesOperation = () =>
  queryOperation({
    name: "ListInstanceProfiles",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas.ListInstanceProfilesRequest,
    output: Schemas.ListInstanceProfilesResponse,
    errors: [iamErrorServiceFailureException],
  } as const);

const listInstanceProfilesForRoleOperation = () =>
  queryOperation({
    name: "ListInstanceProfilesForRole",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas.ListInstanceProfilesForRoleRequest,
    output: Schemas.ListInstanceProfilesForRoleResponse,
    errors: [iamErrorNoSuchEntityException, iamErrorServiceFailureException],
  } as const);

const listMFADeviceTagsOperation = () =>
  queryOperation({
    name: "ListMFADeviceTags",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas.ListMFADeviceTagsRequest,
    output: Schemas.ListMFADeviceTagsResponse,
    errors: [
      iamErrorInvalidInputException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const listMFADevicesOperation = () =>
  queryOperation({
    name: "ListMFADevices",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas.ListMFADevicesRequest,
    output: Schemas.ListMFADevicesResponse,
    errors: [iamErrorNoSuchEntityException, iamErrorServiceFailureException],
  } as const);

const listOpenIDConnectProviderTagsOperation = () =>
  queryOperation({
    name: "ListOpenIDConnectProviderTags",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas.ListOpenIDConnectProviderTagsRequest,
    output: Schemas.ListOpenIDConnectProviderTagsResponse,
    errors: [
      iamErrorInvalidInputException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const listOpenIDConnectProvidersOperation = () =>
  queryOperation({
    name: "ListOpenIDConnectProviders",
    input: Schemas.ListOpenIDConnectProvidersRequest,
    output: Schemas.ListOpenIDConnectProvidersResponse,
    errors: [iamErrorServiceFailureException],
  } as const);

const listOrganizationsFeaturesOperation = () =>
  queryOperation({
    name: "ListOrganizationsFeatures",
    input: Schemas.ListOrganizationsFeaturesRequest,
    output: Schemas.ListOrganizationsFeaturesResponse,
    errors: [
      iamErrorAccountNotManagementOrDelegatedAdministratorException,
      iamErrorOrganizationNotFoundException,
      iamErrorOrganizationNotInAllFeaturesModeException,
      iamErrorServiceAccessNotEnabledException,
    ],
  } as const);

const listPoliciesOperation = () =>
  queryOperation({
    name: "ListPolicies",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas.ListPoliciesRequest,
    output: Schemas.ListPoliciesResponse,
    errors: [iamErrorServiceFailureException],
  } as const);

const listPoliciesGrantingServiceAccessOperation = () =>
  queryOperation({
    name: "ListPoliciesGrantingServiceAccess",
    input: Schemas.ListPoliciesGrantingServiceAccessRequest,
    output: Schemas.ListPoliciesGrantingServiceAccessResponse,
    errors: [iamErrorInvalidInputException, iamErrorNoSuchEntityException],
  } as const);

const listPolicyTagsOperation = () =>
  queryOperation({
    name: "ListPolicyTags",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas.ListPolicyTagsRequest,
    output: Schemas.ListPolicyTagsResponse,
    errors: [
      iamErrorInvalidInputException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const listPolicyVersionsOperation = () =>
  queryOperation({
    name: "ListPolicyVersions",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas.ListPolicyVersionsRequest,
    output: Schemas.ListPolicyVersionsResponse,
    errors: [
      iamErrorInvalidInputException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const listRolePoliciesOperation = () =>
  queryOperation({
    name: "ListRolePolicies",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas.ListRolePoliciesRequest,
    output: Schemas.ListRolePoliciesResponse,
    errors: [iamErrorNoSuchEntityException, iamErrorServiceFailureException],
  } as const);

const listRoleTagsOperation = () =>
  queryOperation({
    name: "ListRoleTags",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas.ListRoleTagsRequest,
    output: Schemas.ListRoleTagsResponse,
    errors: [iamErrorNoSuchEntityException, iamErrorServiceFailureException],
  } as const);

const listRolesOperation = () =>
  queryOperation({
    name: "ListRoles",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas.ListRolesRequest,
    output: Schemas.ListRolesResponse,
    errors: [iamErrorServiceFailureException],
  } as const);

const listSAMLProviderTagsOperation = () =>
  queryOperation({
    name: "ListSAMLProviderTags",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas.ListSAMLProviderTagsRequest,
    output: Schemas.ListSAMLProviderTagsResponse,
    errors: [
      iamErrorInvalidInputException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const listSAMLProvidersOperation = () =>
  queryOperation({
    name: "ListSAMLProviders",
    input: Schemas.ListSAMLProvidersRequest,
    output: Schemas.ListSAMLProvidersResponse,
    errors: [iamErrorServiceFailureException],
  } as const);

const listSSHPublicKeysOperation = () =>
  queryOperation({
    name: "ListSSHPublicKeys",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas.ListSSHPublicKeysRequest,
    output: Schemas.ListSSHPublicKeysResponse,
    errors: [iamErrorNoSuchEntityException],
  } as const);

const listServerCertificateTagsOperation = () =>
  queryOperation({
    name: "ListServerCertificateTags",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas.ListServerCertificateTagsRequest,
    output: Schemas.ListServerCertificateTagsResponse,
    errors: [iamErrorNoSuchEntityException, iamErrorServiceFailureException],
  } as const);

const listServerCertificatesOperation = () =>
  queryOperation({
    name: "ListServerCertificates",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas.ListServerCertificatesRequest,
    output: Schemas.ListServerCertificatesResponse,
    errors: [iamErrorServiceFailureException],
  } as const);

const listServiceSpecificCredentialsOperation = () =>
  queryOperation({
    name: "ListServiceSpecificCredentials",
    input: Schemas.ListServiceSpecificCredentialsRequest,
    output: Schemas.ListServiceSpecificCredentialsResponse,
    errors: [
      iamErrorNoSuchEntityException,
      iamErrorServiceNotSupportedException,
    ],
  } as const);

const listSigningCertificatesOperation = () =>
  queryOperation({
    name: "ListSigningCertificates",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas.ListSigningCertificatesRequest,
    output: Schemas.ListSigningCertificatesResponse,
    errors: [iamErrorNoSuchEntityException, iamErrorServiceFailureException],
  } as const);

const listUserPoliciesOperation = () =>
  queryOperation({
    name: "ListUserPolicies",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas.ListUserPoliciesRequest,
    output: Schemas.ListUserPoliciesResponse,
    errors: [iamErrorNoSuchEntityException, iamErrorServiceFailureException],
  } as const);

const listUserTagsOperation = () =>
  queryOperation({
    name: "ListUserTags",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas.ListUserTagsRequest,
    output: Schemas.ListUserTagsResponse,
    errors: [iamErrorNoSuchEntityException, iamErrorServiceFailureException],
  } as const);

const listUsersOperation = () =>
  queryOperation({
    name: "ListUsers",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas.ListUsersRequest,
    output: Schemas.ListUsersResponse,
    errors: [iamErrorServiceFailureException],
  } as const);

const listVirtualMFADevicesOperation = () =>
  queryOperation({
    name: "ListVirtualMFADevices",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas.ListVirtualMFADevicesRequest,
    output: Schemas.ListVirtualMFADevicesResponse,
    errors: [],
  } as const);

const putAccountPropertiesOperation = () =>
  queryOperation({
    name: "PutAccountProperties",
    input: Schemas.PutAccountPropertiesRequest,
    output: Schemas.PutAccountPropertiesResponse,
    errors: [
      iamErrorConcurrentModificationException,
      iamErrorInvalidInputException,
      iamErrorServiceFailureException,
    ],
  } as const);

const putGroupPolicyOperation = () =>
  queryOperation({
    name: "PutGroupPolicy",
    input: Schemas.PutGroupPolicyRequest,
    output: FxSchema.Void,
    errors: [
      iamErrorLimitExceededException,
      iamErrorMalformedPolicyDocumentException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const putRolePermissionsBoundaryOperation = () =>
  queryOperation({
    name: "PutRolePermissionsBoundary",
    input: Schemas.PutRolePermissionsBoundaryRequest,
    output: FxSchema.Void,
    errors: [
      iamErrorInvalidInputException,
      iamErrorNoSuchEntityException,
      iamErrorPolicyNotAttachableException,
      iamErrorServiceFailureException,
      iamErrorUnmodifiableEntityException,
    ],
  } as const);

const putRolePolicyOperation = () =>
  queryOperation({
    name: "PutRolePolicy",
    input: Schemas.PutRolePolicyRequest,
    output: FxSchema.Void,
    errors: [
      iamErrorLimitExceededException,
      iamErrorMalformedPolicyDocumentException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
      iamErrorUnmodifiableEntityException,
    ],
  } as const);

const putUserPermissionsBoundaryOperation = () =>
  queryOperation({
    name: "PutUserPermissionsBoundary",
    input: Schemas.PutUserPermissionsBoundaryRequest,
    output: FxSchema.Void,
    errors: [
      iamErrorInvalidInputException,
      iamErrorNoSuchEntityException,
      iamErrorPolicyNotAttachableException,
      iamErrorServiceFailureException,
    ],
  } as const);

const putUserPolicyOperation = () =>
  queryOperation({
    name: "PutUserPolicy",
    input: Schemas.PutUserPolicyRequest,
    output: FxSchema.Void,
    errors: [
      iamErrorLimitExceededException,
      iamErrorMalformedPolicyDocumentException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const rejectDelegationRequestOperation = () =>
  queryOperation({
    name: "RejectDelegationRequest",
    input: Schemas.RejectDelegationRequestRequest,
    output: FxSchema.Void,
    errors: [
      iamErrorConcurrentModificationException,
      iamErrorInvalidInputException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const removeClientIDFromOpenIDConnectProviderOperation = () =>
  queryOperation({
    name: "RemoveClientIDFromOpenIDConnectProvider",
    input: Schemas.RemoveClientIDFromOpenIDConnectProviderRequest,
    output: FxSchema.Void,
    errors: [
      iamErrorConcurrentModificationException,
      iamErrorInvalidInputException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const removeRoleFromInstanceProfileOperation = () =>
  queryOperation({
    name: "RemoveRoleFromInstanceProfile",
    input: Schemas.RemoveRoleFromInstanceProfileRequest,
    output: FxSchema.Void,
    errors: [
      iamErrorLimitExceededException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
      iamErrorUnmodifiableEntityException,
    ],
  } as const);

const removeUserFromGroupOperation = () =>
  queryOperation({
    name: "RemoveUserFromGroup",
    input: Schemas.RemoveUserFromGroupRequest,
    output: FxSchema.Void,
    errors: [
      iamErrorLimitExceededException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const resetServiceSpecificCredentialOperation = () =>
  queryOperation({
    name: "ResetServiceSpecificCredential",
    input: Schemas.ResetServiceSpecificCredentialRequest,
    output: Schemas.ResetServiceSpecificCredentialResponse,
    errors: [iamErrorNoSuchEntityException],
  } as const);

const resyncMFADeviceOperation = () =>
  queryOperation({
    name: "ResyncMFADevice",
    input: Schemas.ResyncMFADeviceRequest,
    output: FxSchema.Void,
    errors: [
      iamErrorConcurrentModificationException,
      iamErrorInvalidAuthenticationCodeException,
      iamErrorLimitExceededException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const sendDelegationTokenOperation = () =>
  queryOperation({
    name: "SendDelegationToken",
    input: Schemas.SendDelegationTokenRequest,
    output: FxSchema.Void,
    errors: [
      iamErrorConcurrentModificationException,
      iamErrorInvalidInputException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const setDefaultPolicyVersionOperation = () =>
  queryOperation({
    name: "SetDefaultPolicyVersion",
    input: Schemas.SetDefaultPolicyVersionRequest,
    output: FxSchema.Void,
    errors: [
      iamErrorInvalidInputException,
      iamErrorLimitExceededException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const setSecurityTokenServicePreferencesOperation = () =>
  queryOperation({
    name: "SetSecurityTokenServicePreferences",
    input: Schemas.SetSecurityTokenServicePreferencesRequest,
    output: FxSchema.Void,
    errors: [iamErrorServiceFailureException],
  } as const);

const simulateCustomPolicyOperation = () =>
  queryOperation({
    name: "SimulateCustomPolicy",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas.SimulateCustomPolicyRequest,
    output: Schemas.SimulatePolicyResponse,
    errors: [iamErrorInvalidInputException, iamErrorPolicyEvaluationException],
  } as const);

const simulatePrincipalPolicyOperation = () =>
  queryOperation({
    name: "SimulatePrincipalPolicy",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas.SimulatePrincipalPolicyRequest,
    output: Schemas.SimulatePolicyResponse,
    errors: [
      iamErrorInvalidInputException,
      iamErrorNoSuchEntityException,
      iamErrorPolicyEvaluationException,
    ],
  } as const);

const tagInstanceProfileOperation = () =>
  queryOperation({
    name: "TagInstanceProfile",
    input: Schemas.TagInstanceProfileRequest,
    output: FxSchema.Void,
    errors: [
      iamErrorConcurrentModificationException,
      iamErrorInvalidInputException,
      iamErrorLimitExceededException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const tagMFADeviceOperation = () =>
  queryOperation({
    name: "TagMFADevice",
    input: Schemas.TagMFADeviceRequest,
    output: FxSchema.Void,
    errors: [
      iamErrorConcurrentModificationException,
      iamErrorInvalidInputException,
      iamErrorLimitExceededException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const tagOpenIDConnectProviderOperation = () =>
  queryOperation({
    name: "TagOpenIDConnectProvider",
    input: Schemas.TagOpenIDConnectProviderRequest,
    output: FxSchema.Void,
    errors: [
      iamErrorConcurrentModificationException,
      iamErrorInvalidInputException,
      iamErrorLimitExceededException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const tagPolicyOperation = () =>
  queryOperation({
    name: "TagPolicy",
    input: Schemas.TagPolicyRequest,
    output: FxSchema.Void,
    errors: [
      iamErrorConcurrentModificationException,
      iamErrorInvalidInputException,
      iamErrorLimitExceededException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const tagRoleOperation = () =>
  queryOperation({
    name: "TagRole",
    input: Schemas.TagRoleRequest,
    output: FxSchema.Void,
    errors: [
      iamErrorConcurrentModificationException,
      iamErrorInvalidInputException,
      iamErrorLimitExceededException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const tagSAMLProviderOperation = () =>
  queryOperation({
    name: "TagSAMLProvider",
    input: Schemas.TagSAMLProviderRequest,
    output: FxSchema.Void,
    errors: [
      iamErrorConcurrentModificationException,
      iamErrorInvalidInputException,
      iamErrorLimitExceededException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const tagServerCertificateOperation = () =>
  queryOperation({
    name: "TagServerCertificate",
    input: Schemas.TagServerCertificateRequest,
    output: FxSchema.Void,
    errors: [
      iamErrorConcurrentModificationException,
      iamErrorInvalidInputException,
      iamErrorLimitExceededException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const tagUserOperation = () =>
  queryOperation({
    name: "TagUser",
    input: Schemas.TagUserRequest,
    output: FxSchema.Void,
    errors: [
      iamErrorConcurrentModificationException,
      iamErrorInvalidInputException,
      iamErrorLimitExceededException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const untagInstanceProfileOperation = () =>
  queryOperation({
    name: "UntagInstanceProfile",
    input: Schemas.UntagInstanceProfileRequest,
    output: FxSchema.Void,
    errors: [
      iamErrorConcurrentModificationException,
      iamErrorInvalidInputException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const untagMFADeviceOperation = () =>
  queryOperation({
    name: "UntagMFADevice",
    input: Schemas.UntagMFADeviceRequest,
    output: FxSchema.Void,
    errors: [
      iamErrorConcurrentModificationException,
      iamErrorInvalidInputException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const untagOpenIDConnectProviderOperation = () =>
  queryOperation({
    name: "UntagOpenIDConnectProvider",
    input: Schemas.UntagOpenIDConnectProviderRequest,
    output: FxSchema.Void,
    errors: [
      iamErrorConcurrentModificationException,
      iamErrorInvalidInputException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const untagPolicyOperation = () =>
  queryOperation({
    name: "UntagPolicy",
    input: Schemas.UntagPolicyRequest,
    output: FxSchema.Void,
    errors: [
      iamErrorConcurrentModificationException,
      iamErrorInvalidInputException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const untagRoleOperation = () =>
  queryOperation({
    name: "UntagRole",
    input: Schemas.UntagRoleRequest,
    output: FxSchema.Void,
    errors: [
      iamErrorConcurrentModificationException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const untagSAMLProviderOperation = () =>
  queryOperation({
    name: "UntagSAMLProvider",
    input: Schemas.UntagSAMLProviderRequest,
    output: FxSchema.Void,
    errors: [
      iamErrorConcurrentModificationException,
      iamErrorInvalidInputException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const untagServerCertificateOperation = () =>
  queryOperation({
    name: "UntagServerCertificate",
    input: Schemas.UntagServerCertificateRequest,
    output: FxSchema.Void,
    errors: [
      iamErrorConcurrentModificationException,
      iamErrorInvalidInputException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const untagUserOperation = () =>
  queryOperation({
    name: "UntagUser",
    input: Schemas.UntagUserRequest,
    output: FxSchema.Void,
    errors: [
      iamErrorConcurrentModificationException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const updateAccessKeyOperation = () =>
  queryOperation({
    name: "UpdateAccessKey",
    input: Schemas.UpdateAccessKeyRequest,
    output: FxSchema.Void,
    errors: [
      iamErrorInvalidInputException,
      iamErrorLimitExceededException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const updateAccountPasswordPolicyOperation = () =>
  queryOperation({
    name: "UpdateAccountPasswordPolicy",
    input: Schemas.UpdateAccountPasswordPolicyRequest,
    output: FxSchema.Void,
    errors: [
      iamErrorLimitExceededException,
      iamErrorMalformedPolicyDocumentException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const updateAssumeRolePolicyOperation = () =>
  queryOperation({
    name: "UpdateAssumeRolePolicy",
    input: Schemas.UpdateAssumeRolePolicyRequest,
    output: FxSchema.Void,
    errors: [
      iamErrorLimitExceededException,
      iamErrorMalformedPolicyDocumentException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
      iamErrorUnmodifiableEntityException,
    ],
  } as const);

const updateDelegationRequestOperation = () =>
  queryOperation({
    name: "UpdateDelegationRequest",
    input: Schemas.UpdateDelegationRequestRequest,
    output: FxSchema.Void,
    errors: [
      iamErrorConcurrentModificationException,
      iamErrorInvalidInputException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const updateGroupOperation = () =>
  queryOperation({
    name: "UpdateGroup",
    input: Schemas.UpdateGroupRequest,
    output: FxSchema.Void,
    errors: [
      iamErrorEntityAlreadyExistsException,
      iamErrorLimitExceededException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const updateLoginProfileOperation = () =>
  queryOperation({
    name: "UpdateLoginProfile",
    input: Schemas.UpdateLoginProfileRequest,
    output: FxSchema.Void,
    errors: [
      iamErrorEntityTemporarilyUnmodifiableException,
      iamErrorLimitExceededException,
      iamErrorNoSuchEntityException,
      iamErrorPasswordPolicyViolationException,
      iamErrorServiceFailureException,
    ],
  } as const);

const updateOpenIDConnectProviderThumbprintOperation = () =>
  queryOperation({
    name: "UpdateOpenIDConnectProviderThumbprint",
    input: Schemas.UpdateOpenIDConnectProviderThumbprintRequest,
    output: FxSchema.Void,
    errors: [
      iamErrorConcurrentModificationException,
      iamErrorInvalidInputException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const updateRoleOperation = () =>
  queryOperation({
    name: "UpdateRole",
    input: Schemas.UpdateRoleRequest,
    output: FxSchema.Void,
    errors: [
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
      iamErrorUnmodifiableEntityException,
    ],
  } as const);

const updateRoleDescriptionOperation = () =>
  queryOperation({
    name: "UpdateRoleDescription",
    input: Schemas.UpdateRoleDescriptionRequest,
    output: Schemas.UpdateRoleDescriptionResponse,
    errors: [
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
      iamErrorUnmodifiableEntityException,
    ],
  } as const);

const updateSAMLProviderOperation = () =>
  queryOperation({
    name: "UpdateSAMLProvider",
    input: Schemas.UpdateSAMLProviderRequest,
    output: Schemas.UpdateSAMLProviderResponse,
    errors: [
      iamErrorConcurrentModificationException,
      iamErrorInvalidInputException,
      iamErrorLimitExceededException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const updateSSHPublicKeyOperation = () =>
  queryOperation({
    name: "UpdateSSHPublicKey",
    input: Schemas.UpdateSSHPublicKeyRequest,
    output: FxSchema.Void,
    errors: [iamErrorInvalidInputException, iamErrorNoSuchEntityException],
  } as const);

const updateServerCertificateOperation = () =>
  queryOperation({
    name: "UpdateServerCertificate",
    input: Schemas.UpdateServerCertificateRequest,
    output: FxSchema.Void,
    errors: [
      iamErrorEntityAlreadyExistsException,
      iamErrorLimitExceededException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const updateServiceSpecificCredentialOperation = () =>
  queryOperation({
    name: "UpdateServiceSpecificCredential",
    input: Schemas.UpdateServiceSpecificCredentialRequest,
    output: FxSchema.Void,
    errors: [iamErrorNoSuchEntityException],
  } as const);

const updateSigningCertificateOperation = () =>
  queryOperation({
    name: "UpdateSigningCertificate",
    input: Schemas.UpdateSigningCertificateRequest,
    output: FxSchema.Void,
    errors: [
      iamErrorInvalidInputException,
      iamErrorLimitExceededException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const updateUserOperation = () =>
  queryOperation({
    name: "UpdateUser",
    input: Schemas.UpdateUserRequest,
    output: FxSchema.Void,
    errors: [
      iamErrorConcurrentModificationException,
      iamErrorEntityAlreadyExistsException,
      iamErrorEntityTemporarilyUnmodifiableException,
      iamErrorLimitExceededException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const uploadSSHPublicKeyOperation = () =>
  queryOperation({
    name: "UploadSSHPublicKey",
    input: Schemas.UploadSSHPublicKeyRequest,
    output: Schemas.UploadSSHPublicKeyResponse,
    errors: [
      iamErrorDuplicateSSHPublicKeyException,
      iamErrorInvalidPublicKeyException,
      iamErrorLimitExceededException,
      iamErrorNoSuchEntityException,
      iamErrorUnrecognizedPublicKeyEncodingException,
    ],
  } as const);

const uploadServerCertificateOperation = () =>
  queryOperation({
    name: "UploadServerCertificate",
    input: Schemas.UploadServerCertificateRequest,
    output: Schemas.UploadServerCertificateResponse,
    errors: [
      iamErrorConcurrentModificationException,
      iamErrorEntityAlreadyExistsException,
      iamErrorInvalidInputException,
      iamErrorKeyPairMismatchException,
      iamErrorLimitExceededException,
      iamErrorMalformedCertificateException,
      iamErrorServiceFailureException,
    ],
  } as const);

const uploadSigningCertificateOperation = () =>
  queryOperation({
    name: "UploadSigningCertificate",
    input: Schemas.UploadSigningCertificateRequest,
    output: Schemas.UploadSigningCertificateResponse,
    errors: [
      iamErrorConcurrentModificationException,
      iamErrorDuplicateCertificateException,
      iamErrorEntityAlreadyExistsException,
      iamErrorInvalidCertificateException,
      iamErrorLimitExceededException,
      iamErrorMalformedCertificateException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const queryOperation = /* @__PURE__ */ awsQueryOperation(iamService.version);

/** Accepts a delegation request, granting the requested temporary access. Success means AWS accepted the request. */
export const makeAcceptDelegationRequest = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(acceptDelegationRequestOperation()),
  );

/** Creates an IAM role from the specified role template. The new role takes its configuration—including its name, path, trust policy, inline and managed policies, permissions boundary, tags, and maximum session duration—from the role template version that you specify. For more information about roles, see IAM roles in the IAM User Guide. */
export const makeAcquireRole = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(acquireRoleOperation()),
  );

/** Adds a new client ID (also known as audience) to the list of client IDs already registered for the specified IAM OpenID Connect (OIDC) provider resource. Success means AWS accepted the request. */
export const makeAddClientIDToOpenIDConnectProvider = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(
      addClientIDToOpenIDConnectProviderOperation(),
    ),
  );

/** Adds the specified IAM role to the specified instance profile. An instance profile can contain only one role, and this quota cannot be increased. You can remove the existing role and then add a different role to an instance profile. You must then wait for the change to appear across all of Amazon Web Services because of eventual consistency. To force the change, you must disassociate the instance profile and then associate the instance profile, or you can stop your instance and then restart it. Success means AWS accepted the request. */
export const makeAddRoleToInstanceProfile = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(addRoleToInstanceProfileOperation()),
  );

/** Adds the specified user to the specified group. Success means AWS accepted the request. */
export const makeAddUserToGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(addUserToGroupOperation()),
  );

/** Associates a delegation request with the current identity. Success means AWS accepted the request. */
export const makeAssociateDelegationRequest = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(associateDelegationRequestOperation()),
  );

/** Attaches the specified managed policy to the specified IAM group. Success means AWS accepted the request. */
export const makeAttachGroupPolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(attachGroupPolicyOperation()),
  );

/** Attaches the specified managed policy to the specified IAM role. When you attach a managed policy to a role, the managed policy becomes part of the role's permission (access) policy. Success means AWS accepted the request. */
export const makeAttachRolePolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(attachRolePolicyOperation()),
  );

/** Attaches the specified managed policy to the specified user. Success means AWS accepted the request. */
export const makeAttachUserPolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(attachUserPolicyOperation()),
  );

/** Changes the password of the IAM user who is calling this operation. This operation can be performed using the CLI, the Amazon Web Services API, or the My Security Credentials page in the Amazon Web Services Management Console. The Amazon Web Services account root user password is not affected by this operation. Success means AWS accepted the request. */
export const makeChangePassword = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(changePasswordOperation()),
  );

/** Creates a new Amazon Web Services secret access key and corresponding Amazon Web Services access key ID for the specified user. The default status for new keys is Active. */
export const makeCreateAccessKey = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(createAccessKeyOperation()),
  );

/** Creates an alias for your Amazon Web Services account. For information about using an Amazon Web Services account alias, see Creating, deleting, and listing an Amazon Web Services account alias in the Amazon Web Services Sign-In User Guide. Success means AWS accepted the request. */
export const makeCreateAccountAlias = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(createAccountAliasOperation()),
  );

/** Creates an IAM delegation request for temporary access delegation. */
export const makeCreateDelegationRequest = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(createDelegationRequestOperation()),
  );

/** Creates a new group. */
export const makeCreateGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(createGroupOperation()),
  );

/** Creates a new instance profile. For information about instance profiles, see Using roles for applications on Amazon EC2 in the IAM User Guide, and Instance profiles in the Amazon EC2 User Guide. */
export const makeCreateInstanceProfile = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(createInstanceProfileOperation()),
  );

/** Creates a password for the specified IAM user. A password allows an IAM user to access Amazon Web Services services through the Amazon Web Services Management Console. */
export const makeCreateLoginProfile = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(createLoginProfileOperation()),
  );

/** Creates an IAM entity to describe an identity provider (IdP) that supports OpenID Connect (OIDC). */
export const makeCreateOpenIDConnectProvider = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(createOpenIDConnectProviderOperation()),
  );

/** Creates a new managed policy for your Amazon Web Services account. */
export const makeCreatePolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(createPolicyOperation()),
  );

/** Creates a new version of the specified managed policy. To update a managed policy, you create a new policy version. A managed policy can have up to five versions. If the policy has five versions, you must delete an existing version using DeletePolicyVersion before you create a new version. */
export const makeCreatePolicyVersion = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(createPolicyVersionOperation()),
  );

/** Creates a new role for your Amazon Web Services account. */
export const makeCreateRole = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(createRoleOperation()),
  );

/** Creates an IAM resource that describes an identity provider (IdP) that supports SAML 2.0. */
export const makeCreateSAMLProvider = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(createSAMLProviderOperation()),
  );

/** Creates an IAM role that is linked to a specific Amazon Web Services service. The service controls the attached policies and when the role can be deleted. This helps ensure that the service is not broken by an unexpectedly changed or deleted role, which could put your Amazon Web Services resources into an unknown state. Allowing the service to control the role helps improve service stability and proper cleanup when a service and its role are no longer needed. For more information, see Using service-linked roles in the IAM User Guide. */
export const makeCreateServiceLinkedRole = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(createServiceLinkedRoleOperation()),
  );

/** Generates a set of credentials consisting of a user name and password that can be used to access the service specified in the request. These credentials are generated by IAM, and can be used only for the specified service. */
export const makeCreateServiceSpecificCredential = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(createServiceSpecificCredentialOperation()),
  );

/** Creates a new IAM user for your Amazon Web Services account. */
export const makeCreateUser = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(createUserOperation()),
  );

/** Creates a new virtual MFA device for the Amazon Web Services account. After creating the virtual MFA, use EnableMFADevice to attach the MFA device to an IAM user. For more information about creating and working with virtual MFA devices, see Using a virtual MFA device in the IAM User Guide. */
export const makeCreateVirtualMFADevice = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(createVirtualMFADeviceOperation()),
  );

/** Deactivates the specified MFA device and removes it from association with the user name for which it was originally enabled. Success means AWS accepted the request. */
export const makeDeactivateMFADevice = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(deactivateMFADeviceOperation()),
  );

/** Deletes the access key pair associated with the specified IAM user. Success means AWS accepted the request. */
export const makeDeleteAccessKey = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(deleteAccessKeyOperation()),
  );

/** Deletes the specified Amazon Web Services account alias. For information about using an Amazon Web Services account alias, see Creating, deleting, and listing an Amazon Web Services account alias in the Amazon Web Services Sign-In User Guide. Success means AWS accepted the request. */
export const makeDeleteAccountAlias = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(deleteAccountAliasOperation()),
  );

/** Deletes the password policy for the Amazon Web Services account. There are no parameters. Success means AWS accepted the request. */
export const makeDeleteAccountPasswordPolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(deleteAccountPasswordPolicyOperation()),
  );

/** Deletes the specified IAM group. The group must not contain any users or have any attached policies. Success means AWS accepted the request. */
export const makeDeleteGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(deleteGroupOperation()),
  );

/** Deletes the specified inline policy that is embedded in the specified IAM group. Success means AWS accepted the request. */
export const makeDeleteGroupPolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(deleteGroupPolicyOperation()),
  );

/** Deletes the specified instance profile. The instance profile must not have an associated role. Success means AWS accepted the request. */
export const makeDeleteInstanceProfile = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(deleteInstanceProfileOperation()),
  );

/** Deletes the password for the specified IAM user or root user, For more information, see Managing passwords for IAM users. Success means AWS accepted the request. */
export const makeDeleteLoginProfile = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(deleteLoginProfileOperation()),
  );

/** Deletes an OpenID Connect identity provider (IdP) resource object in IAM. Success means AWS accepted the request. */
export const makeDeleteOpenIDConnectProvider = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(deleteOpenIDConnectProviderOperation()),
  );

/** Deletes the specified managed policy. Success means AWS accepted the request. */
export const makeDeletePolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(deletePolicyOperation()),
  );

/** Deletes the specified version from the specified managed policy. Success means AWS accepted the request. */
export const makeDeletePolicyVersion = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(deletePolicyVersionOperation()),
  );

/** Deletes the specified role. Unlike the Amazon Web Services Management Console, when you delete a role programmatically, you must delete the items attached to the role manually, or the deletion fails. For more information, see Deleting an IAM role. Before attempting to delete a role, remove the following attached items: Success means AWS accepted the request. */
export const makeDeleteRole = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(deleteRoleOperation()),
  );

/** Deletes the permissions boundary for the specified IAM role. Success means AWS accepted the request. */
export const makeDeleteRolePermissionsBoundary = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(deleteRolePermissionsBoundaryOperation()),
  );

/** Deletes the specified inline policy that is embedded in the specified IAM role. Success means AWS accepted the request. */
export const makeDeleteRolePolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(deleteRolePolicyOperation()),
  );

/** Deletes a SAML provider resource in IAM. Success means AWS accepted the request. */
export const makeDeleteSAMLProvider = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(deleteSAMLProviderOperation()),
  );

/** Deletes the specified SSH public key. Success means AWS accepted the request. */
export const makeDeleteSSHPublicKey = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(deleteSSHPublicKeyOperation()),
  );

/** Deletes the specified server certificate. Success means AWS accepted the request. */
export const makeDeleteServerCertificate = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(deleteServerCertificateOperation()),
  );

/** Submits a service-linked role deletion request and returns a DeletionTaskId, which you can use to check the status of the deletion. Before you call this operation, confirm that the role has no active sessions and that any resources used by the role in the linked service are deleted. If you call this operation more than once for the same service-linked role and an earlier deletion task is not complete, then the DeletionTaskId of the earlier request is returned. */
export const makeDeleteServiceLinkedRole = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(deleteServiceLinkedRoleOperation()),
  );

/** Deletes the specified service-specific credential. Success means AWS accepted the request. */
export const makeDeleteServiceSpecificCredential = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(deleteServiceSpecificCredentialOperation()),
  );

/** Deletes a signing certificate associated with the specified IAM user. Success means AWS accepted the request. */
export const makeDeleteSigningCertificate = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(deleteSigningCertificateOperation()),
  );

/** Deletes the specified IAM user. Unlike the Amazon Web Services Management Console, when you delete a user programmatically, you must delete the items attached to the user manually, or the deletion fails. For more information, see Deleting an IAM user. Before attempting to delete a user, remove the following items: Success means AWS accepted the request. */
export const makeDeleteUser = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(deleteUserOperation()),
  );

/** Deletes the permissions boundary for the specified IAM user. Success means AWS accepted the request. */
export const makeDeleteUserPermissionsBoundary = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(deleteUserPermissionsBoundaryOperation()),
  );

/** Deletes the specified inline policy that is embedded in the specified IAM user. Success means AWS accepted the request. */
export const makeDeleteUserPolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(deleteUserPolicyOperation()),
  );

/** Deletes a virtual MFA device. Success means AWS accepted the request. */
export const makeDeleteVirtualMFADevice = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(deleteVirtualMFADeviceOperation()),
  );

/** Removes the specified managed policy from the specified IAM group. Success means AWS accepted the request. */
export const makeDetachGroupPolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(detachGroupPolicyOperation()),
  );

/** Removes the specified managed policy from the specified role. Success means AWS accepted the request. */
export const makeDetachRolePolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(detachRolePolicyOperation()),
  );

/** Removes the specified managed policy from the specified user. Success means AWS accepted the request. */
export const makeDetachUserPolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(detachUserPolicyOperation()),
  );

/** Disables the management of privileged root user credentials across member accounts in your organization. When you disable this feature, the management account and the delegated administrator for IAM can no longer manage root user credentials for member accounts in your organization. */
export const makeDisableOrganizationsRootCredentialsManagement = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(
      disableOrganizationsRootCredentialsManagementOperation(),
    ),
  );

/** Disables root user sessions for privileged tasks across member accounts in your organization. When you disable this feature, the management account and the delegated administrator for IAM can no longer perform privileged tasks on member accounts in your organization. */
export const makeDisableOrganizationsRootSessions = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(disableOrganizationsRootSessionsOperation()),
  );

/** Disables the outbound identity federation feature for your Amazon Web Services account. When disabled, IAM principals in the account cannot use the GetWebIdentityToken API to obtain JSON Web Tokens (JWTs) for authentication with external services. This operation does not affect tokens that were issued before the feature was disabled. Success means AWS accepted the request. */
export const makeDisableOutboundWebIdentityFederation = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(
      disableOutboundWebIdentityFederationOperation(),
    ),
  );

/** Enables the specified MFA device and associates it with the specified IAM user. When enabled, the MFA device is required for every subsequent login by the IAM user associated with the device. Success means AWS accepted the request. */
export const makeEnableMFADevice = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(enableMFADeviceOperation()),
  );

/** Enables the management of privileged root user credentials across member accounts in your organization. When you enable root credentials management for centralized root access, the management account and the delegated administrator for IAM can manage root user credentials for member accounts in your organization. */
export const makeEnableOrganizationsRootCredentialsManagement = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(
      enableOrganizationsRootCredentialsManagementOperation(),
    ),
  );

/** Allows the management account or delegated administrator to perform privileged tasks on member accounts in your organization. For more information, see Centrally manage root access for member accounts in the Identity and Access Management User Guide. */
export const makeEnableOrganizationsRootSessions = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(enableOrganizationsRootSessionsOperation()),
  );

/** Enables the outbound identity federation feature for your Amazon Web Services account. When enabled, IAM principals in your account can use the GetWebIdentityToken API to obtain JSON Web Tokens (JWTs) for secure authentication with external services. This operation also generates a unique issuer URL for your Amazon Web Services account. */
export const makeEnableOutboundWebIdentityFederation = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(
      enableOutboundWebIdentityFederationOperation(),
    ),
  );

/** Generates a credential report for the Amazon Web Services account. For more information about the credential report, see Getting credential reports in the IAM User Guide. */
export const makeGenerateCredentialReport = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(generateCredentialReportOperation()),
  );

/** Generates a report for service last accessed data for Organizations. You can generate a report for any entities (organization root, organizational unit, or account) or policies in your organization. */
export const makeGenerateOrganizationsAccessReport = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(generateOrganizationsAccessReportOperation()),
  );

/** Generates a report that includes details about when an IAM resource (user, group, role, or policy) was last used in an attempt to access Amazon Web Services services. Recent activity usually appears within four hours. IAM reports activity for at least the last 400 days, or less if your Region began supporting this feature within the last year. For more information, see Regions where data is tracked. For more information about services and actions for which action last accessed information is displayed, see IAM action last accessed information services and actions. */
export const makeGenerateServiceLastAccessedDetails = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(
      generateServiceLastAccessedDetailsOperation(),
    ),
  );

/** Retrieves information about when the specified access key was last used. The information includes the date and time of last use, along with the Amazon Web Services service and Region that were specified in the last request made with that key. */
export const makeGetAccessKeyLastUsed = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(getAccessKeyLastUsedOperation()),
  );

/** Retrieves information about all IAM users, groups, roles, and policies in your Amazon Web Services account, including their relationships to one another. Use this operation to obtain a snapshot of the configuration of IAM permissions (users, groups, roles, and policies) in your account. This call returns one page. Use getAccountAuthorizationDetailsPages to read subsequent pages. */
export const makeGetAccountAuthorizationDetails = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(getAccountAuthorizationDetailsOperation()),
  );

/** Retrieves the password policy for the Amazon Web Services account. This tells you the complexity requirements and mandatory rotation periods for the IAM user passwords in your account. For more information about using a password policy, see Managing an IAM password policy. */
export const makeGetAccountPasswordPolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(getAccountPasswordPolicyOperation()),
  );

/** Retrieves the account-level properties for the caller's Amazon Web Services account. Account properties are configuration settings that control account-wide IAM features such as Role Manager. */
export const makeGetAccountProperties = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(getAccountPropertiesOperation()),
  );

/** Retrieves information about IAM entity usage and IAM quotas in the Amazon Web Services account. */
export const makeGetAccountSummary = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(getAccountSummaryOperation()),
  );

/** Gets a list of all of the context keys referenced in the input policies. The policies are supplied as a list of one or more strings. To get the context keys from policies associated with an IAM user, group, or role, use GetContextKeysForPrincipalPolicy. */
export const makeGetContextKeysForCustomPolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(getContextKeysForCustomPolicyOperation()),
  );

/** Gets a list of all of the context keys referenced in all the IAM policies that are attached to the specified IAM entity. The entity can be an IAM user, group, or role. If you specify a user, then the request also includes all of the policies attached to groups that the user is a member of. */
export const makeGetContextKeysForPrincipalPolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(getContextKeysForPrincipalPolicyOperation()),
  );

/** Retrieves a credential report for the Amazon Web Services account. For more information about the credential report, see Getting credential reports in the IAM User Guide. */
export const makeGetCredentialReport = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(getCredentialReportOperation()),
  );

/** Retrieves information about a specific delegation request. */
export const makeGetDelegationRequest = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(getDelegationRequestOperation()),
  );

/** Returns a list of IAM users that are in the specified IAM group. You can paginate the results using the MaxItems and Marker parameters. This call returns one page. Use getGroupPages to read subsequent pages. */
export const makeGetGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(getGroupOperation()),
  );

/** Retrieves the specified inline policy document that is embedded in the specified IAM group. */
export const makeGetGroupPolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(getGroupPolicyOperation()),
  );

/** Retrieves a human readable summary for a given entity. At this time, the only supported entity type is delegation-request */
export const makeGetHumanReadableSummary = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(getHumanReadableSummaryOperation()),
  );

/** Retrieves information about the specified instance profile, including the instance profile's path, GUID, ARN, and role. For more information about instance profiles, see Using instance profiles in the IAM User Guide. */
export const makeGetInstanceProfile = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(getInstanceProfileOperation()),
  );

/** Retrieves the user name for the specified IAM user. A login profile is created when you create a password for the user to access the Amazon Web Services Management Console. If the user does not exist or does not have a password, the operation returns a 404 (NoSuchEntity) error. */
export const makeGetLoginProfile = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(getLoginProfileOperation()),
  );

/** Retrieves information about an MFA device for a specified user. */
export const makeGetMFADevice = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(getMFADeviceOperation()),
  );

/** Returns information about the specified OpenID Connect (OIDC) provider resource object in IAM. */
export const makeGetOpenIDConnectProvider = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(getOpenIDConnectProviderOperation()),
  );

/** Retrieves the service last accessed data report for Organizations that was previously generated using the GenerateOrganizationsAccessReport operation. This operation retrieves the status of your report job and the report contents. */
export const makeGetOrganizationsAccessReport = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(getOrganizationsAccessReportOperation()),
  );

/** Retrieves the configuration information for the outbound identity federation feature in your Amazon Web Services account. The response includes the unique issuer URL for your Amazon Web Services account and the current enabled/disabled status of the feature. Use this operation to obtain the issuer URL that you need to configure trust relationships with external services. */
export const makeGetOutboundWebIdentityFederationInfo = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(
      getOutboundWebIdentityFederationInfoOperation(),
    ),
  );

/** Retrieves information about the specified managed policy, including the policy's default version and the total number of IAM users, groups, and roles to which the policy is attached. To retrieve the list of the specific users, groups, and roles that the policy is attached to, use ListEntitiesForPolicy. This operation returns metadata about the policy. To retrieve the actual policy document for a specific version of the policy, use GetPolicyVersion. */
export const makeGetPolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(getPolicyOperation()),
  );

/** Retrieves information about the specified version of the specified managed policy, including the policy document. */
export const makeGetPolicyVersion = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(getPolicyVersionOperation()),
  );

/** Retrieves information about the specified role, including the role's path, GUID, ARN, and the role's trust policy that grants permission to assume the role. For more information about roles, see IAM roles in the IAM User Guide. */
export const makeGetRole = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(getRoleOperation()),
  );

/** Retrieves the specified inline policy document that is embedded with the specified IAM role. */
export const makeGetRolePolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(getRolePolicyOperation()),
  );

/** Retrieves information about a version of the specified role template. Role templates define a reusable configuration—including role name and path patterns, trust policy, inline and managed policies, permissions boundary, tags, and maximum session duration—that you use to create IAM roles with AcquireRole. */
export const makeGetRoleTemplateVersion = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(getRoleTemplateVersionOperation()),
  );

/** Returns the SAML provider metadocument that was uploaded when the IAM SAML provider resource object was created or updated. */
export const makeGetSAMLProvider = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(getSAMLProviderOperation()),
  );

/** Retrieves the specified SSH public key, including metadata about the key. */
export const makeGetSSHPublicKey = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(getSSHPublicKeyOperation()),
  );

/** Retrieves information about the specified server certificate stored in IAM. */
export const makeGetServerCertificate = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(getServerCertificateOperation()),
  );

/** Retrieves a service last accessed report that was created using the GenerateServiceLastAccessedDetails operation. You can use the JobId parameter in GetServiceLastAccessedDetails to retrieve the status of your report job. When the report is complete, you can retrieve the generated report. The report includes a list of Amazon Web Services services that the resource (user, group, role, or managed policy) can access. */
export const makeGetServiceLastAccessedDetails = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(getServiceLastAccessedDetailsOperation()),
  );

/** After you generate a group or policy report using the GenerateServiceLastAccessedDetails operation, you can use the JobId parameter in GetServiceLastAccessedDetailsWithEntities. This operation retrieves the status of your report job and a list of entities that could have used group or policy permissions to access the specified service. */
export const makeGetServiceLastAccessedDetailsWithEntities = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(
      getServiceLastAccessedDetailsWithEntitiesOperation(),
    ),
  );

/** Retrieves the status of your service-linked role deletion. After you use DeleteServiceLinkedRole to submit a service-linked role for deletion, you can use the DeletionTaskId parameter in GetServiceLinkedRoleDeletionStatus to check the status of the deletion. If the deletion fails, this operation returns the reason that it failed, if that information is returned by the service. */
export const makeGetServiceLinkedRoleDeletionStatus = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(
      getServiceLinkedRoleDeletionStatusOperation(),
    ),
  );

/** Retrieves information about the specified IAM user, including the user's creation date, path, unique ID, and ARN. */
export const makeGetUser = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(getUserOperation()),
  );

/** Retrieves the specified inline policy document that is embedded in the specified IAM user. */
export const makeGetUserPolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(getUserPolicyOperation()),
  );

/** Returns information about the access key IDs associated with the specified IAM user. If there is none, the operation returns an empty list. This call returns one page. Use listAccessKeysPages to read subsequent pages. */
export const makeListAccessKeys = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(listAccessKeysOperation()),
  );

/** Lists the account alias associated with the Amazon Web Services account (Note: you can have only one). For information about using an Amazon Web Services account alias, see Creating, deleting, and listing an Amazon Web Services account alias in the IAM User Guide. This call returns one page. Use listAccountAliasesPages to read subsequent pages. */
export const makeListAccountAliases = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(listAccountAliasesOperation()),
  );

/** Lists all managed policies that are attached to the specified IAM group. This call returns one page. Use listAttachedGroupPoliciesPages to read subsequent pages. */
export const makeListAttachedGroupPolicies = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(listAttachedGroupPoliciesOperation()),
  );

/** Lists all managed policies that are attached to the specified IAM role. This call returns one page. Use listAttachedRolePoliciesPages to read subsequent pages. */
export const makeListAttachedRolePolicies = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(listAttachedRolePoliciesOperation()),
  );

/** Lists all managed policies that are attached to the specified IAM user. This call returns one page. Use listAttachedUserPoliciesPages to read subsequent pages. */
export const makeListAttachedUserPolicies = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(listAttachedUserPoliciesOperation()),
  );

/** Lists delegation requests based on the specified criteria. */
export const makeListDelegationRequests = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(listDelegationRequestsOperation()),
  );

/** Lists all IAM users, groups, and roles that the specified managed policy is attached to. This call returns one page. Use listEntitiesForPolicyPages to read subsequent pages. */
export const makeListEntitiesForPolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(listEntitiesForPolicyOperation()),
  );

/** Lists the names of the inline policies that are embedded in the specified IAM group. This call returns one page. Use listGroupPoliciesPages to read subsequent pages. */
export const makeListGroupPolicies = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(listGroupPoliciesOperation()),
  );

/** Lists the IAM groups that have the specified path prefix. This call returns one page. Use listGroupsPages to read subsequent pages. */
export const makeListGroups = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(listGroupsOperation()),
  );

/** Lists the IAM groups that the specified IAM user belongs to. This call returns one page. Use listGroupsForUserPages to read subsequent pages. */
export const makeListGroupsForUser = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(listGroupsForUserOperation()),
  );

/** Lists the tags that are attached to the specified IAM instance profile. The returned list of tags is sorted by tag key. For more information about tagging, see Tagging IAM resources in the IAM User Guide. This call returns one page. Use listInstanceProfileTagsPages to read subsequent pages. */
export const makeListInstanceProfileTags = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(listInstanceProfileTagsOperation()),
  );

/** Lists the instance profiles that have the specified path prefix. If there are none, the operation returns an empty list. For more information about instance profiles, see Using instance profiles in the IAM User Guide. This call returns one page. Use listInstanceProfilesPages to read subsequent pages. */
export const makeListInstanceProfiles = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(listInstanceProfilesOperation()),
  );

/** Lists the instance profiles that have the specified associated IAM role. If there are none, the operation returns an empty list. For more information about instance profiles, go to Using instance profiles in the IAM User Guide. This call returns one page. Use listInstanceProfilesForRolePages to read subsequent pages. */
export const makeListInstanceProfilesForRole = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(listInstanceProfilesForRoleOperation()),
  );

/** Lists the tags that are attached to the specified IAM virtual multi-factor authentication (MFA) device. The returned list of tags is sorted by tag key. For more information about tagging, see Tagging IAM resources in the IAM User Guide. This call returns one page. Use listMFADeviceTagsPages to read subsequent pages. */
export const makeListMFADeviceTags = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(listMFADeviceTagsOperation()),
  );

/** Lists the MFA devices for an IAM user. If the request includes a IAM user name, then this operation lists all the MFA devices associated with the specified user. If you do not specify a user name, IAM determines the user name implicitly based on the Amazon Web Services access key ID signing the request for this operation. This call returns one page. Use listMFADevicesPages to read subsequent pages. */
export const makeListMFADevices = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(listMFADevicesOperation()),
  );

/** Lists the tags that are attached to the specified OpenID Connect (OIDC)-compatible identity provider. The returned list of tags is sorted by tag key. For more information, see About web identity federation. This call returns one page. Use listOpenIDConnectProviderTagsPages to read subsequent pages. */
export const makeListOpenIDConnectProviderTags = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(listOpenIDConnectProviderTagsOperation()),
  );

/** Lists information about the IAM OpenID Connect (OIDC) provider resource objects defined in the Amazon Web Services account. */
export const makeListOpenIDConnectProviders = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(listOpenIDConnectProvidersOperation()),
  );

/** Lists the centralized root access features enabled for your organization. For more information, see Centrally manage root access for member accounts. */
export const makeListOrganizationsFeatures = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(listOrganizationsFeaturesOperation()),
  );

/** Lists all the managed policies that are available in your Amazon Web Services account, including your own customer-defined managed policies and all Amazon Web Services managed policies. This call returns one page. Use listPoliciesPages to read subsequent pages. */
export const makeListPolicies = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(listPoliciesOperation()),
  );

/** Retrieves a list of policies that the IAM identity (user, group, or role) can use to access each specified service. */
export const makeListPoliciesGrantingServiceAccess = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(listPoliciesGrantingServiceAccessOperation()),
  );

/** Lists the tags that are attached to the specified IAM customer managed policy. The returned list of tags is sorted by tag key. For more information about tagging, see Tagging IAM resources in the IAM User Guide. This call returns one page. Use listPolicyTagsPages to read subsequent pages. */
export const makeListPolicyTags = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(listPolicyTagsOperation()),
  );

/** Lists information about the versions of the specified managed policy, including the version that is currently set as the policy's default version. This call returns one page. Use listPolicyVersionsPages to read subsequent pages. */
export const makeListPolicyVersions = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(listPolicyVersionsOperation()),
  );

/** Lists the names of the inline policies that are embedded in the specified IAM role. This call returns one page. Use listRolePoliciesPages to read subsequent pages. */
export const makeListRolePolicies = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(listRolePoliciesOperation()),
  );

/** Lists the tags that are attached to the specified role. The returned list of tags is sorted by tag key. For more information about tagging, see Tagging IAM resources in the IAM User Guide. This call returns one page. Use listRoleTagsPages to read subsequent pages. */
export const makeListRoleTags = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(listRoleTagsOperation()),
  );

/** Lists the IAM roles that have the specified path prefix. If there are none, the operation returns an empty list. For more information about roles, see IAM roles in the IAM User Guide. This call returns one page. Use listRolesPages to read subsequent pages. */
export const makeListRoles = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(listRolesOperation()),
  );

/** Lists the tags that are attached to the specified Security Assertion Markup Language (SAML) identity provider. The returned list of tags is sorted by tag key. For more information, see About SAML 2.0-based federation. This call returns one page. Use listSAMLProviderTagsPages to read subsequent pages. */
export const makeListSAMLProviderTags = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(listSAMLProviderTagsOperation()),
  );

/** Lists the SAML provider resource objects defined in IAM in the account. IAM resource-listing operations return a subset of the available attributes for the resource. For example, this operation does not return tags, even though they are an attribute of the returned object. To view all of the information for a SAML provider, see GetSAMLProvider. */
export const makeListSAMLProviders = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(listSAMLProvidersOperation()),
  );

/** Returns information about the SSH public keys associated with the specified IAM user. If none exists, the operation returns an empty list. This call returns one page. Use listSSHPublicKeysPages to read subsequent pages. */
export const makeListSSHPublicKeys = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(listSSHPublicKeysOperation()),
  );

/** Lists the tags that are attached to the specified IAM server certificate. The returned list of tags is sorted by tag key. For more information about tagging, see Tagging IAM resources in the IAM User Guide. This call returns one page. Use listServerCertificateTagsPages to read subsequent pages. */
export const makeListServerCertificateTags = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(listServerCertificateTagsOperation()),
  );

/** Lists the server certificates stored in IAM that have the specified path prefix. If none exist, the operation returns an empty list. This call returns one page. Use listServerCertificatesPages to read subsequent pages. */
export const makeListServerCertificates = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(listServerCertificatesOperation()),
  );

/** Returns information about the service-specific credentials associated with the specified IAM user. If none exists, the operation returns an empty list. The service-specific credentials returned by this operation are used only for authenticating the IAM user to a specific service. For more information about using service-specific credentials to authenticate to an Amazon Web Services service, refer to the following docs: */
export const makeListServiceSpecificCredentials = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(listServiceSpecificCredentialsOperation()),
  );

/** Returns information about the signing certificates associated with the specified IAM user. If none exists, the operation returns an empty list. This call returns one page. Use listSigningCertificatesPages to read subsequent pages. */
export const makeListSigningCertificates = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(listSigningCertificatesOperation()),
  );

/** Lists the names of the inline policies embedded in the specified IAM user. This call returns one page. Use listUserPoliciesPages to read subsequent pages. */
export const makeListUserPolicies = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(listUserPoliciesOperation()),
  );

/** Lists the tags that are attached to the specified IAM user. The returned list of tags is sorted by tag key. For more information about tagging, see Tagging IAM resources in the IAM User Guide. This call returns one page. Use listUserTagsPages to read subsequent pages. */
export const makeListUserTags = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(listUserTagsOperation()),
  );

/** Lists the IAM users that have the specified path prefix. If no path prefix is specified, the operation returns all users in the Amazon Web Services account. If there are none, the operation returns an empty list. This call returns one page. Use listUsersPages to read subsequent pages. */
export const makeListUsers = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(listUsersOperation()),
  );

/** Lists the virtual MFA devices defined in the Amazon Web Services account by assignment status. If you do not specify an assignment status, the operation returns a list of all virtual MFA devices. Assignment status can be Assigned, Unassigned, or Any. This call returns one page. Use listVirtualMFADevicesPages to read subsequent pages. */
export const makeListVirtualMFADevices = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(listVirtualMFADevicesOperation()),
  );

/** Sets account-level properties for the caller's Amazon Web Services account. Account properties are configuration settings that control account-wide IAM features such as Role Manager. */
export const makePutAccountProperties = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(putAccountPropertiesOperation()),
  );

/** Adds or updates an inline policy document that is embedded in the specified IAM group. Success means AWS accepted the request. */
export const makePutGroupPolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(putGroupPolicyOperation()),
  );

/** Adds or updates the policy that is specified as the IAM role's permissions boundary. You can use an Amazon Web Services managed policy or a customer managed policy to set the boundary for a role. Use the boundary to control the maximum permissions that the role can have. Setting a permissions boundary is an advanced feature that can affect the permissions for the role. Success means AWS accepted the request. */
export const makePutRolePermissionsBoundary = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(putRolePermissionsBoundaryOperation()),
  );

/** Adds or updates an inline policy document that is embedded in the specified IAM role. Success means AWS accepted the request. */
export const makePutRolePolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(putRolePolicyOperation()),
  );

/** Adds or updates the policy that is specified as the IAM user's permissions boundary. You can use an Amazon Web Services managed policy or a customer managed policy to set the boundary for a user. Use the boundary to control the maximum permissions that the user can have. Setting a permissions boundary is an advanced feature that can affect the permissions for the user. Success means AWS accepted the request. */
export const makePutUserPermissionsBoundary = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(putUserPermissionsBoundaryOperation()),
  );

/** Adds or updates an inline policy document that is embedded in the specified IAM user. Success means AWS accepted the request. */
export const makePutUserPolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(putUserPolicyOperation()),
  );

/** Rejects a delegation request, denying the requested temporary access. Success means AWS accepted the request. */
export const makeRejectDelegationRequest = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(rejectDelegationRequestOperation()),
  );

/** Removes the specified client ID (also known as audience) from the list of client IDs registered for the specified IAM OpenID Connect (OIDC) provider resource object. Success means AWS accepted the request. */
export const makeRemoveClientIDFromOpenIDConnectProvider = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(
      removeClientIDFromOpenIDConnectProviderOperation(),
    ),
  );

/** Removes the specified IAM role from the specified Amazon EC2 instance profile. Success means AWS accepted the request. */
export const makeRemoveRoleFromInstanceProfile = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(removeRoleFromInstanceProfileOperation()),
  );

/** Removes the specified user from the specified group. Success means AWS accepted the request. */
export const makeRemoveUserFromGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(removeUserFromGroupOperation()),
  );

/** Resets the password for a service-specific credential. The new password is Amazon Web Services generated and cryptographically strong. It cannot be configured by the user. Resetting the password immediately invalidates the previous password associated with this user. */
export const makeResetServiceSpecificCredential = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(resetServiceSpecificCredentialOperation()),
  );

/** Synchronizes the specified MFA device with its IAM resource object on the Amazon Web Services servers. Success means AWS accepted the request. */
export const makeResyncMFADevice = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(resyncMFADeviceOperation()),
  );

/** Sends the exchange token for an accepted delegation request. Success means AWS accepted the request. */
export const makeSendDelegationToken = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(sendDelegationTokenOperation()),
  );

/** Sets the specified version of the specified policy as the policy's default (operative) version. Success means AWS accepted the request. */
export const makeSetDefaultPolicyVersion = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(setDefaultPolicyVersionOperation()),
  );

/** Sets the specified version of the global endpoint token as the token version used for the Amazon Web Services account. Success means AWS accepted the request. */
export const makeSetSecurityTokenServicePreferences = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(
      setSecurityTokenServicePreferencesOperation(),
    ),
  );

/** Simulate how a set of IAM policies and optionally a resource-based policy works with a list of API operations and Amazon Web Services resources to determine the policies' effective permissions. The policies are provided as strings. This call returns one page. Use simulateCustomPolicyPages to read subsequent pages. */
export const makeSimulateCustomPolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(simulateCustomPolicyOperation()),
  );

/** Simulate how a set of IAM policies attached to an IAM entity works with a list of API operations and Amazon Web Services resources to determine the policies' effective permissions. The entity can be an IAM user, group, or role. If you specify a user, then the simulation also includes all of the policies that are attached to groups that the user belongs to. You can simulate resources that don't exist in your account. This call returns one page. Use simulatePrincipalPolicyPages to read subsequent pages. */
export const makeSimulatePrincipalPolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(simulatePrincipalPolicyOperation()),
  );

/** Adds one or more tags to an IAM instance profile. If a tag with the same key name already exists, then that tag is overwritten with the new value. Success means AWS accepted the request. */
export const makeTagInstanceProfile = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(tagInstanceProfileOperation()),
  );

/** Adds one or more tags to an IAM virtual multi-factor authentication (MFA) device. If a tag with the same key name already exists, then that tag is overwritten with the new value. Success means AWS accepted the request. */
export const makeTagMFADevice = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(tagMFADeviceOperation()),
  );

/** Adds one or more tags to an OpenID Connect (OIDC)-compatible identity provider. For more information about these providers, see About web identity federation. If a tag with the same key name already exists, then that tag is overwritten with the new value. Success means AWS accepted the request. */
export const makeTagOpenIDConnectProvider = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(tagOpenIDConnectProviderOperation()),
  );

/** Adds one or more tags to an IAM customer managed policy. If a tag with the same key name already exists, then that tag is overwritten with the new value. Success means AWS accepted the request. */
export const makeTagPolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(tagPolicyOperation()),
  );

/** Adds one or more tags to an IAM role. The role can be a regular role or a service-linked role. If a tag with the same key name already exists, then that tag is overwritten with the new value. Success means AWS accepted the request. */
export const makeTagRole = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(tagRoleOperation()),
  );

/** Adds one or more tags to a Security Assertion Markup Language (SAML) identity provider. For more information about these providers, see About SAML 2.0-based federation . If a tag with the same key name already exists, then that tag is overwritten with the new value. Success means AWS accepted the request. */
export const makeTagSAMLProvider = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(tagSAMLProviderOperation()),
  );

/** Adds one or more tags to an IAM server certificate. If a tag with the same key name already exists, then that tag is overwritten with the new value. Success means AWS accepted the request. */
export const makeTagServerCertificate = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(tagServerCertificateOperation()),
  );

/** Adds one or more tags to an IAM user. If a tag with the same key name already exists, then that tag is overwritten with the new value. Success means AWS accepted the request. */
export const makeTagUser = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(tagUserOperation()),
  );

/** Removes the specified tags from the IAM instance profile. For more information about tagging, see Tagging IAM resources in the IAM User Guide. Success means AWS accepted the request. */
export const makeUntagInstanceProfile = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(untagInstanceProfileOperation()),
  );

/** Removes the specified tags from the IAM virtual multi-factor authentication (MFA) device. For more information about tagging, see Tagging IAM resources in the IAM User Guide. Success means AWS accepted the request. */
export const makeUntagMFADevice = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(untagMFADeviceOperation()),
  );

/** Removes the specified tags from the specified OpenID Connect (OIDC)-compatible identity provider in IAM. For more information about OIDC providers, see About web identity federation. For more information about tagging, see Tagging IAM resources in the IAM User Guide. Success means AWS accepted the request. */
export const makeUntagOpenIDConnectProvider = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(untagOpenIDConnectProviderOperation()),
  );

/** Removes the specified tags from the customer managed policy. For more information about tagging, see Tagging IAM resources in the IAM User Guide. Success means AWS accepted the request. */
export const makeUntagPolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(untagPolicyOperation()),
  );

/** Removes the specified tags from the role. For more information about tagging, see Tagging IAM resources in the IAM User Guide. Success means AWS accepted the request. */
export const makeUntagRole = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(untagRoleOperation()),
  );

/** Removes the specified tags from the specified Security Assertion Markup Language (SAML) identity provider in IAM. For more information about these providers, see About web identity federation. For more information about tagging, see Tagging IAM resources in the IAM User Guide. Success means AWS accepted the request. */
export const makeUntagSAMLProvider = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(untagSAMLProviderOperation()),
  );

/** Removes the specified tags from the IAM server certificate. For more information about tagging, see Tagging IAM resources in the IAM User Guide. Success means AWS accepted the request. */
export const makeUntagServerCertificate = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(untagServerCertificateOperation()),
  );

/** Removes the specified tags from the user. For more information about tagging, see Tagging IAM resources in the IAM User Guide. Success means AWS accepted the request. */
export const makeUntagUser = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(untagUserOperation()),
  );

/** Changes the status of the specified access key from Active to Inactive, or vice versa. This operation can be used to disable a user's key as part of a key rotation workflow. Success means AWS accepted the request. */
export const makeUpdateAccessKey = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(updateAccessKeyOperation()),
  );

/** Updates the password policy settings for the Amazon Web Services account. Success means AWS accepted the request. */
export const makeUpdateAccountPasswordPolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(updateAccountPasswordPolicyOperation()),
  );

/** Updates the policy that grants an IAM entity permission to assume a role. This is typically referred to as the "role trust policy". For more information about roles, see Using roles to delegate permissions and federate identities. Success means AWS accepted the request. */
export const makeUpdateAssumeRolePolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(updateAssumeRolePolicyOperation()),
  );

/** Updates an existing delegation request with additional information. When the delegation request is updated, it reaches the PENDING_APPROVAL state. Success means AWS accepted the request. */
export const makeUpdateDelegationRequest = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(updateDelegationRequestOperation()),
  );

/** Updates the name and/or the path of the specified IAM group. Success means AWS accepted the request. */
export const makeUpdateGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(updateGroupOperation()),
  );

/** Changes the password for the specified IAM user. You can use the CLI, the Amazon Web Services API, or the Users page in the IAM console to change the password for any IAM user. Use ChangePassword to change your own password in the My Security Credentials page in the Amazon Web Services Management Console. Success means AWS accepted the request. */
export const makeUpdateLoginProfile = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(updateLoginProfileOperation()),
  );

/** Replaces the existing list of server certificate thumbprints associated with an OpenID Connect (OIDC) provider resource object with a new list of thumbprints. Success means AWS accepted the request. */
export const makeUpdateOpenIDConnectProviderThumbprint = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(
      updateOpenIDConnectProviderThumbprintOperation(),
    ),
  );

/** Updates the description or maximum session duration setting of a role. Success means AWS accepted the request. */
export const makeUpdateRole = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(updateRoleOperation()),
  );

/** Use UpdateRole instead. */
export const makeUpdateRoleDescription = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(updateRoleDescriptionOperation()),
  );

/** Updates the metadata document, SAML encryption settings, and private keys for an existing SAML provider. To rotate private keys, add your new private key and then remove the old key in a separate request. */
export const makeUpdateSAMLProvider = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(updateSAMLProviderOperation()),
  );

/** Sets the status of an IAM user's SSH public key to active or inactive. SSH public keys that are inactive cannot be used for authentication. This operation can be used to disable a user's SSH public key as part of a key rotation work flow. Success means AWS accepted the request. */
export const makeUpdateSSHPublicKey = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(updateSSHPublicKeyOperation()),
  );

/** Updates the name and/or the path of the specified server certificate stored in IAM. Success means AWS accepted the request. */
export const makeUpdateServerCertificate = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(updateServerCertificateOperation()),
  );

/** Sets the status of a service-specific credential to Active or Inactive. Service-specific credentials that are inactive cannot be used for authentication to the service. This operation can be used to disable a user's service-specific credential as part of a credential rotation work flow. Success means AWS accepted the request. */
export const makeUpdateServiceSpecificCredential = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(updateServiceSpecificCredentialOperation()),
  );

/** Changes the status of the specified user signing certificate from active to disabled, or vice versa. This operation can be used to disable an IAM user's signing certificate as part of a certificate rotation work flow. Success means AWS accepted the request. */
export const makeUpdateSigningCertificate = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(updateSigningCertificateOperation()),
  );

/** Updates the name and/or the path of the specified IAM user. Success means AWS accepted the request. */
export const makeUpdateUser = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(updateUserOperation()),
  );

/** Uploads an SSH public key and associates it with the specified IAM user. */
export const makeUploadSSHPublicKey = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(uploadSSHPublicKeyOperation()),
  );

/** Uploads a server certificate entity for the Amazon Web Services account. The server certificate entity includes a public key certificate, a private key, and an optional certificate chain, which should all be PEM-encoded. */
export const makeUploadServerCertificate = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(uploadServerCertificateOperation()),
  );

/** Uploads an X.509 signing certificate and associates it with the specified IAM user. Some Amazon Web Services services require you to use certificates to validate requests that are signed with a corresponding private key. When you upload the certificate, its default status is Active. */
export const makeUploadSigningCertificate = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(iamService)(uploadSigningCertificateOperation()),
  );

/** The makeIAMClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeIAMClient = /* @__PURE__ */ FxEffect.map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(iamService);
  const bindOperationPages = aws.bindOperationPages(iamService);
  const getAccountAuthorizationDetailsOperationDefinition =
    getAccountAuthorizationDetailsOperation();
  const getGroupOperationDefinition = getGroupOperation();
  const listAccessKeysOperationDefinition = listAccessKeysOperation();
  const listAccountAliasesOperationDefinition = listAccountAliasesOperation();
  const listAttachedGroupPoliciesOperationDefinition =
    listAttachedGroupPoliciesOperation();
  const listAttachedRolePoliciesOperationDefinition =
    listAttachedRolePoliciesOperation();
  const listAttachedUserPoliciesOperationDefinition =
    listAttachedUserPoliciesOperation();
  const listEntitiesForPolicyOperationDefinition =
    listEntitiesForPolicyOperation();
  const listGroupPoliciesOperationDefinition = listGroupPoliciesOperation();
  const listGroupsOperationDefinition = listGroupsOperation();
  const listGroupsForUserOperationDefinition = listGroupsForUserOperation();
  const listInstanceProfileTagsOperationDefinition =
    listInstanceProfileTagsOperation();
  const listInstanceProfilesOperationDefinition =
    listInstanceProfilesOperation();
  const listInstanceProfilesForRoleOperationDefinition =
    listInstanceProfilesForRoleOperation();
  const listMFADeviceTagsOperationDefinition = listMFADeviceTagsOperation();
  const listMFADevicesOperationDefinition = listMFADevicesOperation();
  const listOpenIDConnectProviderTagsOperationDefinition =
    listOpenIDConnectProviderTagsOperation();
  const listPoliciesOperationDefinition = listPoliciesOperation();
  const listPolicyTagsOperationDefinition = listPolicyTagsOperation();
  const listPolicyVersionsOperationDefinition = listPolicyVersionsOperation();
  const listRolePoliciesOperationDefinition = listRolePoliciesOperation();
  const listRoleTagsOperationDefinition = listRoleTagsOperation();
  const listRolesOperationDefinition = listRolesOperation();
  const listSAMLProviderTagsOperationDefinition =
    listSAMLProviderTagsOperation();
  const listSSHPublicKeysOperationDefinition = listSSHPublicKeysOperation();
  const listServerCertificateTagsOperationDefinition =
    listServerCertificateTagsOperation();
  const listServerCertificatesOperationDefinition =
    listServerCertificatesOperation();
  const listSigningCertificatesOperationDefinition =
    listSigningCertificatesOperation();
  const listUserPoliciesOperationDefinition = listUserPoliciesOperation();
  const listUserTagsOperationDefinition = listUserTagsOperation();
  const listUsersOperationDefinition = listUsersOperation();
  const listVirtualMFADevicesOperationDefinition =
    listVirtualMFADevicesOperation();
  const simulateCustomPolicyOperationDefinition =
    simulateCustomPolicyOperation();
  const simulatePrincipalPolicyOperationDefinition =
    simulatePrincipalPolicyOperation();
  return {
    /** Accepts a delegation request, granting the requested temporary access. Success means AWS accepted the request. */
    acceptDelegationRequest: bindOperation(acceptDelegationRequestOperation()),
    /** Creates an IAM role from the specified role template. The new role takes its configuration—including its name, path, trust policy, inline and managed policies, permissions boundary, tags, and maximum session duration—from the role template version that you specify. For more information about roles, see IAM roles in the IAM User Guide. */
    acquireRole: bindOperation(acquireRoleOperation()),
    /** Adds a new client ID (also known as audience) to the list of client IDs already registered for the specified IAM OpenID Connect (OIDC) provider resource. Success means AWS accepted the request. */
    addClientIDToOpenIDConnectProvider: bindOperation(
      addClientIDToOpenIDConnectProviderOperation(),
    ),
    /** Adds the specified IAM role to the specified instance profile. An instance profile can contain only one role, and this quota cannot be increased. You can remove the existing role and then add a different role to an instance profile. You must then wait for the change to appear across all of Amazon Web Services because of eventual consistency. To force the change, you must disassociate the instance profile and then associate the instance profile, or you can stop your instance and then restart it. Success means AWS accepted the request. */
    addRoleToInstanceProfile: bindOperation(
      addRoleToInstanceProfileOperation(),
    ),
    /** Adds the specified user to the specified group. Success means AWS accepted the request. */
    addUserToGroup: bindOperation(addUserToGroupOperation()),
    /** Associates a delegation request with the current identity. Success means AWS accepted the request. */
    associateDelegationRequest: bindOperation(
      associateDelegationRequestOperation(),
    ),
    /** Attaches the specified managed policy to the specified IAM group. Success means AWS accepted the request. */
    attachGroupPolicy: bindOperation(attachGroupPolicyOperation()),
    /** Attaches the specified managed policy to the specified IAM role. When you attach a managed policy to a role, the managed policy becomes part of the role's permission (access) policy. Success means AWS accepted the request. */
    attachRolePolicy: bindOperation(attachRolePolicyOperation()),
    /** Attaches the specified managed policy to the specified user. Success means AWS accepted the request. */
    attachUserPolicy: bindOperation(attachUserPolicyOperation()),
    /** Changes the password of the IAM user who is calling this operation. This operation can be performed using the CLI, the Amazon Web Services API, or the My Security Credentials page in the Amazon Web Services Management Console. The Amazon Web Services account root user password is not affected by this operation. Success means AWS accepted the request. */
    changePassword: bindOperation(changePasswordOperation()),
    /** Creates a new Amazon Web Services secret access key and corresponding Amazon Web Services access key ID for the specified user. The default status for new keys is Active. */
    createAccessKey: bindOperation(createAccessKeyOperation()),
    /** Creates an alias for your Amazon Web Services account. For information about using an Amazon Web Services account alias, see Creating, deleting, and listing an Amazon Web Services account alias in the Amazon Web Services Sign-In User Guide. Success means AWS accepted the request. */
    createAccountAlias: bindOperation(createAccountAliasOperation()),
    /** Creates an IAM delegation request for temporary access delegation. */
    createDelegationRequest: bindOperation(createDelegationRequestOperation()),
    /** Creates a new group. */
    createGroup: bindOperation(createGroupOperation()),
    /** Creates a new instance profile. For information about instance profiles, see Using roles for applications on Amazon EC2 in the IAM User Guide, and Instance profiles in the Amazon EC2 User Guide. */
    createInstanceProfile: bindOperation(createInstanceProfileOperation()),
    /** Creates a password for the specified IAM user. A password allows an IAM user to access Amazon Web Services services through the Amazon Web Services Management Console. */
    createLoginProfile: bindOperation(createLoginProfileOperation()),
    /** Creates an IAM entity to describe an identity provider (IdP) that supports OpenID Connect (OIDC). */
    createOpenIDConnectProvider: bindOperation(
      createOpenIDConnectProviderOperation(),
    ),
    /** Creates a new managed policy for your Amazon Web Services account. */
    createPolicy: bindOperation(createPolicyOperation()),
    /** Creates a new version of the specified managed policy. To update a managed policy, you create a new policy version. A managed policy can have up to five versions. If the policy has five versions, you must delete an existing version using DeletePolicyVersion before you create a new version. */
    createPolicyVersion: bindOperation(createPolicyVersionOperation()),
    /** Creates a new role for your Amazon Web Services account. */
    createRole: bindOperation(createRoleOperation()),
    /** Creates an IAM resource that describes an identity provider (IdP) that supports SAML 2.0. */
    createSAMLProvider: bindOperation(createSAMLProviderOperation()),
    /** Creates an IAM role that is linked to a specific Amazon Web Services service. The service controls the attached policies and when the role can be deleted. This helps ensure that the service is not broken by an unexpectedly changed or deleted role, which could put your Amazon Web Services resources into an unknown state. Allowing the service to control the role helps improve service stability and proper cleanup when a service and its role are no longer needed. For more information, see Using service-linked roles in the IAM User Guide. */
    createServiceLinkedRole: bindOperation(createServiceLinkedRoleOperation()),
    /** Generates a set of credentials consisting of a user name and password that can be used to access the service specified in the request. These credentials are generated by IAM, and can be used only for the specified service. */
    createServiceSpecificCredential: bindOperation(
      createServiceSpecificCredentialOperation(),
    ),
    /** Creates a new IAM user for your Amazon Web Services account. */
    createUser: bindOperation(createUserOperation()),
    /** Creates a new virtual MFA device for the Amazon Web Services account. After creating the virtual MFA, use EnableMFADevice to attach the MFA device to an IAM user. For more information about creating and working with virtual MFA devices, see Using a virtual MFA device in the IAM User Guide. */
    createVirtualMFADevice: bindOperation(createVirtualMFADeviceOperation()),
    /** Deactivates the specified MFA device and removes it from association with the user name for which it was originally enabled. Success means AWS accepted the request. */
    deactivateMFADevice: bindOperation(deactivateMFADeviceOperation()),
    /** Deletes the access key pair associated with the specified IAM user. Success means AWS accepted the request. */
    deleteAccessKey: bindOperation(deleteAccessKeyOperation()),
    /** Deletes the specified Amazon Web Services account alias. For information about using an Amazon Web Services account alias, see Creating, deleting, and listing an Amazon Web Services account alias in the Amazon Web Services Sign-In User Guide. Success means AWS accepted the request. */
    deleteAccountAlias: bindOperation(deleteAccountAliasOperation()),
    /** Deletes the password policy for the Amazon Web Services account. There are no parameters. Success means AWS accepted the request. */
    deleteAccountPasswordPolicy: bindOperation(
      deleteAccountPasswordPolicyOperation(),
    ),
    /** Deletes the specified IAM group. The group must not contain any users or have any attached policies. Success means AWS accepted the request. */
    deleteGroup: bindOperation(deleteGroupOperation()),
    /** Deletes the specified inline policy that is embedded in the specified IAM group. Success means AWS accepted the request. */
    deleteGroupPolicy: bindOperation(deleteGroupPolicyOperation()),
    /** Deletes the specified instance profile. The instance profile must not have an associated role. Success means AWS accepted the request. */
    deleteInstanceProfile: bindOperation(deleteInstanceProfileOperation()),
    /** Deletes the password for the specified IAM user or root user, For more information, see Managing passwords for IAM users. Success means AWS accepted the request. */
    deleteLoginProfile: bindOperation(deleteLoginProfileOperation()),
    /** Deletes an OpenID Connect identity provider (IdP) resource object in IAM. Success means AWS accepted the request. */
    deleteOpenIDConnectProvider: bindOperation(
      deleteOpenIDConnectProviderOperation(),
    ),
    /** Deletes the specified managed policy. Success means AWS accepted the request. */
    deletePolicy: bindOperation(deletePolicyOperation()),
    /** Deletes the specified version from the specified managed policy. Success means AWS accepted the request. */
    deletePolicyVersion: bindOperation(deletePolicyVersionOperation()),
    /** Deletes the specified role. Unlike the Amazon Web Services Management Console, when you delete a role programmatically, you must delete the items attached to the role manually, or the deletion fails. For more information, see Deleting an IAM role. Before attempting to delete a role, remove the following attached items: Success means AWS accepted the request. */
    deleteRole: bindOperation(deleteRoleOperation()),
    /** Deletes the permissions boundary for the specified IAM role. Success means AWS accepted the request. */
    deleteRolePermissionsBoundary: bindOperation(
      deleteRolePermissionsBoundaryOperation(),
    ),
    /** Deletes the specified inline policy that is embedded in the specified IAM role. Success means AWS accepted the request. */
    deleteRolePolicy: bindOperation(deleteRolePolicyOperation()),
    /** Deletes a SAML provider resource in IAM. Success means AWS accepted the request. */
    deleteSAMLProvider: bindOperation(deleteSAMLProviderOperation()),
    /** Deletes the specified SSH public key. Success means AWS accepted the request. */
    deleteSSHPublicKey: bindOperation(deleteSSHPublicKeyOperation()),
    /** Deletes the specified server certificate. Success means AWS accepted the request. */
    deleteServerCertificate: bindOperation(deleteServerCertificateOperation()),
    /** Submits a service-linked role deletion request and returns a DeletionTaskId, which you can use to check the status of the deletion. Before you call this operation, confirm that the role has no active sessions and that any resources used by the role in the linked service are deleted. If you call this operation more than once for the same service-linked role and an earlier deletion task is not complete, then the DeletionTaskId of the earlier request is returned. */
    deleteServiceLinkedRole: bindOperation(deleteServiceLinkedRoleOperation()),
    /** Deletes the specified service-specific credential. Success means AWS accepted the request. */
    deleteServiceSpecificCredential: bindOperation(
      deleteServiceSpecificCredentialOperation(),
    ),
    /** Deletes a signing certificate associated with the specified IAM user. Success means AWS accepted the request. */
    deleteSigningCertificate: bindOperation(
      deleteSigningCertificateOperation(),
    ),
    /** Deletes the specified IAM user. Unlike the Amazon Web Services Management Console, when you delete a user programmatically, you must delete the items attached to the user manually, or the deletion fails. For more information, see Deleting an IAM user. Before attempting to delete a user, remove the following items: Success means AWS accepted the request. */
    deleteUser: bindOperation(deleteUserOperation()),
    /** Deletes the permissions boundary for the specified IAM user. Success means AWS accepted the request. */
    deleteUserPermissionsBoundary: bindOperation(
      deleteUserPermissionsBoundaryOperation(),
    ),
    /** Deletes the specified inline policy that is embedded in the specified IAM user. Success means AWS accepted the request. */
    deleteUserPolicy: bindOperation(deleteUserPolicyOperation()),
    /** Deletes a virtual MFA device. Success means AWS accepted the request. */
    deleteVirtualMFADevice: bindOperation(deleteVirtualMFADeviceOperation()),
    /** Removes the specified managed policy from the specified IAM group. Success means AWS accepted the request. */
    detachGroupPolicy: bindOperation(detachGroupPolicyOperation()),
    /** Removes the specified managed policy from the specified role. Success means AWS accepted the request. */
    detachRolePolicy: bindOperation(detachRolePolicyOperation()),
    /** Removes the specified managed policy from the specified user. Success means AWS accepted the request. */
    detachUserPolicy: bindOperation(detachUserPolicyOperation()),
    /** Disables the management of privileged root user credentials across member accounts in your organization. When you disable this feature, the management account and the delegated administrator for IAM can no longer manage root user credentials for member accounts in your organization. */
    disableOrganizationsRootCredentialsManagement: bindOperation(
      disableOrganizationsRootCredentialsManagementOperation(),
    ),
    /** Disables root user sessions for privileged tasks across member accounts in your organization. When you disable this feature, the management account and the delegated administrator for IAM can no longer perform privileged tasks on member accounts in your organization. */
    disableOrganizationsRootSessions: bindOperation(
      disableOrganizationsRootSessionsOperation(),
    ),
    /** Disables the outbound identity federation feature for your Amazon Web Services account. When disabled, IAM principals in the account cannot use the GetWebIdentityToken API to obtain JSON Web Tokens (JWTs) for authentication with external services. This operation does not affect tokens that were issued before the feature was disabled. Success means AWS accepted the request. */
    disableOutboundWebIdentityFederation: bindOperation(
      disableOutboundWebIdentityFederationOperation(),
    ),
    /** Enables the specified MFA device and associates it with the specified IAM user. When enabled, the MFA device is required for every subsequent login by the IAM user associated with the device. Success means AWS accepted the request. */
    enableMFADevice: bindOperation(enableMFADeviceOperation()),
    /** Enables the management of privileged root user credentials across member accounts in your organization. When you enable root credentials management for centralized root access, the management account and the delegated administrator for IAM can manage root user credentials for member accounts in your organization. */
    enableOrganizationsRootCredentialsManagement: bindOperation(
      enableOrganizationsRootCredentialsManagementOperation(),
    ),
    /** Allows the management account or delegated administrator to perform privileged tasks on member accounts in your organization. For more information, see Centrally manage root access for member accounts in the Identity and Access Management User Guide. */
    enableOrganizationsRootSessions: bindOperation(
      enableOrganizationsRootSessionsOperation(),
    ),
    /** Enables the outbound identity federation feature for your Amazon Web Services account. When enabled, IAM principals in your account can use the GetWebIdentityToken API to obtain JSON Web Tokens (JWTs) for secure authentication with external services. This operation also generates a unique issuer URL for your Amazon Web Services account. */
    enableOutboundWebIdentityFederation: bindOperation(
      enableOutboundWebIdentityFederationOperation(),
    ),
    /** Generates a credential report for the Amazon Web Services account. For more information about the credential report, see Getting credential reports in the IAM User Guide. */
    generateCredentialReport: bindOperation(
      generateCredentialReportOperation(),
    ),
    /** Generates a report for service last accessed data for Organizations. You can generate a report for any entities (organization root, organizational unit, or account) or policies in your organization. */
    generateOrganizationsAccessReport: bindOperation(
      generateOrganizationsAccessReportOperation(),
    ),
    /** Generates a report that includes details about when an IAM resource (user, group, role, or policy) was last used in an attempt to access Amazon Web Services services. Recent activity usually appears within four hours. IAM reports activity for at least the last 400 days, or less if your Region began supporting this feature within the last year. For more information, see Regions where data is tracked. For more information about services and actions for which action last accessed information is displayed, see IAM action last accessed information services and actions. */
    generateServiceLastAccessedDetails: bindOperation(
      generateServiceLastAccessedDetailsOperation(),
    ),
    /** Retrieves information about when the specified access key was last used. The information includes the date and time of last use, along with the Amazon Web Services service and Region that were specified in the last request made with that key. */
    getAccessKeyLastUsed: bindOperation(getAccessKeyLastUsedOperation()),
    /** Retrieves information about all IAM users, groups, roles, and policies in your Amazon Web Services account, including their relationships to one another. Use this operation to obtain a snapshot of the configuration of IAM permissions (users, groups, roles, and policies) in your account. This call returns one page. Use getAccountAuthorizationDetailsPages to read subsequent pages. */
    getAccountAuthorizationDetails: bindOperation(
      getAccountAuthorizationDetailsOperationDefinition,
    ),
    /** Retrieves the password policy for the Amazon Web Services account. This tells you the complexity requirements and mandatory rotation periods for the IAM user passwords in your account. For more information about using a password policy, see Managing an IAM password policy. */
    getAccountPasswordPolicy: bindOperation(
      getAccountPasswordPolicyOperation(),
    ),
    /** Retrieves the account-level properties for the caller's Amazon Web Services account. Account properties are configuration settings that control account-wide IAM features such as Role Manager. */
    getAccountProperties: bindOperation(getAccountPropertiesOperation()),
    /** Retrieves information about IAM entity usage and IAM quotas in the Amazon Web Services account. */
    getAccountSummary: bindOperation(getAccountSummaryOperation()),
    /** Gets a list of all of the context keys referenced in the input policies. The policies are supplied as a list of one or more strings. To get the context keys from policies associated with an IAM user, group, or role, use GetContextKeysForPrincipalPolicy. */
    getContextKeysForCustomPolicy: bindOperation(
      getContextKeysForCustomPolicyOperation(),
    ),
    /** Gets a list of all of the context keys referenced in all the IAM policies that are attached to the specified IAM entity. The entity can be an IAM user, group, or role. If you specify a user, then the request also includes all of the policies attached to groups that the user is a member of. */
    getContextKeysForPrincipalPolicy: bindOperation(
      getContextKeysForPrincipalPolicyOperation(),
    ),
    /** Retrieves a credential report for the Amazon Web Services account. For more information about the credential report, see Getting credential reports in the IAM User Guide. */
    getCredentialReport: bindOperation(getCredentialReportOperation()),
    /** Retrieves information about a specific delegation request. */
    getDelegationRequest: bindOperation(getDelegationRequestOperation()),
    /** Returns a list of IAM users that are in the specified IAM group. You can paginate the results using the MaxItems and Marker parameters. This call returns one page. Use getGroupPages to read subsequent pages. */
    getGroup: bindOperation(getGroupOperationDefinition),
    /** Retrieves the specified inline policy document that is embedded in the specified IAM group. */
    getGroupPolicy: bindOperation(getGroupPolicyOperation()),
    /** Retrieves a human readable summary for a given entity. At this time, the only supported entity type is delegation-request */
    getHumanReadableSummary: bindOperation(getHumanReadableSummaryOperation()),
    /** Retrieves information about the specified instance profile, including the instance profile's path, GUID, ARN, and role. For more information about instance profiles, see Using instance profiles in the IAM User Guide. */
    getInstanceProfile: bindOperation(getInstanceProfileOperation()),
    /** Retrieves the user name for the specified IAM user. A login profile is created when you create a password for the user to access the Amazon Web Services Management Console. If the user does not exist or does not have a password, the operation returns a 404 (NoSuchEntity) error. */
    getLoginProfile: bindOperation(getLoginProfileOperation()),
    /** Retrieves information about an MFA device for a specified user. */
    getMFADevice: bindOperation(getMFADeviceOperation()),
    /** Returns information about the specified OpenID Connect (OIDC) provider resource object in IAM. */
    getOpenIDConnectProvider: bindOperation(
      getOpenIDConnectProviderOperation(),
    ),
    /** Retrieves the service last accessed data report for Organizations that was previously generated using the GenerateOrganizationsAccessReport operation. This operation retrieves the status of your report job and the report contents. */
    getOrganizationsAccessReport: bindOperation(
      getOrganizationsAccessReportOperation(),
    ),
    /** Retrieves the configuration information for the outbound identity federation feature in your Amazon Web Services account. The response includes the unique issuer URL for your Amazon Web Services account and the current enabled/disabled status of the feature. Use this operation to obtain the issuer URL that you need to configure trust relationships with external services. */
    getOutboundWebIdentityFederationInfo: bindOperation(
      getOutboundWebIdentityFederationInfoOperation(),
    ),
    /** Retrieves information about the specified managed policy, including the policy's default version and the total number of IAM users, groups, and roles to which the policy is attached. To retrieve the list of the specific users, groups, and roles that the policy is attached to, use ListEntitiesForPolicy. This operation returns metadata about the policy. To retrieve the actual policy document for a specific version of the policy, use GetPolicyVersion. */
    getPolicy: bindOperation(getPolicyOperation()),
    /** Retrieves information about the specified version of the specified managed policy, including the policy document. */
    getPolicyVersion: bindOperation(getPolicyVersionOperation()),
    /** Retrieves information about the specified role, including the role's path, GUID, ARN, and the role's trust policy that grants permission to assume the role. For more information about roles, see IAM roles in the IAM User Guide. */
    getRole: bindOperation(getRoleOperation()),
    /** Retrieves the specified inline policy document that is embedded with the specified IAM role. */
    getRolePolicy: bindOperation(getRolePolicyOperation()),
    /** Retrieves information about a version of the specified role template. Role templates define a reusable configuration—including role name and path patterns, trust policy, inline and managed policies, permissions boundary, tags, and maximum session duration—that you use to create IAM roles with AcquireRole. */
    getRoleTemplateVersion: bindOperation(getRoleTemplateVersionOperation()),
    /** Returns the SAML provider metadocument that was uploaded when the IAM SAML provider resource object was created or updated. */
    getSAMLProvider: bindOperation(getSAMLProviderOperation()),
    /** Retrieves the specified SSH public key, including metadata about the key. */
    getSSHPublicKey: bindOperation(getSSHPublicKeyOperation()),
    /** Retrieves information about the specified server certificate stored in IAM. */
    getServerCertificate: bindOperation(getServerCertificateOperation()),
    /** Retrieves a service last accessed report that was created using the GenerateServiceLastAccessedDetails operation. You can use the JobId parameter in GetServiceLastAccessedDetails to retrieve the status of your report job. When the report is complete, you can retrieve the generated report. The report includes a list of Amazon Web Services services that the resource (user, group, role, or managed policy) can access. */
    getServiceLastAccessedDetails: bindOperation(
      getServiceLastAccessedDetailsOperation(),
    ),
    /** After you generate a group or policy report using the GenerateServiceLastAccessedDetails operation, you can use the JobId parameter in GetServiceLastAccessedDetailsWithEntities. This operation retrieves the status of your report job and a list of entities that could have used group or policy permissions to access the specified service. */
    getServiceLastAccessedDetailsWithEntities: bindOperation(
      getServiceLastAccessedDetailsWithEntitiesOperation(),
    ),
    /** Retrieves the status of your service-linked role deletion. After you use DeleteServiceLinkedRole to submit a service-linked role for deletion, you can use the DeletionTaskId parameter in GetServiceLinkedRoleDeletionStatus to check the status of the deletion. If the deletion fails, this operation returns the reason that it failed, if that information is returned by the service. */
    getServiceLinkedRoleDeletionStatus: bindOperation(
      getServiceLinkedRoleDeletionStatusOperation(),
    ),
    /** Retrieves information about the specified IAM user, including the user's creation date, path, unique ID, and ARN. */
    getUser: bindOperation(getUserOperation()),
    /** Retrieves the specified inline policy document that is embedded in the specified IAM user. */
    getUserPolicy: bindOperation(getUserPolicyOperation()),
    /** Returns information about the access key IDs associated with the specified IAM user. If there is none, the operation returns an empty list. This call returns one page. Use listAccessKeysPages to read subsequent pages. */
    listAccessKeys: bindOperation(listAccessKeysOperationDefinition),
    /** Lists the account alias associated with the Amazon Web Services account (Note: you can have only one). For information about using an Amazon Web Services account alias, see Creating, deleting, and listing an Amazon Web Services account alias in the IAM User Guide. This call returns one page. Use listAccountAliasesPages to read subsequent pages. */
    listAccountAliases: bindOperation(listAccountAliasesOperationDefinition),
    /** Lists all managed policies that are attached to the specified IAM group. This call returns one page. Use listAttachedGroupPoliciesPages to read subsequent pages. */
    listAttachedGroupPolicies: bindOperation(
      listAttachedGroupPoliciesOperationDefinition,
    ),
    /** Lists all managed policies that are attached to the specified IAM role. This call returns one page. Use listAttachedRolePoliciesPages to read subsequent pages. */
    listAttachedRolePolicies: bindOperation(
      listAttachedRolePoliciesOperationDefinition,
    ),
    /** Lists all managed policies that are attached to the specified IAM user. This call returns one page. Use listAttachedUserPoliciesPages to read subsequent pages. */
    listAttachedUserPolicies: bindOperation(
      listAttachedUserPoliciesOperationDefinition,
    ),
    /** Lists delegation requests based on the specified criteria. */
    listDelegationRequests: bindOperation(listDelegationRequestsOperation()),
    /** Lists all IAM users, groups, and roles that the specified managed policy is attached to. This call returns one page. Use listEntitiesForPolicyPages to read subsequent pages. */
    listEntitiesForPolicy: bindOperation(
      listEntitiesForPolicyOperationDefinition,
    ),
    /** Lists the names of the inline policies that are embedded in the specified IAM group. This call returns one page. Use listGroupPoliciesPages to read subsequent pages. */
    listGroupPolicies: bindOperation(listGroupPoliciesOperationDefinition),
    /** Lists the IAM groups that have the specified path prefix. This call returns one page. Use listGroupsPages to read subsequent pages. */
    listGroups: bindOperation(listGroupsOperationDefinition),
    /** Lists the IAM groups that the specified IAM user belongs to. This call returns one page. Use listGroupsForUserPages to read subsequent pages. */
    listGroupsForUser: bindOperation(listGroupsForUserOperationDefinition),
    /** Lists the tags that are attached to the specified IAM instance profile. The returned list of tags is sorted by tag key. For more information about tagging, see Tagging IAM resources in the IAM User Guide. This call returns one page. Use listInstanceProfileTagsPages to read subsequent pages. */
    listInstanceProfileTags: bindOperation(
      listInstanceProfileTagsOperationDefinition,
    ),
    /** Lists the instance profiles that have the specified path prefix. If there are none, the operation returns an empty list. For more information about instance profiles, see Using instance profiles in the IAM User Guide. This call returns one page. Use listInstanceProfilesPages to read subsequent pages. */
    listInstanceProfiles: bindOperation(
      listInstanceProfilesOperationDefinition,
    ),
    /** Lists the instance profiles that have the specified associated IAM role. If there are none, the operation returns an empty list. For more information about instance profiles, go to Using instance profiles in the IAM User Guide. This call returns one page. Use listInstanceProfilesForRolePages to read subsequent pages. */
    listInstanceProfilesForRole: bindOperation(
      listInstanceProfilesForRoleOperationDefinition,
    ),
    /** Lists the tags that are attached to the specified IAM virtual multi-factor authentication (MFA) device. The returned list of tags is sorted by tag key. For more information about tagging, see Tagging IAM resources in the IAM User Guide. This call returns one page. Use listMFADeviceTagsPages to read subsequent pages. */
    listMFADeviceTags: bindOperation(listMFADeviceTagsOperationDefinition),
    /** Lists the MFA devices for an IAM user. If the request includes a IAM user name, then this operation lists all the MFA devices associated with the specified user. If you do not specify a user name, IAM determines the user name implicitly based on the Amazon Web Services access key ID signing the request for this operation. This call returns one page. Use listMFADevicesPages to read subsequent pages. */
    listMFADevices: bindOperation(listMFADevicesOperationDefinition),
    /** Lists the tags that are attached to the specified OpenID Connect (OIDC)-compatible identity provider. The returned list of tags is sorted by tag key. For more information, see About web identity federation. This call returns one page. Use listOpenIDConnectProviderTagsPages to read subsequent pages. */
    listOpenIDConnectProviderTags: bindOperation(
      listOpenIDConnectProviderTagsOperationDefinition,
    ),
    /** Lists information about the IAM OpenID Connect (OIDC) provider resource objects defined in the Amazon Web Services account. */
    listOpenIDConnectProviders: bindOperation(
      listOpenIDConnectProvidersOperation(),
    ),
    /** Lists the centralized root access features enabled for your organization. For more information, see Centrally manage root access for member accounts. */
    listOrganizationsFeatures: bindOperation(
      listOrganizationsFeaturesOperation(),
    ),
    /** Lists all the managed policies that are available in your Amazon Web Services account, including your own customer-defined managed policies and all Amazon Web Services managed policies. This call returns one page. Use listPoliciesPages to read subsequent pages. */
    listPolicies: bindOperation(listPoliciesOperationDefinition),
    /** Retrieves a list of policies that the IAM identity (user, group, or role) can use to access each specified service. */
    listPoliciesGrantingServiceAccess: bindOperation(
      listPoliciesGrantingServiceAccessOperation(),
    ),
    /** Lists the tags that are attached to the specified IAM customer managed policy. The returned list of tags is sorted by tag key. For more information about tagging, see Tagging IAM resources in the IAM User Guide. This call returns one page. Use listPolicyTagsPages to read subsequent pages. */
    listPolicyTags: bindOperation(listPolicyTagsOperationDefinition),
    /** Lists information about the versions of the specified managed policy, including the version that is currently set as the policy's default version. This call returns one page. Use listPolicyVersionsPages to read subsequent pages. */
    listPolicyVersions: bindOperation(listPolicyVersionsOperationDefinition),
    /** Lists the names of the inline policies that are embedded in the specified IAM role. This call returns one page. Use listRolePoliciesPages to read subsequent pages. */
    listRolePolicies: bindOperation(listRolePoliciesOperationDefinition),
    /** Lists the tags that are attached to the specified role. The returned list of tags is sorted by tag key. For more information about tagging, see Tagging IAM resources in the IAM User Guide. This call returns one page. Use listRoleTagsPages to read subsequent pages. */
    listRoleTags: bindOperation(listRoleTagsOperationDefinition),
    /** Lists the IAM roles that have the specified path prefix. If there are none, the operation returns an empty list. For more information about roles, see IAM roles in the IAM User Guide. This call returns one page. Use listRolesPages to read subsequent pages. */
    listRoles: bindOperation(listRolesOperationDefinition),
    /** Lists the tags that are attached to the specified Security Assertion Markup Language (SAML) identity provider. The returned list of tags is sorted by tag key. For more information, see About SAML 2.0-based federation. This call returns one page. Use listSAMLProviderTagsPages to read subsequent pages. */
    listSAMLProviderTags: bindOperation(
      listSAMLProviderTagsOperationDefinition,
    ),
    /** Lists the SAML provider resource objects defined in IAM in the account. IAM resource-listing operations return a subset of the available attributes for the resource. For example, this operation does not return tags, even though they are an attribute of the returned object. To view all of the information for a SAML provider, see GetSAMLProvider. */
    listSAMLProviders: bindOperation(listSAMLProvidersOperation()),
    /** Returns information about the SSH public keys associated with the specified IAM user. If none exists, the operation returns an empty list. This call returns one page. Use listSSHPublicKeysPages to read subsequent pages. */
    listSSHPublicKeys: bindOperation(listSSHPublicKeysOperationDefinition),
    /** Lists the tags that are attached to the specified IAM server certificate. The returned list of tags is sorted by tag key. For more information about tagging, see Tagging IAM resources in the IAM User Guide. This call returns one page. Use listServerCertificateTagsPages to read subsequent pages. */
    listServerCertificateTags: bindOperation(
      listServerCertificateTagsOperationDefinition,
    ),
    /** Lists the server certificates stored in IAM that have the specified path prefix. If none exist, the operation returns an empty list. This call returns one page. Use listServerCertificatesPages to read subsequent pages. */
    listServerCertificates: bindOperation(
      listServerCertificatesOperationDefinition,
    ),
    /** Returns information about the service-specific credentials associated with the specified IAM user. If none exists, the operation returns an empty list. The service-specific credentials returned by this operation are used only for authenticating the IAM user to a specific service. For more information about using service-specific credentials to authenticate to an Amazon Web Services service, refer to the following docs: */
    listServiceSpecificCredentials: bindOperation(
      listServiceSpecificCredentialsOperation(),
    ),
    /** Returns information about the signing certificates associated with the specified IAM user. If none exists, the operation returns an empty list. This call returns one page. Use listSigningCertificatesPages to read subsequent pages. */
    listSigningCertificates: bindOperation(
      listSigningCertificatesOperationDefinition,
    ),
    /** Lists the names of the inline policies embedded in the specified IAM user. This call returns one page. Use listUserPoliciesPages to read subsequent pages. */
    listUserPolicies: bindOperation(listUserPoliciesOperationDefinition),
    /** Lists the tags that are attached to the specified IAM user. The returned list of tags is sorted by tag key. For more information about tagging, see Tagging IAM resources in the IAM User Guide. This call returns one page. Use listUserTagsPages to read subsequent pages. */
    listUserTags: bindOperation(listUserTagsOperationDefinition),
    /** Lists the IAM users that have the specified path prefix. If no path prefix is specified, the operation returns all users in the Amazon Web Services account. If there are none, the operation returns an empty list. This call returns one page. Use listUsersPages to read subsequent pages. */
    listUsers: bindOperation(listUsersOperationDefinition),
    /** Lists the virtual MFA devices defined in the Amazon Web Services account by assignment status. If you do not specify an assignment status, the operation returns a list of all virtual MFA devices. Assignment status can be Assigned, Unassigned, or Any. This call returns one page. Use listVirtualMFADevicesPages to read subsequent pages. */
    listVirtualMFADevices: bindOperation(
      listVirtualMFADevicesOperationDefinition,
    ),
    /** Sets account-level properties for the caller's Amazon Web Services account. Account properties are configuration settings that control account-wide IAM features such as Role Manager. */
    putAccountProperties: bindOperation(putAccountPropertiesOperation()),
    /** Adds or updates an inline policy document that is embedded in the specified IAM group. Success means AWS accepted the request. */
    putGroupPolicy: bindOperation(putGroupPolicyOperation()),
    /** Adds or updates the policy that is specified as the IAM role's permissions boundary. You can use an Amazon Web Services managed policy or a customer managed policy to set the boundary for a role. Use the boundary to control the maximum permissions that the role can have. Setting a permissions boundary is an advanced feature that can affect the permissions for the role. Success means AWS accepted the request. */
    putRolePermissionsBoundary: bindOperation(
      putRolePermissionsBoundaryOperation(),
    ),
    /** Adds or updates an inline policy document that is embedded in the specified IAM role. Success means AWS accepted the request. */
    putRolePolicy: bindOperation(putRolePolicyOperation()),
    /** Adds or updates the policy that is specified as the IAM user's permissions boundary. You can use an Amazon Web Services managed policy or a customer managed policy to set the boundary for a user. Use the boundary to control the maximum permissions that the user can have. Setting a permissions boundary is an advanced feature that can affect the permissions for the user. Success means AWS accepted the request. */
    putUserPermissionsBoundary: bindOperation(
      putUserPermissionsBoundaryOperation(),
    ),
    /** Adds or updates an inline policy document that is embedded in the specified IAM user. Success means AWS accepted the request. */
    putUserPolicy: bindOperation(putUserPolicyOperation()),
    /** Rejects a delegation request, denying the requested temporary access. Success means AWS accepted the request. */
    rejectDelegationRequest: bindOperation(rejectDelegationRequestOperation()),
    /** Removes the specified client ID (also known as audience) from the list of client IDs registered for the specified IAM OpenID Connect (OIDC) provider resource object. Success means AWS accepted the request. */
    removeClientIDFromOpenIDConnectProvider: bindOperation(
      removeClientIDFromOpenIDConnectProviderOperation(),
    ),
    /** Removes the specified IAM role from the specified Amazon EC2 instance profile. Success means AWS accepted the request. */
    removeRoleFromInstanceProfile: bindOperation(
      removeRoleFromInstanceProfileOperation(),
    ),
    /** Removes the specified user from the specified group. Success means AWS accepted the request. */
    removeUserFromGroup: bindOperation(removeUserFromGroupOperation()),
    /** Resets the password for a service-specific credential. The new password is Amazon Web Services generated and cryptographically strong. It cannot be configured by the user. Resetting the password immediately invalidates the previous password associated with this user. */
    resetServiceSpecificCredential: bindOperation(
      resetServiceSpecificCredentialOperation(),
    ),
    /** Synchronizes the specified MFA device with its IAM resource object on the Amazon Web Services servers. Success means AWS accepted the request. */
    resyncMFADevice: bindOperation(resyncMFADeviceOperation()),
    /** Sends the exchange token for an accepted delegation request. Success means AWS accepted the request. */
    sendDelegationToken: bindOperation(sendDelegationTokenOperation()),
    /** Sets the specified version of the specified policy as the policy's default (operative) version. Success means AWS accepted the request. */
    setDefaultPolicyVersion: bindOperation(setDefaultPolicyVersionOperation()),
    /** Sets the specified version of the global endpoint token as the token version used for the Amazon Web Services account. Success means AWS accepted the request. */
    setSecurityTokenServicePreferences: bindOperation(
      setSecurityTokenServicePreferencesOperation(),
    ),
    /** Simulate how a set of IAM policies and optionally a resource-based policy works with a list of API operations and Amazon Web Services resources to determine the policies' effective permissions. The policies are provided as strings. This call returns one page. Use simulateCustomPolicyPages to read subsequent pages. */
    simulateCustomPolicy: bindOperation(
      simulateCustomPolicyOperationDefinition,
    ),
    /** Simulate how a set of IAM policies attached to an IAM entity works with a list of API operations and Amazon Web Services resources to determine the policies' effective permissions. The entity can be an IAM user, group, or role. If you specify a user, then the simulation also includes all of the policies that are attached to groups that the user belongs to. You can simulate resources that don't exist in your account. This call returns one page. Use simulatePrincipalPolicyPages to read subsequent pages. */
    simulatePrincipalPolicy: bindOperation(
      simulatePrincipalPolicyOperationDefinition,
    ),
    /** Adds one or more tags to an IAM instance profile. If a tag with the same key name already exists, then that tag is overwritten with the new value. Success means AWS accepted the request. */
    tagInstanceProfile: bindOperation(tagInstanceProfileOperation()),
    /** Adds one or more tags to an IAM virtual multi-factor authentication (MFA) device. If a tag with the same key name already exists, then that tag is overwritten with the new value. Success means AWS accepted the request. */
    tagMFADevice: bindOperation(tagMFADeviceOperation()),
    /** Adds one or more tags to an OpenID Connect (OIDC)-compatible identity provider. For more information about these providers, see About web identity federation. If a tag with the same key name already exists, then that tag is overwritten with the new value. Success means AWS accepted the request. */
    tagOpenIDConnectProvider: bindOperation(
      tagOpenIDConnectProviderOperation(),
    ),
    /** Adds one or more tags to an IAM customer managed policy. If a tag with the same key name already exists, then that tag is overwritten with the new value. Success means AWS accepted the request. */
    tagPolicy: bindOperation(tagPolicyOperation()),
    /** Adds one or more tags to an IAM role. The role can be a regular role or a service-linked role. If a tag with the same key name already exists, then that tag is overwritten with the new value. Success means AWS accepted the request. */
    tagRole: bindOperation(tagRoleOperation()),
    /** Adds one or more tags to a Security Assertion Markup Language (SAML) identity provider. For more information about these providers, see About SAML 2.0-based federation . If a tag with the same key name already exists, then that tag is overwritten with the new value. Success means AWS accepted the request. */
    tagSAMLProvider: bindOperation(tagSAMLProviderOperation()),
    /** Adds one or more tags to an IAM server certificate. If a tag with the same key name already exists, then that tag is overwritten with the new value. Success means AWS accepted the request. */
    tagServerCertificate: bindOperation(tagServerCertificateOperation()),
    /** Adds one or more tags to an IAM user. If a tag with the same key name already exists, then that tag is overwritten with the new value. Success means AWS accepted the request. */
    tagUser: bindOperation(tagUserOperation()),
    /** Removes the specified tags from the IAM instance profile. For more information about tagging, see Tagging IAM resources in the IAM User Guide. Success means AWS accepted the request. */
    untagInstanceProfile: bindOperation(untagInstanceProfileOperation()),
    /** Removes the specified tags from the IAM virtual multi-factor authentication (MFA) device. For more information about tagging, see Tagging IAM resources in the IAM User Guide. Success means AWS accepted the request. */
    untagMFADevice: bindOperation(untagMFADeviceOperation()),
    /** Removes the specified tags from the specified OpenID Connect (OIDC)-compatible identity provider in IAM. For more information about OIDC providers, see About web identity federation. For more information about tagging, see Tagging IAM resources in the IAM User Guide. Success means AWS accepted the request. */
    untagOpenIDConnectProvider: bindOperation(
      untagOpenIDConnectProviderOperation(),
    ),
    /** Removes the specified tags from the customer managed policy. For more information about tagging, see Tagging IAM resources in the IAM User Guide. Success means AWS accepted the request. */
    untagPolicy: bindOperation(untagPolicyOperation()),
    /** Removes the specified tags from the role. For more information about tagging, see Tagging IAM resources in the IAM User Guide. Success means AWS accepted the request. */
    untagRole: bindOperation(untagRoleOperation()),
    /** Removes the specified tags from the specified Security Assertion Markup Language (SAML) identity provider in IAM. For more information about these providers, see About web identity federation. For more information about tagging, see Tagging IAM resources in the IAM User Guide. Success means AWS accepted the request. */
    untagSAMLProvider: bindOperation(untagSAMLProviderOperation()),
    /** Removes the specified tags from the IAM server certificate. For more information about tagging, see Tagging IAM resources in the IAM User Guide. Success means AWS accepted the request. */
    untagServerCertificate: bindOperation(untagServerCertificateOperation()),
    /** Removes the specified tags from the user. For more information about tagging, see Tagging IAM resources in the IAM User Guide. Success means AWS accepted the request. */
    untagUser: bindOperation(untagUserOperation()),
    /** Changes the status of the specified access key from Active to Inactive, or vice versa. This operation can be used to disable a user's key as part of a key rotation workflow. Success means AWS accepted the request. */
    updateAccessKey: bindOperation(updateAccessKeyOperation()),
    /** Updates the password policy settings for the Amazon Web Services account. Success means AWS accepted the request. */
    updateAccountPasswordPolicy: bindOperation(
      updateAccountPasswordPolicyOperation(),
    ),
    /** Updates the policy that grants an IAM entity permission to assume a role. This is typically referred to as the "role trust policy". For more information about roles, see Using roles to delegate permissions and federate identities. Success means AWS accepted the request. */
    updateAssumeRolePolicy: bindOperation(updateAssumeRolePolicyOperation()),
    /** Updates an existing delegation request with additional information. When the delegation request is updated, it reaches the PENDING_APPROVAL state. Success means AWS accepted the request. */
    updateDelegationRequest: bindOperation(updateDelegationRequestOperation()),
    /** Updates the name and/or the path of the specified IAM group. Success means AWS accepted the request. */
    updateGroup: bindOperation(updateGroupOperation()),
    /** Changes the password for the specified IAM user. You can use the CLI, the Amazon Web Services API, or the Users page in the IAM console to change the password for any IAM user. Use ChangePassword to change your own password in the My Security Credentials page in the Amazon Web Services Management Console. Success means AWS accepted the request. */
    updateLoginProfile: bindOperation(updateLoginProfileOperation()),
    /** Replaces the existing list of server certificate thumbprints associated with an OpenID Connect (OIDC) provider resource object with a new list of thumbprints. Success means AWS accepted the request. */
    updateOpenIDConnectProviderThumbprint: bindOperation(
      updateOpenIDConnectProviderThumbprintOperation(),
    ),
    /** Updates the description or maximum session duration setting of a role. Success means AWS accepted the request. */
    updateRole: bindOperation(updateRoleOperation()),
    /** Use UpdateRole instead. */
    updateRoleDescription: bindOperation(updateRoleDescriptionOperation()),
    /** Updates the metadata document, SAML encryption settings, and private keys for an existing SAML provider. To rotate private keys, add your new private key and then remove the old key in a separate request. */
    updateSAMLProvider: bindOperation(updateSAMLProviderOperation()),
    /** Sets the status of an IAM user's SSH public key to active or inactive. SSH public keys that are inactive cannot be used for authentication. This operation can be used to disable a user's SSH public key as part of a key rotation work flow. Success means AWS accepted the request. */
    updateSSHPublicKey: bindOperation(updateSSHPublicKeyOperation()),
    /** Updates the name and/or the path of the specified server certificate stored in IAM. Success means AWS accepted the request. */
    updateServerCertificate: bindOperation(updateServerCertificateOperation()),
    /** Sets the status of a service-specific credential to Active or Inactive. Service-specific credentials that are inactive cannot be used for authentication to the service. This operation can be used to disable a user's service-specific credential as part of a credential rotation work flow. Success means AWS accepted the request. */
    updateServiceSpecificCredential: bindOperation(
      updateServiceSpecificCredentialOperation(),
    ),
    /** Changes the status of the specified user signing certificate from active to disabled, or vice versa. This operation can be used to disable an IAM user's signing certificate as part of a certificate rotation work flow. Success means AWS accepted the request. */
    updateSigningCertificate: bindOperation(
      updateSigningCertificateOperation(),
    ),
    /** Updates the name and/or the path of the specified IAM user. Success means AWS accepted the request. */
    updateUser: bindOperation(updateUserOperation()),
    /** Uploads an SSH public key and associates it with the specified IAM user. */
    uploadSSHPublicKey: bindOperation(uploadSSHPublicKeyOperation()),
    /** Uploads a server certificate entity for the Amazon Web Services account. The server certificate entity includes a public key certificate, a private key, and an optional certificate chain, which should all be PEM-encoded. */
    uploadServerCertificate: bindOperation(uploadServerCertificateOperation()),
    /** Uploads an X.509 signing certificate and associates it with the specified IAM user. Some Amazon Web Services services require you to use certificates to validate requests that are signed with a corresponding private key. When you upload the certificate, its default status is Active. */
    uploadSigningCertificate: bindOperation(
      uploadSigningCertificateOperation(),
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getAccountAuthorizationDetailsPages: bindOperationPages(
      getAccountAuthorizationDetailsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getGroupPages: bindOperationPages(getGroupOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAccessKeysPages: bindOperationPages(listAccessKeysOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAccountAliasesPages: bindOperationPages(
      listAccountAliasesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAttachedGroupPoliciesPages: bindOperationPages(
      listAttachedGroupPoliciesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAttachedRolePoliciesPages: bindOperationPages(
      listAttachedRolePoliciesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAttachedUserPoliciesPages: bindOperationPages(
      listAttachedUserPoliciesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listEntitiesForPolicyPages: bindOperationPages(
      listEntitiesForPolicyOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listGroupPoliciesPages: bindOperationPages(
      listGroupPoliciesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listGroupsPages: bindOperationPages(listGroupsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listGroupsForUserPages: bindOperationPages(
      listGroupsForUserOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listInstanceProfileTagsPages: bindOperationPages(
      listInstanceProfileTagsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listInstanceProfilesPages: bindOperationPages(
      listInstanceProfilesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listInstanceProfilesForRolePages: bindOperationPages(
      listInstanceProfilesForRoleOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listMFADeviceTagsPages: bindOperationPages(
      listMFADeviceTagsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listMFADevicesPages: bindOperationPages(listMFADevicesOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listOpenIDConnectProviderTagsPages: bindOperationPages(
      listOpenIDConnectProviderTagsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPoliciesPages: bindOperationPages(listPoliciesOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPolicyTagsPages: bindOperationPages(listPolicyTagsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPolicyVersionsPages: bindOperationPages(
      listPolicyVersionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listRolePoliciesPages: bindOperationPages(
      listRolePoliciesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listRoleTagsPages: bindOperationPages(listRoleTagsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listRolesPages: bindOperationPages(listRolesOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listSAMLProviderTagsPages: bindOperationPages(
      listSAMLProviderTagsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listSSHPublicKeysPages: bindOperationPages(
      listSSHPublicKeysOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listServerCertificateTagsPages: bindOperationPages(
      listServerCertificateTagsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listServerCertificatesPages: bindOperationPages(
      listServerCertificatesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listSigningCertificatesPages: bindOperationPages(
      listSigningCertificatesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listUserPoliciesPages: bindOperationPages(
      listUserPoliciesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listUserTagsPages: bindOperationPages(listUserTagsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listUsersPages: bindOperationPages(listUsersOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listVirtualMFADevicesPages: bindOperationPages(
      listVirtualMFADevicesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    simulateCustomPolicyPages: bindOperationPages(
      simulateCustomPolicyOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    simulatePrincipalPolicyPages: bindOperationPages(
      simulatePrincipalPolicyOperationDefinition,
    ),
  };
});
