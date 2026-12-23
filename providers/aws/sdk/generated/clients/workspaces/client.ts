import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { asJson } from "effect/http-api/HttpApiSchema";
import {
  AcceptAccountLinkInvitationRequest,
  AcceptAccountLinkInvitationResult,
  AccessDeniedException,
  ApplicationNotSupportedException,
  AssociateAccountModelsRequest,
  AssociateAgentEnforcedPolicyRequest,
  AssociateConnectionAliasRequest,
  AssociateConnectionAliasResult,
  AssociateIpGroupsRequest,
  AssociateWorkspaceAgenticConnectorsRequest,
  AssociateWorkspaceAgenticContextsRequest,
  AssociateWorkspaceApplicationRequest,
  AssociateWorkspaceApplicationResult,
  AssociateWorkspaceEnforcedPolicyRequest,
  AssociateWorkspaceModelsRequest,
  AuthorizeIpRulesRequest,
  BatchGetAgentEnforcedPolicyRequest,
  BatchGetAgentEnforcedPolicyResult,
  BatchGetAgenticConnectorRequest,
  BatchGetAgenticConnectorResult,
  BatchGetAgenticContextMetadataRequest,
  BatchGetAgenticContextMetadataResult,
  BatchGetAgenticPersonaConfigurationRequest,
  BatchGetAgenticPersonaConfigurationResult,
  BatchGetAgentRuntimeRequest,
  BatchGetAgentRuntimeResult,
  BatchGetModelRequest,
  BatchGetModelResult,
  BatchGetWorkspaceEnforcedPolicyRequest,
  BatchGetWorkspaceEnforcedPolicyResult,
  ComputeNotCompatibleException,
  ConflictException,
  CopyWorkspaceImageRequest,
  CopyWorkspaceImageResult,
  CreateAccountLinkInvitationRequest,
  CreateAccountLinkInvitationResult,
  CreateAgentEnforcedPolicyRequest,
  CreateAgentEnforcedPolicyResult,
  CreateAgenticContextRequest,
  CreateAgenticContextResult,
  CreateAgenticPersonaConfigurationRequest,
  CreateAgenticPersonaConfigurationResult,
  CreateConnectClientAddInRequest,
  CreateConnectClientAddInResult,
  CreateConnectionAliasRequest,
  CreateConnectionAliasResult,
  CreateIpGroupRequest,
  CreateIpGroupResult,
  CreateStandbyWorkspacesRequest,
  CreateStandbyWorkspacesResult,
  CreateTagsRequest,
  CreateUpdatedWorkspaceImageRequest,
  CreateUpdatedWorkspaceImageResult,
  CreateWorkspaceBundleRequest,
  CreateWorkspaceBundleResult,
  CreateWorkspaceEnforcedPolicyRequest,
  CreateWorkspaceEnforcedPolicyResult,
  CreateWorkspaceImageRequest,
  CreateWorkspaceImageResult,
  CreateWorkspacesPoolRequest,
  CreateWorkspacesPoolResult,
  CreateWorkspacesRequest,
  CreateWorkspacesResult,
  DeleteAccountLinkInvitationRequest,
  DeleteAccountLinkInvitationResult,
  DeleteAgentEnforcedPolicyRequest,
  DeleteAgenticContextRequest,
  DeleteAgenticPersonaConfigurationRequest,
  DeleteClientBrandingRequest,
  DeleteConnectClientAddInRequest,
  DeleteConnectionAliasRequest,
  DeleteIpGroupRequest,
  DeleteTagsRequest,
  DeleteWorkspaceBundleRequest,
  DeleteWorkspaceEnforcedPolicyRequest,
  DeleteWorkspaceImageRequest,
  DeployWorkspaceApplicationsRequest,
  DeployWorkspaceApplicationsResult,
  DeregisterWorkspaceDirectoryRequest,
  DescribeAccountModificationsRequest,
  DescribeAccountModificationsResult,
  DescribeAccountRequest,
  DescribeAccountResult,
  DescribeApplicationAssociationsRequest,
  DescribeApplicationAssociationsResult,
  DescribeApplicationsRequest,
  DescribeApplicationsResult,
  DescribeBundleAssociationsRequest,
  DescribeBundleAssociationsResult,
  DescribeClientBrandingRequest,
  DescribeClientBrandingResult,
  DescribeClientPropertiesRequest,
  DescribeClientPropertiesResult,
  DescribeConnectClientAddInsRequest,
  DescribeConnectClientAddInsResult,
  DescribeConnectionAliasesRequest,
  DescribeConnectionAliasesResult,
  DescribeConnectionAliasPermissionsRequest,
  DescribeConnectionAliasPermissionsResult,
  DescribeCustomWorkspaceImageImportRequest,
  DescribeCustomWorkspaceImageImportResult,
  DescribeImageAssociationsRequest,
  DescribeImageAssociationsResult,
  DescribeIpGroupsRequest,
  DescribeIpGroupsResult,
  DescribeTagsRequest,
  DescribeTagsResult,
  DescribeWorkspaceAssociationsRequest,
  DescribeWorkspaceAssociationsResult,
  DescribeWorkspaceBundlesRequest,
  DescribeWorkspaceBundlesResult,
  DescribeWorkspaceDirectoriesRequest,
  DescribeWorkspaceDirectoriesResult,
  DescribeWorkspaceImagePermissionsRequest,
  DescribeWorkspaceImagePermissionsResult,
  DescribeWorkspaceImagesRequest,
  DescribeWorkspaceImagesResult,
  DescribeWorkspaceSnapshotsRequest,
  DescribeWorkspaceSnapshotsResult,
  DescribeWorkspacesConnectionStatusRequest,
  DescribeWorkspacesConnectionStatusResult,
  DescribeWorkspacesPoolSessionsRequest,
  DescribeWorkspacesPoolSessionsResult,
  DescribeWorkspacesPoolsRequest,
  DescribeWorkspacesPoolsResult,
  DescribeWorkspacesRequest,
  DescribeWorkspacesResult,
  DisassociateAccountModelsRequest,
  DisassociateConnectionAliasRequest,
  DisassociateIpGroupsRequest,
  DisassociateWorkspaceAgenticConnectorsRequest,
  DisassociateWorkspaceAgenticContextsRequest,
  DisassociateWorkspaceApplicationRequest,
  DisassociateWorkspaceApplicationResult,
  DisassociateWorkspaceModelsRequest,
  GetAccountLinkRequest,
  GetAccountLinkResult,
  GetAgenticAccountSetupRequest,
  GetAgenticAccountSetupResult,
  GetAgenticContextRequest,
  GetAgenticContextResult,
  GetAgenticWorkspaceConfigurationRequest,
  GetAgenticWorkspaceConfigurationResult,
  ImportClientBrandingRequest,
  ImportClientBrandingResult,
  ImportCustomWorkspaceImageRequest,
  ImportCustomWorkspaceImageResult,
  ImportWorkspaceImageRequest,
  ImportWorkspaceImageResult,
  IncompatibleApplicationsException,
  InternalServerException,
  InvalidParameterCombinationException,
  InvalidParameterValuesException,
  InvalidResourceStateException,
  ListAccountLinksRequest,
  ListAccountLinksResult,
  ListAccountModelsRequest,
  ListAccountModelsResult,
  ListAgentEnforcedPoliciesRequest,
  ListAgentEnforcedPoliciesResult,
  ListAgenticConnectorsRequest,
  ListAgenticConnectorsResult,
  ListAgenticContextsRequest,
  ListAgenticContextsResult,
  ListAgenticPersonaConfigurationsRequest,
  ListAgenticPersonaConfigurationsResult,
  ListAvailableManagementCidrRangesRequest,
  ListAvailableManagementCidrRangesResult,
  ListSupportedModelsRequest,
  ListSupportedModelsResult,
  ListWorkspaceEnforcedPoliciesRequest,
  ListWorkspaceEnforcedPoliciesResult,
  MigrateWorkspaceRequest,
  MigrateWorkspaceResult,
  ModifyAccountRequest,
  ModifyAccountResult,
  ModifyCertificateBasedAuthPropertiesRequest,
  ModifyClientPropertiesRequest,
  ModifyEndpointEncryptionModeRequest,
  ModifySamlPropertiesRequest,
  ModifySelfservicePermissionsRequest,
  ModifyStreamingPropertiesRequest,
  ModifyWorkspaceAccessPropertiesRequest,
  ModifyWorkspaceCreationPropertiesRequest,
  ModifyWorkspacePropertiesRequest,
  ModifyWorkspaceStateRequest,
  OperatingSystemNotCompatibleException,
  OperationInProgressException,
  OperationNotSupportedException,
  PolicyApplyFailedException,
  RebootWorkspacesRequest,
  RebootWorkspacesResult,
  RebuildWorkspacesRequest,
  RebuildWorkspacesResult,
  RegisterWorkspaceDirectoryRequest,
  RegisterWorkspaceDirectoryResult,
  RejectAccountLinkInvitationRequest,
  RejectAccountLinkInvitationResult,
  ResourceAlreadyExistsException,
  ResourceAssociatedException,
  ResourceCreationFailedException,
  ResourceInUseException,
  ResourceLimitExceededException,
  ResourceNotFoundException,
  ResourceUnavailableException,
  RestoreWorkspaceRequest,
  RevokeIpRulesRequest,
  ServiceQuotaExceededException,
  StartAgenticAccountSetupRequest,
  StartAgenticAccountSetupResult,
  StartWorkspacesPoolRequest,
  StartWorkspacesRequest,
  StartWorkspacesResult,
  StopWorkspacesPoolRequest,
  StopWorkspacesRequest,
  StopWorkspacesResult,
  TerminateWorkspacesPoolRequest,
  TerminateWorkspacesPoolSessionRequest,
  TerminateWorkspacesRequest,
  TerminateWorkspacesResult,
  ThrottlingException,
  UnsupportedNetworkConfigurationException,
  UnsupportedWorkspaceConfigurationException,
  UpdateAgenticConnectorActivationStatusRequest,
  UpdateAgenticConnectorActivationStatusResult,
  UpdateConnectClientAddInRequest,
  UpdateConnectionAliasPermissionRequest,
  UpdateRulesOfIpGroupRequest,
  UpdateWorkspaceBundleRequest,
  UpdateWorkspaceImagePermissionRequest,
  UpdateWorkspacesPoolRequest,
  UpdateWorkspacesPoolResult,
  ValidationException,
  WorkspacesDefaultRoleNotFoundException,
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
  schema: AccessDeniedException,
};

const workSpacesErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const workSpacesErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: InternalServerException,
};

const workSpacesErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const workSpacesErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const workSpacesErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const workSpacesErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: ThrottlingException,
};

const workSpacesErrorPolicyApplyFailedException = {
  name: "PolicyApplyFailedException",
  retryable: null,
  schema: PolicyApplyFailedException,
};

const workSpacesErrorInvalidParameterValuesException = {
  name: "InvalidParameterValuesException",
  retryable: null,
  schema: InvalidParameterValuesException,
};

const workSpacesErrorInvalidResourceStateException = {
  name: "InvalidResourceStateException",
  retryable: null,
  schema: InvalidResourceStateException,
};

const workSpacesErrorOperationNotSupportedException = {
  name: "OperationNotSupportedException",
  retryable: null,
  schema: OperationNotSupportedException,
};

const workSpacesErrorResourceAssociatedException = {
  name: "ResourceAssociatedException",
  retryable: null,
  schema: ResourceAssociatedException,
};

