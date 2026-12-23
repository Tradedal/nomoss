import {
  awsQueryClient as AwsClient,
  awsQueryOperationClient as AwsOperationClient,
  awsQueryOperation,
} from "@nomoss/aws-sdk/rest-xml-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { Void } from "effect/Schema";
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
  CreateWorkloadIdentityProviderOutboundSignerRequest,
  CreateWorkloadIdentityProviderOutboundSignerResponse,
  CreateWorkloadIdentityProviderRequest,
  CreateWorkloadIdentityProviderResponse,
  CreateWorkloadIdentityTemplateRequest,
  CreateWorkloadIdentityTemplateResponse,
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
  DeleteWorkloadIdentityProviderOutboundSignerRequest,
  DeleteWorkloadIdentityProviderOutboundSignerResponse,
  DeleteWorkloadIdentityProviderRequest,
  DeleteWorkloadIdentityProviderResourcePolicyRequest,
  DeleteWorkloadIdentityProviderResourcePolicyResponse,
  DeleteWorkloadIdentityProviderResponse,
  DeleteWorkloadIdentityTemplateAttestationPolicyRequest,
  DeleteWorkloadIdentityTemplateAttestationPolicyResponse,
  DeleteWorkloadIdentityTemplateRequest,
  DeleteWorkloadIdentityTemplateResponse,
  DetachGroupPolicyRequest,
  DetachRolePolicyRequest,
  DetachUserPolicyRequest,
  DisableOrganizationLevelResourcesRequest,
  DisableOrganizationLevelResourcesResponse,
  DisableOrganizationsRootCredentialsManagementRequest,
  DisableOrganizationsRootCredentialsManagementResponse,
  DisableOrganizationsRootSessionsRequest,
  DisableOrganizationsRootSessionsResponse,
  DisableWorkloadIdentityProviderOutboundSignerRequest,
  DisableWorkloadIdentityProviderOutboundSignerResponse,
  DuplicateCertificateException,
  DuplicateSSHPublicKeyException,
  EnableMFADeviceRequest,
  EnableOrganizationLevelResourcesRequest,
  EnableOrganizationLevelResourcesResponse,
  EnableOrganizationsRootCredentialsManagementRequest,
  EnableOrganizationsRootCredentialsManagementResponse,
  EnableOrganizationsRootSessionsRequest,
  EnableOrganizationsRootSessionsResponse,
  EnableOutboundWebIdentityFederationResponse,
  EnableWorkloadIdentityProviderOutboundSignerRequest,
  EnableWorkloadIdentityProviderOutboundSignerResponse,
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
  GetWorkloadIdentityProviderDeletionStatusRequest,
  GetWorkloadIdentityProviderDeletionStatusResponse,
  GetWorkloadIdentityProviderRequest,
  GetWorkloadIdentityProviderResourcePolicyRequest,
  GetWorkloadIdentityProviderResourcePolicyResponse,
  GetWorkloadIdentityProviderResponse,
  GetWorkloadIdentityTemplateAttestationPolicyRequest,
  GetWorkloadIdentityTemplateAttestationPolicyResponse,
  GetWorkloadIdentityTemplateRequest,
  GetWorkloadIdentityTemplateResponse,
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
  ListWorkloadIdentityProviderOutboundSignersRequest,
  ListWorkloadIdentityProviderOutboundSignersResponse,
  ListWorkloadIdentityProvidersRequest,
  ListWorkloadIdentityProvidersResponse,
  ListWorkloadIdentityProviderTagsRequest,
  ListWorkloadIdentityProviderTagsResponse,
  ListWorkloadIdentityTemplatesRequest,
  ListWorkloadIdentityTemplatesResponse,
  ListWorkloadIdentityTemplateTagsRequest,
  ListWorkloadIdentityTemplateTagsResponse,
  MalformedCertificateException,
  MalformedPolicyDocumentException,
  NameConflictException,
  NoSuchEntityException,
  OpenIdIdpCommunicationErrorException,
  OrganizationLevelResourcesExistException,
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
  PutWorkloadIdentityProviderResourcePolicyRequest,
  PutWorkloadIdentityProviderResourcePolicyResponse,
  PutWorkloadIdentityTemplateAttestationPolicyRequest,
  PutWorkloadIdentityTemplateAttestationPolicyResponse,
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
  TagWorkloadIdentityProviderRequest,
  TagWorkloadIdentityTemplateRequest,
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
  UntagWorkloadIdentityProviderRequest,
  UntagWorkloadIdentityTemplateRequest,
  UpdateAccessKeyRequest,
  UpdateAccountPasswordPolicyRequest,
  UpdateAssumeRolePolicyRequest,
  UpdateDelegationRequestRequest,
  UpdateGroupRequest,
  UpdateLoginProfileRequest,
  UpdateOpenIDConnectProviderRequest,
  UpdateOpenIDConnectProviderThumbprintRequest,
  UpdateRoleDescriptionRequest,
  UpdateRoleDescriptionResponse,
  UpdateRoleRequest,
  UpdateSAMLProviderRequest,
  UpdateSAMLProviderResponse,
  UpdateServerCertificateRequest,
  UpdateServiceSpecificCredentialRequest,
  UpdateSigningCertificateRequest,
  UpdateSSHPublicKeyRequest,
  UpdateUserRequest,
  UpdateWorkloadIdentityProviderOutboundSignerRequest,
  UpdateWorkloadIdentityProviderOutboundSignerResponse,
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
  schema: ConcurrentModificationException,
};

const iamErrorNoSuchEntityException = {
  name: "NoSuchEntityException",
  code: "NoSuchEntity",
  retryable: null,
  schema: NoSuchEntityException,
};

const iamErrorServiceFailureException = {
  name: "ServiceFailureException",
  code: "ServiceFailure",
  retryable: null,
  schema: ServiceFailureException,
};

const iamErrorEntityAlreadyExistsException = {
  name: "EntityAlreadyExistsException",
  code: "EntityAlreadyExists",
  retryable: null,
  schema: EntityAlreadyExistsException,
};

const iamErrorInvalidInputException = {
  name: "InvalidInputException",
  code: "InvalidInput",
  retryable: null,
  schema: InvalidInputException,
};

const iamErrorLimitExceededException = {
  name: "LimitExceededException",
  code: "LimitExceeded",
  retryable: null,
  schema: LimitExceededException,
};

const iamErrorMalformedPolicyDocumentException = {
  name: "MalformedPolicyDocumentException",
  code: "MalformedPolicyDocument",
  retryable: null,
  schema: MalformedPolicyDocumentException,
};

const iamErrorNameConflictException = {
  name: "NameConflictException",
  code: "NameConflict",
  retryable: null,
  schema: NameConflictException,
};

const iamErrorRoleModifiedException = {
  name: "RoleModifiedException",
  code: "RoleModified",
  retryable: null,
  schema: RoleModifiedException,
};

const iamErrorRoleTemplateDisabledException = {
  name: "RoleTemplateDisabledException",
  code: "RoleTemplateDisabled",
  retryable: null,
  schema: RoleTemplateDisabledException,
};

const iamErrorUnmodifiableEntityException = {
  name: "UnmodifiableEntityException",
  code: "UnmodifiableEntity",
  retryable: null,
  schema: UnmodifiableEntityException,
};

const iamErrorPolicyNotAttachableException = {
  name: "PolicyNotAttachableException",
  code: "PolicyNotAttachable",
  retryable: null,
  schema: PolicyNotAttachableException,
};

const iamErrorEntityTemporarilyUnmodifiableException = {
  name: "EntityTemporarilyUnmodifiableException",
  code: "EntityTemporarilyUnmodifiable",
  retryable: null,
  schema: EntityTemporarilyUnmodifiableException,
};

const iamErrorInvalidUserTypeException = {
  name: "InvalidUserTypeException",
  code: "InvalidUserType",
  retryable: null,
  schema: InvalidUserTypeException,
};

const iamErrorPasswordPolicyViolationException = {
  name: "PasswordPolicyViolationException",
  code: "PasswordPolicyViolation",
  retryable: null,
  schema: PasswordPolicyViolationException,
};

const iamErrorOpenIdIdpCommunicationErrorException = {
  name: "OpenIdIdpCommunicationErrorException",
  code: "OpenIdIdpCommunicationError",
  retryable: null,
  schema: OpenIdIdpCommunicationErrorException,
};

const iamErrorServiceNotSupportedException = {
  name: "ServiceNotSupportedException",
  code: "NotSupportedService",
  retryable: null,
  schema: ServiceNotSupportedException,
};

const iamErrorDeleteConflictException = {
  name: "DeleteConflictException",
  code: "DeleteConflict",
  retryable: null,
  schema: DeleteConflictException,
};

const iamErrorCallerIsNotManagementAccountException = {
  name: "CallerIsNotManagementAccountException",
  retryable: null,
  schema: CallerIsNotManagementAccountException,
};

const iamErrorOrganizationLevelResourcesExistException = {
  name: "OrganizationLevelResourcesExistException",
  retryable: null,
  schema: OrganizationLevelResourcesExistException,
};

const iamErrorOrganizationNotFoundException = {
  name: "OrganizationNotFoundException",
  retryable: null,
  schema: OrganizationNotFoundException,
};

const iamErrorOrganizationNotInAllFeaturesModeException = {
  name: "OrganizationNotInAllFeaturesModeException",
  retryable: null,
  schema: OrganizationNotInAllFeaturesModeException,
};

const iamErrorServiceAccessNotEnabledException = {
  name: "ServiceAccessNotEnabledException",
  retryable: null,
  schema: ServiceAccessNotEnabledException,
};

const iamErrorAccountNotManagementOrDelegatedAdministratorException = {
  name: "AccountNotManagementOrDelegatedAdministratorException",
  retryable: null,
  schema: AccountNotManagementOrDelegatedAdministratorException,
};

const iamErrorFeatureDisabledException = {
  name: "FeatureDisabledException",
  code: "FeatureDisabled",
  retryable: null,
  schema: FeatureDisabledException,
};

const iamErrorInvalidAuthenticationCodeException = {
  name: "InvalidAuthenticationCodeException",
  code: "InvalidAuthenticationCode",
  retryable: null,
  schema: InvalidAuthenticationCodeException,
};

const iamErrorFeatureEnabledException = {
  name: "FeatureEnabledException",
  code: "FeatureEnabled",
  retryable: null,
  schema: FeatureEnabledException,
};

const iamErrorReportGenerationLimitExceededException = {
  name: "ReportGenerationLimitExceededException",
  code: "ReportGenerationLimitExceeded",
  retryable: null,
  schema: ReportGenerationLimitExceededException,
};

const iamErrorCredentialReportExpiredException = {
  name: "CredentialReportExpiredException",
  code: "ReportExpired",
  retryable: null,
  schema: CredentialReportExpiredException,
};

const iamErrorCredentialReportNotPresentException = {
  name: "CredentialReportNotPresentException",
  code: "ReportNotPresent",
  retryable: null,
  schema: CredentialReportNotPresentException,
};

const iamErrorCredentialReportNotReadyException = {
  name: "CredentialReportNotReadyException",
  code: "ReportInProgress",
  retryable: null,
  schema: CredentialReportNotReadyException,
};

const iamErrorUnrecognizedPublicKeyEncodingException = {
  name: "UnrecognizedPublicKeyEncodingException",
  code: "UnrecognizedPublicKeyEncoding",
  retryable: null,
  schema: UnrecognizedPublicKeyEncodingException,
};

const iamErrorPolicyEvaluationException = {
  name: "PolicyEvaluationException",
  code: "PolicyEvaluation",
  retryable: null,
  schema: PolicyEvaluationException,
};

const iamErrorDuplicateSSHPublicKeyException = {
  name: "DuplicateSSHPublicKeyException",
  code: "DuplicateSSHPublicKey",
  retryable: null,
  schema: DuplicateSSHPublicKeyException,
};

const iamErrorInvalidPublicKeyException = {
  name: "InvalidPublicKeyException",
  code: "InvalidPublicKey",
  retryable: null,
  schema: InvalidPublicKeyException,
};

const iamErrorKeyPairMismatchException = {
  name: "KeyPairMismatchException",
  code: "KeyPairMismatch",
  retryable: null,
  schema: KeyPairMismatchException,
};

const iamErrorMalformedCertificateException = {
  name: "MalformedCertificateException",
  code: "MalformedCertificate",
  retryable: null,
  schema: MalformedCertificateException,
};

const iamErrorDuplicateCertificateException = {
  name: "DuplicateCertificateException",
  code: "DuplicateCertificate",
  retryable: null,
  schema: DuplicateCertificateException,
};

const iamErrorInvalidCertificateException = {
  name: "InvalidCertificateException",
  code: "InvalidCertificate",
  retryable: null,
  schema: InvalidCertificateException,
};

