import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  AssociateDelegateToResourceRequest as Schemas_AssociateDelegateToResourceRequest,
  AssociateMemberToGroupRequest as Schemas_AssociateMemberToGroupRequest,
  AssumeImpersonationRoleRequest as Schemas_AssumeImpersonationRoleRequest,
  AssumeImpersonationRoleResponse as Schemas_AssumeImpersonationRoleResponse,
  CancelMailboxExportJobRequest as Schemas_CancelMailboxExportJobRequest,
  CreateAliasRequest as Schemas_CreateAliasRequest,
  CreateAvailabilityConfigurationRequest as Schemas_CreateAvailabilityConfigurationRequest,
  CreateGroupRequest as Schemas_CreateGroupRequest,
  CreateGroupResponse as Schemas_CreateGroupResponse,
  CreateIdentityCenterApplicationRequest as Schemas_CreateIdentityCenterApplicationRequest,
  CreateIdentityCenterApplicationResponse as Schemas_CreateIdentityCenterApplicationResponse,
  CreateImpersonationRoleRequest as Schemas_CreateImpersonationRoleRequest,
  CreateImpersonationRoleResponse as Schemas_CreateImpersonationRoleResponse,
  CreateMobileDeviceAccessRuleRequest as Schemas_CreateMobileDeviceAccessRuleRequest,
  CreateMobileDeviceAccessRuleResponse as Schemas_CreateMobileDeviceAccessRuleResponse,
  CreateOrganizationRequest as Schemas_CreateOrganizationRequest,
  CreateOrganizationResponse as Schemas_CreateOrganizationResponse,
  CreateResourceRequest as Schemas_CreateResourceRequest,
  CreateResourceResponse as Schemas_CreateResourceResponse,
  CreateUserRequest as Schemas_CreateUserRequest,
  CreateUserResponse as Schemas_CreateUserResponse,
  DeleteAccessControlRuleRequest as Schemas_DeleteAccessControlRuleRequest,
  DeleteAliasRequest as Schemas_DeleteAliasRequest,
  DeleteAvailabilityConfigurationRequest as Schemas_DeleteAvailabilityConfigurationRequest,
  DeleteEmailMonitoringConfigurationRequest as Schemas_DeleteEmailMonitoringConfigurationRequest,
  DeleteGroupRequest as Schemas_DeleteGroupRequest,
  DeleteIdentityCenterApplicationRequest as Schemas_DeleteIdentityCenterApplicationRequest,
  DeleteIdentityProviderConfigurationRequest as Schemas_DeleteIdentityProviderConfigurationRequest,
  DeleteImpersonationRoleRequest as Schemas_DeleteImpersonationRoleRequest,
  DeleteMailboxPermissionsRequest as Schemas_DeleteMailboxPermissionsRequest,
  DeleteMobileDeviceAccessOverrideRequest as Schemas_DeleteMobileDeviceAccessOverrideRequest,
  DeleteMobileDeviceAccessRuleRequest as Schemas_DeleteMobileDeviceAccessRuleRequest,
  DeleteOrganizationRequest as Schemas_DeleteOrganizationRequest,
  DeleteOrganizationResponse as Schemas_DeleteOrganizationResponse,
  DeletePersonalAccessTokenRequest as Schemas_DeletePersonalAccessTokenRequest,
  DeleteResourceRequest as Schemas_DeleteResourceRequest,
  DeleteRetentionPolicyRequest as Schemas_DeleteRetentionPolicyRequest,
  DeleteUserRequest as Schemas_DeleteUserRequest,
  DeregisterFromWorkMailRequest as Schemas_DeregisterFromWorkMailRequest,
  DeregisterMailDomainRequest as Schemas_DeregisterMailDomainRequest,
  DescribeEmailMonitoringConfigurationRequest as Schemas_DescribeEmailMonitoringConfigurationRequest,
  DescribeEmailMonitoringConfigurationResponse as Schemas_DescribeEmailMonitoringConfigurationResponse,
  DescribeEntityRequest as Schemas_DescribeEntityRequest,
  DescribeEntityResponse as Schemas_DescribeEntityResponse,
  DescribeGroupRequest as Schemas_DescribeGroupRequest,
  DescribeGroupResponse as Schemas_DescribeGroupResponse,
  DescribeIdentityProviderConfigurationRequest as Schemas_DescribeIdentityProviderConfigurationRequest,
  DescribeIdentityProviderConfigurationResponse as Schemas_DescribeIdentityProviderConfigurationResponse,
  DescribeInboundDmarcSettingsRequest as Schemas_DescribeInboundDmarcSettingsRequest,
  DescribeInboundDmarcSettingsResponse as Schemas_DescribeInboundDmarcSettingsResponse,
  DescribeMailboxExportJobRequest as Schemas_DescribeMailboxExportJobRequest,
  DescribeMailboxExportJobResponse as Schemas_DescribeMailboxExportJobResponse,
  DescribeOrganizationRequest as Schemas_DescribeOrganizationRequest,
  DescribeOrganizationResponse as Schemas_DescribeOrganizationResponse,
  DescribeResourceRequest as Schemas_DescribeResourceRequest,
  DescribeResourceResponse as Schemas_DescribeResourceResponse,
  DescribeUserRequest as Schemas_DescribeUserRequest,
  DescribeUserResponse as Schemas_DescribeUserResponse,
  DirectoryInUseException as Schemas_DirectoryInUseException,
  DirectoryServiceAuthenticationFailedException as Schemas_DirectoryServiceAuthenticationFailedException,
  DirectoryUnavailableException as Schemas_DirectoryUnavailableException,
  DisassociateDelegateFromResourceRequest as Schemas_DisassociateDelegateFromResourceRequest,
  DisassociateMemberFromGroupRequest as Schemas_DisassociateMemberFromGroupRequest,
  EmailAddressInUseException as Schemas_EmailAddressInUseException,
  EntityAlreadyRegisteredException as Schemas_EntityAlreadyRegisteredException,
  EntityNotFoundException as Schemas_EntityNotFoundException,
  EntityStateException as Schemas_EntityStateException,
  GetAccessControlEffectRequest as Schemas_GetAccessControlEffectRequest,
  GetAccessControlEffectResponse as Schemas_GetAccessControlEffectResponse,
  GetDefaultRetentionPolicyRequest as Schemas_GetDefaultRetentionPolicyRequest,
  GetDefaultRetentionPolicyResponse as Schemas_GetDefaultRetentionPolicyResponse,
  GetImpersonationRoleEffectRequest as Schemas_GetImpersonationRoleEffectRequest,
  GetImpersonationRoleEffectResponse as Schemas_GetImpersonationRoleEffectResponse,
  GetImpersonationRoleRequest as Schemas_GetImpersonationRoleRequest,
  GetImpersonationRoleResponse as Schemas_GetImpersonationRoleResponse,
  GetMailboxDetailsRequest as Schemas_GetMailboxDetailsRequest,
  GetMailboxDetailsResponse as Schemas_GetMailboxDetailsResponse,
  GetMailDomainRequest as Schemas_GetMailDomainRequest,
  GetMailDomainResponse as Schemas_GetMailDomainResponse,
  GetMobileDeviceAccessEffectRequest as Schemas_GetMobileDeviceAccessEffectRequest,
  GetMobileDeviceAccessEffectResponse as Schemas_GetMobileDeviceAccessEffectResponse,
  GetMobileDeviceAccessOverrideRequest as Schemas_GetMobileDeviceAccessOverrideRequest,
  GetMobileDeviceAccessOverrideResponse as Schemas_GetMobileDeviceAccessOverrideResponse,
  GetPersonalAccessTokenMetadataRequest as Schemas_GetPersonalAccessTokenMetadataRequest,
  GetPersonalAccessTokenMetadataResponse as Schemas_GetPersonalAccessTokenMetadataResponse,
  InvalidConfigurationException as Schemas_InvalidConfigurationException,
  InvalidCustomSesConfigurationException as Schemas_InvalidCustomSesConfigurationException,
  InvalidParameterException as Schemas_InvalidParameterException,
  InvalidPasswordException as Schemas_InvalidPasswordException,
  LimitExceededException as Schemas_LimitExceededException,
  ListAccessControlRulesRequest as Schemas_ListAccessControlRulesRequest,
  ListAccessControlRulesResponse as Schemas_ListAccessControlRulesResponse,
  ListAliasesRequest as Schemas_ListAliasesRequest,
  ListAliasesResponse as Schemas_ListAliasesResponse,
  ListAvailabilityConfigurationsRequest as Schemas_ListAvailabilityConfigurationsRequest,
  ListAvailabilityConfigurationsResponse as Schemas_ListAvailabilityConfigurationsResponse,
  ListGroupMembersRequest as Schemas_ListGroupMembersRequest,
  ListGroupMembersResponse as Schemas_ListGroupMembersResponse,
  ListGroupsForEntityRequest as Schemas_ListGroupsForEntityRequest,
  ListGroupsForEntityResponse as Schemas_ListGroupsForEntityResponse,
  ListGroupsRequest as Schemas_ListGroupsRequest,
  ListGroupsResponse as Schemas_ListGroupsResponse,
  ListImpersonationRolesRequest as Schemas_ListImpersonationRolesRequest,
  ListImpersonationRolesResponse as Schemas_ListImpersonationRolesResponse,
  ListMailboxExportJobsRequest as Schemas_ListMailboxExportJobsRequest,
  ListMailboxExportJobsResponse as Schemas_ListMailboxExportJobsResponse,
  ListMailboxPermissionsRequest as Schemas_ListMailboxPermissionsRequest,
  ListMailboxPermissionsResponse as Schemas_ListMailboxPermissionsResponse,
  ListMailDomainsRequest as Schemas_ListMailDomainsRequest,
  ListMailDomainsResponse as Schemas_ListMailDomainsResponse,
  ListMobileDeviceAccessOverridesRequest as Schemas_ListMobileDeviceAccessOverridesRequest,
  ListMobileDeviceAccessOverridesResponse as Schemas_ListMobileDeviceAccessOverridesResponse,
  ListMobileDeviceAccessRulesRequest as Schemas_ListMobileDeviceAccessRulesRequest,
  ListMobileDeviceAccessRulesResponse as Schemas_ListMobileDeviceAccessRulesResponse,
  ListOrganizationsRequest as Schemas_ListOrganizationsRequest,
  ListOrganizationsResponse as Schemas_ListOrganizationsResponse,
  ListPersonalAccessTokensRequest as Schemas_ListPersonalAccessTokensRequest,
  ListPersonalAccessTokensResponse as Schemas_ListPersonalAccessTokensResponse,
  ListResourceDelegatesRequest as Schemas_ListResourceDelegatesRequest,
  ListResourceDelegatesResponse as Schemas_ListResourceDelegatesResponse,
  ListResourcesRequest as Schemas_ListResourcesRequest,
  ListResourcesResponse as Schemas_ListResourcesResponse,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponse as Schemas_ListTagsForResourceResponse,
  ListUsersRequest as Schemas_ListUsersRequest,
  ListUsersResponse as Schemas_ListUsersResponse,
  MailDomainInUseException as Schemas_MailDomainInUseException,
  MailDomainNotFoundException as Schemas_MailDomainNotFoundException,
  MailDomainStateException as Schemas_MailDomainStateException,
  NameAvailabilityException as Schemas_NameAvailabilityException,
  OrganizationNotFoundException as Schemas_OrganizationNotFoundException,
  OrganizationStateException as Schemas_OrganizationStateException,
  PutAccessControlRuleRequest as Schemas_PutAccessControlRuleRequest,
  PutEmailMonitoringConfigurationRequest as Schemas_PutEmailMonitoringConfigurationRequest,
  PutIdentityProviderConfigurationRequest as Schemas_PutIdentityProviderConfigurationRequest,
  PutInboundDmarcSettingsRequest as Schemas_PutInboundDmarcSettingsRequest,
  PutMailboxPermissionsRequest as Schemas_PutMailboxPermissionsRequest,
  PutMobileDeviceAccessOverrideRequest as Schemas_PutMobileDeviceAccessOverrideRequest,
  PutRetentionPolicyRequest as Schemas_PutRetentionPolicyRequest,
  RegisterMailDomainRequest as Schemas_RegisterMailDomainRequest,
  RegisterToWorkMailRequest as Schemas_RegisterToWorkMailRequest,
  ReservedNameException as Schemas_ReservedNameException,
  ResetPasswordRequest as Schemas_ResetPasswordRequest,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  StartMailboxExportJobRequest as Schemas_StartMailboxExportJobRequest,
  StartMailboxExportJobResponse as Schemas_StartMailboxExportJobResponse,
  TagResourceRequest as Schemas_TagResourceRequest,
  TestAvailabilityConfigurationRequest as Schemas_TestAvailabilityConfigurationRequest,
  TestAvailabilityConfigurationResponse as Schemas_TestAvailabilityConfigurationResponse,
  TooManyTagsException as Schemas_TooManyTagsException,
  UnsupportedOperationException as Schemas_UnsupportedOperationException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateAvailabilityConfigurationRequest as Schemas_UpdateAvailabilityConfigurationRequest,
  UpdateDefaultMailDomainRequest as Schemas_UpdateDefaultMailDomainRequest,
  UpdateGroupRequest as Schemas_UpdateGroupRequest,
  UpdateImpersonationRoleRequest as Schemas_UpdateImpersonationRoleRequest,
  UpdateMailboxQuotaRequest as Schemas_UpdateMailboxQuotaRequest,
  UpdateMobileDeviceAccessRuleRequest as Schemas_UpdateMobileDeviceAccessRuleRequest,
  UpdatePrimaryEmailAddressRequest as Schemas_UpdatePrimaryEmailAddressRequest,
  UpdateResourceRequest as Schemas_UpdateResourceRequest,
  UpdateUserRequest as Schemas_UpdateUserRequest,
} from "./schemas.js";