const workSpacesErrorResourceLimitExceededException = {
  name: "ResourceLimitExceededException",
  retryable: null,
  schema: ResourceLimitExceededException,
};

const workSpacesErrorApplicationNotSupportedException = {
  name: "ApplicationNotSupportedException",
  retryable: null,
  schema: ApplicationNotSupportedException,
};

const workSpacesErrorComputeNotCompatibleException = {
  name: "ComputeNotCompatibleException",
  retryable: null,
  schema: ComputeNotCompatibleException,
};

const workSpacesErrorIncompatibleApplicationsException = {
  name: "IncompatibleApplicationsException",
  retryable: null,
  schema: IncompatibleApplicationsException,
};

const workSpacesErrorOperatingSystemNotCompatibleException = {
  name: "OperatingSystemNotCompatibleException",
  retryable: null,
  schema: OperatingSystemNotCompatibleException,
};

const workSpacesErrorResourceAlreadyExistsException = {
  name: "ResourceAlreadyExistsException",
  retryable: null,
  schema: ResourceAlreadyExistsException,
};

const workSpacesErrorResourceInUseException = {
  name: "ResourceInUseException",
  retryable: null,
  schema: ResourceInUseException,
};

const workSpacesErrorResourceUnavailableException = {
  name: "ResourceUnavailableException",
  retryable: null,
  schema: ResourceUnavailableException,
};

const workSpacesErrorResourceCreationFailedException = {
  name: "ResourceCreationFailedException",
  retryable: null,
  schema: ResourceCreationFailedException,
};

const workSpacesErrorOperationInProgressException = {
  name: "OperationInProgressException",
  retryable: null,
  schema: OperationInProgressException,
};

const workSpacesErrorInvalidParameterCombinationException = {
  name: "InvalidParameterCombinationException",
  retryable: null,
  schema: InvalidParameterCombinationException,
};

const workSpacesErrorUnsupportedWorkspaceConfigurationException = {
  name: "UnsupportedWorkspaceConfigurationException",
  retryable: null,
  schema: UnsupportedWorkspaceConfigurationException,
};

const workSpacesErrorUnsupportedNetworkConfigurationException = {
  name: "UnsupportedNetworkConfigurationException",
  retryable: null,
  schema: UnsupportedNetworkConfigurationException,
};

const workSpacesErrorWorkspacesDefaultRoleNotFoundException = {
  name: "WorkspacesDefaultRoleNotFoundException",
  retryable: null,
  schema: WorkspacesDefaultRoleNotFoundException,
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
      payload: AcceptAccountLinkInvitationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AcceptAccountLinkInvitationRequest,
    output: AcceptAccountLinkInvitationResult,
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorConflictException,
      workSpacesErrorInternalServerException,
      workSpacesErrorResourceNotFoundException,
      workSpacesErrorValidationException,
    ],
  }) as const;

const associateAccountModelsOperation = () =>
  ({
    name: "AssociateAccountModels",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.AssociateAccountModels",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: AssociateAccountModelsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AssociateAccountModelsRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorConflictException,
      workSpacesErrorResourceNotFoundException,
      workSpacesErrorServiceQuotaExceededException,
      workSpacesErrorThrottlingException,
      workSpacesErrorValidationException,
    ],
  }) as const;

const associateAgentEnforcedPolicyOperation = () =>
  ({
    name: "AssociateAgentEnforcedPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.AssociateAgentEnforcedPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: AssociateAgentEnforcedPolicyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AssociateAgentEnforcedPolicyRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorConflictException,
      workSpacesErrorPolicyApplyFailedException,
      workSpacesErrorResourceNotFoundException,
      workSpacesErrorThrottlingException,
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
      payload: AssociateConnectionAliasRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AssociateConnectionAliasRequest,
    output: AssociateConnectionAliasResult,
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
      payload: AssociateIpGroupsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AssociateIpGroupsRequest,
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

const associateWorkspaceAgenticConnectorsOperation = () =>
  ({
    name: "AssociateWorkspaceAgenticConnectors",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.AssociateWorkspaceAgenticConnectors",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: AssociateWorkspaceAgenticConnectorsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AssociateWorkspaceAgenticConnectorsRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorConflictException,
      workSpacesErrorResourceNotFoundException,
      workSpacesErrorServiceQuotaExceededException,
      workSpacesErrorThrottlingException,
      workSpacesErrorValidationException,
    ],
  }) as const;

const associateWorkspaceAgenticContextsOperation = () =>
  ({
    name: "AssociateWorkspaceAgenticContexts",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.AssociateWorkspaceAgenticContexts",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: AssociateWorkspaceAgenticContextsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AssociateWorkspaceAgenticContextsRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorConflictException,
      workSpacesErrorResourceNotFoundException,
      workSpacesErrorServiceQuotaExceededException,
      workSpacesErrorThrottlingException,
      workSpacesErrorValidationException,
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
      payload: AssociateWorkspaceApplicationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AssociateWorkspaceApplicationRequest,
    output: AssociateWorkspaceApplicationResult,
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

const associateWorkspaceEnforcedPolicyOperation = () =>
  ({
    name: "AssociateWorkspaceEnforcedPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.AssociateWorkspaceEnforcedPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: AssociateWorkspaceEnforcedPolicyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AssociateWorkspaceEnforcedPolicyRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorConflictException,
      workSpacesErrorPolicyApplyFailedException,
      workSpacesErrorResourceNotFoundException,
      workSpacesErrorThrottlingException,
      workSpacesErrorValidationException,
    ],
  }) as const;

const associateWorkspaceModelsOperation = () =>
  ({
    name: "AssociateWorkspaceModels",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.AssociateWorkspaceModels",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: AssociateWorkspaceModelsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AssociateWorkspaceModelsRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorConflictException,
      workSpacesErrorResourceNotFoundException,
      workSpacesErrorServiceQuotaExceededException,
      workSpacesErrorThrottlingException,
      workSpacesErrorValidationException,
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
      payload: AuthorizeIpRulesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AuthorizeIpRulesRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorInvalidParameterValuesException,
      workSpacesErrorInvalidResourceStateException,
      workSpacesErrorResourceLimitExceededException,
      workSpacesErrorResourceNotFoundException,
    ],
  }) as const;

const batchGetAgentEnforcedPolicyOperation = () =>
  ({
    name: "BatchGetAgentEnforcedPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.BatchGetAgentEnforcedPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: BatchGetAgentEnforcedPolicyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: BatchGetAgentEnforcedPolicyRequest,
    output: BatchGetAgentEnforcedPolicyResult,
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorThrottlingException,
      workSpacesErrorValidationException,
    ],
  }) as const;

const batchGetAgentRuntimeOperation = () =>
  ({
    name: "BatchGetAgentRuntime",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.BatchGetAgentRuntime",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: BatchGetAgentRuntimeRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: BatchGetAgentRuntimeRequest,
    output: BatchGetAgentRuntimeResult,
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorThrottlingException,
      workSpacesErrorValidationException,
    ],
  }) as const;

const batchGetAgenticConnectorOperation = () =>
  ({
    name: "BatchGetAgenticConnector",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.BatchGetAgenticConnector",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: BatchGetAgenticConnectorRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: BatchGetAgenticConnectorRequest,
    output: BatchGetAgenticConnectorResult,
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorThrottlingException,
      workSpacesErrorValidationException,
    ],
  }) as const;

const batchGetAgenticContextMetadataOperation = () =>
  ({
    name: "BatchGetAgenticContextMetadata",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.BatchGetAgenticContextMetadata",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: BatchGetAgenticContextMetadataRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: BatchGetAgenticContextMetadataRequest,
    output: BatchGetAgenticContextMetadataResult,
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorThrottlingException,
      workSpacesErrorValidationException,
    ],
  }) as const;

const batchGetAgenticPersonaConfigurationOperation = () =>
  ({
    name: "BatchGetAgenticPersonaConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.BatchGetAgenticPersonaConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: BatchGetAgenticPersonaConfigurationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: BatchGetAgenticPersonaConfigurationRequest,
    output: BatchGetAgenticPersonaConfigurationResult,
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorThrottlingException,
      workSpacesErrorValidationException,
    ],
  }) as const;

const batchGetModelOperation = () =>
  ({
    name: "BatchGetModel",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.BatchGetModel",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: BatchGetModelRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: BatchGetModelRequest,
    output: BatchGetModelResult,
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorThrottlingException,
      workSpacesErrorValidationException,
    ],
  }) as const;

const batchGetWorkspaceEnforcedPolicyOperation = () =>
  ({
    name: "BatchGetWorkspaceEnforcedPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.BatchGetWorkspaceEnforcedPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: BatchGetWorkspaceEnforcedPolicyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: BatchGetWorkspaceEnforcedPolicyRequest,
    output: BatchGetWorkspaceEnforcedPolicyResult,
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorThrottlingException,
      workSpacesErrorValidationException,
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
      payload: CopyWorkspaceImageRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CopyWorkspaceImageRequest,
    output: CopyWorkspaceImageResult,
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
      payload: CreateAccountLinkInvitationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateAccountLinkInvitationRequest,
    output: CreateAccountLinkInvitationResult,
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorConflictException,
      workSpacesErrorInternalServerException,
      workSpacesErrorValidationException,
    ],
  }) as const;

const createAgentEnforcedPolicyOperation = () =>
  ({
    name: "CreateAgentEnforcedPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.CreateAgentEnforcedPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: CreateAgentEnforcedPolicyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateAgentEnforcedPolicyRequest,
    output: CreateAgentEnforcedPolicyResult,
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorConflictException,
      workSpacesErrorServiceQuotaExceededException,
      workSpacesErrorThrottlingException,
      workSpacesErrorValidationException,
    ],
  }) as const;

const createAgenticContextOperation = () =>
  ({
    name: "CreateAgenticContext",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.CreateAgenticContext",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: CreateAgenticContextRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateAgenticContextRequest,
    output: CreateAgenticContextResult,
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorConflictException,
      workSpacesErrorResourceNotFoundException,
      workSpacesErrorServiceQuotaExceededException,
      workSpacesErrorThrottlingException,
      workSpacesErrorValidationException,
    ],
  }) as const;

const createAgenticPersonaConfigurationOperation = () =>
  ({
    name: "CreateAgenticPersonaConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.CreateAgenticPersonaConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: CreateAgenticPersonaConfigurationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateAgenticPersonaConfigurationRequest,
    output: CreateAgenticPersonaConfigurationResult,
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorConflictException,
      workSpacesErrorResourceNotFoundException,
      workSpacesErrorServiceQuotaExceededException,
      workSpacesErrorThrottlingException,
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
      payload: CreateConnectClientAddInRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateConnectClientAddInRequest,
    output: CreateConnectClientAddInResult,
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
      payload: CreateConnectionAliasRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateConnectionAliasRequest,
    output: CreateConnectionAliasResult,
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
      payload: CreateIpGroupRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateIpGroupRequest,
    output: CreateIpGroupResult,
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
      payload: CreateStandbyWorkspacesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateStandbyWorkspacesRequest,
    output: CreateStandbyWorkspacesResult,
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
      payload: CreateTagsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateTagsRequest,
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
      payload: CreateUpdatedWorkspaceImageRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateUpdatedWorkspaceImageRequest,
    output: CreateUpdatedWorkspaceImageResult,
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
      payload: CreateWorkspaceBundleRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateWorkspaceBundleRequest,
    output: CreateWorkspaceBundleResult,
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorInvalidParameterValuesException,
      workSpacesErrorResourceAlreadyExistsException,
      workSpacesErrorResourceLimitExceededException,
      workSpacesErrorResourceNotFoundException,
      workSpacesErrorResourceUnavailableException,
    ],
  }) as const;