const acceptDelegationRequestOperation = () =>
  queryOperation({
    name: "AcceptDelegationRequest",
    input: AcceptDelegationRequestRequest,
    output: Void,
    errors: [
      iamErrorConcurrentModificationException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const acquireRoleOperation = () =>
  queryOperation({
    name: "AcquireRole",
    input: AcquireRoleRequest,
    output: AcquireRoleResponse,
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
    input: AddClientIDToOpenIDConnectProviderRequest,
    output: Void,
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
    input: AddRoleToInstanceProfileRequest,
    output: Void,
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
    input: AddUserToGroupRequest,
    output: Void,
    errors: [
      iamErrorLimitExceededException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const associateDelegationRequestOperation = () =>
  queryOperation({
    name: "AssociateDelegationRequest",
    input: AssociateDelegationRequestRequest,
    output: Void,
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
    input: AttachGroupPolicyRequest,
    output: Void,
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
    input: AttachRolePolicyRequest,
    output: Void,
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
    input: AttachUserPolicyRequest,
    output: Void,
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
    input: ChangePasswordRequest,
    output: Void,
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
    input: CreateAccessKeyRequest,
    output: CreateAccessKeyResponse,
    errors: [
      iamErrorLimitExceededException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const createAccountAliasOperation = () =>
  queryOperation({
    name: "CreateAccountAlias",
    input: CreateAccountAliasRequest,
    output: Void,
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
    input: CreateDelegationRequestRequest,
    output: CreateDelegationRequestResponse,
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
    input: CreateGroupRequest,
    output: CreateGroupResponse,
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
    input: CreateInstanceProfileRequest,
    output: CreateInstanceProfileResponse,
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
    input: CreateLoginProfileRequest,
    output: CreateLoginProfileResponse,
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
    input: CreateOpenIDConnectProviderRequest,
    output: CreateOpenIDConnectProviderResponse,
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
    input: CreatePolicyRequest,
    output: CreatePolicyResponse,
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
    input: CreatePolicyVersionRequest,
    output: CreatePolicyVersionResponse,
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
    input: CreateRoleRequest,
    output: CreateRoleResponse,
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
    input: CreateSAMLProviderRequest,
    output: CreateSAMLProviderResponse,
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
    input: CreateServiceLinkedRoleRequest,
    output: CreateServiceLinkedRoleResponse,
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
    input: CreateServiceSpecificCredentialRequest,
    output: CreateServiceSpecificCredentialResponse,
    errors: [
      iamErrorLimitExceededException,
      iamErrorNoSuchEntityException,
      iamErrorServiceNotSupportedException,
    ],
  } as const);

const createUserOperation = () =>
  queryOperation({
    name: "CreateUser",
    input: CreateUserRequest,
    output: CreateUserResponse,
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
    input: CreateVirtualMFADeviceRequest,
    output: CreateVirtualMFADeviceResponse,
    errors: [
      iamErrorConcurrentModificationException,
      iamErrorEntityAlreadyExistsException,
      iamErrorInvalidInputException,
      iamErrorLimitExceededException,
      iamErrorServiceFailureException,
    ],
  } as const);

const createWorkloadIdentityProviderOperation = () =>
  queryOperation({
    name: "CreateWorkloadIdentityProvider",
    input: CreateWorkloadIdentityProviderRequest,
    output: CreateWorkloadIdentityProviderResponse,
    errors: [
      iamErrorConcurrentModificationException,
      iamErrorEntityAlreadyExistsException,
      iamErrorInvalidInputException,
      iamErrorLimitExceededException,
      iamErrorServiceFailureException,
    ],
  } as const);

const createWorkloadIdentityProviderOutboundSignerOperation = () =>
  queryOperation({
    name: "CreateWorkloadIdentityProviderOutboundSigner",
    input: CreateWorkloadIdentityProviderOutboundSignerRequest,
    output: CreateWorkloadIdentityProviderOutboundSignerResponse,
    errors: [
      iamErrorConcurrentModificationException,
      iamErrorEntityAlreadyExistsException,
      iamErrorInvalidInputException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const createWorkloadIdentityTemplateOperation = () =>
  queryOperation({
    name: "CreateWorkloadIdentityTemplate",
    input: CreateWorkloadIdentityTemplateRequest,
    output: CreateWorkloadIdentityTemplateResponse,
    errors: [
      iamErrorConcurrentModificationException,
      iamErrorEntityAlreadyExistsException,
      iamErrorInvalidInputException,
      iamErrorLimitExceededException,
      iamErrorMalformedPolicyDocumentException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const deactivateMFADeviceOperation = () =>
  queryOperation({
    name: "DeactivateMFADevice",
    input: DeactivateMFADeviceRequest,
    output: Void,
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
    input: DeleteAccessKeyRequest,
    output: Void,
    errors: [
      iamErrorLimitExceededException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const deleteAccountAliasOperation = () =>
  queryOperation({
    name: "DeleteAccountAlias",
    input: DeleteAccountAliasRequest,
    output: Void,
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
    input: Unit,
    output: Void,
    errors: [
      iamErrorLimitExceededException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const deleteGroupOperation = () =>
  queryOperation({
    name: "DeleteGroup",
    input: DeleteGroupRequest,
    output: Void,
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
    input: DeleteGroupPolicyRequest,
    output: Void,
    errors: [
      iamErrorLimitExceededException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const deleteInstanceProfileOperation = () =>
  queryOperation({
    name: "DeleteInstanceProfile",
    input: DeleteInstanceProfileRequest,
    output: Void,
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
    input: DeleteLoginProfileRequest,
    output: Void,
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
    input: DeleteOpenIDConnectProviderRequest,
    output: Void,
    errors: [
      iamErrorConcurrentModificationException,
      iamErrorInvalidInputException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const deletePolicyOperation = () =>
  queryOperation({
    name: "DeletePolicy",
    input: DeletePolicyRequest,
    output: Void,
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
    input: DeletePolicyVersionRequest,
    output: Void,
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
    input: DeleteRoleRequest,
    output: Void,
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
    input: DeleteRolePermissionsBoundaryRequest,
    output: Void,
    errors: [
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
      iamErrorUnmodifiableEntityException,
    ],
  } as const);

const deleteRolePolicyOperation = () =>
  queryOperation({
    name: "DeleteRolePolicy",
    input: DeleteRolePolicyRequest,
    output: Void,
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
    input: DeleteSAMLProviderRequest,
    output: Void,
    errors: [
      iamErrorConcurrentModificationException,
      iamErrorInvalidInputException,
      iamErrorLimitExceededException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const deleteSSHPublicKeyOperation = () =>
  queryOperation({
    name: "DeleteSSHPublicKey",
    input: DeleteSSHPublicKeyRequest,
    output: Void,
    errors: [iamErrorNoSuchEntityException],
  } as const);

const deleteServerCertificateOperation = () =>
  queryOperation({
    name: "DeleteServerCertificate",
    input: DeleteServerCertificateRequest,
    output: Void,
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
    input: DeleteServiceLinkedRoleRequest,
    output: DeleteServiceLinkedRoleResponse,
    errors: [
      iamErrorLimitExceededException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const deleteServiceSpecificCredentialOperation = () =>
  queryOperation({
    name: "DeleteServiceSpecificCredential",
    input: DeleteServiceSpecificCredentialRequest,
    output: Void,
    errors: [iamErrorNoSuchEntityException],
  } as const);

const deleteSigningCertificateOperation = () =>
  queryOperation({
    name: "DeleteSigningCertificate",
    input: DeleteSigningCertificateRequest,
    output: Void,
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
    input: DeleteUserRequest,
    output: Void,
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
    input: DeleteUserPermissionsBoundaryRequest,
    output: Void,
    errors: [iamErrorNoSuchEntityException, iamErrorServiceFailureException],
  } as const);

const deleteUserPolicyOperation = () =>
  queryOperation({
    name: "DeleteUserPolicy",
    input: DeleteUserPolicyRequest,
    output: Void,
    errors: [
      iamErrorLimitExceededException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const deleteVirtualMFADeviceOperation = () =>
  queryOperation({
    name: "DeleteVirtualMFADevice",
    input: DeleteVirtualMFADeviceRequest,
    output: Void,
    errors: [
      iamErrorConcurrentModificationException,
      iamErrorDeleteConflictException,
      iamErrorLimitExceededException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const deleteWorkloadIdentityProviderOperation = () =>
  queryOperation({
    name: "DeleteWorkloadIdentityProvider",
    input: DeleteWorkloadIdentityProviderRequest,
    output: DeleteWorkloadIdentityProviderResponse,
    errors: [
      iamErrorConcurrentModificationException,
      iamErrorDeleteConflictException,
      iamErrorInvalidInputException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const deleteWorkloadIdentityProviderOutboundSignerOperation = () =>
  queryOperation({
    name: "DeleteWorkloadIdentityProviderOutboundSigner",
    input: DeleteWorkloadIdentityProviderOutboundSignerRequest,
    output: DeleteWorkloadIdentityProviderOutboundSignerResponse,
    errors: [
      iamErrorConcurrentModificationException,
      iamErrorInvalidInputException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const deleteWorkloadIdentityProviderResourcePolicyOperation = () =>
  queryOperation({
    name: "DeleteWorkloadIdentityProviderResourcePolicy",
    input: DeleteWorkloadIdentityProviderResourcePolicyRequest,
    output: DeleteWorkloadIdentityProviderResourcePolicyResponse,
    errors: [
      iamErrorConcurrentModificationException,
      iamErrorInvalidInputException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const deleteWorkloadIdentityTemplateOperation = () =>
  queryOperation({
    name: "DeleteWorkloadIdentityTemplate",
    input: DeleteWorkloadIdentityTemplateRequest,
    output: DeleteWorkloadIdentityTemplateResponse,
    errors: [
      iamErrorConcurrentModificationException,
      iamErrorInvalidInputException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const deleteWorkloadIdentityTemplateAttestationPolicyOperation = () =>
  queryOperation({
    name: "DeleteWorkloadIdentityTemplateAttestationPolicy",
    input: DeleteWorkloadIdentityTemplateAttestationPolicyRequest,
    output: DeleteWorkloadIdentityTemplateAttestationPolicyResponse,
    errors: [
      iamErrorConcurrentModificationException,
      iamErrorInvalidInputException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const detachGroupPolicyOperation = () =>
  queryOperation({
    name: "DetachGroupPolicy",
    input: DetachGroupPolicyRequest,
    output: Void,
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
    input: DetachRolePolicyRequest,
    output: Void,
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
    input: DetachUserPolicyRequest,
    output: Void,
    errors: [
      iamErrorInvalidInputException,
      iamErrorLimitExceededException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const disableOrganizationLevelResourcesOperation = () =>
  queryOperation({
    name: "DisableOrganizationLevelResources",
    input: DisableOrganizationLevelResourcesRequest,
    output: DisableOrganizationLevelResourcesResponse,
    errors: [
      iamErrorCallerIsNotManagementAccountException,
      iamErrorOrganizationLevelResourcesExistException,
      iamErrorOrganizationNotFoundException,
      iamErrorOrganizationNotInAllFeaturesModeException,
      iamErrorServiceAccessNotEnabledException,
      iamErrorServiceFailureException,
    ],
  } as const);

const disableOrganizationsRootCredentialsManagementOperation = () =>
  queryOperation({
    name: "DisableOrganizationsRootCredentialsManagement",
    input: DisableOrganizationsRootCredentialsManagementRequest,
    output: DisableOrganizationsRootCredentialsManagementResponse,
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
    input: DisableOrganizationsRootSessionsRequest,
    output: DisableOrganizationsRootSessionsResponse,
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
    input: Unit,
    output: Void,
    errors: [iamErrorFeatureDisabledException],
  } as const);

const disableWorkloadIdentityProviderOutboundSignerOperation = () =>
  queryOperation({
    name: "DisableWorkloadIdentityProviderOutboundSigner",
    input: DisableWorkloadIdentityProviderOutboundSignerRequest,
    output: DisableWorkloadIdentityProviderOutboundSignerResponse,
    errors: [
      iamErrorConcurrentModificationException,
      iamErrorInvalidInputException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const enableMFADeviceOperation = () =>
  queryOperation({
    name: "EnableMFADevice",
    input: EnableMFADeviceRequest,
    output: Void,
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

const enableOrganizationLevelResourcesOperation = () =>
  queryOperation({
    name: "EnableOrganizationLevelResources",
    input: EnableOrganizationLevelResourcesRequest,
    output: EnableOrganizationLevelResourcesResponse,
    errors: [
      iamErrorCallerIsNotManagementAccountException,
      iamErrorOrganizationNotFoundException,
      iamErrorOrganizationNotInAllFeaturesModeException,
      iamErrorServiceAccessNotEnabledException,
      iamErrorServiceFailureException,
    ],
  } as const);

const enableOrganizationsRootCredentialsManagementOperation = () =>
  queryOperation({
    name: "EnableOrganizationsRootCredentialsManagement",
    input: EnableOrganizationsRootCredentialsManagementRequest,
    output: EnableOrganizationsRootCredentialsManagementResponse,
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
    input: EnableOrganizationsRootSessionsRequest,
    output: EnableOrganizationsRootSessionsResponse,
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
    input: Unit,
    output: EnableOutboundWebIdentityFederationResponse,
    errors: [iamErrorFeatureEnabledException],
  } as const);

const enableWorkloadIdentityProviderOutboundSignerOperation = () =>
  queryOperation({
    name: "EnableWorkloadIdentityProviderOutboundSigner",
    input: EnableWorkloadIdentityProviderOutboundSignerRequest,
    output: EnableWorkloadIdentityProviderOutboundSignerResponse,
    errors: [
      iamErrorConcurrentModificationException,
      iamErrorInvalidInputException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const generateCredentialReportOperation = () =>
  queryOperation({
    name: "GenerateCredentialReport",
    input: Unit,
    output: GenerateCredentialReportResponse,
    errors: [iamErrorLimitExceededException, iamErrorServiceFailureException],
  } as const);

const generateOrganizationsAccessReportOperation = () =>
  queryOperation({
    name: "GenerateOrganizationsAccessReport",
    input: GenerateOrganizationsAccessReportRequest,
    output: GenerateOrganizationsAccessReportResponse,
    errors: [iamErrorReportGenerationLimitExceededException],
  } as const);

const generateServiceLastAccessedDetailsOperation = () =>
  queryOperation({
    name: "GenerateServiceLastAccessedDetails",
    input: GenerateServiceLastAccessedDetailsRequest,
    output: GenerateServiceLastAccessedDetailsResponse,
    errors: [iamErrorInvalidInputException, iamErrorNoSuchEntityException],
  } as const);

const getAccessKeyLastUsedOperation = () =>
  queryOperation({
    name: "GetAccessKeyLastUsed",
    input: GetAccessKeyLastUsedRequest,
    output: GetAccessKeyLastUsedResponse,
    errors: [],
  } as const);

const getAccountAuthorizationDetailsOperation = () =>
  queryOperation({
    name: "GetAccountAuthorizationDetails",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: GetAccountAuthorizationDetailsRequest,
    output: GetAccountAuthorizationDetailsResponse,
    errors: [iamErrorServiceFailureException],
  } as const);

const getAccountPasswordPolicyOperation = () =>
  queryOperation({
    name: "GetAccountPasswordPolicy",
    input: Unit,
    output: GetAccountPasswordPolicyResponse,
    errors: [iamErrorNoSuchEntityException, iamErrorServiceFailureException],
  } as const);

const getAccountPropertiesOperation = () =>
  queryOperation({
    name: "GetAccountProperties",
    input: GetAccountPropertiesRequest,
    output: GetAccountPropertiesResponse,
    errors: [iamErrorInvalidInputException, iamErrorServiceFailureException],
  } as const);

const getAccountSummaryOperation = () =>
  queryOperation({
    name: "GetAccountSummary",
    input: Unit,
    output: GetAccountSummaryResponse,
    errors: [iamErrorServiceFailureException],
  } as const);

const getContextKeysForCustomPolicyOperation = () =>
  queryOperation({
    name: "GetContextKeysForCustomPolicy",
    input: GetContextKeysForCustomPolicyRequest,
    output: GetContextKeysForPolicyResponse,
    errors: [iamErrorInvalidInputException],
  } as const);

const getContextKeysForPrincipalPolicyOperation = () =>
  queryOperation({
    name: "GetContextKeysForPrincipalPolicy",
    input: GetContextKeysForPrincipalPolicyRequest,
    output: GetContextKeysForPolicyResponse,
    errors: [iamErrorInvalidInputException, iamErrorNoSuchEntityException],
  } as const);

const getCredentialReportOperation = () =>
  queryOperation({
    name: "GetCredentialReport",
    input: Unit,
    output: GetCredentialReportResponse,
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
    input: GetDelegationRequestRequest,
    output: GetDelegationRequestResponse,
    errors: [iamErrorNoSuchEntityException, iamErrorServiceFailureException],
  } as const);

const getGroupOperation = () =>
  queryOperation({
    name: "GetGroup",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: GetGroupRequest,
    output: GetGroupResponse,
    errors: [iamErrorNoSuchEntityException, iamErrorServiceFailureException],
  } as const);

const getGroupPolicyOperation = () =>
  queryOperation({
    name: "GetGroupPolicy",
    input: GetGroupPolicyRequest,
    output: GetGroupPolicyResponse,
    errors: [iamErrorNoSuchEntityException, iamErrorServiceFailureException],
  } as const);

const getHumanReadableSummaryOperation = () =>
  queryOperation({
    name: "GetHumanReadableSummary",
    input: GetHumanReadableSummaryRequest,
    output: GetHumanReadableSummaryResponse,
    errors: [
      iamErrorInvalidInputException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const getInstanceProfileOperation = () =>
  queryOperation({
    name: "GetInstanceProfile",
    input: GetInstanceProfileRequest,
    output: GetInstanceProfileResponse,
    errors: [iamErrorNoSuchEntityException, iamErrorServiceFailureException],
  } as const);

const getLoginProfileOperation = () =>
  queryOperation({
    name: "GetLoginProfile",
    input: GetLoginProfileRequest,
    output: GetLoginProfileResponse,
    errors: [iamErrorNoSuchEntityException, iamErrorServiceFailureException],
  } as const);

const getMFADeviceOperation = () =>
  queryOperation({
    name: "GetMFADevice",
    input: GetMFADeviceRequest,
    output: GetMFADeviceResponse,
    errors: [iamErrorNoSuchEntityException, iamErrorServiceFailureException],
  } as const);

const getOpenIDConnectProviderOperation = () =>
  queryOperation({
    name: "GetOpenIDConnectProvider",
    input: GetOpenIDConnectProviderRequest,
    output: GetOpenIDConnectProviderResponse,
    errors: [
      iamErrorInvalidInputException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const getOrganizationsAccessReportOperation = () =>
  queryOperation({
    name: "GetOrganizationsAccessReport",
    input: GetOrganizationsAccessReportRequest,
    output: GetOrganizationsAccessReportResponse,
    errors: [iamErrorNoSuchEntityException],
  } as const);

const getOutboundWebIdentityFederationInfoOperation = () =>
  queryOperation({
    name: "GetOutboundWebIdentityFederationInfo",
    input: Unit,
    output: GetOutboundWebIdentityFederationInfoResponse,
    errors: [iamErrorFeatureDisabledException],
  } as const);

const getPolicyOperation = () =>
  queryOperation({
    name: "GetPolicy",
    input: GetPolicyRequest,
    output: GetPolicyResponse,
    errors: [
      iamErrorInvalidInputException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const getPolicyVersionOperation = () =>
  queryOperation({
    name: "GetPolicyVersion",
    input: GetPolicyVersionRequest,
    output: GetPolicyVersionResponse,
    errors: [
      iamErrorInvalidInputException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const getRoleOperation = () =>
  queryOperation({
    name: "GetRole",
    input: GetRoleRequest,
    output: GetRoleResponse,
    errors: [iamErrorNoSuchEntityException, iamErrorServiceFailureException],
  } as const);

const getRolePolicyOperation = () =>
  queryOperation({
    name: "GetRolePolicy",
    input: GetRolePolicyRequest,
    output: GetRolePolicyResponse,
    errors: [iamErrorNoSuchEntityException, iamErrorServiceFailureException],
  } as const);

const getRoleTemplateVersionOperation = () =>
  queryOperation({
    name: "GetRoleTemplateVersion",
    input: GetRoleTemplateVersionRequest,
    output: GetRoleTemplateVersionResponse,
    errors: [
      iamErrorInvalidInputException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const getSAMLProviderOperation = () =>
  queryOperation({
    name: "GetSAMLProvider",
    input: GetSAMLProviderRequest,
    output: GetSAMLProviderResponse,
    errors: [
      iamErrorInvalidInputException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const getSSHPublicKeyOperation = () =>
  queryOperation({
    name: "GetSSHPublicKey",
    input: GetSSHPublicKeyRequest,
    output: GetSSHPublicKeyResponse,
    errors: [
      iamErrorNoSuchEntityException,
      iamErrorUnrecognizedPublicKeyEncodingException,
    ],
  } as const);

const getServerCertificateOperation = () =>
  queryOperation({
    name: "GetServerCertificate",
    input: GetServerCertificateRequest,
    output: GetServerCertificateResponse,
    errors: [iamErrorNoSuchEntityException, iamErrorServiceFailureException],
  } as const);

const getServiceLastAccessedDetailsOperation = () =>
  queryOperation({
    name: "GetServiceLastAccessedDetails",
    input: GetServiceLastAccessedDetailsRequest,
    output: GetServiceLastAccessedDetailsResponse,
    errors: [iamErrorInvalidInputException, iamErrorNoSuchEntityException],
  } as const);

const getServiceLastAccessedDetailsWithEntitiesOperation = () =>
  queryOperation({
    name: "GetServiceLastAccessedDetailsWithEntities",
    input: GetServiceLastAccessedDetailsWithEntitiesRequest,
    output: GetServiceLastAccessedDetailsWithEntitiesResponse,
    errors: [iamErrorInvalidInputException, iamErrorNoSuchEntityException],
  } as const);

const getServiceLinkedRoleDeletionStatusOperation = () =>
  queryOperation({
    name: "GetServiceLinkedRoleDeletionStatus",
    input: GetServiceLinkedRoleDeletionStatusRequest,
    output: GetServiceLinkedRoleDeletionStatusResponse,
    errors: [
      iamErrorInvalidInputException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const getUserOperation = () =>
  queryOperation({
    name: "GetUser",
    input: GetUserRequest,
    output: GetUserResponse,
    errors: [iamErrorNoSuchEntityException, iamErrorServiceFailureException],
  } as const);

const getUserPolicyOperation = () =>
  queryOperation({
    name: "GetUserPolicy",
    input: GetUserPolicyRequest,
    output: GetUserPolicyResponse,
    errors: [iamErrorNoSuchEntityException, iamErrorServiceFailureException],
  } as const);

const getWorkloadIdentityProviderOperation = () =>
  queryOperation({
    name: "GetWorkloadIdentityProvider",
    input: GetWorkloadIdentityProviderRequest,
    output: GetWorkloadIdentityProviderResponse,
    errors: [
      iamErrorInvalidInputException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const getWorkloadIdentityProviderDeletionStatusOperation = () =>
  queryOperation({
    name: "GetWorkloadIdentityProviderDeletionStatus",
    input: GetWorkloadIdentityProviderDeletionStatusRequest,
    output: GetWorkloadIdentityProviderDeletionStatusResponse,
    errors: [
      iamErrorInvalidInputException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const getWorkloadIdentityProviderResourcePolicyOperation = () =>
  queryOperation({
    name: "GetWorkloadIdentityProviderResourcePolicy",
    input: GetWorkloadIdentityProviderResourcePolicyRequest,
    output: GetWorkloadIdentityProviderResourcePolicyResponse,
    errors: [
      iamErrorInvalidInputException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const getWorkloadIdentityTemplateOperation = () =>
  queryOperation({
    name: "GetWorkloadIdentityTemplate",
    input: GetWorkloadIdentityTemplateRequest,
    output: GetWorkloadIdentityTemplateResponse,
    errors: [
      iamErrorInvalidInputException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const getWorkloadIdentityTemplateAttestationPolicyOperation = () =>
  queryOperation({
    name: "GetWorkloadIdentityTemplateAttestationPolicy",
    input: GetWorkloadIdentityTemplateAttestationPolicyRequest,
    output: GetWorkloadIdentityTemplateAttestationPolicyResponse,
    errors: [
      iamErrorInvalidInputException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const listAccessKeysOperation = () =>
  queryOperation({
    name: "ListAccessKeys",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: ListAccessKeysRequest,
    output: ListAccessKeysResponse,
    errors: [iamErrorNoSuchEntityException, iamErrorServiceFailureException],
  } as const);

const listAccountAliasesOperation = () =>
  queryOperation({
    name: "ListAccountAliases",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: ListAccountAliasesRequest,
    output: ListAccountAliasesResponse,
    errors: [iamErrorServiceFailureException],
  } as const);

const listAttachedGroupPoliciesOperation = () =>
  queryOperation({
    name: "ListAttachedGroupPolicies",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: ListAttachedGroupPoliciesRequest,
    output: ListAttachedGroupPoliciesResponse,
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
    input: ListAttachedRolePoliciesRequest,
    output: ListAttachedRolePoliciesResponse,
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
    input: ListAttachedUserPoliciesRequest,
    output: ListAttachedUserPoliciesResponse,
    errors: [
      iamErrorInvalidInputException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const listDelegationRequestsOperation = () =>
  queryOperation({
    name: "ListDelegationRequests",
    input: ListDelegationRequestsRequest,
    output: ListDelegationRequestsResponse,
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
    input: ListEntitiesForPolicyRequest,
    output: ListEntitiesForPolicyResponse,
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
    input: ListGroupPoliciesRequest,
    output: ListGroupPoliciesResponse,
    errors: [iamErrorNoSuchEntityException, iamErrorServiceFailureException],
  } as const);

const listGroupsOperation = () =>
  queryOperation({
    name: "ListGroups",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: ListGroupsRequest,
    output: ListGroupsResponse,
    errors: [iamErrorServiceFailureException],
  } as const);

const listGroupsForUserOperation = () =>
  queryOperation({
    name: "ListGroupsForUser",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: ListGroupsForUserRequest,
    output: ListGroupsForUserResponse,
    errors: [iamErrorNoSuchEntityException, iamErrorServiceFailureException],
  } as const);

const listInstanceProfileTagsOperation = () =>
  queryOperation({
    name: "ListInstanceProfileTags",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: ListInstanceProfileTagsRequest,
    output: ListInstanceProfileTagsResponse,
    errors: [iamErrorNoSuchEntityException, iamErrorServiceFailureException],
  } as const);

const listInstanceProfilesOperation = () =>
  queryOperation({
    name: "ListInstanceProfiles",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: ListInstanceProfilesRequest,
    output: ListInstanceProfilesResponse,
    errors: [iamErrorServiceFailureException],
  } as const);

const listInstanceProfilesForRoleOperation = () =>
  queryOperation({
    name: "ListInstanceProfilesForRole",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: ListInstanceProfilesForRoleRequest,
    output: ListInstanceProfilesForRoleResponse,
    errors: [iamErrorNoSuchEntityException, iamErrorServiceFailureException],
  } as const);

const listMFADeviceTagsOperation = () =>
  queryOperation({
    name: "ListMFADeviceTags",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: ListMFADeviceTagsRequest,
    output: ListMFADeviceTagsResponse,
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
    input: ListMFADevicesRequest,
    output: ListMFADevicesResponse,
    errors: [iamErrorNoSuchEntityException, iamErrorServiceFailureException],
  } as const);

const listOpenIDConnectProviderTagsOperation = () =>
  queryOperation({
    name: "ListOpenIDConnectProviderTags",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: ListOpenIDConnectProviderTagsRequest,
    output: ListOpenIDConnectProviderTagsResponse,
    errors: [
      iamErrorInvalidInputException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const listOpenIDConnectProvidersOperation = () =>
  queryOperation({
    name: "ListOpenIDConnectProviders",
    input: ListOpenIDConnectProvidersRequest,
    output: ListOpenIDConnectProvidersResponse,
    errors: [iamErrorServiceFailureException],
  } as const);

const listOrganizationsFeaturesOperation = () =>
  queryOperation({
    name: "ListOrganizationsFeatures",
    input: ListOrganizationsFeaturesRequest,
    output: ListOrganizationsFeaturesResponse,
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
    input: ListPoliciesRequest,
    output: ListPoliciesResponse,
    errors: [iamErrorServiceFailureException],
  } as const);

const listPoliciesGrantingServiceAccessOperation = () =>
  queryOperation({
    name: "ListPoliciesGrantingServiceAccess",
    input: ListPoliciesGrantingServiceAccessRequest,
    output: ListPoliciesGrantingServiceAccessResponse,
    errors: [iamErrorInvalidInputException, iamErrorNoSuchEntityException],
  } as const);

const listPolicyTagsOperation = () =>
  queryOperation({
    name: "ListPolicyTags",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: ListPolicyTagsRequest,
    output: ListPolicyTagsResponse,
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
    input: ListPolicyVersionsRequest,
    output: ListPolicyVersionsResponse,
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
    input: ListRolePoliciesRequest,
    output: ListRolePoliciesResponse,
    errors: [iamErrorNoSuchEntityException, iamErrorServiceFailureException],
  } as const);

const listRoleTagsOperation = () =>
  queryOperation({
    name: "ListRoleTags",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: ListRoleTagsRequest,
    output: ListRoleTagsResponse,
    errors: [iamErrorNoSuchEntityException, iamErrorServiceFailureException],
  } as const);

const listRolesOperation = () =>
  queryOperation({
    name: "ListRoles",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: ListRolesRequest,
    output: ListRolesResponse,
    errors: [iamErrorServiceFailureException],
  } as const);

const listSAMLProviderTagsOperation = () =>
  queryOperation({
    name: "ListSAMLProviderTags",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: ListSAMLProviderTagsRequest,
    output: ListSAMLProviderTagsResponse,
    errors: [
      iamErrorInvalidInputException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const listSAMLProvidersOperation = () =>
  queryOperation({
    name: "ListSAMLProviders",
    input: ListSAMLProvidersRequest,
    output: ListSAMLProvidersResponse,
    errors: [iamErrorServiceFailureException],
  } as const);

const listSSHPublicKeysOperation = () =>
  queryOperation({
    name: "ListSSHPublicKeys",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: ListSSHPublicKeysRequest,
    output: ListSSHPublicKeysResponse,
    errors: [iamErrorNoSuchEntityException],
  } as const);

const listServerCertificateTagsOperation = () =>
  queryOperation({
    name: "ListServerCertificateTags",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: ListServerCertificateTagsRequest,
    output: ListServerCertificateTagsResponse,
    errors: [iamErrorNoSuchEntityException, iamErrorServiceFailureException],
  } as const);

const listServerCertificatesOperation = () =>
  queryOperation({
    name: "ListServerCertificates",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: ListServerCertificatesRequest,
    output: ListServerCertificatesResponse,
    errors: [iamErrorServiceFailureException],
  } as const);

const listServiceSpecificCredentialsOperation = () =>
  queryOperation({
    name: "ListServiceSpecificCredentials",
    input: ListServiceSpecificCredentialsRequest,
    output: ListServiceSpecificCredentialsResponse,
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
    input: ListSigningCertificatesRequest,
    output: ListSigningCertificatesResponse,
    errors: [iamErrorNoSuchEntityException, iamErrorServiceFailureException],
  } as const);

const listUserPoliciesOperation = () =>
  queryOperation({
    name: "ListUserPolicies",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: ListUserPoliciesRequest,
    output: ListUserPoliciesResponse,
    errors: [iamErrorNoSuchEntityException, iamErrorServiceFailureException],
  } as const);

const listUserTagsOperation = () =>
  queryOperation({
    name: "ListUserTags",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: ListUserTagsRequest,
    output: ListUserTagsResponse,
    errors: [iamErrorNoSuchEntityException, iamErrorServiceFailureException],
  } as const);

const listUsersOperation = () =>
  queryOperation({
    name: "ListUsers",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: ListUsersRequest,
    output: ListUsersResponse,
    errors: [iamErrorServiceFailureException],
  } as const);

const listVirtualMFADevicesOperation = () =>
  queryOperation({
    name: "ListVirtualMFADevices",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: ListVirtualMFADevicesRequest,
    output: ListVirtualMFADevicesResponse,
    errors: [],
  } as const);

const listWorkloadIdentityProviderOutboundSignersOperation = () =>
  queryOperation({
    name: "ListWorkloadIdentityProviderOutboundSigners",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: ListWorkloadIdentityProviderOutboundSignersRequest,
    output: ListWorkloadIdentityProviderOutboundSignersResponse,
    errors: [
      iamErrorInvalidInputException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const listWorkloadIdentityProviderTagsOperation = () =>
  queryOperation({
    name: "ListWorkloadIdentityProviderTags",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: ListWorkloadIdentityProviderTagsRequest,
    output: ListWorkloadIdentityProviderTagsResponse,
    errors: [
      iamErrorInvalidInputException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const listWorkloadIdentityProvidersOperation = () =>
  queryOperation({
    name: "ListWorkloadIdentityProviders",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: ListWorkloadIdentityProvidersRequest,
    output: ListWorkloadIdentityProvidersResponse,
    errors: [iamErrorInvalidInputException, iamErrorServiceFailureException],
  } as const);

const listWorkloadIdentityTemplateTagsOperation = () =>
  queryOperation({
    name: "ListWorkloadIdentityTemplateTags",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: ListWorkloadIdentityTemplateTagsRequest,
    output: ListWorkloadIdentityTemplateTagsResponse,
    errors: [
      iamErrorInvalidInputException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const listWorkloadIdentityTemplatesOperation = () =>
  queryOperation({
    name: "ListWorkloadIdentityTemplates",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: ListWorkloadIdentityTemplatesRequest,
    output: ListWorkloadIdentityTemplatesResponse,
    errors: [
      iamErrorInvalidInputException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const putAccountPropertiesOperation = () =>
  queryOperation({
    name: "PutAccountProperties",
    input: PutAccountPropertiesRequest,
    output: PutAccountPropertiesResponse,
    errors: [
      iamErrorConcurrentModificationException,
      iamErrorInvalidInputException,
      iamErrorServiceFailureException,
    ],
  } as const);

const putGroupPolicyOperation = () =>
  queryOperation({
    name: "PutGroupPolicy",
    input: PutGroupPolicyRequest,
    output: Void,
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
    input: PutRolePermissionsBoundaryRequest,
    output: Void,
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
    input: PutRolePolicyRequest,
    output: Void,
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
    input: PutUserPermissionsBoundaryRequest,
    output: Void,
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
    input: PutUserPolicyRequest,
    output: Void,
    errors: [
      iamErrorLimitExceededException,
      iamErrorMalformedPolicyDocumentException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const putWorkloadIdentityProviderResourcePolicyOperation = () =>
  queryOperation({
    name: "PutWorkloadIdentityProviderResourcePolicy",
    input: PutWorkloadIdentityProviderResourcePolicyRequest,
    output: PutWorkloadIdentityProviderResourcePolicyResponse,
    errors: [
      iamErrorConcurrentModificationException,
      iamErrorInvalidInputException,
      iamErrorLimitExceededException,
      iamErrorMalformedPolicyDocumentException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const putWorkloadIdentityTemplateAttestationPolicyOperation = () =>
  queryOperation({
    name: "PutWorkloadIdentityTemplateAttestationPolicy",
    input: PutWorkloadIdentityTemplateAttestationPolicyRequest,
    output: PutWorkloadIdentityTemplateAttestationPolicyResponse,
    errors: [
      iamErrorConcurrentModificationException,
      iamErrorInvalidInputException,
      iamErrorLimitExceededException,
      iamErrorMalformedPolicyDocumentException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const rejectDelegationRequestOperation = () =>
  queryOperation({
    name: "RejectDelegationRequest",
    input: RejectDelegationRequestRequest,
    output: Void,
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
    input: RemoveClientIDFromOpenIDConnectProviderRequest,
    output: Void,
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
    input: RemoveRoleFromInstanceProfileRequest,
    output: Void,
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
    input: RemoveUserFromGroupRequest,
    output: Void,
    errors: [
      iamErrorLimitExceededException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const resetServiceSpecificCredentialOperation = () =>
  queryOperation({
    name: "ResetServiceSpecificCredential",
    input: ResetServiceSpecificCredentialRequest,
    output: ResetServiceSpecificCredentialResponse,
    errors: [iamErrorNoSuchEntityException],
  } as const);

const resyncMFADeviceOperation = () =>
  queryOperation({
    name: "ResyncMFADevice",
    input: ResyncMFADeviceRequest,
    output: Void,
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
    input: SendDelegationTokenRequest,
    output: Void,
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
    input: SetDefaultPolicyVersionRequest,
    output: Void,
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
    input: SetSecurityTokenServicePreferencesRequest,
    output: Void,
    errors: [iamErrorServiceFailureException],
  } as const);

const simulateCustomPolicyOperation = () =>
  queryOperation({
    name: "SimulateCustomPolicy",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: SimulateCustomPolicyRequest,
    output: SimulatePolicyResponse,
    errors: [iamErrorInvalidInputException, iamErrorPolicyEvaluationException],
  } as const);

const simulatePrincipalPolicyOperation = () =>
  queryOperation({
    name: "SimulatePrincipalPolicy",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: SimulatePrincipalPolicyRequest,
    output: SimulatePolicyResponse,
    errors: [
      iamErrorInvalidInputException,
      iamErrorNoSuchEntityException,
      iamErrorPolicyEvaluationException,
    ],
  } as const);

const tagInstanceProfileOperation = () =>
  queryOperation({
    name: "TagInstanceProfile",
    input: TagInstanceProfileRequest,
    output: Void,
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
    input: TagMFADeviceRequest,
    output: Void,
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
    input: TagOpenIDConnectProviderRequest,
    output: Void,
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
    input: TagPolicyRequest,
    output: Void,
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
    input: TagRoleRequest,
    output: Void,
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
    input: TagSAMLProviderRequest,
    output: Void,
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
    input: TagServerCertificateRequest,
    output: Void,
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
    input: TagUserRequest,
    output: Void,
    errors: [
      iamErrorConcurrentModificationException,
      iamErrorInvalidInputException,
      iamErrorLimitExceededException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const tagWorkloadIdentityProviderOperation = () =>
  queryOperation({
    name: "TagWorkloadIdentityProvider",
    input: TagWorkloadIdentityProviderRequest,
    output: Void,
    errors: [
      iamErrorConcurrentModificationException,
      iamErrorInvalidInputException,
      iamErrorLimitExceededException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const tagWorkloadIdentityTemplateOperation = () =>
  queryOperation({
    name: "TagWorkloadIdentityTemplate",
    input: TagWorkloadIdentityTemplateRequest,
    output: Void,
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
    input: UntagInstanceProfileRequest,
    output: Void,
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
    input: UntagMFADeviceRequest,
    output: Void,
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
    input: UntagOpenIDConnectProviderRequest,
    output: Void,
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
    input: UntagPolicyRequest,
    output: Void,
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
    input: UntagRoleRequest,
    output: Void,
    errors: [
      iamErrorConcurrentModificationException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const untagSAMLProviderOperation = () =>
  queryOperation({
    name: "UntagSAMLProvider",
    input: UntagSAMLProviderRequest,
    output: Void,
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
    input: UntagServerCertificateRequest,
    output: Void,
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
    input: UntagUserRequest,
    output: Void,
    errors: [
      iamErrorConcurrentModificationException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const untagWorkloadIdentityProviderOperation = () =>
  queryOperation({
    name: "UntagWorkloadIdentityProvider",
    input: UntagWorkloadIdentityProviderRequest,
    output: Void,
    errors: [
      iamErrorConcurrentModificationException,
      iamErrorInvalidInputException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const untagWorkloadIdentityTemplateOperation = () =>
  queryOperation({
    name: "UntagWorkloadIdentityTemplate",
    input: UntagWorkloadIdentityTemplateRequest,
    output: Void,
    errors: [
      iamErrorConcurrentModificationException,
      iamErrorInvalidInputException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const updateAccessKeyOperation = () =>
  queryOperation({
    name: "UpdateAccessKey",
    input: UpdateAccessKeyRequest,
    output: Void,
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
    input: UpdateAccountPasswordPolicyRequest,
    output: Void,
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
    input: UpdateAssumeRolePolicyRequest,
    output: Void,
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
    input: UpdateDelegationRequestRequest,
    output: Void,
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
    input: UpdateGroupRequest,
    output: Void,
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
    input: UpdateLoginProfileRequest,
    output: Void,
    errors: [
      iamErrorEntityTemporarilyUnmodifiableException,
      iamErrorInvalidInputException,
      iamErrorLimitExceededException,
      iamErrorNoSuchEntityException,
      iamErrorPasswordPolicyViolationException,
      iamErrorServiceFailureException,
    ],
  } as const);

const updateOpenIDConnectProviderOperation = () =>
  queryOperation({
    name: "UpdateOpenIDConnectProvider",
    input: UpdateOpenIDConnectProviderRequest,
    output: Void,
    errors: [
      iamErrorConcurrentModificationException,
      iamErrorInvalidInputException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const updateOpenIDConnectProviderThumbprintOperation = () =>
  queryOperation({
    name: "UpdateOpenIDConnectProviderThumbprint",
    input: UpdateOpenIDConnectProviderThumbprintRequest,
    output: Void,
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
    input: UpdateRoleRequest,
    output: Void,
    errors: [
      iamErrorInvalidInputException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
      iamErrorUnmodifiableEntityException,
    ],
  } as const);

const updateRoleDescriptionOperation = () =>
  queryOperation({
    name: "UpdateRoleDescription",
    input: UpdateRoleDescriptionRequest,
    output: UpdateRoleDescriptionResponse,
    errors: [
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
      iamErrorUnmodifiableEntityException,
    ],
  } as const);

const updateSAMLProviderOperation = () =>
  queryOperation({
    name: "UpdateSAMLProvider",
    input: UpdateSAMLProviderRequest,
    output: UpdateSAMLProviderResponse,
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
    input: UpdateSSHPublicKeyRequest,
    output: Void,
    errors: [iamErrorInvalidInputException, iamErrorNoSuchEntityException],
  } as const);

const updateServerCertificateOperation = () =>
  queryOperation({
    name: "UpdateServerCertificate",
    input: UpdateServerCertificateRequest,
    output: Void,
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
    input: UpdateServiceSpecificCredentialRequest,
    output: Void,
    errors: [iamErrorNoSuchEntityException],
  } as const);

const updateSigningCertificateOperation = () =>
  queryOperation({
    name: "UpdateSigningCertificate",
    input: UpdateSigningCertificateRequest,
    output: Void,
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
    input: UpdateUserRequest,
    output: Void,
    errors: [
      iamErrorConcurrentModificationException,
      iamErrorEntityAlreadyExistsException,
      iamErrorEntityTemporarilyUnmodifiableException,
      iamErrorLimitExceededException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const updateWorkloadIdentityProviderOutboundSignerOperation = () =>
  queryOperation({
    name: "UpdateWorkloadIdentityProviderOutboundSigner",
    input: UpdateWorkloadIdentityProviderOutboundSignerRequest,
    output: UpdateWorkloadIdentityProviderOutboundSignerResponse,
    errors: [
      iamErrorConcurrentModificationException,
      iamErrorInvalidInputException,
      iamErrorLimitExceededException,
      iamErrorNoSuchEntityException,
      iamErrorServiceFailureException,
    ],
  } as const);

const uploadSSHPublicKeyOperation = () =>
  queryOperation({
    name: "UploadSSHPublicKey",
    input: UploadSSHPublicKeyRequest,
    output: UploadSSHPublicKeyResponse,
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
    input: UploadServerCertificateRequest,
    output: UploadServerCertificateResponse,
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
    input: UploadSigningCertificateRequest,
    output: UploadSigningCertificateResponse,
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
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(acceptDelegationRequestOperation()),
  );

/** Acquires an IAM role from the specified role template, creating the role if it does not already exist in the account. The role takes its configuration—including its name, path, trust policy, inline and managed policies, permissions boundary, tags, and maximum session duration—from the role template version that you specify. For more information about roles, see IAM roles in the IAM User Guide. */
export const makeAcquireRole = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(acquireRoleOperation()),
  );

/** Adds a new client ID (also known as audience) to the list of client IDs already registered for the specified IAM OpenID Connect (OIDC) provider resource. Success means AWS accepted the request. */
export const makeAddClientIDToOpenIDConnectProvider = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(
      addClientIDToOpenIDConnectProviderOperation(),
    ),
  );

/** Adds the specified IAM role to the specified instance profile. An instance profile can contain only one role, and this quota cannot be increased. You can remove the existing role and then add a different role to an instance profile. You must then wait for the change to appear across all of Amazon Web Services because of eventual consistency. To force the change, you must disassociate the instance profile and then associate the instance profile, or you can stop your instance and then restart it. Success means AWS accepted the request. */
export const makeAddRoleToInstanceProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(addRoleToInstanceProfileOperation()),
  );

/** Adds the specified user to the specified group. Success means AWS accepted the request. */
export const makeAddUserToGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(addUserToGroupOperation()),
  );

/** Associates a delegation request with the current identity. Success means AWS accepted the request. */
export const makeAssociateDelegationRequest = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(associateDelegationRequestOperation()),
  );

/** Attaches the specified managed policy to the specified IAM group. Success means AWS accepted the request. */
export const makeAttachGroupPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(attachGroupPolicyOperation()),
  );

/** Attaches the specified managed policy to the specified IAM role. When you attach a managed policy to a role, the managed policy becomes part of the role's permission (access) policy. Success means AWS accepted the request. */
export const makeAttachRolePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(attachRolePolicyOperation()),
  );

/** Attaches the specified managed policy to the specified user. Success means AWS accepted the request. */
export const makeAttachUserPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(attachUserPolicyOperation()),
  );

/** Changes the password of the IAM user who is calling this operation. This operation can be performed using the CLI, the Amazon Web Services API, or the My Security Credentials page in the Amazon Web Services Management Console. The Amazon Web Services account root user password is not affected by this operation. Success means AWS accepted the request. */
export const makeChangePassword = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(changePasswordOperation()),
  );

/** Creates a new Amazon Web Services secret access key and corresponding Amazon Web Services access key ID for the specified user. The default status for new keys is Active. */
export const makeCreateAccessKey = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(createAccessKeyOperation()),
  );

/** Creates an alias for your Amazon Web Services account. For information about using an Amazon Web Services account alias, see Creating, deleting, and listing an Amazon Web Services account alias in the Amazon Web Services Sign-In User Guide. Success means AWS accepted the request. */
export const makeCreateAccountAlias = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(createAccountAliasOperation()),
  );

/** Creates an IAM delegation request for temporary access delegation. */
export const makeCreateDelegationRequest = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(createDelegationRequestOperation()),
  );

/** Creates a new group. */
export const makeCreateGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(createGroupOperation()),
  );

/** Creates a new instance profile. For information about instance profiles, see Using roles for applications on Amazon EC2 in the IAM User Guide, and Instance profiles in the Amazon EC2 User Guide. */
export const makeCreateInstanceProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(createInstanceProfileOperation()),
  );

/** Creates a password for the specified IAM user. A password allows an IAM user to access Amazon Web Services services through the Amazon Web Services Management Console. */
export const makeCreateLoginProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(createLoginProfileOperation()),
  );

/** Creates an IAM entity to describe an identity provider (IdP) that supports OpenID Connect (OIDC). */
export const makeCreateOpenIDConnectProvider = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(createOpenIDConnectProviderOperation()),
  );

/** Creates a new managed policy for your Amazon Web Services account. */
export const makeCreatePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(createPolicyOperation()),
  );

/** Creates a new version of the specified managed policy. To update a managed policy, you create a new policy version. A managed policy can have up to five versions. If the policy has five versions, you must delete an existing version using DeletePolicyVersion before you create a new version. */
export const makeCreatePolicyVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(createPolicyVersionOperation()),
  );

/** Creates a new role for your Amazon Web Services account. */
export const makeCreateRole = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(createRoleOperation()),
  );

/** Creates an IAM resource that describes an identity provider (IdP) that supports SAML 2.0. */
export const makeCreateSAMLProvider = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(createSAMLProviderOperation()),
  );

/** Creates an IAM role that is linked to a specific Amazon Web Services service. The service controls the attached policies and when the role can be deleted. This helps ensure that the service is not broken by an unexpectedly changed or deleted role, which could put your Amazon Web Services resources into an unknown state. Allowing the service to control the role helps improve service stability and proper cleanup when a service and its role are no longer needed. For more information, see Using service-linked roles in the IAM User Guide. */
export const makeCreateServiceLinkedRole = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(createServiceLinkedRoleOperation()),
  );

/** Generates a set of credentials consisting of a user name and password that can be used to access the service specified in the request. These credentials are generated by IAM, and can be used only for the specified service. */
export const makeCreateServiceSpecificCredential = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(createServiceSpecificCredentialOperation()),
  );

/** Creates a new IAM user for your Amazon Web Services account. */
export const makeCreateUser = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(createUserOperation()),
  );

/** Creates a new virtual MFA device for the Amazon Web Services account. After creating the virtual MFA, use EnableMFADevice to attach the MFA device to an IAM user. For more information about creating and working with virtual MFA devices, see Using a virtual MFA device in the IAM User Guide. */
export const makeCreateVirtualMFADevice = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(createVirtualMFADeviceOperation()),
  );

/** Creates a workload identity provider in your account or in your organization, according to ResourceScope. A provider is the issuer and the trust boundary for every workload identifier minted under it. */
export const makeCreateWorkloadIdentityProvider = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(createWorkloadIdentityProviderOperation()),
  );

/** Attaches an Amazon Web Services Private CA certificate authority to a workload identity provider as an X.509 outbound signer, in a slot that is empty. An outbound signer is the signing authority a provider uses to issue credentials of one format. It belongs to its provider and has no ARN of its own. IAM groups X.509 signers into slots by key algorithm. */
export const makeCreateWorkloadIdentityProviderOutboundSigner = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(
      createWorkloadIdentityProviderOutboundSignerOperation(),
    ),
  );

/** Creates a workload identity template under a workload identity provider. */
export const makeCreateWorkloadIdentityTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(createWorkloadIdentityTemplateOperation()),
  );

/** Deactivates the specified MFA device and removes it from association with the user name for which it was originally enabled. Success means AWS accepted the request. */
export const makeDeactivateMFADevice = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(deactivateMFADeviceOperation()),
  );

/** Deletes the access key pair associated with the specified IAM user. Success means AWS accepted the request. */
export const makeDeleteAccessKey = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(deleteAccessKeyOperation()),
  );

/** Deletes the specified Amazon Web Services account alias. For information about using an Amazon Web Services account alias, see Creating, deleting, and listing an Amazon Web Services account alias in the Amazon Web Services Sign-In User Guide. Success means AWS accepted the request. */
export const makeDeleteAccountAlias = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(deleteAccountAliasOperation()),
  );

/** Deletes the password policy for the Amazon Web Services account. There are no parameters. Success means AWS accepted the request. */
export const makeDeleteAccountPasswordPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(deleteAccountPasswordPolicyOperation()),
  );

/** Deletes the specified IAM group. The group must not contain any users or have any attached policies. Success means AWS accepted the request. */
export const makeDeleteGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(deleteGroupOperation()),
  );

/** Deletes the specified inline policy that is embedded in the specified IAM group. Success means AWS accepted the request. */
export const makeDeleteGroupPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(deleteGroupPolicyOperation()),
  );

/** Deletes the specified instance profile. The instance profile must not have an associated role. Success means AWS accepted the request. */
export const makeDeleteInstanceProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(deleteInstanceProfileOperation()),
  );

/** Deletes the password for the specified IAM user or root user, For more information, see Managing passwords for IAM users. Success means AWS accepted the request. */
export const makeDeleteLoginProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(deleteLoginProfileOperation()),
  );

/** Deletes an OpenID Connect identity provider (IdP) resource object in IAM. Deleting the provider also deletes its trusted identity propagation context provider and removes any IAM Identity Center instance association. Success means AWS accepted the request. */
export const makeDeleteOpenIDConnectProvider = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(deleteOpenIDConnectProviderOperation()),
  );

/** Deletes the specified managed policy. Success means AWS accepted the request. */
export const makeDeletePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(deletePolicyOperation()),
  );

/** Deletes the specified version from the specified managed policy. Success means AWS accepted the request. */
export const makeDeletePolicyVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(deletePolicyVersionOperation()),
  );

/** Deletes the specified role. Unlike the Amazon Web Services Management Console, when you delete a role programmatically, you must delete the items attached to the role manually, or the deletion fails. For more information, see Deleting an IAM role. Before attempting to delete a role, remove the following attached items: Success means AWS accepted the request. */
export const makeDeleteRole = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(deleteRoleOperation()),
  );

/** Deletes the permissions boundary for the specified IAM role. Success means AWS accepted the request. */
export const makeDeleteRolePermissionsBoundary = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(deleteRolePermissionsBoundaryOperation()),
  );

/** Deletes the specified inline policy that is embedded in the specified IAM role. Success means AWS accepted the request. */
export const makeDeleteRolePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(deleteRolePolicyOperation()),
  );

/** Deletes a SAML provider resource in IAM. Success means AWS accepted the request. */
export const makeDeleteSAMLProvider = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(deleteSAMLProviderOperation()),
  );

/** Deletes the specified SSH public key. Success means AWS accepted the request. */
export const makeDeleteSSHPublicKey = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(deleteSSHPublicKeyOperation()),
  );

/** Deletes the specified server certificate. Success means AWS accepted the request. */
export const makeDeleteServerCertificate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(deleteServerCertificateOperation()),
  );

/** Submits a service-linked role deletion request and returns a DeletionTaskId, which you can use to check the status of the deletion. Before you call this operation, confirm that the role has no active sessions and that any resources used by the role in the linked service are deleted. If you call this operation more than once for the same service-linked role and an earlier deletion task is not complete, then the DeletionTaskId of the earlier request is returned. */
export const makeDeleteServiceLinkedRole = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(deleteServiceLinkedRoleOperation()),
  );

/** Deletes the specified service-specific credential. Success means AWS accepted the request. */
export const makeDeleteServiceSpecificCredential = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(deleteServiceSpecificCredentialOperation()),
  );

/** Deletes a signing certificate associated with the specified IAM user. Success means AWS accepted the request. */
export const makeDeleteSigningCertificate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(deleteSigningCertificateOperation()),
  );

/** Deletes the specified IAM user. Unlike the Amazon Web Services Management Console, when you delete a user programmatically, you must delete the items attached to the user manually, or the deletion fails. For more information, see Deleting an IAM user. Before attempting to delete a user, remove the following items: Success means AWS accepted the request. */
export const makeDeleteUser = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(deleteUserOperation()),
  );

/** Deletes the permissions boundary for the specified IAM user. Success means AWS accepted the request. */
export const makeDeleteUserPermissionsBoundary = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(deleteUserPermissionsBoundaryOperation()),
  );

/** Deletes the specified inline policy that is embedded in the specified IAM user. Success means AWS accepted the request. */
export const makeDeleteUserPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(deleteUserPolicyOperation()),
  );

/** Deletes a virtual MFA device. Success means AWS accepted the request. */
export const makeDeleteVirtualMFADevice = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(deleteVirtualMFADeviceOperation()),
  );

/** Deletes a workload identity provider. */
export const makeDeleteWorkloadIdentityProvider = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(deleteWorkloadIdentityProviderOperation()),
  );

/** Permanently removes one X.509 outbound signer entry from a workload identity provider. The provider stops signing with that entry's certificate authority, and IAM stops publishing the entry's trust material. The certificate authority itself is not deleted. */
export const makeDeleteWorkloadIdentityProviderOutboundSigner = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(
      deleteWorkloadIdentityProviderOutboundSignerOperation(),
    ),
  );

/** Removes the resource policy from a workload identity provider and leaves the provider in place. */
export const makeDeleteWorkloadIdentityProviderResourcePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(
      deleteWorkloadIdentityProviderResourcePolicyOperation(),
    ),
  );

/** Deletes a workload identity template, addressed by its own ARN. A template that does not exist returns NoSuchEntityException rather than success, so a mis-addressed ARN cannot read as a completed delete. */
export const makeDeleteWorkloadIdentityTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(deleteWorkloadIdentityTemplateOperation()),
  );

/** Removes a workload identity template's attestation policy and leaves the template itself in place. The template admits nothing until a policy is set again. */
export const makeDeleteWorkloadIdentityTemplateAttestationPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(
      deleteWorkloadIdentityTemplateAttestationPolicyOperation(),
    ),
  );

/** Removes the specified managed policy from the specified IAM group. Success means AWS accepted the request. */
export const makeDetachGroupPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(detachGroupPolicyOperation()),
  );

/** Removes the specified managed policy from the specified role. Success means AWS accepted the request. */
export const makeDetachRolePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(detachRolePolicyOperation()),
  );

/** Removes the specified managed policy from the specified user. Success means AWS accepted the request. */
export const makeDetachUserPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(detachUserPolicyOperation()),
  );

/** Disables your organization's ability to create organization-level resources. An organization-level resource is an IAM resource that your organization owns instead of an individual Amazon Web Services account owning it. After you disable this capability, your organization returns to its default state and cannot create organization-level resources until the management account enables the capability again. */
export const makeDisableOrganizationLevelResources = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(disableOrganizationLevelResourcesOperation()),
  );

/** Disables the management of privileged root user credentials across member accounts in your organization. When you disable this feature, the management account and the delegated administrator for IAM can no longer manage root user credentials for member accounts in your organization. */
export const makeDisableOrganizationsRootCredentialsManagement = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(
      disableOrganizationsRootCredentialsManagementOperation(),
    ),
  );

/** Disables root user sessions for privileged tasks across member accounts in your organization. When you disable this feature, the management account and the delegated administrator for IAM can no longer perform privileged tasks on member accounts in your organization. */
export const makeDisableOrganizationsRootSessions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(disableOrganizationsRootSessionsOperation()),
  );

/** Disables the outbound identity federation feature for your Amazon Web Services account. When disabled, IAM principals in the account cannot use the GetWebIdentityToken API to obtain JSON Web Tokens (JWTs) for authentication with external services. This operation does not affect tokens that were issued before the feature was disabled. Success means AWS accepted the request. */
export const makeDisableOutboundWebIdentityFederation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(
      disableOutboundWebIdentityFederationOperation(),
    ),
  );

/** Immediately stops a workload identity provider from issuing X.509 credentials. */
export const makeDisableWorkloadIdentityProviderOutboundSigner = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(
      disableWorkloadIdentityProviderOutboundSignerOperation(),
    ),
  );

/** Enables the specified MFA device and associates it with the specified IAM user. When enabled, the MFA device is required for every subsequent login by the IAM user associated with the device. Success means AWS accepted the request. */
export const makeEnableMFADevice = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(enableMFADeviceOperation()),
  );

/** Enables your organization to create organization-level resources. An organization-level resource is an IAM resource that your organization owns instead of an individual Amazon Web Services account owning it. */
export const makeEnableOrganizationLevelResources = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(enableOrganizationLevelResourcesOperation()),
  );

/** Enables the management of privileged root user credentials across member accounts in your organization. When you enable root credentials management for centralized root access, the management account and the delegated administrator for IAM can manage root user credentials for member accounts in your organization. */
export const makeEnableOrganizationsRootCredentialsManagement = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(
      enableOrganizationsRootCredentialsManagementOperation(),
    ),
  );

/** Allows the management account or delegated administrator to perform privileged tasks on member accounts in your organization. For more information, see Centrally manage root access for member accounts in the Identity and Access Management User Guide. */
export const makeEnableOrganizationsRootSessions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(enableOrganizationsRootSessionsOperation()),
  );

/** Enables the outbound identity federation feature for your Amazon Web Services account. When enabled, IAM principals in your account can use the GetWebIdentityToken API to obtain JSON Web Tokens (JWTs) for secure authentication with external services. This operation also generates a unique issuer URL for your Amazon Web Services account. */
export const makeEnableOutboundWebIdentityFederation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(
      enableOutboundWebIdentityFederationOperation(),
    ),
  );

/** Resumes X.509 signing that was stopped with DisableWorkloadIdentityProviderOutboundSigner. */
export const makeEnableWorkloadIdentityProviderOutboundSigner = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(
      enableWorkloadIdentityProviderOutboundSignerOperation(),
    ),
  );

/** Generates a credential report for the Amazon Web Services account. For more information about the credential report, see Getting credential reports in the IAM User Guide. */
export const makeGenerateCredentialReport = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(generateCredentialReportOperation()),
  );

/** Generates a report for service last accessed data for Organizations. You can generate a report for any entities (organization root, organizational unit, or account) or policies in your organization. */
export const makeGenerateOrganizationsAccessReport = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(generateOrganizationsAccessReportOperation()),
  );

/** Generates a report that includes details about when an IAM resource (user, group, role, or policy) was last used in an attempt to access Amazon Web Services services. Recent activity usually appears within four hours. IAM reports activity for at least the last 400 days, or less if your Region began supporting this feature within the last year. For more information, see Regions where data is tracked. For more information about services and actions for which action last accessed information is displayed, see IAM action last accessed information services and actions. */
export const makeGenerateServiceLastAccessedDetails = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(
      generateServiceLastAccessedDetailsOperation(),
    ),
  );

/** Retrieves information about when the specified access key was last used. The information includes the date and time of last use, along with the Amazon Web Services service and Region that were specified in the last request made with that key. */
export const makeGetAccessKeyLastUsed = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(getAccessKeyLastUsedOperation()),
  );

/** Retrieves information about all IAM users, groups, roles, and policies in your Amazon Web Services account, including their relationships to one another. Use this operation to obtain a snapshot of the configuration of IAM permissions (users, groups, roles, and policies) in your account. This call returns one page. Use getAccountAuthorizationDetailsPages to read subsequent pages. */
export const makeGetAccountAuthorizationDetails = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(getAccountAuthorizationDetailsOperation()),
  );

/** Retrieves the password policy for the Amazon Web Services account. This tells you the complexity requirements and mandatory rotation periods for the IAM user passwords in your account. For more information about using a password policy, see Managing an IAM password policy. */
export const makeGetAccountPasswordPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(getAccountPasswordPolicyOperation()),
  );

/** Retrieves the account-level properties for the caller's Amazon Web Services account. Account properties are configuration settings that control account-wide IAM features such as Role Manager. */
export const makeGetAccountProperties = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(getAccountPropertiesOperation()),
  );

/** Retrieves information about IAM entity usage and IAM quotas in the Amazon Web Services account. */
export const makeGetAccountSummary = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(getAccountSummaryOperation()),
  );

/** Gets a list of all of the context keys referenced in the input policies. The policies are supplied as a list of one or more strings. To get the context keys from policies associated with an IAM user, group, or role, use GetContextKeysForPrincipalPolicy. */
export const makeGetContextKeysForCustomPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(getContextKeysForCustomPolicyOperation()),
  );

/** Gets a list of all of the context keys referenced in all the IAM policies that are attached to the specified IAM entity. The entity can be an IAM user, group, or role. If you specify a user, then the request also includes all of the policies attached to groups that the user is a member of. */
export const makeGetContextKeysForPrincipalPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(getContextKeysForPrincipalPolicyOperation()),
  );

/** Retrieves a credential report for the Amazon Web Services account. For more information about the credential report, see Getting credential reports in the IAM User Guide. */
export const makeGetCredentialReport = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(getCredentialReportOperation()),
  );

/** Retrieves information about a specific delegation request. */
export const makeGetDelegationRequest = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(getDelegationRequestOperation()),
  );

/** Returns a list of IAM users that are in the specified IAM group. You can paginate the results using the MaxItems and Marker parameters. This call returns one page. Use getGroupPages to read subsequent pages. */
export const makeGetGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(getGroupOperation()),
  );

/** Retrieves the specified inline policy document that is embedded in the specified IAM group. */
export const makeGetGroupPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(getGroupPolicyOperation()),
  );

/** Retrieves a human readable summary for a given entity. At this time, the only supported entity type is delegation-request */
export const makeGetHumanReadableSummary = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(getHumanReadableSummaryOperation()),
  );

/** Retrieves information about the specified instance profile, including the instance profile's path, GUID, ARN, and role. For more information about instance profiles, see Using instance profiles in the IAM User Guide. */
export const makeGetInstanceProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(getInstanceProfileOperation()),
  );

/** Retrieves the user name for the specified IAM user. A login profile is created when you create a password for the user to access the Amazon Web Services Management Console. If the user does not exist or does not have a password, the operation returns a 404 (NoSuchEntity) error. */
export const makeGetLoginProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(getLoginProfileOperation()),
  );

/** Retrieves information about an MFA device for a specified user. */
export const makeGetMFADevice = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(getMFADeviceOperation()),
  );

/** Returns information about the specified OpenID Connect (OIDC) provider resource object in IAM. */
export const makeGetOpenIDConnectProvider = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(getOpenIDConnectProviderOperation()),
  );

/** Retrieves the service last accessed data report for Organizations that was previously generated using the GenerateOrganizationsAccessReport operation. This operation retrieves the status of your report job and the report contents. */
export const makeGetOrganizationsAccessReport = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(getOrganizationsAccessReportOperation()),
  );

/** Retrieves the configuration information for the outbound identity federation feature in your Amazon Web Services account. The response includes the unique issuer URL for your Amazon Web Services account and the current enabled/disabled status of the feature. Use this operation to obtain the issuer URL that you need to configure trust relationships with external services. */
export const makeGetOutboundWebIdentityFederationInfo = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(
      getOutboundWebIdentityFederationInfoOperation(),
    ),
  );

/** Retrieves information about the specified managed policy, including the policy's default version and the total number of IAM users, groups, and roles to which the policy is attached. To retrieve the list of the specific users, groups, and roles that the policy is attached to, use ListEntitiesForPolicy. This operation returns metadata about the policy. To retrieve the actual policy document for a specific version of the policy, use GetPolicyVersion. */
export const makeGetPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(getPolicyOperation()),
  );

/** Retrieves information about the specified version of the specified managed policy, including the policy document. */
export const makeGetPolicyVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(getPolicyVersionOperation()),
  );

/** Retrieves information about the specified role, including the role's path, GUID, ARN, and the role's trust policy that grants permission to assume the role. For more information about roles, see IAM roles in the IAM User Guide. */
export const makeGetRole = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(getRoleOperation()),
  );

/** Retrieves the specified inline policy document that is embedded with the specified IAM role. */
export const makeGetRolePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(getRolePolicyOperation()),
  );

/** Retrieves information about a version of the specified role template. Role templates define a reusable configuration—including role name and path patterns, trust policy, inline and managed policies, permissions boundary, tags, and maximum session duration—that you use to create IAM roles with AcquireRole. */
export const makeGetRoleTemplateVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(getRoleTemplateVersionOperation()),
  );

/** Returns the SAML provider metadocument that was uploaded when the IAM SAML provider resource object was created or updated. */
export const makeGetSAMLProvider = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(getSAMLProviderOperation()),
  );

/** Retrieves the specified SSH public key, including metadata about the key. */
export const makeGetSSHPublicKey = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(getSSHPublicKeyOperation()),
  );

/** Retrieves information about the specified server certificate stored in IAM. */
export const makeGetServerCertificate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(getServerCertificateOperation()),
  );

/** Retrieves a service last accessed report that was created using the GenerateServiceLastAccessedDetails operation. You can use the JobId parameter in GetServiceLastAccessedDetails to retrieve the status of your report job. When the report is complete, you can retrieve the generated report. The report includes a list of Amazon Web Services services that the resource (user, group, role, or managed policy) can access. */
export const makeGetServiceLastAccessedDetails = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(getServiceLastAccessedDetailsOperation()),
  );

/** After you generate a group or policy report using the GenerateServiceLastAccessedDetails operation, you can use the JobId parameter in GetServiceLastAccessedDetailsWithEntities. This operation retrieves the status of your report job and a list of entities that could have used group or policy permissions to access the specified service. */
export const makeGetServiceLastAccessedDetailsWithEntities = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(
      getServiceLastAccessedDetailsWithEntitiesOperation(),
    ),
  );

/** Retrieves the status of your service-linked role deletion. After you use DeleteServiceLinkedRole to submit a service-linked role for deletion, you can use the DeletionTaskId parameter in GetServiceLinkedRoleDeletionStatus to check the status of the deletion. If the deletion fails, this operation returns the reason that it failed, if that information is returned by the service. */
export const makeGetServiceLinkedRoleDeletionStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(
      getServiceLinkedRoleDeletionStatusOperation(),
    ),
  );

/** Retrieves information about the specified IAM user, including the user's creation date, path, unique ID, and ARN. */
export const makeGetUser = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(getUserOperation()),
  );

/** Retrieves the specified inline policy document that is embedded in the specified IAM user. */
export const makeGetUserPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(getUserPolicyOperation()),
  );

/** Retrieves a workload identity provider by ARN, including its tags and its outbound signers. */
export const makeGetWorkloadIdentityProvider = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(getWorkloadIdentityProviderOperation()),
  );

/** Reads the status of the deletion whose identifier DeleteWorkloadIdentityProvider returned. Only the account that sent the delete can read it, and only until the identifier expires. */
export const makeGetWorkloadIdentityProviderDeletionStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(
      getWorkloadIdentityProviderDeletionStatusOperation(),
    ),
  );

/** Reads the resource policy on a workload identity provider. */
export const makeGetWorkloadIdentityProviderResourcePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(
      getWorkloadIdentityProviderResourcePolicyOperation(),
    ),
  );

/** Retrieves a workload identity template, including its tags, addressed by its own ARN rather than by any name. */
export const makeGetWorkloadIdentityTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(getWorkloadIdentityTemplateOperation()),
  );

/** Retrieves a workload identity template's attestation policy. */
export const makeGetWorkloadIdentityTemplateAttestationPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(
      getWorkloadIdentityTemplateAttestationPolicyOperation(),
    ),
  );

/** Returns information about the access key IDs associated with the specified IAM user. If there is none, the operation returns an empty list. This call returns one page. Use listAccessKeysPages to read subsequent pages. */
export const makeListAccessKeys = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(listAccessKeysOperation()),
  );

/** Lists the account alias associated with the Amazon Web Services account (Note: you can have only one). For information about using an Amazon Web Services account alias, see Creating, deleting, and listing an Amazon Web Services account alias in the IAM User Guide. This call returns one page. Use listAccountAliasesPages to read subsequent pages. */
export const makeListAccountAliases = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(listAccountAliasesOperation()),
  );

/** Lists all managed policies that are attached to the specified IAM group. This call returns one page. Use listAttachedGroupPoliciesPages to read subsequent pages. */
export const makeListAttachedGroupPolicies = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(listAttachedGroupPoliciesOperation()),
  );

/** Lists all managed policies that are attached to the specified IAM role. This call returns one page. Use listAttachedRolePoliciesPages to read subsequent pages. */
export const makeListAttachedRolePolicies = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(listAttachedRolePoliciesOperation()),
  );

/** Lists all managed policies that are attached to the specified IAM user. This call returns one page. Use listAttachedUserPoliciesPages to read subsequent pages. */
export const makeListAttachedUserPolicies = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(listAttachedUserPoliciesOperation()),
  );

/** Lists delegation requests based on the specified criteria. */
export const makeListDelegationRequests = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(listDelegationRequestsOperation()),
  );

/** Lists all IAM users, groups, and roles that the specified managed policy is attached to. This call returns one page. Use listEntitiesForPolicyPages to read subsequent pages. */
export const makeListEntitiesForPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(listEntitiesForPolicyOperation()),
  );

/** Lists the names of the inline policies that are embedded in the specified IAM group. This call returns one page. Use listGroupPoliciesPages to read subsequent pages. */
export const makeListGroupPolicies = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(listGroupPoliciesOperation()),
  );

/** Lists the IAM groups that have the specified path prefix. This call returns one page. Use listGroupsPages to read subsequent pages. */
export const makeListGroups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(listGroupsOperation()),
  );

/** Lists the IAM groups that the specified IAM user belongs to. This call returns one page. Use listGroupsForUserPages to read subsequent pages. */
export const makeListGroupsForUser = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(listGroupsForUserOperation()),
  );

/** Lists the tags that are attached to the specified IAM instance profile. The returned list of tags is sorted by tag key. For more information about tagging, see Tagging IAM resources in the IAM User Guide. This call returns one page. Use listInstanceProfileTagsPages to read subsequent pages. */
export const makeListInstanceProfileTags = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(listInstanceProfileTagsOperation()),
  );

/** Lists the instance profiles that have the specified path prefix. If there are none, the operation returns an empty list. For more information about instance profiles, see Using instance profiles in the IAM User Guide. This call returns one page. Use listInstanceProfilesPages to read subsequent pages. */
export const makeListInstanceProfiles = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(listInstanceProfilesOperation()),
  );

/** Lists the instance profiles that have the specified associated IAM role. If there are none, the operation returns an empty list. For more information about instance profiles, go to Using instance profiles in the IAM User Guide. This call returns one page. Use listInstanceProfilesForRolePages to read subsequent pages. */
export const makeListInstanceProfilesForRole = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(listInstanceProfilesForRoleOperation()),
  );

/** Lists the tags that are attached to the specified IAM virtual multi-factor authentication (MFA) device. The returned list of tags is sorted by tag key. For more information about tagging, see Tagging IAM resources in the IAM User Guide. This call returns one page. Use listMFADeviceTagsPages to read subsequent pages. */
export const makeListMFADeviceTags = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(listMFADeviceTagsOperation()),
  );

/** Lists the MFA devices for an IAM user. If the request includes a IAM user name, then this operation lists all the MFA devices associated with the specified user. If you do not specify a user name, IAM determines the user name implicitly based on the Amazon Web Services access key ID signing the request for this operation. This call returns one page. Use listMFADevicesPages to read subsequent pages. */
export const makeListMFADevices = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(listMFADevicesOperation()),
  );

/** Lists the tags that are attached to the specified OpenID Connect (OIDC)-compatible identity provider. The returned list of tags is sorted by tag key. For more information, see About web identity federation. This call returns one page. Use listOpenIDConnectProviderTagsPages to read subsequent pages. */
export const makeListOpenIDConnectProviderTags = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(listOpenIDConnectProviderTagsOperation()),
  );

/** Lists information about the IAM OpenID Connect (OIDC) provider resource objects defined in the Amazon Web Services account. */
export const makeListOpenIDConnectProviders = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(listOpenIDConnectProvidersOperation()),
  );

/** Lists the centralized root access features enabled for your organization. For more information, see Centrally manage root access for member accounts. */
export const makeListOrganizationsFeatures = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(listOrganizationsFeaturesOperation()),
  );

/** Lists all the managed policies that are available in your Amazon Web Services account, including your own customer-defined managed policies and all Amazon Web Services managed policies. This call returns one page. Use listPoliciesPages to read subsequent pages. */
export const makeListPolicies = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(listPoliciesOperation()),
  );

/** Retrieves a list of policies that the IAM identity (user, group, or role) can use to access each specified service. */
export const makeListPoliciesGrantingServiceAccess = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(listPoliciesGrantingServiceAccessOperation()),
  );

/** Lists the tags that are attached to the specified IAM customer managed policy. The returned list of tags is sorted by tag key. For more information about tagging, see Tagging IAM resources in the IAM User Guide. This call returns one page. Use listPolicyTagsPages to read subsequent pages. */
export const makeListPolicyTags = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(listPolicyTagsOperation()),
  );

/** Lists information about the versions of the specified managed policy, including the version that is currently set as the policy's default version. This call returns one page. Use listPolicyVersionsPages to read subsequent pages. */
export const makeListPolicyVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(listPolicyVersionsOperation()),
  );

/** Lists the names of the inline policies that are embedded in the specified IAM role. This call returns one page. Use listRolePoliciesPages to read subsequent pages. */
export const makeListRolePolicies = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(listRolePoliciesOperation()),
  );

/** Lists the tags that are attached to the specified role. The returned list of tags is sorted by tag key. For more information about tagging, see Tagging IAM resources in the IAM User Guide. This call returns one page. Use listRoleTagsPages to read subsequent pages. */
export const makeListRoleTags = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(listRoleTagsOperation()),
  );

/** Lists the IAM roles that have the specified path prefix. If there are none, the operation returns an empty list. For more information about roles, see IAM roles in the IAM User Guide. This call returns one page. Use listRolesPages to read subsequent pages. */
export const makeListRoles = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(listRolesOperation()),
  );

/** Lists the tags that are attached to the specified Security Assertion Markup Language (SAML) identity provider. The returned list of tags is sorted by tag key. For more information, see About SAML 2.0-based federation. This call returns one page. Use listSAMLProviderTagsPages to read subsequent pages. */
export const makeListSAMLProviderTags = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(listSAMLProviderTagsOperation()),
  );

/** Lists the SAML provider resource objects defined in IAM in the account. IAM resource-listing operations return a subset of the available attributes for the resource. For example, this operation does not return tags, even though they are an attribute of the returned object. To view all of the information for a SAML provider, see GetSAMLProvider. */
export const makeListSAMLProviders = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(listSAMLProvidersOperation()),
  );

/** Returns information about the SSH public keys associated with the specified IAM user. If none exists, the operation returns an empty list. This call returns one page. Use listSSHPublicKeysPages to read subsequent pages. */
export const makeListSSHPublicKeys = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(listSSHPublicKeysOperation()),
  );

/** Lists the tags that are attached to the specified IAM server certificate. The returned list of tags is sorted by tag key. For more information about tagging, see Tagging IAM resources in the IAM User Guide. This call returns one page. Use listServerCertificateTagsPages to read subsequent pages. */
export const makeListServerCertificateTags = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(listServerCertificateTagsOperation()),
  );

/** Lists the server certificates stored in IAM that have the specified path prefix. If none exist, the operation returns an empty list. This call returns one page. Use listServerCertificatesPages to read subsequent pages. */
export const makeListServerCertificates = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(listServerCertificatesOperation()),
  );

/** Returns information about the service-specific credentials associated with the specified IAM user. If none exists, the operation returns an empty list. The service-specific credentials returned by this operation are used only for authenticating the IAM user to a specific service. For more information about using service-specific credentials to authenticate to an Amazon Web Services service, refer to the following docs: */
export const makeListServiceSpecificCredentials = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(listServiceSpecificCredentialsOperation()),
  );

/** Returns information about the signing certificates associated with the specified IAM user. If none exists, the operation returns an empty list. This call returns one page. Use listSigningCertificatesPages to read subsequent pages. */
export const makeListSigningCertificates = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(listSigningCertificatesOperation()),
  );

/** Lists the names of the inline policies embedded in the specified IAM user. This call returns one page. Use listUserPoliciesPages to read subsequent pages. */
export const makeListUserPolicies = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(listUserPoliciesOperation()),
  );

/** Lists the tags that are attached to the specified IAM user. The returned list of tags is sorted by tag key. For more information about tagging, see Tagging IAM resources in the IAM User Guide. This call returns one page. Use listUserTagsPages to read subsequent pages. */
export const makeListUserTags = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(listUserTagsOperation()),
  );

/** Lists the IAM users that have the specified path prefix. If no path prefix is specified, the operation returns all users in the Amazon Web Services account. If there are none, the operation returns an empty list. This call returns one page. Use listUsersPages to read subsequent pages. */
export const makeListUsers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(listUsersOperation()),
  );

/** Lists the virtual MFA devices defined in the Amazon Web Services account by assignment status. If you do not specify an assignment status, the operation returns a list of all virtual MFA devices. Assignment status can be Assigned, Unassigned, or Any. This call returns one page. Use listVirtualMFADevicesPages to read subsequent pages. */
export const makeListVirtualMFADevices = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(listVirtualMFADevicesOperation()),
  );

/** Lists every outbound signer of a workload identity provider: X.509 and JWT, in every status, including retired (INACTIVE) entries. This call returns one page. Use listWorkloadIdentityProviderOutboundSignersPages to read subsequent pages. */
export const makeListWorkloadIdentityProviderOutboundSigners = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(
      listWorkloadIdentityProviderOutboundSignersOperation(),
    ),
  );

/** Lists the tags that are attached to the specified workload identity provider. If no tags are attached to the specified resource, the response contains an empty list. For more information about tagging, see Tagging IAM resources in the IAM User Guide. This call returns one page. Use listWorkloadIdentityProviderTagsPages to read subsequent pages. */
export const makeListWorkloadIdentityProviderTags = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(listWorkloadIdentityProviderTagsOperation()),
  );

/** Lists the workload identity providers in one collection. If there are none, the operation returns an empty list. This call returns one page. Use listWorkloadIdentityProvidersPages to read subsequent pages. */
export const makeListWorkloadIdentityProviders = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(listWorkloadIdentityProvidersOperation()),
  );

/** Lists the tags that are attached to the specified workload identity template. If no tags are attached to the specified resource, the response contains an empty list. For more information about tagging, see Tagging IAM resources in the IAM User Guide. This call returns one page. Use listWorkloadIdentityTemplateTagsPages to read subsequent pages. */
export const makeListWorkloadIdentityTemplateTags = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(listWorkloadIdentityTemplateTagsOperation()),
  );

/** Lists the workload identity templates under a workload identity provider. If there are none, the operation returns an empty list. This call returns one page. Use listWorkloadIdentityTemplatesPages to read subsequent pages. */
export const makeListWorkloadIdentityTemplates = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(listWorkloadIdentityTemplatesOperation()),
  );

/** Sets account-level properties for the caller's Amazon Web Services account. Account properties are configuration settings that control account-wide IAM features such as Role Manager. */
export const makePutAccountProperties = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(putAccountPropertiesOperation()),
  );

/** Adds or updates an inline policy document that is embedded in the specified IAM group. Success means AWS accepted the request. */
export const makePutGroupPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(putGroupPolicyOperation()),
  );

/** Adds or updates the policy that is specified as the IAM role's permissions boundary. You can use an Amazon Web Services managed policy or a customer managed policy to set the boundary for a role. Use the boundary to control the maximum permissions that the role can have. Setting a permissions boundary is an advanced feature that can affect the permissions for the role. Success means AWS accepted the request. */
export const makePutRolePermissionsBoundary = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(putRolePermissionsBoundaryOperation()),
  );

/** Adds or updates an inline policy document that is embedded in the specified IAM role. Success means AWS accepted the request. */
export const makePutRolePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(putRolePolicyOperation()),
  );

/** Adds or updates the policy that is specified as the IAM user's permissions boundary. You can use an Amazon Web Services managed policy or a customer managed policy to set the boundary for a user. Use the boundary to control the maximum permissions that the user can have. Setting a permissions boundary is an advanced feature that can affect the permissions for the user. Success means AWS accepted the request. */
export const makePutUserPermissionsBoundary = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(putUserPermissionsBoundaryOperation()),
  );

/** Adds or updates an inline policy document that is embedded in the specified IAM user. Success means AWS accepted the request. */
export const makePutUserPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(putUserPolicyOperation()),
  );

/** Attaches a resource policy to a workload identity provider, or replaces the one attached. A provider carries at most one resource policy, and the policy is a property of the provider rather than a resource of its own. */
export const makePutWorkloadIdentityProviderResourcePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(
      putWorkloadIdentityProviderResourcePolicyOperation(),
    ),
  );

/** Sets a workload identity template's attestation policy. The operation is an upsert, so any previous policy is superseded. */
export const makePutWorkloadIdentityTemplateAttestationPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(
      putWorkloadIdentityTemplateAttestationPolicyOperation(),
    ),
  );

/** Rejects a delegation request, denying the requested temporary access. Success means AWS accepted the request. */
export const makeRejectDelegationRequest = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(rejectDelegationRequestOperation()),
  );