export const workMailService: AwsServiceDefinition = {
  service: "com.amazonaws.workmail#WorkMailService",
  version: "2017-10-01",
  protocol: "awsJson1_1",
  signingName: "workmail",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://workmail.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://workmail.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://workmail.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://workmail.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://workmail.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://workmail.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://workmail-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://workmail-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://workmail-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://workmail-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://workmail-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://workmail-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://workmail.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://workmail.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://workmail.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://workmail.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://workmail.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://workmail.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://workmail-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://workmail-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://workmail-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://workmail-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://workmail-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://workmail-fips.{region}.api.amazonwebservices.eu",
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

const workMailErrorEntityNotFoundException = {
  name: "EntityNotFoundException",
  retryable: null,
  schema: Schemas_EntityNotFoundException,
};

const workMailErrorEntityStateException = {
  name: "EntityStateException",
  retryable: null,
  schema: Schemas_EntityStateException,
};

const workMailErrorInvalidParameterException = {
  name: "InvalidParameterException",
  retryable: null,
  schema: Schemas_InvalidParameterException,
};

const workMailErrorOrganizationNotFoundException = {
  name: "OrganizationNotFoundException",
  retryable: null,
  schema: Schemas_OrganizationNotFoundException,
};

const workMailErrorOrganizationStateException = {
  name: "OrganizationStateException",
  retryable: null,
  schema: Schemas_OrganizationStateException,
};

const workMailErrorUnsupportedOperationException = {
  name: "UnsupportedOperationException",
  retryable: null,
  schema: Schemas_UnsupportedOperationException,
};

const workMailErrorDirectoryServiceAuthenticationFailedException = {
  name: "DirectoryServiceAuthenticationFailedException",
  retryable: null,
  schema: Schemas_DirectoryServiceAuthenticationFailedException,
};

const workMailErrorDirectoryUnavailableException = {
  name: "DirectoryUnavailableException",
  retryable: null,
  schema: Schemas_DirectoryUnavailableException,
};

const workMailErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const workMailErrorEmailAddressInUseException = {
  name: "EmailAddressInUseException",
  retryable: null,
  schema: Schemas_EmailAddressInUseException,
};

const workMailErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: Schemas_LimitExceededException,
};

const workMailErrorMailDomainNotFoundException = {
  name: "MailDomainNotFoundException",
  retryable: null,
  schema: Schemas_MailDomainNotFoundException,
};

const workMailErrorMailDomainStateException = {
  name: "MailDomainStateException",
  retryable: null,
  schema: Schemas_MailDomainStateException,
};

const workMailErrorNameAvailabilityException = {
  name: "NameAvailabilityException",
  retryable: null,
  schema: Schemas_NameAvailabilityException,
};

const workMailErrorReservedNameException = {
  name: "ReservedNameException",
  retryable: null,
  schema: Schemas_ReservedNameException,
};

const workMailErrorDirectoryInUseException = {
  name: "DirectoryInUseException",
  retryable: null,
  schema: Schemas_DirectoryInUseException,
};

const workMailErrorInvalidPasswordException = {
  name: "InvalidPasswordException",
  retryable: null,
  schema: Schemas_InvalidPasswordException,
};

const workMailErrorInvalidCustomSesConfigurationException = {
  name: "InvalidCustomSesConfigurationException",
  retryable: null,
  schema: Schemas_InvalidCustomSesConfigurationException,
};

const workMailErrorMailDomainInUseException = {
  name: "MailDomainInUseException",
  retryable: null,
  schema: Schemas_MailDomainInUseException,
};

const workMailErrorEntityAlreadyRegisteredException = {
  name: "EntityAlreadyRegisteredException",
  retryable: null,
  schema: Schemas_EntityAlreadyRegisteredException,
};

const workMailErrorTooManyTagsException = {
  name: "TooManyTagsException",
  retryable: null,
  schema: Schemas_TooManyTagsException,
};

const workMailErrorInvalidConfigurationException = {
  name: "InvalidConfigurationException",
  retryable: null,
  schema: Schemas_InvalidConfigurationException,
};

const associateDelegateToResourceOperation = () =>
  ({
    name: "AssociateDelegateToResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.AssociateDelegateToResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_AssociateDelegateToResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_AssociateDelegateToResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workMailErrorEntityNotFoundException,
      workMailErrorEntityStateException,
      workMailErrorInvalidParameterException,
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
      workMailErrorUnsupportedOperationException,
    ],
  }) as const;

const associateMemberToGroupOperation = () =>
  ({
    name: "AssociateMemberToGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.AssociateMemberToGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_AssociateMemberToGroupRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_AssociateMemberToGroupRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workMailErrorDirectoryServiceAuthenticationFailedException,
      workMailErrorDirectoryUnavailableException,
      workMailErrorEntityNotFoundException,
      workMailErrorEntityStateException,
      workMailErrorInvalidParameterException,
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
      workMailErrorUnsupportedOperationException,
    ],
  }) as const;

const assumeImpersonationRoleOperation = () =>
  ({
    name: "AssumeImpersonationRole",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.AssumeImpersonationRole",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_AssumeImpersonationRoleRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_AssumeImpersonationRoleRequest,
    output: Schemas_AssumeImpersonationRoleResponse,
    errors: [
      workMailErrorInvalidParameterException,
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
      workMailErrorResourceNotFoundException,
    ],
  }) as const;

const cancelMailboxExportJobOperation = () =>
  ({
    name: "CancelMailboxExportJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.CancelMailboxExportJob",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: Schemas_CancelMailboxExportJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CancelMailboxExportJobRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workMailErrorEntityNotFoundException,
      workMailErrorInvalidParameterException,
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
    ],
  }) as const;

const createAliasOperation = () =>
  ({
    name: "CreateAlias",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.CreateAlias",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateAliasRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateAliasRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workMailErrorEmailAddressInUseException,
      workMailErrorEntityNotFoundException,
      workMailErrorEntityStateException,
      workMailErrorInvalidParameterException,
      workMailErrorLimitExceededException,
      workMailErrorMailDomainNotFoundException,
      workMailErrorMailDomainStateException,
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
    ],
  }) as const;

const createAvailabilityConfigurationOperation = () =>
  ({
    name: "CreateAvailabilityConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.CreateAvailabilityConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: Schemas_CreateAvailabilityConfigurationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateAvailabilityConfigurationRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workMailErrorInvalidParameterException,
      workMailErrorLimitExceededException,
      workMailErrorNameAvailabilityException,
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
    ],
  }) as const;

const createGroupOperation = () =>
  ({
    name: "CreateGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.CreateGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateGroupRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateGroupRequest,
    output: Schemas_CreateGroupResponse,
    errors: [
      workMailErrorDirectoryServiceAuthenticationFailedException,
      workMailErrorDirectoryUnavailableException,
      workMailErrorInvalidParameterException,
      workMailErrorNameAvailabilityException,
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
      workMailErrorReservedNameException,
      workMailErrorUnsupportedOperationException,
    ],
  }) as const;

const createIdentityCenterApplicationOperation = () =>
  ({
    name: "CreateIdentityCenterApplication",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.CreateIdentityCenterApplication",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: Schemas_CreateIdentityCenterApplicationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateIdentityCenterApplicationRequest,
    output: Schemas_CreateIdentityCenterApplicationResponse,
    errors: [workMailErrorInvalidParameterException],
  }) as const;

const createImpersonationRoleOperation = () =>
  ({
    name: "CreateImpersonationRole",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.CreateImpersonationRole",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: Schemas_CreateImpersonationRoleRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateImpersonationRoleRequest,
    output: Schemas_CreateImpersonationRoleResponse,
    errors: [
      workMailErrorEntityNotFoundException,
      workMailErrorEntityStateException,
      workMailErrorInvalidParameterException,
      workMailErrorLimitExceededException,
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
    ],
  }) as const;

const createMobileDeviceAccessRuleOperation = () =>
  ({
    name: "CreateMobileDeviceAccessRule",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.CreateMobileDeviceAccessRule",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: Schemas_CreateMobileDeviceAccessRuleRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateMobileDeviceAccessRuleRequest,
    output: Schemas_CreateMobileDeviceAccessRuleResponse,
    errors: [
      workMailErrorInvalidParameterException,
      workMailErrorLimitExceededException,
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
    ],
  }) as const;

const createOrganizationOperation = () =>
  ({
    name: "CreateOrganization",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.CreateOrganization",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: Schemas_CreateOrganizationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateOrganizationRequest,
    output: Schemas_CreateOrganizationResponse,
    errors: [
      workMailErrorDirectoryInUseException,
      workMailErrorDirectoryUnavailableException,
      workMailErrorInvalidParameterException,
      workMailErrorLimitExceededException,
      workMailErrorNameAvailabilityException,
    ],
  }) as const;

const createResourceOperation = () =>
  ({
    name: "CreateResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.CreateResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateResourceRequest,
    output: Schemas_CreateResourceResponse,
    errors: [
      workMailErrorDirectoryServiceAuthenticationFailedException,
      workMailErrorDirectoryUnavailableException,
      workMailErrorInvalidParameterException,
      workMailErrorNameAvailabilityException,
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
      workMailErrorReservedNameException,
      workMailErrorUnsupportedOperationException,
    ],
  }) as const;

