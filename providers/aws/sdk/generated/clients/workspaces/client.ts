import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  AcceptAccountLinkInvitationRequest as Schemas_AcceptAccountLinkInvitationRequest,
  AcceptAccountLinkInvitationResult as Schemas_AcceptAccountLinkInvitationResult,
  AccessDeniedException as Schemas_AccessDeniedException,
  ApplicationNotSupportedException as Schemas_ApplicationNotSupportedException,
  AssociateConnectionAliasRequest as Schemas_AssociateConnectionAliasRequest,
  AssociateConnectionAliasResult as Schemas_AssociateConnectionAliasResult,
  AssociateIpGroupsRequest as Schemas_AssociateIpGroupsRequest,
  AssociateWorkspaceApplicationRequest as Schemas_AssociateWorkspaceApplicationRequest,
  AssociateWorkspaceApplicationResult as Schemas_AssociateWorkspaceApplicationResult,
  AuthorizeIpRulesRequest as Schemas_AuthorizeIpRulesRequest,
  ComputeNotCompatibleException as Schemas_ComputeNotCompatibleException,
  ConflictException as Schemas_ConflictException,
  CopyWorkspaceImageRequest as Schemas_CopyWorkspaceImageRequest,
  CopyWorkspaceImageResult as Schemas_CopyWorkspaceImageResult,
  CreateAccountLinkInvitationRequest as Schemas_CreateAccountLinkInvitationRequest,
  CreateAccountLinkInvitationResult as Schemas_CreateAccountLinkInvitationResult,
  CreateConnectClientAddInRequest as Schemas_CreateConnectClientAddInRequest,
  CreateConnectClientAddInResult as Schemas_CreateConnectClientAddInResult,
  CreateConnectionAliasRequest as Schemas_CreateConnectionAliasRequest,
  CreateConnectionAliasResult as Schemas_CreateConnectionAliasResult,
  CreateIpGroupRequest as Schemas_CreateIpGroupRequest,
  CreateIpGroupResult as Schemas_CreateIpGroupResult,
  CreateStandbyWorkspacesRequest as Schemas_CreateStandbyWorkspacesRequest,
  CreateStandbyWorkspacesResult as Schemas_CreateStandbyWorkspacesResult,
  CreateTagsRequest as Schemas_CreateTagsRequest,
  CreateUpdatedWorkspaceImageRequest as Schemas_CreateUpdatedWorkspaceImageRequest,
  CreateUpdatedWorkspaceImageResult as Schemas_CreateUpdatedWorkspaceImageResult,
  CreateWorkspaceBundleRequest as Schemas_CreateWorkspaceBundleRequest,
  CreateWorkspaceBundleResult as Schemas_CreateWorkspaceBundleResult,
  CreateWorkspaceImageRequest as Schemas_CreateWorkspaceImageRequest,
  CreateWorkspaceImageResult as Schemas_CreateWorkspaceImageResult,
  CreateWorkspacesPoolRequest as Schemas_CreateWorkspacesPoolRequest,
  CreateWorkspacesPoolResult as Schemas_CreateWorkspacesPoolResult,
  CreateWorkspacesRequest as Schemas_CreateWorkspacesRequest,
  CreateWorkspacesResult as Schemas_CreateWorkspacesResult,
  DeleteAccountLinkInvitationRequest as Schemas_DeleteAccountLinkInvitationRequest,
  DeleteAccountLinkInvitationResult as Schemas_DeleteAccountLinkInvitationResult,
  DeleteClientBrandingRequest as Schemas_DeleteClientBrandingRequest,
  DeleteConnectClientAddInRequest as Schemas_DeleteConnectClientAddInRequest,
  DeleteConnectionAliasRequest as Schemas_DeleteConnectionAliasRequest,
  DeleteIpGroupRequest as Schemas_DeleteIpGroupRequest,
  DeleteTagsRequest as Schemas_DeleteTagsRequest,
  DeleteWorkspaceBundleRequest as Schemas_DeleteWorkspaceBundleRequest,
  DeleteWorkspaceImageRequest as Schemas_DeleteWorkspaceImageRequest,
  DeployWorkspaceApplicationsRequest as Schemas_DeployWorkspaceApplicationsRequest,
  DeployWorkspaceApplicationsResult as Schemas_DeployWorkspaceApplicationsResult,
  DeregisterWorkspaceDirectoryRequest as Schemas_DeregisterWorkspaceDirectoryRequest,
  DescribeAccountModificationsRequest as Schemas_DescribeAccountModificationsRequest,
  DescribeAccountModificationsResult as Schemas_DescribeAccountModificationsResult,
  DescribeAccountRequest as Schemas_DescribeAccountRequest,
  DescribeAccountResult as Schemas_DescribeAccountResult,
  DescribeApplicationAssociationsRequest as Schemas_DescribeApplicationAssociationsRequest,
  DescribeApplicationAssociationsResult as Schemas_DescribeApplicationAssociationsResult,
  DescribeApplicationsRequest as Schemas_DescribeApplicationsRequest,
  DescribeApplicationsResult as Schemas_DescribeApplicationsResult,
  DescribeBundleAssociationsRequest as Schemas_DescribeBundleAssociationsRequest,
  DescribeBundleAssociationsResult as Schemas_DescribeBundleAssociationsResult,
  DescribeClientBrandingRequest as Schemas_DescribeClientBrandingRequest,
  DescribeClientBrandingResult as Schemas_DescribeClientBrandingResult,
  DescribeClientPropertiesRequest as Schemas_DescribeClientPropertiesRequest,
  DescribeClientPropertiesResult as Schemas_DescribeClientPropertiesResult,
  DescribeConnectClientAddInsRequest as Schemas_DescribeConnectClientAddInsRequest,
  DescribeConnectClientAddInsResult as Schemas_DescribeConnectClientAddInsResult,
  DescribeConnectionAliasesRequest as Schemas_DescribeConnectionAliasesRequest,
  DescribeConnectionAliasesResult as Schemas_DescribeConnectionAliasesResult,
  DescribeConnectionAliasPermissionsRequest as Schemas_DescribeConnectionAliasPermissionsRequest,
  DescribeConnectionAliasPermissionsResult as Schemas_DescribeConnectionAliasPermissionsResult,
  DescribeCustomWorkspaceImageImportRequest as Schemas_DescribeCustomWorkspaceImageImportRequest,
  DescribeCustomWorkspaceImageImportResult as Schemas_DescribeCustomWorkspaceImageImportResult,
  DescribeImageAssociationsRequest as Schemas_DescribeImageAssociationsRequest,
  DescribeImageAssociationsResult as Schemas_DescribeImageAssociationsResult,
  DescribeIpGroupsRequest as Schemas_DescribeIpGroupsRequest,
  DescribeIpGroupsResult as Schemas_DescribeIpGroupsResult,
  DescribeTagsRequest as Schemas_DescribeTagsRequest,
  DescribeTagsResult as Schemas_DescribeTagsResult,
  DescribeWorkspaceAssociationsRequest as Schemas_DescribeWorkspaceAssociationsRequest,
  DescribeWorkspaceAssociationsResult as Schemas_DescribeWorkspaceAssociationsResult,
  DescribeWorkspaceBundlesRequest as Schemas_DescribeWorkspaceBundlesRequest,
  DescribeWorkspaceBundlesResult as Schemas_DescribeWorkspaceBundlesResult,
  DescribeWorkspaceDirectoriesRequest as Schemas_DescribeWorkspaceDirectoriesRequest,
  DescribeWorkspaceDirectoriesResult as Schemas_DescribeWorkspaceDirectoriesResult,
  DescribeWorkspaceImagePermissionsRequest as Schemas_DescribeWorkspaceImagePermissionsRequest,
  DescribeWorkspaceImagePermissionsResult as Schemas_DescribeWorkspaceImagePermissionsResult,
  DescribeWorkspaceImagesRequest as Schemas_DescribeWorkspaceImagesRequest,
  DescribeWorkspaceImagesResult as Schemas_DescribeWorkspaceImagesResult,
  DescribeWorkspaceSnapshotsRequest as Schemas_DescribeWorkspaceSnapshotsRequest,
  DescribeWorkspaceSnapshotsResult as Schemas_DescribeWorkspaceSnapshotsResult,
  DescribeWorkspacesConnectionStatusRequest as Schemas_DescribeWorkspacesConnectionStatusRequest,
  DescribeWorkspacesConnectionStatusResult as Schemas_DescribeWorkspacesConnectionStatusResult,
  DescribeWorkspacesPoolSessionsRequest as Schemas_DescribeWorkspacesPoolSessionsRequest,
  DescribeWorkspacesPoolSessionsResult as Schemas_DescribeWorkspacesPoolSessionsResult,
  DescribeWorkspacesPoolsRequest as Schemas_DescribeWorkspacesPoolsRequest,
  DescribeWorkspacesPoolsResult as Schemas_DescribeWorkspacesPoolsResult,
  DescribeWorkspacesRequest as Schemas_DescribeWorkspacesRequest,
  DescribeWorkspacesResult as Schemas_DescribeWorkspacesResult,
  DisassociateConnectionAliasRequest as Schemas_DisassociateConnectionAliasRequest,
  DisassociateIpGroupsRequest as Schemas_DisassociateIpGroupsRequest,
  DisassociateWorkspaceApplicationRequest as Schemas_DisassociateWorkspaceApplicationRequest,
  DisassociateWorkspaceApplicationResult as Schemas_DisassociateWorkspaceApplicationResult,
  GetAccountLinkRequest as Schemas_GetAccountLinkRequest,
  GetAccountLinkResult as Schemas_GetAccountLinkResult,
  ImportClientBrandingRequest as Schemas_ImportClientBrandingRequest,
  ImportClientBrandingResult as Schemas_ImportClientBrandingResult,
  ImportCustomWorkspaceImageRequest as Schemas_ImportCustomWorkspaceImageRequest,
  ImportCustomWorkspaceImageResult as Schemas_ImportCustomWorkspaceImageResult,
  ImportWorkspaceImageRequest as Schemas_ImportWorkspaceImageRequest,
  ImportWorkspaceImageResult as Schemas_ImportWorkspaceImageResult,
  IncompatibleApplicationsException as Schemas_IncompatibleApplicationsException,
  InternalServerException as Schemas_InternalServerException,
  InvalidParameterCombinationException as Schemas_InvalidParameterCombinationException,
  InvalidParameterValuesException as Schemas_InvalidParameterValuesException,
  InvalidResourceStateException as Schemas_InvalidResourceStateException,
  ListAccountLinksRequest as Schemas_ListAccountLinksRequest,
  ListAccountLinksResult as Schemas_ListAccountLinksResult,
  ListAvailableManagementCidrRangesRequest as Schemas_ListAvailableManagementCidrRangesRequest,
  ListAvailableManagementCidrRangesResult as Schemas_ListAvailableManagementCidrRangesResult,
  MigrateWorkspaceRequest as Schemas_MigrateWorkspaceRequest,
  MigrateWorkspaceResult as Schemas_MigrateWorkspaceResult,
  ModifyAccountRequest as Schemas_ModifyAccountRequest,
  ModifyAccountResult as Schemas_ModifyAccountResult,
  ModifyCertificateBasedAuthPropertiesRequest as Schemas_ModifyCertificateBasedAuthPropertiesRequest,
  ModifyClientPropertiesRequest as Schemas_ModifyClientPropertiesRequest,
  ModifyEndpointEncryptionModeRequest as Schemas_ModifyEndpointEncryptionModeRequest,
  ModifySamlPropertiesRequest as Schemas_ModifySamlPropertiesRequest,
  ModifySelfservicePermissionsRequest as Schemas_ModifySelfservicePermissionsRequest,
  ModifyStreamingPropertiesRequest as Schemas_ModifyStreamingPropertiesRequest,
  ModifyWorkspaceAccessPropertiesRequest as Schemas_ModifyWorkspaceAccessPropertiesRequest,
  ModifyWorkspaceCreationPropertiesRequest as Schemas_ModifyWorkspaceCreationPropertiesRequest,
  ModifyWorkspacePropertiesRequest as Schemas_ModifyWorkspacePropertiesRequest,
  ModifyWorkspaceStateRequest as Schemas_ModifyWorkspaceStateRequest,
  OperatingSystemNotCompatibleException as Schemas_OperatingSystemNotCompatibleException,
  OperationInProgressException as Schemas_OperationInProgressException,
  OperationNotSupportedException as Schemas_OperationNotSupportedException,
  RebootWorkspacesRequest as Schemas_RebootWorkspacesRequest,
  RebootWorkspacesResult as Schemas_RebootWorkspacesResult,
  RebuildWorkspacesRequest as Schemas_RebuildWorkspacesRequest,
  RebuildWorkspacesResult as Schemas_RebuildWorkspacesResult,
  RegisterWorkspaceDirectoryRequest as Schemas_RegisterWorkspaceDirectoryRequest,
  RegisterWorkspaceDirectoryResult as Schemas_RegisterWorkspaceDirectoryResult,
  RejectAccountLinkInvitationRequest as Schemas_RejectAccountLinkInvitationRequest,
  RejectAccountLinkInvitationResult as Schemas_RejectAccountLinkInvitationResult,
  ResourceAlreadyExistsException as Schemas_ResourceAlreadyExistsException,
  ResourceAssociatedException as Schemas_ResourceAssociatedException,
  ResourceCreationFailedException as Schemas_ResourceCreationFailedException,
  ResourceInUseException as Schemas_ResourceInUseException,
  ResourceLimitExceededException as Schemas_ResourceLimitExceededException,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ResourceUnavailableException as Schemas_ResourceUnavailableException,
  RestoreWorkspaceRequest as Schemas_RestoreWorkspaceRequest,
  RevokeIpRulesRequest as Schemas_RevokeIpRulesRequest,
  StartWorkspacesPoolRequest as Schemas_StartWorkspacesPoolRequest,
  StartWorkspacesRequest as Schemas_StartWorkspacesRequest,
  StartWorkspacesResult as Schemas_StartWorkspacesResult,
  StopWorkspacesPoolRequest as Schemas_StopWorkspacesPoolRequest,
  StopWorkspacesRequest as Schemas_StopWorkspacesRequest,
  StopWorkspacesResult as Schemas_StopWorkspacesResult,
  TerminateWorkspacesPoolRequest as Schemas_TerminateWorkspacesPoolRequest,
  TerminateWorkspacesPoolSessionRequest as Schemas_TerminateWorkspacesPoolSessionRequest,
  TerminateWorkspacesRequest as Schemas_TerminateWorkspacesRequest,
  TerminateWorkspacesResult as Schemas_TerminateWorkspacesResult,
  UnsupportedNetworkConfigurationException as Schemas_UnsupportedNetworkConfigurationException,
  UnsupportedWorkspaceConfigurationException as Schemas_UnsupportedWorkspaceConfigurationException,
  UpdateConnectClientAddInRequest as Schemas_UpdateConnectClientAddInRequest,
  UpdateConnectionAliasPermissionRequest as Schemas_UpdateConnectionAliasPermissionRequest,
  UpdateRulesOfIpGroupRequest as Schemas_UpdateRulesOfIpGroupRequest,
  UpdateWorkspaceBundleRequest as Schemas_UpdateWorkspaceBundleRequest,
  UpdateWorkspaceImagePermissionRequest as Schemas_UpdateWorkspaceImagePermissionRequest,
  UpdateWorkspacesPoolRequest as Schemas_UpdateWorkspacesPoolRequest,
  UpdateWorkspacesPoolResult as Schemas_UpdateWorkspacesPoolResult,
  ValidationException as Schemas_ValidationException,
  WorkspacesDefaultRoleNotFoundException as Schemas_WorkspacesDefaultRoleNotFoundException,
} from "./schemas.js";