/** Removes the specified client ID (also known as audience) from the list of client IDs registered for the specified IAM OpenID Connect (OIDC) provider resource object. Success means AWS accepted the request. */
export const makeRemoveClientIDFromOpenIDConnectProvider = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(
      removeClientIDFromOpenIDConnectProviderOperation(),
    ),
  );

/** Removes the specified IAM role from the specified Amazon EC2 instance profile. Success means AWS accepted the request. */
export const makeRemoveRoleFromInstanceProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(removeRoleFromInstanceProfileOperation()),
  );

/** Removes the specified user from the specified group. Success means AWS accepted the request. */
export const makeRemoveUserFromGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(removeUserFromGroupOperation()),
  );

/** Resets the password for a service-specific credential. The new password is Amazon Web Services generated and cryptographically strong. It cannot be configured by the user. Resetting the password immediately invalidates the previous password associated with this user. */
export const makeResetServiceSpecificCredential = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(resetServiceSpecificCredentialOperation()),
  );

/** Synchronizes the specified MFA device with its IAM resource object on the Amazon Web Services servers. Success means AWS accepted the request. */
export const makeResyncMFADevice = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(resyncMFADeviceOperation()),
  );

/** Sends the exchange token for an accepted delegation request. Success means AWS accepted the request. */
export const makeSendDelegationToken = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(sendDelegationTokenOperation()),
  );