const createUserOperation = () =>
  ({
    name: "CreateUser",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.CreateUser",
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
      workMailErrorDirectoryServiceAuthenticationFailedException,
      workMailErrorDirectoryUnavailableException,
      workMailErrorInvalidParameterException,
      workMailErrorInvalidPasswordException,
      workMailErrorNameAvailabilityException,
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
      workMailErrorReservedNameException,
      workMailErrorUnsupportedOperationException,
    ],
  }) as const;

const deleteAccessControlRuleOperation = () =>
  ({
    name: "DeleteAccessControlRule",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.DeleteAccessControlRule",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteAccessControlRuleRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteAccessControlRuleRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
    ],
  }) as const;

const deleteAliasOperation = () =>
  ({
    name: "DeleteAlias",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.DeleteAlias",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteAliasRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteAliasRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workMailErrorEntityNotFoundException,
      workMailErrorEntityStateException,
      workMailErrorInvalidParameterException,
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
    ],
  }) as const;

const deleteAvailabilityConfigurationOperation = () =>
  ({
    name: "DeleteAvailabilityConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.DeleteAvailabilityConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteAvailabilityConfigurationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteAvailabilityConfigurationRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
    ],
  }) as const;

const deleteEmailMonitoringConfigurationOperation = () =>
  ({
    name: "DeleteEmailMonitoringConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.DeleteEmailMonitoringConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteEmailMonitoringConfigurationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteEmailMonitoringConfigurationRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workMailErrorInvalidParameterException,
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
    ],
  }) as const;

const deleteGroupOperation = () =>
  ({
    name: "DeleteGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.DeleteGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteGroupRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteGroupRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workMailErrorDirectoryServiceAuthenticationFailedException,
      workMailErrorDirectoryUnavailableException,
      workMailErrorEntityStateException,
      workMailErrorInvalidParameterException,
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
      workMailErrorUnsupportedOperationException,
    ],
  }) as const;

const deleteIdentityCenterApplicationOperation = () =>
  ({
    name: "DeleteIdentityCenterApplication",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.DeleteIdentityCenterApplication",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteIdentityCenterApplicationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteIdentityCenterApplicationRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workMailErrorInvalidParameterException,
      workMailErrorOrganizationStateException,
    ],
  }) as const;

const deleteIdentityProviderConfigurationOperation = () =>
  ({
    name: "DeleteIdentityProviderConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.DeleteIdentityProviderConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteIdentityProviderConfigurationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteIdentityProviderConfigurationRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workMailErrorInvalidParameterException,
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
    ],
  }) as const;

const deleteImpersonationRoleOperation = () =>
  ({
    name: "DeleteImpersonationRole",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.DeleteImpersonationRole",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteImpersonationRoleRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteImpersonationRoleRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workMailErrorInvalidParameterException,
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
    ],
  }) as const;

const deleteMailboxPermissionsOperation = () =>
  ({
    name: "DeleteMailboxPermissions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.DeleteMailboxPermissions",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteMailboxPermissionsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteMailboxPermissionsRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workMailErrorEntityNotFoundException,
      workMailErrorEntityStateException,
      workMailErrorInvalidParameterException,
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
    ],
  }) as const;

const deleteMobileDeviceAccessOverrideOperation = () =>
  ({
    name: "DeleteMobileDeviceAccessOverride",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.DeleteMobileDeviceAccessOverride",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteMobileDeviceAccessOverrideRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteMobileDeviceAccessOverrideRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workMailErrorEntityNotFoundException,
      workMailErrorInvalidParameterException,
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
    ],
  }) as const;

const deleteMobileDeviceAccessRuleOperation = () =>
  ({
    name: "DeleteMobileDeviceAccessRule",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.DeleteMobileDeviceAccessRule",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteMobileDeviceAccessRuleRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteMobileDeviceAccessRuleRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workMailErrorInvalidParameterException,
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
    ],
  }) as const;

const deleteOrganizationOperation = () =>
  ({
    name: "DeleteOrganization",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.DeleteOrganization",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: Schemas_DeleteOrganizationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteOrganizationRequest,
    output: Schemas_DeleteOrganizationResponse,
    errors: [
      workMailErrorInvalidParameterException,
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
    ],
  }) as const;

const deletePersonalAccessTokenOperation = () =>
  ({
    name: "DeletePersonalAccessToken",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.DeletePersonalAccessToken",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeletePersonalAccessTokenRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeletePersonalAccessTokenRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workMailErrorInvalidParameterException,
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
    ],
  }) as const;

const deleteResourceOperation = () =>
  ({
    name: "DeleteResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.DeleteResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workMailErrorEntityStateException,
      workMailErrorInvalidParameterException,
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
      workMailErrorUnsupportedOperationException,
    ],
  }) as const;

const deleteRetentionPolicyOperation = () =>
  ({
    name: "DeleteRetentionPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.DeleteRetentionPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteRetentionPolicyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteRetentionPolicyRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workMailErrorInvalidParameterException,
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
    ],
  }) as const;

const deleteUserOperation = () =>
  ({
    name: "DeleteUser",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.DeleteUser",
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
      workMailErrorDirectoryServiceAuthenticationFailedException,
      workMailErrorDirectoryUnavailableException,
      workMailErrorEntityStateException,
      workMailErrorInvalidParameterException,
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
      workMailErrorUnsupportedOperationException,
    ],
  }) as const;

const deregisterFromWorkMailOperation = () =>
  ({
    name: "DeregisterFromWorkMail",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.DeregisterFromWorkMail",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeregisterFromWorkMailRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeregisterFromWorkMailRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workMailErrorEntityNotFoundException,
      workMailErrorEntityStateException,
      workMailErrorInvalidParameterException,
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
    ],
  }) as const;

const deregisterMailDomainOperation = () =>
  ({
    name: "DeregisterMailDomain",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.DeregisterMailDomain",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeregisterMailDomainRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeregisterMailDomainRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workMailErrorInvalidCustomSesConfigurationException,
      workMailErrorInvalidParameterException,
      workMailErrorMailDomainInUseException,
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
    ],
  }) as const;

const describeEmailMonitoringConfigurationOperation = () =>
  ({
    name: "DescribeEmailMonitoringConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.DescribeEmailMonitoringConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeEmailMonitoringConfigurationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeEmailMonitoringConfigurationRequest,
    output: Schemas_DescribeEmailMonitoringConfigurationResponse,
    errors: [
      workMailErrorInvalidParameterException,
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
      workMailErrorResourceNotFoundException,
    ],
  }) as const;

const describeEntityOperation = () =>
  ({
    name: "DescribeEntity",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.DescribeEntity",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeEntityRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeEntityRequest,
    output: Schemas_DescribeEntityResponse,
    errors: [
      workMailErrorEntityNotFoundException,
      workMailErrorInvalidParameterException,
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
    ],
  }) as const;

const describeGroupOperation = () =>
  ({
    name: "DescribeGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.DescribeGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeGroupRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeGroupRequest,
    output: Schemas_DescribeGroupResponse,
    errors: [
      workMailErrorEntityNotFoundException,
      workMailErrorInvalidParameterException,
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
    ],
  }) as const;

const describeIdentityProviderConfigurationOperation = () =>
  ({
    name: "DescribeIdentityProviderConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.DescribeIdentityProviderConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeIdentityProviderConfigurationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeIdentityProviderConfigurationRequest,
    output: Schemas_DescribeIdentityProviderConfigurationResponse,
    errors: [
      workMailErrorInvalidParameterException,
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
      workMailErrorResourceNotFoundException,
    ],
  }) as const;

const describeInboundDmarcSettingsOperation = () =>
  ({
    name: "DescribeInboundDmarcSettings",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.DescribeInboundDmarcSettings",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeInboundDmarcSettingsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeInboundDmarcSettingsRequest,
    output: Schemas_DescribeInboundDmarcSettingsResponse,
    errors: [
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
    ],
  }) as const;

const describeMailboxExportJobOperation = () =>
  ({
    name: "DescribeMailboxExportJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.DescribeMailboxExportJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeMailboxExportJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeMailboxExportJobRequest,
    output: Schemas_DescribeMailboxExportJobResponse,
    errors: [
      workMailErrorEntityNotFoundException,
      workMailErrorInvalidParameterException,
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
    ],
  }) as const;

const describeOrganizationOperation = () =>
  ({
    name: "DescribeOrganization",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.DescribeOrganization",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeOrganizationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeOrganizationRequest,
    output: Schemas_DescribeOrganizationResponse,
    errors: [
      workMailErrorInvalidParameterException,
      workMailErrorOrganizationNotFoundException,
    ],
  }) as const;

const describeResourceOperation = () =>
  ({
    name: "DescribeResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.DescribeResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeResourceRequest,
    output: Schemas_DescribeResourceResponse,
    errors: [
      workMailErrorEntityNotFoundException,
      workMailErrorInvalidParameterException,
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
      workMailErrorUnsupportedOperationException,
    ],
  }) as const;

const describeUserOperation = () =>
  ({
    name: "DescribeUser",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.DescribeUser",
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
      workMailErrorDirectoryServiceAuthenticationFailedException,
      workMailErrorDirectoryUnavailableException,
      workMailErrorEntityNotFoundException,
      workMailErrorInvalidParameterException,
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
    ],
  }) as const;

const disassociateDelegateFromResourceOperation = () =>
  ({
    name: "DisassociateDelegateFromResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.DisassociateDelegateFromResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DisassociateDelegateFromResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DisassociateDelegateFromResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workMailErrorEntityNotFoundException,
      workMailErrorEntityStateException,
      workMailErrorInvalidParameterException,
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
      workMailErrorUnsupportedOperationException,
    ],
  }) as const;

const disassociateMemberFromGroupOperation = () =>
  ({
    name: "DisassociateMemberFromGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.DisassociateMemberFromGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DisassociateMemberFromGroupRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DisassociateMemberFromGroupRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workMailErrorDirectoryServiceAuthenticationFailedException,
      workMailErrorDirectoryUnavailableException,
      workMailErrorEntityNotFoundException,
      workMailErrorEntityStateException,
      workMailErrorInvalidParameterException,
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
      workMailErrorUnsupportedOperationException,
    ],
  }) as const;

const getAccessControlEffectOperation = () =>
  ({
    name: "GetAccessControlEffect",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.GetAccessControlEffect",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetAccessControlEffectRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetAccessControlEffectRequest,
    output: Schemas_GetAccessControlEffectResponse,
    errors: [
      workMailErrorEntityNotFoundException,
      workMailErrorInvalidParameterException,
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
      workMailErrorResourceNotFoundException,
    ],
  }) as const;

const getDefaultRetentionPolicyOperation = () =>
  ({
    name: "GetDefaultRetentionPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.GetDefaultRetentionPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetDefaultRetentionPolicyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetDefaultRetentionPolicyRequest,
    output: Schemas_GetDefaultRetentionPolicyResponse,
    errors: [
      workMailErrorEntityNotFoundException,
      workMailErrorInvalidParameterException,
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
    ],
  }) as const;

const getImpersonationRoleOperation = () =>
  ({
    name: "GetImpersonationRole",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.GetImpersonationRole",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetImpersonationRoleRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetImpersonationRoleRequest,
    output: Schemas_GetImpersonationRoleResponse,
    errors: [
      workMailErrorInvalidParameterException,
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
      workMailErrorResourceNotFoundException,
    ],
  }) as const;

const getImpersonationRoleEffectOperation = () =>
  ({
    name: "GetImpersonationRoleEffect",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.GetImpersonationRoleEffect",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetImpersonationRoleEffectRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetImpersonationRoleEffectRequest,
    output: Schemas_GetImpersonationRoleEffectResponse,
    errors: [
      workMailErrorEntityNotFoundException,
      workMailErrorEntityStateException,
      workMailErrorInvalidParameterException,
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
      workMailErrorResourceNotFoundException,
    ],
  }) as const;