export const workSpacesService: AwsServiceDefinition = {
  service: "com.amazonaws.workspaces#WorkspacesService",
  version: "2015-04-08",
  protocol: "awsJson1_1",
  signingName: "workspaces",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://workspaces.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://workspaces.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://workspaces.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://workspaces.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://workspaces.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://workspaces.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://workspaces-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://workspaces-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://workspaces-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://workspaces-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://workspaces-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://workspaces-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://workspaces.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://workspaces.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://workspaces.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://workspaces.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://workspaces.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://workspaces.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://workspaces-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://workspaces-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://workspaces-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://workspaces-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://workspaces-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://workspaces-fips.{region}.api.amazonwebservices.eu",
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

const workSpacesErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const workSpacesErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const workSpacesErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const workSpacesErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const workSpacesErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const workSpacesErrorInvalidParameterValuesException = {
  name: "InvalidParameterValuesException",
  retryable: null,
  schema: Schemas_InvalidParameterValuesException,
};

const workSpacesErrorInvalidResourceStateException = {
  name: "InvalidResourceStateException",
  retryable: null,
  schema: Schemas_InvalidResourceStateException,
};

const workSpacesErrorOperationNotSupportedException = {
  name: "OperationNotSupportedException",
  retryable: null,
  schema: Schemas_OperationNotSupportedException,
};

const workSpacesErrorResourceAssociatedException = {
  name: "ResourceAssociatedException",
  retryable: null,
  schema: Schemas_ResourceAssociatedException,
};

const workSpacesErrorResourceLimitExceededException = {
  name: "ResourceLimitExceededException",
  retryable: null,
  schema: Schemas_ResourceLimitExceededException,
};

const workSpacesErrorApplicationNotSupportedException = {
  name: "ApplicationNotSupportedException",
  retryable: null,
  schema: Schemas_ApplicationNotSupportedException,
};

const workSpacesErrorComputeNotCompatibleException = {
  name: "ComputeNotCompatibleException",
  retryable: null,
  schema: Schemas_ComputeNotCompatibleException,
};

const workSpacesErrorIncompatibleApplicationsException = {
  name: "IncompatibleApplicationsException",
  retryable: null,
  schema: Schemas_IncompatibleApplicationsException,
};

const workSpacesErrorOperatingSystemNotCompatibleException = {
  name: "OperatingSystemNotCompatibleException",
  retryable: null,
  schema: Schemas_OperatingSystemNotCompatibleException,
};

const workSpacesErrorResourceAlreadyExistsException = {
  name: "ResourceAlreadyExistsException",
  retryable: null,
  schema: Schemas_ResourceAlreadyExistsException,
};

const workSpacesErrorResourceInUseException = {
  name: "ResourceInUseException",
  retryable: null,
  schema: Schemas_ResourceInUseException,
};

const workSpacesErrorResourceUnavailableException = {
  name: "ResourceUnavailableException",
  retryable: null,
  schema: Schemas_ResourceUnavailableException,
};

const workSpacesErrorResourceCreationFailedException = {
  name: "ResourceCreationFailedException",
  retryable: null,
  schema: Schemas_ResourceCreationFailedException,
};

const workSpacesErrorOperationInProgressException = {
  name: "OperationInProgressException",
  retryable: null,
  schema: Schemas_OperationInProgressException,
};

const workSpacesErrorInvalidParameterCombinationException = {
  name: "InvalidParameterCombinationException",
  retryable: null,
  schema: Schemas_InvalidParameterCombinationException,
};

const workSpacesErrorUnsupportedWorkspaceConfigurationException = {
  name: "UnsupportedWorkspaceConfigurationException",
  retryable: null,
  schema: Schemas_UnsupportedWorkspaceConfigurationException,
};

const workSpacesErrorUnsupportedNetworkConfigurationException = {
  name: "UnsupportedNetworkConfigurationException",
  retryable: null,
  schema: Schemas_UnsupportedNetworkConfigurationException,
};

const workSpacesErrorWorkspacesDefaultRoleNotFoundException = {
  name: "WorkspacesDefaultRoleNotFoundException",
  retryable: null,
  schema: Schemas_WorkspacesDefaultRoleNotFoundException,
};

const acceptAccountLinkInvitationOperation = () =>
  ({
    name: "AcceptAccountLinkInvitation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.AcceptAccountLinkInvitation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_AcceptAccountLinkInvitationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_AcceptAccountLinkInvitationRequest,
    output: Schemas_AcceptAccountLinkInvitationResult,
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorConflictException,
      workSpacesErrorInternalServerException,
      workSpacesErrorResourceNotFoundException,
      workSpacesErrorValidationException,
    ],
  }) as const;

const associateConnectionAliasOperation = () =>
  ({
    name: "AssociateConnectionAlias",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.AssociateConnectionAlias",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_AssociateConnectionAliasRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_AssociateConnectionAliasRequest,
    output: Schemas_AssociateConnectionAliasResult,
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorInvalidParameterValuesException,
      workSpacesErrorInvalidResourceStateException,
      workSpacesErrorOperationNotSupportedException,
      workSpacesErrorResourceAssociatedException,
      workSpacesErrorResourceNotFoundException,
    ],
  }) as const;

const associateIpGroupsOperation = () =>
  ({
    name: "AssociateIpGroups",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.AssociateIpGroups",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_AssociateIpGroupsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_AssociateIpGroupsRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorInvalidParameterValuesException,
      workSpacesErrorInvalidResourceStateException,
      workSpacesErrorOperationNotSupportedException,
      workSpacesErrorResourceLimitExceededException,
      workSpacesErrorResourceNotFoundException,
    ],
  }) as const;

const associateWorkspaceApplicationOperation = () =>
  ({
    name: "AssociateWorkspaceApplication",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.AssociateWorkspaceApplication",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_AssociateWorkspaceApplicationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_AssociateWorkspaceApplicationRequest,
    output: Schemas_AssociateWorkspaceApplicationResult,
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorApplicationNotSupportedException,
      workSpacesErrorComputeNotCompatibleException,
      workSpacesErrorIncompatibleApplicationsException,
      workSpacesErrorInvalidParameterValuesException,
      workSpacesErrorOperatingSystemNotCompatibleException,
      workSpacesErrorOperationNotSupportedException,
      workSpacesErrorResourceAlreadyExistsException,
      workSpacesErrorResourceInUseException,
      workSpacesErrorResourceNotFoundException,
    ],
  }) as const;

const authorizeIpRulesOperation = () =>
  ({
    name: "AuthorizeIpRules",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.AuthorizeIpRules",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_AuthorizeIpRulesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_AuthorizeIpRulesRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorInvalidParameterValuesException,
      workSpacesErrorInvalidResourceStateException,
      workSpacesErrorResourceLimitExceededException,
      workSpacesErrorResourceNotFoundException,
    ],
  }) as const;

const copyWorkspaceImageOperation = () =>
  ({
    name: "CopyWorkspaceImage",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.CopyWorkspaceImage",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CopyWorkspaceImageRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CopyWorkspaceImageRequest,
    output: Schemas_CopyWorkspaceImageResult,
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorInvalidParameterValuesException,
      workSpacesErrorOperationNotSupportedException,
      workSpacesErrorResourceAlreadyExistsException,
      workSpacesErrorResourceLimitExceededException,
      workSpacesErrorResourceNotFoundException,
      workSpacesErrorResourceUnavailableException,
    ],
  }) as const;

const createAccountLinkInvitationOperation = () =>
  ({
    name: "CreateAccountLinkInvitation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.CreateAccountLinkInvitation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateAccountLinkInvitationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateAccountLinkInvitationRequest,
    output: Schemas_CreateAccountLinkInvitationResult,
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorConflictException,
      workSpacesErrorInternalServerException,
      workSpacesErrorValidationException,
    ],
  }) as const;

const createConnectClientAddInOperation = () =>
  ({
    name: "CreateConnectClientAddIn",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.CreateConnectClientAddIn",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateConnectClientAddInRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateConnectClientAddInRequest,
    output: Schemas_CreateConnectClientAddInResult,
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorInvalidParameterValuesException,
      workSpacesErrorResourceAlreadyExistsException,
      workSpacesErrorResourceCreationFailedException,
      workSpacesErrorResourceNotFoundException,
    ],
  }) as const;

const createConnectionAliasOperation = () =>
  ({
    name: "CreateConnectionAlias",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.CreateConnectionAlias",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateConnectionAliasRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateConnectionAliasRequest,
    output: Schemas_CreateConnectionAliasResult,
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorInvalidParameterValuesException,
      workSpacesErrorInvalidResourceStateException,
      workSpacesErrorOperationNotSupportedException,
      workSpacesErrorResourceAlreadyExistsException,
      workSpacesErrorResourceLimitExceededException,
    ],
  }) as const;

const createIpGroupOperation = () =>
  ({
    name: "CreateIpGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.CreateIpGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateIpGroupRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateIpGroupRequest,
    output: Schemas_CreateIpGroupResult,
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorInvalidParameterValuesException,
      workSpacesErrorResourceAlreadyExistsException,
      workSpacesErrorResourceCreationFailedException,
      workSpacesErrorResourceLimitExceededException,
    ],
  }) as const;