/** Sets the specified version of the specified policy as the policy's default (operative) version. Success means AWS accepted the request. */
export const makeSetDefaultPolicyVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(setDefaultPolicyVersionOperation()),
  );

/** Sets the specified version of the global endpoint token as the token version used for the Amazon Web Services account. Success means AWS accepted the request. */
export const makeSetSecurityTokenServicePreferences = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(
      setSecurityTokenServicePreferencesOperation(),
    ),
  );

/** Simulate how a set of IAM policies and optionally a resource-based policy works with a list of API operations and Amazon Web Services resources to determine the policies' effective permissions. The policies are provided as strings. This call returns one page. Use simulateCustomPolicyPages to read subsequent pages. */
export const makeSimulateCustomPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(simulateCustomPolicyOperation()),
  );

/** Simulate how a set of IAM policies attached to an IAM entity works with a list of API operations and Amazon Web Services resources to determine the policies' effective permissions. The entity can be an IAM user, group, or role. If you specify a user, then the simulation also includes all of the policies that are attached to groups that the user belongs to. You can simulate resources that don't exist in your account. This call returns one page. Use simulatePrincipalPolicyPages to read subsequent pages. */
export const makeSimulatePrincipalPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(simulatePrincipalPolicyOperation()),
  );

/** Adds one or more tags to an IAM instance profile. If a tag with the same key name already exists, then that tag is overwritten with the new value. Success means AWS accepted the request. */
export const makeTagInstanceProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(tagInstanceProfileOperation()),
  );