const createWorkspaceEnforcedPolicyOperation = () =>
  ({
    name: "CreateWorkspaceEnforcedPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.CreateWorkspaceEnforcedPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: CreateWorkspaceEnforcedPolicyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateWorkspaceEnforcedPolicyRequest,
    output: CreateWorkspaceEnforcedPolicyResult,
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorConflictException,
      workSpacesErrorServiceQuotaExceededException,
      workSpacesErrorThrottlingException,
      workSpacesErrorValidationException,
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
      payload: CreateWorkspaceImageRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateWorkspaceImageRequest,
    output: CreateWorkspaceImageResult,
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
      payload: CreateWorkspacesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateWorkspacesRequest,
    output: CreateWorkspacesResult,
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
      payload: CreateWorkspacesPoolRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateWorkspacesPoolRequest,
    output: CreateWorkspacesPoolResult,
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
      payload: DeleteAccountLinkInvitationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteAccountLinkInvitationRequest,
    output: DeleteAccountLinkInvitationResult,
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorConflictException,
      workSpacesErrorInternalServerException,
      workSpacesErrorResourceNotFoundException,
      workSpacesErrorValidationException,
    ],
  }) as const;

const deleteAgentEnforcedPolicyOperation = () =>
  ({
    name: "DeleteAgentEnforcedPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.DeleteAgentEnforcedPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteAgentEnforcedPolicyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteAgentEnforcedPolicyRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorConflictException,
      workSpacesErrorResourceNotFoundException,
      workSpacesErrorThrottlingException,
      workSpacesErrorValidationException,
    ],
  }) as const;

const deleteAgenticContextOperation = () =>
  ({
    name: "DeleteAgenticContext",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.DeleteAgenticContext",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteAgenticContextRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteAgenticContextRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorConflictException,
      workSpacesErrorResourceNotFoundException,
      workSpacesErrorThrottlingException,
      workSpacesErrorValidationException,
    ],
  }) as const;

const deleteAgenticPersonaConfigurationOperation = () =>
  ({
    name: "DeleteAgenticPersonaConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.DeleteAgenticPersonaConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteAgenticPersonaConfigurationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteAgenticPersonaConfigurationRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorConflictException,
      workSpacesErrorResourceNotFoundException,
      workSpacesErrorThrottlingException,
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
      payload: DeleteClientBrandingRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteClientBrandingRequest,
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
      payload: DeleteConnectClientAddInRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteConnectClientAddInRequest,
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
      payload: DeleteConnectionAliasRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteConnectionAliasRequest,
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
      payload: DeleteIpGroupRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteIpGroupRequest,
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
      payload: DeleteTagsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteTagsRequest,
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
      payload: DeleteWorkspaceBundleRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteWorkspaceBundleRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorInvalidParameterValuesException,
      workSpacesErrorResourceAssociatedException,
      workSpacesErrorResourceNotFoundException,
    ],
  }) as const;

const deleteWorkspaceEnforcedPolicyOperation = () =>
  ({
    name: "DeleteWorkspaceEnforcedPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.DeleteWorkspaceEnforcedPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteWorkspaceEnforcedPolicyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteWorkspaceEnforcedPolicyRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorConflictException,
      workSpacesErrorResourceNotFoundException,
      workSpacesErrorThrottlingException,
      workSpacesErrorValidationException,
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
      payload: DeleteWorkspaceImageRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteWorkspaceImageRequest,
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
      payload: DeployWorkspaceApplicationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeployWorkspaceApplicationsRequest,
    output: DeployWorkspaceApplicationsResult,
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
      payload: DeregisterWorkspaceDirectoryRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeregisterWorkspaceDirectoryRequest,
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
      payload: DescribeAccountRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeAccountRequest,
    output: DescribeAccountResult,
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
      payload: DescribeAccountModificationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeAccountModificationsRequest,
    output: DescribeAccountModificationsResult,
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
      payload: DescribeApplicationAssociationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeApplicationAssociationsRequest,
    output: DescribeApplicationAssociationsResult,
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
      payload: DescribeApplicationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeApplicationsRequest,
    output: DescribeApplicationsResult,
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
      payload: DescribeBundleAssociationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeBundleAssociationsRequest,
    output: DescribeBundleAssociationsResult,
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
      payload: DescribeClientBrandingRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeClientBrandingRequest,
    output: DescribeClientBrandingResult,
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
      payload: DescribeClientPropertiesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeClientPropertiesRequest,
    output: DescribeClientPropertiesResult,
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
      payload: DescribeConnectClientAddInsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeConnectClientAddInsRequest,
    output: DescribeConnectClientAddInsResult,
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
      payload: DescribeConnectionAliasPermissionsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeConnectionAliasPermissionsRequest,
    output: DescribeConnectionAliasPermissionsResult,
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
      payload: DescribeConnectionAliasesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeConnectionAliasesRequest,
    output: DescribeConnectionAliasesResult,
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
      payload: DescribeCustomWorkspaceImageImportRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeCustomWorkspaceImageImportRequest,
    output: DescribeCustomWorkspaceImageImportResult,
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
      payload: DescribeImageAssociationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeImageAssociationsRequest,
    output: DescribeImageAssociationsResult,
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
      payload: DescribeIpGroupsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeIpGroupsRequest,
    output: DescribeIpGroupsResult,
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
      payload: DescribeTagsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeTagsRequest,
    output: DescribeTagsResult,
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
      payload: DescribeWorkspaceAssociationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeWorkspaceAssociationsRequest,
    output: DescribeWorkspaceAssociationsResult,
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
      payload: DescribeWorkspaceBundlesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeWorkspaceBundlesRequest,
    output: DescribeWorkspaceBundlesResult,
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
      payload: DescribeWorkspaceDirectoriesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeWorkspaceDirectoriesRequest,
    output: DescribeWorkspaceDirectoriesResult,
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
      payload: DescribeWorkspaceImagePermissionsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeWorkspaceImagePermissionsRequest,
    output: DescribeWorkspaceImagePermissionsResult,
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
      payload: DescribeWorkspaceImagesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeWorkspaceImagesRequest,
    output: DescribeWorkspaceImagesResult,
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
      payload: DescribeWorkspaceSnapshotsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeWorkspaceSnapshotsRequest,
    output: DescribeWorkspaceSnapshotsResult,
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
      payload: DescribeWorkspacesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeWorkspacesRequest,
    output: DescribeWorkspacesResult,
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
      payload: DescribeWorkspacesConnectionStatusRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeWorkspacesConnectionStatusRequest,
    output: DescribeWorkspacesConnectionStatusResult,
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
      payload: DescribeWorkspacesPoolSessionsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeWorkspacesPoolSessionsRequest,
    output: DescribeWorkspacesPoolSessionsResult,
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
      payload: DescribeWorkspacesPoolsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeWorkspacesPoolsRequest,
    output: DescribeWorkspacesPoolsResult,
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorInvalidParameterValuesException,
      workSpacesErrorResourceNotFoundException,
    ],
  }) as const;

const disassociateAccountModelsOperation = () =>
  ({
    name: "DisassociateAccountModels",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.DisassociateAccountModels",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DisassociateAccountModelsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DisassociateAccountModelsRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorConflictException,
      workSpacesErrorThrottlingException,
      workSpacesErrorValidationException,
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
      payload: DisassociateConnectionAliasRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DisassociateConnectionAliasRequest,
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
      payload: DisassociateIpGroupsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DisassociateIpGroupsRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorInvalidParameterValuesException,
      workSpacesErrorInvalidResourceStateException,
      workSpacesErrorOperationNotSupportedException,
      workSpacesErrorResourceNotFoundException,
    ],
  }) as const;

const disassociateWorkspaceAgenticConnectorsOperation = () =>
  ({
    name: "DisassociateWorkspaceAgenticConnectors",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "WorkspacesService.DisassociateWorkspaceAgenticConnectors",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DisassociateWorkspaceAgenticConnectorsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DisassociateWorkspaceAgenticConnectorsRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorConflictException,
      workSpacesErrorResourceNotFoundException,
      workSpacesErrorThrottlingException,
      workSpacesErrorValidationException,
    ],
  }) as const;

const disassociateWorkspaceAgenticContextsOperation = () =>
  ({
    name: "DisassociateWorkspaceAgenticContexts",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.DisassociateWorkspaceAgenticContexts",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DisassociateWorkspaceAgenticContextsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DisassociateWorkspaceAgenticContextsRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorConflictException,
      workSpacesErrorResourceNotFoundException,
      workSpacesErrorThrottlingException,
      workSpacesErrorValidationException,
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
      payload: DisassociateWorkspaceApplicationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DisassociateWorkspaceApplicationRequest,
    output: DisassociateWorkspaceApplicationResult,
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorInvalidParameterValuesException,
      workSpacesErrorOperationNotSupportedException,
      workSpacesErrorResourceInUseException,
      workSpacesErrorResourceNotFoundException,
    ],
  }) as const;

const disassociateWorkspaceModelsOperation = () =>
  ({
    name: "DisassociateWorkspaceModels",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.DisassociateWorkspaceModels",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DisassociateWorkspaceModelsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DisassociateWorkspaceModelsRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorConflictException,
      workSpacesErrorResourceNotFoundException,
      workSpacesErrorThrottlingException,
      workSpacesErrorValidationException,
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
      payload: GetAccountLinkRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetAccountLinkRequest,
    output: GetAccountLinkResult,
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorInternalServerException,
      workSpacesErrorResourceNotFoundException,
      workSpacesErrorValidationException,
    ],
  }) as const;

const getAgenticAccountSetupOperation = () =>
  ({
    name: "GetAgenticAccountSetup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.GetAgenticAccountSetup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetAgenticAccountSetupRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetAgenticAccountSetupRequest,
    output: GetAgenticAccountSetupResult,
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorThrottlingException,
    ],
  }) as const;

const getAgenticContextOperation = () =>
  ({
    name: "GetAgenticContext",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.GetAgenticContext",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetAgenticContextRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetAgenticContextRequest,
    output: GetAgenticContextResult,
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorResourceNotFoundException,
      workSpacesErrorThrottlingException,
      workSpacesErrorValidationException,
    ],
  }) as const;

const getAgenticWorkspaceConfigurationOperation = () =>
  ({
    name: "GetAgenticWorkspaceConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.GetAgenticWorkspaceConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetAgenticWorkspaceConfigurationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetAgenticWorkspaceConfigurationRequest,
    output: GetAgenticWorkspaceConfigurationResult,
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorResourceNotFoundException,
      workSpacesErrorThrottlingException,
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
      payload: ImportClientBrandingRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ImportClientBrandingRequest,
    output: ImportClientBrandingResult,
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
      payload: ImportCustomWorkspaceImageRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ImportCustomWorkspaceImageRequest,
    output: ImportCustomWorkspaceImageResult,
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
      payload: ImportWorkspaceImageRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ImportWorkspaceImageRequest,
    output: ImportWorkspaceImageResult,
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
      payload: ListAccountLinksRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListAccountLinksRequest,
    output: ListAccountLinksResult,
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorInternalServerException,
      workSpacesErrorValidationException,
    ],
  }) as const;

const listAccountModelsOperation = () =>
  ({
    name: "ListAccountModels",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.ListAccountModels",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListAccountModelsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListAccountModelsRequest,
    output: ListAccountModelsResult,
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorThrottlingException,
      workSpacesErrorValidationException,
    ],
  }) as const;