const getMailDomainOperation = () =>
  ({
    name: "GetMailDomain",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.GetMailDomain",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetMailDomainRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetMailDomainRequest,
    output: Schemas_GetMailDomainResponse,
    errors: [
      workMailErrorInvalidParameterException,
      workMailErrorMailDomainNotFoundException,
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
    ],
  }) as const;

const getMailboxDetailsOperation = () =>
  ({
    name: "GetMailboxDetails",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.GetMailboxDetails",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetMailboxDetailsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetMailboxDetailsRequest,
    output: Schemas_GetMailboxDetailsResponse,
    errors: [
      workMailErrorEntityNotFoundException,
      workMailErrorInvalidParameterException,
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
    ],
  }) as const;

const getMobileDeviceAccessEffectOperation = () =>
  ({
    name: "GetMobileDeviceAccessEffect",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.GetMobileDeviceAccessEffect",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetMobileDeviceAccessEffectRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetMobileDeviceAccessEffectRequest,
    output: Schemas_GetMobileDeviceAccessEffectResponse,
    errors: [
      workMailErrorInvalidParameterException,
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
    ],
  }) as const;

const getMobileDeviceAccessOverrideOperation = () =>
  ({
    name: "GetMobileDeviceAccessOverride",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.GetMobileDeviceAccessOverride",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetMobileDeviceAccessOverrideRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetMobileDeviceAccessOverrideRequest,
    output: Schemas_GetMobileDeviceAccessOverrideResponse,
    errors: [
      workMailErrorEntityNotFoundException,
      workMailErrorInvalidParameterException,
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
      workMailErrorResourceNotFoundException,
    ],
  }) as const;

const getPersonalAccessTokenMetadataOperation = () =>
  ({
    name: "GetPersonalAccessTokenMetadata",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.GetPersonalAccessTokenMetadata",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetPersonalAccessTokenMetadataRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetPersonalAccessTokenMetadataRequest,
    output: Schemas_GetPersonalAccessTokenMetadataResponse,
    errors: [
      workMailErrorInvalidParameterException,
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
      workMailErrorResourceNotFoundException,
    ],
  }) as const;

const listAccessControlRulesOperation = () =>
  ({
    name: "ListAccessControlRules",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.ListAccessControlRules",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListAccessControlRulesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListAccessControlRulesRequest,
    output: Schemas_ListAccessControlRulesResponse,
    errors: [
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
    ],
  }) as const;

const listAliasesOperation = () =>
  ({
    name: "ListAliases",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.ListAliases",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListAliasesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListAliasesRequest,
    output: Schemas_ListAliasesResponse,
    errors: [
      workMailErrorEntityNotFoundException,
      workMailErrorEntityStateException,
      workMailErrorInvalidParameterException,
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
    ],
  }) as const;

const listAvailabilityConfigurationsOperation = () =>
  ({
    name: "ListAvailabilityConfigurations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.ListAvailabilityConfigurations",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListAvailabilityConfigurationsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListAvailabilityConfigurationsRequest,
    output: Schemas_ListAvailabilityConfigurationsResponse,
    errors: [
      workMailErrorInvalidParameterException,
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
    ],
  }) as const;

const listGroupMembersOperation = () =>
  ({
    name: "ListGroupMembers",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.ListGroupMembers",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListGroupMembersRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListGroupMembersRequest,
    output: Schemas_ListGroupMembersResponse,
    errors: [
      workMailErrorEntityNotFoundException,
      workMailErrorEntityStateException,
      workMailErrorInvalidParameterException,
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
    ],
  }) as const;

const listGroupsOperation = () =>
  ({
    name: "ListGroups",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.ListGroups",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListGroupsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListGroupsRequest,
    output: Schemas_ListGroupsResponse,
    errors: [
      workMailErrorEntityNotFoundException,
      workMailErrorInvalidParameterException,
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
    ],
  }) as const;

const listGroupsForEntityOperation = () =>
  ({
    name: "ListGroupsForEntity",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.ListGroupsForEntity",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListGroupsForEntityRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListGroupsForEntityRequest,
    output: Schemas_ListGroupsForEntityResponse,
    errors: [
      workMailErrorEntityNotFoundException,
      workMailErrorEntityStateException,
      workMailErrorInvalidParameterException,
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
    ],
  }) as const;

const listImpersonationRolesOperation = () =>
  ({
    name: "ListImpersonationRoles",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.ListImpersonationRoles",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListImpersonationRolesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListImpersonationRolesRequest,
    output: Schemas_ListImpersonationRolesResponse,
    errors: [
      workMailErrorInvalidParameterException,
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
    ],
  }) as const;

const listMailDomainsOperation = () =>
  ({
    name: "ListMailDomains",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.ListMailDomains",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListMailDomainsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListMailDomainsRequest,
    output: Schemas_ListMailDomainsResponse,
    errors: [
      workMailErrorInvalidParameterException,
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
    ],
  }) as const;

const listMailboxExportJobsOperation = () =>
  ({
    name: "ListMailboxExportJobs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.ListMailboxExportJobs",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListMailboxExportJobsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListMailboxExportJobsRequest,
    output: Schemas_ListMailboxExportJobsResponse,
    errors: [
      workMailErrorInvalidParameterException,
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
    ],
  }) as const;

const listMailboxPermissionsOperation = () =>
  ({
    name: "ListMailboxPermissions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.ListMailboxPermissions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListMailboxPermissionsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListMailboxPermissionsRequest,
    output: Schemas_ListMailboxPermissionsResponse,
    errors: [
      workMailErrorEntityNotFoundException,
      workMailErrorInvalidParameterException,
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
    ],
  }) as const;

const listMobileDeviceAccessOverridesOperation = () =>
  ({
    name: "ListMobileDeviceAccessOverrides",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.ListMobileDeviceAccessOverrides",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListMobileDeviceAccessOverridesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListMobileDeviceAccessOverridesRequest,
    output: Schemas_ListMobileDeviceAccessOverridesResponse,
    errors: [
      workMailErrorEntityNotFoundException,
      workMailErrorInvalidParameterException,
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
    ],
  }) as const;

const listMobileDeviceAccessRulesOperation = () =>
  ({
    name: "ListMobileDeviceAccessRules",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.ListMobileDeviceAccessRules",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListMobileDeviceAccessRulesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListMobileDeviceAccessRulesRequest,
    output: Schemas_ListMobileDeviceAccessRulesResponse,
    errors: [
      workMailErrorInvalidParameterException,
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
    ],
  }) as const;

const listOrganizationsOperation = () =>
  ({
    name: "ListOrganizations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.ListOrganizations",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListOrganizationsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListOrganizationsRequest,
    output: Schemas_ListOrganizationsResponse,
    errors: [workMailErrorInvalidParameterException],
  }) as const;

const listPersonalAccessTokensOperation = () =>
  ({
    name: "ListPersonalAccessTokens",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.ListPersonalAccessTokens",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListPersonalAccessTokensRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListPersonalAccessTokensRequest,
    output: Schemas_ListPersonalAccessTokensResponse,
    errors: [
      workMailErrorEntityNotFoundException,
      workMailErrorEntityStateException,
      workMailErrorInvalidParameterException,
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
    ],
  }) as const;

const listResourceDelegatesOperation = () =>
  ({
    name: "ListResourceDelegates",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.ListResourceDelegates",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListResourceDelegatesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListResourceDelegatesRequest,
    output: Schemas_ListResourceDelegatesResponse,
    errors: [
      workMailErrorEntityNotFoundException,
      workMailErrorEntityStateException,
      workMailErrorInvalidParameterException,
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
      workMailErrorUnsupportedOperationException,
    ],
  }) as const;

const listResourcesOperation = () =>
  ({
    name: "ListResources",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.ListResources",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListResourcesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListResourcesRequest,
    output: Schemas_ListResourcesResponse,
    errors: [
      workMailErrorInvalidParameterException,
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
      workMailErrorUnsupportedOperationException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.ListTagsForResource",
      "content-type": "application/x-amz-json-1.1",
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
    errors: [workMailErrorResourceNotFoundException],
  }) as const;

const listUsersOperation = () =>
  ({
    name: "ListUsers",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.ListUsers",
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
      workMailErrorInvalidParameterException,
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
    ],
  }) as const;

const putAccessControlRuleOperation = () =>
  ({
    name: "PutAccessControlRule",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.PutAccessControlRule",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_PutAccessControlRuleRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_PutAccessControlRuleRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workMailErrorEntityNotFoundException,
      workMailErrorInvalidParameterException,
      workMailErrorLimitExceededException,
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
      workMailErrorResourceNotFoundException,
    ],
  }) as const;

const putEmailMonitoringConfigurationOperation = () =>
  ({
    name: "PutEmailMonitoringConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.PutEmailMonitoringConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_PutEmailMonitoringConfigurationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_PutEmailMonitoringConfigurationRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workMailErrorInvalidParameterException,
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
      workMailErrorResourceNotFoundException,
    ],
  }) as const;

const putIdentityProviderConfigurationOperation = () =>
  ({
    name: "PutIdentityProviderConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.PutIdentityProviderConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_PutIdentityProviderConfigurationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_PutIdentityProviderConfigurationRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workMailErrorInvalidParameterException,
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
      workMailErrorResourceNotFoundException,
    ],
  }) as const;

const putInboundDmarcSettingsOperation = () =>
  ({
    name: "PutInboundDmarcSettings",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.PutInboundDmarcSettings",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_PutInboundDmarcSettingsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_PutInboundDmarcSettingsRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
    ],
  }) as const;

const putMailboxPermissionsOperation = () =>
  ({
    name: "PutMailboxPermissions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.PutMailboxPermissions",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_PutMailboxPermissionsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_PutMailboxPermissionsRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workMailErrorEntityNotFoundException,
      workMailErrorEntityStateException,
      workMailErrorInvalidParameterException,
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
    ],
  }) as const;

const putMobileDeviceAccessOverrideOperation = () =>
  ({
    name: "PutMobileDeviceAccessOverride",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.PutMobileDeviceAccessOverride",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_PutMobileDeviceAccessOverrideRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_PutMobileDeviceAccessOverrideRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workMailErrorEntityNotFoundException,
      workMailErrorEntityStateException,
      workMailErrorInvalidParameterException,
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
    ],
  }) as const;

const putRetentionPolicyOperation = () =>
  ({
    name: "PutRetentionPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.PutRetentionPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_PutRetentionPolicyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_PutRetentionPolicyRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workMailErrorInvalidParameterException,
      workMailErrorLimitExceededException,
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
    ],
  }) as const;

const registerMailDomainOperation = () =>
  ({
    name: "RegisterMailDomain",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.RegisterMailDomain",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: Schemas_RegisterMailDomainRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_RegisterMailDomainRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workMailErrorInvalidParameterException,
      workMailErrorLimitExceededException,
      workMailErrorMailDomainInUseException,
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
    ],
  }) as const;

const registerToWorkMailOperation = () =>
  ({
    name: "RegisterToWorkMail",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.RegisterToWorkMail",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_RegisterToWorkMailRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_RegisterToWorkMailRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workMailErrorDirectoryServiceAuthenticationFailedException,
      workMailErrorDirectoryUnavailableException,
      workMailErrorEmailAddressInUseException,
      workMailErrorEntityAlreadyRegisteredException,
      workMailErrorEntityNotFoundException,
      workMailErrorEntityStateException,
      workMailErrorInvalidParameterException,
      workMailErrorMailDomainNotFoundException,
      workMailErrorMailDomainStateException,
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
      workMailErrorUnsupportedOperationException,
    ],
  }) as const;