/** Adds one or more tags to an IAM virtual multi-factor authentication (MFA) device. If a tag with the same key name already exists, then that tag is overwritten with the new value. Success means AWS accepted the request. */
export const makeTagMFADevice = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(tagMFADeviceOperation()),
  );

/** Adds one or more tags to an OpenID Connect (OIDC)-compatible identity provider. For more information about these providers, see About web identity federation. If a tag with the same key name already exists, then that tag is overwritten with the new value. Success means AWS accepted the request. */
export const makeTagOpenIDConnectProvider = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(tagOpenIDConnectProviderOperation()),
  );

/** Adds one or more tags to an IAM customer managed policy. If a tag with the same key name already exists, then that tag is overwritten with the new value. Success means AWS accepted the request. */
export const makeTagPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(tagPolicyOperation()),
  );

/** Adds one or more tags to an IAM role. The role can be a regular role or a service-linked role. If a tag with the same key name already exists, then that tag is overwritten with the new value. Success means AWS accepted the request. */
export const makeTagRole = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(tagRoleOperation()),
  );

/** Adds one or more tags to a Security Assertion Markup Language (SAML) identity provider. For more information about these providers, see About SAML 2.0-based federation . If a tag with the same key name already exists, then that tag is overwritten with the new value. Success means AWS accepted the request. */
export const makeTagSAMLProvider = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(tagSAMLProviderOperation()),
  );