const createStandbyWorkspacesOperation = () =>
  ({
    name: "CreateStandbyWorkspaces",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.CreateStandbyWorkspaces",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateStandbyWorkspacesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateStandbyWorkspacesRequest,
    output: Schemas_CreateStandbyWorkspacesResult,
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorInvalidParameterValuesException,
      workSpacesErrorOperationNotSupportedException,
      workSpacesErrorResourceLimitExceededException,
      workSpacesErrorResourceNotFoundException,
    ],
  }) as const;

const createTagsOperation = () =>
  ({
    name: "CreateTags",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.CreateTags",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateTagsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateTagsRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workSpacesErrorInvalidParameterValuesException,
      workSpacesErrorResourceLimitExceededException,
      workSpacesErrorResourceNotFoundException,
    ],
  }) as const;

const createUpdatedWorkspaceImageOperation = () =>
  ({
    name: "CreateUpdatedWorkspaceImage",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.CreateUpdatedWorkspaceImage",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateUpdatedWorkspaceImageRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateUpdatedWorkspaceImageRequest,
    output: Schemas_CreateUpdatedWorkspaceImageResult,
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorInvalidParameterValuesException,
      workSpacesErrorInvalidResourceStateException,
      workSpacesErrorOperationNotSupportedException,
      workSpacesErrorResourceAlreadyExistsException,
      workSpacesErrorResourceLimitExceededException,
      workSpacesErrorResourceNotFoundException,
    ],
  }) as const;

const createWorkspaceBundleOperation = () =>
  ({
    name: "CreateWorkspaceBundle",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.CreateWorkspaceBundle",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateWorkspaceBundleRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateWorkspaceBundleRequest,
    output: Schemas_CreateWorkspaceBundleResult,
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorInvalidParameterValuesException,
      workSpacesErrorResourceAlreadyExistsException,
      workSpacesErrorResourceLimitExceededException,
      workSpacesErrorResourceNotFoundException,
      workSpacesErrorResourceUnavailableException,
    ],
  }) as const;

const createWorkspaceImageOperation = () =>
  ({
    name: "CreateWorkspaceImage",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.CreateWorkspaceImage",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateWorkspaceImageRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateWorkspaceImageRequest,
    output: Schemas_CreateWorkspaceImageResult,
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorInvalidParameterValuesException,
      workSpacesErrorInvalidResourceStateException,
      workSpacesErrorOperationNotSupportedException,
      workSpacesErrorResourceAlreadyExistsException,
      workSpacesErrorResourceLimitExceededException,
      workSpacesErrorResourceNotFoundException,
    ],
  }) as const;

const createWorkspacesOperation = () =>
  ({
    name: "CreateWorkspaces",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.CreateWorkspaces",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateWorkspacesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateWorkspacesRequest,
    output: Schemas_CreateWorkspacesResult,
    errors: [
      workSpacesErrorInvalidParameterValuesException,
      workSpacesErrorResourceLimitExceededException,
    ],
  }) as const;

const createWorkspacesPoolOperation = () =>
  ({
    name: "CreateWorkspacesPool",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.CreateWorkspacesPool",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateWorkspacesPoolRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateWorkspacesPoolRequest,
    output: Schemas_CreateWorkspacesPoolResult,
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorInvalidParameterValuesException,
      workSpacesErrorOperationNotSupportedException,
      workSpacesErrorResourceAlreadyExistsException,
      workSpacesErrorResourceLimitExceededException,
      workSpacesErrorResourceNotFoundException,
    ],
  }) as const;

const deleteAccountLinkInvitationOperation = () =>
  ({
    name: "DeleteAccountLinkInvitation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.DeleteAccountLinkInvitation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteAccountLinkInvitationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteAccountLinkInvitationRequest,
    output: Schemas_DeleteAccountLinkInvitationResult,
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorConflictException,
      workSpacesErrorInternalServerException,
      workSpacesErrorResourceNotFoundException,
      workSpacesErrorValidationException,
    ],
  }) as const;

const deleteClientBrandingOperation = () =>
  ({
    name: "DeleteClientBranding",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.DeleteClientBranding",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteClientBrandingRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteClientBrandingRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorInvalidParameterValuesException,
      workSpacesErrorResourceNotFoundException,
    ],
  }) as const;

const deleteConnectClientAddInOperation = () =>
  ({
    name: "DeleteConnectClientAddIn",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.DeleteConnectClientAddIn",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteConnectClientAddInRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteConnectClientAddInRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorInvalidParameterValuesException,
      workSpacesErrorResourceNotFoundException,
    ],
  }) as const;

const deleteConnectionAliasOperation = () =>
  ({
    name: "DeleteConnectionAlias",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.DeleteConnectionAlias",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteConnectionAliasRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteConnectionAliasRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorInvalidParameterValuesException,
      workSpacesErrorInvalidResourceStateException,
      workSpacesErrorOperationNotSupportedException,
      workSpacesErrorResourceAssociatedException,
      workSpacesErrorResourceNotFoundException,
    ],
  }) as const;

const deleteIpGroupOperation = () =>
  ({
    name: "DeleteIpGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.DeleteIpGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteIpGroupRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteIpGroupRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorInvalidParameterValuesException,
      workSpacesErrorResourceAssociatedException,
      workSpacesErrorResourceNotFoundException,
    ],
  }) as const;

const deleteTagsOperation = () =>
  ({
    name: "DeleteTags",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.DeleteTags",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteTagsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteTagsRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workSpacesErrorInvalidParameterValuesException,
      workSpacesErrorResourceNotFoundException,
    ],
  }) as const;

const deleteWorkspaceBundleOperation = () =>
  ({
    name: "DeleteWorkspaceBundle",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.DeleteWorkspaceBundle",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteWorkspaceBundleRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteWorkspaceBundleRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorInvalidParameterValuesException,
      workSpacesErrorResourceAssociatedException,
      workSpacesErrorResourceNotFoundException,
    ],
  }) as const;

const deleteWorkspaceImageOperation = () =>
  ({
    name: "DeleteWorkspaceImage",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.DeleteWorkspaceImage",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteWorkspaceImageRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteWorkspaceImageRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorInvalidResourceStateException,
      workSpacesErrorResourceAssociatedException,
    ],
  }) as const;

const deployWorkspaceApplicationsOperation = () =>
  ({
    name: "DeployWorkspaceApplications",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.DeployWorkspaceApplications",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeployWorkspaceApplicationsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeployWorkspaceApplicationsRequest,
    output: Schemas_DeployWorkspaceApplicationsResult,
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorIncompatibleApplicationsException,
      workSpacesErrorInvalidParameterValuesException,
      workSpacesErrorOperationNotSupportedException,
      workSpacesErrorResourceInUseException,
      workSpacesErrorResourceNotFoundException,
    ],
  }) as const;

const deregisterWorkspaceDirectoryOperation = () =>
  ({
    name: "DeregisterWorkspaceDirectory",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.DeregisterWorkspaceDirectory",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeregisterWorkspaceDirectoryRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeregisterWorkspaceDirectoryRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorInvalidParameterValuesException,
      workSpacesErrorInvalidResourceStateException,
      workSpacesErrorOperationNotSupportedException,
      workSpacesErrorResourceNotFoundException,
    ],
  }) as const;

const describeAccountOperation = () =>
  ({
    name: "DescribeAccount",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.DescribeAccount",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeAccountRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeAccountRequest,
    output: Schemas_DescribeAccountResult,
    errors: [workSpacesErrorAccessDeniedException],
  }) as const;

const describeAccountModificationsOperation = () =>
  ({
    name: "DescribeAccountModifications",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.DescribeAccountModifications",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeAccountModificationsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeAccountModificationsRequest,
    output: Schemas_DescribeAccountModificationsResult,
    errors: [workSpacesErrorAccessDeniedException],
  }) as const;

const describeApplicationAssociationsOperation = () =>
  ({
    name: "DescribeApplicationAssociations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.DescribeApplicationAssociations",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_DescribeApplicationAssociationsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeApplicationAssociationsRequest,
    output: Schemas_DescribeApplicationAssociationsResult,
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorInvalidParameterValuesException,
      workSpacesErrorOperationNotSupportedException,
      workSpacesErrorResourceNotFoundException,
    ],
  }) as const;

const describeApplicationsOperation = () =>
  ({
    name: "DescribeApplications",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.DescribeApplications",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_DescribeApplicationsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeApplicationsRequest,
    output: Schemas_DescribeApplicationsResult,
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorInvalidParameterValuesException,
      workSpacesErrorOperationNotSupportedException,
      workSpacesErrorResourceNotFoundException,
    ],
  }) as const;

const describeBundleAssociationsOperation = () =>
  ({
    name: "DescribeBundleAssociations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.DescribeBundleAssociations",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeBundleAssociationsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeBundleAssociationsRequest,
    output: Schemas_DescribeBundleAssociationsResult,
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorInvalidParameterValuesException,
      workSpacesErrorOperationNotSupportedException,
      workSpacesErrorResourceNotFoundException,
    ],
  }) as const;

const describeClientBrandingOperation = () =>
  ({
    name: "DescribeClientBranding",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.DescribeClientBranding",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeClientBrandingRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeClientBrandingRequest,
    output: Schemas_DescribeClientBrandingResult,
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorInvalidParameterValuesException,
      workSpacesErrorResourceNotFoundException,
    ],
  }) as const;

const describeClientPropertiesOperation = () =>
  ({
    name: "DescribeClientProperties",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.DescribeClientProperties",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeClientPropertiesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeClientPropertiesRequest,
    output: Schemas_DescribeClientPropertiesResult,
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorInvalidParameterValuesException,
      workSpacesErrorResourceNotFoundException,
    ],
  }) as const;

const describeConnectClientAddInsOperation = () =>
  ({
    name: "DescribeConnectClientAddIns",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.DescribeConnectClientAddIns",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeConnectClientAddInsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeConnectClientAddInsRequest,
    output: Schemas_DescribeConnectClientAddInsResult,
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorInvalidParameterValuesException,
      workSpacesErrorResourceNotFoundException,
    ],
  }) as const;

const describeConnectionAliasPermissionsOperation = () =>
  ({
    name: "DescribeConnectionAliasPermissions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.DescribeConnectionAliasPermissions",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeConnectionAliasPermissionsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeConnectionAliasPermissionsRequest,
    output: Schemas_DescribeConnectionAliasPermissionsResult,
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorInvalidParameterValuesException,
      workSpacesErrorOperationNotSupportedException,
      workSpacesErrorResourceNotFoundException,
    ],
  }) as const;

const describeConnectionAliasesOperation = () =>
  ({
    name: "DescribeConnectionAliases",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.DescribeConnectionAliases",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeConnectionAliasesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeConnectionAliasesRequest,
    output: Schemas_DescribeConnectionAliasesResult,
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorInvalidParameterValuesException,
      workSpacesErrorOperationNotSupportedException,
    ],
  }) as const;

const describeCustomWorkspaceImageImportOperation = () =>
  ({
    name: "DescribeCustomWorkspaceImageImport",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.DescribeCustomWorkspaceImageImport",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeCustomWorkspaceImageImportRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeCustomWorkspaceImageImportRequest,
    output: Schemas_DescribeCustomWorkspaceImageImportResult,
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorResourceNotFoundException,
    ],
  }) as const;

const describeImageAssociationsOperation = () =>
  ({
    name: "DescribeImageAssociations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.DescribeImageAssociations",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeImageAssociationsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeImageAssociationsRequest,
    output: Schemas_DescribeImageAssociationsResult,
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorInvalidParameterValuesException,
      workSpacesErrorOperationNotSupportedException,
      workSpacesErrorResourceNotFoundException,
    ],
  }) as const;

const describeIpGroupsOperation = () =>
  ({
    name: "DescribeIpGroups",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.DescribeIpGroups",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeIpGroupsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeIpGroupsRequest,
    output: Schemas_DescribeIpGroupsResult,
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorInvalidParameterValuesException,
    ],
  }) as const;

const describeTagsOperation = () =>
  ({
    name: "DescribeTags",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.DescribeTags",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeTagsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeTagsRequest,
    output: Schemas_DescribeTagsResult,
    errors: [workSpacesErrorResourceNotFoundException],
  }) as const;

const describeWorkspaceAssociationsOperation = () =>
  ({
    name: "DescribeWorkspaceAssociations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.DescribeWorkspaceAssociations",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeWorkspaceAssociationsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeWorkspaceAssociationsRequest,
    output: Schemas_DescribeWorkspaceAssociationsResult,
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorInvalidParameterValuesException,
      workSpacesErrorOperationNotSupportedException,
      workSpacesErrorResourceNotFoundException,
    ],
  }) as const;