const resetPasswordOperation = () =>
  ({
    name: "ResetPassword",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.ResetPassword",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ResetPasswordRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ResetPasswordRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workMailErrorDirectoryServiceAuthenticationFailedException,
      workMailErrorDirectoryUnavailableException,
      workMailErrorEntityNotFoundException,
      workMailErrorEntityStateException,
      workMailErrorInvalidParameterException,
      workMailErrorInvalidPasswordException,
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
      workMailErrorUnsupportedOperationException,
    ],
  }) as const;

const startMailboxExportJobOperation = () =>
  ({
    name: "StartMailboxExportJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.StartMailboxExportJob",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: Schemas_StartMailboxExportJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartMailboxExportJobRequest,
    output: Schemas_StartMailboxExportJobResponse,
    errors: [
      workMailErrorEntityNotFoundException,
      workMailErrorInvalidParameterException,
      workMailErrorLimitExceededException,
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.TagResource",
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
      workMailErrorInvalidParameterException,
      workMailErrorOrganizationStateException,
      workMailErrorTooManyTagsException,
      workMailErrorResourceNotFoundException,
    ],
  }) as const;

const testAvailabilityConfigurationOperation = () =>
  ({
    name: "TestAvailabilityConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.TestAvailabilityConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_TestAvailabilityConfigurationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_TestAvailabilityConfigurationRequest,
    output: Schemas_TestAvailabilityConfigurationResponse,
    errors: [
      workMailErrorInvalidParameterException,
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
      workMailErrorResourceNotFoundException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.UntagResource",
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
    errors: [workMailErrorResourceNotFoundException],
  }) as const;

const updateAvailabilityConfigurationOperation = () =>
  ({
    name: "UpdateAvailabilityConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.UpdateAvailabilityConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateAvailabilityConfigurationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateAvailabilityConfigurationRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workMailErrorInvalidParameterException,
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
      workMailErrorResourceNotFoundException,
    ],
  }) as const;

const updateDefaultMailDomainOperation = () =>
  ({
    name: "UpdateDefaultMailDomain",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.UpdateDefaultMailDomain",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateDefaultMailDomainRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateDefaultMailDomainRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workMailErrorInvalidParameterException,
      workMailErrorMailDomainNotFoundException,
      workMailErrorMailDomainStateException,
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
    ],
  }) as const;

const updateGroupOperation = () =>
  ({
    name: "UpdateGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.UpdateGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateGroupRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateGroupRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workMailErrorEntityNotFoundException,
      workMailErrorEntityStateException,
      workMailErrorInvalidParameterException,
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
      workMailErrorUnsupportedOperationException,
    ],
  }) as const;

const updateImpersonationRoleOperation = () =>
  ({
    name: "UpdateImpersonationRole",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.UpdateImpersonationRole",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateImpersonationRoleRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateImpersonationRoleRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workMailErrorEntityNotFoundException,
      workMailErrorEntityStateException,
      workMailErrorInvalidParameterException,
      workMailErrorLimitExceededException,
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
      workMailErrorResourceNotFoundException,
    ],
  }) as const;

const updateMailboxQuotaOperation = () =>
  ({
    name: "UpdateMailboxQuota",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.UpdateMailboxQuota",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateMailboxQuotaRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateMailboxQuotaRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workMailErrorEntityNotFoundException,
      workMailErrorEntityStateException,
      workMailErrorInvalidParameterException,
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
    ],
  }) as const;

const updateMobileDeviceAccessRuleOperation = () =>
  ({
    name: "UpdateMobileDeviceAccessRule",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.UpdateMobileDeviceAccessRule",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateMobileDeviceAccessRuleRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateMobileDeviceAccessRuleRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workMailErrorEntityNotFoundException,
      workMailErrorInvalidParameterException,
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
    ],
  }) as const;

const updatePrimaryEmailAddressOperation = () =>
  ({
    name: "UpdatePrimaryEmailAddress",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.UpdatePrimaryEmailAddress",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdatePrimaryEmailAddressRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdatePrimaryEmailAddressRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workMailErrorDirectoryServiceAuthenticationFailedException,
      workMailErrorDirectoryUnavailableException,
      workMailErrorEmailAddressInUseException,
      workMailErrorEntityNotFoundException,
      workMailErrorEntityStateException,
      workMailErrorInvalidParameterException,
      workMailErrorMailDomainNotFoundException,
      workMailErrorMailDomainStateException,
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
      workMailErrorUnsupportedOperationException,
    ],
  }) as const;

const updateResourceOperation = () =>
  ({
    name: "UpdateResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.UpdateResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workMailErrorDirectoryUnavailableException,
      workMailErrorEmailAddressInUseException,
      workMailErrorEntityNotFoundException,
      workMailErrorEntityStateException,
      workMailErrorInvalidConfigurationException,
      workMailErrorInvalidParameterException,
      workMailErrorMailDomainNotFoundException,
      workMailErrorMailDomainStateException,
      workMailErrorNameAvailabilityException,
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
      workMailErrorUnsupportedOperationException,
    ],
  }) as const;

const updateUserOperation = () =>
  ({
    name: "UpdateUser",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkMailService.UpdateUser",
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
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workMailErrorDirectoryServiceAuthenticationFailedException,
      workMailErrorDirectoryUnavailableException,
      workMailErrorEntityNotFoundException,
      workMailErrorEntityStateException,
      workMailErrorInvalidParameterException,
      workMailErrorOrganizationNotFoundException,
      workMailErrorOrganizationStateException,
      workMailErrorUnsupportedOperationException,
    ],
  }) as const;

/** Adds a member (user or group) to the resource's set of delegates. Success means AWS accepted the request. */
export const makeAssociateDelegateToResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(associateDelegateToResourceOperation()),
  );

/** Adds a member (user or group) to the group's set. Success means AWS accepted the request. */
export const makeAssociateMemberToGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(associateMemberToGroupOperation()),
  );

/** Assumes an impersonation role for the given WorkMail organization. This method returns an authentication token you can use to make impersonated calls. */
export const makeAssumeImpersonationRole = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(assumeImpersonationRoleOperation()),
  );

/** Cancels a mailbox export job. Success means AWS accepted the request. */
export const makeCancelMailboxExportJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(cancelMailboxExportJobOperation()),
  );

/** Adds an alias to the set of a given member (user or group) of WorkMail. Success means AWS accepted the request. */
export const makeCreateAlias = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(createAliasOperation()),
  );

/** Creates an AvailabilityConfiguration for the given WorkMail organization and domain. Success means AWS accepted the request. */
export const makeCreateAvailabilityConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(
      createAvailabilityConfigurationOperation(),
    ),
  );

/** Creates a group that can be used in WorkMail by calling the RegisterToWorkMail operation. */
export const makeCreateGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(createGroupOperation()),
  );

/** Creates the WorkMail application in IAM Identity Center that can be used later in the WorkMail - IdC integration. For more information, see PutIdentityProviderConfiguration. This action does not affect the authentication settings for any WorkMail organizations. */
export const makeCreateIdentityCenterApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(
      createIdentityCenterApplicationOperation(),
    ),
  );

/** Creates an impersonation role for the given WorkMail organization. */
export const makeCreateImpersonationRole = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(createImpersonationRoleOperation()),
  );

/** Creates a new mobile device access rule for the specified WorkMail organization. */
export const makeCreateMobileDeviceAccessRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(createMobileDeviceAccessRuleOperation()),
  );

/** Creates a new WorkMail organization. Optionally, you can choose to associate an existing AWS Directory Service directory with your organization. If an AWS Directory Service directory ID is specified, the organization alias must match the directory alias. If you choose not to associate an existing directory with your organization, then we create a new WorkMail directory for you. For more information, see Adding an organization in the WorkMail Administrator Guide. */
export const makeCreateOrganization = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(createOrganizationOperation()),
  );

/** Creates a new WorkMail resource. */
export const makeCreateResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(createResourceOperation()),
  );

/** Creates a user who can be used in WorkMail by calling the RegisterToWorkMail operation. */
export const makeCreateUser = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(createUserOperation()),
  );

/** Deletes an access control rule for the specified WorkMail organization. Success means AWS accepted the request. */
export const makeDeleteAccessControlRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(deleteAccessControlRuleOperation()),
  );

/** Remove one or more specified aliases from a set of aliases for a given user. Success means AWS accepted the request. */
export const makeDeleteAlias = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(deleteAliasOperation()),
  );

/** Deletes the AvailabilityConfiguration for the given WorkMail organization and domain. Success means AWS accepted the request. */
export const makeDeleteAvailabilityConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(
      deleteAvailabilityConfigurationOperation(),
    ),
  );

/** Deletes the email monitoring configuration for a specified organization. Success means AWS accepted the request. */
export const makeDeleteEmailMonitoringConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(
      deleteEmailMonitoringConfigurationOperation(),
    ),
  );

/** Deletes a group from WorkMail. Success means AWS accepted the request. */
export const makeDeleteGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(deleteGroupOperation()),
  );

/** Deletes the IAM Identity Center application from WorkMail. This action does not affect the authentication settings for any WorkMail organizations. Success means AWS accepted the request. */
export const makeDeleteIdentityCenterApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(
      deleteIdentityCenterApplicationOperation(),
    ),
  );

/** Disables the integration between IdC and WorkMail. Authentication will continue with the directory as it was before the IdC integration. You might have to reset your directory passwords and reconfigure your desktop and mobile email clients. Success means AWS accepted the request. */
export const makeDeleteIdentityProviderConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(
      deleteIdentityProviderConfigurationOperation(),
    ),
  );

/** Deletes an impersonation role for the given WorkMail organization. Success means AWS accepted the request. */
export const makeDeleteImpersonationRole = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(deleteImpersonationRoleOperation()),
  );

/** Deletes permissions granted to a member (user or group). Success means AWS accepted the request. */
export const makeDeleteMailboxPermissions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(deleteMailboxPermissionsOperation()),
  );

/** Deletes the mobile device access override for the given WorkMail organization, user, and device. Success means AWS accepted the request. */
export const makeDeleteMobileDeviceAccessOverride = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(
      deleteMobileDeviceAccessOverrideOperation(),
    ),
  );

/** Deletes a mobile device access rule for the specified WorkMail organization. Success means AWS accepted the request. */
export const makeDeleteMobileDeviceAccessRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(deleteMobileDeviceAccessRuleOperation()),
  );

/** Deletes an WorkMail organization and all underlying AWS resources managed by WorkMail as part of the organization. You can choose whether to delete the associated directory. For more information, see Removing an organization in the WorkMail Administrator Guide. */
export const makeDeleteOrganization = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(deleteOrganizationOperation()),
  );

/** Deletes the Personal Access Token from the provided WorkMail Organization. Success means AWS accepted the request. */
export const makeDeletePersonalAccessToken = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(deletePersonalAccessTokenOperation()),
  );

/** Deletes the specified resource. Success means AWS accepted the request. */
export const makeDeleteResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(deleteResourceOperation()),
  );

/** Deletes the specified retention policy from the specified organization. Success means AWS accepted the request. */
export const makeDeleteRetentionPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(deleteRetentionPolicyOperation()),
  );

/** Deletes a user from WorkMail and all subsequent systems. Before you can delete a user, the user state must be DISABLED. Use the DescribeUser action to confirm the user state. Success means AWS accepted the request. */
export const makeDeleteUser = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(deleteUserOperation()),
  );