/** Adds one or more tags to an IAM server certificate. If a tag with the same key name already exists, then that tag is overwritten with the new value. Success means AWS accepted the request. */
export const makeTagServerCertificate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(tagServerCertificateOperation()),
  );

/** Adds one or more tags to an IAM user. If a tag with the same key name already exists, then that tag is overwritten with the new value. Success means AWS accepted the request. */
export const makeTagUser = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(tagUserOperation()),
  );

/** Adds tags to the specified workload identity provider. A supplied key replaces the value of an existing tag with that key, and tags with other keys are unchanged. Tag keys are case sensitive. A request that would leave the provider with two tag keys that differ only in case is rejected with InvalidInputException, whether both keys are in the request or one is already attached. For more information about tagging, see Tagging IAM resources in the IAM User Guide. Success means AWS accepted the request. */
export const makeTagWorkloadIdentityProvider = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(tagWorkloadIdentityProviderOperation()),
  );

/** Adds tags to the specified workload identity template. A supplied key replaces the value of an existing tag with that key, and tags with other keys are unchanged. Tag keys are case sensitive. A request that would leave the template with two tag keys that differ only in case is rejected with InvalidInputException, whether both keys are in the request or one is already attached. For more information about tagging, see Tagging IAM resources in the IAM User Guide. Success means AWS accepted the request. */
export const makeTagWorkloadIdentityTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(tagWorkloadIdentityTemplateOperation()),
  );