const describeWorkspaceBundlesOperation = () =>
  ({
    name: "DescribeWorkspaceBundles",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.DescribeWorkspaceBundles",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_DescribeWorkspaceBundlesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeWorkspaceBundlesRequest,
    output: Schemas_DescribeWorkspaceBundlesResult,
    errors: [workSpacesErrorInvalidParameterValuesException],
  }) as const;

const describeWorkspaceDirectoriesOperation = () =>
  ({
    name: "DescribeWorkspaceDirectories",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.DescribeWorkspaceDirectories",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_DescribeWorkspaceDirectoriesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeWorkspaceDirectoriesRequest,
    output: Schemas_DescribeWorkspaceDirectoriesResult,
    errors: [workSpacesErrorInvalidParameterValuesException],
  }) as const;

const describeWorkspaceImagePermissionsOperation = () =>
  ({
    name: "DescribeWorkspaceImagePermissions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.DescribeWorkspaceImagePermissions",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeWorkspaceImagePermissionsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeWorkspaceImagePermissionsRequest,
    output: Schemas_DescribeWorkspaceImagePermissionsResult,
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorInvalidParameterValuesException,
      workSpacesErrorResourceNotFoundException,
    ],
  }) as const;

const describeWorkspaceImagesOperation = () =>
  ({
    name: "DescribeWorkspaceImages",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.DescribeWorkspaceImages",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeWorkspaceImagesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeWorkspaceImagesRequest,
    output: Schemas_DescribeWorkspaceImagesResult,
    errors: [workSpacesErrorAccessDeniedException],
  }) as const;

const describeWorkspaceSnapshotsOperation = () =>
  ({
    name: "DescribeWorkspaceSnapshots",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.DescribeWorkspaceSnapshots",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeWorkspaceSnapshotsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeWorkspaceSnapshotsRequest,
    output: Schemas_DescribeWorkspaceSnapshotsResult,
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorInvalidParameterValuesException,
      workSpacesErrorResourceNotFoundException,
    ],
  }) as const;

const describeWorkspacesOperation = () =>
  ({
    name: "DescribeWorkspaces",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.DescribeWorkspaces",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_DescribeWorkspacesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeWorkspacesRequest,
    output: Schemas_DescribeWorkspacesResult,
    errors: [
      workSpacesErrorInvalidParameterValuesException,
      workSpacesErrorResourceUnavailableException,
    ],
  }) as const;

const describeWorkspacesConnectionStatusOperation = () =>
  ({
    name: "DescribeWorkspacesConnectionStatus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.DescribeWorkspacesConnectionStatus",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeWorkspacesConnectionStatusRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeWorkspacesConnectionStatusRequest,
    output: Schemas_DescribeWorkspacesConnectionStatusResult,
    errors: [workSpacesErrorInvalidParameterValuesException],
  }) as const;

const describeWorkspacesPoolSessionsOperation = () =>
  ({
    name: "DescribeWorkspacesPoolSessions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.DescribeWorkspacesPoolSessions",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeWorkspacesPoolSessionsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeWorkspacesPoolSessionsRequest,
    output: Schemas_DescribeWorkspacesPoolSessionsResult,
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorInvalidParameterValuesException,
      workSpacesErrorResourceNotFoundException,
    ],
  }) as const;

const describeWorkspacesPoolsOperation = () =>
  ({
    name: "DescribeWorkspacesPools",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.DescribeWorkspacesPools",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeWorkspacesPoolsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeWorkspacesPoolsRequest,
    output: Schemas_DescribeWorkspacesPoolsResult,
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorInvalidParameterValuesException,
      workSpacesErrorResourceNotFoundException,
    ],
  }) as const;

const disassociateConnectionAliasOperation = () =>
  ({
    name: "DisassociateConnectionAlias",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.DisassociateConnectionAlias",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DisassociateConnectionAliasRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DisassociateConnectionAliasRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorInvalidParameterValuesException,
      workSpacesErrorInvalidResourceStateException,
      workSpacesErrorOperationNotSupportedException,
      workSpacesErrorResourceNotFoundException,
    ],
  }) as const;

const disassociateIpGroupsOperation = () =>
  ({
    name: "DisassociateIpGroups",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.DisassociateIpGroups",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DisassociateIpGroupsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DisassociateIpGroupsRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorInvalidParameterValuesException,
      workSpacesErrorInvalidResourceStateException,
      workSpacesErrorOperationNotSupportedException,
      workSpacesErrorResourceNotFoundException,
    ],
  }) as const;

const disassociateWorkspaceApplicationOperation = () =>
  ({
    name: "DisassociateWorkspaceApplication",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.DisassociateWorkspaceApplication",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DisassociateWorkspaceApplicationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DisassociateWorkspaceApplicationRequest,
    output: Schemas_DisassociateWorkspaceApplicationResult,
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorInvalidParameterValuesException,
      workSpacesErrorOperationNotSupportedException,
      workSpacesErrorResourceInUseException,
      workSpacesErrorResourceNotFoundException,
    ],
  }) as const;

const getAccountLinkOperation = () =>
  ({
    name: "GetAccountLink",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.GetAccountLink",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetAccountLinkRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetAccountLinkRequest,
    output: Schemas_GetAccountLinkResult,
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorInternalServerException,
      workSpacesErrorResourceNotFoundException,
      workSpacesErrorValidationException,
    ],
  }) as const;

const importClientBrandingOperation = () =>
  ({
    name: "ImportClientBranding",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.ImportClientBranding",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ImportClientBrandingRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ImportClientBrandingRequest,
    output: Schemas_ImportClientBrandingResult,
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorInvalidParameterValuesException,
      workSpacesErrorResourceLimitExceededException,
      workSpacesErrorResourceNotFoundException,
    ],
  }) as const;

const importCustomWorkspaceImageOperation = () =>
  ({
    name: "ImportCustomWorkspaceImage",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.ImportCustomWorkspaceImage",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ImportCustomWorkspaceImageRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ImportCustomWorkspaceImageRequest,
    output: Schemas_ImportCustomWorkspaceImageResult,
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorInvalidParameterValuesException,
      workSpacesErrorOperationNotSupportedException,
      workSpacesErrorResourceAlreadyExistsException,
      workSpacesErrorResourceLimitExceededException,
      workSpacesErrorResourceNotFoundException,
    ],
  }) as const;

const importWorkspaceImageOperation = () =>
  ({
    name: "ImportWorkspaceImage",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.ImportWorkspaceImage",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ImportWorkspaceImageRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ImportWorkspaceImageRequest,
    output: Schemas_ImportWorkspaceImageResult,
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorInvalidParameterValuesException,
      workSpacesErrorOperationNotSupportedException,
      workSpacesErrorResourceAlreadyExistsException,
      workSpacesErrorResourceLimitExceededException,
      workSpacesErrorResourceNotFoundException,
    ],
  }) as const;

const listAccountLinksOperation = () =>
  ({
    name: "ListAccountLinks",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.ListAccountLinks",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListAccountLinksRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListAccountLinksRequest,
    output: Schemas_ListAccountLinksResult,
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorInternalServerException,
      workSpacesErrorValidationException,
    ],
  }) as const;

const listAvailableManagementCidrRangesOperation = () =>
  ({
    name: "ListAvailableManagementCidrRanges",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.ListAvailableManagementCidrRanges",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListAvailableManagementCidrRangesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListAvailableManagementCidrRangesRequest,
    output: Schemas_ListAvailableManagementCidrRangesResult,
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorInvalidParameterValuesException,
    ],
  }) as const;

const migrateWorkspaceOperation = () =>
  ({
    name: "MigrateWorkspace",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.MigrateWorkspace",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_MigrateWorkspaceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_MigrateWorkspaceRequest,
    output: Schemas_MigrateWorkspaceResult,
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorInvalidParameterValuesException,
      workSpacesErrorOperationInProgressException,
      workSpacesErrorOperationNotSupportedException,
      workSpacesErrorResourceNotFoundException,
      workSpacesErrorResourceUnavailableException,
    ],
  }) as const;

const modifyAccountOperation = () =>
  ({
    name: "ModifyAccount",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.ModifyAccount",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ModifyAccountRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ModifyAccountRequest,
    output: Schemas_ModifyAccountResult,
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorInvalidParameterValuesException,
      workSpacesErrorInvalidResourceStateException,
      workSpacesErrorResourceNotFoundException,
      workSpacesErrorResourceUnavailableException,
    ],
  }) as const;

const modifyCertificateBasedAuthPropertiesOperation = () =>
  ({
    name: "ModifyCertificateBasedAuthProperties",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.ModifyCertificateBasedAuthProperties",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ModifyCertificateBasedAuthPropertiesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ModifyCertificateBasedAuthPropertiesRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorInvalidParameterValuesException,
      workSpacesErrorOperationNotSupportedException,
      workSpacesErrorResourceNotFoundException,
    ],
  }) as const;

const modifyClientPropertiesOperation = () =>
  ({
    name: "ModifyClientProperties",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.ModifyClientProperties",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ModifyClientPropertiesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ModifyClientPropertiesRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorInvalidParameterValuesException,
      workSpacesErrorOperationNotSupportedException,
      workSpacesErrorResourceNotFoundException,
    ],
  }) as const;

const modifyEndpointEncryptionModeOperation = () =>
  ({
    name: "ModifyEndpointEncryptionMode",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.ModifyEndpointEncryptionMode",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ModifyEndpointEncryptionModeRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ModifyEndpointEncryptionModeRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorOperationNotSupportedException,
      workSpacesErrorResourceNotFoundException,
    ],
  }) as const;

const modifySamlPropertiesOperation = () =>
  ({
    name: "ModifySamlProperties",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.ModifySamlProperties",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ModifySamlPropertiesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ModifySamlPropertiesRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorInvalidParameterValuesException,
      workSpacesErrorOperationNotSupportedException,
      workSpacesErrorResourceNotFoundException,
    ],
  }) as const;

const modifySelfservicePermissionsOperation = () =>
  ({
    name: "ModifySelfservicePermissions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.ModifySelfservicePermissions",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ModifySelfservicePermissionsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ModifySelfservicePermissionsRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorInvalidParameterValuesException,
      workSpacesErrorOperationNotSupportedException,
      workSpacesErrorResourceNotFoundException,
    ],
  }) as const;

const modifyStreamingPropertiesOperation = () =>
  ({
    name: "ModifyStreamingProperties",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.ModifyStreamingProperties",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ModifyStreamingPropertiesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ModifyStreamingPropertiesRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorInvalidParameterValuesException,
      workSpacesErrorOperationNotSupportedException,
      workSpacesErrorResourceNotFoundException,
    ],
  }) as const;

const modifyWorkspaceAccessPropertiesOperation = () =>
  ({
    name: "ModifyWorkspaceAccessProperties",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.ModifyWorkspaceAccessProperties",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ModifyWorkspaceAccessPropertiesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ModifyWorkspaceAccessPropertiesRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorInvalidParameterCombinationException,
      workSpacesErrorInvalidParameterValuesException,
      workSpacesErrorOperationNotSupportedException,
      workSpacesErrorResourceNotFoundException,
    ],
  }) as const;

const modifyWorkspaceCreationPropertiesOperation = () =>
  ({
    name: "ModifyWorkspaceCreationProperties",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.ModifyWorkspaceCreationProperties",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ModifyWorkspaceCreationPropertiesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ModifyWorkspaceCreationPropertiesRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorInvalidParameterValuesException,
      workSpacesErrorOperationNotSupportedException,
      workSpacesErrorResourceNotFoundException,
    ],
  }) as const;

const modifyWorkspacePropertiesOperation = () =>
  ({
    name: "ModifyWorkspaceProperties",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.ModifyWorkspaceProperties",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ModifyWorkspacePropertiesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ModifyWorkspacePropertiesRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorInvalidParameterValuesException,
      workSpacesErrorInvalidResourceStateException,
      workSpacesErrorOperationInProgressException,
      workSpacesErrorResourceNotFoundException,
      workSpacesErrorResourceUnavailableException,
      workSpacesErrorUnsupportedWorkspaceConfigurationException,
    ],
  }) as const;

const modifyWorkspaceStateOperation = () =>
  ({
    name: "ModifyWorkspaceState",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.ModifyWorkspaceState",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ModifyWorkspaceStateRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ModifyWorkspaceStateRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workSpacesErrorInvalidParameterValuesException,
      workSpacesErrorInvalidResourceStateException,
      workSpacesErrorOperationNotSupportedException,
      workSpacesErrorResourceNotFoundException,
    ],
  }) as const;

const rebootWorkspacesOperation = () =>
  ({
    name: "RebootWorkspaces",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.RebootWorkspaces",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_RebootWorkspacesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_RebootWorkspacesRequest,
    output: Schemas_RebootWorkspacesResult,
    errors: [workSpacesErrorOperationNotSupportedException],
  }) as const;