/** Mark a user, group, or resource as no longer used in WorkMail. This action disassociates the mailbox and schedules it for clean-up. WorkMail keeps mailboxes for 30 days before they are permanently removed. The functionality in the console is Disable. Success means AWS accepted the request. */
export const makeDeregisterFromWorkMail = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(deregisterFromWorkMailOperation()),
  );

/** Removes a domain from WorkMail, stops email routing to WorkMail, and removes the authorization allowing WorkMail use. SES keeps the domain because other applications may use it. You must first remove any email address used by WorkMail entities before you remove the domain. Success means AWS accepted the request. */
export const makeDeregisterMailDomain = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(deregisterMailDomainOperation()),
  );

/** Describes the current email monitoring configuration for a specified organization. */
export const makeDescribeEmailMonitoringConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(
      describeEmailMonitoringConfigurationOperation(),
    ),
  );

/** Returns basic details about an entity in WorkMail. */
export const makeDescribeEntity = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(describeEntityOperation()),
  );

/** Returns the data available for the group. */
export const makeDescribeGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(describeGroupOperation()),
  );

/** Returns detailed information on the current IdC setup for the WorkMail organization. */
export const makeDescribeIdentityProviderConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(
      describeIdentityProviderConfigurationOperation(),
    ),
  );

/** Lists the settings in a DMARC policy for a specified organization. */
export const makeDescribeInboundDmarcSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(describeInboundDmarcSettingsOperation()),
  );

/** Describes the current status of a mailbox export job. */
export const makeDescribeMailboxExportJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(describeMailboxExportJobOperation()),
  );

/** Provides more information regarding a given organization based on its identifier. */
export const makeDescribeOrganization = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(describeOrganizationOperation()),
  );

/** Returns the data available for the resource. */
export const makeDescribeResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(describeResourceOperation()),
  );

/** Provides information regarding the user. */
export const makeDescribeUser = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(describeUserOperation()),
  );

/** Removes a member from the resource's set of delegates. Success means AWS accepted the request. */
export const makeDisassociateDelegateFromResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(
      disassociateDelegateFromResourceOperation(),
    ),
  );

/** Removes a member from a group. Success means AWS accepted the request. */
export const makeDisassociateMemberFromGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(disassociateMemberFromGroupOperation()),
  );

/** Gets the effects of an organization's access control rules as they apply to a specified IPv4 address, access protocol action, and user ID or impersonation role ID. You must provide either the user ID or impersonation role ID. Impersonation role ID can only be used with Action EWS. */
export const makeGetAccessControlEffect = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(getAccessControlEffectOperation()),
  );

/** Gets the default retention policy details for the specified organization. */
export const makeGetDefaultRetentionPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(getDefaultRetentionPolicyOperation()),
  );

/** Gets the impersonation role details for the given WorkMail organization. */
export const makeGetImpersonationRole = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(getImpersonationRoleOperation()),
  );

/** Tests whether the given impersonation role can impersonate a target user. */
export const makeGetImpersonationRoleEffect = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(getImpersonationRoleEffectOperation()),
  );

/** Gets details for a mail domain, including domain records required to configure your domain with recommended security. */
export const makeGetMailDomain = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(getMailDomainOperation()),
  );

/** Requests a user's mailbox details for a specified organization and user. */
export const makeGetMailboxDetails = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(getMailboxDetailsOperation()),
  );

/** Simulates the effect of the mobile device access rules for the given attributes of a sample access event. Use this method to test the effects of the current set of mobile device access rules for the WorkMail organization for a particular user's attributes. */
export const makeGetMobileDeviceAccessEffect = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(getMobileDeviceAccessEffectOperation()),
  );

/** Gets the mobile device access override for the given WorkMail organization, user, and device. */
export const makeGetMobileDeviceAccessOverride = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(
      getMobileDeviceAccessOverrideOperation(),
    ),
  );

/** Requests details of a specific Personal Access Token within the WorkMail organization. */
export const makeGetPersonalAccessTokenMetadata = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(
      getPersonalAccessTokenMetadataOperation(),
    ),
  );

/** Lists the access control rules for the specified organization. */
export const makeListAccessControlRules = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(listAccessControlRulesOperation()),
  );

/** Creates a paginated call to list the aliases associated with a given entity. This call returns one page. Use listAliasesPages to read subsequent pages. */
export const makeListAliases = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(listAliasesOperation()),
  );

/** List all the AvailabilityConfiguration's for the given WorkMail organization. This call returns one page. Use listAvailabilityConfigurationsPages to read subsequent pages. */
export const makeListAvailabilityConfigurations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(
      listAvailabilityConfigurationsOperation(),
    ),
  );

/** Returns an overview of the members of a group. Users and groups can be members of a group. This call returns one page. Use listGroupMembersPages to read subsequent pages. */
export const makeListGroupMembers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(listGroupMembersOperation()),
  );

/** Returns summaries of the organization's groups. This call returns one page. Use listGroupsPages to read subsequent pages. */
export const makeListGroups = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(listGroupsOperation()),
  );

/** Returns all the groups to which an entity belongs. This call returns one page. Use listGroupsForEntityPages to read subsequent pages. */
export const makeListGroupsForEntity = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(listGroupsForEntityOperation()),
  );

/** Lists all the impersonation roles for the given WorkMail organization. This call returns one page. Use listImpersonationRolesPages to read subsequent pages. */
export const makeListImpersonationRoles = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(listImpersonationRolesOperation()),
  );

/** Lists the mail domains in a given WorkMail organization. This call returns one page. Use listMailDomainsPages to read subsequent pages. */
export const makeListMailDomains = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(listMailDomainsOperation()),
  );

/** Lists the mailbox export jobs started for the specified organization within the last seven days. This call returns one page. Use listMailboxExportJobsPages to read subsequent pages. */
export const makeListMailboxExportJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(listMailboxExportJobsOperation()),
  );

/** Lists the mailbox permissions associated with a user, group, or resource mailbox. This call returns one page. Use listMailboxPermissionsPages to read subsequent pages. */
export const makeListMailboxPermissions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(listMailboxPermissionsOperation()),
  );

/** Lists all the mobile device access overrides for any given combination of WorkMail organization, user, or device. This call returns one page. Use listMobileDeviceAccessOverridesPages to read subsequent pages. */
export const makeListMobileDeviceAccessOverrides = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(
      listMobileDeviceAccessOverridesOperation(),
    ),
  );

/** Lists the mobile device access rules for the specified WorkMail organization. */
export const makeListMobileDeviceAccessRules = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(listMobileDeviceAccessRulesOperation()),
  );

/** Returns summaries of the customer's organizations. This call returns one page. Use listOrganizationsPages to read subsequent pages. */
export const makeListOrganizations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(listOrganizationsOperation()),
  );

/** Returns a summary of your Personal Access Tokens. This call returns one page. Use listPersonalAccessTokensPages to read subsequent pages. */
export const makeListPersonalAccessTokens = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(listPersonalAccessTokensOperation()),
  );

/** Lists the delegates associated with a resource. Users and groups can be resource delegates and answer requests on behalf of the resource. This call returns one page. Use listResourceDelegatesPages to read subsequent pages. */
export const makeListResourceDelegates = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(listResourceDelegatesOperation()),
  );

/** Returns summaries of the organization's resources. This call returns one page. Use listResourcesPages to read subsequent pages. */
export const makeListResources = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(listResourcesOperation()),
  );

/** Lists the tags applied to an WorkMail organization resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(listTagsForResourceOperation()),
  );

/** Returns summaries of the organization's users. This call returns one page. Use listUsersPages to read subsequent pages. */
export const makeListUsers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(listUsersOperation()),
  );

/** Adds a new access control rule for the specified organization. The rule allows or denies access to the organization for the specified IPv4 addresses, access protocol actions, user IDs and impersonation IDs. Adding a new rule with the same name as an existing rule replaces the older rule. Success means AWS accepted the request. */
export const makePutAccessControlRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(putAccessControlRuleOperation()),
  );

/** Creates or updates the email monitoring configuration for a specified organization. Success means AWS accepted the request. */
export const makePutEmailMonitoringConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(
      putEmailMonitoringConfigurationOperation(),
    ),
  );

/** Enables integration between IAM Identity Center (IdC) and WorkMail to proxy authentication requests for mailbox users. You can connect your IdC directory or your external directory to WorkMail through IdC and manage access to WorkMail mailboxes in a single place. For enhanced protection, you could enable Multifactor Authentication (MFA) and Personal Access Tokens. Success means AWS accepted the request. */
export const makePutIdentityProviderConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(
      putIdentityProviderConfigurationOperation(),
    ),
  );

/** Enables or disables a DMARC policy for a given organization. Success means AWS accepted the request. */
export const makePutInboundDmarcSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(putInboundDmarcSettingsOperation()),
  );

/** Sets permissions for a user, group, or resource. This replaces any pre-existing permissions. Success means AWS accepted the request. */
export const makePutMailboxPermissions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(putMailboxPermissionsOperation()),
  );

/** Creates or updates a mobile device access override for the given WorkMail organization, user, and device. Success means AWS accepted the request. */
export const makePutMobileDeviceAccessOverride = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(
      putMobileDeviceAccessOverrideOperation(),
    ),
  );

/** Puts a retention policy to the specified organization. Success means AWS accepted the request. */
export const makePutRetentionPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(putRetentionPolicyOperation()),
  );

/** Registers a new domain in WorkMail and SES, and configures it for use by WorkMail. Emails received by SES for this domain are routed to the specified WorkMail organization, and WorkMail has permanent permission to use the specified domain for sending your users' emails. Success means AWS accepted the request. */
export const makeRegisterMailDomain = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(registerMailDomainOperation()),
  );

/** Registers an existing and disabled user, group, or resource for WorkMail use by associating a mailbox and calendaring capabilities. It performs no change if the user, group, or resource is enabled and fails if the user, group, or resource is deleted. This operation results in the accumulation of costs. For more information, see Pricing. The equivalent console functionality for this operation is Enable. Success means AWS accepted the request. */
export const makeRegisterToWorkMail = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(registerToWorkMailOperation()),
  );

/** Allows the administrator to reset the password for a user. Success means AWS accepted the request. */
export const makeResetPassword = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(resetPasswordOperation()),
  );

/** Starts a mailbox export job to export MIME-format email messages and calendar items from the specified mailbox to the specified Amazon Simple Storage Service (Amazon S3) bucket. For more information, see Exporting mailbox content in the WorkMail Administrator Guide. */
export const makeStartMailboxExportJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(startMailboxExportJobOperation()),
  );

/** Applies the specified tags to the specified WorkMailorganization resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(tagResourceOperation()),
  );

/** Performs a test on an availability provider to ensure that access is allowed. For EWS, it verifies the provided credentials can be used to successfully log in. For Lambda, it verifies that the Lambda function can be invoked and that the resource access policy was configured to deny anonymous access. An anonymous invocation is one done without providing either a SourceArn or SourceAccount header. */
export const makeTestAvailabilityConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(
      testAvailabilityConfigurationOperation(),
    ),
  );

/** Untags the specified tags from the specified WorkMail organization resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(untagResourceOperation()),
  );

/** Updates an existing AvailabilityConfiguration for the given WorkMail organization and domain. Success means AWS accepted the request. */
export const makeUpdateAvailabilityConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(
      updateAvailabilityConfigurationOperation(),
    ),
  );

/** Updates the default mail domain for an organization. The default mail domain is used by the WorkMail AWS Console to suggest an email address when enabling a mail user. You can only have one default domain. Success means AWS accepted the request. */
export const makeUpdateDefaultMailDomain = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(updateDefaultMailDomainOperation()),
  );