const listAgentEnforcedPoliciesOperation = () =>
  ({
    name: "ListAgentEnforcedPolicies",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.ListAgentEnforcedPolicies",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListAgentEnforcedPoliciesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListAgentEnforcedPoliciesRequest,
    output: ListAgentEnforcedPoliciesResult,
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorThrottlingException,
      workSpacesErrorValidationException,
    ],
  }) as const;

const listAgenticConnectorsOperation = () =>
  ({
    name: "ListAgenticConnectors",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.ListAgenticConnectors",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListAgenticConnectorsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListAgenticConnectorsRequest,
    output: ListAgenticConnectorsResult,
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorThrottlingException,
      workSpacesErrorValidationException,
    ],
  }) as const;

const listAgenticContextsOperation = () =>
  ({
    name: "ListAgenticContexts",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.ListAgenticContexts",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListAgenticContextsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListAgenticContextsRequest,
    output: ListAgenticContextsResult,
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorThrottlingException,
      workSpacesErrorValidationException,
    ],
  }) as const;

const listAgenticPersonaConfigurationsOperation = () =>
  ({
    name: "ListAgenticPersonaConfigurations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.ListAgenticPersonaConfigurations",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListAgenticPersonaConfigurationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListAgenticPersonaConfigurationsRequest,
    output: ListAgenticPersonaConfigurationsResult,
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorThrottlingException,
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
      payload: ListAvailableManagementCidrRangesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListAvailableManagementCidrRangesRequest,
    output: ListAvailableManagementCidrRangesResult,
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorInvalidParameterValuesException,
    ],
  }) as const;

const listSupportedModelsOperation = () =>
  ({
    name: "ListSupportedModels",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.ListSupportedModels",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListSupportedModelsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListSupportedModelsRequest,
    output: ListSupportedModelsResult,
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorThrottlingException,
      workSpacesErrorValidationException,
    ],
  }) as const;

const listWorkspaceEnforcedPoliciesOperation = () =>
  ({
    name: "ListWorkspaceEnforcedPolicies",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.ListWorkspaceEnforcedPolicies",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListWorkspaceEnforcedPoliciesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListWorkspaceEnforcedPoliciesRequest,
    output: ListWorkspaceEnforcedPoliciesResult,
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorThrottlingException,
      workSpacesErrorValidationException,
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
      payload: MigrateWorkspaceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: MigrateWorkspaceRequest,
    output: MigrateWorkspaceResult,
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
      payload: ModifyAccountRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ModifyAccountRequest,
    output: ModifyAccountResult,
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
      payload: ModifyCertificateBasedAuthPropertiesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ModifyCertificateBasedAuthPropertiesRequest,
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
      payload: ModifyClientPropertiesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ModifyClientPropertiesRequest,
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
      payload: ModifyEndpointEncryptionModeRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ModifyEndpointEncryptionModeRequest,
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
      payload: ModifySamlPropertiesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ModifySamlPropertiesRequest,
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
      payload: ModifySelfservicePermissionsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ModifySelfservicePermissionsRequest,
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
      payload: ModifyStreamingPropertiesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ModifyStreamingPropertiesRequest,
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
      payload: ModifyWorkspaceAccessPropertiesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ModifyWorkspaceAccessPropertiesRequest,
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
      payload: ModifyWorkspaceCreationPropertiesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ModifyWorkspaceCreationPropertiesRequest,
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
      payload: ModifyWorkspacePropertiesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ModifyWorkspacePropertiesRequest,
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
      payload: ModifyWorkspaceStateRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ModifyWorkspaceStateRequest,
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
      payload: RebootWorkspacesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: RebootWorkspacesRequest,
    output: RebootWorkspacesResult,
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
      payload: RebuildWorkspacesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: RebuildWorkspacesRequest,
    output: RebuildWorkspacesResult,
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorOperationNotSupportedException,
    ],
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
      payload: RegisterWorkspaceDirectoryRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: RegisterWorkspaceDirectoryRequest,
    output: RegisterWorkspaceDirectoryResult,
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
      payload: RejectAccountLinkInvitationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: RejectAccountLinkInvitationRequest,
    output: RejectAccountLinkInvitationResult,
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
      payload: RestoreWorkspaceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: RestoreWorkspaceRequest,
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
      payload: RevokeIpRulesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: RevokeIpRulesRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorInvalidParameterValuesException,
      workSpacesErrorInvalidResourceStateException,
      workSpacesErrorResourceNotFoundException,
    ],
  }) as const;

const startAgenticAccountSetupOperation = () =>
  ({
    name: "StartAgenticAccountSetup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "WorkspacesService.StartAgenticAccountSetup",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: StartAgenticAccountSetupRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StartAgenticAccountSetupRequest,
    output: StartAgenticAccountSetupResult,
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorThrottlingException,
      workSpacesErrorValidationException,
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
      payload: StartWorkspacesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StartWorkspacesRequest,
    output: StartWorkspacesResult,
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
      payload: StartWorkspacesPoolRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StartWorkspacesPoolRequest,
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
      payload: StopWorkspacesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StopWorkspacesRequest,
    output: StopWorkspacesResult,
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
      payload: StopWorkspacesPoolRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StopWorkspacesPoolRequest,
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
      payload: TerminateWorkspacesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: TerminateWorkspacesRequest,
    output: TerminateWorkspacesResult,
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
      payload: TerminateWorkspacesPoolRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: TerminateWorkspacesPoolRequest,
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
      payload: TerminateWorkspacesPoolSessionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: TerminateWorkspacesPoolSessionRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorInvalidParameterValuesException,
      workSpacesErrorOperationInProgressException,
      workSpacesErrorOperationNotSupportedException,
      workSpacesErrorResourceNotFoundException,
    ],
  }) as const;

const updateAgenticConnectorActivationStatusOperation = () =>
  ({
    name: "UpdateAgenticConnectorActivationStatus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "WorkspacesService.UpdateAgenticConnectorActivationStatus",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateAgenticConnectorActivationStatusRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateAgenticConnectorActivationStatusRequest,
    output: UpdateAgenticConnectorActivationStatusResult,
    errors: [
      workSpacesErrorAccessDeniedException,
      workSpacesErrorConflictException,
      workSpacesErrorResourceNotFoundException,
      workSpacesErrorServiceQuotaExceededException,
      workSpacesErrorThrottlingException,
      workSpacesErrorValidationException,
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
      payload: UpdateConnectClientAddInRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateConnectClientAddInRequest,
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
      payload: UpdateConnectionAliasPermissionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateConnectionAliasPermissionRequest,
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
      payload: UpdateRulesOfIpGroupRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateRulesOfIpGroupRequest,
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
      payload: UpdateWorkspaceBundleRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateWorkspaceBundleRequest,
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
      payload: UpdateWorkspaceImagePermissionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateWorkspaceImagePermissionRequest,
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
      payload: UpdateWorkspacesPoolRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateWorkspacesPoolRequest,
    output: UpdateWorkspacesPoolResult,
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
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(
      acceptAccountLinkInvitationOperation(),
    ),
  );

/** Adds models from the supported model catalog to your account's model list. The operation ignores models that are already on the list. You can specify up to 25 models in a request. If a model isn't in the supported model catalog, the operation returns an error. If the request would exceed the maximum number of models on your account's model list, the operation returns ServiceQuotaExceededException. Success means AWS accepted the request. */
export const makeAssociateAccountModels = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(associateAccountModelsOperation()),
  );

/** Associates an agent-enforced policy with the specified WorkSpace, replacing its current agent-enforced policy. If the WorkSpace can't apply the policy, the policy stays associated and the operation returns PolicyApplyFailedException. If the WorkSpace is in a state that doesn't allow the change, the policy is being deleted, or another request changed the WorkSpace's agent-enforced policy at the same time, the operation returns ConflictException. Success means AWS accepted the request. */
export const makeAssociateAgentEnforcedPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(
      associateAgentEnforcedPolicyOperation(),
    ),
  );

/** Associates the specified connection alias with the specified directory to enable cross-Region redirection. For more information, see Cross-Region Redirection for Amazon WorkSpaces. */
export const makeAssociateConnectionAlias = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(associateConnectionAliasOperation()),
  );

/** Associates the specified IP access control group with the specified directory. Success means AWS accepted the request. */
export const makeAssociateIpGroups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(associateIpGroupsOperation()),
  );

/** Associates agentic connectors with the specified WorkSpace. The operation ignores connectors that are already associated with the WorkSpace. The connectors must be activated for your account. To activate a connector, call UpdateAgenticConnectorActivationStatus. A WorkSpace can have up to 25 connectors. If the request would exceed this limit, the operation returns ServiceQuotaExceededException. Success means AWS accepted the request. */
export const makeAssociateWorkspaceAgenticConnectors = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(
      associateWorkspaceAgenticConnectorsOperation(),
    ),
  );

/** Associates agentic contexts with the specified WorkSpace. The operation ignores contexts that are already associated with the WorkSpace. A WorkSpace can have up to 50 contexts. If the request would exceed this limit, the operation returns ServiceQuotaExceededException. Success means AWS accepted the request. */
export const makeAssociateWorkspaceAgenticContexts = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(
      associateWorkspaceAgenticContextsOperation(),
    ),
  );

/** Associates the specified application to the specified WorkSpace. */
export const makeAssociateWorkspaceApplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(
      associateWorkspaceApplicationOperation(),
    ),
  );

/** Associates a WorkSpace-enforced policy with the specified WorkSpace, replacing its current WorkSpace-enforced policy. If the WorkSpace can't apply the policy, the policy stays associated and the operation returns PolicyApplyFailedException. If the WorkSpace is in a state that doesn't allow the change, the policy is being deleted, or another request changed the WorkSpace's WorkSpace-enforced policy at the same time, the operation returns ConflictException. Success means AWS accepted the request. */
export const makeAssociateWorkspaceEnforcedPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(
      associateWorkspaceEnforcedPolicyOperation(),
    ),
  );

/** Associates models with the specified WorkSpace. The models must be on your account's model list. The operation ignores models that are already associated with the WorkSpace. A WorkSpace can have up to 25 models. If the request would exceed this limit, the operation returns ServiceQuotaExceededException. Success means AWS accepted the request. */
export const makeAssociateWorkspaceModels = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(associateWorkspaceModelsOperation()),
  );

/** Adds one or more rules to the specified IP access control group. Success means AWS accepted the request. */
export const makeAuthorizeIpRules = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(authorizeIpRulesOperation()),
  );

/** Describes the specified agent-enforced policies. */
export const makeBatchGetAgentEnforcedPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(
      batchGetAgentEnforcedPolicyOperation(),
    ),
  );

/** Describes the specified agent runtimes. */
export const makeBatchGetAgentRuntime = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(batchGetAgentRuntimeOperation()),
  );

/** Describes the specified agentic connectors. */
export const makeBatchGetAgenticConnector = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(batchGetAgenticConnectorOperation()),
  );

/** Describes the specified agentic contexts, without their bodies. To get the body of a context, call GetAgenticContext. If you don't have permission to describe any one of the specified contexts, the operation returns AccessDeniedException and no results. */
export const makeBatchGetAgenticContextMetadata = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(
      batchGetAgenticContextMetadataOperation(),
    ),
  );

/** Describes the specified agentic persona configurations. If you don't have permission to describe any one of the specified persona configurations, the operation returns AccessDeniedException and no results. */
export const makeBatchGetAgenticPersonaConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(
      batchGetAgenticPersonaConfigurationOperation(),
    ),
  );

/** Describes the specified models from the supported model catalog. */
export const makeBatchGetModel = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(batchGetModelOperation()),
  );