const rebuildWorkspacesOperation = () =>
  ({
    name: "RebuildWorkspaces",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.RebuildWorkspaces",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_RebuildWorkspacesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_RebuildWorkspacesRequest,
    output: Schemas_RebuildWorkspacesResult,
    errors: [workSpacesErrorOperationNotSupportedException],
  }) as const;

const registerWorkspaceDirectoryOperation = () =>
  ({
    name: "RegisterWorkspaceDirectory",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.RegisterWorkspaceDirectory",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_RegisterWorkspaceDirectoryRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_RegisterWorkspaceDirectoryRequest,
    output: Schemas_RegisterWorkspaceDirectoryResult,
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorInvalidParameterValuesException,
      workSpacesErrorInvalidResourceStateException,
      workSpacesErrorOperationNotSupportedException,
      workSpacesErrorResourceAlreadyExistsException,
      workSpacesErrorResourceLimitExceededException,
      workSpacesErrorResourceNotFoundException,
      workSpacesErrorUnsupportedNetworkConfigurationException,
      workSpacesErrorWorkspacesDefaultRoleNotFoundException,
    ],
  }) as const;

const rejectAccountLinkInvitationOperation = () =>
  ({
    name: "RejectAccountLinkInvitation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.RejectAccountLinkInvitation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_RejectAccountLinkInvitationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_RejectAccountLinkInvitationRequest,
    output: Schemas_RejectAccountLinkInvitationResult,
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorConflictException,
      workSpacesErrorInternalServerException,
      workSpacesErrorResourceNotFoundException,
      workSpacesErrorValidationException,
    ],
  }) as const;

const restoreWorkspaceOperation = () =>
  ({
    name: "RestoreWorkspace",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.RestoreWorkspace",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_RestoreWorkspaceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_RestoreWorkspaceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorInvalidParameterValuesException,
      workSpacesErrorOperationNotSupportedException,
      workSpacesErrorResourceNotFoundException,
    ],
  }) as const;

const revokeIpRulesOperation = () =>
  ({
    name: "RevokeIpRules",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.RevokeIpRules",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_RevokeIpRulesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_RevokeIpRulesRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorInvalidParameterValuesException,
      workSpacesErrorInvalidResourceStateException,
      workSpacesErrorResourceNotFoundException,
    ],
  }) as const;

const startWorkspacesOperation = () =>
  ({
    name: "StartWorkspaces",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.StartWorkspaces",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StartWorkspacesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartWorkspacesRequest,
    output: Schemas_StartWorkspacesResult,
    errors: [],
  }) as const;

const startWorkspacesPoolOperation = () =>
  ({
    name: "StartWorkspacesPool",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.StartWorkspacesPool",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StartWorkspacesPoolRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartWorkspacesPoolRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorInvalidParameterValuesException,
      workSpacesErrorInvalidResourceStateException,
      workSpacesErrorOperationInProgressException,
      workSpacesErrorOperationNotSupportedException,
      workSpacesErrorResourceLimitExceededException,
      workSpacesErrorResourceNotFoundException,
    ],
  }) as const;

const stopWorkspacesOperation = () =>
  ({
    name: "StopWorkspaces",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.StopWorkspaces",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StopWorkspacesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StopWorkspacesRequest,
    output: Schemas_StopWorkspacesResult,
    errors: [],
  }) as const;

const stopWorkspacesPoolOperation = () =>
  ({
    name: "StopWorkspacesPool",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.StopWorkspacesPool",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StopWorkspacesPoolRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StopWorkspacesPoolRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorInvalidParameterValuesException,
      workSpacesErrorInvalidResourceStateException,
      workSpacesErrorOperationInProgressException,
      workSpacesErrorResourceNotFoundException,
    ],
  }) as const;

const terminateWorkspacesOperation = () =>
  ({
    name: "TerminateWorkspaces",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.TerminateWorkspaces",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_TerminateWorkspacesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_TerminateWorkspacesRequest,
    output: Schemas_TerminateWorkspacesResult,
    errors: [],
  }) as const;

const terminateWorkspacesPoolOperation = () =>
  ({
    name: "TerminateWorkspacesPool",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.TerminateWorkspacesPool",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_TerminateWorkspacesPoolRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_TerminateWorkspacesPoolRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorInvalidParameterValuesException,
      workSpacesErrorInvalidResourceStateException,
      workSpacesErrorOperationInProgressException,
      workSpacesErrorResourceNotFoundException,
    ],
  }) as const;

const terminateWorkspacesPoolSessionOperation = () =>
  ({
    name: "TerminateWorkspacesPoolSession",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.TerminateWorkspacesPoolSession",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_TerminateWorkspacesPoolSessionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_TerminateWorkspacesPoolSessionRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorInvalidParameterValuesException,
      workSpacesErrorOperationInProgressException,
      workSpacesErrorOperationNotSupportedException,
      workSpacesErrorResourceNotFoundException,
    ],
  }) as const;

const updateConnectClientAddInOperation = () =>
  ({
    name: "UpdateConnectClientAddIn",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.UpdateConnectClientAddIn",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateConnectClientAddInRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateConnectClientAddInRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorInvalidParameterValuesException,
      workSpacesErrorResourceNotFoundException,
    ],
  }) as const;

const updateConnectionAliasPermissionOperation = () =>
  ({
    name: "UpdateConnectionAliasPermission",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.UpdateConnectionAliasPermission",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateConnectionAliasPermissionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateConnectionAliasPermissionRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorInvalidParameterValuesException,
      workSpacesErrorInvalidResourceStateException,
      workSpacesErrorOperationNotSupportedException,
      workSpacesErrorResourceAssociatedException,
      workSpacesErrorResourceLimitExceededException,
      workSpacesErrorResourceNotFoundException,
    ],
  }) as const;

const updateRulesOfIpGroupOperation = () =>
  ({
    name: "UpdateRulesOfIpGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.UpdateRulesOfIpGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateRulesOfIpGroupRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateRulesOfIpGroupRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorInvalidParameterValuesException,
      workSpacesErrorInvalidResourceStateException,
      workSpacesErrorResourceLimitExceededException,
      workSpacesErrorResourceNotFoundException,
    ],
  }) as const;

const updateWorkspaceBundleOperation = () =>
  ({
    name: "UpdateWorkspaceBundle",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.UpdateWorkspaceBundle",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateWorkspaceBundleRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateWorkspaceBundleRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorInvalidParameterValuesException,
      workSpacesErrorOperationNotSupportedException,
      workSpacesErrorResourceNotFoundException,
      workSpacesErrorResourceUnavailableException,
    ],
  }) as const;

const updateWorkspaceImagePermissionOperation = () =>
  ({
    name: "UpdateWorkspaceImagePermission",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.UpdateWorkspaceImagePermission",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateWorkspaceImagePermissionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateWorkspaceImagePermissionRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorInvalidParameterValuesException,
      workSpacesErrorOperationNotSupportedException,
      workSpacesErrorResourceNotFoundException,
      workSpacesErrorResourceUnavailableException,
    ],
  }) as const;

const updateWorkspacesPoolOperation = () =>
  ({
    name: "UpdateWorkspacesPool",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.UpdateWorkspacesPool",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateWorkspacesPoolRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateWorkspacesPoolRequest,
    output: Schemas_UpdateWorkspacesPoolResult,
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorInvalidParameterValuesException,
      workSpacesErrorInvalidResourceStateException,
      workSpacesErrorOperationInProgressException,
      workSpacesErrorOperationNotSupportedException,
      workSpacesErrorResourceLimitExceededException,
      workSpacesErrorResourceNotFoundException,
    ],
  }) as const;

/** Accepts the account link invitation. */
export const makeAcceptAccountLinkInvitation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(
      acceptAccountLinkInvitationOperation(),
    ),
  );

/** Associates the specified connection alias with the specified directory to enable cross-Region redirection. For more information, see Cross-Region Redirection for Amazon WorkSpaces. */
export const makeAssociateConnectionAlias = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(associateConnectionAliasOperation()),
  );

/** Associates the specified IP access control group with the specified directory. Success means AWS accepted the request. */
export const makeAssociateIpGroups = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(associateIpGroupsOperation()),
  );

/** Associates the specified application to the specified WorkSpace. */
export const makeAssociateWorkspaceApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(
      associateWorkspaceApplicationOperation(),
    ),
  );

/** Adds one or more rules to the specified IP access control group. Success means AWS accepted the request. */
export const makeAuthorizeIpRules = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(authorizeIpRulesOperation()),
  );

/** Copies the specified image from the specified Region to the current Region. For more information about copying images, see Copy a Custom WorkSpaces Image. */
export const makeCopyWorkspaceImage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(copyWorkspaceImageOperation()),
  );

/** Creates the account link invitation. */
export const makeCreateAccountLinkInvitation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(
      createAccountLinkInvitationOperation(),
    ),
  );

/** Creates a client-add-in for Connect Customer within a directory. You can create only one Connect Customer client add-in within a directory. */
export const makeCreateConnectClientAddIn = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(createConnectClientAddInOperation()),
  );

/** Creates the specified connection alias for use with cross-Region redirection. For more information, see Cross-Region Redirection for Amazon WorkSpaces. */
export const makeCreateConnectionAlias = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(createConnectionAliasOperation()),
  );

/** Creates an IP access control group. */
export const makeCreateIpGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(createIpGroupOperation()),
  );

/** Creates a standby WorkSpace in a secondary Region. */
export const makeCreateStandbyWorkspaces = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(createStandbyWorkspacesOperation()),
  );

/** Creates the specified tags for the specified WorkSpaces resource. Success means AWS accepted the request. */
export const makeCreateTags = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(createTagsOperation()),
  );

/** Creates a new updated WorkSpace image based on the specified source image. The new updated WorkSpace image has the latest drivers and other updates required by the Amazon WorkSpaces components. */
export const makeCreateUpdatedWorkspaceImage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(
      createUpdatedWorkspaceImageOperation(),
    ),
  );

/** Creates the specified WorkSpace bundle. For more information about creating WorkSpace bundles, see Create a Custom WorkSpaces Image and Bundle. */
export const makeCreateWorkspaceBundle = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(createWorkspaceBundleOperation()),
  );

/** Creates a new WorkSpace image from an existing WorkSpace. */
export const makeCreateWorkspaceImage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(createWorkspaceImageOperation()),
  );

/** Creates one or more WorkSpaces. */
export const makeCreateWorkspaces = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(createWorkspacesOperation()),
  );

/** End of support notice: On December 31, 2027, Amazon Web Services will end support for Amazon WorkSpaces Pools. After December 31, 2027, you will no longer be able to access the Amazon WorkSpaces Pools console or Amazon WorkSpaces Pools resources. For more information, see Amazon WorkSpaces Pools end of support. */
export const makeCreateWorkspacesPool = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(createWorkspacesPoolOperation()),
  );

/** Deletes the account link invitation. */
export const makeDeleteAccountLinkInvitation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(
      deleteAccountLinkInvitationOperation(),
    ),
  );

/** Deletes customized client branding. Client branding allows you to customize your WorkSpace's client login portal. You can tailor your login portal company logo, the support email address, support link, link to reset password, and a custom message for users trying to sign in. Success means AWS accepted the request. */
export const makeDeleteClientBranding = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(deleteClientBrandingOperation()),
  );

/** Deletes a client-add-in for Connect Customer that is configured within a directory. Success means AWS accepted the request. */
export const makeDeleteConnectClientAddIn = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(deleteConnectClientAddInOperation()),
  );

/** Deletes the specified connection alias. For more information, see Cross-Region Redirection for Amazon WorkSpaces. Success means AWS accepted the request. */
export const makeDeleteConnectionAlias = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(deleteConnectionAliasOperation()),
  );

/** Deletes the specified IP access control group. Success means AWS accepted the request. */
export const makeDeleteIpGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(deleteIpGroupOperation()),
  );

/** Deletes the specified tags from the specified WorkSpaces resource. Success means AWS accepted the request. */
export const makeDeleteTags = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(deleteTagsOperation()),
  );

/** Deletes the specified WorkSpace bundle. For more information about deleting WorkSpace bundles, see Delete a Custom WorkSpaces Bundle or Image. Success means AWS accepted the request. */
export const makeDeleteWorkspaceBundle = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(deleteWorkspaceBundleOperation()),
  );

/** Deletes the specified image from your account. To delete an image, you must first delete any bundles that are associated with the image and unshare the image if it is shared with other accounts. Success means AWS accepted the request. */
export const makeDeleteWorkspaceImage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(deleteWorkspaceImageOperation()),
  );