/** Updates attributes in a group. Success means AWS accepted the request. */
export const makeUpdateGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(updateGroupOperation()),
  );

/** Updates an impersonation role for the given WorkMail organization. Success means AWS accepted the request. */
export const makeUpdateImpersonationRole = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(updateImpersonationRoleOperation()),
  );

/** Updates a user's current mailbox quota for a specified organization and user. Success means AWS accepted the request. */
export const makeUpdateMailboxQuota = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(updateMailboxQuotaOperation()),
  );

/** Updates a mobile device access rule for the specified WorkMail organization. Success means AWS accepted the request. */
export const makeUpdateMobileDeviceAccessRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(updateMobileDeviceAccessRuleOperation()),
  );

/** Updates the primary email for a user, group, or resource. The current email is moved into the list of aliases (or swapped between an existing alias and the current primary email), and the email provided in the input is promoted as the primary. Success means AWS accepted the request. */
export const makeUpdatePrimaryEmailAddress = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(updatePrimaryEmailAddressOperation()),
  );

/** Updates data for the resource. To have the latest information, it must be preceded by a DescribeResource call. The dataset in the request should be the one expected when performing another DescribeResource call. Success means AWS accepted the request. */
export const makeUpdateResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(updateResourceOperation()),
  );

/** Updates data for the user. To have the latest information, it must be preceded by a DescribeUser call. The dataset in the request should be the one expected when performing another DescribeUser call. Success means AWS accepted the request. */
export const makeUpdateUser = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailService)(updateUserOperation()),
  );