/** Describes the specified WorkSpace-enforced policies. */
export const makeBatchGetWorkspaceEnforcedPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(
      batchGetWorkspaceEnforcedPolicyOperation(),
    ),
  );

/** Copies the specified image from the specified Region to the current Region. For more information about copying images, see Copy a Custom WorkSpaces Image. */
export const makeCopyWorkspaceImage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(copyWorkspaceImageOperation()),
  );

/** Creates the account link invitation. */
export const makeCreateAccountLinkInvitation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(
      createAccountLinkInvitationOperation(),
    ),
  );

/** Creates an agent-enforced policy, which the agent on the WorkSpace applies. The name must be unique among the agent-enforced policies in your account. If it isn't, the operation returns ConflictException, and its ResourceId identifies the existing policy. If your account would exceed its maximum number of agent-enforced policies, the operation returns ServiceQuotaExceededException. */
export const makeCreateAgentEnforcedPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(createAgentEnforcedPolicyOperation()),
  );

/** Creates an agentic context, which is Markdown content that the service writes to a file on the WorkSpace for the agent to use. The name must be unique among the contexts in your account. If it isn't, the operation returns ConflictException, and its ResourceId identifies the existing context. If the tags would exceed the limit of 50 tags per resource, the operation returns ServiceQuotaExceededException. */
export const makeCreateAgenticContext = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(createAgenticContextOperation()),
  );

/** Creates an Amazon WorkSpaces agentic persona configuration with the specified models, connectors, contexts, and enforced policies. The name must be unique among the persona configurations in your account. */
export const makeCreateAgenticPersonaConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(
      createAgenticPersonaConfigurationOperation(),
    ),
  );

/** Creates a client-add-in for Connect Customer within a directory. You can create only one Connect Customer client add-in within a directory. */
export const makeCreateConnectClientAddIn = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(createConnectClientAddInOperation()),
  );

/** Creates the specified connection alias for use with cross-Region redirection. For more information, see Cross-Region Redirection for Amazon WorkSpaces. */
export const makeCreateConnectionAlias = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(createConnectionAliasOperation()),
  );

/** Creates an IP access control group. */
export const makeCreateIpGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(createIpGroupOperation()),
  );

/** Creates a standby WorkSpace in a secondary Region. */
export const makeCreateStandbyWorkspaces = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(createStandbyWorkspacesOperation()),
  );

/** Creates the specified tags for the specified WorkSpaces resource. Success means AWS accepted the request. */
export const makeCreateTags = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(createTagsOperation()),
  );

/** Creates a new updated WorkSpace image based on the specified source image. The new updated WorkSpace image has the latest drivers and other updates required by the Amazon WorkSpaces components. */
export const makeCreateUpdatedWorkspaceImage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(
      createUpdatedWorkspaceImageOperation(),
    ),
  );

/** Creates the specified WorkSpace bundle. For more information about creating WorkSpace bundles, see Create a Custom WorkSpaces Image and Bundle. */
export const makeCreateWorkspaceBundle = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(createWorkspaceBundleOperation()),
  );

/** Creates a WorkSpace-enforced policy, which the WorkSpace applies. The name must be unique among the WorkSpace-enforced policies in your account. If it isn't, the operation returns ConflictException, and its ResourceId identifies the existing policy. If your account would exceed its maximum number of WorkSpace-enforced policies, the operation returns ServiceQuotaExceededException. */
export const makeCreateWorkspaceEnforcedPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(
      createWorkspaceEnforcedPolicyOperation(),
    ),
  );

/** Creates a new WorkSpace image from an existing WorkSpace. */
export const makeCreateWorkspaceImage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(createWorkspaceImageOperation()),
  );

/** Creates one or more WorkSpaces. */
export const makeCreateWorkspaces = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(createWorkspacesOperation()),
  );

/** End of support notice: On December 31, 2027, Amazon Web Services will end support for Amazon WorkSpaces Pools. After December 31, 2027, you will no longer be able to access the Amazon WorkSpaces Pools console or Amazon WorkSpaces Pools resources. For more information, see Amazon WorkSpaces Pools end of support. */
export const makeCreateWorkspacesPool = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(createWorkspacesPoolOperation()),
  );

/** Deletes the account link invitation. */
export const makeDeleteAccountLinkInvitation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(
      deleteAccountLinkInvitationOperation(),
    ),
  );

/** Deletes an agent-enforced policy that you created. You can't undo this action. You can't delete a policy that Amazon owns. If you try, the operation returns ValidationException. You can't delete a policy that a persona configuration or a WorkSpace uses. If you try, the operation returns ConflictException, and its ResourceId identifies a persona configuration or WorkSpace that uses the policy. Success means AWS accepted the request. */
export const makeDeleteAgentEnforcedPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(deleteAgentEnforcedPolicyOperation()),
  );

/** Deletes an agentic context. You can't undo this action. You can't delete a context that a persona configuration or WorkSpace uses. If you try, the operation returns ConflictException, and its ResourceId identifies a persona configuration or WorkSpace that uses the context. Success means AWS accepted the request. */
export const makeDeleteAgenticContext = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(deleteAgenticContextOperation()),
  );

/** Deletes an agentic persona configuration. You can't undo this action. Deleting a persona configuration doesn't affect WorkSpaces that you already created with it. If another request is already deleting the persona configuration, the operation returns ConflictException. Success means AWS accepted the request. */
export const makeDeleteAgenticPersonaConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(
      deleteAgenticPersonaConfigurationOperation(),
    ),
  );

/** Deletes customized client branding. Client branding allows you to customize your WorkSpace's client login portal. You can tailor your login portal company logo, the support email address, support link, link to reset password, and a custom message for users trying to sign in. Success means AWS accepted the request. */
export const makeDeleteClientBranding = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(deleteClientBrandingOperation()),
  );

/** Deletes a client-add-in for Connect Customer that is configured within a directory. Success means AWS accepted the request. */
export const makeDeleteConnectClientAddIn = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(deleteConnectClientAddInOperation()),
  );

/** Deletes the specified connection alias. For more information, see Cross-Region Redirection for Amazon WorkSpaces. Success means AWS accepted the request. */
export const makeDeleteConnectionAlias = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(deleteConnectionAliasOperation()),
  );

/** Deletes the specified IP access control group. Success means AWS accepted the request. */
export const makeDeleteIpGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(deleteIpGroupOperation()),
  );

/** Deletes the specified tags from the specified WorkSpaces resource. Success means AWS accepted the request. */
export const makeDeleteTags = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(deleteTagsOperation()),
  );

/** Deletes the specified WorkSpace bundle. For more information about deleting WorkSpace bundles, see Delete a Custom WorkSpaces Bundle or Image. Success means AWS accepted the request. */
export const makeDeleteWorkspaceBundle = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(deleteWorkspaceBundleOperation()),
  );

/** Deletes a WorkSpace-enforced policy that you created. You can't undo this action. You can't delete a policy that Amazon owns. If you try, the operation returns ValidationException. You can't delete a policy that a persona configuration or a WorkSpace uses. If you try, the operation returns ConflictException, and its ResourceId identifies a persona configuration or WorkSpace that uses the policy. Success means AWS accepted the request. */
export const makeDeleteWorkspaceEnforcedPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(
      deleteWorkspaceEnforcedPolicyOperation(),
    ),
  );

/** Deletes the specified image from your account. To delete an image, you must first delete any bundles that are associated with the image and unshare the image if it is shared with other accounts. Success means AWS accepted the request. */
export const makeDeleteWorkspaceImage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(deleteWorkspaceImageOperation()),
  );

/** Deploys associated applications to the specified WorkSpace */
export const makeDeployWorkspaceApplications = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(
      deployWorkspaceApplicationsOperation(),
    ),
  );

/** Deregisters the specified directory. This operation is asynchronous and returns before the WorkSpace directory is deregistered. If any WorkSpaces are registered to this directory, you must remove them before you can deregister the directory. Success means AWS accepted the request. */
export const makeDeregisterWorkspaceDirectory = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(
      deregisterWorkspaceDirectoryOperation(),
    ),
  );

/** Retrieves a list that describes the configuration of Bring Your Own License (BYOL) for the specified account. */
export const makeDescribeAccount = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(describeAccountOperation()),
  );

/** Retrieves a list that describes modifications to the configuration of Bring Your Own License (BYOL) for the specified account. */
export const makeDescribeAccountModifications = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(
      describeAccountModificationsOperation(),
    ),
  );

/** Describes the associations between the application and the specified associated resources. This call returns one page. Use describeApplicationAssociationsPages to read subsequent pages. */
export const makeDescribeApplicationAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(
      describeApplicationAssociationsOperation(),
    ),
  );

/** Describes the specified applications by filtering based on their compute types, license availability, operating systems, and owners. This call returns one page. Use describeApplicationsPages to read subsequent pages. */
export const makeDescribeApplications = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(describeApplicationsOperation()),
  );

/** Describes the associations between the applications and the specified bundle. */
export const makeDescribeBundleAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(describeBundleAssociationsOperation()),
  );

/** Describes the specified client branding. Client branding allows you to customize the log in page of various device types for your users. You can add your company logo, the support email address, support link, link to reset password, and a custom message for users trying to sign in. */
export const makeDescribeClientBranding = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(describeClientBrandingOperation()),
  );

/** Retrieves a list that describes one or more specified Amazon WorkSpaces clients. */
export const makeDescribeClientProperties = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(describeClientPropertiesOperation()),
  );

/** Retrieves a list of Connect Customer client add-ins that have been created. */
export const makeDescribeConnectClientAddIns = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(
      describeConnectClientAddInsOperation(),
    ),
  );

/** Describes the permissions that the owner of a connection alias has granted to another Amazon Web Services account for the specified connection alias. For more information, see Cross-Region Redirection for Amazon WorkSpaces. */
export const makeDescribeConnectionAliasPermissions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(
      describeConnectionAliasPermissionsOperation(),
    ),
  );

/** Retrieves a list that describes the connection aliases used for cross-Region redirection. For more information, see Cross-Region Redirection for Amazon WorkSpaces. */
export const makeDescribeConnectionAliases = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(describeConnectionAliasesOperation()),
  );

/** Retrieves information about a WorkSpace BYOL image being imported via ImportCustomWorkspaceImage. */
export const makeDescribeCustomWorkspaceImageImport = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(
      describeCustomWorkspaceImageImportOperation(),
    ),
  );

/** Describes the associations between the applications and the specified image. */
export const makeDescribeImageAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(describeImageAssociationsOperation()),
  );

/** Describes one or more of your IP access control groups. */
export const makeDescribeIpGroups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(describeIpGroupsOperation()),
  );

/** Describes the specified tags for the specified WorkSpaces resource. */
export const makeDescribeTags = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(describeTagsOperation()),
  );

/** Describes the associations betweens applications and the specified WorkSpace. */
export const makeDescribeWorkspaceAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(
      describeWorkspaceAssociationsOperation(),
    ),
  );

/** Retrieves a list that describes the available WorkSpace bundles. This call returns one page. Use describeWorkspaceBundlesPages to read subsequent pages. */
export const makeDescribeWorkspaceBundles = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(describeWorkspaceBundlesOperation()),
  );

/** Describes the available directories that are registered with Amazon WorkSpaces. This call returns one page. Use describeWorkspaceDirectoriesPages to read subsequent pages. */
export const makeDescribeWorkspaceDirectories = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(
      describeWorkspaceDirectoriesOperation(),
    ),
  );