/** Deploys associated applications to the specified WorkSpace */
export const makeDeployWorkspaceApplications = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(
      deployWorkspaceApplicationsOperation(),
    ),
  );

/** Deregisters the specified directory. This operation is asynchronous and returns before the WorkSpace directory is deregistered. If any WorkSpaces are registered to this directory, you must remove them before you can deregister the directory. Success means AWS accepted the request. */
export const makeDeregisterWorkspaceDirectory = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(
      deregisterWorkspaceDirectoryOperation(),
    ),
  );

/** Retrieves a list that describes the configuration of Bring Your Own License (BYOL) for the specified account. */
export const makeDescribeAccount = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(describeAccountOperation()),
  );

/** Retrieves a list that describes modifications to the configuration of Bring Your Own License (BYOL) for the specified account. */
export const makeDescribeAccountModifications = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(
      describeAccountModificationsOperation(),
    ),
  );

/** Describes the associations between the application and the specified associated resources. This call returns one page. Use describeApplicationAssociationsPages to read subsequent pages. */
export const makeDescribeApplicationAssociations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(
      describeApplicationAssociationsOperation(),
    ),
  );

/** Describes the specified applications by filtering based on their compute types, license availability, operating systems, and owners. This call returns one page. Use describeApplicationsPages to read subsequent pages. */
export const makeDescribeApplications = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(describeApplicationsOperation()),
  );

/** Describes the associations between the applications and the specified bundle. */
export const makeDescribeBundleAssociations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(describeBundleAssociationsOperation()),
  );

/** Describes the specified client branding. Client branding allows you to customize the log in page of various device types for your users. You can add your company logo, the support email address, support link, link to reset password, and a custom message for users trying to sign in. */
export const makeDescribeClientBranding = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(describeClientBrandingOperation()),
  );

/** Retrieves a list that describes one or more specified Amazon WorkSpaces clients. */
export const makeDescribeClientProperties = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(describeClientPropertiesOperation()),
  );

/** Retrieves a list of Connect Customer client add-ins that have been created. */
export const makeDescribeConnectClientAddIns = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(
      describeConnectClientAddInsOperation(),
    ),
  );

/** Describes the permissions that the owner of a connection alias has granted to another Amazon Web Services account for the specified connection alias. For more information, see Cross-Region Redirection for Amazon WorkSpaces. */
export const makeDescribeConnectionAliasPermissions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(
      describeConnectionAliasPermissionsOperation(),
    ),
  );

/** Retrieves a list that describes the connection aliases used for cross-Region redirection. For more information, see Cross-Region Redirection for Amazon WorkSpaces. */
export const makeDescribeConnectionAliases = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(describeConnectionAliasesOperation()),
  );

/** Retrieves information about a WorkSpace BYOL image being imported via ImportCustomWorkspaceImage. */
export const makeDescribeCustomWorkspaceImageImport = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(
      describeCustomWorkspaceImageImportOperation(),
    ),
  );

/** Describes the associations between the applications and the specified image. */
export const makeDescribeImageAssociations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(describeImageAssociationsOperation()),
  );

/** Describes one or more of your IP access control groups. */
export const makeDescribeIpGroups = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(describeIpGroupsOperation()),
  );

/** Describes the specified tags for the specified WorkSpaces resource. */
export const makeDescribeTags = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(describeTagsOperation()),
  );

/** Describes the associations betweens applications and the specified WorkSpace. */
export const makeDescribeWorkspaceAssociations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(
      describeWorkspaceAssociationsOperation(),
    ),
  );

/** Retrieves a list that describes the available WorkSpace bundles. This call returns one page. Use describeWorkspaceBundlesPages to read subsequent pages. */
export const makeDescribeWorkspaceBundles = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(describeWorkspaceBundlesOperation()),
  );

/** Describes the available directories that are registered with Amazon WorkSpaces. This call returns one page. Use describeWorkspaceDirectoriesPages to read subsequent pages. */
export const makeDescribeWorkspaceDirectories = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(
      describeWorkspaceDirectoriesOperation(),
    ),
  );

/** Describes the permissions that the owner of an image has granted to other Amazon Web Services accounts for an image. */
export const makeDescribeWorkspaceImagePermissions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(
      describeWorkspaceImagePermissionsOperation(),
    ),
  );

/** Retrieves a list that describes one or more specified images, if the image identifiers are provided. Otherwise, all images in the account are described. */
export const makeDescribeWorkspaceImages = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(describeWorkspaceImagesOperation()),
  );

/** Describes the snapshots for the specified WorkSpace. */
export const makeDescribeWorkspaceSnapshots = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(describeWorkspaceSnapshotsOperation()),
  );

/** Describes the specified WorkSpaces. This call returns one page. Use describeWorkspacesPages to read subsequent pages. */
export const makeDescribeWorkspaces = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(describeWorkspacesOperation()),
  );

/** Describes the connection status of the specified WorkSpaces. */
export const makeDescribeWorkspacesConnectionStatus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(
      describeWorkspacesConnectionStatusOperation(),
    ),
  );

/** End of support notice: On December 31, 2027, Amazon Web Services will end support for Amazon WorkSpaces Pools. After December 31, 2027, you will no longer be able to access the Amazon WorkSpaces Pools console or Amazon WorkSpaces Pools resources. For more information, see Amazon WorkSpaces Pools end of support. */
export const makeDescribeWorkspacesPoolSessions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(
      describeWorkspacesPoolSessionsOperation(),
    ),
  );

/** End of support notice: On December 31, 2027, Amazon Web Services will end support for Amazon WorkSpaces Pools. After December 31, 2027, you will no longer be able to access the Amazon WorkSpaces Pools console or Amazon WorkSpaces Pools resources. For more information, see Amazon WorkSpaces Pools end of support. */
export const makeDescribeWorkspacesPools = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(describeWorkspacesPoolsOperation()),
  );

/** Disassociates a connection alias from a directory. Disassociating a connection alias disables cross-Region redirection between two directories in different Regions. For more information, see Cross-Region Redirection for Amazon WorkSpaces. Success means AWS accepted the request. */
export const makeDisassociateConnectionAlias = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(
      disassociateConnectionAliasOperation(),
    ),
  );

/** Disassociates the specified IP access control group from the specified directory. Success means AWS accepted the request. */
export const makeDisassociateIpGroups = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(disassociateIpGroupsOperation()),
  );

/** Disassociates the specified application from a WorkSpace. */
export const makeDisassociateWorkspaceApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(
      disassociateWorkspaceApplicationOperation(),
    ),
  );

/** Retrieves account link information. */
export const makeGetAccountLink = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(getAccountLinkOperation()),
  );

/** Imports client branding. Client branding allows you to customize your WorkSpace's client login portal. You can tailor your login portal company logo, the support email address, support link, link to reset password, and a custom message for users trying to sign in. */
export const makeImportClientBranding = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(importClientBrandingOperation()),
  );

/** Imports the specified Windows 10 or 11 Bring Your Own License (BYOL) image into Amazon WorkSpaces using EC2 Image Builder. The image must be an already licensed image that is in your Amazon Web Services account, and you must own the image. For more information about creating BYOL images, see Bring Your Own Windows Desktop Licenses. */
export const makeImportCustomWorkspaceImage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(importCustomWorkspaceImageOperation()),
  );

/** Imports the specified Windows 10 or 11 Bring Your Own License (BYOL) image into Amazon WorkSpaces. The image must be an already licensed Amazon EC2 image that is in your Amazon Web Services account, and you must own the image. For more information about creating BYOL images, see Bring Your Own Windows Desktop Licenses. */
export const makeImportWorkspaceImage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(importWorkspaceImageOperation()),
  );

/** Lists all account links. This call returns one page. Use listAccountLinksPages to read subsequent pages. */
export const makeListAccountLinks = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(listAccountLinksOperation()),
  );

/** Retrieves a list of IP address ranges, specified as IPv4 CIDR blocks, that you can use for the network management interface when you enable Bring Your Own License (BYOL). */
export const makeListAvailableManagementCidrRanges = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(
      listAvailableManagementCidrRangesOperation(),
    ),
  );

/** Migrates a WorkSpace from one operating system or bundle type to another, while retaining the data on the user volume. */
export const makeMigrateWorkspace = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(migrateWorkspaceOperation()),
  );

/** Modifies the configuration of Bring Your Own License (BYOL) for the specified account. */
export const makeModifyAccount = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(modifyAccountOperation()),
  );

/** Modifies the properties of the certificate-based authentication you want to use with your WorkSpaces. Success means AWS accepted the request. */
export const makeModifyCertificateBasedAuthProperties = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(
      modifyCertificateBasedAuthPropertiesOperation(),
    ),
  );

/** Modifies the properties of the specified Amazon WorkSpaces clients. Success means AWS accepted the request. */
export const makeModifyClientProperties = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(modifyClientPropertiesOperation()),
  );

/** Modifies the endpoint encryption mode that allows you to configure the specified directory between Standard TLS and FIPS 140-2 validated mode. Success means AWS accepted the request. */
export const makeModifyEndpointEncryptionMode = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(
      modifyEndpointEncryptionModeOperation(),
    ),
  );

/** Modifies multiple properties related to SAML 2.0 authentication, including the enablement status, user access URL, and relay state parameter name that are used for configuring federation with an SAML 2.0 identity provider. Success means AWS accepted the request. */
export const makeModifySamlProperties = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(modifySamlPropertiesOperation()),
  );

/** Modifies the self-service WorkSpace management capabilities for your users. For more information, see Enable Self-Service WorkSpace Management Capabilities for Your Users. Success means AWS accepted the request. */
export const makeModifySelfservicePermissions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(
      modifySelfservicePermissionsOperation(),
    ),
  );

/** Modifies the specified streaming properties. Success means AWS accepted the request. */
export const makeModifyStreamingProperties = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(modifyStreamingPropertiesOperation()),
  );

/** Specifies which devices and operating systems users can use to access their WorkSpaces. For more information, see Control Device Access. Success means AWS accepted the request. */
export const makeModifyWorkspaceAccessProperties = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(
      modifyWorkspaceAccessPropertiesOperation(),
    ),
  );

/** Modify the default properties used to create WorkSpaces. Success means AWS accepted the request. */
export const makeModifyWorkspaceCreationProperties = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(
      modifyWorkspaceCreationPropertiesOperation(),
    ),
  );

/** Modifies the specified WorkSpace properties. For important information about how to modify the size of the root and user volumes, see Modify a WorkSpace. Success means AWS accepted the request. */
export const makeModifyWorkspaceProperties = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(modifyWorkspacePropertiesOperation()),
  );

/** Sets the state of the specified WorkSpace. Success means AWS accepted the request. */
export const makeModifyWorkspaceState = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(modifyWorkspaceStateOperation()),
  );

/** Reboots the specified WorkSpaces. */
export const makeRebootWorkspaces = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(rebootWorkspacesOperation()),
  );

/** Rebuilds the specified WorkSpace. */
export const makeRebuildWorkspaces = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(rebuildWorkspacesOperation()),
  );

/** Registers the specified directory. This operation is asynchronous and returns before the WorkSpace directory is registered. If this is the first time you are registering a directory, you will need to create the workspaces_DefaultRole role before you can register a directory. For more information, see Creating the workspaces_DefaultRole Role. */
export const makeRegisterWorkspaceDirectory = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(registerWorkspaceDirectoryOperation()),
  );

/** Rejects the account link invitation. */
export const makeRejectAccountLinkInvitation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(
      rejectAccountLinkInvitationOperation(),
    ),
  );

/** Restores the specified WorkSpace to its last known healthy state. Success means AWS accepted the request. */
export const makeRestoreWorkspace = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(restoreWorkspaceOperation()),
  );

/** Removes one or more rules from the specified IP access control group. Success means AWS accepted the request. */
export const makeRevokeIpRules = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(revokeIpRulesOperation()),
  );

/** Starts the specified WorkSpaces. */
export const makeStartWorkspaces = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(startWorkspacesOperation()),
  );

/** End of support notice: On December 31, 2027, Amazon Web Services will end support for Amazon WorkSpaces Pools. After December 31, 2027, you will no longer be able to access the Amazon WorkSpaces Pools console or Amazon WorkSpaces Pools resources. For more information, see Amazon WorkSpaces Pools end of support. Success means AWS accepted the request. */
export const makeStartWorkspacesPool = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(startWorkspacesPoolOperation()),
  );

/** Stops the specified WorkSpaces. */
export const makeStopWorkspaces = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(stopWorkspacesOperation()),
  );