/** Removes the specified tags from the IAM instance profile. For more information about tagging, see Tagging IAM resources in the IAM User Guide. Success means AWS accepted the request. */
export const makeUntagInstanceProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(untagInstanceProfileOperation()),
  );

/** Removes the specified tags from the IAM virtual multi-factor authentication (MFA) device. For more information about tagging, see Tagging IAM resources in the IAM User Guide. Success means AWS accepted the request. */
export const makeUntagMFADevice = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(untagMFADeviceOperation()),
  );

/** Removes the specified tags from the specified OpenID Connect (OIDC)-compatible identity provider in IAM. For more information about OIDC providers, see About web identity federation. For more information about tagging, see Tagging IAM resources in the IAM User Guide. Success means AWS accepted the request. */
export const makeUntagOpenIDConnectProvider = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(untagOpenIDConnectProviderOperation()),
  );

/** Removes the specified tags from the customer managed policy. For more information about tagging, see Tagging IAM resources in the IAM User Guide. Success means AWS accepted the request. */
export const makeUntagPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(untagPolicyOperation()),
  );

/** Removes the specified tags from the role. For more information about tagging, see Tagging IAM resources in the IAM User Guide. Success means AWS accepted the request. */
export const makeUntagRole = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(untagRoleOperation()),
  );

/** Removes the specified tags from the specified Security Assertion Markup Language (SAML) identity provider in IAM. For more information about these providers, see About web identity federation. For more information about tagging, see Tagging IAM resources in the IAM User Guide. Success means AWS accepted the request. */
export const makeUntagSAMLProvider = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(untagSAMLProviderOperation()),
  );

/** Removes the specified tags from the IAM server certificate. For more information about tagging, see Tagging IAM resources in the IAM User Guide. Success means AWS accepted the request. */
export const makeUntagServerCertificate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(untagServerCertificateOperation()),
  );

/** Removes the specified tags from the user. For more information about tagging, see Tagging IAM resources in the IAM User Guide. Success means AWS accepted the request. */
export const makeUntagUser = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(untagUserOperation()),
  );

/** Removes the specified tag keys from the workload identity provider. In a valid request, IAM ignores keys that are not attached to the resource. For more information about tagging, see Tagging IAM resources in the IAM User Guide. Success means AWS accepted the request. */
export const makeUntagWorkloadIdentityProvider = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(untagWorkloadIdentityProviderOperation()),
  );

/** Removes the specified tag keys from the workload identity template. In a valid request, IAM ignores keys that are not attached to the resource. For more information about tagging, see Tagging IAM resources in the IAM User Guide. Success means AWS accepted the request. */
export const makeUntagWorkloadIdentityTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(untagWorkloadIdentityTemplateOperation()),
  );

/** Changes the status of the specified access key from Active to Inactive, or vice versa. This operation can be used to disable a user's key as part of a key rotation workflow. Success means AWS accepted the request. */
export const makeUpdateAccessKey = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(updateAccessKeyOperation()),
  );

/** Updates the password policy settings for the Amazon Web Services account. Success means AWS accepted the request. */
export const makeUpdateAccountPasswordPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(updateAccountPasswordPolicyOperation()),
  );

/** Updates the policy that grants an IAM entity permission to assume a role. This is typically referred to as the "role trust policy". For more information about roles, see Using roles to delegate permissions and federate identities. Success means AWS accepted the request. */
export const makeUpdateAssumeRolePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(updateAssumeRolePolicyOperation()),
  );

/** Updates an existing delegation request with additional information. When the delegation request is updated, it reaches the PENDING_APPROVAL state. Success means AWS accepted the request. */
export const makeUpdateDelegationRequest = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(updateDelegationRequestOperation()),
  );

/** Updates the name and/or the path of the specified IAM group. Success means AWS accepted the request. */
export const makeUpdateGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(updateGroupOperation()),
  );

/** Changes the password or the maximum sign-in session duration for the specified IAM user. You can use the CLI, the Amazon Web Services API, or the Users page in the IAM console to change the password for any IAM user. Use ChangePassword to change your own password in the My Security Credentials page in the Amazon Web Services Management Console. Success means AWS accepted the request. */
export const makeUpdateLoginProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(updateLoginProfileOperation()),
  );

/** Updates the configuration of an existing IAM OpenID Connect (OIDC) identity provider resource object. Use this operation to set, change, or remove the trusted identity propagation context provider, and to associate or disassociate an IAM Identity Center instance with the provider. Success means AWS accepted the request. */
export const makeUpdateOpenIDConnectProvider = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(updateOpenIDConnectProviderOperation()),
  );

/** Replaces the existing list of server certificate thumbprints associated with an OpenID Connect (OIDC) provider resource object with a new list of thumbprints. Success means AWS accepted the request. */
export const makeUpdateOpenIDConnectProviderThumbprint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(
      updateOpenIDConnectProviderThumbprintOperation(),
    ),
  );

/** Updates the description, maximum session duration, or maximum sign-in session duration of a role. You cannot change the maximum sign-in session duration of a service-linked role. Success means AWS accepted the request. */
export const makeUpdateRole = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(updateRoleOperation()),
  );

/** Use UpdateRole instead. */
export const makeUpdateRoleDescription = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(updateRoleDescriptionOperation()),
  );