/** The makeWorkMailClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeWorkMailClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(workMailService);
    const bindOperationPages = aws.bindOperationPages(workMailService);
    const listAliasesOperationDefinition = listAliasesOperation();
    const listAvailabilityConfigurationsOperationDefinition =
      listAvailabilityConfigurationsOperation();
    const listGroupMembersOperationDefinition = listGroupMembersOperation();
    const listGroupsOperationDefinition = listGroupsOperation();
    const listGroupsForEntityOperationDefinition =
      listGroupsForEntityOperation();
    const listImpersonationRolesOperationDefinition =
      listImpersonationRolesOperation();
    const listMailDomainsOperationDefinition = listMailDomainsOperation();
    const listMailboxExportJobsOperationDefinition =
      listMailboxExportJobsOperation();
    const listMailboxPermissionsOperationDefinition =
      listMailboxPermissionsOperation();
    const listMobileDeviceAccessOverridesOperationDefinition =
      listMobileDeviceAccessOverridesOperation();
    const listOrganizationsOperationDefinition = listOrganizationsOperation();
    const listPersonalAccessTokensOperationDefinition =
      listPersonalAccessTokensOperation();
    const listResourceDelegatesOperationDefinition =
      listResourceDelegatesOperation();
    const listResourcesOperationDefinition = listResourcesOperation();
    const listUsersOperationDefinition = listUsersOperation();
    return {
      /** Adds a member (user or group) to the resource's set of delegates. Success means AWS accepted the request. */
      associateDelegateToResource: bindOperation(
        associateDelegateToResourceOperation(),
      ),
      /** Adds a member (user or group) to the group's set. Success means AWS accepted the request. */
      associateMemberToGroup: bindOperation(associateMemberToGroupOperation()),
      /** Assumes an impersonation role for the given WorkMail organization. This method returns an authentication token you can use to make impersonated calls. */
      assumeImpersonationRole: bindOperation(
        assumeImpersonationRoleOperation(),
      ),
      /** Cancels a mailbox export job. Success means AWS accepted the request. */
      cancelMailboxExportJob: bindOperation(cancelMailboxExportJobOperation()),
      /** Adds an alias to the set of a given member (user or group) of WorkMail. Success means AWS accepted the request. */
      createAlias: bindOperation(createAliasOperation()),
      /** Creates an AvailabilityConfiguration for the given WorkMail organization and domain. Success means AWS accepted the request. */
      createAvailabilityConfiguration: bindOperation(
        createAvailabilityConfigurationOperation(),
      ),
      /** Creates a group that can be used in WorkMail by calling the RegisterToWorkMail operation. */
      createGroup: bindOperation(createGroupOperation()),
      /** Creates the WorkMail application in IAM Identity Center that can be used later in the WorkMail - IdC integration. For more information, see PutIdentityProviderConfiguration. This action does not affect the authentication settings for any WorkMail organizations. */
      createIdentityCenterApplication: bindOperation(
        createIdentityCenterApplicationOperation(),
      ),
      /** Creates an impersonation role for the given WorkMail organization. */
      createImpersonationRole: bindOperation(
        createImpersonationRoleOperation(),
      ),
      /** Creates a new mobile device access rule for the specified WorkMail organization. */
      createMobileDeviceAccessRule: bindOperation(
        createMobileDeviceAccessRuleOperation(),
      ),
      /** Creates a new WorkMail organization. Optionally, you can choose to associate an existing AWS Directory Service directory with your organization. If an AWS Directory Service directory ID is specified, the organization alias must match the directory alias. If you choose not to associate an existing directory with your organization, then we create a new WorkMail directory for you. For more information, see Adding an organization in the WorkMail Administrator Guide. */
      createOrganization: bindOperation(createOrganizationOperation()),
      /** Creates a new WorkMail resource. */
      createResource: bindOperation(createResourceOperation()),
      /** Creates a user who can be used in WorkMail by calling the RegisterToWorkMail operation. */
      createUser: bindOperation(createUserOperation()),
      /** Deletes an access control rule for the specified WorkMail organization. Success means AWS accepted the request. */
      deleteAccessControlRule: bindOperation(
        deleteAccessControlRuleOperation(),
      ),
      /** Remove one or more specified aliases from a set of aliases for a given user. Success means AWS accepted the request. */
      deleteAlias: bindOperation(deleteAliasOperation()),
      /** Deletes the AvailabilityConfiguration for the given WorkMail organization and domain. Success means AWS accepted the request. */
      deleteAvailabilityConfiguration: bindOperation(
        deleteAvailabilityConfigurationOperation(),
      ),
      /** Deletes the email monitoring configuration for a specified organization. Success means AWS accepted the request. */
      deleteEmailMonitoringConfiguration: bindOperation(
        deleteEmailMonitoringConfigurationOperation(),
      ),
      /** Deletes a group from WorkMail. Success means AWS accepted the request. */
      deleteGroup: bindOperation(deleteGroupOperation()),
      /** Deletes the IAM Identity Center application from WorkMail. This action does not affect the authentication settings for any WorkMail organizations. Success means AWS accepted the request. */
      deleteIdentityCenterApplication: bindOperation(
        deleteIdentityCenterApplicationOperation(),
      ),
      /** Disables the integration between IdC and WorkMail. Authentication will continue with the directory as it was before the IdC integration. You might have to reset your directory passwords and reconfigure your desktop and mobile email clients. Success means AWS accepted the request. */
      deleteIdentityProviderConfiguration: bindOperation(
        deleteIdentityProviderConfigurationOperation(),
      ),
      /** Deletes an impersonation role for the given WorkMail organization. Success means AWS accepted the request. */
      deleteImpersonationRole: bindOperation(
        deleteImpersonationRoleOperation(),
      ),
      /** Deletes permissions granted to a member (user or group). Success means AWS accepted the request. */
      deleteMailboxPermissions: bindOperation(
        deleteMailboxPermissionsOperation(),
      ),
      /** Deletes the mobile device access override for the given WorkMail organization, user, and device. Success means AWS accepted the request. */
      deleteMobileDeviceAccessOverride: bindOperation(
        deleteMobileDeviceAccessOverrideOperation(),
      ),
      /** Deletes a mobile device access rule for the specified WorkMail organization. Success means AWS accepted the request. */
      deleteMobileDeviceAccessRule: bindOperation(
        deleteMobileDeviceAccessRuleOperation(),
      ),
      /** Deletes an WorkMail organization and all underlying AWS resources managed by WorkMail as part of the organization. You can choose whether to delete the associated directory. For more information, see Removing an organization in the WorkMail Administrator Guide. */
      deleteOrganization: bindOperation(deleteOrganizationOperation()),
      /** Deletes the Personal Access Token from the provided WorkMail Organization. Success means AWS accepted the request. */
      deletePersonalAccessToken: bindOperation(
        deletePersonalAccessTokenOperation(),
      ),
      /** Deletes the specified resource. Success means AWS accepted the request. */
      deleteResource: bindOperation(deleteResourceOperation()),
      /** Deletes the specified retention policy from the specified organization. Success means AWS accepted the request. */
      deleteRetentionPolicy: bindOperation(deleteRetentionPolicyOperation()),
      /** Deletes a user from WorkMail and all subsequent systems. Before you can delete a user, the user state must be DISABLED. Use the DescribeUser action to confirm the user state. Success means AWS accepted the request. */
      deleteUser: bindOperation(deleteUserOperation()),
      /** Mark a user, group, or resource as no longer used in WorkMail. This action disassociates the mailbox and schedules it for clean-up. WorkMail keeps mailboxes for 30 days before they are permanently removed. The functionality in the console is Disable. Success means AWS accepted the request. */
      deregisterFromWorkMail: bindOperation(deregisterFromWorkMailOperation()),
      /** Removes a domain from WorkMail, stops email routing to WorkMail, and removes the authorization allowing WorkMail use. SES keeps the domain because other applications may use it. You must first remove any email address used by WorkMail entities before you remove the domain. Success means AWS accepted the request. */
      deregisterMailDomain: bindOperation(deregisterMailDomainOperation()),
      /** Describes the current email monitoring configuration for a specified organization. */
      describeEmailMonitoringConfiguration: bindOperation(
        describeEmailMonitoringConfigurationOperation(),
      ),
      /** Returns basic details about an entity in WorkMail. */
      describeEntity: bindOperation(describeEntityOperation()),
      /** Returns the data available for the group. */
      describeGroup: bindOperation(describeGroupOperation()),
      /** Returns detailed information on the current IdC setup for the WorkMail organization. */
      describeIdentityProviderConfiguration: bindOperation(
        describeIdentityProviderConfigurationOperation(),
      ),
      /** Lists the settings in a DMARC policy for a specified organization. */
      describeInboundDmarcSettings: bindOperation(
        describeInboundDmarcSettingsOperation(),
      ),
      /** Describes the current status of a mailbox export job. */
      describeMailboxExportJob: bindOperation(
        describeMailboxExportJobOperation(),
      ),
      /** Provides more information regarding a given organization based on its identifier. */
      describeOrganization: bindOperation(describeOrganizationOperation()),
      /** Returns the data available for the resource. */
      describeResource: bindOperation(describeResourceOperation()),
      /** Provides information regarding the user. */
      describeUser: bindOperation(describeUserOperation()),
      /** Removes a member from the resource's set of delegates. Success means AWS accepted the request. */
      disassociateDelegateFromResource: bindOperation(
        disassociateDelegateFromResourceOperation(),
      ),
      /** Removes a member from a group. Success means AWS accepted the request. */
      disassociateMemberFromGroup: bindOperation(
        disassociateMemberFromGroupOperation(),
      ),
      /** Gets the effects of an organization's access control rules as they apply to a specified IPv4 address, access protocol action, and user ID or impersonation role ID. You must provide either the user ID or impersonation role ID. Impersonation role ID can only be used with Action EWS. */
      getAccessControlEffect: bindOperation(getAccessControlEffectOperation()),
      /** Gets the default retention policy details for the specified organization. */
      getDefaultRetentionPolicy: bindOperation(
        getDefaultRetentionPolicyOperation(),
      ),
      /** Gets the impersonation role details for the given WorkMail organization. */
      getImpersonationRole: bindOperation(getImpersonationRoleOperation()),
      /** Tests whether the given impersonation role can impersonate a target user. */
      getImpersonationRoleEffect: bindOperation(
        getImpersonationRoleEffectOperation(),
      ),
      /** Gets details for a mail domain, including domain records required to configure your domain with recommended security. */
      getMailDomain: bindOperation(getMailDomainOperation()),
      /** Requests a user's mailbox details for a specified organization and user. */
      getMailboxDetails: bindOperation(getMailboxDetailsOperation()),
      /** Simulates the effect of the mobile device access rules for the given attributes of a sample access event. Use this method to test the effects of the current set of mobile device access rules for the WorkMail organization for a particular user's attributes. */
      getMobileDeviceAccessEffect: bindOperation(
        getMobileDeviceAccessEffectOperation(),
      ),
      /** Gets the mobile device access override for the given WorkMail organization, user, and device. */
      getMobileDeviceAccessOverride: bindOperation(
        getMobileDeviceAccessOverrideOperation(),
      ),
      /** Requests details of a specific Personal Access Token within the WorkMail organization. */
      getPersonalAccessTokenMetadata: bindOperation(
        getPersonalAccessTokenMetadataOperation(),
      ),
      /** Lists the access control rules for the specified organization. */
      listAccessControlRules: bindOperation(listAccessControlRulesOperation()),
      /** Creates a paginated call to list the aliases associated with a given entity. This call returns one page. Use listAliasesPages to read subsequent pages. */
      listAliases: bindOperation(listAliasesOperationDefinition),
      /** List all the AvailabilityConfiguration's for the given WorkMail organization. This call returns one page. Use listAvailabilityConfigurationsPages to read subsequent pages. */
      listAvailabilityConfigurations: bindOperation(
        listAvailabilityConfigurationsOperationDefinition,
      ),
      /** Returns an overview of the members of a group. Users and groups can be members of a group. This call returns one page. Use listGroupMembersPages to read subsequent pages. */
      listGroupMembers: bindOperation(listGroupMembersOperationDefinition),
      /** Returns summaries of the organization's groups. This call returns one page. Use listGroupsPages to read subsequent pages. */
      listGroups: bindOperation(listGroupsOperationDefinition),
      /** Returns all the groups to which an entity belongs. This call returns one page. Use listGroupsForEntityPages to read subsequent pages. */
      listGroupsForEntity: bindOperation(
        listGroupsForEntityOperationDefinition,
      ),
      /** Lists all the impersonation roles for the given WorkMail organization. This call returns one page. Use listImpersonationRolesPages to read subsequent pages. */
      listImpersonationRoles: bindOperation(
        listImpersonationRolesOperationDefinition,
      ),
      /** Lists the mail domains in a given WorkMail organization. This call returns one page. Use listMailDomainsPages to read subsequent pages. */
      listMailDomains: bindOperation(listMailDomainsOperationDefinition),
      /** Lists the mailbox export jobs started for the specified organization within the last seven days. This call returns one page. Use listMailboxExportJobsPages to read subsequent pages. */
      listMailboxExportJobs: bindOperation(
        listMailboxExportJobsOperationDefinition,
      ),
      /** Lists the mailbox permissions associated with a user, group, or resource mailbox. This call returns one page. Use listMailboxPermissionsPages to read subsequent pages. */
      listMailboxPermissions: bindOperation(
        listMailboxPermissionsOperationDefinition,
      ),
      /** Lists all the mobile device access overrides for any given combination of WorkMail organization, user, or device. This call returns one page. Use listMobileDeviceAccessOverridesPages to read subsequent pages. */
      listMobileDeviceAccessOverrides: bindOperation(
        listMobileDeviceAccessOverridesOperationDefinition,
      ),
      /** Lists the mobile device access rules for the specified WorkMail organization. */
      listMobileDeviceAccessRules: bindOperation(
        listMobileDeviceAccessRulesOperation(),
      ),
      /** Returns summaries of the customer's organizations. This call returns one page. Use listOrganizationsPages to read subsequent pages. */
      listOrganizations: bindOperation(listOrganizationsOperationDefinition),
      /** Returns a summary of your Personal Access Tokens. This call returns one page. Use listPersonalAccessTokensPages to read subsequent pages. */
      listPersonalAccessTokens: bindOperation(
        listPersonalAccessTokensOperationDefinition,
      ),
      /** Lists the delegates associated with a resource. Users and groups can be resource delegates and answer requests on behalf of the resource. This call returns one page. Use listResourceDelegatesPages to read subsequent pages. */
      listResourceDelegates: bindOperation(
        listResourceDelegatesOperationDefinition,
      ),
      /** Returns summaries of the organization's resources. This call returns one page. Use listResourcesPages to read subsequent pages. */
      listResources: bindOperation(listResourcesOperationDefinition),
      /** Lists the tags applied to an WorkMail organization resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Returns summaries of the organization's users. This call returns one page. Use listUsersPages to read subsequent pages. */
      listUsers: bindOperation(listUsersOperationDefinition),
      /** Adds a new access control rule for the specified organization. The rule allows or denies access to the organization for the specified IPv4 addresses, access protocol actions, user IDs and impersonation IDs. Adding a new rule with the same name as an existing rule replaces the older rule. Success means AWS accepted the request. */
      putAccessControlRule: bindOperation(putAccessControlRuleOperation()),
      /** Creates or updates the email monitoring configuration for a specified organization. Success means AWS accepted the request. */
      putEmailMonitoringConfiguration: bindOperation(
        putEmailMonitoringConfigurationOperation(),
      ),
      /** Enables integration between IAM Identity Center (IdC) and WorkMail to proxy authentication requests for mailbox users. You can connect your IdC directory or your external directory to WorkMail through IdC and manage access to WorkMail mailboxes in a single place. For enhanced protection, you could enable Multifactor Authentication (MFA) and Personal Access Tokens. Success means AWS accepted the request. */
      putIdentityProviderConfiguration: bindOperation(
        putIdentityProviderConfigurationOperation(),
      ),
      /** Enables or disables a DMARC policy for a given organization. Success means AWS accepted the request. */
      putInboundDmarcSettings: bindOperation(
        putInboundDmarcSettingsOperation(),
      ),
      /** Sets permissions for a user, group, or resource. This replaces any pre-existing permissions. Success means AWS accepted the request. */
      putMailboxPermissions: bindOperation(putMailboxPermissionsOperation()),
      /** Creates or updates a mobile device access override for the given WorkMail organization, user, and device. Success means AWS accepted the request. */
      putMobileDeviceAccessOverride: bindOperation(
        putMobileDeviceAccessOverrideOperation(),
      ),
      /** Puts a retention policy to the specified organization. Success means AWS accepted the request. */
      putRetentionPolicy: bindOperation(putRetentionPolicyOperation()),
      /** Registers a new domain in WorkMail and SES, and configures it for use by WorkMail. Emails received by SES for this domain are routed to the specified WorkMail organization, and WorkMail has permanent permission to use the specified domain for sending your users' emails. Success means AWS accepted the request. */
      registerMailDomain: bindOperation(registerMailDomainOperation()),
      /** Registers an existing and disabled user, group, or resource for WorkMail use by associating a mailbox and calendaring capabilities. It performs no change if the user, group, or resource is enabled and fails if the user, group, or resource is deleted. This operation results in the accumulation of costs. For more information, see Pricing. The equivalent console functionality for this operation is Enable. Success means AWS accepted the request. */
      registerToWorkMail: bindOperation(registerToWorkMailOperation()),
      /** Allows the administrator to reset the password for a user. Success means AWS accepted the request. */
      resetPassword: bindOperation(resetPasswordOperation()),
      /** Starts a mailbox export job to export MIME-format email messages and calendar items from the specified mailbox to the specified Amazon Simple Storage Service (Amazon S3) bucket. For more information, see Exporting mailbox content in the WorkMail Administrator Guide. */
      startMailboxExportJob: bindOperation(startMailboxExportJobOperation()),
      /** Applies the specified tags to the specified WorkMailorganization resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Performs a test on an availability provider to ensure that access is allowed. For EWS, it verifies the provided credentials can be used to successfully log in. For Lambda, it verifies that the Lambda function can be invoked and that the resource access policy was configured to deny anonymous access. An anonymous invocation is one done without providing either a SourceArn or SourceAccount header. */
      testAvailabilityConfiguration: bindOperation(
        testAvailabilityConfigurationOperation(),
      ),
      /** Untags the specified tags from the specified WorkMail organization resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates an existing AvailabilityConfiguration for the given WorkMail organization and domain. Success means AWS accepted the request. */
      updateAvailabilityConfiguration: bindOperation(
        updateAvailabilityConfigurationOperation(),
      ),
      /** Updates the default mail domain for an organization. The default mail domain is used by the WorkMail AWS Console to suggest an email address when enabling a mail user. You can only have one default domain. Success means AWS accepted the request. */
      updateDefaultMailDomain: bindOperation(
        updateDefaultMailDomainOperation(),
      ),
      /** Updates attributes in a group. Success means AWS accepted the request. */
      updateGroup: bindOperation(updateGroupOperation()),
      /** Updates an impersonation role for the given WorkMail organization. Success means AWS accepted the request. */
      updateImpersonationRole: bindOperation(
        updateImpersonationRoleOperation(),
      ),
      /** Updates a user's current mailbox quota for a specified organization and user. Success means AWS accepted the request. */
      updateMailboxQuota: bindOperation(updateMailboxQuotaOperation()),
      /** Updates a mobile device access rule for the specified WorkMail organization. Success means AWS accepted the request. */
      updateMobileDeviceAccessRule: bindOperation(
        updateMobileDeviceAccessRuleOperation(),
      ),
      /** Updates the primary email for a user, group, or resource. The current email is moved into the list of aliases (or swapped between an existing alias and the current primary email), and the email provided in the input is promoted as the primary. Success means AWS accepted the request. */
      updatePrimaryEmailAddress: bindOperation(
        updatePrimaryEmailAddressOperation(),
      ),
      /** Updates data for the resource. To have the latest information, it must be preceded by a DescribeResource call. The dataset in the request should be the one expected when performing another DescribeResource call. Success means AWS accepted the request. */
      updateResource: bindOperation(updateResourceOperation()),
      /** Updates data for the user. To have the latest information, it must be preceded by a DescribeUser call. The dataset in the request should be the one expected when performing another DescribeUser call. Success means AWS accepted the request. */
      updateUser: bindOperation(updateUserOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAliasesPages: bindOperationPages(listAliasesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAvailabilityConfigurationsPages: bindOperationPages(
        listAvailabilityConfigurationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listGroupMembersPages: bindOperationPages(
        listGroupMembersOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listGroupsPages: bindOperationPages(listGroupsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listGroupsForEntityPages: bindOperationPages(
        listGroupsForEntityOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listImpersonationRolesPages: bindOperationPages(
        listImpersonationRolesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listMailDomainsPages: bindOperationPages(
        listMailDomainsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listMailboxExportJobsPages: bindOperationPages(
        listMailboxExportJobsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listMailboxPermissionsPages: bindOperationPages(
        listMailboxPermissionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listMobileDeviceAccessOverridesPages: bindOperationPages(
        listMobileDeviceAccessOverridesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listOrganizationsPages: bindOperationPages(
        listOrganizationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPersonalAccessTokensPages: bindOperationPages(
        listPersonalAccessTokensOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listResourceDelegatesPages: bindOperationPages(
        listResourceDelegatesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listResourcesPages: bindOperationPages(listResourcesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listUsersPages: bindOperationPages(listUsersOperationDefinition),
    };
  },
);