/** End of support notice: On December 31, 2027, Amazon Web Services will end support for Amazon WorkSpaces Pools. After December 31, 2027, you will no longer be able to access the Amazon WorkSpaces Pools console or Amazon WorkSpaces Pools resources. For more information, see Amazon WorkSpaces Pools end of support. Success means AWS accepted the request. */
export const makeStopWorkspacesPool = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(stopWorkspacesPoolOperation()),
  );

/** Terminates the specified WorkSpaces. */
export const makeTerminateWorkspaces = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(terminateWorkspacesOperation()),
  );

/** End of support notice: On December 31, 2027, Amazon Web Services will end support for Amazon WorkSpaces Pools. After December 31, 2027, you will no longer be able to access the Amazon WorkSpaces Pools console or Amazon WorkSpaces Pools resources. For more information, see Amazon WorkSpaces Pools end of support. Success means AWS accepted the request. */
export const makeTerminateWorkspacesPool = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(terminateWorkspacesPoolOperation()),
  );

/** End of support notice: On December 31, 2027, Amazon Web Services will end support for Amazon WorkSpaces Pools. After December 31, 2027, you will no longer be able to access the Amazon WorkSpaces Pools console or Amazon WorkSpaces Pools resources. For more information, see Amazon WorkSpaces Pools end of support. Success means AWS accepted the request. */
export const makeTerminateWorkspacesPoolSession = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(
      terminateWorkspacesPoolSessionOperation(),
    ),
  );

/** Updates a Connect Customer client add-in. Use this action to update the name and endpoint URL of a Connect Customer client add-in. Success means AWS accepted the request. */
export const makeUpdateConnectClientAddIn = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(updateConnectClientAddInOperation()),
  );

/** Shares or unshares a connection alias with one account by specifying whether that account has permission to associate the connection alias with a directory. If the association permission is granted, the connection alias is shared with that account. If the association permission is revoked, the connection alias is unshared with the account. For more information, see Cross-Region Redirection for Amazon WorkSpaces. Success means AWS accepted the request. */
export const makeUpdateConnectionAliasPermission = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(
      updateConnectionAliasPermissionOperation(),
    ),
  );

/** Replaces the current rules of the specified IP access control group with the specified rules. Success means AWS accepted the request. */
export const makeUpdateRulesOfIpGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(updateRulesOfIpGroupOperation()),
  );

/** Updates a WorkSpace bundle with a new image. For more information about updating WorkSpace bundles, see Update a Custom WorkSpaces Bundle. Success means AWS accepted the request. */
export const makeUpdateWorkspaceBundle = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(updateWorkspaceBundleOperation()),
  );

/** Shares or unshares an image with one account in the same Amazon Web Services Region by specifying whether that account has permission to copy the image. If the copy image permission is granted, the image is shared with that account. If the copy image permission is revoked, the image is unshared with the account. Success means AWS accepted the request. */
export const makeUpdateWorkspaceImagePermission = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(
      updateWorkspaceImagePermissionOperation(),
    ),
  );

/** End of support notice: On December 31, 2027, Amazon Web Services will end support for Amazon WorkSpaces Pools. After December 31, 2027, you will no longer be able to access the Amazon WorkSpaces Pools console or Amazon WorkSpaces Pools resources. For more information, see Amazon WorkSpaces Pools end of support. */
export const makeUpdateWorkspacesPool = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(updateWorkspacesPoolOperation()),
  );