/** Describes the permissions that the owner of an image has granted to other Amazon Web Services accounts for an image. */
export const makeDescribeWorkspaceImagePermissions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(
      describeWorkspaceImagePermissionsOperation(),
    ),
  );

/** Retrieves a list that describes one or more specified images, if the image identifiers are provided. Otherwise, all images in the account are described. */
export const makeDescribeWorkspaceImages = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(describeWorkspaceImagesOperation()),
  );

/** Describes the snapshots for the specified WorkSpace. */
export const makeDescribeWorkspaceSnapshots = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(describeWorkspaceSnapshotsOperation()),
  );

/** Describes the specified WorkSpaces. This call returns one page. Use describeWorkspacesPages to read subsequent pages. */
export const makeDescribeWorkspaces = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(describeWorkspacesOperation()),
  );

/** Describes the connection status of the specified WorkSpaces. */
export const makeDescribeWorkspacesConnectionStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(
      describeWorkspacesConnectionStatusOperation(),
    ),
  );

/** End of support notice: On December 31, 2027, Amazon Web Services will end support for Amazon WorkSpaces Pools. After December 31, 2027, you will no longer be able to access the Amazon WorkSpaces Pools console or Amazon WorkSpaces Pools resources. For more information, see Amazon WorkSpaces Pools end of support. */
export const makeDescribeWorkspacesPoolSessions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(
      describeWorkspacesPoolSessionsOperation(),
    ),
  );

/** End of support notice: On December 31, 2027, Amazon Web Services will end support for Amazon WorkSpaces Pools. After December 31, 2027, you will no longer be able to access the Amazon WorkSpaces Pools console or Amazon WorkSpaces Pools resources. For more information, see Amazon WorkSpaces Pools end of support. */
export const makeDescribeWorkspacesPools = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(describeWorkspacesPoolsOperation()),
  );

/** Removes models from your account's model list. The operation ignores models that aren't on the list. WorkSpaces and persona configurations that use a removed model continue to reference it in their configuration, but the service blocks requests to the model. Your account must keep at least one model. If the request would remove the last model, the operation returns ValidationException. Success means AWS accepted the request. */
export const makeDisassociateAccountModels = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(disassociateAccountModelsOperation()),
  );

/** Disassociates a connection alias from a directory. Disassociating a connection alias disables cross-Region redirection between two directories in different Regions. For more information, see Cross-Region Redirection for Amazon WorkSpaces. Success means AWS accepted the request. */
export const makeDisassociateConnectionAlias = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(
      disassociateConnectionAliasOperation(),
    ),
  );

/** Disassociates the specified IP access control group from the specified directory. Success means AWS accepted the request. */
export const makeDisassociateIpGroups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(disassociateIpGroupsOperation()),
  );

/** Disassociates agentic connectors from the specified WorkSpace. The operation ignores connectors that aren't associated with the WorkSpace. If the WorkSpace is in a state that doesn't allow the change, the operation returns ConflictException. Success means AWS accepted the request. */
export const makeDisassociateWorkspaceAgenticConnectors = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(
      disassociateWorkspaceAgenticConnectorsOperation(),
    ),
  );

/** Disassociates agentic contexts from the specified WorkSpace. The operation ignores contexts that aren't associated with the WorkSpace. If the WorkSpace is in a state that doesn't allow the change, the operation returns ConflictException. Success means AWS accepted the request. */
export const makeDisassociateWorkspaceAgenticContexts = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(
      disassociateWorkspaceAgenticContextsOperation(),
    ),
  );

/** Disassociates the specified application from a WorkSpace. */
export const makeDisassociateWorkspaceApplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(
      disassociateWorkspaceApplicationOperation(),
    ),
  );

/** Disassociates models from the specified WorkSpace. The operation ignores models that aren't associated with the WorkSpace. A WorkSpace must keep at least one model. If the request would remove the last model, the operation returns ValidationException. If the WorkSpace is in a state that doesn't allow the change, the operation returns ConflictException. Success means AWS accepted the request. */
export const makeDisassociateWorkspaceModels = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(
      disassociateWorkspaceModelsOperation(),
    ),
  );

/** Retrieves account link information. */
export const makeGetAccountLink = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(getAccountLinkOperation()),
  );

/** Describes the agentic setup of your account in the current Region. If you haven't set up your account, the status is NOT_SET_UP. */
export const makeGetAgenticAccountSetup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(getAgenticAccountSetupOperation()),
  );

/** Describes an agentic context, including its body. */
export const makeGetAgenticContext = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(getAgenticContextOperation()),
  );

/** Describes the agentic configuration of the specified WorkSpace, including its models, agent runtime, connectors, contexts, enforced policies, and agent health. */
export const makeGetAgenticWorkspaceConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(
      getAgenticWorkspaceConfigurationOperation(),
    ),
  );

/** Imports client branding. Client branding allows you to customize your WorkSpace's client login portal. You can tailor your login portal company logo, the support email address, support link, link to reset password, and a custom message for users trying to sign in. */
export const makeImportClientBranding = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(importClientBrandingOperation()),
  );

/** Imports the specified Windows 10 or 11 Bring Your Own License (BYOL) image into Amazon WorkSpaces using EC2 Image Builder. The image must be an already licensed image that is in your Amazon Web Services account, and you must own the image. For more information about creating BYOL images, see Bring Your Own Windows Desktop Licenses. */
export const makeImportCustomWorkspaceImage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(importCustomWorkspaceImageOperation()),
  );

/** Imports the specified Windows 10 or 11 Bring Your Own License (BYOL) image into Amazon WorkSpaces. The image must be an already licensed Amazon EC2 image that is in your Amazon Web Services account, and you must own the image. For more information about creating BYOL images, see Bring Your Own Windows Desktop Licenses. */
export const makeImportWorkspaceImage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(importWorkspaceImageOperation()),
  );

/** Lists all account links. This call returns one page. Use listAccountLinksPages to read subsequent pages. */
export const makeListAccountLinks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(listAccountLinksOperation()),
  );

/** Lists the models on your account's model list, sorted by model ID. This operation is paginated. To get the next page, pass the NextToken from the previous response. This call returns one page. Use listAccountModelsPages to read subsequent pages. */
export const makeListAccountModels = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(listAccountModelsOperation()),
  );

/** Lists the agent-enforced policies that you can use, including policies that Amazon owns. This operation is paginated. To get the next page, pass the NextToken from the previous response. This call returns one page. Use listAgentEnforcedPoliciesPages to read subsequent pages. */
export const makeListAgentEnforcedPolicies = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(listAgentEnforcedPoliciesOperation()),
  );

/** Lists the agentic connectors available to your account, with their activation status. This operation is paginated. To get the next page, pass the NextToken from the previous response. This call returns one page. Use listAgenticConnectorsPages to read subsequent pages. */
export const makeListAgenticConnectors = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(listAgenticConnectorsOperation()),
  );

/** Lists the agentic contexts in your account. This operation is paginated. To get the next page, pass the NextToken from the previous response. This call returns one page. Use listAgenticContextsPages to read subsequent pages. */
export const makeListAgenticContexts = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(listAgenticContextsOperation()),
  );

/** Lists the agentic persona configurations in your account. This operation is paginated. To get the next page, pass the NextToken from the previous response. This call returns one page. Use listAgenticPersonaConfigurationsPages to read subsequent pages. */
export const makeListAgenticPersonaConfigurations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(
      listAgenticPersonaConfigurationsOperation(),
    ),
  );

/** Retrieves a list of IP address ranges, specified as IPv4 CIDR blocks, that you can use for the network management interface when you enable Bring Your Own License (BYOL). */
export const makeListAvailableManagementCidrRanges = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(
      listAvailableManagementCidrRangesOperation(),
    ),
  );

/** Lists the models that you can add to your account's model list, sorted by model ID. This operation is paginated. To get the next page, pass the NextToken from the previous response. This call returns one page. Use listSupportedModelsPages to read subsequent pages. */
export const makeListSupportedModels = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(listSupportedModelsOperation()),
  );

/** Lists the WorkSpace-enforced policies that you can use, including policies that Amazon owns. This operation is paginated. To get the next page, pass the NextToken from the previous response. This call returns one page. Use listWorkspaceEnforcedPoliciesPages to read subsequent pages. */
export const makeListWorkspaceEnforcedPolicies = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(
      listWorkspaceEnforcedPoliciesOperation(),
    ),
  );

/** Migrates a WorkSpace from one operating system or bundle type to another, while retaining the data on the user volume. */
export const makeMigrateWorkspace = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(migrateWorkspaceOperation()),
  );

/** Modifies the configuration of Bring Your Own License (BYOL) for the specified account. */
export const makeModifyAccount = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(modifyAccountOperation()),
  );

/** Modifies the properties of the certificate-based authentication you want to use with your WorkSpaces. Success means AWS accepted the request. */
export const makeModifyCertificateBasedAuthProperties = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(
      modifyCertificateBasedAuthPropertiesOperation(),
    ),
  );

/** Modifies the properties of the specified Amazon WorkSpaces clients. Success means AWS accepted the request. */
export const makeModifyClientProperties = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(modifyClientPropertiesOperation()),
  );

/** Modifies the endpoint encryption mode that allows you to configure the specified directory between Standard TLS and FIPS 140-2 validated mode. Success means AWS accepted the request. */
export const makeModifyEndpointEncryptionMode = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(
      modifyEndpointEncryptionModeOperation(),
    ),
  );

/** Modifies multiple properties related to SAML 2.0 authentication, including the enablement status, user access URL, and relay state parameter name that are used for configuring federation with an SAML 2.0 identity provider. Success means AWS accepted the request. */
export const makeModifySamlProperties = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(modifySamlPropertiesOperation()),
  );

/** Modifies the self-service WorkSpace management capabilities for your users. For more information, see Enable Self-Service WorkSpace Management Capabilities for Your Users. Success means AWS accepted the request. */
export const makeModifySelfservicePermissions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(
      modifySelfservicePermissionsOperation(),
    ),
  );

/** Modifies the specified streaming properties. Success means AWS accepted the request. */
export const makeModifyStreamingProperties = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(modifyStreamingPropertiesOperation()),
  );

/** Specifies which devices and operating systems users can use to access their WorkSpaces. For more information, see Control Device Access. Success means AWS accepted the request. */
export const makeModifyWorkspaceAccessProperties = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(
      modifyWorkspaceAccessPropertiesOperation(),
    ),
  );

/** Modify the default properties used to create WorkSpaces. Success means AWS accepted the request. */
export const makeModifyWorkspaceCreationProperties = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(
      modifyWorkspaceCreationPropertiesOperation(),
    ),
  );

/** Modifies the specified WorkSpace properties. For important information about how to modify the size of the root and user volumes, see Modify a WorkSpace. Success means AWS accepted the request. */
export const makeModifyWorkspaceProperties = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(modifyWorkspacePropertiesOperation()),
  );

/** Sets the state of the specified WorkSpace. Success means AWS accepted the request. */
export const makeModifyWorkspaceState = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(modifyWorkspaceStateOperation()),
  );

/** Reboots the specified WorkSpaces. */
export const makeRebootWorkspaces = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(rebootWorkspacesOperation()),
  );

/** Rebuilds the specified WorkSpace. */
export const makeRebuildWorkspaces = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(rebuildWorkspacesOperation()),
  );

/** Registers the specified directory. This operation is asynchronous and returns before the WorkSpace directory is registered. If this is the first time you are registering a directory, you will need to create the workspaces_DefaultRole role before you can register a directory. For more information, see Creating the workspaces_DefaultRole Role. */
export const makeRegisterWorkspaceDirectory = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(registerWorkspaceDirectoryOperation()),
  );

