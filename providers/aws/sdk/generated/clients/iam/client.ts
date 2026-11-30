import { AwsClient } from "@nomoss/aws";
import {
  awsQueryEmptyOutput,
  awsQueryForm,
  awsQueryOutput,
} from "@nomoss/aws/http-operation";
import type { AwsServiceDefinition } from "@nomoss/aws/model";
import * as Fx from "effect";
import { Schema } from "effect";
import {
  AcceptDelegationRequestRequest,
  AccountNotManagementOrDelegatedAdministratorException,
  AcquireRoleRequest,
  AcquireRoleResponse,
  AddClientIDToOpenIDConnectProviderRequest,
  AddRoleToInstanceProfileRequest,
  AddUserToGroupRequest,
  AssociateDelegationRequestRequest,
  AttachGroupPolicyRequest,
  AttachRolePolicyRequest,
  AttachUserPolicyRequest,
  CallerIsNotManagementAccountException,
  ChangePasswordRequest,
  ConcurrentModificationException,
  CreateAccessKeyRequest,
  CreateAccessKeyResponse,
  CreateAccountAliasRequest,
  CreateDelegationRequestRequest,
  CreateDelegationRequestResponse,
  CreateGroupRequest,
  CreateGroupResponse,
  CreateInstanceProfileRequest,
  CreateInstanceProfileResponse,
  CreateLoginProfileRequest,
  CreateLoginProfileResponse,
  CreateOpenIDConnectProviderRequest,
  CreateOpenIDConnectProviderResponse,
  CreatePolicyRequest,
  CreatePolicyResponse,
  CreatePolicyVersionRequest,
  CreatePolicyVersionResponse,
  CreateRoleRequest,
  CreateRoleResponse,
  CreateSAMLProviderRequest,
  CreateSAMLProviderResponse,
  CreateServiceLinkedRoleRequest,
  CreateServiceLinkedRoleResponse,
  CreateServiceSpecificCredentialRequest,
  CreateServiceSpecificCredentialResponse,
  CreateUserRequest,
  CreateUserResponse,
  CreateVirtualMFADeviceRequest,
  CreateVirtualMFADeviceResponse,
  CredentialReportExpiredException,
  CredentialReportNotPresentException,
  CredentialReportNotReadyException,
  DeactivateMFADeviceRequest,
  DeleteAccessKeyRequest,
  DeleteAccountAliasRequest,
  DeleteConflictException,
  DeleteGroupPolicyRequest,
  DeleteGroupRequest,
  DeleteInstanceProfileRequest,
  DeleteLoginProfileRequest,
  DeleteOpenIDConnectProviderRequest,
  DeletePolicyRequest,
  DeletePolicyVersionRequest,
  DeleteRolePermissionsBoundaryRequest,
  DeleteRolePolicyRequest,
  DeleteRoleRequest,
  DeleteSAMLProviderRequest,
  DeleteServerCertificateRequest,
  DeleteServiceLinkedRoleRequest,
  DeleteServiceLinkedRoleResponse,
  DeleteServiceSpecificCredentialRequest,
  DeleteSigningCertificateRequest,
  DeleteSSHPublicKeyRequest,
  DeleteUserPermissionsBoundaryRequest,
  DeleteUserPolicyRequest,
  DeleteUserRequest,
  DeleteVirtualMFADeviceRequest,
  DetachGroupPolicyRequest,
  DetachRolePolicyRequest,
  DetachUserPolicyRequest,
  DisableOrganizationsRootCredentialsManagementRequest,
  DisableOrganizationsRootCredentialsManagementResponse,
  DisableOrganizationsRootSessionsRequest,
  DisableOrganizationsRootSessionsResponse,
  DuplicateCertificateException,
  DuplicateSSHPublicKeyException,
  EnableMFADeviceRequest,
  EnableOrganizationsRootCredentialsManagementRequest,
  EnableOrganizationsRootCredentialsManagementResponse,
  EnableOrganizationsRootSessionsRequest,
  EnableOrganizationsRootSessionsResponse,
  EnableOutboundWebIdentityFederationResponse,
  EntityAlreadyExistsException,
  EntityTemporarilyUnmodifiableException,
  FeatureDisabledException,
  FeatureEnabledException,
  GenerateCredentialReportResponse,
  GenerateOrganizationsAccessReportRequest,
  GenerateOrganizationsAccessReportResponse,
  GenerateServiceLastAccessedDetailsRequest,
  GenerateServiceLastAccessedDetailsResponse,
  GetAccessKeyLastUsedRequest,
  GetAccessKeyLastUsedResponse,
  GetAccountAuthorizationDetailsRequest,
  GetAccountAuthorizationDetailsResponse,
  GetAccountPasswordPolicyResponse,
  GetAccountPropertiesRequest,
  GetAccountPropertiesResponse,
  GetAccountSummaryResponse,
  GetContextKeysForCustomPolicyRequest,
  GetContextKeysForPolicyResponse,
  GetContextKeysForPrincipalPolicyRequest,
  GetCredentialReportResponse,
  GetDelegationRequestRequest,
  GetDelegationRequestResponse,
  GetGroupPolicyRequest,
  GetGroupPolicyResponse,
  GetGroupRequest,
  GetGroupResponse,
  GetHumanReadableSummaryRequest,
  GetHumanReadableSummaryResponse,
  GetInstanceProfileRequest,
  GetInstanceProfileResponse,
  GetLoginProfileRequest,
  GetLoginProfileResponse,
  GetMFADeviceRequest,
  GetMFADeviceResponse,
  GetOpenIDConnectProviderRequest,
  GetOpenIDConnectProviderResponse,
  GetOrganizationsAccessReportRequest,
  GetOrganizationsAccessReportResponse,
  GetOutboundWebIdentityFederationInfoResponse,
  GetPolicyRequest,
  GetPolicyResponse,
  GetPolicyVersionRequest,
  GetPolicyVersionResponse,
  GetRolePolicyRequest,
  GetRolePolicyResponse,
  GetRoleRequest,
  GetRoleResponse,
  GetRoleTemplateVersionRequest,
  GetRoleTemplateVersionResponse,
  GetSAMLProviderRequest,
  GetSAMLProviderResponse,
  GetServerCertificateRequest,
  GetServerCertificateResponse,
  GetServiceLastAccessedDetailsRequest,
  GetServiceLastAccessedDetailsResponse,
  GetServiceLastAccessedDetailsWithEntitiesRequest,
  GetServiceLastAccessedDetailsWithEntitiesResponse,
  GetServiceLinkedRoleDeletionStatusRequest,
  GetServiceLinkedRoleDeletionStatusResponse,
  GetSSHPublicKeyRequest,
  GetSSHPublicKeyResponse,
  GetUserPolicyRequest,
  GetUserPolicyResponse,
  GetUserRequest,
  GetUserResponse,
  InvalidAuthenticationCodeException,
  InvalidCertificateException,
  InvalidInputException,
  InvalidPublicKeyException,
  InvalidUserTypeException,
  KeyPairMismatchException,
  LimitExceededException,
  ListAccessKeysRequest,
  ListAccessKeysResponse,
  ListAccountAliasesRequest,
  ListAccountAliasesResponse,
  ListAttachedGroupPoliciesRequest,
  ListAttachedGroupPoliciesResponse,
  ListAttachedRolePoliciesRequest,
  ListAttachedRolePoliciesResponse,
  ListAttachedUserPoliciesRequest,
  ListAttachedUserPoliciesResponse,
  ListDelegationRequestsRequest,
  ListDelegationRequestsResponse,
  ListEntitiesForPolicyRequest,
  ListEntitiesForPolicyResponse,
  ListGroupPoliciesRequest,
  ListGroupPoliciesResponse,
  ListGroupsForUserRequest,
  ListGroupsForUserResponse,
  ListGroupsRequest,
  ListGroupsResponse,
  ListInstanceProfilesForRoleRequest,
  ListInstanceProfilesForRoleResponse,
  ListInstanceProfilesRequest,
  ListInstanceProfilesResponse,
  ListInstanceProfileTagsRequest,
  ListInstanceProfileTagsResponse,
  ListMFADevicesRequest,
  ListMFADevicesResponse,
  ListMFADeviceTagsRequest,
  ListMFADeviceTagsResponse,
  ListOpenIDConnectProvidersRequest,
  ListOpenIDConnectProvidersResponse,
  ListOpenIDConnectProviderTagsRequest,
  ListOpenIDConnectProviderTagsResponse,
  ListOrganizationsFeaturesRequest,
  ListOrganizationsFeaturesResponse,
  ListPoliciesGrantingServiceAccessRequest,
  ListPoliciesGrantingServiceAccessResponse,
  ListPoliciesRequest,
  ListPoliciesResponse,
  ListPolicyTagsRequest,
  ListPolicyTagsResponse,
  ListPolicyVersionsRequest,
  ListPolicyVersionsResponse,
  ListRolePoliciesRequest,
  ListRolePoliciesResponse,
  ListRolesRequest,
  ListRolesResponse,
  ListRoleTagsRequest,
  ListRoleTagsResponse,
  ListSAMLProvidersRequest,
  ListSAMLProvidersResponse,
  ListSAMLProviderTagsRequest,
  ListSAMLProviderTagsResponse,
  ListServerCertificatesRequest,
  ListServerCertificatesResponse,
  ListServerCertificateTagsRequest,
  ListServerCertificateTagsResponse,
  ListServiceSpecificCredentialsRequest,
  ListServiceSpecificCredentialsResponse,
  ListSigningCertificatesRequest,
  ListSigningCertificatesResponse,
  ListSSHPublicKeysRequest,
  ListSSHPublicKeysResponse,
  ListUserPoliciesRequest,
  ListUserPoliciesResponse,
  ListUsersRequest,
  ListUsersResponse,
  ListUserTagsRequest,
  ListUserTagsResponse,
  ListVirtualMFADevicesRequest,
  ListVirtualMFADevicesResponse,
  MalformedCertificateException,
  MalformedPolicyDocumentException,
  NameConflictException,
  NoSuchEntityException,
  OpenIdIdpCommunicationErrorException,
  OrganizationNotFoundException,
  OrganizationNotInAllFeaturesModeException,
  PasswordPolicyViolationException,
  PolicyEvaluationException,
  PolicyNotAttachableException,
  PutAccountPropertiesRequest,
  PutAccountPropertiesResponse,
  PutGroupPolicyRequest,
  PutRolePermissionsBoundaryRequest,
  PutRolePolicyRequest,
  PutUserPermissionsBoundaryRequest,
  PutUserPolicyRequest,
  RejectDelegationRequestRequest,
  RemoveClientIDFromOpenIDConnectProviderRequest,
  RemoveRoleFromInstanceProfileRequest,
  RemoveUserFromGroupRequest,
  ReportGenerationLimitExceededException,
  ResetServiceSpecificCredentialRequest,
  ResetServiceSpecificCredentialResponse,
  ResyncMFADeviceRequest,
  RoleModifiedException,
  RoleTemplateDisabledException,
  SendDelegationTokenRequest,
  ServiceAccessNotEnabledException,
  ServiceFailureException,
  ServiceNotSupportedException,
  SetDefaultPolicyVersionRequest,
  SetSecurityTokenServicePreferencesRequest,
  SimulateCustomPolicyRequest,
  SimulatePolicyResponse,
  SimulatePrincipalPolicyRequest,
  TagInstanceProfileRequest,
  TagMFADeviceRequest,
  TagOpenIDConnectProviderRequest,
  TagPolicyRequest,
  TagRoleRequest,
  TagSAMLProviderRequest,
  TagServerCertificateRequest,
  TagUserRequest,
  Unit,
  UnmodifiableEntityException,
  UnrecognizedPublicKeyEncodingException,
  UntagInstanceProfileRequest,
  UntagMFADeviceRequest,
  UntagOpenIDConnectProviderRequest,
  UntagPolicyRequest,
  UntagRoleRequest,
  UntagSAMLProviderRequest,
  UntagServerCertificateRequest,
  UntagUserRequest,
  UpdateAccessKeyRequest,
  UpdateAccountPasswordPolicyRequest,
  UpdateAssumeRolePolicyRequest,
  UpdateDelegationRequestRequest,
  UpdateGroupRequest,
  UpdateLoginProfileRequest,
  UpdateOpenIDConnectProviderThumbprintRequest,
  UpdateRoleDescriptionRequest,
  UpdateRoleDescriptionResponse,
  UpdateRoleRequest,
  UpdateRoleResponse,
  UpdateSAMLProviderRequest,
  UpdateSAMLProviderResponse,
  UpdateServerCertificateRequest,
  UpdateServiceSpecificCredentialRequest,
  UpdateSigningCertificateRequest,
  UpdateSSHPublicKeyRequest,
  UpdateUserRequest,
  UploadServerCertificateRequest,
  UploadServerCertificateResponse,
  UploadSigningCertificateRequest,
  UploadSigningCertificateResponse,
  UploadSSHPublicKeyRequest,
  UploadSSHPublicKeyResponse,
} from "./schemas.js";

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
        locations: ["aws-us-gov"],
        url: "https://iam.us-gov.amazonaws.com",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["cn-north-1"],
        url: "https://iam.{region}.amazonaws.com.cn",
        signingRegion: "cn-north-1",
      },
      {
        locations: ["cn-northwest-1", "aws-cn-global"],
        url: "https://iam.cn-north-1.amazonaws.com.cn",
        signingRegion: "cn-north-1",
      },
      {
        locations: ["us-iso-east-1"],
        url: "https://iam.{region}.c2s.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["us-iso-west-1", "aws-iso-global"],
        url: "https://iam.us-iso-east-1.c2s.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["us-isob-east-1"],
        url: "https://iam.{region}.sc2s.sgov.gov",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-b-global"],
        url: "https://iam.us-isob-east-1.sc2s.sgov.gov",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f-global", "us-isof-east-1"],
        url: "https://iam.us-isof-south-1.csp.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["us-isof-south-1"],
        url: "https://iam.{region}.csp.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["aws-eusc"],
        url: "https://iam.{region}.amazonaws.eu",
        signingRegion: "eusc-de-east-1",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://iam-fips.amazonaws.com",
        signingRegion: "us-east-1",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://iam.us-gov.amazonaws.com",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["aws-cn"],
        url: "https://iam-fips.amazonaws.com.cn",
        signingRegion: "cn-north-1",
      },
      {
        locations: ["us-iso-east-1"],
        url: "https://iam-fips.{region}.c2s.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["us-iso-west-1", "aws-iso-global"],
        url: "https://iam-fips.us-iso-east-1.c2s.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["us-isob-east-1"],
        url: "https://iam-fips.{region}.sc2s.sgov.gov",
        signingRegion: "us-isob-east-1",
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
        locations: ["aws-eusc"],
        url: "https://iam-fips.amazonaws.eu",
        signingRegion: "eusc-de-east-1",
      },
    ],
    dualStack: [
      {
        locations: ["aws"],
        url: "https://iam.global.api.aws",
        signingRegion: "us-east-1",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://iam.us-gov.api.aws",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["aws-cn"],
        url: "https://iam.global.api.amazonwebservices.com.cn",
        signingRegion: "cn-north-1",
      },
      {
        locations: ["aws-iso"],
        url: "https://iam.api.aws.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://iam.api.aws.scloud",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://iam.api.aws.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["aws-eusc"],
        url: "https://iam.global.api.amazonwebservices.eu",
        signingRegion: "eusc-de-east-1",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws"],
        url: "https://iam-fips.global.api.aws",
        signingRegion: "us-east-1",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://iam.us-gov.api.aws",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["aws-cn"],
        url: "https://iam-fips.api.amazonwebservices.com.cn",
        signingRegion: "cn-north-1",
      },
      {
        locations: ["aws-iso"],
        url: "https://iam-fips.api.aws.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://iam-fips.api.aws.scloud",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://iam-fips.api.aws.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["aws-eusc"],
        url: "https://iam-fips.api.amazonwebservices.eu",
        signingRegion: "eusc-de-east-1",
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

const iamErrors = {
  ConcurrentModificationException: {
    name: "ConcurrentModificationException",
    code: "ConcurrentModification",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: ConcurrentModificationException,
  },
  NoSuchEntityException: {
    name: "NoSuchEntityException",
    code: "NoSuchEntity",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: NoSuchEntityException,
  },
  ServiceFailureException: {
    name: "ServiceFailureException",
    code: "ServiceFailure",
    fault: "server",
    httpStatus: 500,
    retryable: null,
    schema: ServiceFailureException,
  },
  EntityAlreadyExistsException: {
    name: "EntityAlreadyExistsException",
    code: "EntityAlreadyExists",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: EntityAlreadyExistsException,
  },
  InvalidInputException: {
    name: "InvalidInputException",
    code: "InvalidInput",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidInputException,
  },
  LimitExceededException: {
    name: "LimitExceededException",
    code: "LimitExceeded",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: LimitExceededException,
  },
  MalformedPolicyDocumentException: {
    name: "MalformedPolicyDocumentException",
    code: "MalformedPolicyDocument",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: MalformedPolicyDocumentException,
  },
  NameConflictException: {
    name: "NameConflictException",
    code: "NameConflict",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: NameConflictException,
  },
  RoleModifiedException: {
    name: "RoleModifiedException",
    code: "RoleModified",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: RoleModifiedException,
  },
  RoleTemplateDisabledException: {
    name: "RoleTemplateDisabledException",
    code: "RoleTemplateDisabled",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: RoleTemplateDisabledException,
  },
  UnmodifiableEntityException: {
    name: "UnmodifiableEntityException",
    code: "UnmodifiableEntity",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: UnmodifiableEntityException,
  },
  PolicyNotAttachableException: {
    name: "PolicyNotAttachableException",
    code: "PolicyNotAttachable",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: PolicyNotAttachableException,
  },
  EntityTemporarilyUnmodifiableException: {
    name: "EntityTemporarilyUnmodifiableException",
    code: "EntityTemporarilyUnmodifiable",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: EntityTemporarilyUnmodifiableException,
  },
  InvalidUserTypeException: {
    name: "InvalidUserTypeException",
    code: "InvalidUserType",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidUserTypeException,
  },
  PasswordPolicyViolationException: {
    name: "PasswordPolicyViolationException",
    code: "PasswordPolicyViolation",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: PasswordPolicyViolationException,
  },
  OpenIdIdpCommunicationErrorException: {
    name: "OpenIdIdpCommunicationErrorException",
    code: "OpenIdIdpCommunicationError",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: OpenIdIdpCommunicationErrorException,
  },
  ServiceNotSupportedException: {
    name: "ServiceNotSupportedException",
    code: "NotSupportedService",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: ServiceNotSupportedException,
  },
  DeleteConflictException: {
    name: "DeleteConflictException",
    code: "DeleteConflict",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: DeleteConflictException,
  },
  AccountNotManagementOrDelegatedAdministratorException: {
    name: "AccountNotManagementOrDelegatedAdministratorException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: AccountNotManagementOrDelegatedAdministratorException,
  },
  OrganizationNotFoundException: {
    name: "OrganizationNotFoundException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: OrganizationNotFoundException,
  },
  OrganizationNotInAllFeaturesModeException: {
    name: "OrganizationNotInAllFeaturesModeException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: OrganizationNotInAllFeaturesModeException,
  },
  ServiceAccessNotEnabledException: {
    name: "ServiceAccessNotEnabledException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ServiceAccessNotEnabledException,
  },
  FeatureDisabledException: {
    name: "FeatureDisabledException",
    code: "FeatureDisabled",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: FeatureDisabledException,
  },
  InvalidAuthenticationCodeException: {
    name: "InvalidAuthenticationCodeException",
    code: "InvalidAuthenticationCode",
    fault: "client",
    httpStatus: 403,
    retryable: null,
    schema: InvalidAuthenticationCodeException,
  },
  CallerIsNotManagementAccountException: {
    name: "CallerIsNotManagementAccountException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: CallerIsNotManagementAccountException,
  },
  FeatureEnabledException: {
    name: "FeatureEnabledException",
    code: "FeatureEnabled",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: FeatureEnabledException,
  },
  ReportGenerationLimitExceededException: {
    name: "ReportGenerationLimitExceededException",
    code: "ReportGenerationLimitExceeded",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: ReportGenerationLimitExceededException,
  },
  CredentialReportExpiredException: {
    name: "CredentialReportExpiredException",
    code: "ReportExpired",
    fault: "client",
    httpStatus: 410,
    retryable: null,
    schema: CredentialReportExpiredException,
  },
  CredentialReportNotPresentException: {
    name: "CredentialReportNotPresentException",
    code: "ReportNotPresent",
    fault: "client",
    httpStatus: 410,
    retryable: null,
    schema: CredentialReportNotPresentException,
  },
  CredentialReportNotReadyException: {
    name: "CredentialReportNotReadyException",
    code: "ReportInProgress",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: CredentialReportNotReadyException,
  },
  UnrecognizedPublicKeyEncodingException: {
    name: "UnrecognizedPublicKeyEncodingException",
    code: "UnrecognizedPublicKeyEncoding",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: UnrecognizedPublicKeyEncodingException,
  },
  PolicyEvaluationException: {
    name: "PolicyEvaluationException",
    code: "PolicyEvaluation",
    fault: "server",
    httpStatus: 500,
    retryable: null,
    schema: PolicyEvaluationException,
  },
  DuplicateSSHPublicKeyException: {
    name: "DuplicateSSHPublicKeyException",
    code: "DuplicateSSHPublicKey",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: DuplicateSSHPublicKeyException,
  },
  InvalidPublicKeyException: {
    name: "InvalidPublicKeyException",
    code: "InvalidPublicKey",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidPublicKeyException,
  },
  KeyPairMismatchException: {
    name: "KeyPairMismatchException",
    code: "KeyPairMismatch",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: KeyPairMismatchException,
  },
  MalformedCertificateException: {
    name: "MalformedCertificateException",
    code: "MalformedCertificate",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: MalformedCertificateException,
  },
  DuplicateCertificateException: {
    name: "DuplicateCertificateException",
    code: "DuplicateCertificate",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: DuplicateCertificateException,
  },
  InvalidCertificateException: {
    name: "InvalidCertificateException",
    code: "InvalidCertificate",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidCertificateException,
  },
};

const acceptDelegationRequestOperation = {
  name: "AcceptDelegationRequest",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      AcceptDelegationRequestRequest,
      "AcceptDelegationRequest",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [
            Fx.Tuple.make(
              "DelegationRequestId",
              String(_value.DelegationRequestId),
            ),
          ],
        ]),
    ),
  },
  input: AcceptDelegationRequestRequest,
  output: awsQueryEmptyOutput("AcceptDelegationRequest"),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const acquireRoleOperation = {
  name: "AcquireRole",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      AcquireRoleRequest,
      "AcquireRole",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("TemplateArn", String(_value.TemplateArn))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.TemplateMinorVersion),
              (_field) => [
                Fx.Tuple.make("TemplateMinorVersion", String(_field)),
              ],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.ReplacementValues),
              (_field) =>
                Fx.Array.flatMap(
                  Fx.Record.toEntries(_field),
                  (entry1, index1) =>
                    Fx.Array.prepend(
                      Fx.Array.flatten([
                        Fx.Array.match(entry1[1].Values, {
                          onEmpty: () => [
                            Fx.Tuple.make(
                              "ReplacementValues" +
                                "." +
                                "entry" +
                                "." +
                                (index1 + 1) +
                                "." +
                                "value" +
                                "." +
                                "Values",
                              "",
                            ),
                          ],
                          onNonEmpty: (items) =>
                            Fx.Array.flatMap(items, (_item3, index3) => [
                              Fx.Tuple.make(
                                "ReplacementValues" +
                                  "." +
                                  "entry" +
                                  "." +
                                  (index1 + 1) +
                                  "." +
                                  "value" +
                                  "." +
                                  "Values" +
                                  "." +
                                  "member" +
                                  "." +
                                  (index3 + 1),
                                String(_item3),
                              ),
                            ]),
                        }),
                      ]),
                      Fx.Tuple.make(
                        "ReplacementValues" +
                          "." +
                          "entry" +
                          "." +
                          (index1 + 1) +
                          "." +
                          "key",
                        entry1[0],
                      ),
                    ),
                ),
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: AcquireRoleRequest,
  output: awsQueryOutput(
    "AcquireRole",
    AcquireRoleResponse.mapFields(
      Fx.Struct.evolve({
        Role: (field) =>
          field.mapFields(
            Fx.Struct.evolve({
              MaxSessionDuration: (field) =>
                Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
              PermissionsBoundary: (field) =>
                Schema.optionalKey(
                  Schema.Union([
                    Schema.Literal("").pipe(
                      Schema.decodeTo(
                        Schema.toType(field.schema),
                        Fx.SchemaTransformation.transform({
                          decode: () => ({}),
                          encode: () => "",
                        }),
                      ),
                    ),
                    field.schema,
                  ]),
                ),
              Tags: (field) =>
                Schema.optionalKey(
                  Schema.Union([
                    Schema.Struct({
                      member: Schema.ArrayEnsure(field.schema.value),
                    }).pipe(
                      Schema.decodeTo(
                        Schema.toType(field.schema),
                        Fx.SchemaTransformation.transform({
                          decode: ({ member: content }) => content,
                          encode: (content) => ({
                            member: content,
                          }),
                        }),
                      ),
                    ),
                    Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                      Schema.decodeTo(
                        Schema.Tuple([]),
                        Fx.SchemaTransformation.transform({
                          decode: () => [] as const,
                          encode: () => "",
                        }),
                      ),
                    ),
                  ]),
                ),
              RoleLastUsed: (field) =>
                Schema.optionalKey(
                  Schema.Union([
                    Schema.Literal("").pipe(
                      Schema.decodeTo(
                        Schema.toType(field.schema),
                        Fx.SchemaTransformation.transform({
                          decode: () => ({}),
                          encode: () => "",
                        }),
                      ),
                    ),
                    field.schema,
                  ]),
                ),
              SourceRoleTemplate: (field) =>
                Schema.optionalKey(
                  field.schema.mapFields(
                    Fx.Struct.evolve({
                      TemplateMinorVersion: (field) =>
                        Schema.toCodecStringTree(field),
                    }),
                  ),
                ),
            }),
          ),
      }),
    ),
  ),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.EntityAlreadyExistsException,
    iamErrors.InvalidInputException,
    iamErrors.LimitExceededException,
    iamErrors.MalformedPolicyDocumentException,
    iamErrors.NameConflictException,
    iamErrors.NoSuchEntityException,
    iamErrors.RoleModifiedException,
    iamErrors.RoleTemplateDisabledException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const addClientIDToOpenIDConnectProviderOperation = {
  name: "AddClientIDToOpenIDConnectProvider",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      AddClientIDToOpenIDConnectProviderRequest,
      "AddClientIDToOpenIDConnectProvider",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [
            Fx.Tuple.make(
              "OpenIDConnectProviderArn",
              String(_value.OpenIDConnectProviderArn),
            ),
          ],
          [Fx.Tuple.make("ClientID", String(_value.ClientID))],
        ]),
    ),
  },
  input: AddClientIDToOpenIDConnectProviderRequest,
  output: awsQueryEmptyOutput("AddClientIDToOpenIDConnectProvider"),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.InvalidInputException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const addRoleToInstanceProfileOperation = {
  name: "AddRoleToInstanceProfile",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      AddRoleToInstanceProfileRequest,
      "AddRoleToInstanceProfile",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [
            Fx.Tuple.make(
              "InstanceProfileName",
              String(_value.InstanceProfileName),
            ),
          ],
          [Fx.Tuple.make("RoleName", String(_value.RoleName))],
        ]),
    ),
  },
  input: AddRoleToInstanceProfileRequest,
  output: awsQueryEmptyOutput("AddRoleToInstanceProfile"),
  errors: [
    iamErrors.EntityAlreadyExistsException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
    iamErrors.UnmodifiableEntityException,
  ],
} as const;

const addUserToGroupOperation = {
  name: "AddUserToGroup",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      AddUserToGroupRequest,
      "AddUserToGroup",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("GroupName", String(_value.GroupName))],
          [Fx.Tuple.make("UserName", String(_value.UserName))],
        ]),
    ),
  },
  input: AddUserToGroupRequest,
  output: awsQueryEmptyOutput("AddUserToGroup"),
  errors: [
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const associateDelegationRequestOperation = {
  name: "AssociateDelegationRequest",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      AssociateDelegationRequestRequest,
      "AssociateDelegationRequest",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [
            Fx.Tuple.make(
              "DelegationRequestId",
              String(_value.DelegationRequestId),
            ),
          ],
        ]),
    ),
  },
  input: AssociateDelegationRequestRequest,
  output: awsQueryEmptyOutput("AssociateDelegationRequest"),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.InvalidInputException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const attachGroupPolicyOperation = {
  name: "AttachGroupPolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      AttachGroupPolicyRequest,
      "AttachGroupPolicy",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("GroupName", String(_value.GroupName))],
          [Fx.Tuple.make("PolicyArn", String(_value.PolicyArn))],
        ]),
    ),
  },
  input: AttachGroupPolicyRequest,
  output: awsQueryEmptyOutput("AttachGroupPolicy"),
  errors: [
    iamErrors.InvalidInputException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.PolicyNotAttachableException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const attachRolePolicyOperation = {
  name: "AttachRolePolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      AttachRolePolicyRequest,
      "AttachRolePolicy",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("RoleName", String(_value.RoleName))],
          [Fx.Tuple.make("PolicyArn", String(_value.PolicyArn))],
        ]),
    ),
  },
  input: AttachRolePolicyRequest,
  output: awsQueryEmptyOutput("AttachRolePolicy"),
  errors: [
    iamErrors.InvalidInputException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.PolicyNotAttachableException,
    iamErrors.ServiceFailureException,
    iamErrors.UnmodifiableEntityException,
  ],
} as const;

const attachUserPolicyOperation = {
  name: "AttachUserPolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      AttachUserPolicyRequest,
      "AttachUserPolicy",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("UserName", String(_value.UserName))],
          [Fx.Tuple.make("PolicyArn", String(_value.PolicyArn))],
        ]),
    ),
  },
  input: AttachUserPolicyRequest,
  output: awsQueryEmptyOutput("AttachUserPolicy"),
  errors: [
    iamErrors.InvalidInputException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.PolicyNotAttachableException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const changePasswordOperation = {
  name: "ChangePassword",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      ChangePasswordRequest,
      "ChangePassword",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("OldPassword", String(_value.OldPassword))],
          [Fx.Tuple.make("NewPassword", String(_value.NewPassword))],
        ]),
    ),
  },
  input: ChangePasswordRequest,
  output: awsQueryEmptyOutput("ChangePassword"),
  errors: [
    iamErrors.EntityTemporarilyUnmodifiableException,
    iamErrors.InvalidUserTypeException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.PasswordPolicyViolationException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const createAccessKeyOperation = {
  name: "CreateAccessKey",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      CreateAccessKeyRequest,
      "CreateAccessKey",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.UserName),
              (_field) => [Fx.Tuple.make("UserName", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: CreateAccessKeyRequest,
  output: awsQueryOutput("CreateAccessKey", CreateAccessKeyResponse),
  errors: [
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const createAccountAliasOperation = {
  name: "CreateAccountAlias",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      CreateAccountAliasRequest,
      "CreateAccountAlias",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("AccountAlias", String(_value.AccountAlias))],
        ]),
    ),
  },
  input: CreateAccountAliasRequest,
  output: awsQueryEmptyOutput("CreateAccountAlias"),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.EntityAlreadyExistsException,
    iamErrors.LimitExceededException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const createDelegationRequestOperation = {
  name: "CreateDelegationRequest",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      CreateDelegationRequestRequest,
      "CreateDelegationRequest",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.OwnerAccountId),
              (_field) => [Fx.Tuple.make("OwnerAccountId", String(_field))],
            ),
            Fx.Array.empty,
          ),
          [Fx.Tuple.make("Description", String(_value.Description))],
          Fx.Array.flatten([
            Fx.Option.getOrElse(
              Fx.Option.map(
                Fx.Option.fromUndefinedOr(_value.Permissions.PolicyTemplateArn),
                (_field) => [
                  Fx.Tuple.make(
                    "Permissions" + "." + "PolicyTemplateArn",
                    String(_field),
                  ),
                ],
              ),
              Fx.Array.empty,
            ),
            Fx.Option.getOrElse(
              Fx.Option.map(
                Fx.Option.fromUndefinedOr(_value.Permissions.Parameters),
                (_field) =>
                  Fx.Array.match(_field, {
                    onEmpty: () => [
                      Fx.Tuple.make("Permissions" + "." + "Parameters", ""),
                    ],
                    onNonEmpty: (items) =>
                      Fx.Array.flatMap(items, (_item2, index2) =>
                        Fx.Array.flatten([
                          Fx.Option.getOrElse(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_item2.Name),
                              (_field) => [
                                Fx.Tuple.make(
                                  "Permissions" +
                                    "." +
                                    "Parameters" +
                                    "." +
                                    "member" +
                                    "." +
                                    (index2 + 1) +
                                    "." +
                                    "Name",
                                  String(_field),
                                ),
                              ],
                            ),
                            Fx.Array.empty,
                          ),
                          Fx.Option.getOrElse(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_item2.Values),
                              (_field) =>
                                Fx.Array.match(_field, {
                                  onEmpty: () => [
                                    Fx.Tuple.make(
                                      "Permissions" +
                                        "." +
                                        "Parameters" +
                                        "." +
                                        "member" +
                                        "." +
                                        (index2 + 1) +
                                        "." +
                                        "Values",
                                      "",
                                    ),
                                  ],
                                  onNonEmpty: (items) =>
                                    Fx.Array.flatMap(
                                      items,
                                      (_item4, index4) => [
                                        Fx.Tuple.make(
                                          "Permissions" +
                                            "." +
                                            "Parameters" +
                                            "." +
                                            "member" +
                                            "." +
                                            (index2 + 1) +
                                            "." +
                                            "Values" +
                                            "." +
                                            "member" +
                                            "." +
                                            (index4 + 1),
                                          String(_item4),
                                        ),
                                      ],
                                    ),
                                }),
                            ),
                            Fx.Array.empty,
                          ),
                          Fx.Option.getOrElse(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_item2.Type),
                              (_field) => [
                                Fx.Tuple.make(
                                  "Permissions" +
                                    "." +
                                    "Parameters" +
                                    "." +
                                    "member" +
                                    "." +
                                    (index2 + 1) +
                                    "." +
                                    "Type",
                                  String(_field),
                                ),
                              ],
                            ),
                            Fx.Array.empty,
                          ),
                        ]),
                      ),
                  }),
              ),
              Fx.Array.empty,
            ),
          ]),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.RequestMessage),
              (_field) => [Fx.Tuple.make("RequestMessage", String(_field))],
            ),
            Fx.Array.empty,
          ),
          [
            Fx.Tuple.make(
              "RequestorWorkflowId",
              String(_value.RequestorWorkflowId),
            ),
          ],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.RedirectUrl),
              (_field) => [Fx.Tuple.make("RedirectUrl", String(_field))],
            ),
            Fx.Array.empty,
          ),
          [
            Fx.Tuple.make(
              "NotificationChannel",
              String(_value.NotificationChannel),
            ),
          ],
          [Fx.Tuple.make("SessionDuration", String(_value.SessionDuration))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.OnlySendByOwner),
              (_field) => [Fx.Tuple.make("OnlySendByOwner", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: CreateDelegationRequestRequest,
  output: awsQueryOutput(
    "CreateDelegationRequest",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(CreateDelegationRequestResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      CreateDelegationRequestResponse,
    ]),
  ),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.EntityAlreadyExistsException,
    iamErrors.InvalidInputException,
    iamErrors.LimitExceededException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const createGroupOperation = {
  name: "CreateGroup",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      CreateGroupRequest,
      "CreateGroup",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Path), (_field) => [
              Fx.Tuple.make("Path", String(_field)),
            ]),
            Fx.Array.empty,
          ),
          [Fx.Tuple.make("GroupName", String(_value.GroupName))],
        ]),
    ),
  },
  input: CreateGroupRequest,
  output: awsQueryOutput("CreateGroup", CreateGroupResponse),
  errors: [
    iamErrors.EntityAlreadyExistsException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const createInstanceProfileOperation = {
  name: "CreateInstanceProfile",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      CreateInstanceProfileRequest,
      "CreateInstanceProfile",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [
            Fx.Tuple.make(
              "InstanceProfileName",
              String(_value.InstanceProfileName),
            ),
          ],
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Path), (_field) => [
              Fx.Tuple.make("Path", String(_field)),
            ]),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Tags), (_field) =>
              Fx.Array.match(_field, {
                onEmpty: () => [Fx.Tuple.make("Tags", "")],
                onNonEmpty: (items) =>
                  Fx.Array.flatMap(items, (_item1, index1) =>
                    Fx.Array.flatten([
                      [
                        Fx.Tuple.make(
                          "Tags" +
                            "." +
                            "member" +
                            "." +
                            (index1 + 1) +
                            "." +
                            "Key",
                          String(_item1.Key),
                        ),
                      ],
                      [
                        Fx.Tuple.make(
                          "Tags" +
                            "." +
                            "member" +
                            "." +
                            (index1 + 1) +
                            "." +
                            "Value",
                          String(_item1.Value),
                        ),
                      ],
                    ]),
                  ),
              }),
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: CreateInstanceProfileRequest,
  output: awsQueryOutput(
    "CreateInstanceProfile",
    CreateInstanceProfileResponse.mapFields(
      Fx.Struct.evolve({
        InstanceProfile: (field) =>
          field.mapFields(
            Fx.Struct.evolve({
              Roles: (field) =>
                Schema.Union([
                  Schema.Struct({
                    member: Schema.ArrayEnsure(
                      field.value.mapFields(
                        Fx.Struct.evolve({
                          MaxSessionDuration: (field) =>
                            Schema.optionalKey(
                              Schema.toCodecStringTree(field.schema),
                            ),
                          PermissionsBoundary: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Literal("").pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => ({}),
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                                field.schema,
                              ]),
                            ),
                          Tags: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  member: Schema.ArrayEnsure(
                                    field.schema.value,
                                  ),
                                }).pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: ({ member: content }) => content,
                                      encode: (content) => ({
                                        member: content,
                                      }),
                                    }),
                                  ),
                                ),
                                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                  Schema.decodeTo(
                                    Schema.Tuple([]),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => [] as const,
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                              ]),
                            ),
                          RoleLastUsed: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Literal("").pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => ({}),
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                                field.schema,
                              ]),
                            ),
                          SourceRoleTemplate: (field) =>
                            Schema.optionalKey(
                              field.schema.mapFields(
                                Fx.Struct.evolve({
                                  TemplateMinorVersion: (field) =>
                                    Schema.toCodecStringTree(field),
                                }),
                              ),
                            ),
                        }),
                      ),
                    ),
                  }).pipe(
                    Schema.decodeTo(
                      Schema.toType(field),
                      Fx.SchemaTransformation.transform({
                        decode: ({ member: content }) => content,
                        encode: (content) => ({
                          member: content,
                        }),
                      }),
                    ),
                  ),
                  Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                    Schema.decodeTo(
                      Schema.Tuple([]),
                      Fx.SchemaTransformation.transform({
                        decode: () => [] as const,
                        encode: () => "",
                      }),
                    ),
                  ),
                ]),
              Tags: (field) =>
                Schema.optionalKey(
                  Schema.Union([
                    Schema.Struct({
                      member: Schema.ArrayEnsure(field.schema.value),
                    }).pipe(
                      Schema.decodeTo(
                        Schema.toType(field.schema),
                        Fx.SchemaTransformation.transform({
                          decode: ({ member: content }) => content,
                          encode: (content) => ({
                            member: content,
                          }),
                        }),
                      ),
                    ),
                    Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                      Schema.decodeTo(
                        Schema.Tuple([]),
                        Fx.SchemaTransformation.transform({
                          decode: () => [] as const,
                          encode: () => "",
                        }),
                      ),
                    ),
                  ]),
                ),
            }),
          ),
      }),
    ),
  ),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.EntityAlreadyExistsException,
    iamErrors.InvalidInputException,
    iamErrors.LimitExceededException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const createLoginProfileOperation = {
  name: "CreateLoginProfile",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      CreateLoginProfileRequest,
      "CreateLoginProfile",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.UserName),
              (_field) => [Fx.Tuple.make("UserName", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Password),
              (_field) => [Fx.Tuple.make("Password", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.PasswordResetRequired),
              (_field) => [
                Fx.Tuple.make("PasswordResetRequired", String(_field)),
              ],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: CreateLoginProfileRequest,
  output: awsQueryOutput(
    "CreateLoginProfile",
    CreateLoginProfileResponse.mapFields(
      Fx.Struct.evolve({
        LoginProfile: (field) =>
          field.mapFields(
            Fx.Struct.evolve({
              PasswordResetRequired: (field) =>
                Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
            }),
          ),
      }),
    ),
  ),
  errors: [
    iamErrors.EntityAlreadyExistsException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.PasswordPolicyViolationException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const createOpenIDConnectProviderOperation = {
  name: "CreateOpenIDConnectProvider",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      CreateOpenIDConnectProviderRequest,
      "CreateOpenIDConnectProvider",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("Url", String(_value.Url))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.ClientIDList),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [Fx.Tuple.make("ClientIDList", "")],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) => [
                      Fx.Tuple.make(
                        "ClientIDList" + "." + "member" + "." + (index1 + 1),
                        String(_item1),
                      ),
                    ]),
                }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.ThumbprintList),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [Fx.Tuple.make("ThumbprintList", "")],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) => [
                      Fx.Tuple.make(
                        "ThumbprintList" + "." + "member" + "." + (index1 + 1),
                        String(_item1),
                      ),
                    ]),
                }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Tags), (_field) =>
              Fx.Array.match(_field, {
                onEmpty: () => [Fx.Tuple.make("Tags", "")],
                onNonEmpty: (items) =>
                  Fx.Array.flatMap(items, (_item1, index1) =>
                    Fx.Array.flatten([
                      [
                        Fx.Tuple.make(
                          "Tags" +
                            "." +
                            "member" +
                            "." +
                            (index1 + 1) +
                            "." +
                            "Key",
                          String(_item1.Key),
                        ),
                      ],
                      [
                        Fx.Tuple.make(
                          "Tags" +
                            "." +
                            "member" +
                            "." +
                            (index1 + 1) +
                            "." +
                            "Value",
                          String(_item1.Value),
                        ),
                      ],
                    ]),
                  ),
              }),
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: CreateOpenIDConnectProviderRequest,
  output: awsQueryOutput(
    "CreateOpenIDConnectProvider",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(CreateOpenIDConnectProviderResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      CreateOpenIDConnectProviderResponse.mapFields(
        Fx.Struct.evolve({
          Tags: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(field.schema.value),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.EntityAlreadyExistsException,
    iamErrors.InvalidInputException,
    iamErrors.LimitExceededException,
    iamErrors.OpenIdIdpCommunicationErrorException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const createPolicyOperation = {
  name: "CreatePolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      CreatePolicyRequest,
      "CreatePolicy",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("PolicyName", String(_value.PolicyName))],
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Path), (_field) => [
              Fx.Tuple.make("Path", String(_field)),
            ]),
            Fx.Array.empty,
          ),
          [Fx.Tuple.make("PolicyDocument", String(_value.PolicyDocument))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Description),
              (_field) => [Fx.Tuple.make("Description", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Tags), (_field) =>
              Fx.Array.match(_field, {
                onEmpty: () => [Fx.Tuple.make("Tags", "")],
                onNonEmpty: (items) =>
                  Fx.Array.flatMap(items, (_item1, index1) =>
                    Fx.Array.flatten([
                      [
                        Fx.Tuple.make(
                          "Tags" +
                            "." +
                            "member" +
                            "." +
                            (index1 + 1) +
                            "." +
                            "Key",
                          String(_item1.Key),
                        ),
                      ],
                      [
                        Fx.Tuple.make(
                          "Tags" +
                            "." +
                            "member" +
                            "." +
                            (index1 + 1) +
                            "." +
                            "Value",
                          String(_item1.Value),
                        ),
                      ],
                    ]),
                  ),
              }),
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: CreatePolicyRequest,
  output: awsQueryOutput(
    "CreatePolicy",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(CreatePolicyResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      CreatePolicyResponse.mapFields(
        Fx.Struct.evolve({
          Policy: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Literal("").pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: () => ({}),
                      encode: () => "",
                    }),
                  ),
                ),
                field.schema.mapFields(
                  Fx.Struct.evolve({
                    AttachmentCount: (field) =>
                      Schema.optionalKey(
                        Schema.toCodecStringTree(field.schema),
                      ),
                    PermissionsBoundaryUsageCount: (field) =>
                      Schema.optionalKey(
                        Schema.toCodecStringTree(field.schema),
                      ),
                    IsAttachable: (field) =>
                      Schema.optionalKey(
                        Schema.toCodecStringTree(field.schema),
                      ),
                    Tags: (field) =>
                      Schema.optionalKey(
                        Schema.Union([
                          Schema.Struct({
                            member: Schema.ArrayEnsure(field.schema.value),
                          }).pipe(
                            Schema.decodeTo(
                              Schema.toType(field.schema),
                              Fx.SchemaTransformation.transform({
                                decode: ({ member: content }) => content,
                                encode: (content) => ({
                                  member: content,
                                }),
                              }),
                            ),
                          ),
                          Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                            Schema.decodeTo(
                              Schema.Tuple([]),
                              Fx.SchemaTransformation.transform({
                                decode: () => [] as const,
                                encode: () => "",
                              }),
                            ),
                          ),
                        ]),
                      ),
                  }),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.EntityAlreadyExistsException,
    iamErrors.InvalidInputException,
    iamErrors.LimitExceededException,
    iamErrors.MalformedPolicyDocumentException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const createPolicyVersionOperation = {
  name: "CreatePolicyVersion",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      CreatePolicyVersionRequest,
      "CreatePolicyVersion",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("PolicyArn", String(_value.PolicyArn))],
          [Fx.Tuple.make("PolicyDocument", String(_value.PolicyDocument))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.SetAsDefault),
              (_field) => [Fx.Tuple.make("SetAsDefault", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: CreatePolicyVersionRequest,
  output: awsQueryOutput(
    "CreatePolicyVersion",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(CreatePolicyVersionResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      CreatePolicyVersionResponse.mapFields(
        Fx.Struct.evolve({
          PolicyVersion: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Literal("").pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: () => ({}),
                      encode: () => "",
                    }),
                  ),
                ),
                field.schema.mapFields(
                  Fx.Struct.evolve({
                    IsDefaultVersion: (field) =>
                      Schema.optionalKey(
                        Schema.toCodecStringTree(field.schema),
                      ),
                  }),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [
    iamErrors.InvalidInputException,
    iamErrors.LimitExceededException,
    iamErrors.MalformedPolicyDocumentException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const createRoleOperation = {
  name: "CreateRole",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      CreateRoleRequest,
      "CreateRole",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Path), (_field) => [
              Fx.Tuple.make("Path", String(_field)),
            ]),
            Fx.Array.empty,
          ),
          [Fx.Tuple.make("RoleName", String(_value.RoleName))],
          [
            Fx.Tuple.make(
              "AssumeRolePolicyDocument",
              String(_value.AssumeRolePolicyDocument),
            ),
          ],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Description),
              (_field) => [Fx.Tuple.make("Description", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxSessionDuration),
              (_field) => [Fx.Tuple.make("MaxSessionDuration", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.PermissionsBoundary),
              (_field) => [
                Fx.Tuple.make("PermissionsBoundary", String(_field)),
              ],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Tags), (_field) =>
              Fx.Array.match(_field, {
                onEmpty: () => [Fx.Tuple.make("Tags", "")],
                onNonEmpty: (items) =>
                  Fx.Array.flatMap(items, (_item1, index1) =>
                    Fx.Array.flatten([
                      [
                        Fx.Tuple.make(
                          "Tags" +
                            "." +
                            "member" +
                            "." +
                            (index1 + 1) +
                            "." +
                            "Key",
                          String(_item1.Key),
                        ),
                      ],
                      [
                        Fx.Tuple.make(
                          "Tags" +
                            "." +
                            "member" +
                            "." +
                            (index1 + 1) +
                            "." +
                            "Value",
                          String(_item1.Value),
                        ),
                      ],
                    ]),
                  ),
              }),
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: CreateRoleRequest,
  output: awsQueryOutput(
    "CreateRole",
    CreateRoleResponse.mapFields(
      Fx.Struct.evolve({
        Role: (field) =>
          field.mapFields(
            Fx.Struct.evolve({
              MaxSessionDuration: (field) =>
                Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
              PermissionsBoundary: (field) =>
                Schema.optionalKey(
                  Schema.Union([
                    Schema.Literal("").pipe(
                      Schema.decodeTo(
                        Schema.toType(field.schema),
                        Fx.SchemaTransformation.transform({
                          decode: () => ({}),
                          encode: () => "",
                        }),
                      ),
                    ),
                    field.schema,
                  ]),
                ),
              Tags: (field) =>
                Schema.optionalKey(
                  Schema.Union([
                    Schema.Struct({
                      member: Schema.ArrayEnsure(field.schema.value),
                    }).pipe(
                      Schema.decodeTo(
                        Schema.toType(field.schema),
                        Fx.SchemaTransformation.transform({
                          decode: ({ member: content }) => content,
                          encode: (content) => ({
                            member: content,
                          }),
                        }),
                      ),
                    ),
                    Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                      Schema.decodeTo(
                        Schema.Tuple([]),
                        Fx.SchemaTransformation.transform({
                          decode: () => [] as const,
                          encode: () => "",
                        }),
                      ),
                    ),
                  ]),
                ),
              RoleLastUsed: (field) =>
                Schema.optionalKey(
                  Schema.Union([
                    Schema.Literal("").pipe(
                      Schema.decodeTo(
                        Schema.toType(field.schema),
                        Fx.SchemaTransformation.transform({
                          decode: () => ({}),
                          encode: () => "",
                        }),
                      ),
                    ),
                    field.schema,
                  ]),
                ),
              SourceRoleTemplate: (field) =>
                Schema.optionalKey(
                  field.schema.mapFields(
                    Fx.Struct.evolve({
                      TemplateMinorVersion: (field) =>
                        Schema.toCodecStringTree(field),
                    }),
                  ),
                ),
            }),
          ),
      }),
    ),
  ),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.EntityAlreadyExistsException,
    iamErrors.InvalidInputException,
    iamErrors.LimitExceededException,
    iamErrors.MalformedPolicyDocumentException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const createSAMLProviderOperation = {
  name: "CreateSAMLProvider",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      CreateSAMLProviderRequest,
      "CreateSAMLProvider",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [
            Fx.Tuple.make(
              "SAMLMetadataDocument",
              String(_value.SAMLMetadataDocument),
            ),
          ],
          [Fx.Tuple.make("Name", String(_value.Name))],
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Tags), (_field) =>
              Fx.Array.match(_field, {
                onEmpty: () => [Fx.Tuple.make("Tags", "")],
                onNonEmpty: (items) =>
                  Fx.Array.flatMap(items, (_item1, index1) =>
                    Fx.Array.flatten([
                      [
                        Fx.Tuple.make(
                          "Tags" +
                            "." +
                            "member" +
                            "." +
                            (index1 + 1) +
                            "." +
                            "Key",
                          String(_item1.Key),
                        ),
                      ],
                      [
                        Fx.Tuple.make(
                          "Tags" +
                            "." +
                            "member" +
                            "." +
                            (index1 + 1) +
                            "." +
                            "Value",
                          String(_item1.Value),
                        ),
                      ],
                    ]),
                  ),
              }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.AssertionEncryptionMode),
              (_field) => [
                Fx.Tuple.make("AssertionEncryptionMode", String(_field)),
              ],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.AddPrivateKey),
              (_field) => [Fx.Tuple.make("AddPrivateKey", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: CreateSAMLProviderRequest,
  output: awsQueryOutput(
    "CreateSAMLProvider",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(CreateSAMLProviderResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      CreateSAMLProviderResponse.mapFields(
        Fx.Struct.evolve({
          Tags: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(field.schema.value),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.EntityAlreadyExistsException,
    iamErrors.InvalidInputException,
    iamErrors.LimitExceededException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const createServiceLinkedRoleOperation = {
  name: "CreateServiceLinkedRole",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      CreateServiceLinkedRoleRequest,
      "CreateServiceLinkedRole",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("AWSServiceName", String(_value.AWSServiceName))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Description),
              (_field) => [Fx.Tuple.make("Description", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.CustomSuffix),
              (_field) => [Fx.Tuple.make("CustomSuffix", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: CreateServiceLinkedRoleRequest,
  output: awsQueryOutput(
    "CreateServiceLinkedRole",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(CreateServiceLinkedRoleResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      CreateServiceLinkedRoleResponse.mapFields(
        Fx.Struct.evolve({
          Role: (field) =>
            Schema.optionalKey(
              field.schema.mapFields(
                Fx.Struct.evolve({
                  MaxSessionDuration: (field) =>
                    Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
                  PermissionsBoundary: (field) =>
                    Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("").pipe(
                          Schema.decodeTo(
                            Schema.toType(field.schema),
                            Fx.SchemaTransformation.transform({
                              decode: () => ({}),
                              encode: () => "",
                            }),
                          ),
                        ),
                        field.schema,
                      ]),
                    ),
                  Tags: (field) =>
                    Schema.optionalKey(
                      Schema.Union([
                        Schema.Struct({
                          member: Schema.ArrayEnsure(field.schema.value),
                        }).pipe(
                          Schema.decodeTo(
                            Schema.toType(field.schema),
                            Fx.SchemaTransformation.transform({
                              decode: ({ member: content }) => content,
                              encode: (content) => ({
                                member: content,
                              }),
                            }),
                          ),
                        ),
                        Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                          Schema.decodeTo(
                            Schema.Tuple([]),
                            Fx.SchemaTransformation.transform({
                              decode: () => [] as const,
                              encode: () => "",
                            }),
                          ),
                        ),
                      ]),
                    ),
                  RoleLastUsed: (field) =>
                    Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("").pipe(
                          Schema.decodeTo(
                            Schema.toType(field.schema),
                            Fx.SchemaTransformation.transform({
                              decode: () => ({}),
                              encode: () => "",
                            }),
                          ),
                        ),
                        field.schema,
                      ]),
                    ),
                  SourceRoleTemplate: (field) =>
                    Schema.optionalKey(
                      field.schema.mapFields(
                        Fx.Struct.evolve({
                          TemplateMinorVersion: (field) =>
                            Schema.toCodecStringTree(field),
                        }),
                      ),
                    ),
                }),
              ),
            ),
        }),
      ),
    ]),
  ),
  errors: [
    iamErrors.InvalidInputException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const createServiceSpecificCredentialOperation = {
  name: "CreateServiceSpecificCredential",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      CreateServiceSpecificCredentialRequest,
      "CreateServiceSpecificCredential",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("UserName", String(_value.UserName))],
          [Fx.Tuple.make("ServiceName", String(_value.ServiceName))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.CredentialAgeDays),
              (_field) => [Fx.Tuple.make("CredentialAgeDays", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: CreateServiceSpecificCredentialRequest,
  output: awsQueryOutput(
    "CreateServiceSpecificCredential",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(CreateServiceSpecificCredentialResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      CreateServiceSpecificCredentialResponse,
    ]),
  ),
  errors: [
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceNotSupportedException,
  ],
} as const;

const createUserOperation = {
  name: "CreateUser",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      CreateUserRequest,
      "CreateUser",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Path), (_field) => [
              Fx.Tuple.make("Path", String(_field)),
            ]),
            Fx.Array.empty,
          ),
          [Fx.Tuple.make("UserName", String(_value.UserName))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.PermissionsBoundary),
              (_field) => [
                Fx.Tuple.make("PermissionsBoundary", String(_field)),
              ],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Tags), (_field) =>
              Fx.Array.match(_field, {
                onEmpty: () => [Fx.Tuple.make("Tags", "")],
                onNonEmpty: (items) =>
                  Fx.Array.flatMap(items, (_item1, index1) =>
                    Fx.Array.flatten([
                      [
                        Fx.Tuple.make(
                          "Tags" +
                            "." +
                            "member" +
                            "." +
                            (index1 + 1) +
                            "." +
                            "Key",
                          String(_item1.Key),
                        ),
                      ],
                      [
                        Fx.Tuple.make(
                          "Tags" +
                            "." +
                            "member" +
                            "." +
                            (index1 + 1) +
                            "." +
                            "Value",
                          String(_item1.Value),
                        ),
                      ],
                    ]),
                  ),
              }),
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: CreateUserRequest,
  output: awsQueryOutput(
    "CreateUser",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(CreateUserResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      CreateUserResponse.mapFields(
        Fx.Struct.evolve({
          User: (field) =>
            Schema.optionalKey(
              field.schema.mapFields(
                Fx.Struct.evolve({
                  PermissionsBoundary: (field) =>
                    Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("").pipe(
                          Schema.decodeTo(
                            Schema.toType(field.schema),
                            Fx.SchemaTransformation.transform({
                              decode: () => ({}),
                              encode: () => "",
                            }),
                          ),
                        ),
                        field.schema,
                      ]),
                    ),
                  Tags: (field) =>
                    Schema.optionalKey(
                      Schema.Union([
                        Schema.Struct({
                          member: Schema.ArrayEnsure(field.schema.value),
                        }).pipe(
                          Schema.decodeTo(
                            Schema.toType(field.schema),
                            Fx.SchemaTransformation.transform({
                              decode: ({ member: content }) => content,
                              encode: (content) => ({
                                member: content,
                              }),
                            }),
                          ),
                        ),
                        Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                          Schema.decodeTo(
                            Schema.Tuple([]),
                            Fx.SchemaTransformation.transform({
                              decode: () => [] as const,
                              encode: () => "",
                            }),
                          ),
                        ),
                      ]),
                    ),
                }),
              ),
            ),
        }),
      ),
    ]),
  ),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.EntityAlreadyExistsException,
    iamErrors.InvalidInputException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const createVirtualMFADeviceOperation = {
  name: "CreateVirtualMFADevice",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      CreateVirtualMFADeviceRequest,
      "CreateVirtualMFADevice",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Path), (_field) => [
              Fx.Tuple.make("Path", String(_field)),
            ]),
            Fx.Array.empty,
          ),
          [
            Fx.Tuple.make(
              "VirtualMFADeviceName",
              String(_value.VirtualMFADeviceName),
            ),
          ],
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Tags), (_field) =>
              Fx.Array.match(_field, {
                onEmpty: () => [Fx.Tuple.make("Tags", "")],
                onNonEmpty: (items) =>
                  Fx.Array.flatMap(items, (_item1, index1) =>
                    Fx.Array.flatten([
                      [
                        Fx.Tuple.make(
                          "Tags" +
                            "." +
                            "member" +
                            "." +
                            (index1 + 1) +
                            "." +
                            "Key",
                          String(_item1.Key),
                        ),
                      ],
                      [
                        Fx.Tuple.make(
                          "Tags" +
                            "." +
                            "member" +
                            "." +
                            (index1 + 1) +
                            "." +
                            "Value",
                          String(_item1.Value),
                        ),
                      ],
                    ]),
                  ),
              }),
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: CreateVirtualMFADeviceRequest,
  output: awsQueryOutput(
    "CreateVirtualMFADevice",
    CreateVirtualMFADeviceResponse.mapFields(
      Fx.Struct.evolve({
        VirtualMFADevice: (field) =>
          field.mapFields(
            Fx.Struct.evolve({
              User: (field) =>
                Schema.optionalKey(
                  field.schema.mapFields(
                    Fx.Struct.evolve({
                      PermissionsBoundary: (field) =>
                        Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal("").pipe(
                              Schema.decodeTo(
                                Schema.toType(field.schema),
                                Fx.SchemaTransformation.transform({
                                  decode: () => ({}),
                                  encode: () => "",
                                }),
                              ),
                            ),
                            field.schema,
                          ]),
                        ),
                      Tags: (field) =>
                        Schema.optionalKey(
                          Schema.Union([
                            Schema.Struct({
                              member: Schema.ArrayEnsure(field.schema.value),
                            }).pipe(
                              Schema.decodeTo(
                                Schema.toType(field.schema),
                                Fx.SchemaTransformation.transform({
                                  decode: ({ member: content }) => content,
                                  encode: (content) => ({
                                    member: content,
                                  }),
                                }),
                              ),
                            ),
                            Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                              Schema.decodeTo(
                                Schema.Tuple([]),
                                Fx.SchemaTransformation.transform({
                                  decode: () => [] as const,
                                  encode: () => "",
                                }),
                              ),
                            ),
                          ]),
                        ),
                    }),
                  ),
                ),
              Tags: (field) =>
                Schema.optionalKey(
                  Schema.Union([
                    Schema.Struct({
                      member: Schema.ArrayEnsure(field.schema.value),
                    }).pipe(
                      Schema.decodeTo(
                        Schema.toType(field.schema),
                        Fx.SchemaTransformation.transform({
                          decode: ({ member: content }) => content,
                          encode: (content) => ({
                            member: content,
                          }),
                        }),
                      ),
                    ),
                    Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                      Schema.decodeTo(
                        Schema.Tuple([]),
                        Fx.SchemaTransformation.transform({
                          decode: () => [] as const,
                          encode: () => "",
                        }),
                      ),
                    ),
                  ]),
                ),
            }),
          ),
      }),
    ),
  ),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.EntityAlreadyExistsException,
    iamErrors.InvalidInputException,
    iamErrors.LimitExceededException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const deactivateMFADeviceOperation = {
  name: "DeactivateMFADevice",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DeactivateMFADeviceRequest,
      "DeactivateMFADevice",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.UserName),
              (_field) => [Fx.Tuple.make("UserName", String(_field))],
            ),
            Fx.Array.empty,
          ),
          [Fx.Tuple.make("SerialNumber", String(_value.SerialNumber))],
        ]),
    ),
  },
  input: DeactivateMFADeviceRequest,
  output: awsQueryEmptyOutput("DeactivateMFADevice"),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.EntityTemporarilyUnmodifiableException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const deleteAccessKeyOperation = {
  name: "DeleteAccessKey",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DeleteAccessKeyRequest,
      "DeleteAccessKey",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.UserName),
              (_field) => [Fx.Tuple.make("UserName", String(_field))],
            ),
            Fx.Array.empty,
          ),
          [Fx.Tuple.make("AccessKeyId", String(_value.AccessKeyId))],
        ]),
    ),
  },
  input: DeleteAccessKeyRequest,
  output: awsQueryEmptyOutput("DeleteAccessKey"),
  errors: [
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const deleteAccountAliasOperation = {
  name: "DeleteAccountAlias",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DeleteAccountAliasRequest,
      "DeleteAccountAlias",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("AccountAlias", String(_value.AccountAlias))],
        ]),
    ),
  },
  input: DeleteAccountAliasRequest,
  output: awsQueryEmptyOutput("DeleteAccountAlias"),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const deleteAccountPasswordPolicyOperation = {
  name: "DeleteAccountPasswordPolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      Unit,
      "DeleteAccountPasswordPolicy",
      "2010-05-08",
      (_value) => Fx.Array.flatten([]),
    ),
  },
  input: Unit,
  output: awsQueryEmptyOutput("DeleteAccountPasswordPolicy"),
  errors: [
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const deleteGroupOperation = {
  name: "DeleteGroup",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DeleteGroupRequest,
      "DeleteGroup",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("GroupName", String(_value.GroupName))],
        ]),
    ),
  },
  input: DeleteGroupRequest,
  output: awsQueryEmptyOutput("DeleteGroup"),
  errors: [
    iamErrors.DeleteConflictException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const deleteGroupPolicyOperation = {
  name: "DeleteGroupPolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DeleteGroupPolicyRequest,
      "DeleteGroupPolicy",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("GroupName", String(_value.GroupName))],
          [Fx.Tuple.make("PolicyName", String(_value.PolicyName))],
        ]),
    ),
  },
  input: DeleteGroupPolicyRequest,
  output: awsQueryEmptyOutput("DeleteGroupPolicy"),
  errors: [
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const deleteInstanceProfileOperation = {
  name: "DeleteInstanceProfile",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DeleteInstanceProfileRequest,
      "DeleteInstanceProfile",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [
            Fx.Tuple.make(
              "InstanceProfileName",
              String(_value.InstanceProfileName),
            ),
          ],
        ]),
    ),
  },
  input: DeleteInstanceProfileRequest,
  output: awsQueryEmptyOutput("DeleteInstanceProfile"),
  errors: [
    iamErrors.DeleteConflictException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const deleteLoginProfileOperation = {
  name: "DeleteLoginProfile",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DeleteLoginProfileRequest,
      "DeleteLoginProfile",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.UserName),
              (_field) => [Fx.Tuple.make("UserName", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: DeleteLoginProfileRequest,
  output: awsQueryEmptyOutput("DeleteLoginProfile"),
  errors: [
    iamErrors.EntityTemporarilyUnmodifiableException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const deleteOpenIDConnectProviderOperation = {
  name: "DeleteOpenIDConnectProvider",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DeleteOpenIDConnectProviderRequest,
      "DeleteOpenIDConnectProvider",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [
            Fx.Tuple.make(
              "OpenIDConnectProviderArn",
              String(_value.OpenIDConnectProviderArn),
            ),
          ],
        ]),
    ),
  },
  input: DeleteOpenIDConnectProviderRequest,
  output: awsQueryEmptyOutput("DeleteOpenIDConnectProvider"),
  errors: [
    iamErrors.InvalidInputException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const deletePolicyOperation = {
  name: "DeletePolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DeletePolicyRequest,
      "DeletePolicy",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("PolicyArn", String(_value.PolicyArn))],
        ]),
    ),
  },
  input: DeletePolicyRequest,
  output: awsQueryEmptyOutput("DeletePolicy"),
  errors: [
    iamErrors.DeleteConflictException,
    iamErrors.InvalidInputException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const deletePolicyVersionOperation = {
  name: "DeletePolicyVersion",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DeletePolicyVersionRequest,
      "DeletePolicyVersion",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("PolicyArn", String(_value.PolicyArn))],
          [Fx.Tuple.make("VersionId", String(_value.VersionId))],
        ]),
    ),
  },
  input: DeletePolicyVersionRequest,
  output: awsQueryEmptyOutput("DeletePolicyVersion"),
  errors: [
    iamErrors.DeleteConflictException,
    iamErrors.InvalidInputException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const deleteRoleOperation = {
  name: "DeleteRole",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DeleteRoleRequest,
      "DeleteRole",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("RoleName", String(_value.RoleName))],
        ]),
    ),
  },
  input: DeleteRoleRequest,
  output: awsQueryEmptyOutput("DeleteRole"),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.DeleteConflictException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
    iamErrors.UnmodifiableEntityException,
  ],
} as const;

const deleteRolePermissionsBoundaryOperation = {
  name: "DeleteRolePermissionsBoundary",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DeleteRolePermissionsBoundaryRequest,
      "DeleteRolePermissionsBoundary",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("RoleName", String(_value.RoleName))],
        ]),
    ),
  },
  input: DeleteRolePermissionsBoundaryRequest,
  output: awsQueryEmptyOutput("DeleteRolePermissionsBoundary"),
  errors: [
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
    iamErrors.UnmodifiableEntityException,
  ],
} as const;

const deleteRolePolicyOperation = {
  name: "DeleteRolePolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DeleteRolePolicyRequest,
      "DeleteRolePolicy",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("RoleName", String(_value.RoleName))],
          [Fx.Tuple.make("PolicyName", String(_value.PolicyName))],
        ]),
    ),
  },
  input: DeleteRolePolicyRequest,
  output: awsQueryEmptyOutput("DeleteRolePolicy"),
  errors: [
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
    iamErrors.UnmodifiableEntityException,
  ],
} as const;

const deleteSAMLProviderOperation = {
  name: "DeleteSAMLProvider",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DeleteSAMLProviderRequest,
      "DeleteSAMLProvider",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("SAMLProviderArn", String(_value.SAMLProviderArn))],
        ]),
    ),
  },
  input: DeleteSAMLProviderRequest,
  output: awsQueryEmptyOutput("DeleteSAMLProvider"),
  errors: [
    iamErrors.InvalidInputException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const deleteSSHPublicKeyOperation = {
  name: "DeleteSSHPublicKey",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DeleteSSHPublicKeyRequest,
      "DeleteSSHPublicKey",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("UserName", String(_value.UserName))],
          [Fx.Tuple.make("SSHPublicKeyId", String(_value.SSHPublicKeyId))],
        ]),
    ),
  },
  input: DeleteSSHPublicKeyRequest,
  output: awsQueryEmptyOutput("DeleteSSHPublicKey"),
  errors: [iamErrors.NoSuchEntityException],
} as const;

const deleteServerCertificateOperation = {
  name: "DeleteServerCertificate",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DeleteServerCertificateRequest,
      "DeleteServerCertificate",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [
            Fx.Tuple.make(
              "ServerCertificateName",
              String(_value.ServerCertificateName),
            ),
          ],
        ]),
    ),
  },
  input: DeleteServerCertificateRequest,
  output: awsQueryEmptyOutput("DeleteServerCertificate"),
  errors: [
    iamErrors.DeleteConflictException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const deleteServiceLinkedRoleOperation = {
  name: "DeleteServiceLinkedRole",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DeleteServiceLinkedRoleRequest,
      "DeleteServiceLinkedRole",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("RoleName", String(_value.RoleName))],
        ]),
    ),
  },
  input: DeleteServiceLinkedRoleRequest,
  output: awsQueryOutput(
    "DeleteServiceLinkedRole",
    DeleteServiceLinkedRoleResponse,
  ),
  errors: [
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const deleteServiceSpecificCredentialOperation = {
  name: "DeleteServiceSpecificCredential",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DeleteServiceSpecificCredentialRequest,
      "DeleteServiceSpecificCredential",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.UserName),
              (_field) => [Fx.Tuple.make("UserName", String(_field))],
            ),
            Fx.Array.empty,
          ),
          [
            Fx.Tuple.make(
              "ServiceSpecificCredentialId",
              String(_value.ServiceSpecificCredentialId),
            ),
          ],
        ]),
    ),
  },
  input: DeleteServiceSpecificCredentialRequest,
  output: awsQueryEmptyOutput("DeleteServiceSpecificCredential"),
  errors: [iamErrors.NoSuchEntityException],
} as const;

const deleteSigningCertificateOperation = {
  name: "DeleteSigningCertificate",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DeleteSigningCertificateRequest,
      "DeleteSigningCertificate",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.UserName),
              (_field) => [Fx.Tuple.make("UserName", String(_field))],
            ),
            Fx.Array.empty,
          ),
          [Fx.Tuple.make("CertificateId", String(_value.CertificateId))],
        ]),
    ),
  },
  input: DeleteSigningCertificateRequest,
  output: awsQueryEmptyOutput("DeleteSigningCertificate"),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const deleteUserOperation = {
  name: "DeleteUser",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DeleteUserRequest,
      "DeleteUser",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("UserName", String(_value.UserName))],
        ]),
    ),
  },
  input: DeleteUserRequest,
  output: awsQueryEmptyOutput("DeleteUser"),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.DeleteConflictException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const deleteUserPermissionsBoundaryOperation = {
  name: "DeleteUserPermissionsBoundary",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DeleteUserPermissionsBoundaryRequest,
      "DeleteUserPermissionsBoundary",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("UserName", String(_value.UserName))],
        ]),
    ),
  },
  input: DeleteUserPermissionsBoundaryRequest,
  output: awsQueryEmptyOutput("DeleteUserPermissionsBoundary"),
  errors: [iamErrors.NoSuchEntityException, iamErrors.ServiceFailureException],
} as const;

const deleteUserPolicyOperation = {
  name: "DeleteUserPolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DeleteUserPolicyRequest,
      "DeleteUserPolicy",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("UserName", String(_value.UserName))],
          [Fx.Tuple.make("PolicyName", String(_value.PolicyName))],
        ]),
    ),
  },
  input: DeleteUserPolicyRequest,
  output: awsQueryEmptyOutput("DeleteUserPolicy"),
  errors: [
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const deleteVirtualMFADeviceOperation = {
  name: "DeleteVirtualMFADevice",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DeleteVirtualMFADeviceRequest,
      "DeleteVirtualMFADevice",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("SerialNumber", String(_value.SerialNumber))],
        ]),
    ),
  },
  input: DeleteVirtualMFADeviceRequest,
  output: awsQueryEmptyOutput("DeleteVirtualMFADevice"),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.DeleteConflictException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const detachGroupPolicyOperation = {
  name: "DetachGroupPolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DetachGroupPolicyRequest,
      "DetachGroupPolicy",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("GroupName", String(_value.GroupName))],
          [Fx.Tuple.make("PolicyArn", String(_value.PolicyArn))],
        ]),
    ),
  },
  input: DetachGroupPolicyRequest,
  output: awsQueryEmptyOutput("DetachGroupPolicy"),
  errors: [
    iamErrors.InvalidInputException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const detachRolePolicyOperation = {
  name: "DetachRolePolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DetachRolePolicyRequest,
      "DetachRolePolicy",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("RoleName", String(_value.RoleName))],
          [Fx.Tuple.make("PolicyArn", String(_value.PolicyArn))],
        ]),
    ),
  },
  input: DetachRolePolicyRequest,
  output: awsQueryEmptyOutput("DetachRolePolicy"),
  errors: [
    iamErrors.InvalidInputException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
    iamErrors.UnmodifiableEntityException,
  ],
} as const;

const detachUserPolicyOperation = {
  name: "DetachUserPolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DetachUserPolicyRequest,
      "DetachUserPolicy",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("UserName", String(_value.UserName))],
          [Fx.Tuple.make("PolicyArn", String(_value.PolicyArn))],
        ]),
    ),
  },
  input: DetachUserPolicyRequest,
  output: awsQueryEmptyOutput("DetachUserPolicy"),
  errors: [
    iamErrors.InvalidInputException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const disableOrganizationsRootCredentialsManagementOperation = {
  name: "DisableOrganizationsRootCredentialsManagement",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DisableOrganizationsRootCredentialsManagementRequest,
      "DisableOrganizationsRootCredentialsManagement",
      "2010-05-08",
      (_value) => Fx.Array.flatten([]),
    ),
  },
  input: DisableOrganizationsRootCredentialsManagementRequest,
  output: awsQueryOutput(
    "DisableOrganizationsRootCredentialsManagement",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(DisableOrganizationsRootCredentialsManagementResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      DisableOrganizationsRootCredentialsManagementResponse.mapFields(
        Fx.Struct.evolve({
          EnabledFeatures: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(field.schema.value),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [
    iamErrors.AccountNotManagementOrDelegatedAdministratorException,
    iamErrors.OrganizationNotFoundException,
    iamErrors.OrganizationNotInAllFeaturesModeException,
    iamErrors.ServiceAccessNotEnabledException,
  ],
} as const;

const disableOrganizationsRootSessionsOperation = {
  name: "DisableOrganizationsRootSessions",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DisableOrganizationsRootSessionsRequest,
      "DisableOrganizationsRootSessions",
      "2010-05-08",
      (_value) => Fx.Array.flatten([]),
    ),
  },
  input: DisableOrganizationsRootSessionsRequest,
  output: awsQueryOutput(
    "DisableOrganizationsRootSessions",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(DisableOrganizationsRootSessionsResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      DisableOrganizationsRootSessionsResponse.mapFields(
        Fx.Struct.evolve({
          EnabledFeatures: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(field.schema.value),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [
    iamErrors.AccountNotManagementOrDelegatedAdministratorException,
    iamErrors.OrganizationNotFoundException,
    iamErrors.OrganizationNotInAllFeaturesModeException,
    iamErrors.ServiceAccessNotEnabledException,
  ],
} as const;

const disableOutboundWebIdentityFederationOperation = {
  name: "DisableOutboundWebIdentityFederation",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      Unit,
      "DisableOutboundWebIdentityFederation",
      "2010-05-08",
      (_value) => Fx.Array.flatten([]),
    ),
  },
  input: Unit,
  output: awsQueryEmptyOutput("DisableOutboundWebIdentityFederation"),
  errors: [iamErrors.FeatureDisabledException],
} as const;

const enableMFADeviceOperation = {
  name: "EnableMFADevice",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      EnableMFADeviceRequest,
      "EnableMFADevice",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("UserName", String(_value.UserName))],
          [Fx.Tuple.make("SerialNumber", String(_value.SerialNumber))],
          [
            Fx.Tuple.make(
              "AuthenticationCode1",
              String(_value.AuthenticationCode1),
            ),
          ],
          [
            Fx.Tuple.make(
              "AuthenticationCode2",
              String(_value.AuthenticationCode2),
            ),
          ],
        ]),
    ),
  },
  input: EnableMFADeviceRequest,
  output: awsQueryEmptyOutput("EnableMFADevice"),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.EntityAlreadyExistsException,
    iamErrors.EntityTemporarilyUnmodifiableException,
    iamErrors.InvalidAuthenticationCodeException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const enableOrganizationsRootCredentialsManagementOperation = {
  name: "EnableOrganizationsRootCredentialsManagement",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      EnableOrganizationsRootCredentialsManagementRequest,
      "EnableOrganizationsRootCredentialsManagement",
      "2010-05-08",
      (_value) => Fx.Array.flatten([]),
    ),
  },
  input: EnableOrganizationsRootCredentialsManagementRequest,
  output: awsQueryOutput(
    "EnableOrganizationsRootCredentialsManagement",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(EnableOrganizationsRootCredentialsManagementResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      EnableOrganizationsRootCredentialsManagementResponse.mapFields(
        Fx.Struct.evolve({
          EnabledFeatures: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(field.schema.value),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [
    iamErrors.AccountNotManagementOrDelegatedAdministratorException,
    iamErrors.CallerIsNotManagementAccountException,
    iamErrors.OrganizationNotFoundException,
    iamErrors.OrganizationNotInAllFeaturesModeException,
    iamErrors.ServiceAccessNotEnabledException,
  ],
} as const;

const enableOrganizationsRootSessionsOperation = {
  name: "EnableOrganizationsRootSessions",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      EnableOrganizationsRootSessionsRequest,
      "EnableOrganizationsRootSessions",
      "2010-05-08",
      (_value) => Fx.Array.flatten([]),
    ),
  },
  input: EnableOrganizationsRootSessionsRequest,
  output: awsQueryOutput(
    "EnableOrganizationsRootSessions",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(EnableOrganizationsRootSessionsResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      EnableOrganizationsRootSessionsResponse.mapFields(
        Fx.Struct.evolve({
          EnabledFeatures: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(field.schema.value),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [
    iamErrors.AccountNotManagementOrDelegatedAdministratorException,
    iamErrors.CallerIsNotManagementAccountException,
    iamErrors.OrganizationNotFoundException,
    iamErrors.OrganizationNotInAllFeaturesModeException,
    iamErrors.ServiceAccessNotEnabledException,
  ],
} as const;

const enableOutboundWebIdentityFederationOperation = {
  name: "EnableOutboundWebIdentityFederation",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      Unit,
      "EnableOutboundWebIdentityFederation",
      "2010-05-08",
      (_value) => Fx.Array.flatten([]),
    ),
  },
  input: Unit,
  output: awsQueryOutput(
    "EnableOutboundWebIdentityFederation",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(EnableOutboundWebIdentityFederationResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      EnableOutboundWebIdentityFederationResponse,
    ]),
  ),
  errors: [iamErrors.FeatureEnabledException],
} as const;

const generateCredentialReportOperation = {
  name: "GenerateCredentialReport",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      Unit,
      "GenerateCredentialReport",
      "2010-05-08",
      (_value) => Fx.Array.flatten([]),
    ),
  },
  input: Unit,
  output: awsQueryOutput(
    "GenerateCredentialReport",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(GenerateCredentialReportResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      GenerateCredentialReportResponse,
    ]),
  ),
  errors: [iamErrors.LimitExceededException, iamErrors.ServiceFailureException],
} as const;

const generateOrganizationsAccessReportOperation = {
  name: "GenerateOrganizationsAccessReport",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      GenerateOrganizationsAccessReportRequest,
      "GenerateOrganizationsAccessReport",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("EntityPath", String(_value.EntityPath))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.OrganizationsPolicyId),
              (_field) => [
                Fx.Tuple.make("OrganizationsPolicyId", String(_field)),
              ],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: GenerateOrganizationsAccessReportRequest,
  output: awsQueryOutput(
    "GenerateOrganizationsAccessReport",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(GenerateOrganizationsAccessReportResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      GenerateOrganizationsAccessReportResponse,
    ]),
  ),
  errors: [iamErrors.ReportGenerationLimitExceededException],
} as const;

const generateServiceLastAccessedDetailsOperation = {
  name: "GenerateServiceLastAccessedDetails",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      GenerateServiceLastAccessedDetailsRequest,
      "GenerateServiceLastAccessedDetails",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("Arn", String(_value.Arn))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Granularity),
              (_field) => [Fx.Tuple.make("Granularity", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: GenerateServiceLastAccessedDetailsRequest,
  output: awsQueryOutput(
    "GenerateServiceLastAccessedDetails",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(GenerateServiceLastAccessedDetailsResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      GenerateServiceLastAccessedDetailsResponse,
    ]),
  ),
  errors: [iamErrors.InvalidInputException, iamErrors.NoSuchEntityException],
} as const;

const getAccessKeyLastUsedOperation = {
  name: "GetAccessKeyLastUsed",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      GetAccessKeyLastUsedRequest,
      "GetAccessKeyLastUsed",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("AccessKeyId", String(_value.AccessKeyId))],
        ]),
    ),
  },
  input: GetAccessKeyLastUsedRequest,
  output: awsQueryOutput(
    "GetAccessKeyLastUsed",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(GetAccessKeyLastUsedResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      GetAccessKeyLastUsedResponse,
    ]),
  ),
  errors: [],
} as const;

const getAccountAuthorizationDetailsOperation = {
  name: "GetAccountAuthorizationDetails",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    pageSize: "MaxItems",
  },
  requestFields: {
    payload: awsQueryForm(
      GetAccountAuthorizationDetailsRequest,
      "GetAccountAuthorizationDetails",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Filter), (_field) =>
              Fx.Array.match(_field, {
                onEmpty: () => [Fx.Tuple.make("Filter", "")],
                onNonEmpty: (items) =>
                  Fx.Array.flatMap(items, (_item1, index1) => [
                    Fx.Tuple.make(
                      "Filter" + "." + "member" + "." + (index1 + 1),
                      String(_item1),
                    ),
                  ]),
              }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxItems),
              (_field) => [Fx.Tuple.make("MaxItems", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: GetAccountAuthorizationDetailsRequest,
  output: awsQueryOutput(
    "GetAccountAuthorizationDetails",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(GetAccountAuthorizationDetailsResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      GetAccountAuthorizationDetailsResponse.mapFields(
        Fx.Struct.evolve({
          UserDetailList: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value.mapFields(
                        Fx.Struct.evolve({
                          UserPolicyList: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  member: Schema.ArrayEnsure(
                                    Schema.Union([
                                      Schema.Literal("").pipe(
                                        Schema.decodeTo(
                                          Schema.toType(field.schema.value),
                                          Fx.SchemaTransformation.transform({
                                            decode: () => ({}),
                                            encode: () => "",
                                          }),
                                        ),
                                      ),
                                      field.schema.value,
                                    ]),
                                  ),
                                }).pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: ({ member: content }) => content,
                                      encode: (content) => ({
                                        member: content,
                                      }),
                                    }),
                                  ),
                                ),
                                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                  Schema.decodeTo(
                                    Schema.Tuple([]),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => [] as const,
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                              ]),
                            ),
                          GroupList: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  member: Schema.ArrayEnsure(
                                    field.schema.value,
                                  ),
                                }).pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: ({ member: content }) => content,
                                      encode: (content) => ({
                                        member: content,
                                      }),
                                    }),
                                  ),
                                ),
                                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                  Schema.decodeTo(
                                    Schema.Tuple([]),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => [] as const,
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                              ]),
                            ),
                          AttachedManagedPolicies: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  member: Schema.ArrayEnsure(
                                    Schema.Union([
                                      Schema.Literal("").pipe(
                                        Schema.decodeTo(
                                          Schema.toType(field.schema.value),
                                          Fx.SchemaTransformation.transform({
                                            decode: () => ({}),
                                            encode: () => "",
                                          }),
                                        ),
                                      ),
                                      field.schema.value,
                                    ]),
                                  ),
                                }).pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: ({ member: content }) => content,
                                      encode: (content) => ({
                                        member: content,
                                      }),
                                    }),
                                  ),
                                ),
                                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                  Schema.decodeTo(
                                    Schema.Tuple([]),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => [] as const,
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                              ]),
                            ),
                          PermissionsBoundary: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Literal("").pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => ({}),
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                                field.schema,
                              ]),
                            ),
                          Tags: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  member: Schema.ArrayEnsure(
                                    field.schema.value,
                                  ),
                                }).pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: ({ member: content }) => content,
                                      encode: (content) => ({
                                        member: content,
                                      }),
                                    }),
                                  ),
                                ),
                                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                  Schema.decodeTo(
                                    Schema.Tuple([]),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => [] as const,
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                              ]),
                            ),
                        }),
                      ),
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
          GroupDetailList: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value.mapFields(
                        Fx.Struct.evolve({
                          GroupPolicyList: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  member: Schema.ArrayEnsure(
                                    Schema.Union([
                                      Schema.Literal("").pipe(
                                        Schema.decodeTo(
                                          Schema.toType(field.schema.value),
                                          Fx.SchemaTransformation.transform({
                                            decode: () => ({}),
                                            encode: () => "",
                                          }),
                                        ),
                                      ),
                                      field.schema.value,
                                    ]),
                                  ),
                                }).pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: ({ member: content }) => content,
                                      encode: (content) => ({
                                        member: content,
                                      }),
                                    }),
                                  ),
                                ),
                                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                  Schema.decodeTo(
                                    Schema.Tuple([]),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => [] as const,
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                              ]),
                            ),
                          AttachedManagedPolicies: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  member: Schema.ArrayEnsure(
                                    Schema.Union([
                                      Schema.Literal("").pipe(
                                        Schema.decodeTo(
                                          Schema.toType(field.schema.value),
                                          Fx.SchemaTransformation.transform({
                                            decode: () => ({}),
                                            encode: () => "",
                                          }),
                                        ),
                                      ),
                                      field.schema.value,
                                    ]),
                                  ),
                                }).pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: ({ member: content }) => content,
                                      encode: (content) => ({
                                        member: content,
                                      }),
                                    }),
                                  ),
                                ),
                                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                  Schema.decodeTo(
                                    Schema.Tuple([]),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => [] as const,
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                              ]),
                            ),
                        }),
                      ),
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
          RoleDetailList: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value.mapFields(
                        Fx.Struct.evolve({
                          InstanceProfileList: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  member: Schema.ArrayEnsure(
                                    field.schema.value.mapFields(
                                      Fx.Struct.evolve({
                                        Roles: (field) =>
                                          Schema.Union([
                                            Schema.Struct({
                                              member: Schema.ArrayEnsure(
                                                field.value.mapFields(
                                                  Fx.Struct.evolve({
                                                    MaxSessionDuration: (
                                                      field,
                                                    ) =>
                                                      Schema.optionalKey(
                                                        Schema.toCodecStringTree(
                                                          field.schema,
                                                        ),
                                                      ),
                                                    PermissionsBoundary: (
                                                      field,
                                                    ) =>
                                                      Schema.optionalKey(
                                                        Schema.Union([
                                                          Schema.Literal(
                                                            "",
                                                          ).pipe(
                                                            Schema.decodeTo(
                                                              Schema.toType(
                                                                field.schema,
                                                              ),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode:
                                                                    () => ({}),
                                                                  encode: () =>
                                                                    "",
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                          field.schema,
                                                        ]),
                                                      ),
                                                    Tags: (field) =>
                                                      Schema.optionalKey(
                                                        Schema.Union([
                                                          Schema.Struct({
                                                            member:
                                                              Schema.ArrayEnsure(
                                                                field.schema
                                                                  .value,
                                                              ),
                                                          }).pipe(
                                                            Schema.decodeTo(
                                                              Schema.toType(
                                                                field.schema,
                                                              ),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: ({
                                                                    member:
                                                                      content,
                                                                  }) => content,
                                                                  encode: (
                                                                    content,
                                                                  ) => ({
                                                                    member:
                                                                      content,
                                                                  }),
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                          Schema.Trim.check(
                                                            Schema.isMaxLength(
                                                              0,
                                                            ),
                                                          ).pipe(
                                                            Schema.decodeTo(
                                                              Schema.Tuple([]),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: () =>
                                                                    [] as const,
                                                                  encode: () =>
                                                                    "",
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                        ]),
                                                      ),
                                                    RoleLastUsed: (field) =>
                                                      Schema.optionalKey(
                                                        Schema.Union([
                                                          Schema.Literal(
                                                            "",
                                                          ).pipe(
                                                            Schema.decodeTo(
                                                              Schema.toType(
                                                                field.schema,
                                                              ),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode:
                                                                    () => ({}),
                                                                  encode: () =>
                                                                    "",
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                          field.schema,
                                                        ]),
                                                      ),
                                                    SourceRoleTemplate: (
                                                      field,
                                                    ) =>
                                                      Schema.optionalKey(
                                                        field.schema.mapFields(
                                                          Fx.Struct.evolve({
                                                            TemplateMinorVersion:
                                                              (field) =>
                                                                Schema.toCodecStringTree(
                                                                  field,
                                                                ),
                                                          }),
                                                        ),
                                                      ),
                                                  }),
                                                ),
                                              ),
                                            }).pipe(
                                              Schema.decodeTo(
                                                Schema.toType(field),
                                                Fx.SchemaTransformation.transform(
                                                  {
                                                    decode: ({
                                                      member: content,
                                                    }) => content,
                                                    encode: (content) => ({
                                                      member: content,
                                                    }),
                                                  },
                                                ),
                                              ),
                                            ),
                                            Schema.Trim.check(
                                              Schema.isMaxLength(0),
                                            ).pipe(
                                              Schema.decodeTo(
                                                Schema.Tuple([]),
                                                Fx.SchemaTransformation.transform(
                                                  {
                                                    decode: () => [] as const,
                                                    encode: () => "",
                                                  },
                                                ),
                                              ),
                                            ),
                                          ]),
                                        Tags: (field) =>
                                          Schema.optionalKey(
                                            Schema.Union([
                                              Schema.Struct({
                                                member: Schema.ArrayEnsure(
                                                  field.schema.value,
                                                ),
                                              }).pipe(
                                                Schema.decodeTo(
                                                  Schema.toType(field.schema),
                                                  Fx.SchemaTransformation.transform(
                                                    {
                                                      decode: ({
                                                        member: content,
                                                      }) => content,
                                                      encode: (content) => ({
                                                        member: content,
                                                      }),
                                                    },
                                                  ),
                                                ),
                                              ),
                                              Schema.Trim.check(
                                                Schema.isMaxLength(0),
                                              ).pipe(
                                                Schema.decodeTo(
                                                  Schema.Tuple([]),
                                                  Fx.SchemaTransformation.transform(
                                                    {
                                                      decode: () => [] as const,
                                                      encode: () => "",
                                                    },
                                                  ),
                                                ),
                                              ),
                                            ]),
                                          ),
                                      }),
                                    ),
                                  ),
                                }).pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: ({ member: content }) => content,
                                      encode: (content) => ({
                                        member: content,
                                      }),
                                    }),
                                  ),
                                ),
                                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                  Schema.decodeTo(
                                    Schema.Tuple([]),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => [] as const,
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                              ]),
                            ),
                          RolePolicyList: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  member: Schema.ArrayEnsure(
                                    Schema.Union([
                                      Schema.Literal("").pipe(
                                        Schema.decodeTo(
                                          Schema.toType(field.schema.value),
                                          Fx.SchemaTransformation.transform({
                                            decode: () => ({}),
                                            encode: () => "",
                                          }),
                                        ),
                                      ),
                                      field.schema.value,
                                    ]),
                                  ),
                                }).pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: ({ member: content }) => content,
                                      encode: (content) => ({
                                        member: content,
                                      }),
                                    }),
                                  ),
                                ),
                                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                  Schema.decodeTo(
                                    Schema.Tuple([]),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => [] as const,
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                              ]),
                            ),
                          AttachedManagedPolicies: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  member: Schema.ArrayEnsure(
                                    Schema.Union([
                                      Schema.Literal("").pipe(
                                        Schema.decodeTo(
                                          Schema.toType(field.schema.value),
                                          Fx.SchemaTransformation.transform({
                                            decode: () => ({}),
                                            encode: () => "",
                                          }),
                                        ),
                                      ),
                                      field.schema.value,
                                    ]),
                                  ),
                                }).pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: ({ member: content }) => content,
                                      encode: (content) => ({
                                        member: content,
                                      }),
                                    }),
                                  ),
                                ),
                                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                  Schema.decodeTo(
                                    Schema.Tuple([]),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => [] as const,
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                              ]),
                            ),
                          PermissionsBoundary: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Literal("").pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => ({}),
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                                field.schema,
                              ]),
                            ),
                          Tags: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  member: Schema.ArrayEnsure(
                                    field.schema.value,
                                  ),
                                }).pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: ({ member: content }) => content,
                                      encode: (content) => ({
                                        member: content,
                                      }),
                                    }),
                                  ),
                                ),
                                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                  Schema.decodeTo(
                                    Schema.Tuple([]),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => [] as const,
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                              ]),
                            ),
                          RoleLastUsed: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Literal("").pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => ({}),
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                                field.schema,
                              ]),
                            ),
                        }),
                      ),
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
          Policies: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value.mapFields(
                        Fx.Struct.evolve({
                          AttachmentCount: (field) =>
                            Schema.optionalKey(
                              Schema.toCodecStringTree(field.schema),
                            ),
                          PermissionsBoundaryUsageCount: (field) =>
                            Schema.optionalKey(
                              Schema.toCodecStringTree(field.schema),
                            ),
                          IsAttachable: (field) =>
                            Schema.optionalKey(
                              Schema.toCodecStringTree(field.schema),
                            ),
                          PolicyVersionList: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  member: Schema.ArrayEnsure(
                                    Schema.Union([
                                      Schema.Literal("").pipe(
                                        Schema.decodeTo(
                                          Schema.toType(field.schema.value),
                                          Fx.SchemaTransformation.transform({
                                            decode: () => ({}),
                                            encode: () => "",
                                          }),
                                        ),
                                      ),
                                      field.schema.value.mapFields(
                                        Fx.Struct.evolve({
                                          IsDefaultVersion: (field) =>
                                            Schema.optionalKey(
                                              Schema.toCodecStringTree(
                                                field.schema,
                                              ),
                                            ),
                                        }),
                                      ),
                                    ]),
                                  ),
                                }).pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: ({ member: content }) => content,
                                      encode: (content) => ({
                                        member: content,
                                      }),
                                    }),
                                  ),
                                ),
                                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                  Schema.decodeTo(
                                    Schema.Tuple([]),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => [] as const,
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                              ]),
                            ),
                        }),
                      ),
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
          IsTruncated: (field) =>
            Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
        }),
      ),
    ]),
  ),
  errors: [iamErrors.ServiceFailureException],
} as const;

const getAccountPasswordPolicyOperation = {
  name: "GetAccountPasswordPolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      Unit,
      "GetAccountPasswordPolicy",
      "2010-05-08",
      (_value) => Fx.Array.flatten([]),
    ),
  },
  input: Unit,
  output: awsQueryOutput(
    "GetAccountPasswordPolicy",
    GetAccountPasswordPolicyResponse.mapFields(
      Fx.Struct.evolve({
        PasswordPolicy: (field) =>
          Schema.Union([
            Schema.Literal("").pipe(
              Schema.decodeTo(
                Schema.toType(field),
                Fx.SchemaTransformation.transform({
                  decode: () => ({}),
                  encode: () => "",
                }),
              ),
            ),
            field.mapFields(
              Fx.Struct.evolve({
                MinimumPasswordLength: (field) =>
                  Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
                RequireSymbols: (field) =>
                  Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
                RequireNumbers: (field) =>
                  Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
                RequireUppercaseCharacters: (field) =>
                  Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
                RequireLowercaseCharacters: (field) =>
                  Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
                AllowUsersToChangePassword: (field) =>
                  Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
                ExpirePasswords: (field) =>
                  Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
                MaxPasswordAge: (field) =>
                  Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
                PasswordReusePrevention: (field) =>
                  Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
                HardExpiry: (field) =>
                  Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
              }),
            ),
          ]),
      }),
    ),
  ),
  errors: [iamErrors.NoSuchEntityException, iamErrors.ServiceFailureException],
} as const;

const getAccountPropertiesOperation = {
  name: "GetAccountProperties",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      GetAccountPropertiesRequest,
      "GetAccountProperties",
      "2010-05-08",
      (_value) => Fx.Array.flatten([]),
    ),
  },
  input: GetAccountPropertiesRequest,
  output: awsQueryOutput(
    "GetAccountProperties",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(GetAccountPropertiesResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      GetAccountPropertiesResponse.mapFields(
        Fx.Struct.evolve({
          Properties: (field) =>
            Schema.optionalKey(
              Schema.Struct({
                entry: Schema.ArrayEnsure(
                  Schema.Struct({
                    key: field.schema.key,
                    value: field.schema.value,
                  }),
                ).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: (rows) =>
                        Fx.Record.fromEntries(
                          Fx.Array.map(rows, (row) =>
                            Fx.Tuple.make(row.key, row.value),
                          ),
                        ),
                      encode: (value) =>
                        Fx.Array.map(Fx.Record.toEntries(value), (pair) => ({
                          key: pair[0],
                          value: pair[1],
                        })),
                    }),
                  ),
                ),
              }).pipe(
                Schema.decodeTo(
                  Schema.toType(field.schema),
                  Fx.SchemaTransformation.transform({
                    decode: ({ entry: content }) => content,
                    encode: (content) => ({
                      entry: content,
                    }),
                  }),
                ),
              ),
            ),
        }),
      ),
    ]),
  ),
  errors: [iamErrors.InvalidInputException, iamErrors.ServiceFailureException],
} as const;

const getAccountSummaryOperation = {
  name: "GetAccountSummary",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(Unit, "GetAccountSummary", "2010-05-08", (_value) =>
      Fx.Array.flatten([]),
    ),
  },
  input: Unit,
  output: awsQueryOutput(
    "GetAccountSummary",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(GetAccountSummaryResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      GetAccountSummaryResponse.mapFields(
        Fx.Struct.evolve({
          SummaryMap: (field) =>
            Schema.optionalKey(
              Schema.Struct({
                entry: Schema.ArrayEnsure(
                  Schema.Struct({
                    key: field.schema.key,
                    value: Schema.toCodecStringTree(field.schema.value),
                  }),
                ).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: (rows) =>
                        Fx.Record.fromEntries(
                          Fx.Array.map(rows, (row) =>
                            Fx.Tuple.make(row.key, row.value),
                          ),
                        ),
                      encode: (value) =>
                        Fx.Array.map(Fx.Record.toEntries(value), (pair) => ({
                          key: pair[0],
                          value: pair[1],
                        })),
                    }),
                  ),
                ),
              }).pipe(
                Schema.decodeTo(
                  Schema.toType(field.schema),
                  Fx.SchemaTransformation.transform({
                    decode: ({ entry: content }) => content,
                    encode: (content) => ({
                      entry: content,
                    }),
                  }),
                ),
              ),
            ),
        }),
      ),
    ]),
  ),
  errors: [iamErrors.ServiceFailureException],
} as const;

const getContextKeysForCustomPolicyOperation = {
  name: "GetContextKeysForCustomPolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      GetContextKeysForCustomPolicyRequest,
      "GetContextKeysForCustomPolicy",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          Fx.Array.match(_value.PolicyInputList, {
            onEmpty: () => [Fx.Tuple.make("PolicyInputList", "")],
            onNonEmpty: (items) =>
              Fx.Array.flatMap(items, (_item1, index1) => [
                Fx.Tuple.make(
                  "PolicyInputList" + "." + "member" + "." + (index1 + 1),
                  String(_item1),
                ),
              ]),
          }),
        ]),
    ),
  },
  input: GetContextKeysForCustomPolicyRequest,
  output: awsQueryOutput(
    "GetContextKeysForCustomPolicy",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(GetContextKeysForPolicyResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      GetContextKeysForPolicyResponse.mapFields(
        Fx.Struct.evolve({
          ContextKeyNames: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(field.schema.value),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [iamErrors.InvalidInputException],
} as const;

const getContextKeysForPrincipalPolicyOperation = {
  name: "GetContextKeysForPrincipalPolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      GetContextKeysForPrincipalPolicyRequest,
      "GetContextKeysForPrincipalPolicy",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("PolicySourceArn", String(_value.PolicySourceArn))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.PolicyInputList),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [Fx.Tuple.make("PolicyInputList", "")],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) => [
                      Fx.Tuple.make(
                        "PolicyInputList" + "." + "member" + "." + (index1 + 1),
                        String(_item1),
                      ),
                    ]),
                }),
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: GetContextKeysForPrincipalPolicyRequest,
  output: awsQueryOutput(
    "GetContextKeysForPrincipalPolicy",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(GetContextKeysForPolicyResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      GetContextKeysForPolicyResponse.mapFields(
        Fx.Struct.evolve({
          ContextKeyNames: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(field.schema.value),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [iamErrors.InvalidInputException, iamErrors.NoSuchEntityException],
} as const;

const getCredentialReportOperation = {
  name: "GetCredentialReport",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(Unit, "GetCredentialReport", "2010-05-08", (_value) =>
      Fx.Array.flatten([]),
    ),
  },
  input: Unit,
  output: awsQueryOutput(
    "GetCredentialReport",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(GetCredentialReportResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      GetCredentialReportResponse,
    ]),
  ),
  errors: [
    iamErrors.CredentialReportExpiredException,
    iamErrors.CredentialReportNotPresentException,
    iamErrors.CredentialReportNotReadyException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const getDelegationRequestOperation = {
  name: "GetDelegationRequest",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      GetDelegationRequestRequest,
      "GetDelegationRequest",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [
            Fx.Tuple.make(
              "DelegationRequestId",
              String(_value.DelegationRequestId),
            ),
          ],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.DelegationPermissionCheck),
              (_field) => [
                Fx.Tuple.make("DelegationPermissionCheck", String(_field)),
              ],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: GetDelegationRequestRequest,
  output: awsQueryOutput(
    "GetDelegationRequest",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(GetDelegationRequestResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      GetDelegationRequestResponse.mapFields(
        Fx.Struct.evolve({
          DelegationRequest: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Literal("").pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: () => ({}),
                      encode: () => "",
                    }),
                  ),
                ),
                field.schema.mapFields(
                  Fx.Struct.evolve({
                    Permissions: (field) =>
                      Schema.optionalKey(
                        Schema.Union([
                          Schema.Literal("").pipe(
                            Schema.decodeTo(
                              Schema.toType(field.schema),
                              Fx.SchemaTransformation.transform({
                                decode: () => ({}),
                                encode: () => "",
                              }),
                            ),
                          ),
                          field.schema.mapFields(
                            Fx.Struct.evolve({
                              Parameters: (field) =>
                                Schema.optionalKey(
                                  Schema.Union([
                                    Schema.Struct({
                                      member: Schema.ArrayEnsure(
                                        Schema.Union([
                                          Schema.Literal("").pipe(
                                            Schema.decodeTo(
                                              Schema.toType(field.schema.value),
                                              Fx.SchemaTransformation.transform(
                                                {
                                                  decode: () => ({}),
                                                  encode: () => "",
                                                },
                                              ),
                                            ),
                                          ),
                                          field.schema.value.mapFields(
                                            Fx.Struct.evolve({
                                              Values: (field) =>
                                                Schema.optionalKey(
                                                  Schema.Union([
                                                    Schema.Struct({
                                                      member:
                                                        Schema.ArrayEnsure(
                                                          field.schema.value,
                                                        ),
                                                    }).pipe(
                                                      Schema.decodeTo(
                                                        Schema.toType(
                                                          field.schema,
                                                        ),
                                                        Fx.SchemaTransformation.transform(
                                                          {
                                                            decode: ({
                                                              member: content,
                                                            }) => content,
                                                            encode: (
                                                              content,
                                                            ) => ({
                                                              member: content,
                                                            }),
                                                          },
                                                        ),
                                                      ),
                                                    ),
                                                    Schema.Trim.check(
                                                      Schema.isMaxLength(0),
                                                    ).pipe(
                                                      Schema.decodeTo(
                                                        Schema.Tuple([]),
                                                        Fx.SchemaTransformation.transform(
                                                          {
                                                            decode: () =>
                                                              [] as const,
                                                            encode: () => "",
                                                          },
                                                        ),
                                                      ),
                                                    ),
                                                  ]),
                                                ),
                                            }),
                                          ),
                                        ]),
                                      ),
                                    }).pipe(
                                      Schema.decodeTo(
                                        Schema.toType(field.schema),
                                        Fx.SchemaTransformation.transform({
                                          decode: ({ member: content }) =>
                                            content,
                                          encode: (content) => ({
                                            member: content,
                                          }),
                                        }),
                                      ),
                                    ),
                                    Schema.Trim.check(
                                      Schema.isMaxLength(0),
                                    ).pipe(
                                      Schema.decodeTo(
                                        Schema.Tuple([]),
                                        Fx.SchemaTransformation.transform({
                                          decode: () => [] as const,
                                          encode: () => "",
                                        }),
                                      ),
                                    ),
                                  ]),
                                ),
                            }),
                          ),
                        ]),
                      ),
                    RolePermissionRestrictionArns: (field) =>
                      Schema.optionalKey(
                        Schema.Union([
                          Schema.Struct({
                            member: Schema.ArrayEnsure(field.schema.value),
                          }).pipe(
                            Schema.decodeTo(
                              Schema.toType(field.schema),
                              Fx.SchemaTransformation.transform({
                                decode: ({ member: content }) => content,
                                encode: (content) => ({
                                  member: content,
                                }),
                              }),
                            ),
                          ),
                          Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                            Schema.decodeTo(
                              Schema.Tuple([]),
                              Fx.SchemaTransformation.transform({
                                decode: () => [] as const,
                                encode: () => "",
                              }),
                            ),
                          ),
                        ]),
                      ),
                    SessionDuration: (field) =>
                      Schema.optionalKey(
                        Schema.toCodecStringTree(field.schema),
                      ),
                    OnlySendByOwner: (field) =>
                      Schema.optionalKey(
                        Schema.toCodecStringTree(field.schema),
                      ),
                  }),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [iamErrors.NoSuchEntityException, iamErrors.ServiceFailureException],
} as const;

const getGroupOperation = {
  name: "GetGroup",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "Users",
    pageSize: "MaxItems",
  },
  requestFields: {
    payload: awsQueryForm(GetGroupRequest, "GetGroup", "2010-05-08", (_value) =>
      Fx.Array.flatten([
        [Fx.Tuple.make("GroupName", String(_value.GroupName))],
        Fx.Option.getOrElse(
          Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Marker), (_field) => [
            Fx.Tuple.make("Marker", String(_field)),
          ]),
          Fx.Array.empty,
        ),
        Fx.Option.getOrElse(
          Fx.Option.map(
            Fx.Option.fromUndefinedOr(_value.MaxItems),
            (_field) => [Fx.Tuple.make("MaxItems", String(_field))],
          ),
          Fx.Array.empty,
        ),
      ]),
    ),
  },
  input: GetGroupRequest,
  output: awsQueryOutput(
    "GetGroup",
    GetGroupResponse.mapFields(
      Fx.Struct.evolve({
        Users: (field) =>
          Schema.Union([
            Schema.Struct({
              member: Schema.ArrayEnsure(
                field.value.mapFields(
                  Fx.Struct.evolve({
                    PermissionsBoundary: (field) =>
                      Schema.optionalKey(
                        Schema.Union([
                          Schema.Literal("").pipe(
                            Schema.decodeTo(
                              Schema.toType(field.schema),
                              Fx.SchemaTransformation.transform({
                                decode: () => ({}),
                                encode: () => "",
                              }),
                            ),
                          ),
                          field.schema,
                        ]),
                      ),
                    Tags: (field) =>
                      Schema.optionalKey(
                        Schema.Union([
                          Schema.Struct({
                            member: Schema.ArrayEnsure(field.schema.value),
                          }).pipe(
                            Schema.decodeTo(
                              Schema.toType(field.schema),
                              Fx.SchemaTransformation.transform({
                                decode: ({ member: content }) => content,
                                encode: (content) => ({
                                  member: content,
                                }),
                              }),
                            ),
                          ),
                          Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                            Schema.decodeTo(
                              Schema.Tuple([]),
                              Fx.SchemaTransformation.transform({
                                decode: () => [] as const,
                                encode: () => "",
                              }),
                            ),
                          ),
                        ]),
                      ),
                  }),
                ),
              ),
            }).pipe(
              Schema.decodeTo(
                Schema.toType(field),
                Fx.SchemaTransformation.transform({
                  decode: ({ member: content }) => content,
                  encode: (content) => ({
                    member: content,
                  }),
                }),
              ),
            ),
            Schema.Trim.check(Schema.isMaxLength(0)).pipe(
              Schema.decodeTo(
                Schema.Tuple([]),
                Fx.SchemaTransformation.transform({
                  decode: () => [] as const,
                  encode: () => "",
                }),
              ),
            ),
          ]),
        IsTruncated: (field) =>
          Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
      }),
    ),
  ),
  errors: [iamErrors.NoSuchEntityException, iamErrors.ServiceFailureException],
} as const;

const getGroupPolicyOperation = {
  name: "GetGroupPolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      GetGroupPolicyRequest,
      "GetGroupPolicy",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("GroupName", String(_value.GroupName))],
          [Fx.Tuple.make("PolicyName", String(_value.PolicyName))],
        ]),
    ),
  },
  input: GetGroupPolicyRequest,
  output: awsQueryOutput("GetGroupPolicy", GetGroupPolicyResponse),
  errors: [iamErrors.NoSuchEntityException, iamErrors.ServiceFailureException],
} as const;

const getHumanReadableSummaryOperation = {
  name: "GetHumanReadableSummary",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      GetHumanReadableSummaryRequest,
      "GetHumanReadableSummary",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("EntityArn", String(_value.EntityArn))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Locale),
              (_field) => [Fx.Tuple.make("Locale", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: GetHumanReadableSummaryRequest,
  output: awsQueryOutput(
    "GetHumanReadableSummary",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(GetHumanReadableSummaryResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      GetHumanReadableSummaryResponse,
    ]),
  ),
  errors: [
    iamErrors.InvalidInputException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const getInstanceProfileOperation = {
  name: "GetInstanceProfile",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      GetInstanceProfileRequest,
      "GetInstanceProfile",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [
            Fx.Tuple.make(
              "InstanceProfileName",
              String(_value.InstanceProfileName),
            ),
          ],
        ]),
    ),
  },
  input: GetInstanceProfileRequest,
  output: awsQueryOutput(
    "GetInstanceProfile",
    GetInstanceProfileResponse.mapFields(
      Fx.Struct.evolve({
        InstanceProfile: (field) =>
          field.mapFields(
            Fx.Struct.evolve({
              Roles: (field) =>
                Schema.Union([
                  Schema.Struct({
                    member: Schema.ArrayEnsure(
                      field.value.mapFields(
                        Fx.Struct.evolve({
                          MaxSessionDuration: (field) =>
                            Schema.optionalKey(
                              Schema.toCodecStringTree(field.schema),
                            ),
                          PermissionsBoundary: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Literal("").pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => ({}),
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                                field.schema,
                              ]),
                            ),
                          Tags: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  member: Schema.ArrayEnsure(
                                    field.schema.value,
                                  ),
                                }).pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: ({ member: content }) => content,
                                      encode: (content) => ({
                                        member: content,
                                      }),
                                    }),
                                  ),
                                ),
                                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                  Schema.decodeTo(
                                    Schema.Tuple([]),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => [] as const,
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                              ]),
                            ),
                          RoleLastUsed: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Literal("").pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => ({}),
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                                field.schema,
                              ]),
                            ),
                          SourceRoleTemplate: (field) =>
                            Schema.optionalKey(
                              field.schema.mapFields(
                                Fx.Struct.evolve({
                                  TemplateMinorVersion: (field) =>
                                    Schema.toCodecStringTree(field),
                                }),
                              ),
                            ),
                        }),
                      ),
                    ),
                  }).pipe(
                    Schema.decodeTo(
                      Schema.toType(field),
                      Fx.SchemaTransformation.transform({
                        decode: ({ member: content }) => content,
                        encode: (content) => ({
                          member: content,
                        }),
                      }),
                    ),
                  ),
                  Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                    Schema.decodeTo(
                      Schema.Tuple([]),
                      Fx.SchemaTransformation.transform({
                        decode: () => [] as const,
                        encode: () => "",
                      }),
                    ),
                  ),
                ]),
              Tags: (field) =>
                Schema.optionalKey(
                  Schema.Union([
                    Schema.Struct({
                      member: Schema.ArrayEnsure(field.schema.value),
                    }).pipe(
                      Schema.decodeTo(
                        Schema.toType(field.schema),
                        Fx.SchemaTransformation.transform({
                          decode: ({ member: content }) => content,
                          encode: (content) => ({
                            member: content,
                          }),
                        }),
                      ),
                    ),
                    Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                      Schema.decodeTo(
                        Schema.Tuple([]),
                        Fx.SchemaTransformation.transform({
                          decode: () => [] as const,
                          encode: () => "",
                        }),
                      ),
                    ),
                  ]),
                ),
            }),
          ),
      }),
    ),
  ),
  errors: [iamErrors.NoSuchEntityException, iamErrors.ServiceFailureException],
} as const;

const getLoginProfileOperation = {
  name: "GetLoginProfile",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      GetLoginProfileRequest,
      "GetLoginProfile",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.UserName),
              (_field) => [Fx.Tuple.make("UserName", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: GetLoginProfileRequest,
  output: awsQueryOutput(
    "GetLoginProfile",
    GetLoginProfileResponse.mapFields(
      Fx.Struct.evolve({
        LoginProfile: (field) =>
          field.mapFields(
            Fx.Struct.evolve({
              PasswordResetRequired: (field) =>
                Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
            }),
          ),
      }),
    ),
  ),
  errors: [iamErrors.NoSuchEntityException, iamErrors.ServiceFailureException],
} as const;

const getMFADeviceOperation = {
  name: "GetMFADevice",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      GetMFADeviceRequest,
      "GetMFADevice",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("SerialNumber", String(_value.SerialNumber))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.UserName),
              (_field) => [Fx.Tuple.make("UserName", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: GetMFADeviceRequest,
  output: awsQueryOutput(
    "GetMFADevice",
    GetMFADeviceResponse.mapFields(
      Fx.Struct.evolve({
        Certifications: (field) =>
          Schema.optionalKey(
            Schema.Struct({
              entry: Schema.ArrayEnsure(
                Schema.Struct({
                  key: field.schema.key,
                  value: field.schema.value,
                }),
              ).pipe(
                Schema.decodeTo(
                  Schema.toType(field.schema),
                  Fx.SchemaTransformation.transform({
                    decode: (rows) =>
                      Fx.Record.fromEntries(
                        Fx.Array.map(rows, (row) =>
                          Fx.Tuple.make(row.key, row.value),
                        ),
                      ),
                    encode: (value) =>
                      Fx.Array.map(Fx.Record.toEntries(value), (pair) => ({
                        key: pair[0],
                        value: pair[1],
                      })),
                  }),
                ),
              ),
            }).pipe(
              Schema.decodeTo(
                Schema.toType(field.schema),
                Fx.SchemaTransformation.transform({
                  decode: ({ entry: content }) => content,
                  encode: (content) => ({
                    entry: content,
                  }),
                }),
              ),
            ),
          ),
      }),
    ),
  ),
  errors: [iamErrors.NoSuchEntityException, iamErrors.ServiceFailureException],
} as const;

const getOpenIDConnectProviderOperation = {
  name: "GetOpenIDConnectProvider",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      GetOpenIDConnectProviderRequest,
      "GetOpenIDConnectProvider",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [
            Fx.Tuple.make(
              "OpenIDConnectProviderArn",
              String(_value.OpenIDConnectProviderArn),
            ),
          ],
        ]),
    ),
  },
  input: GetOpenIDConnectProviderRequest,
  output: awsQueryOutput(
    "GetOpenIDConnectProvider",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(GetOpenIDConnectProviderResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      GetOpenIDConnectProviderResponse.mapFields(
        Fx.Struct.evolve({
          ClientIDList: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(field.schema.value),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
          ThumbprintList: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(field.schema.value),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
          Tags: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(field.schema.value),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [
    iamErrors.InvalidInputException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const getOrganizationsAccessReportOperation = {
  name: "GetOrganizationsAccessReport",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      GetOrganizationsAccessReportRequest,
      "GetOrganizationsAccessReport",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("JobId", String(_value.JobId))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxItems),
              (_field) => [Fx.Tuple.make("MaxItems", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.SortKey),
              (_field) => [Fx.Tuple.make("SortKey", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: GetOrganizationsAccessReportRequest,
  output: awsQueryOutput(
    "GetOrganizationsAccessReport",
    GetOrganizationsAccessReportResponse.mapFields(
      Fx.Struct.evolve({
        NumberOfServicesAccessible: (field) =>
          Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
        NumberOfServicesNotAccessed: (field) =>
          Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
        AccessDetails: (field) =>
          Schema.optionalKey(
            Schema.Union([
              Schema.Struct({
                member: Schema.ArrayEnsure(
                  field.schema.value.mapFields(
                    Fx.Struct.evolve({
                      TotalAuthenticatedEntities: (field) =>
                        Schema.optionalKey(
                          Schema.toCodecStringTree(field.schema),
                        ),
                    }),
                  ),
                ),
              }).pipe(
                Schema.decodeTo(
                  Schema.toType(field.schema),
                  Fx.SchemaTransformation.transform({
                    decode: ({ member: content }) => content,
                    encode: (content) => ({
                      member: content,
                    }),
                  }),
                ),
              ),
              Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                Schema.decodeTo(
                  Schema.Tuple([]),
                  Fx.SchemaTransformation.transform({
                    decode: () => [] as const,
                    encode: () => "",
                  }),
                ),
              ),
            ]),
          ),
        IsTruncated: (field) =>
          Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
      }),
    ),
  ),
  errors: [iamErrors.NoSuchEntityException],
} as const;

const getOutboundWebIdentityFederationInfoOperation = {
  name: "GetOutboundWebIdentityFederationInfo",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      Unit,
      "GetOutboundWebIdentityFederationInfo",
      "2010-05-08",
      (_value) => Fx.Array.flatten([]),
    ),
  },
  input: Unit,
  output: awsQueryOutput(
    "GetOutboundWebIdentityFederationInfo",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(GetOutboundWebIdentityFederationInfoResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      GetOutboundWebIdentityFederationInfoResponse.mapFields(
        Fx.Struct.evolve({
          JwtVendingEnabled: (field) =>
            Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
        }),
      ),
    ]),
  ),
  errors: [iamErrors.FeatureDisabledException],
} as const;

const getPolicyOperation = {
  name: "GetPolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      GetPolicyRequest,
      "GetPolicy",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("PolicyArn", String(_value.PolicyArn))],
        ]),
    ),
  },
  input: GetPolicyRequest,
  output: awsQueryOutput(
    "GetPolicy",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(GetPolicyResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      GetPolicyResponse.mapFields(
        Fx.Struct.evolve({
          Policy: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Literal("").pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: () => ({}),
                      encode: () => "",
                    }),
                  ),
                ),
                field.schema.mapFields(
                  Fx.Struct.evolve({
                    AttachmentCount: (field) =>
                      Schema.optionalKey(
                        Schema.toCodecStringTree(field.schema),
                      ),
                    PermissionsBoundaryUsageCount: (field) =>
                      Schema.optionalKey(
                        Schema.toCodecStringTree(field.schema),
                      ),
                    IsAttachable: (field) =>
                      Schema.optionalKey(
                        Schema.toCodecStringTree(field.schema),
                      ),
                    Tags: (field) =>
                      Schema.optionalKey(
                        Schema.Union([
                          Schema.Struct({
                            member: Schema.ArrayEnsure(field.schema.value),
                          }).pipe(
                            Schema.decodeTo(
                              Schema.toType(field.schema),
                              Fx.SchemaTransformation.transform({
                                decode: ({ member: content }) => content,
                                encode: (content) => ({
                                  member: content,
                                }),
                              }),
                            ),
                          ),
                          Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                            Schema.decodeTo(
                              Schema.Tuple([]),
                              Fx.SchemaTransformation.transform({
                                decode: () => [] as const,
                                encode: () => "",
                              }),
                            ),
                          ),
                        ]),
                      ),
                  }),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [
    iamErrors.InvalidInputException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const getPolicyVersionOperation = {
  name: "GetPolicyVersion",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      GetPolicyVersionRequest,
      "GetPolicyVersion",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("PolicyArn", String(_value.PolicyArn))],
          [Fx.Tuple.make("VersionId", String(_value.VersionId))],
        ]),
    ),
  },
  input: GetPolicyVersionRequest,
  output: awsQueryOutput(
    "GetPolicyVersion",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(GetPolicyVersionResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      GetPolicyVersionResponse.mapFields(
        Fx.Struct.evolve({
          PolicyVersion: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Literal("").pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: () => ({}),
                      encode: () => "",
                    }),
                  ),
                ),
                field.schema.mapFields(
                  Fx.Struct.evolve({
                    IsDefaultVersion: (field) =>
                      Schema.optionalKey(
                        Schema.toCodecStringTree(field.schema),
                      ),
                  }),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [
    iamErrors.InvalidInputException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const getRoleOperation = {
  name: "GetRole",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(GetRoleRequest, "GetRole", "2010-05-08", (_value) =>
      Fx.Array.flatten([[Fx.Tuple.make("RoleName", String(_value.RoleName))]]),
    ),
  },
  input: GetRoleRequest,
  output: awsQueryOutput(
    "GetRole",
    GetRoleResponse.mapFields(
      Fx.Struct.evolve({
        Role: (field) =>
          field.mapFields(
            Fx.Struct.evolve({
              MaxSessionDuration: (field) =>
                Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
              PermissionsBoundary: (field) =>
                Schema.optionalKey(
                  Schema.Union([
                    Schema.Literal("").pipe(
                      Schema.decodeTo(
                        Schema.toType(field.schema),
                        Fx.SchemaTransformation.transform({
                          decode: () => ({}),
                          encode: () => "",
                        }),
                      ),
                    ),
                    field.schema,
                  ]),
                ),
              Tags: (field) =>
                Schema.optionalKey(
                  Schema.Union([
                    Schema.Struct({
                      member: Schema.ArrayEnsure(field.schema.value),
                    }).pipe(
                      Schema.decodeTo(
                        Schema.toType(field.schema),
                        Fx.SchemaTransformation.transform({
                          decode: ({ member: content }) => content,
                          encode: (content) => ({
                            member: content,
                          }),
                        }),
                      ),
                    ),
                    Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                      Schema.decodeTo(
                        Schema.Tuple([]),
                        Fx.SchemaTransformation.transform({
                          decode: () => [] as const,
                          encode: () => "",
                        }),
                      ),
                    ),
                  ]),
                ),
              RoleLastUsed: (field) =>
                Schema.optionalKey(
                  Schema.Union([
                    Schema.Literal("").pipe(
                      Schema.decodeTo(
                        Schema.toType(field.schema),
                        Fx.SchemaTransformation.transform({
                          decode: () => ({}),
                          encode: () => "",
                        }),
                      ),
                    ),
                    field.schema,
                  ]),
                ),
              SourceRoleTemplate: (field) =>
                Schema.optionalKey(
                  field.schema.mapFields(
                    Fx.Struct.evolve({
                      TemplateMinorVersion: (field) =>
                        Schema.toCodecStringTree(field),
                    }),
                  ),
                ),
            }),
          ),
      }),
    ),
  ),
  errors: [iamErrors.NoSuchEntityException, iamErrors.ServiceFailureException],
} as const;

const getRolePolicyOperation = {
  name: "GetRolePolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      GetRolePolicyRequest,
      "GetRolePolicy",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("RoleName", String(_value.RoleName))],
          [Fx.Tuple.make("PolicyName", String(_value.PolicyName))],
        ]),
    ),
  },
  input: GetRolePolicyRequest,
  output: awsQueryOutput("GetRolePolicy", GetRolePolicyResponse),
  errors: [iamErrors.NoSuchEntityException, iamErrors.ServiceFailureException],
} as const;

const getRoleTemplateVersionOperation = {
  name: "GetRoleTemplateVersion",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      GetRoleTemplateVersionRequest,
      "GetRoleTemplateVersion",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("TemplateArn", String(_value.TemplateArn))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MinorVersion),
              (_field) => [Fx.Tuple.make("MinorVersion", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: GetRoleTemplateVersionRequest,
  output: awsQueryOutput(
    "GetRoleTemplateVersion",
    GetRoleTemplateVersionResponse.mapFields(
      Fx.Struct.evolve({
        RoleTemplateVersion: (field) =>
          Schema.Union([
            Schema.Literal("").pipe(
              Schema.decodeTo(
                Schema.toType(field),
                Fx.SchemaTransformation.transform({
                  decode: () => ({}),
                  encode: () => "",
                }),
              ),
            ),
            field.mapFields(
              Fx.Struct.evolve({
                MajorVersion: (field) =>
                  Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
                DefaultMinorVersion: (field) =>
                  Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
                Enabled: (field) =>
                  Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
                MinorVersion: (field) =>
                  Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
                InlinePolicyTemplates: (field) =>
                  Schema.optionalKey(
                    Schema.Union([
                      Schema.Struct({
                        member: Schema.ArrayEnsure(field.schema.value),
                      }).pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema),
                          Fx.SchemaTransformation.transform({
                            decode: ({ member: content }) => content,
                            encode: (content) => ({
                              member: content,
                            }),
                          }),
                        ),
                      ),
                      Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                        Schema.decodeTo(
                          Schema.Tuple([]),
                          Fx.SchemaTransformation.transform({
                            decode: () => [] as const,
                            encode: () => "",
                          }),
                        ),
                      ),
                    ]),
                  ),
                ManagedPolicyArns: (field) =>
                  Schema.optionalKey(
                    Schema.Union([
                      Schema.Struct({
                        member: Schema.ArrayEnsure(field.schema.value),
                      }).pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema),
                          Fx.SchemaTransformation.transform({
                            decode: ({ member: content }) => content,
                            encode: (content) => ({
                              member: content,
                            }),
                          }),
                        ),
                      ),
                      Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                        Schema.decodeTo(
                          Schema.Tuple([]),
                          Fx.SchemaTransformation.transform({
                            decode: () => [] as const,
                            encode: () => "",
                          }),
                        ),
                      ),
                    ]),
                  ),
                ParametersDefinition: (field) =>
                  Schema.optionalKey(
                    Schema.Union([
                      Schema.Struct({
                        member: Schema.ArrayEnsure(
                          field.schema.value.mapFields(
                            Fx.Struct.evolve({
                              IsRequired: (field) =>
                                Schema.optionalKey(
                                  Schema.toCodecStringTree(field.schema),
                                ),
                              Immutable: (field) =>
                                Schema.optionalKey(
                                  Schema.toCodecStringTree(field.schema),
                                ),
                            }),
                          ),
                        ),
                      }).pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema),
                          Fx.SchemaTransformation.transform({
                            decode: ({ member: content }) => content,
                            encode: (content) => ({
                              member: content,
                            }),
                          }),
                        ),
                      ),
                      Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                        Schema.decodeTo(
                          Schema.Tuple([]),
                          Fx.SchemaTransformation.transform({
                            decode: () => [] as const,
                            encode: () => "",
                          }),
                        ),
                      ),
                    ]),
                  ),
                RoleTagsTemplate: (field) =>
                  Schema.optionalKey(
                    Schema.Union([
                      Schema.Struct({
                        member: Schema.ArrayEnsure(field.schema.value),
                      }).pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema),
                          Fx.SchemaTransformation.transform({
                            decode: ({ member: content }) => content,
                            encode: (content) => ({
                              member: content,
                            }),
                          }),
                        ),
                      ),
                      Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                        Schema.decodeTo(
                          Schema.Tuple([]),
                          Fx.SchemaTransformation.transform({
                            decode: () => [] as const,
                            encode: () => "",
                          }),
                        ),
                      ),
                    ]),
                  ),
                MaxSessionDuration: (field) =>
                  Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
                VersionEnabled: (field) =>
                  Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
              }),
            ),
          ]),
      }),
    ),
  ),
  errors: [
    iamErrors.InvalidInputException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const getSAMLProviderOperation = {
  name: "GetSAMLProvider",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      GetSAMLProviderRequest,
      "GetSAMLProvider",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("SAMLProviderArn", String(_value.SAMLProviderArn))],
        ]),
    ),
  },
  input: GetSAMLProviderRequest,
  output: awsQueryOutput(
    "GetSAMLProvider",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(GetSAMLProviderResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      GetSAMLProviderResponse.mapFields(
        Fx.Struct.evolve({
          Tags: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(field.schema.value),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
          PrivateKeyList: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value,
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [
    iamErrors.InvalidInputException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const getSSHPublicKeyOperation = {
  name: "GetSSHPublicKey",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      GetSSHPublicKeyRequest,
      "GetSSHPublicKey",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("UserName", String(_value.UserName))],
          [Fx.Tuple.make("SSHPublicKeyId", String(_value.SSHPublicKeyId))],
          [Fx.Tuple.make("Encoding", String(_value.Encoding))],
        ]),
    ),
  },
  input: GetSSHPublicKeyRequest,
  output: awsQueryOutput(
    "GetSSHPublicKey",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(GetSSHPublicKeyResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      GetSSHPublicKeyResponse,
    ]),
  ),
  errors: [
    iamErrors.NoSuchEntityException,
    iamErrors.UnrecognizedPublicKeyEncodingException,
  ],
} as const;

const getServerCertificateOperation = {
  name: "GetServerCertificate",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      GetServerCertificateRequest,
      "GetServerCertificate",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [
            Fx.Tuple.make(
              "ServerCertificateName",
              String(_value.ServerCertificateName),
            ),
          ],
        ]),
    ),
  },
  input: GetServerCertificateRequest,
  output: awsQueryOutput(
    "GetServerCertificate",
    GetServerCertificateResponse.mapFields(
      Fx.Struct.evolve({
        ServerCertificate: (field) =>
          field.mapFields(
            Fx.Struct.evolve({
              Tags: (field) =>
                Schema.optionalKey(
                  Schema.Union([
                    Schema.Struct({
                      member: Schema.ArrayEnsure(field.schema.value),
                    }).pipe(
                      Schema.decodeTo(
                        Schema.toType(field.schema),
                        Fx.SchemaTransformation.transform({
                          decode: ({ member: content }) => content,
                          encode: (content) => ({
                            member: content,
                          }),
                        }),
                      ),
                    ),
                    Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                      Schema.decodeTo(
                        Schema.Tuple([]),
                        Fx.SchemaTransformation.transform({
                          decode: () => [] as const,
                          encode: () => "",
                        }),
                      ),
                    ),
                  ]),
                ),
            }),
          ),
      }),
    ),
  ),
  errors: [iamErrors.NoSuchEntityException, iamErrors.ServiceFailureException],
} as const;

const getServiceLastAccessedDetailsOperation = {
  name: "GetServiceLastAccessedDetails",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      GetServiceLastAccessedDetailsRequest,
      "GetServiceLastAccessedDetails",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("JobId", String(_value.JobId))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxItems),
              (_field) => [Fx.Tuple.make("MaxItems", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: GetServiceLastAccessedDetailsRequest,
  output: awsQueryOutput(
    "GetServiceLastAccessedDetails",
    GetServiceLastAccessedDetailsResponse.mapFields(
      Fx.Struct.evolve({
        ServicesLastAccessed: (field) =>
          Schema.Union([
            Schema.Struct({
              member: Schema.ArrayEnsure(
                field.value.mapFields(
                  Fx.Struct.evolve({
                    TotalAuthenticatedEntities: (field) =>
                      Schema.optionalKey(
                        Schema.toCodecStringTree(field.schema),
                      ),
                    TrackedActionsLastAccessed: (field) =>
                      Schema.optionalKey(
                        Schema.Union([
                          Schema.Struct({
                            member: Schema.ArrayEnsure(
                              Schema.Union([
                                Schema.Literal("").pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema.value),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => ({}),
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                                field.schema.value,
                              ]),
                            ),
                          }).pipe(
                            Schema.decodeTo(
                              Schema.toType(field.schema),
                              Fx.SchemaTransformation.transform({
                                decode: ({ member: content }) => content,
                                encode: (content) => ({
                                  member: content,
                                }),
                              }),
                            ),
                          ),
                          Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                            Schema.decodeTo(
                              Schema.Tuple([]),
                              Fx.SchemaTransformation.transform({
                                decode: () => [] as const,
                                encode: () => "",
                              }),
                            ),
                          ),
                        ]),
                      ),
                  }),
                ),
              ),
            }).pipe(
              Schema.decodeTo(
                Schema.toType(field),
                Fx.SchemaTransformation.transform({
                  decode: ({ member: content }) => content,
                  encode: (content) => ({
                    member: content,
                  }),
                }),
              ),
            ),
            Schema.Trim.check(Schema.isMaxLength(0)).pipe(
              Schema.decodeTo(
                Schema.Tuple([]),
                Fx.SchemaTransformation.transform({
                  decode: () => [] as const,
                  encode: () => "",
                }),
              ),
            ),
          ]),
        IsTruncated: (field) =>
          Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
      }),
    ),
  ),
  errors: [iamErrors.InvalidInputException, iamErrors.NoSuchEntityException],
} as const;

const getServiceLastAccessedDetailsWithEntitiesOperation = {
  name: "GetServiceLastAccessedDetailsWithEntities",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      GetServiceLastAccessedDetailsWithEntitiesRequest,
      "GetServiceLastAccessedDetailsWithEntities",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("JobId", String(_value.JobId))],
          [Fx.Tuple.make("ServiceNamespace", String(_value.ServiceNamespace))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxItems),
              (_field) => [Fx.Tuple.make("MaxItems", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: GetServiceLastAccessedDetailsWithEntitiesRequest,
  output: awsQueryOutput(
    "GetServiceLastAccessedDetailsWithEntities",
    GetServiceLastAccessedDetailsWithEntitiesResponse.mapFields(
      Fx.Struct.evolve({
        EntityDetailsList: (field) =>
          Schema.Union([
            Schema.Struct({
              member: Schema.ArrayEnsure(field.value),
            }).pipe(
              Schema.decodeTo(
                Schema.toType(field),
                Fx.SchemaTransformation.transform({
                  decode: ({ member: content }) => content,
                  encode: (content) => ({
                    member: content,
                  }),
                }),
              ),
            ),
            Schema.Trim.check(Schema.isMaxLength(0)).pipe(
              Schema.decodeTo(
                Schema.Tuple([]),
                Fx.SchemaTransformation.transform({
                  decode: () => [] as const,
                  encode: () => "",
                }),
              ),
            ),
          ]),
        IsTruncated: (field) =>
          Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
      }),
    ),
  ),
  errors: [iamErrors.InvalidInputException, iamErrors.NoSuchEntityException],
} as const;

const getServiceLinkedRoleDeletionStatusOperation = {
  name: "GetServiceLinkedRoleDeletionStatus",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      GetServiceLinkedRoleDeletionStatusRequest,
      "GetServiceLinkedRoleDeletionStatus",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("DeletionTaskId", String(_value.DeletionTaskId))],
        ]),
    ),
  },
  input: GetServiceLinkedRoleDeletionStatusRequest,
  output: awsQueryOutput(
    "GetServiceLinkedRoleDeletionStatus",
    GetServiceLinkedRoleDeletionStatusResponse.mapFields(
      Fx.Struct.evolve({
        Reason: (field) =>
          Schema.optionalKey(
            Schema.Union([
              Schema.Literal("").pipe(
                Schema.decodeTo(
                  Schema.toType(field.schema),
                  Fx.SchemaTransformation.transform({
                    decode: () => ({}),
                    encode: () => "",
                  }),
                ),
              ),
              field.schema.mapFields(
                Fx.Struct.evolve({
                  RoleUsageList: (field) =>
                    Schema.optionalKey(
                      Schema.Union([
                        Schema.Struct({
                          member: Schema.ArrayEnsure(
                            Schema.Union([
                              Schema.Literal("").pipe(
                                Schema.decodeTo(
                                  Schema.toType(field.schema.value),
                                  Fx.SchemaTransformation.transform({
                                    decode: () => ({}),
                                    encode: () => "",
                                  }),
                                ),
                              ),
                              field.schema.value.mapFields(
                                Fx.Struct.evolve({
                                  Resources: (field) =>
                                    Schema.optionalKey(
                                      Schema.Union([
                                        Schema.Struct({
                                          member: Schema.ArrayEnsure(
                                            field.schema.value,
                                          ),
                                        }).pipe(
                                          Schema.decodeTo(
                                            Schema.toType(field.schema),
                                            Fx.SchemaTransformation.transform({
                                              decode: ({ member: content }) =>
                                                content,
                                              encode: (content) => ({
                                                member: content,
                                              }),
                                            }),
                                          ),
                                        ),
                                        Schema.Trim.check(
                                          Schema.isMaxLength(0),
                                        ).pipe(
                                          Schema.decodeTo(
                                            Schema.Tuple([]),
                                            Fx.SchemaTransformation.transform({
                                              decode: () => [] as const,
                                              encode: () => "",
                                            }),
                                          ),
                                        ),
                                      ]),
                                    ),
                                }),
                              ),
                            ]),
                          ),
                        }).pipe(
                          Schema.decodeTo(
                            Schema.toType(field.schema),
                            Fx.SchemaTransformation.transform({
                              decode: ({ member: content }) => content,
                              encode: (content) => ({
                                member: content,
                              }),
                            }),
                          ),
                        ),
                        Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                          Schema.decodeTo(
                            Schema.Tuple([]),
                            Fx.SchemaTransformation.transform({
                              decode: () => [] as const,
                              encode: () => "",
                            }),
                          ),
                        ),
                      ]),
                    ),
                }),
              ),
            ]),
          ),
      }),
    ),
  ),
  errors: [
    iamErrors.InvalidInputException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const getUserOperation = {
  name: "GetUser",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(GetUserRequest, "GetUser", "2010-05-08", (_value) =>
      Fx.Array.flatten([
        Fx.Option.getOrElse(
          Fx.Option.map(
            Fx.Option.fromUndefinedOr(_value.UserName),
            (_field) => [Fx.Tuple.make("UserName", String(_field))],
          ),
          Fx.Array.empty,
        ),
      ]),
    ),
  },
  input: GetUserRequest,
  output: awsQueryOutput(
    "GetUser",
    GetUserResponse.mapFields(
      Fx.Struct.evolve({
        User: (field) =>
          field.mapFields(
            Fx.Struct.evolve({
              PermissionsBoundary: (field) =>
                Schema.optionalKey(
                  Schema.Union([
                    Schema.Literal("").pipe(
                      Schema.decodeTo(
                        Schema.toType(field.schema),
                        Fx.SchemaTransformation.transform({
                          decode: () => ({}),
                          encode: () => "",
                        }),
                      ),
                    ),
                    field.schema,
                  ]),
                ),
              Tags: (field) =>
                Schema.optionalKey(
                  Schema.Union([
                    Schema.Struct({
                      member: Schema.ArrayEnsure(field.schema.value),
                    }).pipe(
                      Schema.decodeTo(
                        Schema.toType(field.schema),
                        Fx.SchemaTransformation.transform({
                          decode: ({ member: content }) => content,
                          encode: (content) => ({
                            member: content,
                          }),
                        }),
                      ),
                    ),
                    Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                      Schema.decodeTo(
                        Schema.Tuple([]),
                        Fx.SchemaTransformation.transform({
                          decode: () => [] as const,
                          encode: () => "",
                        }),
                      ),
                    ),
                  ]),
                ),
            }),
          ),
      }),
    ),
  ),
  errors: [iamErrors.NoSuchEntityException, iamErrors.ServiceFailureException],
} as const;

const getUserPolicyOperation = {
  name: "GetUserPolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      GetUserPolicyRequest,
      "GetUserPolicy",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("UserName", String(_value.UserName))],
          [Fx.Tuple.make("PolicyName", String(_value.PolicyName))],
        ]),
    ),
  },
  input: GetUserPolicyRequest,
  output: awsQueryOutput("GetUserPolicy", GetUserPolicyResponse),
  errors: [iamErrors.NoSuchEntityException, iamErrors.ServiceFailureException],
} as const;

const listAccessKeysOperation = {
  name: "ListAccessKeys",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "AccessKeyMetadata",
    pageSize: "MaxItems",
  },
  requestFields: {
    payload: awsQueryForm(
      ListAccessKeysRequest,
      "ListAccessKeys",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.UserName),
              (_field) => [Fx.Tuple.make("UserName", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxItems),
              (_field) => [Fx.Tuple.make("MaxItems", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListAccessKeysRequest,
  output: awsQueryOutput(
    "ListAccessKeys",
    ListAccessKeysResponse.mapFields(
      Fx.Struct.evolve({
        AccessKeyMetadata: (field) =>
          Schema.Union([
            Schema.Struct({
              member: Schema.ArrayEnsure(
                Schema.Union([
                  Schema.Literal("").pipe(
                    Schema.decodeTo(
                      Schema.toType(field.value),
                      Fx.SchemaTransformation.transform({
                        decode: () => ({}),
                        encode: () => "",
                      }),
                    ),
                  ),
                  field.value,
                ]),
              ),
            }).pipe(
              Schema.decodeTo(
                Schema.toType(field),
                Fx.SchemaTransformation.transform({
                  decode: ({ member: content }) => content,
                  encode: (content) => ({
                    member: content,
                  }),
                }),
              ),
            ),
            Schema.Trim.check(Schema.isMaxLength(0)).pipe(
              Schema.decodeTo(
                Schema.Tuple([]),
                Fx.SchemaTransformation.transform({
                  decode: () => [] as const,
                  encode: () => "",
                }),
              ),
            ),
          ]),
        IsTruncated: (field) =>
          Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
      }),
    ),
  ),
  errors: [iamErrors.NoSuchEntityException, iamErrors.ServiceFailureException],
} as const;

const listAccountAliasesOperation = {
  name: "ListAccountAliases",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "AccountAliases",
    pageSize: "MaxItems",
  },
  requestFields: {
    payload: awsQueryForm(
      ListAccountAliasesRequest,
      "ListAccountAliases",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxItems),
              (_field) => [Fx.Tuple.make("MaxItems", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListAccountAliasesRequest,
  output: awsQueryOutput(
    "ListAccountAliases",
    ListAccountAliasesResponse.mapFields(
      Fx.Struct.evolve({
        AccountAliases: (field) =>
          Schema.Union([
            Schema.Struct({
              member: Schema.ArrayEnsure(field.value),
            }).pipe(
              Schema.decodeTo(
                Schema.toType(field),
                Fx.SchemaTransformation.transform({
                  decode: ({ member: content }) => content,
                  encode: (content) => ({
                    member: content,
                  }),
                }),
              ),
            ),
            Schema.Trim.check(Schema.isMaxLength(0)).pipe(
              Schema.decodeTo(
                Schema.Tuple([]),
                Fx.SchemaTransformation.transform({
                  decode: () => [] as const,
                  encode: () => "",
                }),
              ),
            ),
          ]),
        IsTruncated: (field) =>
          Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
      }),
    ),
  ),
  errors: [iamErrors.ServiceFailureException],
} as const;

const listAttachedGroupPoliciesOperation = {
  name: "ListAttachedGroupPolicies",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "AttachedPolicies",
    pageSize: "MaxItems",
  },
  requestFields: {
    payload: awsQueryForm(
      ListAttachedGroupPoliciesRequest,
      "ListAttachedGroupPolicies",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("GroupName", String(_value.GroupName))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.PathPrefix),
              (_field) => [Fx.Tuple.make("PathPrefix", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxItems),
              (_field) => [Fx.Tuple.make("MaxItems", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListAttachedGroupPoliciesRequest,
  output: awsQueryOutput(
    "ListAttachedGroupPolicies",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(ListAttachedGroupPoliciesResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      ListAttachedGroupPoliciesResponse.mapFields(
        Fx.Struct.evolve({
          AttachedPolicies: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value,
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
          IsTruncated: (field) =>
            Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
        }),
      ),
    ]),
  ),
  errors: [
    iamErrors.InvalidInputException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const listAttachedRolePoliciesOperation = {
  name: "ListAttachedRolePolicies",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "AttachedPolicies",
    pageSize: "MaxItems",
  },
  requestFields: {
    payload: awsQueryForm(
      ListAttachedRolePoliciesRequest,
      "ListAttachedRolePolicies",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("RoleName", String(_value.RoleName))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.PathPrefix),
              (_field) => [Fx.Tuple.make("PathPrefix", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxItems),
              (_field) => [Fx.Tuple.make("MaxItems", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListAttachedRolePoliciesRequest,
  output: awsQueryOutput(
    "ListAttachedRolePolicies",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(ListAttachedRolePoliciesResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      ListAttachedRolePoliciesResponse.mapFields(
        Fx.Struct.evolve({
          AttachedPolicies: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value,
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
          IsTruncated: (field) =>
            Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
        }),
      ),
    ]),
  ),
  errors: [
    iamErrors.InvalidInputException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const listAttachedUserPoliciesOperation = {
  name: "ListAttachedUserPolicies",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "AttachedPolicies",
    pageSize: "MaxItems",
  },
  requestFields: {
    payload: awsQueryForm(
      ListAttachedUserPoliciesRequest,
      "ListAttachedUserPolicies",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("UserName", String(_value.UserName))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.PathPrefix),
              (_field) => [Fx.Tuple.make("PathPrefix", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxItems),
              (_field) => [Fx.Tuple.make("MaxItems", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListAttachedUserPoliciesRequest,
  output: awsQueryOutput(
    "ListAttachedUserPolicies",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(ListAttachedUserPoliciesResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      ListAttachedUserPoliciesResponse.mapFields(
        Fx.Struct.evolve({
          AttachedPolicies: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value,
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
          IsTruncated: (field) =>
            Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
        }),
      ),
    ]),
  ),
  errors: [
    iamErrors.InvalidInputException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const listDelegationRequestsOperation = {
  name: "ListDelegationRequests",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      ListDelegationRequestsRequest,
      "ListDelegationRequests",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.OwnerId),
              (_field) => [Fx.Tuple.make("OwnerId", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxItems),
              (_field) => [Fx.Tuple.make("MaxItems", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListDelegationRequestsRequest,
  output: awsQueryOutput(
    "ListDelegationRequests",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(ListDelegationRequestsResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      ListDelegationRequestsResponse.mapFields(
        Fx.Struct.evolve({
          DelegationRequests: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value.mapFields(
                        Fx.Struct.evolve({
                          Permissions: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Literal("").pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => ({}),
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                                field.schema.mapFields(
                                  Fx.Struct.evolve({
                                    Parameters: (field) =>
                                      Schema.optionalKey(
                                        Schema.Union([
                                          Schema.Struct({
                                            member: Schema.ArrayEnsure(
                                              Schema.Union([
                                                Schema.Literal("").pipe(
                                                  Schema.decodeTo(
                                                    Schema.toType(
                                                      field.schema.value,
                                                    ),
                                                    Fx.SchemaTransformation.transform(
                                                      {
                                                        decode: () => ({}),
                                                        encode: () => "",
                                                      },
                                                    ),
                                                  ),
                                                ),
                                                field.schema.value.mapFields(
                                                  Fx.Struct.evolve({
                                                    Values: (field) =>
                                                      Schema.optionalKey(
                                                        Schema.Union([
                                                          Schema.Struct({
                                                            member:
                                                              Schema.ArrayEnsure(
                                                                field.schema
                                                                  .value,
                                                              ),
                                                          }).pipe(
                                                            Schema.decodeTo(
                                                              Schema.toType(
                                                                field.schema,
                                                              ),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: ({
                                                                    member:
                                                                      content,
                                                                  }) => content,
                                                                  encode: (
                                                                    content,
                                                                  ) => ({
                                                                    member:
                                                                      content,
                                                                  }),
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                          Schema.Trim.check(
                                                            Schema.isMaxLength(
                                                              0,
                                                            ),
                                                          ).pipe(
                                                            Schema.decodeTo(
                                                              Schema.Tuple([]),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: () =>
                                                                    [] as const,
                                                                  encode: () =>
                                                                    "",
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                        ]),
                                                      ),
                                                  }),
                                                ),
                                              ]),
                                            ),
                                          }).pipe(
                                            Schema.decodeTo(
                                              Schema.toType(field.schema),
                                              Fx.SchemaTransformation.transform(
                                                {
                                                  decode: ({
                                                    member: content,
                                                  }) => content,
                                                  encode: (content) => ({
                                                    member: content,
                                                  }),
                                                },
                                              ),
                                            ),
                                          ),
                                          Schema.Trim.check(
                                            Schema.isMaxLength(0),
                                          ).pipe(
                                            Schema.decodeTo(
                                              Schema.Tuple([]),
                                              Fx.SchemaTransformation.transform(
                                                {
                                                  decode: () => [] as const,
                                                  encode: () => "",
                                                },
                                              ),
                                            ),
                                          ),
                                        ]),
                                      ),
                                  }),
                                ),
                              ]),
                            ),
                          RolePermissionRestrictionArns: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  member: Schema.ArrayEnsure(
                                    field.schema.value,
                                  ),
                                }).pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: ({ member: content }) => content,
                                      encode: (content) => ({
                                        member: content,
                                      }),
                                    }),
                                  ),
                                ),
                                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                  Schema.decodeTo(
                                    Schema.Tuple([]),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => [] as const,
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                              ]),
                            ),
                          SessionDuration: (field) =>
                            Schema.optionalKey(
                              Schema.toCodecStringTree(field.schema),
                            ),
                          OnlySendByOwner: (field) =>
                            Schema.optionalKey(
                              Schema.toCodecStringTree(field.schema),
                            ),
                        }),
                      ),
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
          isTruncated: (field) =>
            Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
        }),
      ),
    ]),
  ),
  errors: [
    iamErrors.InvalidInputException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const listEntitiesForPolicyOperation = {
  name: "ListEntitiesForPolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    pageSize: "MaxItems",
  },
  requestFields: {
    payload: awsQueryForm(
      ListEntitiesForPolicyRequest,
      "ListEntitiesForPolicy",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("PolicyArn", String(_value.PolicyArn))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.EntityFilter),
              (_field) => [Fx.Tuple.make("EntityFilter", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.PathPrefix),
              (_field) => [Fx.Tuple.make("PathPrefix", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.PolicyUsageFilter),
              (_field) => [Fx.Tuple.make("PolicyUsageFilter", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxItems),
              (_field) => [Fx.Tuple.make("MaxItems", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListEntitiesForPolicyRequest,
  output: awsQueryOutput(
    "ListEntitiesForPolicy",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(ListEntitiesForPolicyResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      ListEntitiesForPolicyResponse.mapFields(
        Fx.Struct.evolve({
          PolicyGroups: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value,
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
          PolicyUsers: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value,
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
          PolicyRoles: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value,
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
          IsTruncated: (field) =>
            Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
        }),
      ),
    ]),
  ),
  errors: [
    iamErrors.InvalidInputException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const listGroupPoliciesOperation = {
  name: "ListGroupPolicies",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "PolicyNames",
    pageSize: "MaxItems",
  },
  requestFields: {
    payload: awsQueryForm(
      ListGroupPoliciesRequest,
      "ListGroupPolicies",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("GroupName", String(_value.GroupName))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxItems),
              (_field) => [Fx.Tuple.make("MaxItems", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListGroupPoliciesRequest,
  output: awsQueryOutput(
    "ListGroupPolicies",
    ListGroupPoliciesResponse.mapFields(
      Fx.Struct.evolve({
        PolicyNames: (field) =>
          Schema.Union([
            Schema.Struct({
              member: Schema.ArrayEnsure(field.value),
            }).pipe(
              Schema.decodeTo(
                Schema.toType(field),
                Fx.SchemaTransformation.transform({
                  decode: ({ member: content }) => content,
                  encode: (content) => ({
                    member: content,
                  }),
                }),
              ),
            ),
            Schema.Trim.check(Schema.isMaxLength(0)).pipe(
              Schema.decodeTo(
                Schema.Tuple([]),
                Fx.SchemaTransformation.transform({
                  decode: () => [] as const,
                  encode: () => "",
                }),
              ),
            ),
          ]),
        IsTruncated: (field) =>
          Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
      }),
    ),
  ),
  errors: [iamErrors.NoSuchEntityException, iamErrors.ServiceFailureException],
} as const;

const listGroupsOperation = {
  name: "ListGroups",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "Groups",
    pageSize: "MaxItems",
  },
  requestFields: {
    payload: awsQueryForm(
      ListGroupsRequest,
      "ListGroups",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.PathPrefix),
              (_field) => [Fx.Tuple.make("PathPrefix", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxItems),
              (_field) => [Fx.Tuple.make("MaxItems", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListGroupsRequest,
  output: awsQueryOutput(
    "ListGroups",
    ListGroupsResponse.mapFields(
      Fx.Struct.evolve({
        Groups: (field) =>
          Schema.Union([
            Schema.Struct({
              member: Schema.ArrayEnsure(field.value),
            }).pipe(
              Schema.decodeTo(
                Schema.toType(field),
                Fx.SchemaTransformation.transform({
                  decode: ({ member: content }) => content,
                  encode: (content) => ({
                    member: content,
                  }),
                }),
              ),
            ),
            Schema.Trim.check(Schema.isMaxLength(0)).pipe(
              Schema.decodeTo(
                Schema.Tuple([]),
                Fx.SchemaTransformation.transform({
                  decode: () => [] as const,
                  encode: () => "",
                }),
              ),
            ),
          ]),
        IsTruncated: (field) =>
          Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
      }),
    ),
  ),
  errors: [iamErrors.ServiceFailureException],
} as const;

const listGroupsForUserOperation = {
  name: "ListGroupsForUser",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "Groups",
    pageSize: "MaxItems",
  },
  requestFields: {
    payload: awsQueryForm(
      ListGroupsForUserRequest,
      "ListGroupsForUser",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("UserName", String(_value.UserName))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxItems),
              (_field) => [Fx.Tuple.make("MaxItems", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListGroupsForUserRequest,
  output: awsQueryOutput(
    "ListGroupsForUser",
    ListGroupsForUserResponse.mapFields(
      Fx.Struct.evolve({
        Groups: (field) =>
          Schema.Union([
            Schema.Struct({
              member: Schema.ArrayEnsure(field.value),
            }).pipe(
              Schema.decodeTo(
                Schema.toType(field),
                Fx.SchemaTransformation.transform({
                  decode: ({ member: content }) => content,
                  encode: (content) => ({
                    member: content,
                  }),
                }),
              ),
            ),
            Schema.Trim.check(Schema.isMaxLength(0)).pipe(
              Schema.decodeTo(
                Schema.Tuple([]),
                Fx.SchemaTransformation.transform({
                  decode: () => [] as const,
                  encode: () => "",
                }),
              ),
            ),
          ]),
        IsTruncated: (field) =>
          Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
      }),
    ),
  ),
  errors: [iamErrors.NoSuchEntityException, iamErrors.ServiceFailureException],
} as const;

const listInstanceProfileTagsOperation = {
  name: "ListInstanceProfileTags",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "Tags",
    pageSize: "MaxItems",
  },
  requestFields: {
    payload: awsQueryForm(
      ListInstanceProfileTagsRequest,
      "ListInstanceProfileTags",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [
            Fx.Tuple.make(
              "InstanceProfileName",
              String(_value.InstanceProfileName),
            ),
          ],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxItems),
              (_field) => [Fx.Tuple.make("MaxItems", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListInstanceProfileTagsRequest,
  output: awsQueryOutput(
    "ListInstanceProfileTags",
    ListInstanceProfileTagsResponse.mapFields(
      Fx.Struct.evolve({
        Tags: (field) =>
          Schema.Union([
            Schema.Struct({
              member: Schema.ArrayEnsure(field.value),
            }).pipe(
              Schema.decodeTo(
                Schema.toType(field),
                Fx.SchemaTransformation.transform({
                  decode: ({ member: content }) => content,
                  encode: (content) => ({
                    member: content,
                  }),
                }),
              ),
            ),
            Schema.Trim.check(Schema.isMaxLength(0)).pipe(
              Schema.decodeTo(
                Schema.Tuple([]),
                Fx.SchemaTransformation.transform({
                  decode: () => [] as const,
                  encode: () => "",
                }),
              ),
            ),
          ]),
        IsTruncated: (field) =>
          Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
      }),
    ),
  ),
  errors: [iamErrors.NoSuchEntityException, iamErrors.ServiceFailureException],
} as const;

const listInstanceProfilesOperation = {
  name: "ListInstanceProfiles",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "InstanceProfiles",
    pageSize: "MaxItems",
  },
  requestFields: {
    payload: awsQueryForm(
      ListInstanceProfilesRequest,
      "ListInstanceProfiles",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.PathPrefix),
              (_field) => [Fx.Tuple.make("PathPrefix", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxItems),
              (_field) => [Fx.Tuple.make("MaxItems", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListInstanceProfilesRequest,
  output: awsQueryOutput(
    "ListInstanceProfiles",
    ListInstanceProfilesResponse.mapFields(
      Fx.Struct.evolve({
        InstanceProfiles: (field) =>
          Schema.Union([
            Schema.Struct({
              member: Schema.ArrayEnsure(
                field.value.mapFields(
                  Fx.Struct.evolve({
                    Roles: (field) =>
                      Schema.Union([
                        Schema.Struct({
                          member: Schema.ArrayEnsure(
                            field.value.mapFields(
                              Fx.Struct.evolve({
                                MaxSessionDuration: (field) =>
                                  Schema.optionalKey(
                                    Schema.toCodecStringTree(field.schema),
                                  ),
                                PermissionsBoundary: (field) =>
                                  Schema.optionalKey(
                                    Schema.Union([
                                      Schema.Literal("").pipe(
                                        Schema.decodeTo(
                                          Schema.toType(field.schema),
                                          Fx.SchemaTransformation.transform({
                                            decode: () => ({}),
                                            encode: () => "",
                                          }),
                                        ),
                                      ),
                                      field.schema,
                                    ]),
                                  ),
                                Tags: (field) =>
                                  Schema.optionalKey(
                                    Schema.Union([
                                      Schema.Struct({
                                        member: Schema.ArrayEnsure(
                                          field.schema.value,
                                        ),
                                      }).pipe(
                                        Schema.decodeTo(
                                          Schema.toType(field.schema),
                                          Fx.SchemaTransformation.transform({
                                            decode: ({ member: content }) =>
                                              content,
                                            encode: (content) => ({
                                              member: content,
                                            }),
                                          }),
                                        ),
                                      ),
                                      Schema.Trim.check(
                                        Schema.isMaxLength(0),
                                      ).pipe(
                                        Schema.decodeTo(
                                          Schema.Tuple([]),
                                          Fx.SchemaTransformation.transform({
                                            decode: () => [] as const,
                                            encode: () => "",
                                          }),
                                        ),
                                      ),
                                    ]),
                                  ),
                                RoleLastUsed: (field) =>
                                  Schema.optionalKey(
                                    Schema.Union([
                                      Schema.Literal("").pipe(
                                        Schema.decodeTo(
                                          Schema.toType(field.schema),
                                          Fx.SchemaTransformation.transform({
                                            decode: () => ({}),
                                            encode: () => "",
                                          }),
                                        ),
                                      ),
                                      field.schema,
                                    ]),
                                  ),
                                SourceRoleTemplate: (field) =>
                                  Schema.optionalKey(
                                    field.schema.mapFields(
                                      Fx.Struct.evolve({
                                        TemplateMinorVersion: (field) =>
                                          Schema.toCodecStringTree(field),
                                      }),
                                    ),
                                  ),
                              }),
                            ),
                          ),
                        }).pipe(
                          Schema.decodeTo(
                            Schema.toType(field),
                            Fx.SchemaTransformation.transform({
                              decode: ({ member: content }) => content,
                              encode: (content) => ({
                                member: content,
                              }),
                            }),
                          ),
                        ),
                        Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                          Schema.decodeTo(
                            Schema.Tuple([]),
                            Fx.SchemaTransformation.transform({
                              decode: () => [] as const,
                              encode: () => "",
                            }),
                          ),
                        ),
                      ]),
                    Tags: (field) =>
                      Schema.optionalKey(
                        Schema.Union([
                          Schema.Struct({
                            member: Schema.ArrayEnsure(field.schema.value),
                          }).pipe(
                            Schema.decodeTo(
                              Schema.toType(field.schema),
                              Fx.SchemaTransformation.transform({
                                decode: ({ member: content }) => content,
                                encode: (content) => ({
                                  member: content,
                                }),
                              }),
                            ),
                          ),
                          Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                            Schema.decodeTo(
                              Schema.Tuple([]),
                              Fx.SchemaTransformation.transform({
                                decode: () => [] as const,
                                encode: () => "",
                              }),
                            ),
                          ),
                        ]),
                      ),
                  }),
                ),
              ),
            }).pipe(
              Schema.decodeTo(
                Schema.toType(field),
                Fx.SchemaTransformation.transform({
                  decode: ({ member: content }) => content,
                  encode: (content) => ({
                    member: content,
                  }),
                }),
              ),
            ),
            Schema.Trim.check(Schema.isMaxLength(0)).pipe(
              Schema.decodeTo(
                Schema.Tuple([]),
                Fx.SchemaTransformation.transform({
                  decode: () => [] as const,
                  encode: () => "",
                }),
              ),
            ),
          ]),
        IsTruncated: (field) =>
          Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
      }),
    ),
  ),
  errors: [iamErrors.ServiceFailureException],
} as const;

const listInstanceProfilesForRoleOperation = {
  name: "ListInstanceProfilesForRole",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "InstanceProfiles",
    pageSize: "MaxItems",
  },
  requestFields: {
    payload: awsQueryForm(
      ListInstanceProfilesForRoleRequest,
      "ListInstanceProfilesForRole",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("RoleName", String(_value.RoleName))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxItems),
              (_field) => [Fx.Tuple.make("MaxItems", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListInstanceProfilesForRoleRequest,
  output: awsQueryOutput(
    "ListInstanceProfilesForRole",
    ListInstanceProfilesForRoleResponse.mapFields(
      Fx.Struct.evolve({
        InstanceProfiles: (field) =>
          Schema.Union([
            Schema.Struct({
              member: Schema.ArrayEnsure(
                field.value.mapFields(
                  Fx.Struct.evolve({
                    Roles: (field) =>
                      Schema.Union([
                        Schema.Struct({
                          member: Schema.ArrayEnsure(
                            field.value.mapFields(
                              Fx.Struct.evolve({
                                MaxSessionDuration: (field) =>
                                  Schema.optionalKey(
                                    Schema.toCodecStringTree(field.schema),
                                  ),
                                PermissionsBoundary: (field) =>
                                  Schema.optionalKey(
                                    Schema.Union([
                                      Schema.Literal("").pipe(
                                        Schema.decodeTo(
                                          Schema.toType(field.schema),
                                          Fx.SchemaTransformation.transform({
                                            decode: () => ({}),
                                            encode: () => "",
                                          }),
                                        ),
                                      ),
                                      field.schema,
                                    ]),
                                  ),
                                Tags: (field) =>
                                  Schema.optionalKey(
                                    Schema.Union([
                                      Schema.Struct({
                                        member: Schema.ArrayEnsure(
                                          field.schema.value,
                                        ),
                                      }).pipe(
                                        Schema.decodeTo(
                                          Schema.toType(field.schema),
                                          Fx.SchemaTransformation.transform({
                                            decode: ({ member: content }) =>
                                              content,
                                            encode: (content) => ({
                                              member: content,
                                            }),
                                          }),
                                        ),
                                      ),
                                      Schema.Trim.check(
                                        Schema.isMaxLength(0),
                                      ).pipe(
                                        Schema.decodeTo(
                                          Schema.Tuple([]),
                                          Fx.SchemaTransformation.transform({
                                            decode: () => [] as const,
                                            encode: () => "",
                                          }),
                                        ),
                                      ),
                                    ]),
                                  ),
                                RoleLastUsed: (field) =>
                                  Schema.optionalKey(
                                    Schema.Union([
                                      Schema.Literal("").pipe(
                                        Schema.decodeTo(
                                          Schema.toType(field.schema),
                                          Fx.SchemaTransformation.transform({
                                            decode: () => ({}),
                                            encode: () => "",
                                          }),
                                        ),
                                      ),
                                      field.schema,
                                    ]),
                                  ),
                                SourceRoleTemplate: (field) =>
                                  Schema.optionalKey(
                                    field.schema.mapFields(
                                      Fx.Struct.evolve({
                                        TemplateMinorVersion: (field) =>
                                          Schema.toCodecStringTree(field),
                                      }),
                                    ),
                                  ),
                              }),
                            ),
                          ),
                        }).pipe(
                          Schema.decodeTo(
                            Schema.toType(field),
                            Fx.SchemaTransformation.transform({
                              decode: ({ member: content }) => content,
                              encode: (content) => ({
                                member: content,
                              }),
                            }),
                          ),
                        ),
                        Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                          Schema.decodeTo(
                            Schema.Tuple([]),
                            Fx.SchemaTransformation.transform({
                              decode: () => [] as const,
                              encode: () => "",
                            }),
                          ),
                        ),
                      ]),
                    Tags: (field) =>
                      Schema.optionalKey(
                        Schema.Union([
                          Schema.Struct({
                            member: Schema.ArrayEnsure(field.schema.value),
                          }).pipe(
                            Schema.decodeTo(
                              Schema.toType(field.schema),
                              Fx.SchemaTransformation.transform({
                                decode: ({ member: content }) => content,
                                encode: (content) => ({
                                  member: content,
                                }),
                              }),
                            ),
                          ),
                          Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                            Schema.decodeTo(
                              Schema.Tuple([]),
                              Fx.SchemaTransformation.transform({
                                decode: () => [] as const,
                                encode: () => "",
                              }),
                            ),
                          ),
                        ]),
                      ),
                  }),
                ),
              ),
            }).pipe(
              Schema.decodeTo(
                Schema.toType(field),
                Fx.SchemaTransformation.transform({
                  decode: ({ member: content }) => content,
                  encode: (content) => ({
                    member: content,
                  }),
                }),
              ),
            ),
            Schema.Trim.check(Schema.isMaxLength(0)).pipe(
              Schema.decodeTo(
                Schema.Tuple([]),
                Fx.SchemaTransformation.transform({
                  decode: () => [] as const,
                  encode: () => "",
                }),
              ),
            ),
          ]),
        IsTruncated: (field) =>
          Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
      }),
    ),
  ),
  errors: [iamErrors.NoSuchEntityException, iamErrors.ServiceFailureException],
} as const;

const listMFADeviceTagsOperation = {
  name: "ListMFADeviceTags",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "Tags",
    pageSize: "MaxItems",
  },
  requestFields: {
    payload: awsQueryForm(
      ListMFADeviceTagsRequest,
      "ListMFADeviceTags",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("SerialNumber", String(_value.SerialNumber))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxItems),
              (_field) => [Fx.Tuple.make("MaxItems", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListMFADeviceTagsRequest,
  output: awsQueryOutput(
    "ListMFADeviceTags",
    ListMFADeviceTagsResponse.mapFields(
      Fx.Struct.evolve({
        Tags: (field) =>
          Schema.Union([
            Schema.Struct({
              member: Schema.ArrayEnsure(field.value),
            }).pipe(
              Schema.decodeTo(
                Schema.toType(field),
                Fx.SchemaTransformation.transform({
                  decode: ({ member: content }) => content,
                  encode: (content) => ({
                    member: content,
                  }),
                }),
              ),
            ),
            Schema.Trim.check(Schema.isMaxLength(0)).pipe(
              Schema.decodeTo(
                Schema.Tuple([]),
                Fx.SchemaTransformation.transform({
                  decode: () => [] as const,
                  encode: () => "",
                }),
              ),
            ),
          ]),
        IsTruncated: (field) =>
          Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
      }),
    ),
  ),
  errors: [
    iamErrors.InvalidInputException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const listMFADevicesOperation = {
  name: "ListMFADevices",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "MFADevices",
    pageSize: "MaxItems",
  },
  requestFields: {
    payload: awsQueryForm(
      ListMFADevicesRequest,
      "ListMFADevices",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.UserName),
              (_field) => [Fx.Tuple.make("UserName", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxItems),
              (_field) => [Fx.Tuple.make("MaxItems", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListMFADevicesRequest,
  output: awsQueryOutput(
    "ListMFADevices",
    ListMFADevicesResponse.mapFields(
      Fx.Struct.evolve({
        MFADevices: (field) =>
          Schema.Union([
            Schema.Struct({
              member: Schema.ArrayEnsure(field.value),
            }).pipe(
              Schema.decodeTo(
                Schema.toType(field),
                Fx.SchemaTransformation.transform({
                  decode: ({ member: content }) => content,
                  encode: (content) => ({
                    member: content,
                  }),
                }),
              ),
            ),
            Schema.Trim.check(Schema.isMaxLength(0)).pipe(
              Schema.decodeTo(
                Schema.Tuple([]),
                Fx.SchemaTransformation.transform({
                  decode: () => [] as const,
                  encode: () => "",
                }),
              ),
            ),
          ]),
        IsTruncated: (field) =>
          Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
      }),
    ),
  ),
  errors: [iamErrors.NoSuchEntityException, iamErrors.ServiceFailureException],
} as const;

const listOpenIDConnectProviderTagsOperation = {
  name: "ListOpenIDConnectProviderTags",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "Tags",
    pageSize: "MaxItems",
  },
  requestFields: {
    payload: awsQueryForm(
      ListOpenIDConnectProviderTagsRequest,
      "ListOpenIDConnectProviderTags",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [
            Fx.Tuple.make(
              "OpenIDConnectProviderArn",
              String(_value.OpenIDConnectProviderArn),
            ),
          ],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxItems),
              (_field) => [Fx.Tuple.make("MaxItems", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListOpenIDConnectProviderTagsRequest,
  output: awsQueryOutput(
    "ListOpenIDConnectProviderTags",
    ListOpenIDConnectProviderTagsResponse.mapFields(
      Fx.Struct.evolve({
        Tags: (field) =>
          Schema.Union([
            Schema.Struct({
              member: Schema.ArrayEnsure(field.value),
            }).pipe(
              Schema.decodeTo(
                Schema.toType(field),
                Fx.SchemaTransformation.transform({
                  decode: ({ member: content }) => content,
                  encode: (content) => ({
                    member: content,
                  }),
                }),
              ),
            ),
            Schema.Trim.check(Schema.isMaxLength(0)).pipe(
              Schema.decodeTo(
                Schema.Tuple([]),
                Fx.SchemaTransformation.transform({
                  decode: () => [] as const,
                  encode: () => "",
                }),
              ),
            ),
          ]),
        IsTruncated: (field) =>
          Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
      }),
    ),
  ),
  errors: [
    iamErrors.InvalidInputException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const listOpenIDConnectProvidersOperation = {
  name: "ListOpenIDConnectProviders",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      ListOpenIDConnectProvidersRequest,
      "ListOpenIDConnectProviders",
      "2010-05-08",
      (_value) => Fx.Array.flatten([]),
    ),
  },
  input: ListOpenIDConnectProvidersRequest,
  output: awsQueryOutput(
    "ListOpenIDConnectProviders",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(ListOpenIDConnectProvidersResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      ListOpenIDConnectProvidersResponse.mapFields(
        Fx.Struct.evolve({
          OpenIDConnectProviderList: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value,
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [iamErrors.ServiceFailureException],
} as const;

const listOrganizationsFeaturesOperation = {
  name: "ListOrganizationsFeatures",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      ListOrganizationsFeaturesRequest,
      "ListOrganizationsFeatures",
      "2010-05-08",
      (_value) => Fx.Array.flatten([]),
    ),
  },
  input: ListOrganizationsFeaturesRequest,
  output: awsQueryOutput(
    "ListOrganizationsFeatures",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(ListOrganizationsFeaturesResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      ListOrganizationsFeaturesResponse.mapFields(
        Fx.Struct.evolve({
          EnabledFeatures: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(field.schema.value),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [
    iamErrors.AccountNotManagementOrDelegatedAdministratorException,
    iamErrors.OrganizationNotFoundException,
    iamErrors.OrganizationNotInAllFeaturesModeException,
    iamErrors.ServiceAccessNotEnabledException,
  ],
} as const;

const listPoliciesOperation = {
  name: "ListPolicies",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "Policies",
    pageSize: "MaxItems",
  },
  requestFields: {
    payload: awsQueryForm(
      ListPoliciesRequest,
      "ListPolicies",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Scope), (_field) => [
              Fx.Tuple.make("Scope", String(_field)),
            ]),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.OnlyAttached),
              (_field) => [Fx.Tuple.make("OnlyAttached", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.PathPrefix),
              (_field) => [Fx.Tuple.make("PathPrefix", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.PolicyUsageFilter),
              (_field) => [Fx.Tuple.make("PolicyUsageFilter", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxItems),
              (_field) => [Fx.Tuple.make("MaxItems", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListPoliciesRequest,
  output: awsQueryOutput(
    "ListPolicies",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(ListPoliciesResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      ListPoliciesResponse.mapFields(
        Fx.Struct.evolve({
          Policies: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value.mapFields(
                        Fx.Struct.evolve({
                          AttachmentCount: (field) =>
                            Schema.optionalKey(
                              Schema.toCodecStringTree(field.schema),
                            ),
                          PermissionsBoundaryUsageCount: (field) =>
                            Schema.optionalKey(
                              Schema.toCodecStringTree(field.schema),
                            ),
                          IsAttachable: (field) =>
                            Schema.optionalKey(
                              Schema.toCodecStringTree(field.schema),
                            ),
                          Tags: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  member: Schema.ArrayEnsure(
                                    field.schema.value,
                                  ),
                                }).pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: ({ member: content }) => content,
                                      encode: (content) => ({
                                        member: content,
                                      }),
                                    }),
                                  ),
                                ),
                                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                  Schema.decodeTo(
                                    Schema.Tuple([]),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => [] as const,
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                              ]),
                            ),
                        }),
                      ),
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
          IsTruncated: (field) =>
            Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
        }),
      ),
    ]),
  ),
  errors: [iamErrors.ServiceFailureException],
} as const;

const listPoliciesGrantingServiceAccessOperation = {
  name: "ListPoliciesGrantingServiceAccess",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      ListPoliciesGrantingServiceAccessRequest,
      "ListPoliciesGrantingServiceAccess",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
          [Fx.Tuple.make("Arn", String(_value.Arn))],
          Fx.Array.match(_value.ServiceNamespaces, {
            onEmpty: () => [Fx.Tuple.make("ServiceNamespaces", "")],
            onNonEmpty: (items) =>
              Fx.Array.flatMap(items, (_item1, index1) => [
                Fx.Tuple.make(
                  "ServiceNamespaces" + "." + "member" + "." + (index1 + 1),
                  String(_item1),
                ),
              ]),
          }),
        ]),
    ),
  },
  input: ListPoliciesGrantingServiceAccessRequest,
  output: awsQueryOutput(
    "ListPoliciesGrantingServiceAccess",
    ListPoliciesGrantingServiceAccessResponse.mapFields(
      Fx.Struct.evolve({
        PoliciesGrantingServiceAccess: (field) =>
          Schema.Union([
            Schema.Struct({
              member: Schema.ArrayEnsure(
                Schema.Union([
                  Schema.Literal("").pipe(
                    Schema.decodeTo(
                      Schema.toType(field.value),
                      Fx.SchemaTransformation.transform({
                        decode: () => ({}),
                        encode: () => "",
                      }),
                    ),
                  ),
                  field.value.mapFields(
                    Fx.Struct.evolve({
                      Policies: (field) =>
                        Schema.optionalKey(
                          Schema.Union([
                            Schema.Struct({
                              member: Schema.ArrayEnsure(field.schema.value),
                            }).pipe(
                              Schema.decodeTo(
                                Schema.toType(field.schema),
                                Fx.SchemaTransformation.transform({
                                  decode: ({ member: content }) => content,
                                  encode: (content) => ({
                                    member: content,
                                  }),
                                }),
                              ),
                            ),
                            Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                              Schema.decodeTo(
                                Schema.Tuple([]),
                                Fx.SchemaTransformation.transform({
                                  decode: () => [] as const,
                                  encode: () => "",
                                }),
                              ),
                            ),
                          ]),
                        ),
                    }),
                  ),
                ]),
              ),
            }).pipe(
              Schema.decodeTo(
                Schema.toType(field),
                Fx.SchemaTransformation.transform({
                  decode: ({ member: content }) => content,
                  encode: (content) => ({
                    member: content,
                  }),
                }),
              ),
            ),
            Schema.Trim.check(Schema.isMaxLength(0)).pipe(
              Schema.decodeTo(
                Schema.Tuple([]),
                Fx.SchemaTransformation.transform({
                  decode: () => [] as const,
                  encode: () => "",
                }),
              ),
            ),
          ]),
        IsTruncated: (field) =>
          Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
      }),
    ),
  ),
  errors: [iamErrors.InvalidInputException, iamErrors.NoSuchEntityException],
} as const;

const listPolicyTagsOperation = {
  name: "ListPolicyTags",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "Tags",
    pageSize: "MaxItems",
  },
  requestFields: {
    payload: awsQueryForm(
      ListPolicyTagsRequest,
      "ListPolicyTags",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("PolicyArn", String(_value.PolicyArn))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxItems),
              (_field) => [Fx.Tuple.make("MaxItems", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListPolicyTagsRequest,
  output: awsQueryOutput(
    "ListPolicyTags",
    ListPolicyTagsResponse.mapFields(
      Fx.Struct.evolve({
        Tags: (field) =>
          Schema.Union([
            Schema.Struct({
              member: Schema.ArrayEnsure(field.value),
            }).pipe(
              Schema.decodeTo(
                Schema.toType(field),
                Fx.SchemaTransformation.transform({
                  decode: ({ member: content }) => content,
                  encode: (content) => ({
                    member: content,
                  }),
                }),
              ),
            ),
            Schema.Trim.check(Schema.isMaxLength(0)).pipe(
              Schema.decodeTo(
                Schema.Tuple([]),
                Fx.SchemaTransformation.transform({
                  decode: () => [] as const,
                  encode: () => "",
                }),
              ),
            ),
          ]),
        IsTruncated: (field) =>
          Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
      }),
    ),
  ),
  errors: [
    iamErrors.InvalidInputException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const listPolicyVersionsOperation = {
  name: "ListPolicyVersions",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "Versions",
    pageSize: "MaxItems",
  },
  requestFields: {
    payload: awsQueryForm(
      ListPolicyVersionsRequest,
      "ListPolicyVersions",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("PolicyArn", String(_value.PolicyArn))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxItems),
              (_field) => [Fx.Tuple.make("MaxItems", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListPolicyVersionsRequest,
  output: awsQueryOutput(
    "ListPolicyVersions",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(ListPolicyVersionsResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      ListPolicyVersionsResponse.mapFields(
        Fx.Struct.evolve({
          Versions: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value.mapFields(
                        Fx.Struct.evolve({
                          IsDefaultVersion: (field) =>
                            Schema.optionalKey(
                              Schema.toCodecStringTree(field.schema),
                            ),
                        }),
                      ),
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
          IsTruncated: (field) =>
            Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
        }),
      ),
    ]),
  ),
  errors: [
    iamErrors.InvalidInputException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const listRolePoliciesOperation = {
  name: "ListRolePolicies",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "PolicyNames",
    pageSize: "MaxItems",
  },
  requestFields: {
    payload: awsQueryForm(
      ListRolePoliciesRequest,
      "ListRolePolicies",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("RoleName", String(_value.RoleName))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxItems),
              (_field) => [Fx.Tuple.make("MaxItems", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListRolePoliciesRequest,
  output: awsQueryOutput(
    "ListRolePolicies",
    ListRolePoliciesResponse.mapFields(
      Fx.Struct.evolve({
        PolicyNames: (field) =>
          Schema.Union([
            Schema.Struct({
              member: Schema.ArrayEnsure(field.value),
            }).pipe(
              Schema.decodeTo(
                Schema.toType(field),
                Fx.SchemaTransformation.transform({
                  decode: ({ member: content }) => content,
                  encode: (content) => ({
                    member: content,
                  }),
                }),
              ),
            ),
            Schema.Trim.check(Schema.isMaxLength(0)).pipe(
              Schema.decodeTo(
                Schema.Tuple([]),
                Fx.SchemaTransformation.transform({
                  decode: () => [] as const,
                  encode: () => "",
                }),
              ),
            ),
          ]),
        IsTruncated: (field) =>
          Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
      }),
    ),
  ),
  errors: [iamErrors.NoSuchEntityException, iamErrors.ServiceFailureException],
} as const;

const listRoleTagsOperation = {
  name: "ListRoleTags",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "Tags",
    pageSize: "MaxItems",
  },
  requestFields: {
    payload: awsQueryForm(
      ListRoleTagsRequest,
      "ListRoleTags",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("RoleName", String(_value.RoleName))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxItems),
              (_field) => [Fx.Tuple.make("MaxItems", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListRoleTagsRequest,
  output: awsQueryOutput(
    "ListRoleTags",
    ListRoleTagsResponse.mapFields(
      Fx.Struct.evolve({
        Tags: (field) =>
          Schema.Union([
            Schema.Struct({
              member: Schema.ArrayEnsure(field.value),
            }).pipe(
              Schema.decodeTo(
                Schema.toType(field),
                Fx.SchemaTransformation.transform({
                  decode: ({ member: content }) => content,
                  encode: (content) => ({
                    member: content,
                  }),
                }),
              ),
            ),
            Schema.Trim.check(Schema.isMaxLength(0)).pipe(
              Schema.decodeTo(
                Schema.Tuple([]),
                Fx.SchemaTransformation.transform({
                  decode: () => [] as const,
                  encode: () => "",
                }),
              ),
            ),
          ]),
        IsTruncated: (field) =>
          Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
      }),
    ),
  ),
  errors: [iamErrors.NoSuchEntityException, iamErrors.ServiceFailureException],
} as const;

const listRolesOperation = {
  name: "ListRoles",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "Roles",
    pageSize: "MaxItems",
  },
  requestFields: {
    payload: awsQueryForm(
      ListRolesRequest,
      "ListRoles",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.PathPrefix),
              (_field) => [Fx.Tuple.make("PathPrefix", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxItems),
              (_field) => [Fx.Tuple.make("MaxItems", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListRolesRequest,
  output: awsQueryOutput(
    "ListRoles",
    ListRolesResponse.mapFields(
      Fx.Struct.evolve({
        Roles: (field) =>
          Schema.Union([
            Schema.Struct({
              member: Schema.ArrayEnsure(
                field.value.mapFields(
                  Fx.Struct.evolve({
                    MaxSessionDuration: (field) =>
                      Schema.optionalKey(
                        Schema.toCodecStringTree(field.schema),
                      ),
                    PermissionsBoundary: (field) =>
                      Schema.optionalKey(
                        Schema.Union([
                          Schema.Literal("").pipe(
                            Schema.decodeTo(
                              Schema.toType(field.schema),
                              Fx.SchemaTransformation.transform({
                                decode: () => ({}),
                                encode: () => "",
                              }),
                            ),
                          ),
                          field.schema,
                        ]),
                      ),
                    Tags: (field) =>
                      Schema.optionalKey(
                        Schema.Union([
                          Schema.Struct({
                            member: Schema.ArrayEnsure(field.schema.value),
                          }).pipe(
                            Schema.decodeTo(
                              Schema.toType(field.schema),
                              Fx.SchemaTransformation.transform({
                                decode: ({ member: content }) => content,
                                encode: (content) => ({
                                  member: content,
                                }),
                              }),
                            ),
                          ),
                          Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                            Schema.decodeTo(
                              Schema.Tuple([]),
                              Fx.SchemaTransformation.transform({
                                decode: () => [] as const,
                                encode: () => "",
                              }),
                            ),
                          ),
                        ]),
                      ),
                    RoleLastUsed: (field) =>
                      Schema.optionalKey(
                        Schema.Union([
                          Schema.Literal("").pipe(
                            Schema.decodeTo(
                              Schema.toType(field.schema),
                              Fx.SchemaTransformation.transform({
                                decode: () => ({}),
                                encode: () => "",
                              }),
                            ),
                          ),
                          field.schema,
                        ]),
                      ),
                    SourceRoleTemplate: (field) =>
                      Schema.optionalKey(
                        field.schema.mapFields(
                          Fx.Struct.evolve({
                            TemplateMinorVersion: (field) =>
                              Schema.toCodecStringTree(field),
                          }),
                        ),
                      ),
                  }),
                ),
              ),
            }).pipe(
              Schema.decodeTo(
                Schema.toType(field),
                Fx.SchemaTransformation.transform({
                  decode: ({ member: content }) => content,
                  encode: (content) => ({
                    member: content,
                  }),
                }),
              ),
            ),
            Schema.Trim.check(Schema.isMaxLength(0)).pipe(
              Schema.decodeTo(
                Schema.Tuple([]),
                Fx.SchemaTransformation.transform({
                  decode: () => [] as const,
                  encode: () => "",
                }),
              ),
            ),
          ]),
        IsTruncated: (field) =>
          Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
      }),
    ),
  ),
  errors: [iamErrors.ServiceFailureException],
} as const;

const listSAMLProviderTagsOperation = {
  name: "ListSAMLProviderTags",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "Tags",
    pageSize: "MaxItems",
  },
  requestFields: {
    payload: awsQueryForm(
      ListSAMLProviderTagsRequest,
      "ListSAMLProviderTags",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("SAMLProviderArn", String(_value.SAMLProviderArn))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxItems),
              (_field) => [Fx.Tuple.make("MaxItems", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListSAMLProviderTagsRequest,
  output: awsQueryOutput(
    "ListSAMLProviderTags",
    ListSAMLProviderTagsResponse.mapFields(
      Fx.Struct.evolve({
        Tags: (field) =>
          Schema.Union([
            Schema.Struct({
              member: Schema.ArrayEnsure(field.value),
            }).pipe(
              Schema.decodeTo(
                Schema.toType(field),
                Fx.SchemaTransformation.transform({
                  decode: ({ member: content }) => content,
                  encode: (content) => ({
                    member: content,
                  }),
                }),
              ),
            ),
            Schema.Trim.check(Schema.isMaxLength(0)).pipe(
              Schema.decodeTo(
                Schema.Tuple([]),
                Fx.SchemaTransformation.transform({
                  decode: () => [] as const,
                  encode: () => "",
                }),
              ),
            ),
          ]),
        IsTruncated: (field) =>
          Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
      }),
    ),
  ),
  errors: [
    iamErrors.InvalidInputException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const listSAMLProvidersOperation = {
  name: "ListSAMLProviders",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      ListSAMLProvidersRequest,
      "ListSAMLProviders",
      "2010-05-08",
      (_value) => Fx.Array.flatten([]),
    ),
  },
  input: ListSAMLProvidersRequest,
  output: awsQueryOutput(
    "ListSAMLProviders",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(ListSAMLProvidersResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      ListSAMLProvidersResponse.mapFields(
        Fx.Struct.evolve({
          SAMLProviderList: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value,
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [iamErrors.ServiceFailureException],
} as const;

const listSSHPublicKeysOperation = {
  name: "ListSSHPublicKeys",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "SSHPublicKeys",
    pageSize: "MaxItems",
  },
  requestFields: {
    payload: awsQueryForm(
      ListSSHPublicKeysRequest,
      "ListSSHPublicKeys",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.UserName),
              (_field) => [Fx.Tuple.make("UserName", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxItems),
              (_field) => [Fx.Tuple.make("MaxItems", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListSSHPublicKeysRequest,
  output: awsQueryOutput(
    "ListSSHPublicKeys",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(ListSSHPublicKeysResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      ListSSHPublicKeysResponse.mapFields(
        Fx.Struct.evolve({
          SSHPublicKeys: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(field.schema.value),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
          IsTruncated: (field) =>
            Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
        }),
      ),
    ]),
  ),
  errors: [iamErrors.NoSuchEntityException],
} as const;

const listServerCertificateTagsOperation = {
  name: "ListServerCertificateTags",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "Tags",
    pageSize: "MaxItems",
  },
  requestFields: {
    payload: awsQueryForm(
      ListServerCertificateTagsRequest,
      "ListServerCertificateTags",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [
            Fx.Tuple.make(
              "ServerCertificateName",
              String(_value.ServerCertificateName),
            ),
          ],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxItems),
              (_field) => [Fx.Tuple.make("MaxItems", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListServerCertificateTagsRequest,
  output: awsQueryOutput(
    "ListServerCertificateTags",
    ListServerCertificateTagsResponse.mapFields(
      Fx.Struct.evolve({
        Tags: (field) =>
          Schema.Union([
            Schema.Struct({
              member: Schema.ArrayEnsure(field.value),
            }).pipe(
              Schema.decodeTo(
                Schema.toType(field),
                Fx.SchemaTransformation.transform({
                  decode: ({ member: content }) => content,
                  encode: (content) => ({
                    member: content,
                  }),
                }),
              ),
            ),
            Schema.Trim.check(Schema.isMaxLength(0)).pipe(
              Schema.decodeTo(
                Schema.Tuple([]),
                Fx.SchemaTransformation.transform({
                  decode: () => [] as const,
                  encode: () => "",
                }),
              ),
            ),
          ]),
        IsTruncated: (field) =>
          Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
      }),
    ),
  ),
  errors: [iamErrors.NoSuchEntityException, iamErrors.ServiceFailureException],
} as const;

const listServerCertificatesOperation = {
  name: "ListServerCertificates",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "ServerCertificateMetadataList",
    pageSize: "MaxItems",
  },
  requestFields: {
    payload: awsQueryForm(
      ListServerCertificatesRequest,
      "ListServerCertificates",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.PathPrefix),
              (_field) => [Fx.Tuple.make("PathPrefix", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxItems),
              (_field) => [Fx.Tuple.make("MaxItems", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListServerCertificatesRequest,
  output: awsQueryOutput(
    "ListServerCertificates",
    ListServerCertificatesResponse.mapFields(
      Fx.Struct.evolve({
        ServerCertificateMetadataList: (field) =>
          Schema.Union([
            Schema.Struct({
              member: Schema.ArrayEnsure(field.value),
            }).pipe(
              Schema.decodeTo(
                Schema.toType(field),
                Fx.SchemaTransformation.transform({
                  decode: ({ member: content }) => content,
                  encode: (content) => ({
                    member: content,
                  }),
                }),
              ),
            ),
            Schema.Trim.check(Schema.isMaxLength(0)).pipe(
              Schema.decodeTo(
                Schema.Tuple([]),
                Fx.SchemaTransformation.transform({
                  decode: () => [] as const,
                  encode: () => "",
                }),
              ),
            ),
          ]),
        IsTruncated: (field) =>
          Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
      }),
    ),
  ),
  errors: [iamErrors.ServiceFailureException],
} as const;

const listServiceSpecificCredentialsOperation = {
  name: "ListServiceSpecificCredentials",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      ListServiceSpecificCredentialsRequest,
      "ListServiceSpecificCredentials",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.UserName),
              (_field) => [Fx.Tuple.make("UserName", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.ServiceName),
              (_field) => [Fx.Tuple.make("ServiceName", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.AllUsers),
              (_field) => [Fx.Tuple.make("AllUsers", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxItems),
              (_field) => [Fx.Tuple.make("MaxItems", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListServiceSpecificCredentialsRequest,
  output: awsQueryOutput(
    "ListServiceSpecificCredentials",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(ListServiceSpecificCredentialsResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      ListServiceSpecificCredentialsResponse.mapFields(
        Fx.Struct.evolve({
          ServiceSpecificCredentials: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(field.schema.value),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
          IsTruncated: (field) =>
            Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
        }),
      ),
    ]),
  ),
  errors: [
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceNotSupportedException,
  ],
} as const;

const listSigningCertificatesOperation = {
  name: "ListSigningCertificates",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "Certificates",
    pageSize: "MaxItems",
  },
  requestFields: {
    payload: awsQueryForm(
      ListSigningCertificatesRequest,
      "ListSigningCertificates",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.UserName),
              (_field) => [Fx.Tuple.make("UserName", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxItems),
              (_field) => [Fx.Tuple.make("MaxItems", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListSigningCertificatesRequest,
  output: awsQueryOutput(
    "ListSigningCertificates",
    ListSigningCertificatesResponse.mapFields(
      Fx.Struct.evolve({
        Certificates: (field) =>
          Schema.Union([
            Schema.Struct({
              member: Schema.ArrayEnsure(field.value),
            }).pipe(
              Schema.decodeTo(
                Schema.toType(field),
                Fx.SchemaTransformation.transform({
                  decode: ({ member: content }) => content,
                  encode: (content) => ({
                    member: content,
                  }),
                }),
              ),
            ),
            Schema.Trim.check(Schema.isMaxLength(0)).pipe(
              Schema.decodeTo(
                Schema.Tuple([]),
                Fx.SchemaTransformation.transform({
                  decode: () => [] as const,
                  encode: () => "",
                }),
              ),
            ),
          ]),
        IsTruncated: (field) =>
          Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
      }),
    ),
  ),
  errors: [iamErrors.NoSuchEntityException, iamErrors.ServiceFailureException],
} as const;

const listUserPoliciesOperation = {
  name: "ListUserPolicies",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "PolicyNames",
    pageSize: "MaxItems",
  },
  requestFields: {
    payload: awsQueryForm(
      ListUserPoliciesRequest,
      "ListUserPolicies",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("UserName", String(_value.UserName))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxItems),
              (_field) => [Fx.Tuple.make("MaxItems", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListUserPoliciesRequest,
  output: awsQueryOutput(
    "ListUserPolicies",
    ListUserPoliciesResponse.mapFields(
      Fx.Struct.evolve({
        PolicyNames: (field) =>
          Schema.Union([
            Schema.Struct({
              member: Schema.ArrayEnsure(field.value),
            }).pipe(
              Schema.decodeTo(
                Schema.toType(field),
                Fx.SchemaTransformation.transform({
                  decode: ({ member: content }) => content,
                  encode: (content) => ({
                    member: content,
                  }),
                }),
              ),
            ),
            Schema.Trim.check(Schema.isMaxLength(0)).pipe(
              Schema.decodeTo(
                Schema.Tuple([]),
                Fx.SchemaTransformation.transform({
                  decode: () => [] as const,
                  encode: () => "",
                }),
              ),
            ),
          ]),
        IsTruncated: (field) =>
          Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
      }),
    ),
  ),
  errors: [iamErrors.NoSuchEntityException, iamErrors.ServiceFailureException],
} as const;

const listUserTagsOperation = {
  name: "ListUserTags",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "Tags",
    pageSize: "MaxItems",
  },
  requestFields: {
    payload: awsQueryForm(
      ListUserTagsRequest,
      "ListUserTags",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("UserName", String(_value.UserName))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxItems),
              (_field) => [Fx.Tuple.make("MaxItems", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListUserTagsRequest,
  output: awsQueryOutput(
    "ListUserTags",
    ListUserTagsResponse.mapFields(
      Fx.Struct.evolve({
        Tags: (field) =>
          Schema.Union([
            Schema.Struct({
              member: Schema.ArrayEnsure(field.value),
            }).pipe(
              Schema.decodeTo(
                Schema.toType(field),
                Fx.SchemaTransformation.transform({
                  decode: ({ member: content }) => content,
                  encode: (content) => ({
                    member: content,
                  }),
                }),
              ),
            ),
            Schema.Trim.check(Schema.isMaxLength(0)).pipe(
              Schema.decodeTo(
                Schema.Tuple([]),
                Fx.SchemaTransformation.transform({
                  decode: () => [] as const,
                  encode: () => "",
                }),
              ),
            ),
          ]),
        IsTruncated: (field) =>
          Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
      }),
    ),
  ),
  errors: [iamErrors.NoSuchEntityException, iamErrors.ServiceFailureException],
} as const;

const listUsersOperation = {
  name: "ListUsers",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "Users",
    pageSize: "MaxItems",
  },
  requestFields: {
    payload: awsQueryForm(
      ListUsersRequest,
      "ListUsers",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.PathPrefix),
              (_field) => [Fx.Tuple.make("PathPrefix", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxItems),
              (_field) => [Fx.Tuple.make("MaxItems", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListUsersRequest,
  output: awsQueryOutput(
    "ListUsers",
    ListUsersResponse.mapFields(
      Fx.Struct.evolve({
        Users: (field) =>
          Schema.Union([
            Schema.Struct({
              member: Schema.ArrayEnsure(
                field.value.mapFields(
                  Fx.Struct.evolve({
                    PermissionsBoundary: (field) =>
                      Schema.optionalKey(
                        Schema.Union([
                          Schema.Literal("").pipe(
                            Schema.decodeTo(
                              Schema.toType(field.schema),
                              Fx.SchemaTransformation.transform({
                                decode: () => ({}),
                                encode: () => "",
                              }),
                            ),
                          ),
                          field.schema,
                        ]),
                      ),
                    Tags: (field) =>
                      Schema.optionalKey(
                        Schema.Union([
                          Schema.Struct({
                            member: Schema.ArrayEnsure(field.schema.value),
                          }).pipe(
                            Schema.decodeTo(
                              Schema.toType(field.schema),
                              Fx.SchemaTransformation.transform({
                                decode: ({ member: content }) => content,
                                encode: (content) => ({
                                  member: content,
                                }),
                              }),
                            ),
                          ),
                          Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                            Schema.decodeTo(
                              Schema.Tuple([]),
                              Fx.SchemaTransformation.transform({
                                decode: () => [] as const,
                                encode: () => "",
                              }),
                            ),
                          ),
                        ]),
                      ),
                  }),
                ),
              ),
            }).pipe(
              Schema.decodeTo(
                Schema.toType(field),
                Fx.SchemaTransformation.transform({
                  decode: ({ member: content }) => content,
                  encode: (content) => ({
                    member: content,
                  }),
                }),
              ),
            ),
            Schema.Trim.check(Schema.isMaxLength(0)).pipe(
              Schema.decodeTo(
                Schema.Tuple([]),
                Fx.SchemaTransformation.transform({
                  decode: () => [] as const,
                  encode: () => "",
                }),
              ),
            ),
          ]),
        IsTruncated: (field) =>
          Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
      }),
    ),
  ),
  errors: [iamErrors.ServiceFailureException],
} as const;

const listVirtualMFADevicesOperation = {
  name: "ListVirtualMFADevices",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "VirtualMFADevices",
    pageSize: "MaxItems",
  },
  requestFields: {
    payload: awsQueryForm(
      ListVirtualMFADevicesRequest,
      "ListVirtualMFADevices",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.AssignmentStatus),
              (_field) => [Fx.Tuple.make("AssignmentStatus", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxItems),
              (_field) => [Fx.Tuple.make("MaxItems", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListVirtualMFADevicesRequest,
  output: awsQueryOutput(
    "ListVirtualMFADevices",
    ListVirtualMFADevicesResponse.mapFields(
      Fx.Struct.evolve({
        VirtualMFADevices: (field) =>
          Schema.Union([
            Schema.Struct({
              member: Schema.ArrayEnsure(
                field.value.mapFields(
                  Fx.Struct.evolve({
                    User: (field) =>
                      Schema.optionalKey(
                        field.schema.mapFields(
                          Fx.Struct.evolve({
                            PermissionsBoundary: (field) =>
                              Schema.optionalKey(
                                Schema.Union([
                                  Schema.Literal("").pipe(
                                    Schema.decodeTo(
                                      Schema.toType(field.schema),
                                      Fx.SchemaTransformation.transform({
                                        decode: () => ({}),
                                        encode: () => "",
                                      }),
                                    ),
                                  ),
                                  field.schema,
                                ]),
                              ),
                            Tags: (field) =>
                              Schema.optionalKey(
                                Schema.Union([
                                  Schema.Struct({
                                    member: Schema.ArrayEnsure(
                                      field.schema.value,
                                    ),
                                  }).pipe(
                                    Schema.decodeTo(
                                      Schema.toType(field.schema),
                                      Fx.SchemaTransformation.transform({
                                        decode: ({ member: content }) =>
                                          content,
                                        encode: (content) => ({
                                          member: content,
                                        }),
                                      }),
                                    ),
                                  ),
                                  Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                    Schema.decodeTo(
                                      Schema.Tuple([]),
                                      Fx.SchemaTransformation.transform({
                                        decode: () => [] as const,
                                        encode: () => "",
                                      }),
                                    ),
                                  ),
                                ]),
                              ),
                          }),
                        ),
                      ),
                    Tags: (field) =>
                      Schema.optionalKey(
                        Schema.Union([
                          Schema.Struct({
                            member: Schema.ArrayEnsure(field.schema.value),
                          }).pipe(
                            Schema.decodeTo(
                              Schema.toType(field.schema),
                              Fx.SchemaTransformation.transform({
                                decode: ({ member: content }) => content,
                                encode: (content) => ({
                                  member: content,
                                }),
                              }),
                            ),
                          ),
                          Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                            Schema.decodeTo(
                              Schema.Tuple([]),
                              Fx.SchemaTransformation.transform({
                                decode: () => [] as const,
                                encode: () => "",
                              }),
                            ),
                          ),
                        ]),
                      ),
                  }),
                ),
              ),
            }).pipe(
              Schema.decodeTo(
                Schema.toType(field),
                Fx.SchemaTransformation.transform({
                  decode: ({ member: content }) => content,
                  encode: (content) => ({
                    member: content,
                  }),
                }),
              ),
            ),
            Schema.Trim.check(Schema.isMaxLength(0)).pipe(
              Schema.decodeTo(
                Schema.Tuple([]),
                Fx.SchemaTransformation.transform({
                  decode: () => [] as const,
                  encode: () => "",
                }),
              ),
            ),
          ]),
        IsTruncated: (field) =>
          Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
      }),
    ),
  ),
  errors: [],
} as const;

const putAccountPropertiesOperation = {
  name: "PutAccountProperties",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      PutAccountPropertiesRequest,
      "PutAccountProperties",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          Fx.Array.flatMap(
            Fx.Record.toEntries(_value.Properties),
            (entry1, index1) =>
              Fx.Array.prepend(
                [
                  Fx.Tuple.make(
                    "Properties" +
                      "." +
                      "entry" +
                      "." +
                      (index1 + 1) +
                      "." +
                      "value",
                    String(entry1[1]),
                  ),
                ],
                Fx.Tuple.make(
                  "Properties" +
                    "." +
                    "entry" +
                    "." +
                    (index1 + 1) +
                    "." +
                    "key",
                  entry1[0],
                ),
              ),
          ),
        ]),
    ),
  },
  input: PutAccountPropertiesRequest,
  output: awsQueryOutput(
    "PutAccountProperties",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(PutAccountPropertiesResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      PutAccountPropertiesResponse,
    ]),
  ),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.InvalidInputException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const putGroupPolicyOperation = {
  name: "PutGroupPolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      PutGroupPolicyRequest,
      "PutGroupPolicy",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("GroupName", String(_value.GroupName))],
          [Fx.Tuple.make("PolicyName", String(_value.PolicyName))],
          [Fx.Tuple.make("PolicyDocument", String(_value.PolicyDocument))],
        ]),
    ),
  },
  input: PutGroupPolicyRequest,
  output: awsQueryEmptyOutput("PutGroupPolicy"),
  errors: [
    iamErrors.LimitExceededException,
    iamErrors.MalformedPolicyDocumentException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const putRolePermissionsBoundaryOperation = {
  name: "PutRolePermissionsBoundary",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      PutRolePermissionsBoundaryRequest,
      "PutRolePermissionsBoundary",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("RoleName", String(_value.RoleName))],
          [
            Fx.Tuple.make(
              "PermissionsBoundary",
              String(_value.PermissionsBoundary),
            ),
          ],
        ]),
    ),
  },
  input: PutRolePermissionsBoundaryRequest,
  output: awsQueryEmptyOutput("PutRolePermissionsBoundary"),
  errors: [
    iamErrors.InvalidInputException,
    iamErrors.NoSuchEntityException,
    iamErrors.PolicyNotAttachableException,
    iamErrors.ServiceFailureException,
    iamErrors.UnmodifiableEntityException,
  ],
} as const;

const putRolePolicyOperation = {
  name: "PutRolePolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      PutRolePolicyRequest,
      "PutRolePolicy",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("RoleName", String(_value.RoleName))],
          [Fx.Tuple.make("PolicyName", String(_value.PolicyName))],
          [Fx.Tuple.make("PolicyDocument", String(_value.PolicyDocument))],
        ]),
    ),
  },
  input: PutRolePolicyRequest,
  output: awsQueryEmptyOutput("PutRolePolicy"),
  errors: [
    iamErrors.LimitExceededException,
    iamErrors.MalformedPolicyDocumentException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
    iamErrors.UnmodifiableEntityException,
  ],
} as const;

const putUserPermissionsBoundaryOperation = {
  name: "PutUserPermissionsBoundary",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      PutUserPermissionsBoundaryRequest,
      "PutUserPermissionsBoundary",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("UserName", String(_value.UserName))],
          [
            Fx.Tuple.make(
              "PermissionsBoundary",
              String(_value.PermissionsBoundary),
            ),
          ],
        ]),
    ),
  },
  input: PutUserPermissionsBoundaryRequest,
  output: awsQueryEmptyOutput("PutUserPermissionsBoundary"),
  errors: [
    iamErrors.InvalidInputException,
    iamErrors.NoSuchEntityException,
    iamErrors.PolicyNotAttachableException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const putUserPolicyOperation = {
  name: "PutUserPolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      PutUserPolicyRequest,
      "PutUserPolicy",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("UserName", String(_value.UserName))],
          [Fx.Tuple.make("PolicyName", String(_value.PolicyName))],
          [Fx.Tuple.make("PolicyDocument", String(_value.PolicyDocument))],
        ]),
    ),
  },
  input: PutUserPolicyRequest,
  output: awsQueryEmptyOutput("PutUserPolicy"),
  errors: [
    iamErrors.LimitExceededException,
    iamErrors.MalformedPolicyDocumentException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const rejectDelegationRequestOperation = {
  name: "RejectDelegationRequest",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      RejectDelegationRequestRequest,
      "RejectDelegationRequest",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [
            Fx.Tuple.make(
              "DelegationRequestId",
              String(_value.DelegationRequestId),
            ),
          ],
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Notes), (_field) => [
              Fx.Tuple.make("Notes", String(_field)),
            ]),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: RejectDelegationRequestRequest,
  output: awsQueryEmptyOutput("RejectDelegationRequest"),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.InvalidInputException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const removeClientIDFromOpenIDConnectProviderOperation = {
  name: "RemoveClientIDFromOpenIDConnectProvider",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      RemoveClientIDFromOpenIDConnectProviderRequest,
      "RemoveClientIDFromOpenIDConnectProvider",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [
            Fx.Tuple.make(
              "OpenIDConnectProviderArn",
              String(_value.OpenIDConnectProviderArn),
            ),
          ],
          [Fx.Tuple.make("ClientID", String(_value.ClientID))],
        ]),
    ),
  },
  input: RemoveClientIDFromOpenIDConnectProviderRequest,
  output: awsQueryEmptyOutput("RemoveClientIDFromOpenIDConnectProvider"),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.InvalidInputException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const removeRoleFromInstanceProfileOperation = {
  name: "RemoveRoleFromInstanceProfile",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      RemoveRoleFromInstanceProfileRequest,
      "RemoveRoleFromInstanceProfile",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [
            Fx.Tuple.make(
              "InstanceProfileName",
              String(_value.InstanceProfileName),
            ),
          ],
          [Fx.Tuple.make("RoleName", String(_value.RoleName))],
        ]),
    ),
  },
  input: RemoveRoleFromInstanceProfileRequest,
  output: awsQueryEmptyOutput("RemoveRoleFromInstanceProfile"),
  errors: [
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
    iamErrors.UnmodifiableEntityException,
  ],
} as const;

const removeUserFromGroupOperation = {
  name: "RemoveUserFromGroup",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      RemoveUserFromGroupRequest,
      "RemoveUserFromGroup",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("GroupName", String(_value.GroupName))],
          [Fx.Tuple.make("UserName", String(_value.UserName))],
        ]),
    ),
  },
  input: RemoveUserFromGroupRequest,
  output: awsQueryEmptyOutput("RemoveUserFromGroup"),
  errors: [
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const resetServiceSpecificCredentialOperation = {
  name: "ResetServiceSpecificCredential",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      ResetServiceSpecificCredentialRequest,
      "ResetServiceSpecificCredential",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.UserName),
              (_field) => [Fx.Tuple.make("UserName", String(_field))],
            ),
            Fx.Array.empty,
          ),
          [
            Fx.Tuple.make(
              "ServiceSpecificCredentialId",
              String(_value.ServiceSpecificCredentialId),
            ),
          ],
        ]),
    ),
  },
  input: ResetServiceSpecificCredentialRequest,
  output: awsQueryOutput(
    "ResetServiceSpecificCredential",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(ResetServiceSpecificCredentialResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      ResetServiceSpecificCredentialResponse,
    ]),
  ),
  errors: [iamErrors.NoSuchEntityException],
} as const;

const resyncMFADeviceOperation = {
  name: "ResyncMFADevice",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      ResyncMFADeviceRequest,
      "ResyncMFADevice",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("UserName", String(_value.UserName))],
          [Fx.Tuple.make("SerialNumber", String(_value.SerialNumber))],
          [
            Fx.Tuple.make(
              "AuthenticationCode1",
              String(_value.AuthenticationCode1),
            ),
          ],
          [
            Fx.Tuple.make(
              "AuthenticationCode2",
              String(_value.AuthenticationCode2),
            ),
          ],
        ]),
    ),
  },
  input: ResyncMFADeviceRequest,
  output: awsQueryEmptyOutput("ResyncMFADevice"),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.InvalidAuthenticationCodeException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const sendDelegationTokenOperation = {
  name: "SendDelegationToken",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      SendDelegationTokenRequest,
      "SendDelegationToken",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [
            Fx.Tuple.make(
              "DelegationRequestId",
              String(_value.DelegationRequestId),
            ),
          ],
        ]),
    ),
  },
  input: SendDelegationTokenRequest,
  output: awsQueryEmptyOutput("SendDelegationToken"),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.InvalidInputException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const setDefaultPolicyVersionOperation = {
  name: "SetDefaultPolicyVersion",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      SetDefaultPolicyVersionRequest,
      "SetDefaultPolicyVersion",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("PolicyArn", String(_value.PolicyArn))],
          [Fx.Tuple.make("VersionId", String(_value.VersionId))],
        ]),
    ),
  },
  input: SetDefaultPolicyVersionRequest,
  output: awsQueryEmptyOutput("SetDefaultPolicyVersion"),
  errors: [
    iamErrors.InvalidInputException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const setSecurityTokenServicePreferencesOperation = {
  name: "SetSecurityTokenServicePreferences",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      SetSecurityTokenServicePreferencesRequest,
      "SetSecurityTokenServicePreferences",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [
            Fx.Tuple.make(
              "GlobalEndpointTokenVersion",
              String(_value.GlobalEndpointTokenVersion),
            ),
          ],
        ]),
    ),
  },
  input: SetSecurityTokenServicePreferencesRequest,
  output: awsQueryEmptyOutput("SetSecurityTokenServicePreferences"),
  errors: [iamErrors.ServiceFailureException],
} as const;

const simulateCustomPolicyOperation = {
  name: "SimulateCustomPolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "EvaluationResults",
    pageSize: "MaxItems",
  },
  requestFields: {
    payload: awsQueryForm(
      SimulateCustomPolicyRequest,
      "SimulateCustomPolicy",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          Fx.Array.match(_value.PolicyInputList, {
            onEmpty: () => [Fx.Tuple.make("PolicyInputList", "")],
            onNonEmpty: (items) =>
              Fx.Array.flatMap(items, (_item1, index1) => [
                Fx.Tuple.make(
                  "PolicyInputList" + "." + "member" + "." + (index1 + 1),
                  String(_item1),
                ),
              ]),
          }),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(
                _value.PermissionsBoundaryPolicyInputList,
              ),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [
                    Fx.Tuple.make("PermissionsBoundaryPolicyInputList", ""),
                  ],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) => [
                      Fx.Tuple.make(
                        "PermissionsBoundaryPolicyInputList" +
                          "." +
                          "member" +
                          "." +
                          (index1 + 1),
                        String(_item1),
                      ),
                    ]),
                }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(
                _value.OrderedOrganizationPolicyInputList,
              ),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [
                    Fx.Tuple.make("OrderedOrganizationPolicyInputList", ""),
                  ],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) =>
                      Fx.Array.flatten([
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(
                              _item1.ServiceControlPolicyInputList,
                            ),
                            (_field) =>
                              Fx.Array.match(_field, {
                                onEmpty: () => [
                                  Fx.Tuple.make(
                                    "OrderedOrganizationPolicyInputList" +
                                      "." +
                                      "member" +
                                      "." +
                                      (index1 + 1) +
                                      "." +
                                      "ServiceControlPolicyInputList",
                                    "",
                                  ),
                                ],
                                onNonEmpty: (items) =>
                                  Fx.Array.flatMap(items, (_item3, index3) => [
                                    Fx.Tuple.make(
                                      "OrderedOrganizationPolicyInputList" +
                                        "." +
                                        "member" +
                                        "." +
                                        (index1 + 1) +
                                        "." +
                                        "ServiceControlPolicyInputList" +
                                        "." +
                                        "member" +
                                        "." +
                                        (index3 + 1),
                                      String(_item3),
                                    ),
                                  ]),
                              }),
                          ),
                          Fx.Array.empty,
                        ),
                      ]),
                    ),
                }),
            ),
            Fx.Array.empty,
          ),
          Fx.Array.match(_value.ActionNames, {
            onEmpty: () => [Fx.Tuple.make("ActionNames", "")],
            onNonEmpty: (items) =>
              Fx.Array.flatMap(items, (_item1, index1) => [
                Fx.Tuple.make(
                  "ActionNames" + "." + "member" + "." + (index1 + 1),
                  String(_item1),
                ),
              ]),
          }),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.ResourceArns),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [Fx.Tuple.make("ResourceArns", "")],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) => [
                      Fx.Tuple.make(
                        "ResourceArns" + "." + "member" + "." + (index1 + 1),
                        String(_item1),
                      ),
                    ]),
                }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.ResourcePolicy),
              (_field) => [Fx.Tuple.make("ResourcePolicy", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.ResourceOwner),
              (_field) => [Fx.Tuple.make("ResourceOwner", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.CallerArn),
              (_field) => [Fx.Tuple.make("CallerArn", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.ContextEntries),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [Fx.Tuple.make("ContextEntries", "")],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) =>
                      Fx.Array.flatten([
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_item1.ContextKeyName),
                            (_field) => [
                              Fx.Tuple.make(
                                "ContextEntries" +
                                  "." +
                                  "member" +
                                  "." +
                                  (index1 + 1) +
                                  "." +
                                  "ContextKeyName",
                                String(_field),
                              ),
                            ],
                          ),
                          Fx.Array.empty,
                        ),
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_item1.ContextKeyValues),
                            (_field) =>
                              Fx.Array.match(_field, {
                                onEmpty: () => [
                                  Fx.Tuple.make(
                                    "ContextEntries" +
                                      "." +
                                      "member" +
                                      "." +
                                      (index1 + 1) +
                                      "." +
                                      "ContextKeyValues",
                                    "",
                                  ),
                                ],
                                onNonEmpty: (items) =>
                                  Fx.Array.flatMap(items, (_item3, index3) => [
                                    Fx.Tuple.make(
                                      "ContextEntries" +
                                        "." +
                                        "member" +
                                        "." +
                                        (index1 + 1) +
                                        "." +
                                        "ContextKeyValues" +
                                        "." +
                                        "member" +
                                        "." +
                                        (index3 + 1),
                                      String(_item3),
                                    ),
                                  ]),
                              }),
                          ),
                          Fx.Array.empty,
                        ),
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_item1.ContextKeyType),
                            (_field) => [
                              Fx.Tuple.make(
                                "ContextEntries" +
                                  "." +
                                  "member" +
                                  "." +
                                  (index1 + 1) +
                                  "." +
                                  "ContextKeyType",
                                String(_field),
                              ),
                            ],
                          ),
                          Fx.Array.empty,
                        ),
                      ]),
                    ),
                }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.ResourceHandlingOption),
              (_field) => [
                Fx.Tuple.make("ResourceHandlingOption", String(_field)),
              ],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxItems),
              (_field) => [Fx.Tuple.make("MaxItems", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: SimulateCustomPolicyRequest,
  output: awsQueryOutput(
    "SimulateCustomPolicy",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(SimulatePolicyResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      SimulatePolicyResponse.mapFields(
        Fx.Struct.evolve({
          EvaluationResults: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    field.schema.value.mapFields(
                      Fx.Struct.evolve({
                        MatchedStatements: (field) =>
                          Schema.optionalKey(
                            Schema.Union([
                              Schema.Struct({
                                member: Schema.ArrayEnsure(
                                  Schema.Union([
                                    Schema.Literal("").pipe(
                                      Schema.decodeTo(
                                        Schema.toType(field.schema.value),
                                        Fx.SchemaTransformation.transform({
                                          decode: () => ({}),
                                          encode: () => "",
                                        }),
                                      ),
                                    ),
                                    field.schema.value.mapFields(
                                      Fx.Struct.evolve({
                                        StartPosition: (field) =>
                                          Schema.optionalKey(
                                            Schema.Union([
                                              Schema.Literal("").pipe(
                                                Schema.decodeTo(
                                                  Schema.toType(field.schema),
                                                  Fx.SchemaTransformation.transform(
                                                    {
                                                      decode: () => ({}),
                                                      encode: () => "",
                                                    },
                                                  ),
                                                ),
                                              ),
                                              field.schema.mapFields(
                                                Fx.Struct.evolve({
                                                  Line: (field) =>
                                                    Schema.optionalKey(
                                                      Schema.toCodecStringTree(
                                                        field.schema,
                                                      ),
                                                    ),
                                                  Column: (field) =>
                                                    Schema.optionalKey(
                                                      Schema.toCodecStringTree(
                                                        field.schema,
                                                      ),
                                                    ),
                                                }),
                                              ),
                                            ]),
                                          ),
                                        EndPosition: (field) =>
                                          Schema.optionalKey(
                                            Schema.Union([
                                              Schema.Literal("").pipe(
                                                Schema.decodeTo(
                                                  Schema.toType(field.schema),
                                                  Fx.SchemaTransformation.transform(
                                                    {
                                                      decode: () => ({}),
                                                      encode: () => "",
                                                    },
                                                  ),
                                                ),
                                              ),
                                              field.schema.mapFields(
                                                Fx.Struct.evolve({
                                                  Line: (field) =>
                                                    Schema.optionalKey(
                                                      Schema.toCodecStringTree(
                                                        field.schema,
                                                      ),
                                                    ),
                                                  Column: (field) =>
                                                    Schema.optionalKey(
                                                      Schema.toCodecStringTree(
                                                        field.schema,
                                                      ),
                                                    ),
                                                }),
                                              ),
                                            ]),
                                          ),
                                      }),
                                    ),
                                  ]),
                                ),
                              }).pipe(
                                Schema.decodeTo(
                                  Schema.toType(field.schema),
                                  Fx.SchemaTransformation.transform({
                                    decode: ({ member: content }) => content,
                                    encode: (content) => ({
                                      member: content,
                                    }),
                                  }),
                                ),
                              ),
                              Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                Schema.decodeTo(
                                  Schema.Tuple([]),
                                  Fx.SchemaTransformation.transform({
                                    decode: () => [] as const,
                                    encode: () => "",
                                  }),
                                ),
                              ),
                            ]),
                          ),
                        MissingContextValues: (field) =>
                          Schema.optionalKey(
                            Schema.Union([
                              Schema.Struct({
                                member: Schema.ArrayEnsure(field.schema.value),
                              }).pipe(
                                Schema.decodeTo(
                                  Schema.toType(field.schema),
                                  Fx.SchemaTransformation.transform({
                                    decode: ({ member: content }) => content,
                                    encode: (content) => ({
                                      member: content,
                                    }),
                                  }),
                                ),
                              ),
                              Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                Schema.decodeTo(
                                  Schema.Tuple([]),
                                  Fx.SchemaTransformation.transform({
                                    decode: () => [] as const,
                                    encode: () => "",
                                  }),
                                ),
                              ),
                            ]),
                          ),
                        OrganizationsDecisionDetail: (field) =>
                          Schema.optionalKey(
                            Schema.Union([
                              Schema.Literal("").pipe(
                                Schema.decodeTo(
                                  Schema.toType(field.schema),
                                  Fx.SchemaTransformation.transform({
                                    decode: () => ({}),
                                    encode: () => "",
                                  }),
                                ),
                              ),
                              field.schema.mapFields(
                                Fx.Struct.evolve({
                                  AllowedByOrganizations: (field) =>
                                    Schema.optionalKey(
                                      Schema.toCodecStringTree(field.schema),
                                    ),
                                }),
                              ),
                            ]),
                          ),
                        PermissionsBoundaryDecisionDetail: (field) =>
                          Schema.optionalKey(
                            Schema.Union([
                              Schema.Literal("").pipe(
                                Schema.decodeTo(
                                  Schema.toType(field.schema),
                                  Fx.SchemaTransformation.transform({
                                    decode: () => ({}),
                                    encode: () => "",
                                  }),
                                ),
                              ),
                              field.schema.mapFields(
                                Fx.Struct.evolve({
                                  AllowedByPermissionsBoundary: (field) =>
                                    Schema.optionalKey(
                                      Schema.toCodecStringTree(field.schema),
                                    ),
                                }),
                              ),
                            ]),
                          ),
                        EvalDecisionDetails: (field) =>
                          Schema.optionalKey(
                            Schema.Struct({
                              entry: Schema.ArrayEnsure(
                                Schema.Struct({
                                  key: field.schema.key,
                                  value: field.schema.value,
                                }),
                              ).pipe(
                                Schema.decodeTo(
                                  Schema.toType(field.schema),
                                  Fx.SchemaTransformation.transform({
                                    decode: (rows) =>
                                      Fx.Record.fromEntries(
                                        Fx.Array.map(rows, (row) =>
                                          Fx.Tuple.make(row.key, row.value),
                                        ),
                                      ),
                                    encode: (value) =>
                                      Fx.Array.map(
                                        Fx.Record.toEntries(value),
                                        (pair) => ({
                                          key: pair[0],
                                          value: pair[1],
                                        }),
                                      ),
                                  }),
                                ),
                              ),
                            }).pipe(
                              Schema.decodeTo(
                                Schema.toType(field.schema),
                                Fx.SchemaTransformation.transform({
                                  decode: ({ entry: content }) => content,
                                  encode: (content) => ({
                                    entry: content,
                                  }),
                                }),
                              ),
                            ),
                          ),
                        ResourceSpecificResults: (field) =>
                          Schema.optionalKey(
                            Schema.Union([
                              Schema.Struct({
                                member: Schema.ArrayEnsure(
                                  field.schema.value.mapFields(
                                    Fx.Struct.evolve({
                                      MatchedStatements: (field) =>
                                        Schema.optionalKey(
                                          Schema.Union([
                                            Schema.Struct({
                                              member: Schema.ArrayEnsure(
                                                Schema.Union([
                                                  Schema.Literal("").pipe(
                                                    Schema.decodeTo(
                                                      Schema.toType(
                                                        field.schema.value,
                                                      ),
                                                      Fx.SchemaTransformation.transform(
                                                        {
                                                          decode: () => ({}),
                                                          encode: () => "",
                                                        },
                                                      ),
                                                    ),
                                                  ),
                                                  field.schema.value.mapFields(
                                                    Fx.Struct.evolve({
                                                      StartPosition: (field) =>
                                                        Schema.optionalKey(
                                                          Schema.Union([
                                                            Schema.Literal(
                                                              "",
                                                            ).pipe(
                                                              Schema.decodeTo(
                                                                Schema.toType(
                                                                  field.schema,
                                                                ),
                                                                Fx.SchemaTransformation.transform(
                                                                  {
                                                                    decode:
                                                                      () => ({}),
                                                                    encode:
                                                                      () => "",
                                                                  },
                                                                ),
                                                              ),
                                                            ),
                                                            field.schema.mapFields(
                                                              Fx.Struct.evolve({
                                                                Line: (field) =>
                                                                  Schema.optionalKey(
                                                                    Schema.toCodecStringTree(
                                                                      field.schema,
                                                                    ),
                                                                  ),
                                                                Column: (
                                                                  field,
                                                                ) =>
                                                                  Schema.optionalKey(
                                                                    Schema.toCodecStringTree(
                                                                      field.schema,
                                                                    ),
                                                                  ),
                                                              }),
                                                            ),
                                                          ]),
                                                        ),
                                                      EndPosition: (field) =>
                                                        Schema.optionalKey(
                                                          Schema.Union([
                                                            Schema.Literal(
                                                              "",
                                                            ).pipe(
                                                              Schema.decodeTo(
                                                                Schema.toType(
                                                                  field.schema,
                                                                ),
                                                                Fx.SchemaTransformation.transform(
                                                                  {
                                                                    decode:
                                                                      () => ({}),
                                                                    encode:
                                                                      () => "",
                                                                  },
                                                                ),
                                                              ),
                                                            ),
                                                            field.schema.mapFields(
                                                              Fx.Struct.evolve({
                                                                Line: (field) =>
                                                                  Schema.optionalKey(
                                                                    Schema.toCodecStringTree(
                                                                      field.schema,
                                                                    ),
                                                                  ),
                                                                Column: (
                                                                  field,
                                                                ) =>
                                                                  Schema.optionalKey(
                                                                    Schema.toCodecStringTree(
                                                                      field.schema,
                                                                    ),
                                                                  ),
                                                              }),
                                                            ),
                                                          ]),
                                                        ),
                                                    }),
                                                  ),
                                                ]),
                                              ),
                                            }).pipe(
                                              Schema.decodeTo(
                                                Schema.toType(field.schema),
                                                Fx.SchemaTransformation.transform(
                                                  {
                                                    decode: ({
                                                      member: content,
                                                    }) => content,
                                                    encode: (content) => ({
                                                      member: content,
                                                    }),
                                                  },
                                                ),
                                              ),
                                            ),
                                            Schema.Trim.check(
                                              Schema.isMaxLength(0),
                                            ).pipe(
                                              Schema.decodeTo(
                                                Schema.Tuple([]),
                                                Fx.SchemaTransformation.transform(
                                                  {
                                                    decode: () => [] as const,
                                                    encode: () => "",
                                                  },
                                                ),
                                              ),
                                            ),
                                          ]),
                                        ),
                                      MissingContextValues: (field) =>
                                        Schema.optionalKey(
                                          Schema.Union([
                                            Schema.Struct({
                                              member: Schema.ArrayEnsure(
                                                field.schema.value,
                                              ),
                                            }).pipe(
                                              Schema.decodeTo(
                                                Schema.toType(field.schema),
                                                Fx.SchemaTransformation.transform(
                                                  {
                                                    decode: ({
                                                      member: content,
                                                    }) => content,
                                                    encode: (content) => ({
                                                      member: content,
                                                    }),
                                                  },
                                                ),
                                              ),
                                            ),
                                            Schema.Trim.check(
                                              Schema.isMaxLength(0),
                                            ).pipe(
                                              Schema.decodeTo(
                                                Schema.Tuple([]),
                                                Fx.SchemaTransformation.transform(
                                                  {
                                                    decode: () => [] as const,
                                                    encode: () => "",
                                                  },
                                                ),
                                              ),
                                            ),
                                          ]),
                                        ),
                                      EvalDecisionDetails: (field) =>
                                        Schema.optionalKey(
                                          Schema.Struct({
                                            entry: Schema.ArrayEnsure(
                                              Schema.Struct({
                                                key: field.schema.key,
                                                value: field.schema.value,
                                              }),
                                            ).pipe(
                                              Schema.decodeTo(
                                                Schema.toType(field.schema),
                                                Fx.SchemaTransformation.transform(
                                                  {
                                                    decode: (rows) =>
                                                      Fx.Record.fromEntries(
                                                        Fx.Array.map(
                                                          rows,
                                                          (row) =>
                                                            Fx.Tuple.make(
                                                              row.key,
                                                              row.value,
                                                            ),
                                                        ),
                                                      ),
                                                    encode: (value) =>
                                                      Fx.Array.map(
                                                        Fx.Record.toEntries(
                                                          value,
                                                        ),
                                                        (pair) => ({
                                                          key: pair[0],
                                                          value: pair[1],
                                                        }),
                                                      ),
                                                  },
                                                ),
                                              ),
                                            ),
                                          }).pipe(
                                            Schema.decodeTo(
                                              Schema.toType(field.schema),
                                              Fx.SchemaTransformation.transform(
                                                {
                                                  decode: ({
                                                    entry: content,
                                                  }) => content,
                                                  encode: (content) => ({
                                                    entry: content,
                                                  }),
                                                },
                                              ),
                                            ),
                                          ),
                                        ),
                                      PermissionsBoundaryDecisionDetail: (
                                        field,
                                      ) =>
                                        Schema.optionalKey(
                                          Schema.Union([
                                            Schema.Literal("").pipe(
                                              Schema.decodeTo(
                                                Schema.toType(field.schema),
                                                Fx.SchemaTransformation.transform(
                                                  {
                                                    decode: () => ({}),
                                                    encode: () => "",
                                                  },
                                                ),
                                              ),
                                            ),
                                            field.schema.mapFields(
                                              Fx.Struct.evolve({
                                                AllowedByPermissionsBoundary: (
                                                  field,
                                                ) =>
                                                  Schema.optionalKey(
                                                    Schema.toCodecStringTree(
                                                      field.schema,
                                                    ),
                                                  ),
                                              }),
                                            ),
                                          ]),
                                        ),
                                    }),
                                  ),
                                ),
                              }).pipe(
                                Schema.decodeTo(
                                  Schema.toType(field.schema),
                                  Fx.SchemaTransformation.transform({
                                    decode: ({ member: content }) => content,
                                    encode: (content) => ({
                                      member: content,
                                    }),
                                  }),
                                ),
                              ),
                              Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                Schema.decodeTo(
                                  Schema.Tuple([]),
                                  Fx.SchemaTransformation.transform({
                                    decode: () => [] as const,
                                    encode: () => "",
                                  }),
                                ),
                              ),
                            ]),
                          ),
                      }),
                    ),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
          IsTruncated: (field) =>
            Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
        }),
      ),
    ]),
  ),
  errors: [
    iamErrors.InvalidInputException,
    iamErrors.PolicyEvaluationException,
  ],
} as const;

const simulatePrincipalPolicyOperation = {
  name: "SimulatePrincipalPolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "EvaluationResults",
    pageSize: "MaxItems",
  },
  requestFields: {
    payload: awsQueryForm(
      SimulatePrincipalPolicyRequest,
      "SimulatePrincipalPolicy",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("PolicySourceArn", String(_value.PolicySourceArn))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.PolicyInputList),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [Fx.Tuple.make("PolicyInputList", "")],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) => [
                      Fx.Tuple.make(
                        "PolicyInputList" + "." + "member" + "." + (index1 + 1),
                        String(_item1),
                      ),
                    ]),
                }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(
                _value.PermissionsBoundaryPolicyInputList,
              ),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [
                    Fx.Tuple.make("PermissionsBoundaryPolicyInputList", ""),
                  ],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) => [
                      Fx.Tuple.make(
                        "PermissionsBoundaryPolicyInputList" +
                          "." +
                          "member" +
                          "." +
                          (index1 + 1),
                        String(_item1),
                      ),
                    ]),
                }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.PolicyExclusionList),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [Fx.Tuple.make("PolicyExclusionList", "")],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) =>
                      Fx.Match.value(_item1).pipe(
                        Fx.Match.when({ PolicyType: Fx.Match.any }, (variant) =>
                          Fx.Array.flatten([
                            [
                              Fx.Tuple.make(
                                "PolicyExclusionList" +
                                  "." +
                                  "member" +
                                  "." +
                                  (index1 + 1) +
                                  "." +
                                  "PolicyType",
                                String(variant.PolicyType),
                              ),
                            ],
                          ]),
                        ),
                        Fx.Match.when({ PolicyArn: Fx.Match.any }, (variant) =>
                          Fx.Array.flatten([
                            [
                              Fx.Tuple.make(
                                "PolicyExclusionList" +
                                  "." +
                                  "member" +
                                  "." +
                                  (index1 + 1) +
                                  "." +
                                  "PolicyArn",
                                String(variant.PolicyArn),
                              ),
                            ],
                          ]),
                        ),
                        Fx.Match.when(
                          { InlinePolicyIdentifier: Fx.Match.any },
                          (variant) =>
                            Fx.Array.flatten([
                              Fx.Array.flatten([
                                [
                                  Fx.Tuple.make(
                                    "PolicyExclusionList" +
                                      "." +
                                      "member" +
                                      "." +
                                      (index1 + 1) +
                                      "." +
                                      "InlinePolicyIdentifier" +
                                      "." +
                                      "PolicyName",
                                    String(
                                      variant.InlinePolicyIdentifier.PolicyName,
                                    ),
                                  ),
                                ],
                                [
                                  Fx.Tuple.make(
                                    "PolicyExclusionList" +
                                      "." +
                                      "member" +
                                      "." +
                                      (index1 + 1) +
                                      "." +
                                      "InlinePolicyIdentifier" +
                                      "." +
                                      "AttachmentType",
                                    String(
                                      variant.InlinePolicyIdentifier
                                        .AttachmentType,
                                    ),
                                  ),
                                ],
                                [
                                  Fx.Tuple.make(
                                    "PolicyExclusionList" +
                                      "." +
                                      "member" +
                                      "." +
                                      (index1 + 1) +
                                      "." +
                                      "InlinePolicyIdentifier" +
                                      "." +
                                      "AttachmentName",
                                    String(
                                      variant.InlinePolicyIdentifier
                                        .AttachmentName,
                                    ),
                                  ),
                                ],
                              ]),
                            ]),
                        ),
                        Fx.Match.exhaustive,
                      ),
                    ),
                }),
            ),
            Fx.Array.empty,
          ),
          Fx.Array.match(_value.ActionNames, {
            onEmpty: () => [Fx.Tuple.make("ActionNames", "")],
            onNonEmpty: (items) =>
              Fx.Array.flatMap(items, (_item1, index1) => [
                Fx.Tuple.make(
                  "ActionNames" + "." + "member" + "." + (index1 + 1),
                  String(_item1),
                ),
              ]),
          }),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.ResourceArns),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [Fx.Tuple.make("ResourceArns", "")],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) => [
                      Fx.Tuple.make(
                        "ResourceArns" + "." + "member" + "." + (index1 + 1),
                        String(_item1),
                      ),
                    ]),
                }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.ResourcePolicy),
              (_field) => [Fx.Tuple.make("ResourcePolicy", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.ResourceOwner),
              (_field) => [Fx.Tuple.make("ResourceOwner", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.CallerArn),
              (_field) => [Fx.Tuple.make("CallerArn", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.ContextEntries),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [Fx.Tuple.make("ContextEntries", "")],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) =>
                      Fx.Array.flatten([
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_item1.ContextKeyName),
                            (_field) => [
                              Fx.Tuple.make(
                                "ContextEntries" +
                                  "." +
                                  "member" +
                                  "." +
                                  (index1 + 1) +
                                  "." +
                                  "ContextKeyName",
                                String(_field),
                              ),
                            ],
                          ),
                          Fx.Array.empty,
                        ),
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_item1.ContextKeyValues),
                            (_field) =>
                              Fx.Array.match(_field, {
                                onEmpty: () => [
                                  Fx.Tuple.make(
                                    "ContextEntries" +
                                      "." +
                                      "member" +
                                      "." +
                                      (index1 + 1) +
                                      "." +
                                      "ContextKeyValues",
                                    "",
                                  ),
                                ],
                                onNonEmpty: (items) =>
                                  Fx.Array.flatMap(items, (_item3, index3) => [
                                    Fx.Tuple.make(
                                      "ContextEntries" +
                                        "." +
                                        "member" +
                                        "." +
                                        (index1 + 1) +
                                        "." +
                                        "ContextKeyValues" +
                                        "." +
                                        "member" +
                                        "." +
                                        (index3 + 1),
                                      String(_item3),
                                    ),
                                  ]),
                              }),
                          ),
                          Fx.Array.empty,
                        ),
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_item1.ContextKeyType),
                            (_field) => [
                              Fx.Tuple.make(
                                "ContextEntries" +
                                  "." +
                                  "member" +
                                  "." +
                                  (index1 + 1) +
                                  "." +
                                  "ContextKeyType",
                                String(_field),
                              ),
                            ],
                          ),
                          Fx.Array.empty,
                        ),
                      ]),
                    ),
                }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.ResourceHandlingOption),
              (_field) => [
                Fx.Tuple.make("ResourceHandlingOption", String(_field)),
              ],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxItems),
              (_field) => [Fx.Tuple.make("MaxItems", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: SimulatePrincipalPolicyRequest,
  output: awsQueryOutput(
    "SimulatePrincipalPolicy",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(SimulatePolicyResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      SimulatePolicyResponse.mapFields(
        Fx.Struct.evolve({
          EvaluationResults: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    field.schema.value.mapFields(
                      Fx.Struct.evolve({
                        MatchedStatements: (field) =>
                          Schema.optionalKey(
                            Schema.Union([
                              Schema.Struct({
                                member: Schema.ArrayEnsure(
                                  Schema.Union([
                                    Schema.Literal("").pipe(
                                      Schema.decodeTo(
                                        Schema.toType(field.schema.value),
                                        Fx.SchemaTransformation.transform({
                                          decode: () => ({}),
                                          encode: () => "",
                                        }),
                                      ),
                                    ),
                                    field.schema.value.mapFields(
                                      Fx.Struct.evolve({
                                        StartPosition: (field) =>
                                          Schema.optionalKey(
                                            Schema.Union([
                                              Schema.Literal("").pipe(
                                                Schema.decodeTo(
                                                  Schema.toType(field.schema),
                                                  Fx.SchemaTransformation.transform(
                                                    {
                                                      decode: () => ({}),
                                                      encode: () => "",
                                                    },
                                                  ),
                                                ),
                                              ),
                                              field.schema.mapFields(
                                                Fx.Struct.evolve({
                                                  Line: (field) =>
                                                    Schema.optionalKey(
                                                      Schema.toCodecStringTree(
                                                        field.schema,
                                                      ),
                                                    ),
                                                  Column: (field) =>
                                                    Schema.optionalKey(
                                                      Schema.toCodecStringTree(
                                                        field.schema,
                                                      ),
                                                    ),
                                                }),
                                              ),
                                            ]),
                                          ),
                                        EndPosition: (field) =>
                                          Schema.optionalKey(
                                            Schema.Union([
                                              Schema.Literal("").pipe(
                                                Schema.decodeTo(
                                                  Schema.toType(field.schema),
                                                  Fx.SchemaTransformation.transform(
                                                    {
                                                      decode: () => ({}),
                                                      encode: () => "",
                                                    },
                                                  ),
                                                ),
                                              ),
                                              field.schema.mapFields(
                                                Fx.Struct.evolve({
                                                  Line: (field) =>
                                                    Schema.optionalKey(
                                                      Schema.toCodecStringTree(
                                                        field.schema,
                                                      ),
                                                    ),
                                                  Column: (field) =>
                                                    Schema.optionalKey(
                                                      Schema.toCodecStringTree(
                                                        field.schema,
                                                      ),
                                                    ),
                                                }),
                                              ),
                                            ]),
                                          ),
                                      }),
                                    ),
                                  ]),
                                ),
                              }).pipe(
                                Schema.decodeTo(
                                  Schema.toType(field.schema),
                                  Fx.SchemaTransformation.transform({
                                    decode: ({ member: content }) => content,
                                    encode: (content) => ({
                                      member: content,
                                    }),
                                  }),
                                ),
                              ),
                              Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                Schema.decodeTo(
                                  Schema.Tuple([]),
                                  Fx.SchemaTransformation.transform({
                                    decode: () => [] as const,
                                    encode: () => "",
                                  }),
                                ),
                              ),
                            ]),
                          ),
                        MissingContextValues: (field) =>
                          Schema.optionalKey(
                            Schema.Union([
                              Schema.Struct({
                                member: Schema.ArrayEnsure(field.schema.value),
                              }).pipe(
                                Schema.decodeTo(
                                  Schema.toType(field.schema),
                                  Fx.SchemaTransformation.transform({
                                    decode: ({ member: content }) => content,
                                    encode: (content) => ({
                                      member: content,
                                    }),
                                  }),
                                ),
                              ),
                              Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                Schema.decodeTo(
                                  Schema.Tuple([]),
                                  Fx.SchemaTransformation.transform({
                                    decode: () => [] as const,
                                    encode: () => "",
                                  }),
                                ),
                              ),
                            ]),
                          ),
                        OrganizationsDecisionDetail: (field) =>
                          Schema.optionalKey(
                            Schema.Union([
                              Schema.Literal("").pipe(
                                Schema.decodeTo(
                                  Schema.toType(field.schema),
                                  Fx.SchemaTransformation.transform({
                                    decode: () => ({}),
                                    encode: () => "",
                                  }),
                                ),
                              ),
                              field.schema.mapFields(
                                Fx.Struct.evolve({
                                  AllowedByOrganizations: (field) =>
                                    Schema.optionalKey(
                                      Schema.toCodecStringTree(field.schema),
                                    ),
                                }),
                              ),
                            ]),
                          ),
                        PermissionsBoundaryDecisionDetail: (field) =>
                          Schema.optionalKey(
                            Schema.Union([
                              Schema.Literal("").pipe(
                                Schema.decodeTo(
                                  Schema.toType(field.schema),
                                  Fx.SchemaTransformation.transform({
                                    decode: () => ({}),
                                    encode: () => "",
                                  }),
                                ),
                              ),
                              field.schema.mapFields(
                                Fx.Struct.evolve({
                                  AllowedByPermissionsBoundary: (field) =>
                                    Schema.optionalKey(
                                      Schema.toCodecStringTree(field.schema),
                                    ),
                                }),
                              ),
                            ]),
                          ),
                        EvalDecisionDetails: (field) =>
                          Schema.optionalKey(
                            Schema.Struct({
                              entry: Schema.ArrayEnsure(
                                Schema.Struct({
                                  key: field.schema.key,
                                  value: field.schema.value,
                                }),
                              ).pipe(
                                Schema.decodeTo(
                                  Schema.toType(field.schema),
                                  Fx.SchemaTransformation.transform({
                                    decode: (rows) =>
                                      Fx.Record.fromEntries(
                                        Fx.Array.map(rows, (row) =>
                                          Fx.Tuple.make(row.key, row.value),
                                        ),
                                      ),
                                    encode: (value) =>
                                      Fx.Array.map(
                                        Fx.Record.toEntries(value),
                                        (pair) => ({
                                          key: pair[0],
                                          value: pair[1],
                                        }),
                                      ),
                                  }),
                                ),
                              ),
                            }).pipe(
                              Schema.decodeTo(
                                Schema.toType(field.schema),
                                Fx.SchemaTransformation.transform({
                                  decode: ({ entry: content }) => content,
                                  encode: (content) => ({
                                    entry: content,
                                  }),
                                }),
                              ),
                            ),
                          ),
                        ResourceSpecificResults: (field) =>
                          Schema.optionalKey(
                            Schema.Union([
                              Schema.Struct({
                                member: Schema.ArrayEnsure(
                                  field.schema.value.mapFields(
                                    Fx.Struct.evolve({
                                      MatchedStatements: (field) =>
                                        Schema.optionalKey(
                                          Schema.Union([
                                            Schema.Struct({
                                              member: Schema.ArrayEnsure(
                                                Schema.Union([
                                                  Schema.Literal("").pipe(
                                                    Schema.decodeTo(
                                                      Schema.toType(
                                                        field.schema.value,
                                                      ),
                                                      Fx.SchemaTransformation.transform(
                                                        {
                                                          decode: () => ({}),
                                                          encode: () => "",
                                                        },
                                                      ),
                                                    ),
                                                  ),
                                                  field.schema.value.mapFields(
                                                    Fx.Struct.evolve({
                                                      StartPosition: (field) =>
                                                        Schema.optionalKey(
                                                          Schema.Union([
                                                            Schema.Literal(
                                                              "",
                                                            ).pipe(
                                                              Schema.decodeTo(
                                                                Schema.toType(
                                                                  field.schema,
                                                                ),
                                                                Fx.SchemaTransformation.transform(
                                                                  {
                                                                    decode:
                                                                      () => ({}),
                                                                    encode:
                                                                      () => "",
                                                                  },
                                                                ),
                                                              ),
                                                            ),
                                                            field.schema.mapFields(
                                                              Fx.Struct.evolve({
                                                                Line: (field) =>
                                                                  Schema.optionalKey(
                                                                    Schema.toCodecStringTree(
                                                                      field.schema,
                                                                    ),
                                                                  ),
                                                                Column: (
                                                                  field,
                                                                ) =>
                                                                  Schema.optionalKey(
                                                                    Schema.toCodecStringTree(
                                                                      field.schema,
                                                                    ),
                                                                  ),
                                                              }),
                                                            ),
                                                          ]),
                                                        ),
                                                      EndPosition: (field) =>
                                                        Schema.optionalKey(
                                                          Schema.Union([
                                                            Schema.Literal(
                                                              "",
                                                            ).pipe(
                                                              Schema.decodeTo(
                                                                Schema.toType(
                                                                  field.schema,
                                                                ),
                                                                Fx.SchemaTransformation.transform(
                                                                  {
                                                                    decode:
                                                                      () => ({}),
                                                                    encode:
                                                                      () => "",
                                                                  },
                                                                ),
                                                              ),
                                                            ),
                                                            field.schema.mapFields(
                                                              Fx.Struct.evolve({
                                                                Line: (field) =>
                                                                  Schema.optionalKey(
                                                                    Schema.toCodecStringTree(
                                                                      field.schema,
                                                                    ),
                                                                  ),
                                                                Column: (
                                                                  field,
                                                                ) =>
                                                                  Schema.optionalKey(
                                                                    Schema.toCodecStringTree(
                                                                      field.schema,
                                                                    ),
                                                                  ),
                                                              }),
                                                            ),
                                                          ]),
                                                        ),
                                                    }),
                                                  ),
                                                ]),
                                              ),
                                            }).pipe(
                                              Schema.decodeTo(
                                                Schema.toType(field.schema),
                                                Fx.SchemaTransformation.transform(
                                                  {
                                                    decode: ({
                                                      member: content,
                                                    }) => content,
                                                    encode: (content) => ({
                                                      member: content,
                                                    }),
                                                  },
                                                ),
                                              ),
                                            ),
                                            Schema.Trim.check(
                                              Schema.isMaxLength(0),
                                            ).pipe(
                                              Schema.decodeTo(
                                                Schema.Tuple([]),
                                                Fx.SchemaTransformation.transform(
                                                  {
                                                    decode: () => [] as const,
                                                    encode: () => "",
                                                  },
                                                ),
                                              ),
                                            ),
                                          ]),
                                        ),
                                      MissingContextValues: (field) =>
                                        Schema.optionalKey(
                                          Schema.Union([
                                            Schema.Struct({
                                              member: Schema.ArrayEnsure(
                                                field.schema.value,
                                              ),
                                            }).pipe(
                                              Schema.decodeTo(
                                                Schema.toType(field.schema),
                                                Fx.SchemaTransformation.transform(
                                                  {
                                                    decode: ({
                                                      member: content,
                                                    }) => content,
                                                    encode: (content) => ({
                                                      member: content,
                                                    }),
                                                  },
                                                ),
                                              ),
                                            ),
                                            Schema.Trim.check(
                                              Schema.isMaxLength(0),
                                            ).pipe(
                                              Schema.decodeTo(
                                                Schema.Tuple([]),
                                                Fx.SchemaTransformation.transform(
                                                  {
                                                    decode: () => [] as const,
                                                    encode: () => "",
                                                  },
                                                ),
                                              ),
                                            ),
                                          ]),
                                        ),
                                      EvalDecisionDetails: (field) =>
                                        Schema.optionalKey(
                                          Schema.Struct({
                                            entry: Schema.ArrayEnsure(
                                              Schema.Struct({
                                                key: field.schema.key,
                                                value: field.schema.value,
                                              }),
                                            ).pipe(
                                              Schema.decodeTo(
                                                Schema.toType(field.schema),
                                                Fx.SchemaTransformation.transform(
                                                  {
                                                    decode: (rows) =>
                                                      Fx.Record.fromEntries(
                                                        Fx.Array.map(
                                                          rows,
                                                          (row) =>
                                                            Fx.Tuple.make(
                                                              row.key,
                                                              row.value,
                                                            ),
                                                        ),
                                                      ),
                                                    encode: (value) =>
                                                      Fx.Array.map(
                                                        Fx.Record.toEntries(
                                                          value,
                                                        ),
                                                        (pair) => ({
                                                          key: pair[0],
                                                          value: pair[1],
                                                        }),
                                                      ),
                                                  },
                                                ),
                                              ),
                                            ),
                                          }).pipe(
                                            Schema.decodeTo(
                                              Schema.toType(field.schema),
                                              Fx.SchemaTransformation.transform(
                                                {
                                                  decode: ({
                                                    entry: content,
                                                  }) => content,
                                                  encode: (content) => ({
                                                    entry: content,
                                                  }),
                                                },
                                              ),
                                            ),
                                          ),
                                        ),
                                      PermissionsBoundaryDecisionDetail: (
                                        field,
                                      ) =>
                                        Schema.optionalKey(
                                          Schema.Union([
                                            Schema.Literal("").pipe(
                                              Schema.decodeTo(
                                                Schema.toType(field.schema),
                                                Fx.SchemaTransformation.transform(
                                                  {
                                                    decode: () => ({}),
                                                    encode: () => "",
                                                  },
                                                ),
                                              ),
                                            ),
                                            field.schema.mapFields(
                                              Fx.Struct.evolve({
                                                AllowedByPermissionsBoundary: (
                                                  field,
                                                ) =>
                                                  Schema.optionalKey(
                                                    Schema.toCodecStringTree(
                                                      field.schema,
                                                    ),
                                                  ),
                                              }),
                                            ),
                                          ]),
                                        ),
                                    }),
                                  ),
                                ),
                              }).pipe(
                                Schema.decodeTo(
                                  Schema.toType(field.schema),
                                  Fx.SchemaTransformation.transform({
                                    decode: ({ member: content }) => content,
                                    encode: (content) => ({
                                      member: content,
                                    }),
                                  }),
                                ),
                              ),
                              Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                Schema.decodeTo(
                                  Schema.Tuple([]),
                                  Fx.SchemaTransformation.transform({
                                    decode: () => [] as const,
                                    encode: () => "",
                                  }),
                                ),
                              ),
                            ]),
                          ),
                      }),
                    ),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
          IsTruncated: (field) =>
            Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
        }),
      ),
    ]),
  ),
  errors: [
    iamErrors.InvalidInputException,
    iamErrors.NoSuchEntityException,
    iamErrors.PolicyEvaluationException,
  ],
} as const;

const tagInstanceProfileOperation = {
  name: "TagInstanceProfile",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      TagInstanceProfileRequest,
      "TagInstanceProfile",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [
            Fx.Tuple.make(
              "InstanceProfileName",
              String(_value.InstanceProfileName),
            ),
          ],
          Fx.Array.match(_value.Tags, {
            onEmpty: () => [Fx.Tuple.make("Tags", "")],
            onNonEmpty: (items) =>
              Fx.Array.flatMap(items, (_item1, index1) =>
                Fx.Array.flatten([
                  [
                    Fx.Tuple.make(
                      "Tags" +
                        "." +
                        "member" +
                        "." +
                        (index1 + 1) +
                        "." +
                        "Key",
                      String(_item1.Key),
                    ),
                  ],
                  [
                    Fx.Tuple.make(
                      "Tags" +
                        "." +
                        "member" +
                        "." +
                        (index1 + 1) +
                        "." +
                        "Value",
                      String(_item1.Value),
                    ),
                  ],
                ]),
              ),
          }),
        ]),
    ),
  },
  input: TagInstanceProfileRequest,
  output: awsQueryEmptyOutput("TagInstanceProfile"),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.InvalidInputException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const tagMFADeviceOperation = {
  name: "TagMFADevice",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      TagMFADeviceRequest,
      "TagMFADevice",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("SerialNumber", String(_value.SerialNumber))],
          Fx.Array.match(_value.Tags, {
            onEmpty: () => [Fx.Tuple.make("Tags", "")],
            onNonEmpty: (items) =>
              Fx.Array.flatMap(items, (_item1, index1) =>
                Fx.Array.flatten([
                  [
                    Fx.Tuple.make(
                      "Tags" +
                        "." +
                        "member" +
                        "." +
                        (index1 + 1) +
                        "." +
                        "Key",
                      String(_item1.Key),
                    ),
                  ],
                  [
                    Fx.Tuple.make(
                      "Tags" +
                        "." +
                        "member" +
                        "." +
                        (index1 + 1) +
                        "." +
                        "Value",
                      String(_item1.Value),
                    ),
                  ],
                ]),
              ),
          }),
        ]),
    ),
  },
  input: TagMFADeviceRequest,
  output: awsQueryEmptyOutput("TagMFADevice"),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.InvalidInputException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const tagOpenIDConnectProviderOperation = {
  name: "TagOpenIDConnectProvider",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      TagOpenIDConnectProviderRequest,
      "TagOpenIDConnectProvider",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [
            Fx.Tuple.make(
              "OpenIDConnectProviderArn",
              String(_value.OpenIDConnectProviderArn),
            ),
          ],
          Fx.Array.match(_value.Tags, {
            onEmpty: () => [Fx.Tuple.make("Tags", "")],
            onNonEmpty: (items) =>
              Fx.Array.flatMap(items, (_item1, index1) =>
                Fx.Array.flatten([
                  [
                    Fx.Tuple.make(
                      "Tags" +
                        "." +
                        "member" +
                        "." +
                        (index1 + 1) +
                        "." +
                        "Key",
                      String(_item1.Key),
                    ),
                  ],
                  [
                    Fx.Tuple.make(
                      "Tags" +
                        "." +
                        "member" +
                        "." +
                        (index1 + 1) +
                        "." +
                        "Value",
                      String(_item1.Value),
                    ),
                  ],
                ]),
              ),
          }),
        ]),
    ),
  },
  input: TagOpenIDConnectProviderRequest,
  output: awsQueryEmptyOutput("TagOpenIDConnectProvider"),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.InvalidInputException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const tagPolicyOperation = {
  name: "TagPolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      TagPolicyRequest,
      "TagPolicy",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("PolicyArn", String(_value.PolicyArn))],
          Fx.Array.match(_value.Tags, {
            onEmpty: () => [Fx.Tuple.make("Tags", "")],
            onNonEmpty: (items) =>
              Fx.Array.flatMap(items, (_item1, index1) =>
                Fx.Array.flatten([
                  [
                    Fx.Tuple.make(
                      "Tags" +
                        "." +
                        "member" +
                        "." +
                        (index1 + 1) +
                        "." +
                        "Key",
                      String(_item1.Key),
                    ),
                  ],
                  [
                    Fx.Tuple.make(
                      "Tags" +
                        "." +
                        "member" +
                        "." +
                        (index1 + 1) +
                        "." +
                        "Value",
                      String(_item1.Value),
                    ),
                  ],
                ]),
              ),
          }),
        ]),
    ),
  },
  input: TagPolicyRequest,
  output: awsQueryEmptyOutput("TagPolicy"),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.InvalidInputException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const tagRoleOperation = {
  name: "TagRole",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(TagRoleRequest, "TagRole", "2010-05-08", (_value) =>
      Fx.Array.flatten([
        [Fx.Tuple.make("RoleName", String(_value.RoleName))],
        Fx.Array.match(_value.Tags, {
          onEmpty: () => [Fx.Tuple.make("Tags", "")],
          onNonEmpty: (items) =>
            Fx.Array.flatMap(items, (_item1, index1) =>
              Fx.Array.flatten([
                [
                  Fx.Tuple.make(
                    "Tags" + "." + "member" + "." + (index1 + 1) + "." + "Key",
                    String(_item1.Key),
                  ),
                ],
                [
                  Fx.Tuple.make(
                    "Tags" +
                      "." +
                      "member" +
                      "." +
                      (index1 + 1) +
                      "." +
                      "Value",
                    String(_item1.Value),
                  ),
                ],
              ]),
            ),
        }),
      ]),
    ),
  },
  input: TagRoleRequest,
  output: awsQueryEmptyOutput("TagRole"),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.InvalidInputException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const tagSAMLProviderOperation = {
  name: "TagSAMLProvider",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      TagSAMLProviderRequest,
      "TagSAMLProvider",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("SAMLProviderArn", String(_value.SAMLProviderArn))],
          Fx.Array.match(_value.Tags, {
            onEmpty: () => [Fx.Tuple.make("Tags", "")],
            onNonEmpty: (items) =>
              Fx.Array.flatMap(items, (_item1, index1) =>
                Fx.Array.flatten([
                  [
                    Fx.Tuple.make(
                      "Tags" +
                        "." +
                        "member" +
                        "." +
                        (index1 + 1) +
                        "." +
                        "Key",
                      String(_item1.Key),
                    ),
                  ],
                  [
                    Fx.Tuple.make(
                      "Tags" +
                        "." +
                        "member" +
                        "." +
                        (index1 + 1) +
                        "." +
                        "Value",
                      String(_item1.Value),
                    ),
                  ],
                ]),
              ),
          }),
        ]),
    ),
  },
  input: TagSAMLProviderRequest,
  output: awsQueryEmptyOutput("TagSAMLProvider"),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.InvalidInputException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const tagServerCertificateOperation = {
  name: "TagServerCertificate",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      TagServerCertificateRequest,
      "TagServerCertificate",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [
            Fx.Tuple.make(
              "ServerCertificateName",
              String(_value.ServerCertificateName),
            ),
          ],
          Fx.Array.match(_value.Tags, {
            onEmpty: () => [Fx.Tuple.make("Tags", "")],
            onNonEmpty: (items) =>
              Fx.Array.flatMap(items, (_item1, index1) =>
                Fx.Array.flatten([
                  [
                    Fx.Tuple.make(
                      "Tags" +
                        "." +
                        "member" +
                        "." +
                        (index1 + 1) +
                        "." +
                        "Key",
                      String(_item1.Key),
                    ),
                  ],
                  [
                    Fx.Tuple.make(
                      "Tags" +
                        "." +
                        "member" +
                        "." +
                        (index1 + 1) +
                        "." +
                        "Value",
                      String(_item1.Value),
                    ),
                  ],
                ]),
              ),
          }),
        ]),
    ),
  },
  input: TagServerCertificateRequest,
  output: awsQueryEmptyOutput("TagServerCertificate"),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.InvalidInputException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const tagUserOperation = {
  name: "TagUser",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(TagUserRequest, "TagUser", "2010-05-08", (_value) =>
      Fx.Array.flatten([
        [Fx.Tuple.make("UserName", String(_value.UserName))],
        Fx.Array.match(_value.Tags, {
          onEmpty: () => [Fx.Tuple.make("Tags", "")],
          onNonEmpty: (items) =>
            Fx.Array.flatMap(items, (_item1, index1) =>
              Fx.Array.flatten([
                [
                  Fx.Tuple.make(
                    "Tags" + "." + "member" + "." + (index1 + 1) + "." + "Key",
                    String(_item1.Key),
                  ),
                ],
                [
                  Fx.Tuple.make(
                    "Tags" +
                      "." +
                      "member" +
                      "." +
                      (index1 + 1) +
                      "." +
                      "Value",
                    String(_item1.Value),
                  ),
                ],
              ]),
            ),
        }),
      ]),
    ),
  },
  input: TagUserRequest,
  output: awsQueryEmptyOutput("TagUser"),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.InvalidInputException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const untagInstanceProfileOperation = {
  name: "UntagInstanceProfile",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      UntagInstanceProfileRequest,
      "UntagInstanceProfile",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [
            Fx.Tuple.make(
              "InstanceProfileName",
              String(_value.InstanceProfileName),
            ),
          ],
          Fx.Array.match(_value.TagKeys, {
            onEmpty: () => [Fx.Tuple.make("TagKeys", "")],
            onNonEmpty: (items) =>
              Fx.Array.flatMap(items, (_item1, index1) => [
                Fx.Tuple.make(
                  "TagKeys" + "." + "member" + "." + (index1 + 1),
                  String(_item1),
                ),
              ]),
          }),
        ]),
    ),
  },
  input: UntagInstanceProfileRequest,
  output: awsQueryEmptyOutput("UntagInstanceProfile"),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.InvalidInputException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const untagMFADeviceOperation = {
  name: "UntagMFADevice",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      UntagMFADeviceRequest,
      "UntagMFADevice",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("SerialNumber", String(_value.SerialNumber))],
          Fx.Array.match(_value.TagKeys, {
            onEmpty: () => [Fx.Tuple.make("TagKeys", "")],
            onNonEmpty: (items) =>
              Fx.Array.flatMap(items, (_item1, index1) => [
                Fx.Tuple.make(
                  "TagKeys" + "." + "member" + "." + (index1 + 1),
                  String(_item1),
                ),
              ]),
          }),
        ]),
    ),
  },
  input: UntagMFADeviceRequest,
  output: awsQueryEmptyOutput("UntagMFADevice"),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.InvalidInputException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const untagOpenIDConnectProviderOperation = {
  name: "UntagOpenIDConnectProvider",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      UntagOpenIDConnectProviderRequest,
      "UntagOpenIDConnectProvider",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [
            Fx.Tuple.make(
              "OpenIDConnectProviderArn",
              String(_value.OpenIDConnectProviderArn),
            ),
          ],
          Fx.Array.match(_value.TagKeys, {
            onEmpty: () => [Fx.Tuple.make("TagKeys", "")],
            onNonEmpty: (items) =>
              Fx.Array.flatMap(items, (_item1, index1) => [
                Fx.Tuple.make(
                  "TagKeys" + "." + "member" + "." + (index1 + 1),
                  String(_item1),
                ),
              ]),
          }),
        ]),
    ),
  },
  input: UntagOpenIDConnectProviderRequest,
  output: awsQueryEmptyOutput("UntagOpenIDConnectProvider"),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.InvalidInputException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const untagPolicyOperation = {
  name: "UntagPolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      UntagPolicyRequest,
      "UntagPolicy",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("PolicyArn", String(_value.PolicyArn))],
          Fx.Array.match(_value.TagKeys, {
            onEmpty: () => [Fx.Tuple.make("TagKeys", "")],
            onNonEmpty: (items) =>
              Fx.Array.flatMap(items, (_item1, index1) => [
                Fx.Tuple.make(
                  "TagKeys" + "." + "member" + "." + (index1 + 1),
                  String(_item1),
                ),
              ]),
          }),
        ]),
    ),
  },
  input: UntagPolicyRequest,
  output: awsQueryEmptyOutput("UntagPolicy"),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.InvalidInputException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const untagRoleOperation = {
  name: "UntagRole",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      UntagRoleRequest,
      "UntagRole",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("RoleName", String(_value.RoleName))],
          Fx.Array.match(_value.TagKeys, {
            onEmpty: () => [Fx.Tuple.make("TagKeys", "")],
            onNonEmpty: (items) =>
              Fx.Array.flatMap(items, (_item1, index1) => [
                Fx.Tuple.make(
                  "TagKeys" + "." + "member" + "." + (index1 + 1),
                  String(_item1),
                ),
              ]),
          }),
        ]),
    ),
  },
  input: UntagRoleRequest,
  output: awsQueryEmptyOutput("UntagRole"),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const untagSAMLProviderOperation = {
  name: "UntagSAMLProvider",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      UntagSAMLProviderRequest,
      "UntagSAMLProvider",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("SAMLProviderArn", String(_value.SAMLProviderArn))],
          Fx.Array.match(_value.TagKeys, {
            onEmpty: () => [Fx.Tuple.make("TagKeys", "")],
            onNonEmpty: (items) =>
              Fx.Array.flatMap(items, (_item1, index1) => [
                Fx.Tuple.make(
                  "TagKeys" + "." + "member" + "." + (index1 + 1),
                  String(_item1),
                ),
              ]),
          }),
        ]),
    ),
  },
  input: UntagSAMLProviderRequest,
  output: awsQueryEmptyOutput("UntagSAMLProvider"),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.InvalidInputException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const untagServerCertificateOperation = {
  name: "UntagServerCertificate",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      UntagServerCertificateRequest,
      "UntagServerCertificate",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [
            Fx.Tuple.make(
              "ServerCertificateName",
              String(_value.ServerCertificateName),
            ),
          ],
          Fx.Array.match(_value.TagKeys, {
            onEmpty: () => [Fx.Tuple.make("TagKeys", "")],
            onNonEmpty: (items) =>
              Fx.Array.flatMap(items, (_item1, index1) => [
                Fx.Tuple.make(
                  "TagKeys" + "." + "member" + "." + (index1 + 1),
                  String(_item1),
                ),
              ]),
          }),
        ]),
    ),
  },
  input: UntagServerCertificateRequest,
  output: awsQueryEmptyOutput("UntagServerCertificate"),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.InvalidInputException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const untagUserOperation = {
  name: "UntagUser",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      UntagUserRequest,
      "UntagUser",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("UserName", String(_value.UserName))],
          Fx.Array.match(_value.TagKeys, {
            onEmpty: () => [Fx.Tuple.make("TagKeys", "")],
            onNonEmpty: (items) =>
              Fx.Array.flatMap(items, (_item1, index1) => [
                Fx.Tuple.make(
                  "TagKeys" + "." + "member" + "." + (index1 + 1),
                  String(_item1),
                ),
              ]),
          }),
        ]),
    ),
  },
  input: UntagUserRequest,
  output: awsQueryEmptyOutput("UntagUser"),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const updateAccessKeyOperation = {
  name: "UpdateAccessKey",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      UpdateAccessKeyRequest,
      "UpdateAccessKey",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.UserName),
              (_field) => [Fx.Tuple.make("UserName", String(_field))],
            ),
            Fx.Array.empty,
          ),
          [Fx.Tuple.make("AccessKeyId", String(_value.AccessKeyId))],
          [Fx.Tuple.make("Status", String(_value.Status))],
        ]),
    ),
  },
  input: UpdateAccessKeyRequest,
  output: awsQueryEmptyOutput("UpdateAccessKey"),
  errors: [
    iamErrors.InvalidInputException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const updateAccountPasswordPolicyOperation = {
  name: "UpdateAccountPasswordPolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      UpdateAccountPasswordPolicyRequest,
      "UpdateAccountPasswordPolicy",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MinimumPasswordLength),
              (_field) => [
                Fx.Tuple.make("MinimumPasswordLength", String(_field)),
              ],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.RequireSymbols),
              (_field) => [Fx.Tuple.make("RequireSymbols", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.RequireNumbers),
              (_field) => [Fx.Tuple.make("RequireNumbers", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.RequireUppercaseCharacters),
              (_field) => [
                Fx.Tuple.make("RequireUppercaseCharacters", String(_field)),
              ],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.RequireLowercaseCharacters),
              (_field) => [
                Fx.Tuple.make("RequireLowercaseCharacters", String(_field)),
              ],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.AllowUsersToChangePassword),
              (_field) => [
                Fx.Tuple.make("AllowUsersToChangePassword", String(_field)),
              ],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxPasswordAge),
              (_field) => [Fx.Tuple.make("MaxPasswordAge", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.PasswordReusePrevention),
              (_field) => [
                Fx.Tuple.make("PasswordReusePrevention", String(_field)),
              ],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.HardExpiry),
              (_field) => [Fx.Tuple.make("HardExpiry", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: UpdateAccountPasswordPolicyRequest,
  output: awsQueryEmptyOutput("UpdateAccountPasswordPolicy"),
  errors: [
    iamErrors.LimitExceededException,
    iamErrors.MalformedPolicyDocumentException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const updateAssumeRolePolicyOperation = {
  name: "UpdateAssumeRolePolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      UpdateAssumeRolePolicyRequest,
      "UpdateAssumeRolePolicy",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("RoleName", String(_value.RoleName))],
          [Fx.Tuple.make("PolicyDocument", String(_value.PolicyDocument))],
        ]),
    ),
  },
  input: UpdateAssumeRolePolicyRequest,
  output: awsQueryEmptyOutput("UpdateAssumeRolePolicy"),
  errors: [
    iamErrors.LimitExceededException,
    iamErrors.MalformedPolicyDocumentException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
    iamErrors.UnmodifiableEntityException,
  ],
} as const;

const updateDelegationRequestOperation = {
  name: "UpdateDelegationRequest",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      UpdateDelegationRequestRequest,
      "UpdateDelegationRequest",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [
            Fx.Tuple.make(
              "DelegationRequestId",
              String(_value.DelegationRequestId),
            ),
          ],
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Notes), (_field) => [
              Fx.Tuple.make("Notes", String(_field)),
            ]),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: UpdateDelegationRequestRequest,
  output: awsQueryEmptyOutput("UpdateDelegationRequest"),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.InvalidInputException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const updateGroupOperation = {
  name: "UpdateGroup",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      UpdateGroupRequest,
      "UpdateGroup",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("GroupName", String(_value.GroupName))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.NewPath),
              (_field) => [Fx.Tuple.make("NewPath", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.NewGroupName),
              (_field) => [Fx.Tuple.make("NewGroupName", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: UpdateGroupRequest,
  output: awsQueryEmptyOutput("UpdateGroup"),
  errors: [
    iamErrors.EntityAlreadyExistsException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const updateLoginProfileOperation = {
  name: "UpdateLoginProfile",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      UpdateLoginProfileRequest,
      "UpdateLoginProfile",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("UserName", String(_value.UserName))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Password),
              (_field) => [Fx.Tuple.make("Password", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.PasswordResetRequired),
              (_field) => [
                Fx.Tuple.make("PasswordResetRequired", String(_field)),
              ],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: UpdateLoginProfileRequest,
  output: awsQueryEmptyOutput("UpdateLoginProfile"),
  errors: [
    iamErrors.EntityTemporarilyUnmodifiableException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.PasswordPolicyViolationException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const updateOpenIDConnectProviderThumbprintOperation = {
  name: "UpdateOpenIDConnectProviderThumbprint",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      UpdateOpenIDConnectProviderThumbprintRequest,
      "UpdateOpenIDConnectProviderThumbprint",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [
            Fx.Tuple.make(
              "OpenIDConnectProviderArn",
              String(_value.OpenIDConnectProviderArn),
            ),
          ],
          Fx.Array.match(_value.ThumbprintList, {
            onEmpty: () => [Fx.Tuple.make("ThumbprintList", "")],
            onNonEmpty: (items) =>
              Fx.Array.flatMap(items, (_item1, index1) => [
                Fx.Tuple.make(
                  "ThumbprintList" + "." + "member" + "." + (index1 + 1),
                  String(_item1),
                ),
              ]),
          }),
        ]),
    ),
  },
  input: UpdateOpenIDConnectProviderThumbprintRequest,
  output: awsQueryEmptyOutput("UpdateOpenIDConnectProviderThumbprint"),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.InvalidInputException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const updateRoleOperation = {
  name: "UpdateRole",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      UpdateRoleRequest,
      "UpdateRole",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("RoleName", String(_value.RoleName))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Description),
              (_field) => [Fx.Tuple.make("Description", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxSessionDuration),
              (_field) => [Fx.Tuple.make("MaxSessionDuration", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: UpdateRoleRequest,
  output: awsQueryOutput(
    "UpdateRole",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(UpdateRoleResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      UpdateRoleResponse,
    ]),
  ),
  errors: [
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
    iamErrors.UnmodifiableEntityException,
  ],
} as const;

const updateRoleDescriptionOperation = {
  name: "UpdateRoleDescription",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      UpdateRoleDescriptionRequest,
      "UpdateRoleDescription",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("RoleName", String(_value.RoleName))],
          [Fx.Tuple.make("Description", String(_value.Description))],
        ]),
    ),
  },
  input: UpdateRoleDescriptionRequest,
  output: awsQueryOutput(
    "UpdateRoleDescription",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(UpdateRoleDescriptionResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      UpdateRoleDescriptionResponse.mapFields(
        Fx.Struct.evolve({
          Role: (field) =>
            Schema.optionalKey(
              field.schema.mapFields(
                Fx.Struct.evolve({
                  MaxSessionDuration: (field) =>
                    Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
                  PermissionsBoundary: (field) =>
                    Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("").pipe(
                          Schema.decodeTo(
                            Schema.toType(field.schema),
                            Fx.SchemaTransformation.transform({
                              decode: () => ({}),
                              encode: () => "",
                            }),
                          ),
                        ),
                        field.schema,
                      ]),
                    ),
                  Tags: (field) =>
                    Schema.optionalKey(
                      Schema.Union([
                        Schema.Struct({
                          member: Schema.ArrayEnsure(field.schema.value),
                        }).pipe(
                          Schema.decodeTo(
                            Schema.toType(field.schema),
                            Fx.SchemaTransformation.transform({
                              decode: ({ member: content }) => content,
                              encode: (content) => ({
                                member: content,
                              }),
                            }),
                          ),
                        ),
                        Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                          Schema.decodeTo(
                            Schema.Tuple([]),
                            Fx.SchemaTransformation.transform({
                              decode: () => [] as const,
                              encode: () => "",
                            }),
                          ),
                        ),
                      ]),
                    ),
                  RoleLastUsed: (field) =>
                    Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("").pipe(
                          Schema.decodeTo(
                            Schema.toType(field.schema),
                            Fx.SchemaTransformation.transform({
                              decode: () => ({}),
                              encode: () => "",
                            }),
                          ),
                        ),
                        field.schema,
                      ]),
                    ),
                  SourceRoleTemplate: (field) =>
                    Schema.optionalKey(
                      field.schema.mapFields(
                        Fx.Struct.evolve({
                          TemplateMinorVersion: (field) =>
                            Schema.toCodecStringTree(field),
                        }),
                      ),
                    ),
                }),
              ),
            ),
        }),
      ),
    ]),
  ),
  errors: [
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
    iamErrors.UnmodifiableEntityException,
  ],
} as const;

const updateSAMLProviderOperation = {
  name: "UpdateSAMLProvider",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      UpdateSAMLProviderRequest,
      "UpdateSAMLProvider",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.SAMLMetadataDocument),
              (_field) => [
                Fx.Tuple.make("SAMLMetadataDocument", String(_field)),
              ],
            ),
            Fx.Array.empty,
          ),
          [Fx.Tuple.make("SAMLProviderArn", String(_value.SAMLProviderArn))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.AssertionEncryptionMode),
              (_field) => [
                Fx.Tuple.make("AssertionEncryptionMode", String(_field)),
              ],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.AddPrivateKey),
              (_field) => [Fx.Tuple.make("AddPrivateKey", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.RemovePrivateKey),
              (_field) => [Fx.Tuple.make("RemovePrivateKey", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: UpdateSAMLProviderRequest,
  output: awsQueryOutput(
    "UpdateSAMLProvider",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(UpdateSAMLProviderResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      UpdateSAMLProviderResponse,
    ]),
  ),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.InvalidInputException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const updateSSHPublicKeyOperation = {
  name: "UpdateSSHPublicKey",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      UpdateSSHPublicKeyRequest,
      "UpdateSSHPublicKey",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("UserName", String(_value.UserName))],
          [Fx.Tuple.make("SSHPublicKeyId", String(_value.SSHPublicKeyId))],
          [Fx.Tuple.make("Status", String(_value.Status))],
        ]),
    ),
  },
  input: UpdateSSHPublicKeyRequest,
  output: awsQueryEmptyOutput("UpdateSSHPublicKey"),
  errors: [iamErrors.InvalidInputException, iamErrors.NoSuchEntityException],
} as const;

const updateServerCertificateOperation = {
  name: "UpdateServerCertificate",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      UpdateServerCertificateRequest,
      "UpdateServerCertificate",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [
            Fx.Tuple.make(
              "ServerCertificateName",
              String(_value.ServerCertificateName),
            ),
          ],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.NewPath),
              (_field) => [Fx.Tuple.make("NewPath", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.NewServerCertificateName),
              (_field) => [
                Fx.Tuple.make("NewServerCertificateName", String(_field)),
              ],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: UpdateServerCertificateRequest,
  output: awsQueryEmptyOutput("UpdateServerCertificate"),
  errors: [
    iamErrors.EntityAlreadyExistsException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const updateServiceSpecificCredentialOperation = {
  name: "UpdateServiceSpecificCredential",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      UpdateServiceSpecificCredentialRequest,
      "UpdateServiceSpecificCredential",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.UserName),
              (_field) => [Fx.Tuple.make("UserName", String(_field))],
            ),
            Fx.Array.empty,
          ),
          [
            Fx.Tuple.make(
              "ServiceSpecificCredentialId",
              String(_value.ServiceSpecificCredentialId),
            ),
          ],
          [Fx.Tuple.make("Status", String(_value.Status))],
        ]),
    ),
  },
  input: UpdateServiceSpecificCredentialRequest,
  output: awsQueryEmptyOutput("UpdateServiceSpecificCredential"),
  errors: [iamErrors.NoSuchEntityException],
} as const;

const updateSigningCertificateOperation = {
  name: "UpdateSigningCertificate",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      UpdateSigningCertificateRequest,
      "UpdateSigningCertificate",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.UserName),
              (_field) => [Fx.Tuple.make("UserName", String(_field))],
            ),
            Fx.Array.empty,
          ),
          [Fx.Tuple.make("CertificateId", String(_value.CertificateId))],
          [Fx.Tuple.make("Status", String(_value.Status))],
        ]),
    ),
  },
  input: UpdateSigningCertificateRequest,
  output: awsQueryEmptyOutput("UpdateSigningCertificate"),
  errors: [
    iamErrors.InvalidInputException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const updateUserOperation = {
  name: "UpdateUser",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      UpdateUserRequest,
      "UpdateUser",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("UserName", String(_value.UserName))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.NewPath),
              (_field) => [Fx.Tuple.make("NewPath", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.NewUserName),
              (_field) => [Fx.Tuple.make("NewUserName", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: UpdateUserRequest,
  output: awsQueryEmptyOutput("UpdateUser"),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.EntityAlreadyExistsException,
    iamErrors.EntityTemporarilyUnmodifiableException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const uploadSSHPublicKeyOperation = {
  name: "UploadSSHPublicKey",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      UploadSSHPublicKeyRequest,
      "UploadSSHPublicKey",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("UserName", String(_value.UserName))],
          [Fx.Tuple.make("SSHPublicKeyBody", String(_value.SSHPublicKeyBody))],
        ]),
    ),
  },
  input: UploadSSHPublicKeyRequest,
  output: awsQueryOutput(
    "UploadSSHPublicKey",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(UploadSSHPublicKeyResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      UploadSSHPublicKeyResponse,
    ]),
  ),
  errors: [
    iamErrors.DuplicateSSHPublicKeyException,
    iamErrors.InvalidPublicKeyException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.UnrecognizedPublicKeyEncodingException,
  ],
} as const;

const uploadServerCertificateOperation = {
  name: "UploadServerCertificate",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      UploadServerCertificateRequest,
      "UploadServerCertificate",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Path), (_field) => [
              Fx.Tuple.make("Path", String(_field)),
            ]),
            Fx.Array.empty,
          ),
          [
            Fx.Tuple.make(
              "ServerCertificateName",
              String(_value.ServerCertificateName),
            ),
          ],
          [Fx.Tuple.make("CertificateBody", String(_value.CertificateBody))],
          [Fx.Tuple.make("PrivateKey", String(_value.PrivateKey))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.CertificateChain),
              (_field) => [Fx.Tuple.make("CertificateChain", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Tags), (_field) =>
              Fx.Array.match(_field, {
                onEmpty: () => [Fx.Tuple.make("Tags", "")],
                onNonEmpty: (items) =>
                  Fx.Array.flatMap(items, (_item1, index1) =>
                    Fx.Array.flatten([
                      [
                        Fx.Tuple.make(
                          "Tags" +
                            "." +
                            "member" +
                            "." +
                            (index1 + 1) +
                            "." +
                            "Key",
                          String(_item1.Key),
                        ),
                      ],
                      [
                        Fx.Tuple.make(
                          "Tags" +
                            "." +
                            "member" +
                            "." +
                            (index1 + 1) +
                            "." +
                            "Value",
                          String(_item1.Value),
                        ),
                      ],
                    ]),
                  ),
              }),
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: UploadServerCertificateRequest,
  output: awsQueryOutput(
    "UploadServerCertificate",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(UploadServerCertificateResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      UploadServerCertificateResponse.mapFields(
        Fx.Struct.evolve({
          Tags: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(field.schema.value),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.EntityAlreadyExistsException,
    iamErrors.InvalidInputException,
    iamErrors.KeyPairMismatchException,
    iamErrors.LimitExceededException,
    iamErrors.MalformedCertificateException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const uploadSigningCertificateOperation = {
  name: "UploadSigningCertificate",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      UploadSigningCertificateRequest,
      "UploadSigningCertificate",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.UserName),
              (_field) => [Fx.Tuple.make("UserName", String(_field))],
            ),
            Fx.Array.empty,
          ),
          [Fx.Tuple.make("CertificateBody", String(_value.CertificateBody))],
        ]),
    ),
  },
  input: UploadSigningCertificateRequest,
  output: awsQueryOutput(
    "UploadSigningCertificate",
    UploadSigningCertificateResponse,
  ),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.DuplicateCertificateException,
    iamErrors.EntityAlreadyExistsException,
    iamErrors.InvalidCertificateException,
    iamErrors.LimitExceededException,
    iamErrors.MalformedCertificateException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

/** The makeIAMClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeIAMClient = Fx.Effect.map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(iamService);
  const bindOperationPages = aws.bindOperationPages(iamService);
  return {
    /** Accepts a delegation request, granting the requested temporary access. Success means AWS accepted the request. */
    acceptDelegationRequest: bindOperation(acceptDelegationRequestOperation),
    /** Creates an IAM role from the specified role template. The new role takes its configuration—including its name, path, trust policy, inline and managed policies, permissions boundary, tags, and maximum session duration—from the role template version that you specify. For more information about roles, see IAM roles in the IAM User Guide. */
    acquireRole: bindOperation(acquireRoleOperation),
    /** Adds a new client ID (also known as audience) to the list of client IDs already registered for the specified IAM OpenID Connect (OIDC) provider resource. Success means AWS accepted the request. */
    addClientIDToOpenIDConnectProvider: bindOperation(
      addClientIDToOpenIDConnectProviderOperation,
    ),
    /** Adds the specified IAM role to the specified instance profile. An instance profile can contain only one role, and this quota cannot be increased. You can remove the existing role and then add a different role to an instance profile. You must then wait for the change to appear across all of Amazon Web Services because of eventual consistency. To force the change, you must disassociate the instance profile and then associate the instance profile, or you can stop your instance and then restart it. Success means AWS accepted the request. */
    addRoleToInstanceProfile: bindOperation(addRoleToInstanceProfileOperation),
    /** Adds the specified user to the specified group. Success means AWS accepted the request. */
    addUserToGroup: bindOperation(addUserToGroupOperation),
    /** Associates a delegation request with the current identity. Success means AWS accepted the request. */
    associateDelegationRequest: bindOperation(
      associateDelegationRequestOperation,
    ),
    /** Attaches the specified managed policy to the specified IAM group. Success means AWS accepted the request. */
    attachGroupPolicy: bindOperation(attachGroupPolicyOperation),
    /** Attaches the specified managed policy to the specified IAM role. When you attach a managed policy to a role, the managed policy becomes part of the role's permission (access) policy. Success means AWS accepted the request. */
    attachRolePolicy: bindOperation(attachRolePolicyOperation),
    /** Attaches the specified managed policy to the specified user. Success means AWS accepted the request. */
    attachUserPolicy: bindOperation(attachUserPolicyOperation),
    /** Changes the password of the IAM user who is calling this operation. This operation can be performed using the CLI, the Amazon Web Services API, or the My Security Credentials page in the Amazon Web Services Management Console. The Amazon Web Services account root user password is not affected by this operation. Success means AWS accepted the request. */
    changePassword: bindOperation(changePasswordOperation),
    /** Creates a new Amazon Web Services secret access key and corresponding Amazon Web Services access key ID for the specified user. The default status for new keys is Active. */
    createAccessKey: bindOperation(createAccessKeyOperation),
    /** Creates an alias for your Amazon Web Services account. For information about using an Amazon Web Services account alias, see Creating, deleting, and listing an Amazon Web Services account alias in the Amazon Web Services Sign-In User Guide. Success means AWS accepted the request. */
    createAccountAlias: bindOperation(createAccountAliasOperation),
    /** Creates an IAM delegation request for temporary access delegation. */
    createDelegationRequest: bindOperation(createDelegationRequestOperation),
    /** Creates a new group. */
    createGroup: bindOperation(createGroupOperation),
    /** Creates a new instance profile. For information about instance profiles, see Using roles for applications on Amazon EC2 in the IAM User Guide, and Instance profiles in the Amazon EC2 User Guide. */
    createInstanceProfile: bindOperation(createInstanceProfileOperation),
    /** Creates a password for the specified IAM user. A password allows an IAM user to access Amazon Web Services services through the Amazon Web Services Management Console. */
    createLoginProfile: bindOperation(createLoginProfileOperation),
    /** Creates an IAM entity to describe an identity provider (IdP) that supports OpenID Connect (OIDC). */
    createOpenIDConnectProvider: bindOperation(
      createOpenIDConnectProviderOperation,
    ),
    /** Creates a new managed policy for your Amazon Web Services account. */
    createPolicy: bindOperation(createPolicyOperation),
    /** Creates a new version of the specified managed policy. To update a managed policy, you create a new policy version. A managed policy can have up to five versions. If the policy has five versions, you must delete an existing version using DeletePolicyVersion before you create a new version. */
    createPolicyVersion: bindOperation(createPolicyVersionOperation),
    /** Creates a new role for your Amazon Web Services account. */
    createRole: bindOperation(createRoleOperation),
    /** Creates an IAM resource that describes an identity provider (IdP) that supports SAML 2.0. */
    createSAMLProvider: bindOperation(createSAMLProviderOperation),
    /** Creates an IAM role that is linked to a specific Amazon Web Services service. The service controls the attached policies and when the role can be deleted. This helps ensure that the service is not broken by an unexpectedly changed or deleted role, which could put your Amazon Web Services resources into an unknown state. Allowing the service to control the role helps improve service stability and proper cleanup when a service and its role are no longer needed. For more information, see Using service-linked roles in the IAM User Guide. */
    createServiceLinkedRole: bindOperation(createServiceLinkedRoleOperation),
    /** Generates a set of credentials consisting of a user name and password that can be used to access the service specified in the request. These credentials are generated by IAM, and can be used only for the specified service. */
    createServiceSpecificCredential: bindOperation(
      createServiceSpecificCredentialOperation,
    ),
    /** Creates a new IAM user for your Amazon Web Services account. */
    createUser: bindOperation(createUserOperation),
    /** Creates a new virtual MFA device for the Amazon Web Services account. After creating the virtual MFA, use EnableMFADevice to attach the MFA device to an IAM user. For more information about creating and working with virtual MFA devices, see Using a virtual MFA device in the IAM User Guide. */
    createVirtualMFADevice: bindOperation(createVirtualMFADeviceOperation),
    /** Deactivates the specified MFA device and removes it from association with the user name for which it was originally enabled. Success means AWS accepted the request. */
    deactivateMFADevice: bindOperation(deactivateMFADeviceOperation),
    /** Deletes the access key pair associated with the specified IAM user. Success means AWS accepted the request. */
    deleteAccessKey: bindOperation(deleteAccessKeyOperation),
    /** Deletes the specified Amazon Web Services account alias. For information about using an Amazon Web Services account alias, see Creating, deleting, and listing an Amazon Web Services account alias in the Amazon Web Services Sign-In User Guide. Success means AWS accepted the request. */
    deleteAccountAlias: bindOperation(deleteAccountAliasOperation),
    /** Deletes the password policy for the Amazon Web Services account. There are no parameters. Success means AWS accepted the request. */
    deleteAccountPasswordPolicy: bindOperation(
      deleteAccountPasswordPolicyOperation,
    ),
    /** Deletes the specified IAM group. The group must not contain any users or have any attached policies. Success means AWS accepted the request. */
    deleteGroup: bindOperation(deleteGroupOperation),
    /** Deletes the specified inline policy that is embedded in the specified IAM group. Success means AWS accepted the request. */
    deleteGroupPolicy: bindOperation(deleteGroupPolicyOperation),
    /** Deletes the specified instance profile. The instance profile must not have an associated role. Success means AWS accepted the request. */
    deleteInstanceProfile: bindOperation(deleteInstanceProfileOperation),
    /** Deletes the password for the specified IAM user or root user, For more information, see Managing passwords for IAM users. Success means AWS accepted the request. */
    deleteLoginProfile: bindOperation(deleteLoginProfileOperation),
    /** Deletes an OpenID Connect identity provider (IdP) resource object in IAM. Success means AWS accepted the request. */
    deleteOpenIDConnectProvider: bindOperation(
      deleteOpenIDConnectProviderOperation,
    ),
    /** Deletes the specified managed policy. Success means AWS accepted the request. */
    deletePolicy: bindOperation(deletePolicyOperation),
    /** Deletes the specified version from the specified managed policy. Success means AWS accepted the request. */
    deletePolicyVersion: bindOperation(deletePolicyVersionOperation),
    /** Deletes the specified role. Unlike the Amazon Web Services Management Console, when you delete a role programmatically, you must delete the items attached to the role manually, or the deletion fails. For more information, see Deleting an IAM role. Before attempting to delete a role, remove the following attached items: Success means AWS accepted the request. */
    deleteRole: bindOperation(deleteRoleOperation),
    /** Deletes the permissions boundary for the specified IAM role. Success means AWS accepted the request. */
    deleteRolePermissionsBoundary: bindOperation(
      deleteRolePermissionsBoundaryOperation,
    ),
    /** Deletes the specified inline policy that is embedded in the specified IAM role. Success means AWS accepted the request. */
    deleteRolePolicy: bindOperation(deleteRolePolicyOperation),
    /** Deletes a SAML provider resource in IAM. Success means AWS accepted the request. */
    deleteSAMLProvider: bindOperation(deleteSAMLProviderOperation),
    /** Deletes the specified SSH public key. Success means AWS accepted the request. */
    deleteSSHPublicKey: bindOperation(deleteSSHPublicKeyOperation),
    /** Deletes the specified server certificate. Success means AWS accepted the request. */
    deleteServerCertificate: bindOperation(deleteServerCertificateOperation),
    /** Submits a service-linked role deletion request and returns a DeletionTaskId, which you can use to check the status of the deletion. Before you call this operation, confirm that the role has no active sessions and that any resources used by the role in the linked service are deleted. If you call this operation more than once for the same service-linked role and an earlier deletion task is not complete, then the DeletionTaskId of the earlier request is returned. */
    deleteServiceLinkedRole: bindOperation(deleteServiceLinkedRoleOperation),
    /** Deletes the specified service-specific credential. Success means AWS accepted the request. */
    deleteServiceSpecificCredential: bindOperation(
      deleteServiceSpecificCredentialOperation,
    ),
    /** Deletes a signing certificate associated with the specified IAM user. Success means AWS accepted the request. */
    deleteSigningCertificate: bindOperation(deleteSigningCertificateOperation),
    /** Deletes the specified IAM user. Unlike the Amazon Web Services Management Console, when you delete a user programmatically, you must delete the items attached to the user manually, or the deletion fails. For more information, see Deleting an IAM user. Before attempting to delete a user, remove the following items: Success means AWS accepted the request. */
    deleteUser: bindOperation(deleteUserOperation),
    /** Deletes the permissions boundary for the specified IAM user. Success means AWS accepted the request. */
    deleteUserPermissionsBoundary: bindOperation(
      deleteUserPermissionsBoundaryOperation,
    ),
    /** Deletes the specified inline policy that is embedded in the specified IAM user. Success means AWS accepted the request. */
    deleteUserPolicy: bindOperation(deleteUserPolicyOperation),
    /** Deletes a virtual MFA device. Success means AWS accepted the request. */
    deleteVirtualMFADevice: bindOperation(deleteVirtualMFADeviceOperation),
    /** Removes the specified managed policy from the specified IAM group. Success means AWS accepted the request. */
    detachGroupPolicy: bindOperation(detachGroupPolicyOperation),
    /** Removes the specified managed policy from the specified role. Success means AWS accepted the request. */
    detachRolePolicy: bindOperation(detachRolePolicyOperation),
    /** Removes the specified managed policy from the specified user. Success means AWS accepted the request. */
    detachUserPolicy: bindOperation(detachUserPolicyOperation),
    /** Disables the management of privileged root user credentials across member accounts in your organization. When you disable this feature, the management account and the delegated administrator for IAM can no longer manage root user credentials for member accounts in your organization. */
    disableOrganizationsRootCredentialsManagement: bindOperation(
      disableOrganizationsRootCredentialsManagementOperation,
    ),
    /** Disables root user sessions for privileged tasks across member accounts in your organization. When you disable this feature, the management account and the delegated administrator for IAM can no longer perform privileged tasks on member accounts in your organization. */
    disableOrganizationsRootSessions: bindOperation(
      disableOrganizationsRootSessionsOperation,
    ),
    /** Disables the outbound identity federation feature for your Amazon Web Services account. When disabled, IAM principals in the account cannot use the GetWebIdentityToken API to obtain JSON Web Tokens (JWTs) for authentication with external services. This operation does not affect tokens that were issued before the feature was disabled. Success means AWS accepted the request. */
    disableOutboundWebIdentityFederation: bindOperation(
      disableOutboundWebIdentityFederationOperation,
    ),
    /** Enables the specified MFA device and associates it with the specified IAM user. When enabled, the MFA device is required for every subsequent login by the IAM user associated with the device. Success means AWS accepted the request. */
    enableMFADevice: bindOperation(enableMFADeviceOperation),
    /** Enables the management of privileged root user credentials across member accounts in your organization. When you enable root credentials management for centralized root access, the management account and the delegated administrator for IAM can manage root user credentials for member accounts in your organization. */
    enableOrganizationsRootCredentialsManagement: bindOperation(
      enableOrganizationsRootCredentialsManagementOperation,
    ),
    /** Allows the management account or delegated administrator to perform privileged tasks on member accounts in your organization. For more information, see Centrally manage root access for member accounts in the Identity and Access Management User Guide. */
    enableOrganizationsRootSessions: bindOperation(
      enableOrganizationsRootSessionsOperation,
    ),
    /** Enables the outbound identity federation feature for your Amazon Web Services account. When enabled, IAM principals in your account can use the GetWebIdentityToken API to obtain JSON Web Tokens (JWTs) for secure authentication with external services. This operation also generates a unique issuer URL for your Amazon Web Services account. */
    enableOutboundWebIdentityFederation: bindOperation(
      enableOutboundWebIdentityFederationOperation,
    ),
    /** Generates a credential report for the Amazon Web Services account. For more information about the credential report, see Getting credential reports in the IAM User Guide. */
    generateCredentialReport: bindOperation(generateCredentialReportOperation),
    /** Generates a report for service last accessed data for Organizations. You can generate a report for any entities (organization root, organizational unit, or account) or policies in your organization. */
    generateOrganizationsAccessReport: bindOperation(
      generateOrganizationsAccessReportOperation,
    ),
    /** Generates a report that includes details about when an IAM resource (user, group, role, or policy) was last used in an attempt to access Amazon Web Services services. Recent activity usually appears within four hours. IAM reports activity for at least the last 400 days, or less if your Region began supporting this feature within the last year. For more information, see Regions where data is tracked. For more information about services and actions for which action last accessed information is displayed, see IAM action last accessed information services and actions. */
    generateServiceLastAccessedDetails: bindOperation(
      generateServiceLastAccessedDetailsOperation,
    ),
    /** Retrieves information about when the specified access key was last used. The information includes the date and time of last use, along with the Amazon Web Services service and Region that were specified in the last request made with that key. */
    getAccessKeyLastUsed: bindOperation(getAccessKeyLastUsedOperation),
    /** Retrieves information about all IAM users, groups, roles, and policies in your Amazon Web Services account, including their relationships to one another. Use this operation to obtain a snapshot of the configuration of IAM permissions (users, groups, roles, and policies) in your account. This call returns one page. Use getAccountAuthorizationDetailsPages to read subsequent pages. */
    getAccountAuthorizationDetails: bindOperation(
      getAccountAuthorizationDetailsOperation,
    ),
    /** Retrieves the password policy for the Amazon Web Services account. This tells you the complexity requirements and mandatory rotation periods for the IAM user passwords in your account. For more information about using a password policy, see Managing an IAM password policy. */
    getAccountPasswordPolicy: bindOperation(getAccountPasswordPolicyOperation),
    /** Retrieves the account-level properties for the caller's Amazon Web Services account. Account properties are configuration settings that control account-wide IAM features such as Role Manager. */
    getAccountProperties: bindOperation(getAccountPropertiesOperation),
    /** Retrieves information about IAM entity usage and IAM quotas in the Amazon Web Services account. */
    getAccountSummary: bindOperation(getAccountSummaryOperation),
    /** Gets a list of all of the context keys referenced in the input policies. The policies are supplied as a list of one or more strings. To get the context keys from policies associated with an IAM user, group, or role, use GetContextKeysForPrincipalPolicy. */
    getContextKeysForCustomPolicy: bindOperation(
      getContextKeysForCustomPolicyOperation,
    ),
    /** Gets a list of all of the context keys referenced in all the IAM policies that are attached to the specified IAM entity. The entity can be an IAM user, group, or role. If you specify a user, then the request also includes all of the policies attached to groups that the user is a member of. */
    getContextKeysForPrincipalPolicy: bindOperation(
      getContextKeysForPrincipalPolicyOperation,
    ),
    /** Retrieves a credential report for the Amazon Web Services account. For more information about the credential report, see Getting credential reports in the IAM User Guide. */
    getCredentialReport: bindOperation(getCredentialReportOperation),
    /** Retrieves information about a specific delegation request. */
    getDelegationRequest: bindOperation(getDelegationRequestOperation),
    /** Returns a list of IAM users that are in the specified IAM group. You can paginate the results using the MaxItems and Marker parameters. This call returns one page. Use getGroupPages to read subsequent pages. */
    getGroup: bindOperation(getGroupOperation),
    /** Retrieves the specified inline policy document that is embedded in the specified IAM group. */
    getGroupPolicy: bindOperation(getGroupPolicyOperation),
    /** Retrieves a human readable summary for a given entity. At this time, the only supported entity type is delegation-request */
    getHumanReadableSummary: bindOperation(getHumanReadableSummaryOperation),
    /** Retrieves information about the specified instance profile, including the instance profile's path, GUID, ARN, and role. For more information about instance profiles, see Using instance profiles in the IAM User Guide. */
    getInstanceProfile: bindOperation(getInstanceProfileOperation),
    /** Retrieves the user name for the specified IAM user. A login profile is created when you create a password for the user to access the Amazon Web Services Management Console. If the user does not exist or does not have a password, the operation returns a 404 (NoSuchEntity) error. */
    getLoginProfile: bindOperation(getLoginProfileOperation),
    /** Retrieves information about an MFA device for a specified user. */
    getMFADevice: bindOperation(getMFADeviceOperation),
    /** Returns information about the specified OpenID Connect (OIDC) provider resource object in IAM. */
    getOpenIDConnectProvider: bindOperation(getOpenIDConnectProviderOperation),
    /** Retrieves the service last accessed data report for Organizations that was previously generated using the GenerateOrganizationsAccessReport operation. This operation retrieves the status of your report job and the report contents. */
    getOrganizationsAccessReport: bindOperation(
      getOrganizationsAccessReportOperation,
    ),
    /** Retrieves the configuration information for the outbound identity federation feature in your Amazon Web Services account. The response includes the unique issuer URL for your Amazon Web Services account and the current enabled/disabled status of the feature. Use this operation to obtain the issuer URL that you need to configure trust relationships with external services. */
    getOutboundWebIdentityFederationInfo: bindOperation(
      getOutboundWebIdentityFederationInfoOperation,
    ),
    /** Retrieves information about the specified managed policy, including the policy's default version and the total number of IAM users, groups, and roles to which the policy is attached. To retrieve the list of the specific users, groups, and roles that the policy is attached to, use ListEntitiesForPolicy. This operation returns metadata about the policy. To retrieve the actual policy document for a specific version of the policy, use GetPolicyVersion. */
    getPolicy: bindOperation(getPolicyOperation),
    /** Retrieves information about the specified version of the specified managed policy, including the policy document. */
    getPolicyVersion: bindOperation(getPolicyVersionOperation),
    /** Retrieves information about the specified role, including the role's path, GUID, ARN, and the role's trust policy that grants permission to assume the role. For more information about roles, see IAM roles in the IAM User Guide. */
    getRole: bindOperation(getRoleOperation),
    /** Retrieves the specified inline policy document that is embedded with the specified IAM role. */
    getRolePolicy: bindOperation(getRolePolicyOperation),
    /** Retrieves information about a version of the specified role template. Role templates define a reusable configuration—including role name and path patterns, trust policy, inline and managed policies, permissions boundary, tags, and maximum session duration—that you use to create IAM roles with AcquireRole. */
    getRoleTemplateVersion: bindOperation(getRoleTemplateVersionOperation),
    /** Returns the SAML provider metadocument that was uploaded when the IAM SAML provider resource object was created or updated. */
    getSAMLProvider: bindOperation(getSAMLProviderOperation),
    /** Retrieves the specified SSH public key, including metadata about the key. */
    getSSHPublicKey: bindOperation(getSSHPublicKeyOperation),
    /** Retrieves information about the specified server certificate stored in IAM. */
    getServerCertificate: bindOperation(getServerCertificateOperation),
    /** Retrieves a service last accessed report that was created using the GenerateServiceLastAccessedDetails operation. You can use the JobId parameter in GetServiceLastAccessedDetails to retrieve the status of your report job. When the report is complete, you can retrieve the generated report. The report includes a list of Amazon Web Services services that the resource (user, group, role, or managed policy) can access. */
    getServiceLastAccessedDetails: bindOperation(
      getServiceLastAccessedDetailsOperation,
    ),
    /** After you generate a group or policy report using the GenerateServiceLastAccessedDetails operation, you can use the JobId parameter in GetServiceLastAccessedDetailsWithEntities. This operation retrieves the status of your report job and a list of entities that could have used group or policy permissions to access the specified service. */
    getServiceLastAccessedDetailsWithEntities: bindOperation(
      getServiceLastAccessedDetailsWithEntitiesOperation,
    ),
    /** Retrieves the status of your service-linked role deletion. After you use DeleteServiceLinkedRole to submit a service-linked role for deletion, you can use the DeletionTaskId parameter in GetServiceLinkedRoleDeletionStatus to check the status of the deletion. If the deletion fails, this operation returns the reason that it failed, if that information is returned by the service. */
    getServiceLinkedRoleDeletionStatus: bindOperation(
      getServiceLinkedRoleDeletionStatusOperation,
    ),
    /** Retrieves information about the specified IAM user, including the user's creation date, path, unique ID, and ARN. */
    getUser: bindOperation(getUserOperation),
    /** Retrieves the specified inline policy document that is embedded in the specified IAM user. */
    getUserPolicy: bindOperation(getUserPolicyOperation),
    /** Returns information about the access key IDs associated with the specified IAM user. If there is none, the operation returns an empty list. This call returns one page. Use listAccessKeysPages to read subsequent pages. */
    listAccessKeys: bindOperation(listAccessKeysOperation),
    /** Lists the account alias associated with the Amazon Web Services account (Note: you can have only one). For information about using an Amazon Web Services account alias, see Creating, deleting, and listing an Amazon Web Services account alias in the IAM User Guide. This call returns one page. Use listAccountAliasesPages to read subsequent pages. */
    listAccountAliases: bindOperation(listAccountAliasesOperation),
    /** Lists all managed policies that are attached to the specified IAM group. This call returns one page. Use listAttachedGroupPoliciesPages to read subsequent pages. */
    listAttachedGroupPolicies: bindOperation(
      listAttachedGroupPoliciesOperation,
    ),
    /** Lists all managed policies that are attached to the specified IAM role. This call returns one page. Use listAttachedRolePoliciesPages to read subsequent pages. */
    listAttachedRolePolicies: bindOperation(listAttachedRolePoliciesOperation),
    /** Lists all managed policies that are attached to the specified IAM user. This call returns one page. Use listAttachedUserPoliciesPages to read subsequent pages. */
    listAttachedUserPolicies: bindOperation(listAttachedUserPoliciesOperation),
    /** Lists delegation requests based on the specified criteria. */
    listDelegationRequests: bindOperation(listDelegationRequestsOperation),
    /** Lists all IAM users, groups, and roles that the specified managed policy is attached to. This call returns one page. Use listEntitiesForPolicyPages to read subsequent pages. */
    listEntitiesForPolicy: bindOperation(listEntitiesForPolicyOperation),
    /** Lists the names of the inline policies that are embedded in the specified IAM group. This call returns one page. Use listGroupPoliciesPages to read subsequent pages. */
    listGroupPolicies: bindOperation(listGroupPoliciesOperation),
    /** Lists the IAM groups that have the specified path prefix. This call returns one page. Use listGroupsPages to read subsequent pages. */
    listGroups: bindOperation(listGroupsOperation),
    /** Lists the IAM groups that the specified IAM user belongs to. This call returns one page. Use listGroupsForUserPages to read subsequent pages. */
    listGroupsForUser: bindOperation(listGroupsForUserOperation),
    /** Lists the tags that are attached to the specified IAM instance profile. The returned list of tags is sorted by tag key. For more information about tagging, see Tagging IAM resources in the IAM User Guide. This call returns one page. Use listInstanceProfileTagsPages to read subsequent pages. */
    listInstanceProfileTags: bindOperation(listInstanceProfileTagsOperation),
    /** Lists the instance profiles that have the specified path prefix. If there are none, the operation returns an empty list. For more information about instance profiles, see Using instance profiles in the IAM User Guide. This call returns one page. Use listInstanceProfilesPages to read subsequent pages. */
    listInstanceProfiles: bindOperation(listInstanceProfilesOperation),
    /** Lists the instance profiles that have the specified associated IAM role. If there are none, the operation returns an empty list. For more information about instance profiles, go to Using instance profiles in the IAM User Guide. This call returns one page. Use listInstanceProfilesForRolePages to read subsequent pages. */
    listInstanceProfilesForRole: bindOperation(
      listInstanceProfilesForRoleOperation,
    ),
    /** Lists the tags that are attached to the specified IAM virtual multi-factor authentication (MFA) device. The returned list of tags is sorted by tag key. For more information about tagging, see Tagging IAM resources in the IAM User Guide. This call returns one page. Use listMFADeviceTagsPages to read subsequent pages. */
    listMFADeviceTags: bindOperation(listMFADeviceTagsOperation),
    /** Lists the MFA devices for an IAM user. If the request includes a IAM user name, then this operation lists all the MFA devices associated with the specified user. If you do not specify a user name, IAM determines the user name implicitly based on the Amazon Web Services access key ID signing the request for this operation. This call returns one page. Use listMFADevicesPages to read subsequent pages. */
    listMFADevices: bindOperation(listMFADevicesOperation),
    /** Lists the tags that are attached to the specified OpenID Connect (OIDC)-compatible identity provider. The returned list of tags is sorted by tag key. For more information, see About web identity federation. This call returns one page. Use listOpenIDConnectProviderTagsPages to read subsequent pages. */
    listOpenIDConnectProviderTags: bindOperation(
      listOpenIDConnectProviderTagsOperation,
    ),
    /** Lists information about the IAM OpenID Connect (OIDC) provider resource objects defined in the Amazon Web Services account. */
    listOpenIDConnectProviders: bindOperation(
      listOpenIDConnectProvidersOperation,
    ),
    /** Lists the centralized root access features enabled for your organization. For more information, see Centrally manage root access for member accounts. */
    listOrganizationsFeatures: bindOperation(
      listOrganizationsFeaturesOperation,
    ),
    /** Lists all the managed policies that are available in your Amazon Web Services account, including your own customer-defined managed policies and all Amazon Web Services managed policies. This call returns one page. Use listPoliciesPages to read subsequent pages. */
    listPolicies: bindOperation(listPoliciesOperation),
    /** Retrieves a list of policies that the IAM identity (user, group, or role) can use to access each specified service. */
    listPoliciesGrantingServiceAccess: bindOperation(
      listPoliciesGrantingServiceAccessOperation,
    ),
    /** Lists the tags that are attached to the specified IAM customer managed policy. The returned list of tags is sorted by tag key. For more information about tagging, see Tagging IAM resources in the IAM User Guide. This call returns one page. Use listPolicyTagsPages to read subsequent pages. */
    listPolicyTags: bindOperation(listPolicyTagsOperation),
    /** Lists information about the versions of the specified managed policy, including the version that is currently set as the policy's default version. This call returns one page. Use listPolicyVersionsPages to read subsequent pages. */
    listPolicyVersions: bindOperation(listPolicyVersionsOperation),
    /** Lists the names of the inline policies that are embedded in the specified IAM role. This call returns one page. Use listRolePoliciesPages to read subsequent pages. */
    listRolePolicies: bindOperation(listRolePoliciesOperation),
    /** Lists the tags that are attached to the specified role. The returned list of tags is sorted by tag key. For more information about tagging, see Tagging IAM resources in the IAM User Guide. This call returns one page. Use listRoleTagsPages to read subsequent pages. */
    listRoleTags: bindOperation(listRoleTagsOperation),
    /** Lists the IAM roles that have the specified path prefix. If there are none, the operation returns an empty list. For more information about roles, see IAM roles in the IAM User Guide. This call returns one page. Use listRolesPages to read subsequent pages. */
    listRoles: bindOperation(listRolesOperation),
    /** Lists the tags that are attached to the specified Security Assertion Markup Language (SAML) identity provider. The returned list of tags is sorted by tag key. For more information, see About SAML 2.0-based federation. This call returns one page. Use listSAMLProviderTagsPages to read subsequent pages. */
    listSAMLProviderTags: bindOperation(listSAMLProviderTagsOperation),
    /** Lists the SAML provider resource objects defined in IAM in the account. IAM resource-listing operations return a subset of the available attributes for the resource. For example, this operation does not return tags, even though they are an attribute of the returned object. To view all of the information for a SAML provider, see GetSAMLProvider. */
    listSAMLProviders: bindOperation(listSAMLProvidersOperation),
    /** Returns information about the SSH public keys associated with the specified IAM user. If none exists, the operation returns an empty list. This call returns one page. Use listSSHPublicKeysPages to read subsequent pages. */
    listSSHPublicKeys: bindOperation(listSSHPublicKeysOperation),
    /** Lists the tags that are attached to the specified IAM server certificate. The returned list of tags is sorted by tag key. For more information about tagging, see Tagging IAM resources in the IAM User Guide. This call returns one page. Use listServerCertificateTagsPages to read subsequent pages. */
    listServerCertificateTags: bindOperation(
      listServerCertificateTagsOperation,
    ),
    /** Lists the server certificates stored in IAM that have the specified path prefix. If none exist, the operation returns an empty list. This call returns one page. Use listServerCertificatesPages to read subsequent pages. */
    listServerCertificates: bindOperation(listServerCertificatesOperation),
    /** Returns information about the service-specific credentials associated with the specified IAM user. If none exists, the operation returns an empty list. The service-specific credentials returned by this operation are used only for authenticating the IAM user to a specific service. For more information about using service-specific credentials to authenticate to an Amazon Web Services service, refer to the following docs: */
    listServiceSpecificCredentials: bindOperation(
      listServiceSpecificCredentialsOperation,
    ),
    /** Returns information about the signing certificates associated with the specified IAM user. If none exists, the operation returns an empty list. This call returns one page. Use listSigningCertificatesPages to read subsequent pages. */
    listSigningCertificates: bindOperation(listSigningCertificatesOperation),
    /** Lists the names of the inline policies embedded in the specified IAM user. This call returns one page. Use listUserPoliciesPages to read subsequent pages. */
    listUserPolicies: bindOperation(listUserPoliciesOperation),
    /** Lists the tags that are attached to the specified IAM user. The returned list of tags is sorted by tag key. For more information about tagging, see Tagging IAM resources in the IAM User Guide. This call returns one page. Use listUserTagsPages to read subsequent pages. */
    listUserTags: bindOperation(listUserTagsOperation),
    /** Lists the IAM users that have the specified path prefix. If no path prefix is specified, the operation returns all users in the Amazon Web Services account. If there are none, the operation returns an empty list. This call returns one page. Use listUsersPages to read subsequent pages. */
    listUsers: bindOperation(listUsersOperation),
    /** Lists the virtual MFA devices defined in the Amazon Web Services account by assignment status. If you do not specify an assignment status, the operation returns a list of all virtual MFA devices. Assignment status can be Assigned, Unassigned, or Any. This call returns one page. Use listVirtualMFADevicesPages to read subsequent pages. */
    listVirtualMFADevices: bindOperation(listVirtualMFADevicesOperation),
    /** Sets account-level properties for the caller's Amazon Web Services account. Account properties are configuration settings that control account-wide IAM features such as Role Manager. */
    putAccountProperties: bindOperation(putAccountPropertiesOperation),
    /** Adds or updates an inline policy document that is embedded in the specified IAM group. Success means AWS accepted the request. */
    putGroupPolicy: bindOperation(putGroupPolicyOperation),
    /** Adds or updates the policy that is specified as the IAM role's permissions boundary. You can use an Amazon Web Services managed policy or a customer managed policy to set the boundary for a role. Use the boundary to control the maximum permissions that the role can have. Setting a permissions boundary is an advanced feature that can affect the permissions for the role. Success means AWS accepted the request. */
    putRolePermissionsBoundary: bindOperation(
      putRolePermissionsBoundaryOperation,
    ),
    /** Adds or updates an inline policy document that is embedded in the specified IAM role. Success means AWS accepted the request. */
    putRolePolicy: bindOperation(putRolePolicyOperation),
    /** Adds or updates the policy that is specified as the IAM user's permissions boundary. You can use an Amazon Web Services managed policy or a customer managed policy to set the boundary for a user. Use the boundary to control the maximum permissions that the user can have. Setting a permissions boundary is an advanced feature that can affect the permissions for the user. Success means AWS accepted the request. */
    putUserPermissionsBoundary: bindOperation(
      putUserPermissionsBoundaryOperation,
    ),
    /** Adds or updates an inline policy document that is embedded in the specified IAM user. Success means AWS accepted the request. */
    putUserPolicy: bindOperation(putUserPolicyOperation),
    /** Rejects a delegation request, denying the requested temporary access. Success means AWS accepted the request. */
    rejectDelegationRequest: bindOperation(rejectDelegationRequestOperation),
    /** Removes the specified client ID (also known as audience) from the list of client IDs registered for the specified IAM OpenID Connect (OIDC) provider resource object. Success means AWS accepted the request. */
    removeClientIDFromOpenIDConnectProvider: bindOperation(
      removeClientIDFromOpenIDConnectProviderOperation,
    ),
    /** Removes the specified IAM role from the specified Amazon EC2 instance profile. Success means AWS accepted the request. */
    removeRoleFromInstanceProfile: bindOperation(
      removeRoleFromInstanceProfileOperation,
    ),
    /** Removes the specified user from the specified group. Success means AWS accepted the request. */
    removeUserFromGroup: bindOperation(removeUserFromGroupOperation),
    /** Resets the password for a service-specific credential. The new password is Amazon Web Services generated and cryptographically strong. It cannot be configured by the user. Resetting the password immediately invalidates the previous password associated with this user. */
    resetServiceSpecificCredential: bindOperation(
      resetServiceSpecificCredentialOperation,
    ),
    /** Synchronizes the specified MFA device with its IAM resource object on the Amazon Web Services servers. Success means AWS accepted the request. */
    resyncMFADevice: bindOperation(resyncMFADeviceOperation),
    /** Sends the exchange token for an accepted delegation request. Success means AWS accepted the request. */
    sendDelegationToken: bindOperation(sendDelegationTokenOperation),
    /** Sets the specified version of the specified policy as the policy's default (operative) version. Success means AWS accepted the request. */
    setDefaultPolicyVersion: bindOperation(setDefaultPolicyVersionOperation),
    /** Sets the specified version of the global endpoint token as the token version used for the Amazon Web Services account. Success means AWS accepted the request. */
    setSecurityTokenServicePreferences: bindOperation(
      setSecurityTokenServicePreferencesOperation,
    ),
    /** Simulate how a set of IAM policies and optionally a resource-based policy works with a list of API operations and Amazon Web Services resources to determine the policies' effective permissions. The policies are provided as strings. This call returns one page. Use simulateCustomPolicyPages to read subsequent pages. */
    simulateCustomPolicy: bindOperation(simulateCustomPolicyOperation),
    /** Simulate how a set of IAM policies attached to an IAM entity works with a list of API operations and Amazon Web Services resources to determine the policies' effective permissions. The entity can be an IAM user, group, or role. If you specify a user, then the simulation also includes all of the policies that are attached to groups that the user belongs to. You can simulate resources that don't exist in your account. This call returns one page. Use simulatePrincipalPolicyPages to read subsequent pages. */
    simulatePrincipalPolicy: bindOperation(simulatePrincipalPolicyOperation),
    /** Adds one or more tags to an IAM instance profile. If a tag with the same key name already exists, then that tag is overwritten with the new value. Success means AWS accepted the request. */
    tagInstanceProfile: bindOperation(tagInstanceProfileOperation),
    /** Adds one or more tags to an IAM virtual multi-factor authentication (MFA) device. If a tag with the same key name already exists, then that tag is overwritten with the new value. Success means AWS accepted the request. */
    tagMFADevice: bindOperation(tagMFADeviceOperation),
    /** Adds one or more tags to an OpenID Connect (OIDC)-compatible identity provider. For more information about these providers, see About web identity federation. If a tag with the same key name already exists, then that tag is overwritten with the new value. Success means AWS accepted the request. */
    tagOpenIDConnectProvider: bindOperation(tagOpenIDConnectProviderOperation),
    /** Adds one or more tags to an IAM customer managed policy. If a tag with the same key name already exists, then that tag is overwritten with the new value. Success means AWS accepted the request. */
    tagPolicy: bindOperation(tagPolicyOperation),
    /** Adds one or more tags to an IAM role. The role can be a regular role or a service-linked role. If a tag with the same key name already exists, then that tag is overwritten with the new value. Success means AWS accepted the request. */
    tagRole: bindOperation(tagRoleOperation),
    /** Adds one or more tags to a Security Assertion Markup Language (SAML) identity provider. For more information about these providers, see About SAML 2.0-based federation . If a tag with the same key name already exists, then that tag is overwritten with the new value. Success means AWS accepted the request. */
    tagSAMLProvider: bindOperation(tagSAMLProviderOperation),
    /** Adds one or more tags to an IAM server certificate. If a tag with the same key name already exists, then that tag is overwritten with the new value. Success means AWS accepted the request. */
    tagServerCertificate: bindOperation(tagServerCertificateOperation),
    /** Adds one or more tags to an IAM user. If a tag with the same key name already exists, then that tag is overwritten with the new value. Success means AWS accepted the request. */
    tagUser: bindOperation(tagUserOperation),
    /** Removes the specified tags from the IAM instance profile. For more information about tagging, see Tagging IAM resources in the IAM User Guide. Success means AWS accepted the request. */
    untagInstanceProfile: bindOperation(untagInstanceProfileOperation),
    /** Removes the specified tags from the IAM virtual multi-factor authentication (MFA) device. For more information about tagging, see Tagging IAM resources in the IAM User Guide. Success means AWS accepted the request. */
    untagMFADevice: bindOperation(untagMFADeviceOperation),
    /** Removes the specified tags from the specified OpenID Connect (OIDC)-compatible identity provider in IAM. For more information about OIDC providers, see About web identity federation. For more information about tagging, see Tagging IAM resources in the IAM User Guide. Success means AWS accepted the request. */
    untagOpenIDConnectProvider: bindOperation(
      untagOpenIDConnectProviderOperation,
    ),
    /** Removes the specified tags from the customer managed policy. For more information about tagging, see Tagging IAM resources in the IAM User Guide. Success means AWS accepted the request. */
    untagPolicy: bindOperation(untagPolicyOperation),
    /** Removes the specified tags from the role. For more information about tagging, see Tagging IAM resources in the IAM User Guide. Success means AWS accepted the request. */
    untagRole: bindOperation(untagRoleOperation),
    /** Removes the specified tags from the specified Security Assertion Markup Language (SAML) identity provider in IAM. For more information about these providers, see About web identity federation. For more information about tagging, see Tagging IAM resources in the IAM User Guide. Success means AWS accepted the request. */
    untagSAMLProvider: bindOperation(untagSAMLProviderOperation),
    /** Removes the specified tags from the IAM server certificate. For more information about tagging, see Tagging IAM resources in the IAM User Guide. Success means AWS accepted the request. */
    untagServerCertificate: bindOperation(untagServerCertificateOperation),
    /** Removes the specified tags from the user. For more information about tagging, see Tagging IAM resources in the IAM User Guide. Success means AWS accepted the request. */
    untagUser: bindOperation(untagUserOperation),
    /** Changes the status of the specified access key from Active to Inactive, or vice versa. This operation can be used to disable a user's key as part of a key rotation workflow. Success means AWS accepted the request. */
    updateAccessKey: bindOperation(updateAccessKeyOperation),
    /** Updates the password policy settings for the Amazon Web Services account. Success means AWS accepted the request. */
    updateAccountPasswordPolicy: bindOperation(
      updateAccountPasswordPolicyOperation,
    ),
    /** Updates the policy that grants an IAM entity permission to assume a role. This is typically referred to as the "role trust policy". For more information about roles, see Using roles to delegate permissions and federate identities. Success means AWS accepted the request. */
    updateAssumeRolePolicy: bindOperation(updateAssumeRolePolicyOperation),
    /** Updates an existing delegation request with additional information. When the delegation request is updated, it reaches the PENDING_APPROVAL state. Success means AWS accepted the request. */
    updateDelegationRequest: bindOperation(updateDelegationRequestOperation),
    /** Updates the name and/or the path of the specified IAM group. Success means AWS accepted the request. */
    updateGroup: bindOperation(updateGroupOperation),
    /** Changes the password for the specified IAM user. You can use the CLI, the Amazon Web Services API, or the Users page in the IAM console to change the password for any IAM user. Use ChangePassword to change your own password in the My Security Credentials page in the Amazon Web Services Management Console. Success means AWS accepted the request. */
    updateLoginProfile: bindOperation(updateLoginProfileOperation),
    /** Replaces the existing list of server certificate thumbprints associated with an OpenID Connect (OIDC) provider resource object with a new list of thumbprints. Success means AWS accepted the request. */
    updateOpenIDConnectProviderThumbprint: bindOperation(
      updateOpenIDConnectProviderThumbprintOperation,
    ),
    /** Updates the description or maximum session duration setting of a role. */
    updateRole: bindOperation(updateRoleOperation),
    /** Use UpdateRole instead. */
    updateRoleDescription: bindOperation(updateRoleDescriptionOperation),
    /** Updates the metadata document, SAML encryption settings, and private keys for an existing SAML provider. To rotate private keys, add your new private key and then remove the old key in a separate request. */
    updateSAMLProvider: bindOperation(updateSAMLProviderOperation),
    /** Sets the status of an IAM user's SSH public key to active or inactive. SSH public keys that are inactive cannot be used for authentication. This operation can be used to disable a user's SSH public key as part of a key rotation work flow. Success means AWS accepted the request. */
    updateSSHPublicKey: bindOperation(updateSSHPublicKeyOperation),
    /** Updates the name and/or the path of the specified server certificate stored in IAM. Success means AWS accepted the request. */
    updateServerCertificate: bindOperation(updateServerCertificateOperation),
    /** Sets the status of a service-specific credential to Active or Inactive. Service-specific credentials that are inactive cannot be used for authentication to the service. This operation can be used to disable a user's service-specific credential as part of a credential rotation work flow. Success means AWS accepted the request. */
    updateServiceSpecificCredential: bindOperation(
      updateServiceSpecificCredentialOperation,
    ),
    /** Changes the status of the specified user signing certificate from active to disabled, or vice versa. This operation can be used to disable an IAM user's signing certificate as part of a certificate rotation work flow. Success means AWS accepted the request. */
    updateSigningCertificate: bindOperation(updateSigningCertificateOperation),
    /** Updates the name and/or the path of the specified IAM user. Success means AWS accepted the request. */
    updateUser: bindOperation(updateUserOperation),
    /** Uploads an SSH public key and associates it with the specified IAM user. */
    uploadSSHPublicKey: bindOperation(uploadSSHPublicKeyOperation),
    /** Uploads a server certificate entity for the Amazon Web Services account. The server certificate entity includes a public key certificate, a private key, and an optional certificate chain, which should all be PEM-encoded. */
    uploadServerCertificate: bindOperation(uploadServerCertificateOperation),
    /** Uploads an X.509 signing certificate and associates it with the specified IAM user. Some Amazon Web Services services require you to use certificates to validate requests that are signed with a corresponding private key. When you upload the certificate, its default status is Active. */
    uploadSigningCertificate: bindOperation(uploadSigningCertificateOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getAccountAuthorizationDetailsPages: bindOperationPages(
      getAccountAuthorizationDetailsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getGroupPages: bindOperationPages(getGroupOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAccessKeysPages: bindOperationPages(listAccessKeysOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAccountAliasesPages: bindOperationPages(listAccountAliasesOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAttachedGroupPoliciesPages: bindOperationPages(
      listAttachedGroupPoliciesOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAttachedRolePoliciesPages: bindOperationPages(
      listAttachedRolePoliciesOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAttachedUserPoliciesPages: bindOperationPages(
      listAttachedUserPoliciesOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listEntitiesForPolicyPages: bindOperationPages(
      listEntitiesForPolicyOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listGroupPoliciesPages: bindOperationPages(listGroupPoliciesOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listGroupsPages: bindOperationPages(listGroupsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listGroupsForUserPages: bindOperationPages(listGroupsForUserOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listInstanceProfileTagsPages: bindOperationPages(
      listInstanceProfileTagsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listInstanceProfilesPages: bindOperationPages(
      listInstanceProfilesOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listInstanceProfilesForRolePages: bindOperationPages(
      listInstanceProfilesForRoleOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listMFADeviceTagsPages: bindOperationPages(listMFADeviceTagsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listMFADevicesPages: bindOperationPages(listMFADevicesOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listOpenIDConnectProviderTagsPages: bindOperationPages(
      listOpenIDConnectProviderTagsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPoliciesPages: bindOperationPages(listPoliciesOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPolicyTagsPages: bindOperationPages(listPolicyTagsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPolicyVersionsPages: bindOperationPages(listPolicyVersionsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listRolePoliciesPages: bindOperationPages(listRolePoliciesOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listRoleTagsPages: bindOperationPages(listRoleTagsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listRolesPages: bindOperationPages(listRolesOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listSAMLProviderTagsPages: bindOperationPages(
      listSAMLProviderTagsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listSSHPublicKeysPages: bindOperationPages(listSSHPublicKeysOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listServerCertificateTagsPages: bindOperationPages(
      listServerCertificateTagsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listServerCertificatesPages: bindOperationPages(
      listServerCertificatesOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listSigningCertificatesPages: bindOperationPages(
      listSigningCertificatesOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listUserPoliciesPages: bindOperationPages(listUserPoliciesOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listUserTagsPages: bindOperationPages(listUserTagsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listUsersPages: bindOperationPages(listUsersOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listVirtualMFADevicesPages: bindOperationPages(
      listVirtualMFADevicesOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    simulateCustomPolicyPages: bindOperationPages(
      simulateCustomPolicyOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    simulatePrincipalPolicyPages: bindOperationPages(
      simulatePrincipalPolicyOperation,
    ),
  };
});