/** The makeWorkSpacesClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeWorkSpacesClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(workSpacesService);
    const bindOperationPages = aws.bindOperationPages(workSpacesService);
    const describeApplicationAssociationsOperationDefinition =
      describeApplicationAssociationsOperation();
    const describeApplicationsOperationDefinition =
      describeApplicationsOperation();
    const describeWorkspaceBundlesOperationDefinition =
      describeWorkspaceBundlesOperation();
    const describeWorkspaceDirectoriesOperationDefinition =
      describeWorkspaceDirectoriesOperation();
    const describeWorkspacesOperationDefinition = describeWorkspacesOperation();
    const listAccountLinksOperationDefinition = listAccountLinksOperation();
    return {
      /** Accepts the account link invitation. */
      acceptAccountLinkInvitation: bindOperation(
        acceptAccountLinkInvitationOperation(),
      ),
      /** Associates the specified connection alias with the specified directory to enable cross-Region redirection. For more information, see Cross-Region Redirection for Amazon WorkSpaces. */
      associateConnectionAlias: bindOperation(
        associateConnectionAliasOperation(),
      ),
      /** Associates the specified IP access control group with the specified directory. Success means AWS accepted the request. */
      associateIpGroups: bindOperation(associateIpGroupsOperation()),
      /** Associates the specified application to the specified WorkSpace. */
      associateWorkspaceApplication: bindOperation(
        associateWorkspaceApplicationOperation(),
      ),
      /** Adds one or more rules to the specified IP access control group. Success means AWS accepted the request. */
      authorizeIpRules: bindOperation(authorizeIpRulesOperation()),
      /** Copies the specified image from the specified Region to the current Region. For more information about copying images, see Copy a Custom WorkSpaces Image. */
      copyWorkspaceImage: bindOperation(copyWorkspaceImageOperation()),
      /** Creates the account link invitation. */
      createAccountLinkInvitation: bindOperation(
        createAccountLinkInvitationOperation(),
      ),
      /** Creates a client-add-in for Connect Customer within a directory. You can create only one Connect Customer client add-in within a directory. */
      createConnectClientAddIn: bindOperation(
        createConnectClientAddInOperation(),
      ),
      /** Creates the specified connection alias for use with cross-Region redirection. For more information, see Cross-Region Redirection for Amazon WorkSpaces. */
      createConnectionAlias: bindOperation(createConnectionAliasOperation()),
      /** Creates an IP access control group. */
      createIpGroup: bindOperation(createIpGroupOperation()),
      /** Creates a standby WorkSpace in a secondary Region. */
      createStandbyWorkspaces: bindOperation(
        createStandbyWorkspacesOperation(),
      ),
      /** Creates the specified tags for the specified WorkSpaces resource. Success means AWS accepted the request. */
      createTags: bindOperation(createTagsOperation()),
      /** Creates a new updated WorkSpace image based on the specified source image. The new updated WorkSpace image has the latest drivers and other updates required by the Amazon WorkSpaces components. */
      createUpdatedWorkspaceImage: bindOperation(
        createUpdatedWorkspaceImageOperation(),
      ),
      /** Creates the specified WorkSpace bundle. For more information about creating WorkSpace bundles, see Create a Custom WorkSpaces Image and Bundle. */
      createWorkspaceBundle: bindOperation(createWorkspaceBundleOperation()),
      /** Creates a new WorkSpace image from an existing WorkSpace. */
      createWorkspaceImage: bindOperation(createWorkspaceImageOperation()),
      /** Creates one or more WorkSpaces. */
      createWorkspaces: bindOperation(createWorkspacesOperation()),
      /** End of support notice: On December 31, 2027, Amazon Web Services will end support for Amazon WorkSpaces Pools. After December 31, 2027, you will no longer be able to access the Amazon WorkSpaces Pools console or Amazon WorkSpaces Pools resources. For more information, see Amazon WorkSpaces Pools end of support. */
      createWorkspacesPool: bindOperation(createWorkspacesPoolOperation()),
      /** Deletes the account link invitation. */
      deleteAccountLinkInvitation: bindOperation(
        deleteAccountLinkInvitationOperation(),
      ),
      /** Deletes customized client branding. Client branding allows you to customize your WorkSpace's client login portal. You can tailor your login portal company logo, the support email address, support link, link to reset password, and a custom message for users trying to sign in. Success means AWS accepted the request. */
      deleteClientBranding: bindOperation(deleteClientBrandingOperation()),
      /** Deletes a client-add-in for Connect Customer that is configured within a directory. Success means AWS accepted the request. */
      deleteConnectClientAddIn: bindOperation(
        deleteConnectClientAddInOperation(),
      ),
      /** Deletes the specified connection alias. For more information, see Cross-Region Redirection for Amazon WorkSpaces. Success means AWS accepted the request. */
      deleteConnectionAlias: bindOperation(deleteConnectionAliasOperation()),
      /** Deletes the specified IP access control group. Success means AWS accepted the request. */
      deleteIpGroup: bindOperation(deleteIpGroupOperation()),
      /** Deletes the specified tags from the specified WorkSpaces resource. Success means AWS accepted the request. */
      deleteTags: bindOperation(deleteTagsOperation()),
      /** Deletes the specified WorkSpace bundle. For more information about deleting WorkSpace bundles, see Delete a Custom WorkSpaces Bundle or Image. Success means AWS accepted the request. */
      deleteWorkspaceBundle: bindOperation(deleteWorkspaceBundleOperation()),
      /** Deletes the specified image from your account. To delete an image, you must first delete any bundles that are associated with the image and unshare the image if it is shared with other accounts. Success means AWS accepted the request. */
      deleteWorkspaceImage: bindOperation(deleteWorkspaceImageOperation()),
      /** Deploys associated applications to the specified WorkSpace */
      deployWorkspaceApplications: bindOperation(
        deployWorkspaceApplicationsOperation(),
      ),
      /** Deregisters the specified directory. This operation is asynchronous and returns before the WorkSpace directory is deregistered. If any WorkSpaces are registered to this directory, you must remove them before you can deregister the directory. Success means AWS accepted the request. */
      deregisterWorkspaceDirectory: bindOperation(
        deregisterWorkspaceDirectoryOperation(),
      ),
      /** Retrieves a list that describes the configuration of Bring Your Own License (BYOL) for the specified account. */
      describeAccount: bindOperation(describeAccountOperation()),
      /** Retrieves a list that describes modifications to the configuration of Bring Your Own License (BYOL) for the specified account. */
      describeAccountModifications: bindOperation(
        describeAccountModificationsOperation(),
      ),
      /** Describes the associations between the application and the specified associated resources. This call returns one page. Use describeApplicationAssociationsPages to read subsequent pages. */
      describeApplicationAssociations: bindOperation(
        describeApplicationAssociationsOperationDefinition,
      ),
      /** Describes the specified applications by filtering based on their compute types, license availability, operating systems, and owners. This call returns one page. Use describeApplicationsPages to read subsequent pages. */
      describeApplications: bindOperation(
        describeApplicationsOperationDefinition,
      ),
      /** Describes the associations between the applications and the specified bundle. */
      describeBundleAssociations: bindOperation(
        describeBundleAssociationsOperation(),
      ),
      /** Describes the specified client branding. Client branding allows you to customize the log in page of various device types for your users. You can add your company logo, the support email address, support link, link to reset password, and a custom message for users trying to sign in. */
      describeClientBranding: bindOperation(describeClientBrandingOperation()),
      /** Retrieves a list that describes one or more specified Amazon WorkSpaces clients. */
      describeClientProperties: bindOperation(
        describeClientPropertiesOperation(),
      ),
      /** Retrieves a list of Connect Customer client add-ins that have been created. */
      describeConnectClientAddIns: bindOperation(
        describeConnectClientAddInsOperation(),
      ),
      /** Describes the permissions that the owner of a connection alias has granted to another Amazon Web Services account for the specified connection alias. For more information, see Cross-Region Redirection for Amazon WorkSpaces. */
      describeConnectionAliasPermissions: bindOperation(
        describeConnectionAliasPermissionsOperation(),
      ),
      /** Retrieves a list that describes the connection aliases used for cross-Region redirection. For more information, see Cross-Region Redirection for Amazon WorkSpaces. */
      describeConnectionAliases: bindOperation(
        describeConnectionAliasesOperation(),
      ),
      /** Retrieves information about a WorkSpace BYOL image being imported via ImportCustomWorkspaceImage. */
      describeCustomWorkspaceImageImport: bindOperation(
        describeCustomWorkspaceImageImportOperation(),
      ),
      /** Describes the associations between the applications and the specified image. */
      describeImageAssociations: bindOperation(
        describeImageAssociationsOperation(),
      ),
      /** Describes one or more of your IP access control groups. */
      describeIpGroups: bindOperation(describeIpGroupsOperation()),
      /** Describes the specified tags for the specified WorkSpaces resource. */
      describeTags: bindOperation(describeTagsOperation()),
      /** Describes the associations betweens applications and the specified WorkSpace. */
      describeWorkspaceAssociations: bindOperation(
        describeWorkspaceAssociationsOperation(),
      ),
      /** Retrieves a list that describes the available WorkSpace bundles. This call returns one page. Use describeWorkspaceBundlesPages to read subsequent pages. */
      describeWorkspaceBundles: bindOperation(
        describeWorkspaceBundlesOperationDefinition,
      ),
      /** Describes the available directories that are registered with Amazon WorkSpaces. This call returns one page. Use describeWorkspaceDirectoriesPages to read subsequent pages. */
      describeWorkspaceDirectories: bindOperation(
        describeWorkspaceDirectoriesOperationDefinition,
      ),
      /** Describes the permissions that the owner of an image has granted to other Amazon Web Services accounts for an image. */
      describeWorkspaceImagePermissions: bindOperation(
        describeWorkspaceImagePermissionsOperation(),
      ),
      /** Retrieves a list that describes one or more specified images, if the image identifiers are provided. Otherwise, all images in the account are described. */
      describeWorkspaceImages: bindOperation(
        describeWorkspaceImagesOperation(),
      ),
      /** Describes the snapshots for the specified WorkSpace. */
      describeWorkspaceSnapshots: bindOperation(
        describeWorkspaceSnapshotsOperation(),
      ),
      /** Describes the specified WorkSpaces. This call returns one page. Use describeWorkspacesPages to read subsequent pages. */
      describeWorkspaces: bindOperation(describeWorkspacesOperationDefinition),
      /** Describes the connection status of the specified WorkSpaces. */
      describeWorkspacesConnectionStatus: bindOperation(
        describeWorkspacesConnectionStatusOperation(),
      ),
      /** End of support notice: On December 31, 2027, Amazon Web Services will end support for Amazon WorkSpaces Pools. After December 31, 2027, you will no longer be able to access the Amazon WorkSpaces Pools console or Amazon WorkSpaces Pools resources. For more information, see Amazon WorkSpaces Pools end of support. */
      describeWorkspacesPoolSessions: bindOperation(
        describeWorkspacesPoolSessionsOperation(),
      ),
      /** End of support notice: On December 31, 2027, Amazon Web Services will end support for Amazon WorkSpaces Pools. After December 31, 2027, you will no longer be able to access the Amazon WorkSpaces Pools console or Amazon WorkSpaces Pools resources. For more information, see Amazon WorkSpaces Pools end of support. */
      describeWorkspacesPools: bindOperation(
        describeWorkspacesPoolsOperation(),
      ),
      /** Disassociates a connection alias from a directory. Disassociating a connection alias disables cross-Region redirection between two directories in different Regions. For more information, see Cross-Region Redirection for Amazon WorkSpaces. Success means AWS accepted the request. */
      disassociateConnectionAlias: bindOperation(
        disassociateConnectionAliasOperation(),
      ),
      /** Disassociates the specified IP access control group from the specified directory. Success means AWS accepted the request. */
      disassociateIpGroups: bindOperation(disassociateIpGroupsOperation()),
      /** Disassociates the specified application from a WorkSpace. */
      disassociateWorkspaceApplication: bindOperation(
        disassociateWorkspaceApplicationOperation(),
      ),
      /** Retrieves account link information. */
      getAccountLink: bindOperation(getAccountLinkOperation()),
      /** Imports client branding. Client branding allows you to customize your WorkSpace's client login portal. You can tailor your login portal company logo, the support email address, support link, link to reset password, and a custom message for users trying to sign in. */
      importClientBranding: bindOperation(importClientBrandingOperation()),
      /** Imports the specified Windows 10 or 11 Bring Your Own License (BYOL) image into Amazon WorkSpaces using EC2 Image Builder. The image must be an already licensed image that is in your Amazon Web Services account, and you must own the image. For more information about creating BYOL images, see Bring Your Own Windows Desktop Licenses. */
      importCustomWorkspaceImage: bindOperation(
        importCustomWorkspaceImageOperation(),
      ),
      /** Imports the specified Windows 10 or 11 Bring Your Own License (BYOL) image into Amazon WorkSpaces. The image must be an already licensed Amazon EC2 image that is in your Amazon Web Services account, and you must own the image. For more information about creating BYOL images, see Bring Your Own Windows Desktop Licenses. */
      importWorkspaceImage: bindOperation(importWorkspaceImageOperation()),
      /** Lists all account links. This call returns one page. Use listAccountLinksPages to read subsequent pages. */
      listAccountLinks: bindOperation(listAccountLinksOperationDefinition),
      /** Retrieves a list of IP address ranges, specified as IPv4 CIDR blocks, that you can use for the network management interface when you enable Bring Your Own License (BYOL). */
      listAvailableManagementCidrRanges: bindOperation(
        listAvailableManagementCidrRangesOperation(),
      ),
      /** Migrates a WorkSpace from one operating system or bundle type to another, while retaining the data on the user volume. */
      migrateWorkspace: bindOperation(migrateWorkspaceOperation()),
      /** Modifies the configuration of Bring Your Own License (BYOL) for the specified account. */
      modifyAccount: bindOperation(modifyAccountOperation()),
      /** Modifies the properties of the certificate-based authentication you want to use with your WorkSpaces. Success means AWS accepted the request. */
      modifyCertificateBasedAuthProperties: bindOperation(
        modifyCertificateBasedAuthPropertiesOperation(),
      ),
      /** Modifies the properties of the specified Amazon WorkSpaces clients. Success means AWS accepted the request. */
      modifyClientProperties: bindOperation(modifyClientPropertiesOperation()),
      /** Modifies the endpoint encryption mode that allows you to configure the specified directory between Standard TLS and FIPS 140-2 validated mode. Success means AWS accepted the request. */
      modifyEndpointEncryptionMode: bindOperation(
        modifyEndpointEncryptionModeOperation(),
      ),
      /** Modifies multiple properties related to SAML 2.0 authentication, including the enablement status, user access URL, and relay state parameter name that are used for configuring federation with an SAML 2.0 identity provider. Success means AWS accepted the request. */
      modifySamlProperties: bindOperation(modifySamlPropertiesOperation()),
      /** Modifies the self-service WorkSpace management capabilities for your users. For more information, see Enable Self-Service WorkSpace Management Capabilities for Your Users. Success means AWS accepted the request. */
      modifySelfservicePermissions: bindOperation(
        modifySelfservicePermissionsOperation(),
      ),
      /** Modifies the specified streaming properties. Success means AWS accepted the request. */
      modifyStreamingProperties: bindOperation(
        modifyStreamingPropertiesOperation(),
      ),
      /** Specifies which devices and operating systems users can use to access their WorkSpaces. For more information, see Control Device Access. Success means AWS accepted the request. */
      modifyWorkspaceAccessProperties: bindOperation(
        modifyWorkspaceAccessPropertiesOperation(),
      ),
      /** Modify the default properties used to create WorkSpaces. Success means AWS accepted the request. */
      modifyWorkspaceCreationProperties: bindOperation(
        modifyWorkspaceCreationPropertiesOperation(),
      ),
      /** Modifies the specified WorkSpace properties. For important information about how to modify the size of the root and user volumes, see Modify a WorkSpace. Success means AWS accepted the request. */
      modifyWorkspaceProperties: bindOperation(
        modifyWorkspacePropertiesOperation(),
      ),
      /** Sets the state of the specified WorkSpace. Success means AWS accepted the request. */
      modifyWorkspaceState: bindOperation(modifyWorkspaceStateOperation()),
      /** Reboots the specified WorkSpaces. */
      rebootWorkspaces: bindOperation(rebootWorkspacesOperation()),
      /** Rebuilds the specified WorkSpace. */
      rebuildWorkspaces: bindOperation(rebuildWorkspacesOperation()),
      /** Registers the specified directory. This operation is asynchronous and returns before the WorkSpace directory is registered. If this is the first time you are registering a directory, you will need to create the workspaces_DefaultRole role before you can register a directory. For more information, see Creating the workspaces_DefaultRole Role. */
      registerWorkspaceDirectory: bindOperation(
        registerWorkspaceDirectoryOperation(),
      ),
      /** Rejects the account link invitation. */
      rejectAccountLinkInvitation: bindOperation(
        rejectAccountLinkInvitationOperation(),
      ),
      /** Restores the specified WorkSpace to its last known healthy state. Success means AWS accepted the request. */
      restoreWorkspace: bindOperation(restoreWorkspaceOperation()),
      /** Removes one or more rules from the specified IP access control group. Success means AWS accepted the request. */
      revokeIpRules: bindOperation(revokeIpRulesOperation()),
      /** Starts the specified WorkSpaces. */
      startWorkspaces: bindOperation(startWorkspacesOperation()),
      /** End of support notice: On December 31, 2027, Amazon Web Services will end support for Amazon WorkSpaces Pools. After December 31, 2027, you will no longer be able to access the Amazon WorkSpaces Pools console or Amazon WorkSpaces Pools resources. For more information, see Amazon WorkSpaces Pools end of support. Success means AWS accepted the request. */
      startWorkspacesPool: bindOperation(startWorkspacesPoolOperation()),
      /** Stops the specified WorkSpaces. */
      stopWorkspaces: bindOperation(stopWorkspacesOperation()),
      /** End of support notice: On December 31, 2027, Amazon Web Services will end support for Amazon WorkSpaces Pools. After December 31, 2027, you will no longer be able to access the Amazon WorkSpaces Pools console or Amazon WorkSpaces Pools resources. For more information, see Amazon WorkSpaces Pools end of support. Success means AWS accepted the request. */
      stopWorkspacesPool: bindOperation(stopWorkspacesPoolOperation()),
      /** Terminates the specified WorkSpaces. */
      terminateWorkspaces: bindOperation(terminateWorkspacesOperation()),
      /** End of support notice: On December 31, 2027, Amazon Web Services will end support for Amazon WorkSpaces Pools. After December 31, 2027, you will no longer be able to access the Amazon WorkSpaces Pools console or Amazon WorkSpaces Pools resources. For more information, see Amazon WorkSpaces Pools end of support. Success means AWS accepted the request. */
      terminateWorkspacesPool: bindOperation(
        terminateWorkspacesPoolOperation(),
      ),
      /** End of support notice: On December 31, 2027, Amazon Web Services will end support for Amazon WorkSpaces Pools. After December 31, 2027, you will no longer be able to access the Amazon WorkSpaces Pools console or Amazon WorkSpaces Pools resources. For more information, see Amazon WorkSpaces Pools end of support. Success means AWS accepted the request. */
      terminateWorkspacesPoolSession: bindOperation(
        terminateWorkspacesPoolSessionOperation(),
      ),
      /** Updates a Connect Customer client add-in. Use this action to update the name and endpoint URL of a Connect Customer client add-in. Success means AWS accepted the request. */
      updateConnectClientAddIn: bindOperation(
        updateConnectClientAddInOperation(),
      ),
      /** Shares or unshares a connection alias with one account by specifying whether that account has permission to associate the connection alias with a directory. If the association permission is granted, the connection alias is shared with that account. If the association permission is revoked, the connection alias is unshared with the account. For more information, see Cross-Region Redirection for Amazon WorkSpaces. Success means AWS accepted the request. */
      updateConnectionAliasPermission: bindOperation(
        updateConnectionAliasPermissionOperation(),
      ),
      /** Replaces the current rules of the specified IP access control group with the specified rules. Success means AWS accepted the request. */
      updateRulesOfIpGroup: bindOperation(updateRulesOfIpGroupOperation()),
      /** Updates a WorkSpace bundle with a new image. For more information about updating WorkSpace bundles, see Update a Custom WorkSpaces Bundle. Success means AWS accepted the request. */
      updateWorkspaceBundle: bindOperation(updateWorkspaceBundleOperation()),
      /** Shares or unshares an image with one account in the same Amazon Web Services Region by specifying whether that account has permission to copy the image. If the copy image permission is granted, the image is shared with that account. If the copy image permission is revoked, the image is unshared with the account. Success means AWS accepted the request. */
      updateWorkspaceImagePermission: bindOperation(
        updateWorkspaceImagePermissionOperation(),
      ),
      /** End of support notice: On December 31, 2027, Amazon Web Services will end support for Amazon WorkSpaces Pools. After December 31, 2027, you will no longer be able to access the Amazon WorkSpaces Pools console or Amazon WorkSpaces Pools resources. For more information, see Amazon WorkSpaces Pools end of support. */
      updateWorkspacesPool: bindOperation(updateWorkspacesPoolOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeApplicationAssociationsPages: bindOperationPages(
        describeApplicationAssociationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeApplicationsPages: bindOperationPages(
        describeApplicationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeWorkspaceBundlesPages: bindOperationPages(
        describeWorkspaceBundlesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeWorkspaceDirectoriesPages: bindOperationPages(
        describeWorkspaceDirectoriesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeWorkspacesPages: bindOperationPages(
        describeWorkspacesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAccountLinksPages: bindOperationPages(
        listAccountLinksOperationDefinition,
      ),
    };
  },
);