/** Updates the metadata document, SAML encryption settings, and private keys for an existing SAML provider. To rotate private keys, add your new private key and then remove the old key in a separate request. */
export const makeUpdateSAMLProvider = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(updateSAMLProviderOperation()),
  );

/** Sets the status of an IAM user's SSH public key to active or inactive. SSH public keys that are inactive cannot be used for authentication. This operation can be used to disable a user's SSH public key as part of a key rotation work flow. Success means AWS accepted the request. */
export const makeUpdateSSHPublicKey = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(updateSSHPublicKeyOperation()),
  );

/** Updates the name and/or the path of the specified server certificate stored in IAM. Success means AWS accepted the request. */
export const makeUpdateServerCertificate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(updateServerCertificateOperation()),
  );

/** Sets the status of a service-specific credential to Active or Inactive. Service-specific credentials that are inactive cannot be used for authentication to the service. This operation can be used to disable a user's service-specific credential as part of a credential rotation work flow. Success means AWS accepted the request. */
export const makeUpdateServiceSpecificCredential = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(updateServiceSpecificCredentialOperation()),
  );

/** Changes the status of the specified user signing certificate from active to disabled, or vice versa. This operation can be used to disable an IAM user's signing certificate as part of a certificate rotation work flow. Success means AWS accepted the request. */
export const makeUpdateSigningCertificate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(updateSigningCertificateOperation()),
  );

/** Updates the name and/or the path of the specified IAM user. Success means AWS accepted the request. */
export const makeUpdateUser = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(updateUserOperation()),
  );

/** Rotates the X.509 outbound signer in a slot to a different Amazon Web Services Private CA certificate authority with the same key algorithm. You can also use it to cancel or re-time a rotation that is already in progress. */
export const makeUpdateWorkloadIdentityProviderOutboundSigner = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(
      updateWorkloadIdentityProviderOutboundSignerOperation(),
    ),
  );

/** Uploads an SSH public key and associates it with the specified IAM user. */
export const makeUploadSSHPublicKey = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(uploadSSHPublicKeyOperation()),
  );

/** Uploads a server certificate entity for the Amazon Web Services account. The server certificate entity includes a public key certificate, a private key, and an optional certificate chain, which should all be PEM-encoded. */
export const makeUploadServerCertificate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(uploadServerCertificateOperation()),
  );

/** Uploads an X.509 signing certificate and associates it with the specified IAM user. Some Amazon Web Services services require you to use certificates to validate requests that are signed with a corresponding private key. When you upload the certificate, its default status is Active. */
export const makeUploadSigningCertificate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamService)(uploadSigningCertificateOperation()),
  );

/** The makeIAMClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeIAMClient = /* @__PURE__ */ map(AwsClient, (aws) => {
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
  const listWorkloadIdentityProviderOutboundSignersOperationDefinition =
    listWorkloadIdentityProviderOutboundSignersOperation();
  const listWorkloadIdentityProviderTagsOperationDefinition =
    listWorkloadIdentityProviderTagsOperation();
  const listWorkloadIdentityProvidersOperationDefinition =
    listWorkloadIdentityProvidersOperation();
  const listWorkloadIdentityTemplateTagsOperationDefinition =
    listWorkloadIdentityTemplateTagsOperation();
  const listWorkloadIdentityTemplatesOperationDefinition =
    listWorkloadIdentityTemplatesOperation();
  const simulateCustomPolicyOperationDefinition =
    simulateCustomPolicyOperation();
  const simulatePrincipalPolicyOperationDefinition =
    simulatePrincipalPolicyOperation();
  return {
    /** Accepts a delegation request, granting the requested temporary access. Success means AWS accepted the request. */
    acceptDelegationRequest: bindOperation(acceptDelegationRequestOperation()),
    /** Acquires an IAM role from the specified role template, creating the role if it does not already exist in the account. The role takes its configuration—including its name, path, trust policy, inline and managed policies, permissions boundary, tags, and maximum session duration—from the role template version that you specify. For more information about roles, see IAM roles in the IAM User Guide. */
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
    /** Creates a workload identity provider in your account or in your organization, according to ResourceScope. A provider is the issuer and the trust boundary for every workload identifier minted under it. */
    createWorkloadIdentityProvider: bindOperation(
      createWorkloadIdentityProviderOperation(),
    ),
    /** Attaches an Amazon Web Services Private CA certificate authority to a workload identity provider as an X.509 outbound signer, in a slot that is empty. An outbound signer is the signing authority a provider uses to issue credentials of one format. It belongs to its provider and has no ARN of its own. IAM groups X.509 signers into slots by key algorithm. */
    createWorkloadIdentityProviderOutboundSigner: bindOperation(
      createWorkloadIdentityProviderOutboundSignerOperation(),
    ),
    /** Creates a workload identity template under a workload identity provider. */
    createWorkloadIdentityTemplate: bindOperation(
      createWorkloadIdentityTemplateOperation(),
    ),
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
    /** Deletes an OpenID Connect identity provider (IdP) resource object in IAM. Deleting the provider also deletes its trusted identity propagation context provider and removes any IAM Identity Center instance association. Success means AWS accepted the request. */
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
    /** Deletes a workload identity provider. */
    deleteWorkloadIdentityProvider: bindOperation(
      deleteWorkloadIdentityProviderOperation(),
    ),
    /** Permanently removes one X.509 outbound signer entry from a workload identity provider. The provider stops signing with that entry's certificate authority, and IAM stops publishing the entry's trust material. The certificate authority itself is not deleted. */
    deleteWorkloadIdentityProviderOutboundSigner: bindOperation(
      deleteWorkloadIdentityProviderOutboundSignerOperation(),
    ),
    /** Removes the resource policy from a workload identity provider and leaves the provider in place. */
    deleteWorkloadIdentityProviderResourcePolicy: bindOperation(
      deleteWorkloadIdentityProviderResourcePolicyOperation(),
    ),
    /** Deletes a workload identity template, addressed by its own ARN. A template that does not exist returns NoSuchEntityException rather than success, so a mis-addressed ARN cannot read as a completed delete. */
    deleteWorkloadIdentityTemplate: bindOperation(
      deleteWorkloadIdentityTemplateOperation(),
    ),
    /** Removes a workload identity template's attestation policy and leaves the template itself in place. The template admits nothing until a policy is set again. */
    deleteWorkloadIdentityTemplateAttestationPolicy: bindOperation(
      deleteWorkloadIdentityTemplateAttestationPolicyOperation(),
    ),
    /** Removes the specified managed policy from the specified IAM group. Success means AWS accepted the request. */
    detachGroupPolicy: bindOperation(detachGroupPolicyOperation()),
    /** Removes the specified managed policy from the specified role. Success means AWS accepted the request. */
    detachRolePolicy: bindOperation(detachRolePolicyOperation()),
    /** Removes the specified managed policy from the specified user. Success means AWS accepted the request. */
    detachUserPolicy: bindOperation(detachUserPolicyOperation()),
    /** Disables your organization's ability to create organization-level resources. An organization-level resource is an IAM resource that your organization owns instead of an individual Amazon Web Services account owning it. After you disable this capability, your organization returns to its default state and cannot create organization-level resources until the management account enables the capability again. */
    disableOrganizationLevelResources: bindOperation(
      disableOrganizationLevelResourcesOperation(),
    ),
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
    /** Immediately stops a workload identity provider from issuing X.509 credentials. */
    disableWorkloadIdentityProviderOutboundSigner: bindOperation(
      disableWorkloadIdentityProviderOutboundSignerOperation(),
    ),
    /** Enables the specified MFA device and associates it with the specified IAM user. When enabled, the MFA device is required for every subsequent login by the IAM user associated with the device. Success means AWS accepted the request. */
    enableMFADevice: bindOperation(enableMFADeviceOperation()),
    /** Enables your organization to create organization-level resources. An organization-level resource is an IAM resource that your organization owns instead of an individual Amazon Web Services account owning it. */
    enableOrganizationLevelResources: bindOperation(
      enableOrganizationLevelResourcesOperation(),
    ),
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
    /** Resumes X.509 signing that was stopped with DisableWorkloadIdentityProviderOutboundSigner. */
    enableWorkloadIdentityProviderOutboundSigner: bindOperation(
      enableWorkloadIdentityProviderOutboundSignerOperation(),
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
    /** Retrieves a workload identity provider by ARN, including its tags and its outbound signers. */
    getWorkloadIdentityProvider: bindOperation(
      getWorkloadIdentityProviderOperation(),
    ),
    /** Reads the status of the deletion whose identifier DeleteWorkloadIdentityProvider returned. Only the account that sent the delete can read it, and only until the identifier expires. */
    getWorkloadIdentityProviderDeletionStatus: bindOperation(
      getWorkloadIdentityProviderDeletionStatusOperation(),
    ),
    /** Reads the resource policy on a workload identity provider. */
    getWorkloadIdentityProviderResourcePolicy: bindOperation(
      getWorkloadIdentityProviderResourcePolicyOperation(),
    ),
    /** Retrieves a workload identity template, including its tags, addressed by its own ARN rather than by any name. */
    getWorkloadIdentityTemplate: bindOperation(
      getWorkloadIdentityTemplateOperation(),
    ),
    /** Retrieves a workload identity template's attestation policy. */
    getWorkloadIdentityTemplateAttestationPolicy: bindOperation(
      getWorkloadIdentityTemplateAttestationPolicyOperation(),
    ),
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
    /** Lists every outbound signer of a workload identity provider: X.509 and JWT, in every status, including retired (INACTIVE) entries. This call returns one page. Use listWorkloadIdentityProviderOutboundSignersPages to read subsequent pages. */
    listWorkloadIdentityProviderOutboundSigners: bindOperation(
      listWorkloadIdentityProviderOutboundSignersOperationDefinition,
    ),
    /** Lists the tags that are attached to the specified workload identity provider. If no tags are attached to the specified resource, the response contains an empty list. For more information about tagging, see Tagging IAM resources in the IAM User Guide. This call returns one page. Use listWorkloadIdentityProviderTagsPages to read subsequent pages. */
    listWorkloadIdentityProviderTags: bindOperation(
      listWorkloadIdentityProviderTagsOperationDefinition,
    ),
    /** Lists the workload identity providers in one collection. If there are none, the operation returns an empty list. This call returns one page. Use listWorkloadIdentityProvidersPages to read subsequent pages. */
    listWorkloadIdentityProviders: bindOperation(
      listWorkloadIdentityProvidersOperationDefinition,
    ),
    /** Lists the tags that are attached to the specified workload identity template. If no tags are attached to the specified resource, the response contains an empty list. For more information about tagging, see Tagging IAM resources in the IAM User Guide. This call returns one page. Use listWorkloadIdentityTemplateTagsPages to read subsequent pages. */
    listWorkloadIdentityTemplateTags: bindOperation(
      listWorkloadIdentityTemplateTagsOperationDefinition,
    ),
    /** Lists the workload identity templates under a workload identity provider. If there are none, the operation returns an empty list. This call returns one page. Use listWorkloadIdentityTemplatesPages to read subsequent pages. */
    listWorkloadIdentityTemplates: bindOperation(
      listWorkloadIdentityTemplatesOperationDefinition,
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
    /** Attaches a resource policy to a workload identity provider, or replaces the one attached. A provider carries at most one resource policy, and the policy is a property of the provider rather than a resource of its own. */
    putWorkloadIdentityProviderResourcePolicy: bindOperation(
      putWorkloadIdentityProviderResourcePolicyOperation(),
    ),
    /** Sets a workload identity template's attestation policy. The operation is an upsert, so any previous policy is superseded. */
    putWorkloadIdentityTemplateAttestationPolicy: bindOperation(
      putWorkloadIdentityTemplateAttestationPolicyOperation(),
    ),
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
    /** Adds tags to the specified workload identity provider. A supplied key replaces the value of an existing tag with that key, and tags with other keys are unchanged. Tag keys are case sensitive. A request that would leave the provider with two tag keys that differ only in case is rejected with InvalidInputException, whether both keys are in the request or one is already attached. For more information about tagging, see Tagging IAM resources in the IAM User Guide. Success means AWS accepted the request. */
    tagWorkloadIdentityProvider: bindOperation(
      tagWorkloadIdentityProviderOperation(),
    ),
    /** Adds tags to the specified workload identity template. A supplied key replaces the value of an existing tag with that key, and tags with other keys are unchanged. Tag keys are case sensitive. A request that would leave the template with two tag keys that differ only in case is rejected with InvalidInputException, whether both keys are in the request or one is already attached. For more information about tagging, see Tagging IAM resources in the IAM User Guide. Success means AWS accepted the request. */
    tagWorkloadIdentityTemplate: bindOperation(
      tagWorkloadIdentityTemplateOperation(),
    ),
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
    /** Removes the specified tag keys from the workload identity provider. In a valid request, IAM ignores keys that are not attached to the resource. For more information about tagging, see Tagging IAM resources in the IAM User Guide. Success means AWS accepted the request. */
    untagWorkloadIdentityProvider: bindOperation(
      untagWorkloadIdentityProviderOperation(),
    ),
    /** Removes the specified tag keys from the workload identity template. In a valid request, IAM ignores keys that are not attached to the resource. For more information about tagging, see Tagging IAM resources in the IAM User Guide. Success means AWS accepted the request. */
    untagWorkloadIdentityTemplate: bindOperation(
      untagWorkloadIdentityTemplateOperation(),
    ),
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
    /** Changes the password or the maximum sign-in session duration for the specified IAM user. You can use the CLI, the Amazon Web Services API, or the Users page in the IAM console to change the password for any IAM user. Use ChangePassword to change your own password in the My Security Credentials page in the Amazon Web Services Management Console. Success means AWS accepted the request. */
    updateLoginProfile: bindOperation(updateLoginProfileOperation()),
    /** Updates the configuration of an existing IAM OpenID Connect (OIDC) identity provider resource object. Use this operation to set, change, or remove the trusted identity propagation context provider, and to associate or disassociate an IAM Identity Center instance with the provider. Success means AWS accepted the request. */
    updateOpenIDConnectProvider: bindOperation(
      updateOpenIDConnectProviderOperation(),
    ),
    /** Replaces the existing list of server certificate thumbprints associated with an OpenID Connect (OIDC) provider resource object with a new list of thumbprints. Success means AWS accepted the request. */
    updateOpenIDConnectProviderThumbprint: bindOperation(
      updateOpenIDConnectProviderThumbprintOperation(),
    ),
    /** Updates the description, maximum session duration, or maximum sign-in session duration of a role. You cannot change the maximum sign-in session duration of a service-linked role. Success means AWS accepted the request. */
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
    /** Rotates the X.509 outbound signer in a slot to a different Amazon Web Services Private CA certificate authority with the same key algorithm. You can also use it to cancel or re-time a rotation that is already in progress. */
    updateWorkloadIdentityProviderOutboundSigner: bindOperation(
      updateWorkloadIdentityProviderOutboundSignerOperation(),
    ),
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
    listWorkloadIdentityProviderOutboundSignersPages: bindOperationPages(
      listWorkloadIdentityProviderOutboundSignersOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listWorkloadIdentityProviderTagsPages: bindOperationPages(
      listWorkloadIdentityProviderTagsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listWorkloadIdentityProvidersPages: bindOperationPages(
      listWorkloadIdentityProvidersOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listWorkloadIdentityTemplateTagsPages: bindOperationPages(
      listWorkloadIdentityTemplateTagsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listWorkloadIdentityTemplatesPages: bindOperationPages(
      listWorkloadIdentityTemplatesOperationDefinition,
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