/** Rejects the account link invitation. */
export const makeRejectAccountLinkInvitation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(
      rejectAccountLinkInvitationOperation(),
    ),
  );

/** Restores the specified WorkSpace to its last known healthy state. Success means AWS accepted the request. */
export const makeRestoreWorkspace = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(restoreWorkspaceOperation()),
  );

/** Removes one or more rules from the specified IP access control group. Success means AWS accepted the request. */
export const makeRevokeIpRules = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(revokeIpRulesOperation()),
  );

/** Starts setting up Agentic WorkSpaces for your account in the current Region. Setup is asynchronous. To track its progress, call GetAgenticAccountSetup. If setup fails, this operation doesn't return an error. Instead, GetAgenticAccountSetup returns the SETUP_FAILED status. */
export const makeStartAgenticAccountSetup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(startAgenticAccountSetupOperation()),
  );

/** Starts the specified WorkSpaces. */
export const makeStartWorkspaces = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(startWorkspacesOperation()),
  );

/** End of support notice: On December 31, 2027, Amazon Web Services will end support for Amazon WorkSpaces Pools. After December 31, 2027, you will no longer be able to access the Amazon WorkSpaces Pools console or Amazon WorkSpaces Pools resources. For more information, see Amazon WorkSpaces Pools end of support. Success means AWS accepted the request. */
export const makeStartWorkspacesPool = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(startWorkspacesPoolOperation()),
  );

/** Stops the specified WorkSpaces. */
export const makeStopWorkspaces = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(stopWorkspacesOperation()),
  );

/** End of support notice: On December 31, 2027, Amazon Web Services will end support for Amazon WorkSpaces Pools. After December 31, 2027, you will no longer be able to access the Amazon WorkSpaces Pools console or Amazon WorkSpaces Pools resources. For more information, see Amazon WorkSpaces Pools end of support. Success means AWS accepted the request. */
export const makeStopWorkspacesPool = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(stopWorkspacesPoolOperation()),
  );

/** Terminates the specified WorkSpaces. */
export const makeTerminateWorkspaces = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(terminateWorkspacesOperation()),
  );

/** End of support notice: On December 31, 2027, Amazon Web Services will end support for Amazon WorkSpaces Pools. After December 31, 2027, you will no longer be able to access the Amazon WorkSpaces Pools console or Amazon WorkSpaces Pools resources. For more information, see Amazon WorkSpaces Pools end of support. Success means AWS accepted the request. */
export const makeTerminateWorkspacesPool = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(terminateWorkspacesPoolOperation()),
  );

/** End of support notice: On December 31, 2027, Amazon Web Services will end support for Amazon WorkSpaces Pools. After December 31, 2027, you will no longer be able to access the Amazon WorkSpaces Pools console or Amazon WorkSpaces Pools resources. For more information, see Amazon WorkSpaces Pools end of support. Success means AWS accepted the request. */
export const makeTerminateWorkspacesPoolSession = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(
      terminateWorkspacesPoolSessionOperation(),
    ),
  );

/** Activates or deactivates an agentic connector for your account. Your account setup must be READY first. The change is asynchronous. To track it, check the connector's ActivationStatus. You can repeat the same change safely. An account can have up to 25 activated connectors. If activating a connector would exceed this limit, the operation returns ServiceQuotaExceededException. */
export const makeUpdateAgenticConnectorActivationStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(
      updateAgenticConnectorActivationStatusOperation(),
    ),
  );

/** Updates a Connect Customer client add-in. Use this action to update the name and endpoint URL of a Connect Customer client add-in. Success means AWS accepted the request. */
export const makeUpdateConnectClientAddIn = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(updateConnectClientAddInOperation()),
  );

/** Shares or unshares a connection alias with one account by specifying whether that account has permission to associate the connection alias with a directory. If the association permission is granted, the connection alias is shared with that account. If the association permission is revoked, the connection alias is unshared with the account. For more information, see Cross-Region Redirection for Amazon WorkSpaces. Success means AWS accepted the request. */
export const makeUpdateConnectionAliasPermission = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(
      updateConnectionAliasPermissionOperation(),
    ),
  );

/** Replaces the current rules of the specified IP access control group with the specified rules. Success means AWS accepted the request. */
export const makeUpdateRulesOfIpGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(updateRulesOfIpGroupOperation()),
  );

/** Updates a WorkSpace bundle with a new image. For more information about updating WorkSpace bundles, see Update a Custom WorkSpaces Bundle. Success means AWS accepted the request. */
export const makeUpdateWorkspaceBundle = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(updateWorkspaceBundleOperation()),
  );

/** Shares or unshares an image with one account in the same Amazon Web Services Region by specifying whether that account has permission to copy the image. If the copy image permission is granted, the image is shared with that account. If the copy image permission is revoked, the image is unshared with the account. Success means AWS accepted the request. */
export const makeUpdateWorkspaceImagePermission = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(
      updateWorkspaceImagePermissionOperation(),
    ),
  );

/** End of support notice: On December 31, 2027, Amazon Web Services will end support for Amazon WorkSpaces Pools. After December 31, 2027, you will no longer be able to access the Amazon WorkSpaces Pools console or Amazon WorkSpaces Pools resources. For more information, see Amazon WorkSpaces Pools end of support. */
export const makeUpdateWorkspacesPool = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesService)(updateWorkspacesPoolOperation()),
  );

/** The makeWorkSpacesClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeWorkSpacesClient = /* @__PURE__ */ map(AwsClient, (aws) => {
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
  const listAccountModelsOperationDefinition = listAccountModelsOperation();
  const listAgentEnforcedPoliciesOperationDefinition =
    listAgentEnforcedPoliciesOperation();
  const listAgenticConnectorsOperationDefinition =
    listAgenticConnectorsOperation();
  const listAgenticContextsOperationDefinition = listAgenticContextsOperation();
  const listAgenticPersonaConfigurationsOperationDefinition =
    listAgenticPersonaConfigurationsOperation();
  const listSupportedModelsOperationDefinition = listSupportedModelsOperation();
  const listWorkspaceEnforcedPoliciesOperationDefinition =
    listWorkspaceEnforcedPoliciesOperation();
  return {
    /** Accepts the account link invitation. */
    acceptAccountLinkInvitation: bindOperation(
      acceptAccountLinkInvitationOperation(),
    ),
    /** Adds models from the supported model catalog to your account's model list. The operation ignores models that are already on the list. You can specify up to 25 models in a request. If a model isn't in the supported model catalog, the operation returns an error. If the request would exceed the maximum number of models on your account's model list, the operation returns ServiceQuotaExceededException. Success means AWS accepted the request. */
    associateAccountModels: bindOperation(associateAccountModelsOperation()),
    /** Associates an agent-enforced policy with the specified WorkSpace, replacing its current agent-enforced policy. If the WorkSpace can't apply the policy, the policy stays associated and the operation returns PolicyApplyFailedException. If the WorkSpace is in a state that doesn't allow the change, the policy is being deleted, or another request changed the WorkSpace's agent-enforced policy at the same time, the operation returns ConflictException. Success means AWS accepted the request. */
    associateAgentEnforcedPolicy: bindOperation(
      associateAgentEnforcedPolicyOperation(),
    ),
    /** Associates the specified connection alias with the specified directory to enable cross-Region redirection. For more information, see Cross-Region Redirection for Amazon WorkSpaces. */
    associateConnectionAlias: bindOperation(
      associateConnectionAliasOperation(),
    ),
    /** Associates the specified IP access control group with the specified directory. Success means AWS accepted the request. */
    associateIpGroups: bindOperation(associateIpGroupsOperation()),
    /** Associates agentic connectors with the specified WorkSpace. The operation ignores connectors that are already associated with the WorkSpace. The connectors must be activated for your account. To activate a connector, call UpdateAgenticConnectorActivationStatus. A WorkSpace can have up to 25 connectors. If the request would exceed this limit, the operation returns ServiceQuotaExceededException. Success means AWS accepted the request. */
    associateWorkspaceAgenticConnectors: bindOperation(
      associateWorkspaceAgenticConnectorsOperation(),
    ),
    /** Associates agentic contexts with the specified WorkSpace. The operation ignores contexts that are already associated with the WorkSpace. A WorkSpace can have up to 50 contexts. If the request would exceed this limit, the operation returns ServiceQuotaExceededException. Success means AWS accepted the request. */
    associateWorkspaceAgenticContexts: bindOperation(
      associateWorkspaceAgenticContextsOperation(),
    ),
    /** Associates the specified application to the specified WorkSpace. */
    associateWorkspaceApplication: bindOperation(
      associateWorkspaceApplicationOperation(),
    ),
    /** Associates a WorkSpace-enforced policy with the specified WorkSpace, replacing its current WorkSpace-enforced policy. If the WorkSpace can't apply the policy, the policy stays associated and the operation returns PolicyApplyFailedException. If the WorkSpace is in a state that doesn't allow the change, the policy is being deleted, or another request changed the WorkSpace's WorkSpace-enforced policy at the same time, the operation returns ConflictException. Success means AWS accepted the request. */
    associateWorkspaceEnforcedPolicy: bindOperation(
      associateWorkspaceEnforcedPolicyOperation(),
    ),
    /** Associates models with the specified WorkSpace. The models must be on your account's model list. The operation ignores models that are already associated with the WorkSpace. A WorkSpace can have up to 25 models. If the request would exceed this limit, the operation returns ServiceQuotaExceededException. Success means AWS accepted the request. */
    associateWorkspaceModels: bindOperation(
      associateWorkspaceModelsOperation(),
    ),
    /** Adds one or more rules to the specified IP access control group. Success means AWS accepted the request. */
    authorizeIpRules: bindOperation(authorizeIpRulesOperation()),
    /** Describes the specified agent-enforced policies. */
    batchGetAgentEnforcedPolicy: bindOperation(
      batchGetAgentEnforcedPolicyOperation(),
    ),
    /** Describes the specified agent runtimes. */
    batchGetAgentRuntime: bindOperation(batchGetAgentRuntimeOperation()),
    /** Describes the specified agentic connectors. */
    batchGetAgenticConnector: bindOperation(
      batchGetAgenticConnectorOperation(),
    ),
    /** Describes the specified agentic contexts, without their bodies. To get the body of a context, call GetAgenticContext. If you don't have permission to describe any one of the specified contexts, the operation returns AccessDeniedException and no results. */
    batchGetAgenticContextMetadata: bindOperation(
      batchGetAgenticContextMetadataOperation(),
    ),
    /** Describes the specified agentic persona configurations. If you don't have permission to describe any one of the specified persona configurations, the operation returns AccessDeniedException and no results. */
    batchGetAgenticPersonaConfiguration: bindOperation(
      batchGetAgenticPersonaConfigurationOperation(),
    ),
    /** Describes the specified models from the supported model catalog. */
    batchGetModel: bindOperation(batchGetModelOperation()),
    /** Describes the specified WorkSpace-enforced policies. */
    batchGetWorkspaceEnforcedPolicy: bindOperation(
      batchGetWorkspaceEnforcedPolicyOperation(),
    ),
    /** Copies the specified image from the specified Region to the current Region. For more information about copying images, see Copy a Custom WorkSpaces Image. */
    copyWorkspaceImage: bindOperation(copyWorkspaceImageOperation()),
    /** Creates the account link invitation. */
    createAccountLinkInvitation: bindOperation(
      createAccountLinkInvitationOperation(),
    ),
    /** Creates an agent-enforced policy, which the agent on the WorkSpace applies. The name must be unique among the agent-enforced policies in your account. If it isn't, the operation returns ConflictException, and its ResourceId identifies the existing policy. If your account would exceed its maximum number of agent-enforced policies, the operation returns ServiceQuotaExceededException. */
    createAgentEnforcedPolicy: bindOperation(
      createAgentEnforcedPolicyOperation(),
    ),
    /** Creates an agentic context, which is Markdown content that the service writes to a file on the WorkSpace for the agent to use. The name must be unique among the contexts in your account. If it isn't, the operation returns ConflictException, and its ResourceId identifies the existing context. If the tags would exceed the limit of 50 tags per resource, the operation returns ServiceQuotaExceededException. */
    createAgenticContext: bindOperation(createAgenticContextOperation()),
    /** Creates an Amazon WorkSpaces agentic persona configuration with the specified models, connectors, contexts, and enforced policies. The name must be unique among the persona configurations in your account. */
    createAgenticPersonaConfiguration: bindOperation(
      createAgenticPersonaConfigurationOperation(),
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
    createStandbyWorkspaces: bindOperation(createStandbyWorkspacesOperation()),
    /** Creates the specified tags for the specified WorkSpaces resource. Success means AWS accepted the request. */
    createTags: bindOperation(createTagsOperation()),
    /** Creates a new updated WorkSpace image based on the specified source image. The new updated WorkSpace image has the latest drivers and other updates required by the Amazon WorkSpaces components. */
    createUpdatedWorkspaceImage: bindOperation(
      createUpdatedWorkspaceImageOperation(),
    ),
    /** Creates the specified WorkSpace bundle. For more information about creating WorkSpace bundles, see Create a Custom WorkSpaces Image and Bundle. */
    createWorkspaceBundle: bindOperation(createWorkspaceBundleOperation()),
    /** Creates a WorkSpace-enforced policy, which the WorkSpace applies. The name must be unique among the WorkSpace-enforced policies in your account. If it isn't, the operation returns ConflictException, and its ResourceId identifies the existing policy. If your account would exceed its maximum number of WorkSpace-enforced policies, the operation returns ServiceQuotaExceededException. */
    createWorkspaceEnforcedPolicy: bindOperation(
      createWorkspaceEnforcedPolicyOperation(),
    ),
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
    /** Deletes an agent-enforced policy that you created. You can't undo this action. You can't delete a policy that Amazon owns. If you try, the operation returns ValidationException. You can't delete a policy that a persona configuration or a WorkSpace uses. If you try, the operation returns ConflictException, and its ResourceId identifies a persona configuration or WorkSpace that uses the policy. Success means AWS accepted the request. */
    deleteAgentEnforcedPolicy: bindOperation(
      deleteAgentEnforcedPolicyOperation(),
    ),
    /** Deletes an agentic context. You can't undo this action. You can't delete a context that a persona configuration or WorkSpace uses. If you try, the operation returns ConflictException, and its ResourceId identifies a persona configuration or WorkSpace that uses the context. Success means AWS accepted the request. */
    deleteAgenticContext: bindOperation(deleteAgenticContextOperation()),
    /** Deletes an agentic persona configuration. You can't undo this action. Deleting a persona configuration doesn't affect WorkSpaces that you already created with it. If another request is already deleting the persona configuration, the operation returns ConflictException. Success means AWS accepted the request. */
    deleteAgenticPersonaConfiguration: bindOperation(
      deleteAgenticPersonaConfigurationOperation(),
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
    /** Deletes a WorkSpace-enforced policy that you created. You can't undo this action. You can't delete a policy that Amazon owns. If you try, the operation returns ValidationException. You can't delete a policy that a persona configuration or a WorkSpace uses. If you try, the operation returns ConflictException, and its ResourceId identifies a persona configuration or WorkSpace that uses the policy. Success means AWS accepted the request. */
    deleteWorkspaceEnforcedPolicy: bindOperation(
      deleteWorkspaceEnforcedPolicyOperation(),
    ),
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
    describeWorkspaceImages: bindOperation(describeWorkspaceImagesOperation()),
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
    describeWorkspacesPools: bindOperation(describeWorkspacesPoolsOperation()),
    /** Removes models from your account's model list. The operation ignores models that aren't on the list. WorkSpaces and persona configurations that use a removed model continue to reference it in their configuration, but the service blocks requests to the model. Your account must keep at least one model. If the request would remove the last model, the operation returns ValidationException. Success means AWS accepted the request. */
    disassociateAccountModels: bindOperation(
      disassociateAccountModelsOperation(),
    ),
    /** Disassociates a connection alias from a directory. Disassociating a connection alias disables cross-Region redirection between two directories in different Regions. For more information, see Cross-Region Redirection for Amazon WorkSpaces. Success means AWS accepted the request. */
    disassociateConnectionAlias: bindOperation(
      disassociateConnectionAliasOperation(),
    ),
    /** Disassociates the specified IP access control group from the specified directory. Success means AWS accepted the request. */
    disassociateIpGroups: bindOperation(disassociateIpGroupsOperation()),
    /** Disassociates agentic connectors from the specified WorkSpace. The operation ignores connectors that aren't associated with the WorkSpace. If the WorkSpace is in a state that doesn't allow the change, the operation returns ConflictException. Success means AWS accepted the request. */
    disassociateWorkspaceAgenticConnectors: bindOperation(
      disassociateWorkspaceAgenticConnectorsOperation(),
    ),
    /** Disassociates agentic contexts from the specified WorkSpace. The operation ignores contexts that aren't associated with the WorkSpace. If the WorkSpace is in a state that doesn't allow the change, the operation returns ConflictException. Success means AWS accepted the request. */
    disassociateWorkspaceAgenticContexts: bindOperation(
      disassociateWorkspaceAgenticContextsOperation(),
    ),
    /** Disassociates the specified application from a WorkSpace. */
    disassociateWorkspaceApplication: bindOperation(
      disassociateWorkspaceApplicationOperation(),
    ),
    /** Disassociates models from the specified WorkSpace. The operation ignores models that aren't associated with the WorkSpace. A WorkSpace must keep at least one model. If the request would remove the last model, the operation returns ValidationException. If the WorkSpace is in a state that doesn't allow the change, the operation returns ConflictException. Success means AWS accepted the request. */
    disassociateWorkspaceModels: bindOperation(
      disassociateWorkspaceModelsOperation(),
    ),
    /** Retrieves account link information. */
    getAccountLink: bindOperation(getAccountLinkOperation()),
    /** Describes the agentic setup of your account in the current Region. If you haven't set up your account, the status is NOT_SET_UP. */
    getAgenticAccountSetup: bindOperation(getAgenticAccountSetupOperation()),
    /** Describes an agentic context, including its body. */
    getAgenticContext: bindOperation(getAgenticContextOperation()),
    /** Describes the agentic configuration of the specified WorkSpace, including its models, agent runtime, connectors, contexts, enforced policies, and agent health. */
    getAgenticWorkspaceConfiguration: bindOperation(
      getAgenticWorkspaceConfigurationOperation(),
    ),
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
    /** Lists the models on your account's model list, sorted by model ID. This operation is paginated. To get the next page, pass the NextToken from the previous response. This call returns one page. Use listAccountModelsPages to read subsequent pages. */
    listAccountModels: bindOperation(listAccountModelsOperationDefinition),
    /** Lists the agent-enforced policies that you can use, including policies that Amazon owns. This operation is paginated. To get the next page, pass the NextToken from the previous response. This call returns one page. Use listAgentEnforcedPoliciesPages to read subsequent pages. */
    listAgentEnforcedPolicies: bindOperation(
      listAgentEnforcedPoliciesOperationDefinition,
    ),
    /** Lists the agentic connectors available to your account, with their activation status. This operation is paginated. To get the next page, pass the NextToken from the previous response. This call returns one page. Use listAgenticConnectorsPages to read subsequent pages. */
    listAgenticConnectors: bindOperation(
      listAgenticConnectorsOperationDefinition,
    ),
    /** Lists the agentic contexts in your account. This operation is paginated. To get the next page, pass the NextToken from the previous response. This call returns one page. Use listAgenticContextsPages to read subsequent pages. */
    listAgenticContexts: bindOperation(listAgenticContextsOperationDefinition),
    /** Lists the agentic persona configurations in your account. This operation is paginated. To get the next page, pass the NextToken from the previous response. This call returns one page. Use listAgenticPersonaConfigurationsPages to read subsequent pages. */
    listAgenticPersonaConfigurations: bindOperation(
      listAgenticPersonaConfigurationsOperationDefinition,
    ),
    /** Retrieves a list of IP address ranges, specified as IPv4 CIDR blocks, that you can use for the network management interface when you enable Bring Your Own License (BYOL). */
    listAvailableManagementCidrRanges: bindOperation(
      listAvailableManagementCidrRangesOperation(),
    ),
    /** Lists the models that you can add to your account's model list, sorted by model ID. This operation is paginated. To get the next page, pass the NextToken from the previous response. This call returns one page. Use listSupportedModelsPages to read subsequent pages. */
    listSupportedModels: bindOperation(listSupportedModelsOperationDefinition),
    /** Lists the WorkSpace-enforced policies that you can use, including policies that Amazon owns. This operation is paginated. To get the next page, pass the NextToken from the previous response. This call returns one page. Use listWorkspaceEnforcedPoliciesPages to read subsequent pages. */
    listWorkspaceEnforcedPolicies: bindOperation(
      listWorkspaceEnforcedPoliciesOperationDefinition,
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
    /** Starts setting up Agentic WorkSpaces for your account in the current Region. Setup is asynchronous. To track its progress, call GetAgenticAccountSetup. If setup fails, this operation doesn't return an error. Instead, GetAgenticAccountSetup returns the SETUP_FAILED status. */
    startAgenticAccountSetup: bindOperation(
      startAgenticAccountSetupOperation(),
    ),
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
    terminateWorkspacesPool: bindOperation(terminateWorkspacesPoolOperation()),
    /** End of support notice: On December 31, 2027, Amazon Web Services will end support for Amazon WorkSpaces Pools. After December 31, 2027, you will no longer be able to access the Amazon WorkSpaces Pools console or Amazon WorkSpaces Pools resources. For more information, see Amazon WorkSpaces Pools end of support. Success means AWS accepted the request. */
    terminateWorkspacesPoolSession: bindOperation(
      terminateWorkspacesPoolSessionOperation(),
    ),
    /** Activates or deactivates an agentic connector for your account. Your account setup must be READY first. The change is asynchronous. To track it, check the connector's ActivationStatus. You can repeat the same change safely. An account can have up to 25 activated connectors. If activating a connector would exceed this limit, the operation returns ServiceQuotaExceededException. */
    updateAgenticConnectorActivationStatus: bindOperation(
      updateAgenticConnectorActivationStatusOperation(),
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
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAccountModelsPages: bindOperationPages(
      listAccountModelsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAgentEnforcedPoliciesPages: bindOperationPages(
      listAgentEnforcedPoliciesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAgenticConnectorsPages: bindOperationPages(
      listAgenticConnectorsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAgenticContextsPages: bindOperationPages(
      listAgenticContextsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAgenticPersonaConfigurationsPages: bindOperationPages(
      listAgenticPersonaConfigurationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listSupportedModelsPages: bindOperationPages(
      listSupportedModelsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listWorkspaceEnforcedPoliciesPages: bindOperationPages(
      listWorkspaceEnforcedPoliciesOperationDefinition,
    ),
  };
});
