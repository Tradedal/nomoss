import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { Empty } from "effect/http-api/HttpApiSchema";
import { encodeKeys } from "effect/Schema";
import { pick } from "effect/Struct";
import {
  AcceptForkPullRequestDeploymentRequest,
  AcceptForkPullRequestDeploymentResponseContent,
  AccessDeniedException,
  CancelGradualRolloutRequest,
  ConflictException,
  CreateAppRequest,
  CreateAppResponseContent,
  CreateDeploymentRequest,
  CreateDeploymentResponseContent,
  CreateDomainAssociationRequest,
  CreateDomainAssociationResponseContent,
  CreateEnvironmentRequest,
  CreateEnvironmentResponseContent,
  CreateIntegrationConfigurationRequest,
  CreateIntegrationConfigurationResponseContent,
  CreateIntegrationConnectionRequest,
  CreateIntegrationConnectionResponseContent,
  CreateNetworkConnectorRequest,
  CreateNetworkConnectorResponseContent,
  CreateSourceUploadRequest,
  CreateSourceUploadResponseContent,
  DeleteAliasRequest,
  DeleteAppRequest,
  DeleteBackendFromAppRequest,
  DeleteBranchRequest,
  DeleteDeploymentRequest,
  DeleteDomainAssociationRequest,
  DeleteDomainAssociationResponseContent,
  DeleteEnvironmentRequest,
  DeleteEnvironmentVariablesRequest,
  DeleteGitConnectionRequest,
  DeleteIdentityProviderConfigRequest,
  DeleteIntegrationConfigurationRequest,
  DeleteIntegrationConnectionRequest,
  DeleteNetworkConnectorRequest,
  DeleteNetworkConnectorResponseContent,
  DeleteSourceUploadRequest,
  DisableAccessControlRequest,
  EnableAccessControlRequest,
  EnableAccessControlResponseContent,
  GetAccessControlRequest,
  GetAccessControlResponseContent,
  GetAliasRequest,
  GetAliasResponseContent,
  GetApiKeyRequest,
  GetApiKeyResponseContent,
  GetAppRequest,
  GetAppResponseContent,
  GetBranchRequest,
  GetBranchResponseContent,
  GetDeploymentRequest,
  GetDeploymentResponseContent,
  GetDomainAssociationRequest,
  GetDomainAssociationResponseContent,
  GetDomainConnectUrlRequest,
  GetDomainConnectUrlResponseContent,
  GetEnvironmentRequest,
  GetEnvironmentResponseContent,
  GetEnvironmentsForNetworkConnectorRequest,
  GetEnvironmentsForNetworkConnectorResponseContent,
  GetFileRequest,
  GetFileResponseContent,
  GetFolderRequest,
  GetFolderResponseContent,
  GetIdentityProviderConfigRequest,
  GetIdentityProviderConfigResponseContent,
  GetIntegrationConfigurationRequest,
  GetIntegrationConfigurationResponseContent,
  GetIntegrationConnectionRequest,
  GetIntegrationConnectionResponseContent,
  GetNetworkConnectorRequest,
  GetNetworkConnectorResponseContent,
  GetRestoreWindowRequest,
  GetRestoreWindowResponseContent,
  GetSourceUploadRequest,
  GetSourceUploadResponseContent,
  GitConnectionDisconnectedException,
  InternalServerException,
  ListAccessControlsRequest,
  ListAccessControlsResponseContent,
  ListAliasesRequest,
  ListAliasesResponseContent,
  ListApiKeysRequest,
  ListApiKeysResponseContent,
  ListAppsRequest,
  ListAppsResponseContent,
  ListBranchesRequest,
  ListBranchesResponseContent,
  ListDeploymentsForAppRequest,
  ListDeploymentsForAppResponseContent,
  ListDeploymentsForEnvironmentRequest,
  ListDeploymentsForEnvironmentResponseContent,
  ListDomainAssociationsForAccountRequest,
  ListDomainAssociationsForAccountResponseContent,
  ListDomainAssociationsForAppRequest,
  ListDomainAssociationsForAppResponseContent,
  ListEnvironmentsRequest,
  ListEnvironmentsResponseContent,
  ListEnvironmentVariablesRequest,
  ListEnvironmentVariablesResponseContent,
  ListGitBranchesRequest,
  ListGitBranchesResponseContent,
  ListGitConnectionsRequest,
  ListGitConnectionsResponseContent,
  ListIntegrationConfigurationsRequest,
  ListIntegrationConfigurationsResponseContent,
  ListIntegrationConnectionsRequest,
  ListIntegrationConnectionsResponseContent,
  ListIntegrationTypesRequest,
  ListIntegrationTypesResponseContent,
  ListNetworkConnectorsRequest,
  ListNetworkConnectorsResponseContent,
  ListPlanViolationsRequest,
  ListPlanViolationsResponseContent,
  ListRepositoriesRequest,
  ListRepositoriesResponseContent,
  ListSourceUploadsRequest,
  ListSourceUploadsResponseContent,
  ListTagsForResourceRequest,
  ListTagsForResourceResponseContent,
  PutEnvironmentVariablesRequest,
  PutIdentityProviderConfigRequest,
  PutIdentityProviderConfigResponseContent,
  ResetCacheInput,
  ResourceNotFoundException,
  RestoreBranchRequest,
  RestoreBranchResponseContent,
  ResumeBackendRequest,
  ResumeBackendResponseContent,
  RevokeApiKeyRequest,
  RevokeApiKeyResponseContent,
  RoleNotAssumableException,
  RotateIdentityProviderSecretRequest,
  ServiceQuotaExceededException,
  StartAuthorizationFlowRequest,
  StartAuthorizationFlowResponseContent,
  StartCacheRevalidationInput,
  TagResourceRequest,
  ThrottlingException,
  UntagResourceRequest,
  UpdateAccessControlRequest,
  UpdateAccessControlResponseContent,
  UpdateAliasRoutingRequest,
  UpdateAliasRoutingResponseContent,
  UpdateAppRequest,
  UpdateDomainAssociationRequest,
  UpdateDomainAssociationResponseContent,
  UpdateEnvironmentRequest,
  UpdateIntegrationConfigurationRequest,
  UpdateNetworkConnectorRequest,
  UpdateNetworkConnectorResponseContent,
  ValidationException,
} from "./schemas.js";

export const amplifyGen3Service: AwsServiceDefinition = {
  service: "com.amazonaws.amplifygen3#Omega",
  version: "2025-09-18",
  protocol: "restJson1",
  signingName: "amplifygen3",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://amplifygen3.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://amplifygen3.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://amplifygen3.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://amplifygen3.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://amplifygen3.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://amplifygen3.{region}.api.amazonwebservices.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://amplifygen3-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://amplifygen3-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://amplifygen3-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://amplifygen3-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://amplifygen3-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://amplifygen3-fips.{region}.api.amazonwebservices.eu",
      },
    ],
    dualStack: [],
    fipsDualStack: [],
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

const amplifyGen3ErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const amplifyGen3ErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: InternalServerException,
};

const amplifyGen3ErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const amplifyGen3ErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: ThrottlingException,
};

const amplifyGen3ErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const amplifyGen3ErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const amplifyGen3ErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const amplifyGen3ErrorRoleNotAssumableException = {
  name: "RoleNotAssumableException",
  retryable: null,
  schema: RoleNotAssumableException,
};

const amplifyGen3ErrorGitConnectionDisconnectedException = {
  name: "GitConnectionDisconnectedException",
  retryable: null,
  schema: GitConnectionDisconnectedException,
};

const acceptForkPullRequestDeploymentOperation = () =>
  ({
    name: "AcceptForkPullRequestDeployment",
    method: "POST",
    path: "/apps/:AppName/fork-pr-authorizations",
    rest: {
      status: 200,
    },
    requestFields: {
      params: AcceptForkPullRequestDeploymentRequest.mapFields(
        pick(["AppName"]),
      ),
      payload: AcceptForkPullRequestDeploymentRequest.mapFields(
        pick(["EnvironmentName", "CommitSha", "PullRequestNumber"]),
      ),
    },
    input: AcceptForkPullRequestDeploymentRequest,
    output: AcceptForkPullRequestDeploymentResponseContent,
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorResourceNotFoundException,
      amplifyGen3ErrorThrottlingException,
      amplifyGen3ErrorValidationException,
    ],
  }) as const;

const cancelGradualRolloutOperation = () =>
  ({
    name: "CancelGradualRollout",
    method: "POST",
    path: "/apps/:AppName/environments/:EnvironmentName/aliases/:AliasName/rollout/cancel",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CancelGradualRolloutRequest.mapFields(
        pick(["EnvironmentName", "AliasName", "AppName"]),
      ),
    },
    input: CancelGradualRolloutRequest,
    output: Empty(200),
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorConflictException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorResourceNotFoundException,
      amplifyGen3ErrorThrottlingException,
      amplifyGen3ErrorValidationException,
    ],
  }) as const;

const createAppOperation = () =>
  ({
    name: "CreateApp",
    method: "POST",
    path: "/apps",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateAppRequest.mapFields(
        pick([
          "DefaultEnvironmentsConfiguration",
          "Backend",
          "Web",
          "SourceConfig",
          "Tags",
          "AppName",
        ]),
      ),
    },
    input: CreateAppRequest,
    output: CreateAppResponseContent,
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorConflictException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorServiceQuotaExceededException,
      amplifyGen3ErrorThrottlingException,
      amplifyGen3ErrorValidationException,
    ],
  }) as const;

const createDeploymentOperation = () =>
  ({
    name: "CreateDeployment",
    method: "POST",
    path: "/apps/:AppName/environments/:EnvironmentName/deployments",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateDeploymentRequest.mapFields(
        pick(["EnvironmentName", "AppName"]),
      ),
      payload: CreateDeploymentRequest.mapFields(
        pick([
          "Description",
          "BranchArn",
          "SourceConfig",
          "PublishableKeyAction",
          "Tags",
        ]),
      ),
    },
    input: CreateDeploymentRequest,
    output: CreateDeploymentResponseContent,
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorResourceNotFoundException,
      amplifyGen3ErrorRoleNotAssumableException,
      amplifyGen3ErrorServiceQuotaExceededException,
      amplifyGen3ErrorThrottlingException,
      amplifyGen3ErrorValidationException,
    ],
  }) as const;

const createDomainAssociationOperation = () =>
  ({
    name: "CreateDomainAssociation",
    method: "POST",
    path: "/apps/:AppName/domains",
    rest: {
      status: 201,
    },
    requestFields: {
      params: CreateDomainAssociationRequest.mapFields(pick(["AppName"])),
      payload: CreateDomainAssociationRequest.mapFields(
        pick(["DnsManagementType", "DomainName", "Routing", "Tags"]),
      ),
    },
    input: CreateDomainAssociationRequest,
    output: CreateDomainAssociationResponseContent,
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorConflictException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorResourceNotFoundException,
      amplifyGen3ErrorServiceQuotaExceededException,
      amplifyGen3ErrorThrottlingException,
      amplifyGen3ErrorValidationException,
    ],
  }) as const;

const createEnvironmentOperation = () =>
  ({
    name: "CreateEnvironment",
    method: "POST",
    path: "/apps/:AppName/environments",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateEnvironmentRequest.mapFields(pick(["AppName"])),
      payload: CreateEnvironmentRequest.mapFields(
        pick([
          "EnvironmentRoleArn",
          "EnvironmentRolePermissionMode",
          "Backend",
          "EnvironmentName",
          "GradualRolloutConfig",
          "Web",
          "SourceConfig",
          "NetworkConfig",
          "Tags",
        ]),
      ),
    },
    input: CreateEnvironmentRequest,
    output: CreateEnvironmentResponseContent,
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorConflictException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorResourceNotFoundException,
      amplifyGen3ErrorServiceQuotaExceededException,
      amplifyGen3ErrorThrottlingException,
      amplifyGen3ErrorValidationException,
    ],
  }) as const;

const createIntegrationConfigurationOperation = () =>
  ({
    name: "CreateIntegrationConfiguration",
    method: "POST",
    path: "/integration-configurations",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateIntegrationConfigurationRequest.mapFields(
        pick([
          "IntegrationName",
          "EnvironmentVariables",
          "IntegrationTypeId",
          "Tags",
          "ResourceConfiguration",
        ]),
      ),
    },
    input: CreateIntegrationConfigurationRequest,
    output: CreateIntegrationConfigurationResponseContent,
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorConflictException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorServiceQuotaExceededException,
      amplifyGen3ErrorThrottlingException,
      amplifyGen3ErrorValidationException,
    ],
  }) as const;

const createIntegrationConnectionOperation = () =>
  ({
    name: "CreateIntegrationConnection",
    method: "POST",
    path: "/integration-connections",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateIntegrationConnectionRequest.mapFields(
        pick(["IntegrationArn", "EnvironmentArn"]),
      ),
    },
    input: CreateIntegrationConnectionRequest,
    output: CreateIntegrationConnectionResponseContent,
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorConflictException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorServiceQuotaExceededException,
      amplifyGen3ErrorThrottlingException,
      amplifyGen3ErrorValidationException,
    ],
  }) as const;

const createNetworkConnectorOperation = () =>
  ({
    name: "CreateNetworkConnector",
    method: "POST",
    path: "/network-connectors",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateNetworkConnectorRequest.mapFields(
        pick([
          "NetworkConnectorName",
          "NetworkConnectorRoleArn",
          "SubnetIds",
          "SecurityGroupIds",
          "Tags",
        ]),
      ),
    },
    input: CreateNetworkConnectorRequest,
    output: CreateNetworkConnectorResponseContent,
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorConflictException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorServiceQuotaExceededException,
      amplifyGen3ErrorThrottlingException,
      amplifyGen3ErrorValidationException,
    ],
  }) as const;

const createSourceUploadOperation = () =>
  ({
    name: "CreateSourceUpload",
    method: "POST",
    path: "/source-uploads",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateSourceUploadRequest.mapFields(pick(["ZipUpload"])),
    },
    input: CreateSourceUploadRequest,
    output: CreateSourceUploadResponseContent,
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorThrottlingException,
      amplifyGen3ErrorValidationException,
    ],
  }) as const;

const deleteAliasOperation = () =>
  ({
    name: "DeleteAlias",
    method: "DELETE",
    path: "/apps/:AppName/environments/:EnvironmentName/aliases/:AliasName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteAliasRequest.mapFields(
        pick(["EnvironmentName", "AliasName", "AppName"]),
      ),
    },
    input: DeleteAliasRequest,
    output: Empty(200),
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorConflictException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorResourceNotFoundException,
      amplifyGen3ErrorThrottlingException,
      amplifyGen3ErrorValidationException,
    ],
  }) as const;

const deleteAppOperation = () =>
  ({
    name: "DeleteApp",
    method: "DELETE",
    path: "/apps/:AppName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteAppRequest.mapFields(pick(["AppName"])),
    },
    input: DeleteAppRequest,
    output: Empty(200),
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorConflictException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorResourceNotFoundException,
      amplifyGen3ErrorThrottlingException,
    ],
  }) as const;

const deleteBackendFromAppOperation = () =>
  ({
    name: "DeleteBackendFromApp",
    method: "DELETE",
    path: "/apps/:AppName/backend",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteBackendFromAppRequest.mapFields(pick(["AppName"])),
    },
    input: DeleteBackendFromAppRequest,
    output: Empty(200),
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorConflictException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorResourceNotFoundException,
      amplifyGen3ErrorThrottlingException,
      amplifyGen3ErrorValidationException,
    ],
  }) as const;

const deleteBranchOperation = () =>
  ({
    name: "DeleteBranch",
    method: "DELETE",
    path: "/apps/:AppName/environments/:EnvironmentName/branches/:BranchName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteBranchRequest.mapFields(
        pick(["EnvironmentName", "BranchName", "AppName"]),
      ),
    },
    input: DeleteBranchRequest,
    output: Empty(200),
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorConflictException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorResourceNotFoundException,
      amplifyGen3ErrorThrottlingException,
      amplifyGen3ErrorValidationException,
    ],
  }) as const;

const deleteDeploymentOperation = () =>
  ({
    name: "DeleteDeployment",
    method: "DELETE",
    path: "/apps/:AppName/environments/:EnvironmentName/deployments/:DeploymentId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteDeploymentRequest.mapFields(
        pick(["DeploymentId", "EnvironmentName", "AppName"]),
      ),
    },
    input: DeleteDeploymentRequest,
    output: Empty(200),
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorConflictException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorResourceNotFoundException,
      amplifyGen3ErrorThrottlingException,
      amplifyGen3ErrorValidationException,
    ],
  }) as const;

const deleteDomainAssociationOperation = () =>
  ({
    name: "DeleteDomainAssociation",
    method: "DELETE",
    path: "/apps/:AppName/domains/:DomainName",
    rest: {
      status: 202,
    },
    requestFields: {
      params: DeleteDomainAssociationRequest.mapFields(
        pick(["DomainName", "AppName"]),
      ),
    },
    input: DeleteDomainAssociationRequest,
    output: DeleteDomainAssociationResponseContent,
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorConflictException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorResourceNotFoundException,
      amplifyGen3ErrorThrottlingException,
      amplifyGen3ErrorValidationException,
    ],
  }) as const;

const deleteEnvironmentOperation = () =>
  ({
    name: "DeleteEnvironment",
    method: "DELETE",
    path: "/apps/:AppName/environments/:EnvironmentName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteEnvironmentRequest.mapFields(
        pick(["EnvironmentName", "AppName"]),
      ),
    },
    input: DeleteEnvironmentRequest,
    output: Empty(200),
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorConflictException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorResourceNotFoundException,
      amplifyGen3ErrorThrottlingException,
      amplifyGen3ErrorValidationException,
    ],
  }) as const;

const deleteEnvironmentVariablesOperation = () =>
  ({
    name: "DeleteEnvironmentVariables",
    method: "DELETE",
    path: "/apps/:AppName/environments/:EnvironmentName/environment-variables",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteEnvironmentVariablesRequest.mapFields(
        pick(["EnvironmentName", "AppName"]),
      ),
      query: DeleteEnvironmentVariablesRequest.mapFields(pick(["Keys"])).pipe(
        encodeKeys({
          Keys: "keys",
        }),
      ),
    },
    input: DeleteEnvironmentVariablesRequest,
    output: Empty(200),
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorConflictException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorResourceNotFoundException,
      amplifyGen3ErrorThrottlingException,
      amplifyGen3ErrorValidationException,
    ],
  }) as const;

const deleteGitConnectionOperation = () =>
  ({
    name: "DeleteGitConnection",
    method: "DELETE",
    path: "/git-connections/connections",
    rest: {
      status: 204,
    },
    requestFields: {
      query: DeleteGitConnectionRequest.mapFields(
        pick(["Owner", "Provider"]),
      ).pipe(
        encodeKeys({
          Owner: "owner",
          Provider: "provider",
        }),
      ),
    },
    input: DeleteGitConnectionRequest,
    output: Empty(204),
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorThrottlingException,
      amplifyGen3ErrorValidationException,
    ],
  }) as const;

const deleteIdentityProviderConfigOperation = () =>
  ({
    name: "DeleteIdentityProviderConfig",
    method: "DELETE",
    path: "/apps/:AppName/identity-provider-config",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteIdentityProviderConfigRequest.mapFields(pick(["AppName"])),
    },
    input: DeleteIdentityProviderConfigRequest,
    output: Empty(200),
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorConflictException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorResourceNotFoundException,
      amplifyGen3ErrorThrottlingException,
      amplifyGen3ErrorValidationException,
    ],
  }) as const;

const deleteIntegrationConfigurationOperation = () =>
  ({
    name: "DeleteIntegrationConfiguration",
    method: "DELETE",
    path: "/integration-configurations/:IntegrationName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteIntegrationConfigurationRequest.mapFields(
        pick(["IntegrationName"]),
      ),
    },
    input: DeleteIntegrationConfigurationRequest,
    output: Empty(200),
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorConflictException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorResourceNotFoundException,
      amplifyGen3ErrorThrottlingException,
      amplifyGen3ErrorValidationException,
    ],
  }) as const;

const deleteIntegrationConnectionOperation = () =>
  ({
    name: "DeleteIntegrationConnection",
    method: "DELETE",
    path: "/integration-connections/:ConnectionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteIntegrationConnectionRequest.mapFields(
        pick(["ConnectionId"]),
      ),
    },
    input: DeleteIntegrationConnectionRequest,
    output: Empty(200),
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorResourceNotFoundException,
      amplifyGen3ErrorThrottlingException,
      amplifyGen3ErrorValidationException,
    ],
  }) as const;

const deleteNetworkConnectorOperation = () =>
  ({
    name: "DeleteNetworkConnector",
    method: "DELETE",
    path: "/network-connectors/:NetworkConnectorName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteNetworkConnectorRequest.mapFields(
        pick(["NetworkConnectorName"]),
      ),
    },
    input: DeleteNetworkConnectorRequest,
    output: DeleteNetworkConnectorResponseContent,
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorConflictException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorResourceNotFoundException,
      amplifyGen3ErrorThrottlingException,
      amplifyGen3ErrorValidationException,
    ],
  }) as const;

const deleteSourceUploadOperation = () =>
  ({
    name: "DeleteSourceUpload",
    method: "DELETE",
    path: "/source-uploads/:SourceUploadId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: DeleteSourceUploadRequest.mapFields(pick(["SourceUploadId"])),
    },
    input: DeleteSourceUploadRequest,
    output: Empty(204),
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorResourceNotFoundException,
      amplifyGen3ErrorThrottlingException,
      amplifyGen3ErrorValidationException,
    ],
  }) as const;

const disableAccessControlOperation = () =>
  ({
    name: "DisableAccessControl",
    method: "DELETE",
    path: "/apps/:AppName/environments/:EnvironmentName/access-control",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DisableAccessControlRequest.mapFields(
        pick(["EnvironmentName", "AppName"]),
      ),
    },
    input: DisableAccessControlRequest,
    output: Empty(200),
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorConflictException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorResourceNotFoundException,
      amplifyGen3ErrorThrottlingException,
      amplifyGen3ErrorValidationException,
    ],
  }) as const;

const enableAccessControlOperation = () =>
  ({
    name: "EnableAccessControl",
    method: "POST",
    path: "/apps/:AppName/environments/:EnvironmentName/access-control",
    rest: {
      status: 200,
    },
    requestFields: {
      params: EnableAccessControlRequest.mapFields(
        pick(["EnvironmentName", "AppName"]),
      ),
      payload: EnableAccessControlRequest.mapFields(
        pick(["Scope", "Rule", "ClientToken"]),
      ),
    },
    input: EnableAccessControlRequest,
    output: EnableAccessControlResponseContent,
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorConflictException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorResourceNotFoundException,
      amplifyGen3ErrorServiceQuotaExceededException,
      amplifyGen3ErrorThrottlingException,
      amplifyGen3ErrorValidationException,
    ],
  }) as const;

const getAccessControlOperation = () =>
  ({
    name: "GetAccessControl",
    method: "GET",
    path: "/apps/:AppName/environments/:EnvironmentName/access-control",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetAccessControlRequest.mapFields(
        pick(["EnvironmentName", "AppName"]),
      ),
    },
    input: GetAccessControlRequest,
    output: GetAccessControlResponseContent,
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorResourceNotFoundException,
      amplifyGen3ErrorThrottlingException,
      amplifyGen3ErrorValidationException,
    ],
  }) as const;

const getAliasOperation = () =>
  ({
    name: "GetAlias",
    method: "GET",
    path: "/apps/:AppName/environments/:EnvironmentName/aliases/:AliasName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetAliasRequest.mapFields(
        pick(["EnvironmentName", "AliasName", "AppName"]),
      ),
    },
    input: GetAliasRequest,
    output: GetAliasResponseContent,
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorResourceNotFoundException,
      amplifyGen3ErrorThrottlingException,
      amplifyGen3ErrorValidationException,
    ],
  }) as const;

const getApiKeyOperation = () =>
  ({
    name: "GetApiKey",
    method: "GET",
    path: "/branches/api-keys/:ApiKeyId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetApiKeyRequest.mapFields(pick(["ApiKeyId"])),
      query: GetApiKeyRequest.mapFields(pick(["BranchArn"])).pipe(
        encodeKeys({
          BranchArn: "branchArn",
        }),
      ),
    },
    input: GetApiKeyRequest,
    output: GetApiKeyResponseContent,
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorResourceNotFoundException,
      amplifyGen3ErrorThrottlingException,
      amplifyGen3ErrorValidationException,
    ],
  }) as const;

const getAppOperation = () =>
  ({
    name: "GetApp",
    method: "GET",
    path: "/apps/:AppName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetAppRequest.mapFields(pick(["AppName"])),
    },
    input: GetAppRequest,
    output: GetAppResponseContent,
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorResourceNotFoundException,
      amplifyGen3ErrorThrottlingException,
    ],
  }) as const;

const getBranchOperation = () =>
  ({
    name: "GetBranch",
    method: "GET",
    path: "/apps/:AppName/environments/:EnvironmentName/branches/:BranchName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetBranchRequest.mapFields(
        pick(["EnvironmentName", "BranchName", "AppName"]),
      ),
    },
    input: GetBranchRequest,
    output: GetBranchResponseContent,
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorResourceNotFoundException,
      amplifyGen3ErrorThrottlingException,
      amplifyGen3ErrorValidationException,
    ],
  }) as const;

const getDeploymentOperation = () =>
  ({
    name: "GetDeployment",
    method: "GET",
    path: "/apps/:AppName/environments/:EnvironmentName/deployments/:DeploymentId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetDeploymentRequest.mapFields(
        pick(["DeploymentId", "EnvironmentName", "AppName"]),
      ),
    },
    input: GetDeploymentRequest,
    output: GetDeploymentResponseContent,
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorResourceNotFoundException,
      amplifyGen3ErrorThrottlingException,
      amplifyGen3ErrorValidationException,
    ],
  }) as const;

const getDomainAssociationOperation = () =>
  ({
    name: "GetDomainAssociation",
    method: "GET",
    path: "/apps/:AppName/domains/:DomainName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetDomainAssociationRequest.mapFields(
        pick(["DomainName", "AppName"]),
      ),
    },
    input: GetDomainAssociationRequest,
    output: GetDomainAssociationResponseContent,
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorResourceNotFoundException,
      amplifyGen3ErrorThrottlingException,
      amplifyGen3ErrorValidationException,
    ],
  }) as const;

const getDomainConnectUrlOperation = () =>
  ({
    name: "GetDomainConnectUrl",
    method: "GET",
    path: "/apps/:AppName/domains/:DomainName/domain-connect",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetDomainConnectUrlRequest.mapFields(
        pick(["DomainName", "AppName"]),
      ),
      query: GetDomainConnectUrlRequest.mapFields(pick(["CallbackUrl"])).pipe(
        encodeKeys({
          CallbackUrl: "callbackUrl",
        }),
      ),
    },
    input: GetDomainConnectUrlRequest,
    output: GetDomainConnectUrlResponseContent,
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorResourceNotFoundException,
      amplifyGen3ErrorThrottlingException,
      amplifyGen3ErrorValidationException,
    ],
  }) as const;

const getEnvironmentOperation = () =>
  ({
    name: "GetEnvironment",
    method: "GET",
    path: "/apps/:AppName/environments/:EnvironmentName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetEnvironmentRequest.mapFields(
        pick(["EnvironmentName", "AppName"]),
      ),
    },
    input: GetEnvironmentRequest,
    output: GetEnvironmentResponseContent,
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorResourceNotFoundException,
      amplifyGen3ErrorThrottlingException,
      amplifyGen3ErrorValidationException,
    ],
  }) as const;

const getEnvironmentsForNetworkConnectorOperation = () =>
  ({
    name: "GetEnvironmentsForNetworkConnector",
    method: "GET",
    path: "/network-connectors/:NetworkConnectorName/environments",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetEnvironmentsForNetworkConnectorRequest.mapFields(
        pick(["NetworkConnectorName"]),
      ),
      query: GetEnvironmentsForNetworkConnectorRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: GetEnvironmentsForNetworkConnectorRequest,
    output: GetEnvironmentsForNetworkConnectorResponseContent,
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorResourceNotFoundException,
      amplifyGen3ErrorThrottlingException,
      amplifyGen3ErrorValidationException,
    ],
  }) as const;

const getFileOperation = () =>
  ({
    name: "GetFile",
    method: "GET",
    path: "/git-connections/file",
    rest: {
      status: 200,
    },
    requestFields: {
      query: GetFileRequest.mapFields(
        pick([
          "FilePath",
          "Owner",
          "Branch",
          "RepositoryName",
          "Provider",
          "RepositoryPath",
        ]),
      ).pipe(
        encodeKeys({
          FilePath: "filePath",
          Owner: "owner",
          Branch: "branch",
          RepositoryName: "repositoryName",
          Provider: "provider",
          RepositoryPath: "repositoryPath",
        }),
      ),
    },
    input: GetFileRequest,
    output: GetFileResponseContent,
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorGitConnectionDisconnectedException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorThrottlingException,
      amplifyGen3ErrorValidationException,
    ],
  }) as const;

const getFolderOperation = () =>
  ({
    name: "GetFolder",
    method: "GET",
    path: "/git-connections/folder",
    rest: {
      status: 200,
    },
    requestFields: {
      query: GetFolderRequest.mapFields(
        pick([
          "Owner",
          "Branch",
          "FolderPath",
          "RepositoryName",
          "Provider",
          "RepositoryPath",
        ]),
      ).pipe(
        encodeKeys({
          Owner: "owner",
          Branch: "branch",
          FolderPath: "folderPath",
          RepositoryName: "repositoryName",
          Provider: "provider",
          RepositoryPath: "repositoryPath",
        }),
      ),
    },
    input: GetFolderRequest,
    output: GetFolderResponseContent,
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorGitConnectionDisconnectedException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorThrottlingException,
      amplifyGen3ErrorValidationException,
    ],
  }) as const;

const getIdentityProviderConfigOperation = () =>
  ({
    name: "GetIdentityProviderConfig",
    method: "GET",
    path: "/apps/:AppName/identity-provider-config",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetIdentityProviderConfigRequest.mapFields(pick(["AppName"])),
    },
    input: GetIdentityProviderConfigRequest,
    output: GetIdentityProviderConfigResponseContent,
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorResourceNotFoundException,
      amplifyGen3ErrorThrottlingException,
      amplifyGen3ErrorValidationException,
    ],
  }) as const;

const getIntegrationConfigurationOperation = () =>
  ({
    name: "GetIntegrationConfiguration",
    method: "GET",
    path: "/integration-configurations/:IntegrationName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetIntegrationConfigurationRequest.mapFields(
        pick(["IntegrationName"]),
      ),
    },
    input: GetIntegrationConfigurationRequest,
    output: GetIntegrationConfigurationResponseContent,
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorResourceNotFoundException,
      amplifyGen3ErrorThrottlingException,
      amplifyGen3ErrorValidationException,
    ],
  }) as const;

const getIntegrationConnectionOperation = () =>
  ({
    name: "GetIntegrationConnection",
    method: "GET",
    path: "/integration-connections/:ConnectionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetIntegrationConnectionRequest.mapFields(pick(["ConnectionId"])),
    },
    input: GetIntegrationConnectionRequest,
    output: GetIntegrationConnectionResponseContent,
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorResourceNotFoundException,
      amplifyGen3ErrorThrottlingException,
      amplifyGen3ErrorValidationException,
    ],
  }) as const;

const getNetworkConnectorOperation = () =>
  ({
    name: "GetNetworkConnector",
    method: "GET",
    path: "/network-connectors/:NetworkConnectorName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetNetworkConnectorRequest.mapFields(
        pick(["NetworkConnectorName"]),
      ),
    },
    input: GetNetworkConnectorRequest,
    output: GetNetworkConnectorResponseContent,
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorResourceNotFoundException,
      amplifyGen3ErrorThrottlingException,
      amplifyGen3ErrorValidationException,
    ],
  }) as const;

const getRestoreWindowOperation = () =>
  ({
    name: "GetRestoreWindow",
    method: "GET",
    path: "/branches/restore-window",
    rest: {
      status: 200,
    },
    requestFields: {
      query: GetRestoreWindowRequest.mapFields(pick(["BranchArn"])).pipe(
        encodeKeys({
          BranchArn: "branchArn",
        }),
      ),
    },
    input: GetRestoreWindowRequest,
    output: GetRestoreWindowResponseContent,
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorResourceNotFoundException,
      amplifyGen3ErrorThrottlingException,
      amplifyGen3ErrorValidationException,
    ],
  }) as const;

const getSourceUploadOperation = () =>
  ({
    name: "GetSourceUpload",
    method: "GET",
    path: "/source-uploads/:SourceUploadId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetSourceUploadRequest.mapFields(pick(["SourceUploadId"])),
    },
    input: GetSourceUploadRequest,
    output: GetSourceUploadResponseContent,
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorResourceNotFoundException,
      amplifyGen3ErrorThrottlingException,
      amplifyGen3ErrorValidationException,
    ],
  }) as const;

const listAccessControlsOperation = () =>
  ({
    name: "ListAccessControls",
    method: "GET",
    path: "/apps/:AppName/access-controls",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListAccessControlsRequest.mapFields(pick(["AppName"])),
      query: ListAccessControlsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListAccessControlsRequest,
    output: ListAccessControlsResponseContent,
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorResourceNotFoundException,
      amplifyGen3ErrorThrottlingException,
      amplifyGen3ErrorValidationException,
    ],
  }) as const;

const listAliasesOperation = () =>
  ({
    name: "ListAliases",
    method: "GET",
    path: "/apps/:AppName/environments/:EnvironmentName/aliases",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListAliasesRequest.mapFields(
        pick(["EnvironmentName", "AppName"]),
      ),
      query: ListAliasesRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListAliasesRequest,
    output: ListAliasesResponseContent,
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorResourceNotFoundException,
      amplifyGen3ErrorThrottlingException,
      amplifyGen3ErrorValidationException,
    ],
  }) as const;

const listApiKeysOperation = () =>
  ({
    name: "ListApiKeys",
    method: "GET",
    path: "/branches/api-keys",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListApiKeysRequest.mapFields(
        pick(["Status", "BranchArn", "NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          Status: "status",
          BranchArn: "branchArn",
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListApiKeysRequest,
    output: ListApiKeysResponseContent,
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorResourceNotFoundException,
      amplifyGen3ErrorThrottlingException,
      amplifyGen3ErrorValidationException,
    ],
  }) as const;

const listAppsOperation = () =>
  ({
    name: "ListApps",
    method: "GET",
    path: "/apps",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListAppsRequest.mapFields(pick(["NextToken", "MaxResults"])).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListAppsRequest,
    output: ListAppsResponseContent,
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorThrottlingException,
      amplifyGen3ErrorValidationException,
    ],
  }) as const;

const listBranchesOperation = () =>
  ({
    name: "ListBranches",
    method: "GET",
    path: "/apps/:AppName/environments/:EnvironmentName/branches",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListBranchesRequest.mapFields(
        pick(["EnvironmentName", "AppName"]),
      ),
      query: ListBranchesRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListBranchesRequest,
    output: ListBranchesResponseContent,
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorResourceNotFoundException,
      amplifyGen3ErrorThrottlingException,
      amplifyGen3ErrorValidationException,
    ],
  }) as const;

const listDeploymentsForAppOperation = () =>
  ({
    name: "ListDeploymentsForApp",
    method: "GET",
    path: "/apps/:AppName/deployments",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListDeploymentsForAppRequest.mapFields(pick(["AppName"])),
      query: ListDeploymentsForAppRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListDeploymentsForAppRequest,
    output: ListDeploymentsForAppResponseContent,
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorResourceNotFoundException,
      amplifyGen3ErrorThrottlingException,
      amplifyGen3ErrorValidationException,
    ],
  }) as const;

const listDeploymentsForEnvironmentOperation = () =>
  ({
    name: "ListDeploymentsForEnvironment",
    method: "GET",
    path: "/apps/:AppName/environments/:EnvironmentName/deployments",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListDeploymentsForEnvironmentRequest.mapFields(
        pick(["EnvironmentName", "AppName"]),
      ),
      query: ListDeploymentsForEnvironmentRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListDeploymentsForEnvironmentRequest,
    output: ListDeploymentsForEnvironmentResponseContent,
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorResourceNotFoundException,
      amplifyGen3ErrorThrottlingException,
      amplifyGen3ErrorValidationException,
    ],
  }) as const;

const listDomainAssociationsForAccountOperation = () =>
  ({
    name: "ListDomainAssociationsForAccount",
    method: "GET",
    path: "/domains",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListDomainAssociationsForAccountRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListDomainAssociationsForAccountRequest,
    output: ListDomainAssociationsForAccountResponseContent,
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorThrottlingException,
      amplifyGen3ErrorValidationException,
    ],
  }) as const;

const listDomainAssociationsForAppOperation = () =>
  ({
    name: "ListDomainAssociationsForApp",
    method: "GET",
    path: "/apps/:AppName/domains",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListDomainAssociationsForAppRequest.mapFields(pick(["AppName"])),
      query: ListDomainAssociationsForAppRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListDomainAssociationsForAppRequest,
    output: ListDomainAssociationsForAppResponseContent,
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorResourceNotFoundException,
      amplifyGen3ErrorThrottlingException,
      amplifyGen3ErrorValidationException,
    ],
  }) as const;

const listEnvironmentVariablesOperation = () =>
  ({
    name: "ListEnvironmentVariables",
    method: "GET",
    path: "/apps/:AppName/environments/:EnvironmentName/environment-variables",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListEnvironmentVariablesRequest.mapFields(
        pick(["EnvironmentName", "AppName"]),
      ),
      query: ListEnvironmentVariablesRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListEnvironmentVariablesRequest,
    output: ListEnvironmentVariablesResponseContent,
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorResourceNotFoundException,
      amplifyGen3ErrorThrottlingException,
      amplifyGen3ErrorValidationException,
    ],
  }) as const;

const listEnvironmentsOperation = () =>
  ({
    name: "ListEnvironments",
    method: "GET",
    path: "/apps/:AppName/environments",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListEnvironmentsRequest.mapFields(pick(["AppName"])),
      query: ListEnvironmentsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListEnvironmentsRequest,
    output: ListEnvironmentsResponseContent,
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorResourceNotFoundException,
      amplifyGen3ErrorThrottlingException,
      amplifyGen3ErrorValidationException,
    ],
  }) as const;

const listGitBranchesOperation = () =>
  ({
    name: "ListGitBranches",
    method: "GET",
    path: "/git-connections/git-branches",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListGitBranchesRequest.mapFields(
        pick([
          "Owner",
          "NextToken",
          "MaxResults",
          "RepositoryName",
          "Provider",
          "RepositoryPath",
        ]),
      ).pipe(
        encodeKeys({
          Owner: "owner",
          NextToken: "nextToken",
          MaxResults: "maxResults",
          RepositoryName: "repositoryName",
          Provider: "provider",
          RepositoryPath: "repositoryPath",
        }),
      ),
    },
    input: ListGitBranchesRequest,
    output: ListGitBranchesResponseContent,
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorGitConnectionDisconnectedException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorThrottlingException,
      amplifyGen3ErrorValidationException,
    ],
  }) as const;

const listGitConnectionsOperation = () =>
  ({
    name: "ListGitConnections",
    method: "GET",
    path: "/git-connections/connections",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListGitConnectionsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListGitConnectionsRequest,
    output: ListGitConnectionsResponseContent,
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorThrottlingException,
      amplifyGen3ErrorValidationException,
    ],
  }) as const;

const listIntegrationConfigurationsOperation = () =>
  ({
    name: "ListIntegrationConfigurations",
    method: "GET",
    path: "/integration-configurations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListIntegrationConfigurationsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListIntegrationConfigurationsRequest,
    output: ListIntegrationConfigurationsResponseContent,
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorThrottlingException,
      amplifyGen3ErrorValidationException,
    ],
  }) as const;

const listIntegrationConnectionsOperation = () =>
  ({
    name: "ListIntegrationConnections",
    method: "GET",
    path: "/integration-connections",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListIntegrationConnectionsRequest.mapFields(
        pick(["IntegrationArn", "EnvironmentArn", "NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          IntegrationArn: "integrationArn",
          EnvironmentArn: "environmentArn",
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListIntegrationConnectionsRequest,
    output: ListIntegrationConnectionsResponseContent,
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorThrottlingException,
      amplifyGen3ErrorValidationException,
    ],
  }) as const;

const listIntegrationTypesOperation = () =>
  ({
    name: "ListIntegrationTypes",
    method: "GET",
    path: "/integration-types",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListIntegrationTypesRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListIntegrationTypesRequest,
    output: ListIntegrationTypesResponseContent,
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorThrottlingException,
      amplifyGen3ErrorValidationException,
    ],
  }) as const;

const listNetworkConnectorsOperation = () =>
  ({
    name: "ListNetworkConnectors",
    method: "GET",
    path: "/network-connectors",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListNetworkConnectorsRequest.mapFields(
        pick(["NextToken", "MaxResults", "StatusFilter"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
          StatusFilter: "status",
        }),
      ),
    },
    input: ListNetworkConnectorsRequest,
    output: ListNetworkConnectorsResponseContent,
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorThrottlingException,
      amplifyGen3ErrorValidationException,
    ],
  }) as const;

const listPlanViolationsOperation = () =>
  ({
    name: "ListPlanViolations",
    method: "GET",
    path: "/violations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListPlanViolationsRequest.mapFields(
        pick(["NextToken", "MaxResults", "TargetPlan"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
          TargetPlan: "targetPlan",
        }),
      ),
    },
    input: ListPlanViolationsRequest,
    output: ListPlanViolationsResponseContent,
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorThrottlingException,
      amplifyGen3ErrorValidationException,
    ],
  }) as const;

const listRepositoriesOperation = () =>
  ({
    name: "ListRepositories",
    method: "GET",
    path: "/git-connections/repositories",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListRepositoriesRequest.mapFields(
        pick(["Owner", "NextToken", "MaxResults", "Provider"]),
      ).pipe(
        encodeKeys({
          Owner: "owner",
          NextToken: "nextToken",
          MaxResults: "maxResults",
          Provider: "provider",
        }),
      ),
    },
    input: ListRepositoriesRequest,
    output: ListRepositoriesResponseContent,
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorGitConnectionDisconnectedException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorThrottlingException,
      amplifyGen3ErrorValidationException,
    ],
  }) as const;

const listSourceUploadsOperation = () =>
  ({
    name: "ListSourceUploads",
    method: "GET",
    path: "/source-uploads",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListSourceUploadsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListSourceUploadsRequest,
    output: ListSourceUploadsResponseContent,
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorThrottlingException,
      amplifyGen3ErrorValidationException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListTagsForResourceRequest.mapFields(pick(["resourceArn"])),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponseContent,
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorResourceNotFoundException,
      amplifyGen3ErrorThrottlingException,
      amplifyGen3ErrorValidationException,
    ],
  }) as const;

const putEnvironmentVariablesOperation = () =>
  ({
    name: "PutEnvironmentVariables",
    method: "PUT",
    path: "/apps/:AppName/environments/:EnvironmentName/environment-variables",
    rest: {
      status: 200,
    },
    requestFields: {
      params: PutEnvironmentVariablesRequest.mapFields(
        pick(["EnvironmentName", "AppName"]),
      ),
      payload: PutEnvironmentVariablesRequest.mapFields(
        pick(["EnvironmentVariables"]),
      ),
    },
    input: PutEnvironmentVariablesRequest,
    output: Empty(200),
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorConflictException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorResourceNotFoundException,
      amplifyGen3ErrorThrottlingException,
      amplifyGen3ErrorValidationException,
    ],
  }) as const;

const putIdentityProviderConfigOperation = () =>
  ({
    name: "PutIdentityProviderConfig",
    method: "PUT",
    path: "/apps/:AppName/identity-provider-config",
    rest: {
      status: 200,
    },
    requestFields: {
      params: PutIdentityProviderConfigRequest.mapFields(pick(["AppName"])),
      payload: PutIdentityProviderConfigRequest.mapFields(
        pick(["IdentityProviderName", "IdentityProviderConfig", "ClientToken"]),
      ),
    },
    input: PutIdentityProviderConfigRequest,
    output: PutIdentityProviderConfigResponseContent,
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorConflictException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorResourceNotFoundException,
      amplifyGen3ErrorThrottlingException,
      amplifyGen3ErrorValidationException,
    ],
  }) as const;

const resetCacheOperation = () =>
  ({
    name: "ResetCache",
    method: "POST",
    path: "/runtime/reset-cache",
    rest: {
      status: 202,
    },
    requestFields: {
      payload: ResetCacheInput.mapFields(
        pick(["DeploymentId", "EnvironmentName", "CacheTags", "AppName"]),
      ),
    },
    input: ResetCacheInput,
    output: Empty(202),
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorResourceNotFoundException,
      amplifyGen3ErrorThrottlingException,
      amplifyGen3ErrorValidationException,
    ],
  }) as const;

const restoreBranchOperation = () =>
  ({
    name: "RestoreBranch",
    method: "POST",
    path: "/branches/restore",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: RestoreBranchRequest.mapFields(
        pick(["RestoreToTime", "BranchArn"]),
      ),
    },
    input: RestoreBranchRequest,
    output: RestoreBranchResponseContent,
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorConflictException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorResourceNotFoundException,
      amplifyGen3ErrorServiceQuotaExceededException,
      amplifyGen3ErrorThrottlingException,
      amplifyGen3ErrorValidationException,
    ],
  }) as const;

const resumeBackendOperation = () =>
  ({
    name: "ResumeBackend",
    method: "POST",
    path: "/apps/:AppName/backend/resume",
    rest: {
      status: 200,
    },
    requestFields: {
      params: ResumeBackendRequest.mapFields(pick(["AppName"])),
    },
    input: ResumeBackendRequest,
    output: ResumeBackendResponseContent,
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorConflictException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorResourceNotFoundException,
      amplifyGen3ErrorServiceQuotaExceededException,
      amplifyGen3ErrorThrottlingException,
      amplifyGen3ErrorValidationException,
    ],
  }) as const;

const revokeApiKeyOperation = () =>
  ({
    name: "RevokeApiKey",
    method: "POST",
    path: "/branches/api-keys/:ApiKeyId/revoke",
    rest: {
      status: 200,
    },
    requestFields: {
      params: RevokeApiKeyRequest.mapFields(pick(["ApiKeyId"])),
      payload: RevokeApiKeyRequest.mapFields(pick(["BranchArn"])),
    },
    input: RevokeApiKeyRequest,
    output: RevokeApiKeyResponseContent,
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorResourceNotFoundException,
      amplifyGen3ErrorThrottlingException,
      amplifyGen3ErrorValidationException,
    ],
  }) as const;

const rotateIdentityProviderSecretOperation = () =>
  ({
    name: "RotateIdentityProviderSecret",
    method: "PATCH",
    path: "/apps/:AppName/identity-provider-config/secret",
    rest: {
      status: 200,
    },
    requestFields: {
      params: RotateIdentityProviderSecretRequest.mapFields(pick(["AppName"])),
      payload: RotateIdentityProviderSecretRequest.mapFields(
        pick(["ClientSecret"]),
      ),
    },
    input: RotateIdentityProviderSecretRequest,
    output: Empty(200),
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorResourceNotFoundException,
      amplifyGen3ErrorThrottlingException,
      amplifyGen3ErrorValidationException,
    ],
  }) as const;

const startAuthorizationFlowOperation = () =>
  ({
    name: "StartAuthorizationFlow",
    method: "POST",
    path: "/git-connections/authorization/start",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: StartAuthorizationFlowRequest.mapFields(
        pick(["RedirectUrl", "Provider"]),
      ),
    },
    input: StartAuthorizationFlowRequest,
    output: StartAuthorizationFlowResponseContent,
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorThrottlingException,
      amplifyGen3ErrorValidationException,
    ],
  }) as const;

const startCacheRevalidationOperation = () =>
  ({
    name: "StartCacheRevalidation",
    method: "POST",
    path: "/runtime/start-cache-revalidation",
    rest: {
      status: 202,
    },
    requestFields: {
      payload: StartCacheRevalidationInput.mapFields(
        pick([
          "DeploymentId",
          "EnvironmentName",
          "CacheTags",
          "ExpirationPeriodSeconds",
          "AppName",
        ]),
      ),
    },
    input: StartCacheRevalidationInput,
    output: Empty(202),
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorResourceNotFoundException,
      amplifyGen3ErrorThrottlingException,
      amplifyGen3ErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: TagResourceRequest.mapFields(pick(["resourceArn"])),
      payload: TagResourceRequest.mapFields(pick(["Tags"])),
    },
    input: TagResourceRequest,
    output: Empty(200),
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorResourceNotFoundException,
      amplifyGen3ErrorThrottlingException,
      amplifyGen3ErrorValidationException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UntagResourceRequest.mapFields(pick(["resourceArn"])),
      query: UntagResourceRequest.mapFields(pick(["TagKeys"])).pipe(
        encodeKeys({
          TagKeys: "tagKeys",
        }),
      ),
    },
    input: UntagResourceRequest,
    output: Empty(200),
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorResourceNotFoundException,
      amplifyGen3ErrorThrottlingException,
      amplifyGen3ErrorValidationException,
    ],
  }) as const;

const updateAccessControlOperation = () =>
  ({
    name: "UpdateAccessControl",
    method: "PATCH",
    path: "/apps/:AppName/environments/:EnvironmentName/access-control",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateAccessControlRequest.mapFields(
        pick(["EnvironmentName", "AppName"]),
      ),
      payload: UpdateAccessControlRequest.mapFields(
        pick(["Scope", "Rule", "ClientToken"]),
      ),
    },
    input: UpdateAccessControlRequest,
    output: UpdateAccessControlResponseContent,
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorConflictException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorResourceNotFoundException,
      amplifyGen3ErrorThrottlingException,
      amplifyGen3ErrorValidationException,
    ],
  }) as const;

const updateAliasRoutingOperation = () =>
  ({
    name: "UpdateAliasRouting",
    method: "PATCH",
    path: "/apps/:AppName/environments/:EnvironmentName/aliases/:AliasName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateAliasRoutingRequest.mapFields(
        pick(["EnvironmentName", "AliasName", "AppName"]),
      ),
      payload: UpdateAliasRoutingRequest.mapFields(
        pick(["GradualRolloutConfig", "RoutingConfig"]),
      ),
    },
    input: UpdateAliasRoutingRequest,
    output: UpdateAliasRoutingResponseContent,
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorConflictException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorResourceNotFoundException,
      amplifyGen3ErrorThrottlingException,
      amplifyGen3ErrorValidationException,
    ],
  }) as const;

const updateAppOperation = () =>
  ({
    name: "UpdateApp",
    method: "PATCH",
    path: "/apps/:AppName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateAppRequest.mapFields(pick(["AppName"])),
      payload: UpdateAppRequest.mapFields(
        pick(["Backend", "Web", "SourceConfig"]),
      ),
    },
    input: UpdateAppRequest,
    output: Empty(200),
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorConflictException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorResourceNotFoundException,
      amplifyGen3ErrorServiceQuotaExceededException,
      amplifyGen3ErrorThrottlingException,
      amplifyGen3ErrorValidationException,
    ],
  }) as const;

const updateDomainAssociationOperation = () =>
  ({
    name: "UpdateDomainAssociation",
    method: "PATCH",
    path: "/apps/:AppName/domains/:DomainName",
    rest: {
      status: 202,
    },
    requestFields: {
      params: UpdateDomainAssociationRequest.mapFields(
        pick(["DomainName", "AppName"]),
      ),
      payload: UpdateDomainAssociationRequest.mapFields(pick(["Routing"])),
    },
    input: UpdateDomainAssociationRequest,
    output: UpdateDomainAssociationResponseContent,
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorConflictException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorResourceNotFoundException,
      amplifyGen3ErrorThrottlingException,
      amplifyGen3ErrorValidationException,
    ],
  }) as const;

const updateEnvironmentOperation = () =>
  ({
    name: "UpdateEnvironment",
    method: "PATCH",
    path: "/apps/:AppName/environments/:EnvironmentName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateEnvironmentRequest.mapFields(
        pick(["EnvironmentName", "AppName"]),
      ),
      payload: UpdateEnvironmentRequest.mapFields(
        pick([
          "EnvironmentRoleArn",
          "EnvironmentRolePermissionMode",
          "Backend",
          "GradualRolloutConfig",
          "Web",
          "SourceConfig",
          "NetworkConfig",
          "WafLogConfigs",
        ]),
      ),
    },
    input: UpdateEnvironmentRequest,
    output: Empty(200),
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorConflictException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorResourceNotFoundException,
      amplifyGen3ErrorServiceQuotaExceededException,
      amplifyGen3ErrorThrottlingException,
      amplifyGen3ErrorValidationException,
    ],
  }) as const;

const updateIntegrationConfigurationOperation = () =>
  ({
    name: "UpdateIntegrationConfiguration",
    method: "PATCH",
    path: "/integration-configurations/:IntegrationName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateIntegrationConfigurationRequest.mapFields(
        pick(["IntegrationName"]),
      ),
      payload: UpdateIntegrationConfigurationRequest.mapFields(
        pick([
          "EnvironmentVariables",
          "RemoveEnvironmentVariableKeys",
          "IntegrationTypeId",
          "ResourceConfiguration",
        ]),
      ),
    },
    input: UpdateIntegrationConfigurationRequest,
    output: Empty(200),
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorResourceNotFoundException,
      amplifyGen3ErrorThrottlingException,
      amplifyGen3ErrorValidationException,
    ],
  }) as const;

const updateNetworkConnectorOperation = () =>
  ({
    name: "UpdateNetworkConnector",
    method: "PATCH",
    path: "/network-connectors/:NetworkConnectorName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateNetworkConnectorRequest.mapFields(
        pick(["NetworkConnectorName"]),
      ),
      payload: UpdateNetworkConnectorRequest.mapFields(
        pick(["NetworkConnectorRoleArn", "SubnetIds", "SecurityGroupIds"]),
      ),
    },
    input: UpdateNetworkConnectorRequest,
    output: UpdateNetworkConnectorResponseContent,
    errors: [
      amplifyGen3ErrorAccessDeniedException,
      amplifyGen3ErrorConflictException,
      amplifyGen3ErrorInternalServerException,
      amplifyGen3ErrorResourceNotFoundException,
      amplifyGen3ErrorThrottlingException,
      amplifyGen3ErrorValidationException,
    ],
  }) as const;

/** Accepts a deployment for a specific commit from a forked-repository pull request. Each commit must be accepted before it can be deployed to a preview environment. */
export const makeAcceptForkPullRequestDeployment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(
      acceptForkPullRequestDeploymentOperation(),
    ),
  );

/** Cancels an in-progress gradual rollout for an alias of an environment and returns traffic to the previous deployment. Success means AWS accepted the request. */
export const makeCancelGradualRollout = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(cancelGradualRolloutOperation()),
  );

/** Creates a new Amplify Gen 3 app. */
export const makeCreateApp = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(createAppOperation()),
  );

/** Creates a deployment for an environment of a Gen 3 app. */
export const makeCreateDeployment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(createDeploymentOperation()),
  );

/** Creates a domain association that connects a custom domain to a Gen 3 app. */
export const makeCreateDomainAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(createDomainAssociationOperation()),
  );

/** Creates an environment for a Gen 3 app. */
export const makeCreateEnvironment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(createEnvironmentOperation()),
  );

/** Creates an integration configuration that makes an external resource available to app environments. Amplify Gen 3 handles IAM permissions and credential management automatically, so there are no role assumptions in your application code. */
export const makeCreateIntegrationConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(
      createIntegrationConfigurationOperation(),
    ),
  );

/** Creates a connection between an integration configuration and an environment. */
export const makeCreateIntegrationConnection = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(
      createIntegrationConnectionOperation(),
    ),
  );

/** Creates a network connector that provides a Gen 3 app with access to a virtual private cloud (VPC). */
export const makeCreateNetworkConnector = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(createNetworkConnectorOperation()),
  );

/** Creates a source upload and returns a presigned URL for uploading application source artifacts from .zip files. */
export const makeCreateSourceUpload = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(createSourceUploadOperation()),
  );

/** Deletes an alias for an environment of a Gen 3 app. Success means AWS accepted the request. */
export const makeDeleteAlias = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(deleteAliasOperation()),
  );

/** Deletes a Gen 3 app. Success means AWS accepted the request. */
export const makeDeleteApp = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(deleteAppOperation()),
  );

/** Removes the backend from an app. The app remains as a frontend-only app. The request returns after the backend is detached from the app, and the backend and its branches are deleted asynchronously. This permanently deletes the backend's data. If the app has no backend, the request succeeds. Success means AWS accepted the request. */
export const makeDeleteBackendFromApp = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(deleteBackendFromAppOperation()),
  );

/** Deletes a branch of an environment and its data. The deletion happens asynchronously. You can't delete the production branch. You can delete other branches even while deployments use them. Success means AWS accepted the request. */
export const makeDeleteBranch = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(deleteBranchOperation()),
  );

/** Deletes a deployment for an environment of a Gen 3 app. Success means AWS accepted the request. */
export const makeDeleteDeployment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(deleteDeploymentOperation()),
  );

/** Deletes a domain association for a Gen 3 app. */
export const makeDeleteDomainAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(deleteDomainAssociationOperation()),
  );

/** Deletes an environment for a Gen 3 app. Success means AWS accepted the request. */
export const makeDeleteEnvironment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(deleteEnvironmentOperation()),
  );

/** Deletes environment variables for an environment of a Gen 3 app. Success means AWS accepted the request. */
export const makeDeleteEnvironmentVariables = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(
      deleteEnvironmentVariablesOperation(),
    ),
  );

/** Deletes a Git connection, so that the service can no longer access repositories through it. This operation doesn't remove the app installation or authorization from your Git provider account. To remove them, use your Git provider's settings. If the connection doesn't exist, the operation succeeds and does nothing. Success means AWS accepted the request. */
export const makeDeleteGitConnection = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(deleteGitConnectionOperation()),
  );

/** Deletes the identity provider configuration for a Gen 3 app. Success means AWS accepted the request. */
export const makeDeleteIdentityProviderConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(
      deleteIdentityProviderConfigOperation(),
    ),
  );

/** Deletes an integration configuration. Success means AWS accepted the request. */
export const makeDeleteIntegrationConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(
      deleteIntegrationConfigurationOperation(),
    ),
  );

/** Deletes an integration connection. Success means AWS accepted the request. */
export const makeDeleteIntegrationConnection = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(
      deleteIntegrationConnectionOperation(),
    ),
  );

/** Deletes a network connector. */
export const makeDeleteNetworkConnector = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(deleteNetworkConnectorOperation()),
  );

/** Deletes a source upload. Success means AWS accepted the request. */
export const makeDeleteSourceUpload = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(deleteSourceUploadOperation()),
  );

/** Disables access control for an environment of a Gen 3 app. Success means AWS accepted the request. */
export const makeDisableAccessControl = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(disableAccessControlOperation()),
  );

/** Enables access control for an environment of a Gen 3 app so that only authorized users can access it. */
export const makeEnableAccessControl = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(enableAccessControlOperation()),
  );

/** Retrieves the access control configuration for an environment of a Gen 3 app. */
export const makeGetAccessControl = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(getAccessControlOperation()),
  );

/** Retrieves an alias for an environment of a Gen 3 app. */
export const makeGetAlias = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(getAliasOperation()),
  );

/** Returns an API key for a branch, including the key value. The key value is a credential. Store it securely and don't log it. */
export const makeGetApiKey = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(getApiKeyOperation()),
  );

/** Retrieves a Gen 3 app. */
export const makeGetApp = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(getAppOperation()),
  );

/** Returns information about a branch of an environment. */
export const makeGetBranch = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(getBranchOperation()),
  );

/** Retrieves a deployment for an environment of a Gen 3 app. */
export const makeGetDeployment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(getDeploymentOperation()),
  );

/** Retrieves a domain association for a Gen 3 app. */
export const makeGetDomainAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(getDomainAssociationOperation()),
  );

/** Retrieves a signed URL you can use to configure DNS for a custom domain through a supported registrar. */
export const makeGetDomainConnectUrl = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(getDomainConnectUrlOperation()),
  );

/** Retrieves an environment for a Gen 3 app. */
export const makeGetEnvironment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(getEnvironmentOperation()),
  );

/** Returns a list of the environments that have a network connector. This call returns one page. Use getEnvironmentsForNetworkConnectorPages to read subsequent pages. */
export const makeGetEnvironmentsForNetworkConnector = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(
      getEnvironmentsForNetworkConnectorOperation(),
    ),
  );

/** Gets the contents of a file from a repository branch. Files can be up to 1 MiB. The AWS Management Console uses this operation when you create an app from a repository. To view files in detail, use your Git provider. */
export const makeGetFile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(getFileOperation()),
  );

/** Lists the files and subfolders directly inside a folder of a repository branch. The AWS Management Console uses this operation when you create an app from a repository. To browse a repository in detail, use your Git provider. */
export const makeGetFolder = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(getFolderOperation()),
  );

/** Retrieves the identity provider configuration for a Gen 3 app. */
export const makeGetIdentityProviderConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(getIdentityProviderConfigOperation()),
  );

/** Retrieves an integration configuration. */
export const makeGetIntegrationConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(
      getIntegrationConfigurationOperation(),
    ),
  );

/** Retrieves an integration connection. */
export const makeGetIntegrationConnection = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(getIntegrationConnectionOperation()),
  );

/** Retrieves a network connector. */
export const makeGetNetworkConnector = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(getNetworkConnectorOperation()),
  );

/** Returns the point-in-time restore window for the production branch. The window is the range of times that you can specify in a RestoreBranch request. The latest restorable time advances continuously. If no restore window is available yet, for example because the production branch has no completed deployment, the response omits both times. */
export const makeGetRestoreWindow = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(getRestoreWindowOperation()),
  );

/** Retrieves a source upload. */
export const makeGetSourceUpload = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(getSourceUploadOperation()),
  );

/** Returns a list of the access control configurations for a Gen 3 app. This call returns one page. Use listAccessControlsPages to read subsequent pages. */
export const makeListAccessControls = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(listAccessControlsOperation()),
  );

/** Returns a list of the aliases for an environment of a Gen 3 app. This call returns one page. Use listAliasesPages to read subsequent pages. */
export const makeListAliases = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(listAliasesOperation()),
  );

/** Returns a list of the API keys for a branch. The response includes only the metadata for each key, not the key value. To get the value of a key, use GetApiKey. This call returns one page. Use listApiKeysPages to read subsequent pages. */
export const makeListApiKeys = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(listApiKeysOperation()),
  );

/** Returns a list of the existing Gen 3 apps. This call returns one page. Use listAppsPages to read subsequent pages. */
export const makeListApps = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(listAppsOperation()),
  );

/** Returns a list of the branches for an environment. This call returns one page. Use listBranchesPages to read subsequent pages. */
export const makeListBranches = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(listBranchesOperation()),
  );

/** Returns a list of the deployments for a Gen 3 app. This call returns one page. Use listDeploymentsForAppPages to read subsequent pages. */
export const makeListDeploymentsForApp = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(listDeploymentsForAppOperation()),
  );

/** Returns a list of the deployments for an environment of a Gen 3 app. This call returns one page. Use listDeploymentsForEnvironmentPages to read subsequent pages. */
export const makeListDeploymentsForEnvironment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(
      listDeploymentsForEnvironmentOperation(),
    ),
  );

/** Returns a list of the domain associations for all Gen 3 apps in the account. This call returns one page. Use listDomainAssociationsForAccountPages to read subsequent pages. */
export const makeListDomainAssociationsForAccount = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(
      listDomainAssociationsForAccountOperation(),
    ),
  );

/** Returns a list of the domain associations for a Gen 3 app. This call returns one page. Use listDomainAssociationsForAppPages to read subsequent pages. */
export const makeListDomainAssociationsForApp = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(
      listDomainAssociationsForAppOperation(),
    ),
  );

/** Returns a list of the environment variables for an environment of a Gen 3 app. This call returns one page. Use listEnvironmentVariablesPages to read subsequent pages. */
export const makeListEnvironmentVariables = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(listEnvironmentVariablesOperation()),
  );

/** Returns a list of the environments for a Gen 3 app. This call returns one page. Use listEnvironmentsPages to read subsequent pages. */
export const makeListEnvironments = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(listEnvironmentsOperation()),
  );

/** Lists the branches of a repository. The AWS Management Console uses this operation to show the branches that you can choose from when you create an app. This call returns one page. Use listGitBranchesPages to read subsequent pages. */
export const makeListGitBranches = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(listGitBranchesOperation()),
  );

/** Lists the GitHub and GitLab accounts that are connected to your AWS account in this Region. This call returns one page. Use listGitConnectionsPages to read subsequent pages. */
export const makeListGitConnections = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(listGitConnectionsOperation()),
  );

/** Returns a list of the integration configurations in the account. This call returns one page. Use listIntegrationConfigurationsPages to read subsequent pages. */
export const makeListIntegrationConfigurations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(
      listIntegrationConfigurationsOperation(),
    ),
  );

/** Returns a list of the integration connections. This call returns one page. Use listIntegrationConnectionsPages to read subsequent pages. */
export const makeListIntegrationConnections = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(
      listIntegrationConnectionsOperation(),
    ),
  );

/** Returns a list of the available integrations. This call returns one page. Use listIntegrationTypesPages to read subsequent pages. */
export const makeListIntegrationTypes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(listIntegrationTypesOperation()),
  );

/** Returns a list of the network connectors. This call returns one page. Use listNetworkConnectorsPages to read subsequent pages. */
export const makeListNetworkConnectors = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(listNetworkConnectorsOperation()),
  );

/** List the violations preventing an account to change flat rate plans. An empty list means the account already fits the target plan. If you allow the ListPlanViolations permission for your account, any requestor can see all project names that violate a downgrade from all Regions. This call returns one page. Use listPlanViolationsPages to read subsequent pages. */
export const makeListPlanViolations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(listPlanViolationsOperation()),
  );

/** Lists the repositories that a Git connection can access. For GitHub, these are the repositories that you granted to the app installation. For GitLab, these are the projects that you're a member of, with the most recently active first. The AWS Management Console uses this operation to show the repositories that you can choose from when you create an app. This call returns one page. Use listRepositoriesPages to read subsequent pages. */
export const makeListRepositories = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(listRepositoriesOperation()),
  );

/** Returns a list of the source uploads in the account. This call returns one page. Use listSourceUploadsPages to read subsequent pages. */
export const makeListSourceUploads = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(listSourceUploadsOperation()),
  );

/** Returns the tags for an Amplify resource. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(listTagsForResourceOperation()),
  );

/** Updates environment variables for an environment of a Gen 3 app. Success means AWS accepted the request. */
export const makePutEnvironmentVariables = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(putEnvironmentVariablesOperation()),
  );

/** Updates the identity provider configuration for a Gen 3 app. */
export const makePutIdentityProviderConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(putIdentityProviderConfigOperation()),
  );

/** Removes cached content for a deployment of an environment by cache tag. Success means AWS accepted the request. */
export const makeResetCache = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(resetCacheOperation()),
  );

/** Restores the data of the production branch to a point in time in a new branch of the Production environment. The production branch isn't changed, and no deployment uses the new branch. The name of the new branch is production- followed by the restore time in seconds since the epoch. The restore runs asynchronously. To connect to the new branch, call GetBranch with the returned branch ARN until it returns a DatabaseConnection. When you no longer need the branch, delete it with DeleteBranch. A request to restore to the same time as an earlier request returns the branch that the earlier request created. */
export const makeRestoreBranch = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(restoreBranchOperation()),
  );

/** Resumes the paused backend of an app by restoring its database from a snapshot. The resume runs asynchronously. Call GetApp until the backend status is READY. You can resume only a backend that is PAUSED or PAUSING. For any other status, the request fails with a ConflictException. The operation isn't idempotent: repeating the request after the backend is RESUMING or READY fails with a ConflictException. A backend that was paused because a database reached its storage limit can't be resumed until the plan covers the size of the database or the database is deleted. A backend that used its plan's monthly allowance can't be resumed until the plan is upgraded or the allowance resets at the start of the next month (UTC). In both cases, the request fails with a ConflictException. If the account already has the maximum number of backends and the resume needs a new backend, the request fails with a ServiceQuotaExceededException. */
export const makeResumeBackend = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(resumeBackendOperation()),
  );

/** Revokes an API key for a branch. A revoked key has a status of INACTIVE and is rejected. You can't reactivate a revoked key, and Amplify doesn't create a replacement key. Revoking a key that is already revoked succeeds and leaves the key INACTIVE. */
export const makeRevokeApiKey = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(revokeApiKeyOperation()),
  );

/** Rotates the client secret for the identity provider configuration of a Gen 3 app. Success means AWS accepted the request. */
export const makeRotateIdentityProviderSecret = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(
      rotateIdentityProviderSecretOperation(),
    ),
  );

/** Starts connecting a GitHub or GitLab account to your AWS account. The returned URL opens the Git provider page where you sign in and grant access. The AWS Management Console uses this operation when you connect a Git provider account. */
export const makeStartAuthorizationFlow = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(startAuthorizationFlowOperation()),
  );

/** Revalidates cached content for a deployment of an environment by cache tag. Success means AWS accepted the request. */
export const makeStartCacheRevalidation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(startCacheRevalidationOperation()),
  );

/** Adds tags to an Amplify resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(tagResourceOperation()),
  );

/** Removes tags from an Amplify resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(untagResourceOperation()),
  );

/** Updates the access control configuration for an environment of a Gen 3 app. */
export const makeUpdateAccessControl = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(updateAccessControlOperation()),
  );

/** Updates the traffic routing for an alias of an environment. */
export const makeUpdateAliasRouting = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(updateAliasRoutingOperation()),
  );

/** Updates a Gen 3 app. Success means AWS accepted the request. */
export const makeUpdateApp = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(updateAppOperation()),
  );

/** Updates a domain association for a Gen 3 app. */
export const makeUpdateDomainAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(updateDomainAssociationOperation()),
  );

/** Updates an environment for a Gen 3 app. Success means AWS accepted the request. */
export const makeUpdateEnvironment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(updateEnvironmentOperation()),
  );

/** Updates an integration configuration. Success means AWS accepted the request. */
export const makeUpdateIntegrationConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(
      updateIntegrationConfigurationOperation(),
    ),
  );

/** Updates a network connector. */
export const makeUpdateNetworkConnector = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyGen3Service)(updateNetworkConnectorOperation()),
  );

/** The makeAmplifyGen3Client Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeAmplifyGen3Client = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(amplifyGen3Service);
  const bindOperationPages = aws.bindOperationPages(amplifyGen3Service);
  const getEnvironmentsForNetworkConnectorOperationDefinition =
    getEnvironmentsForNetworkConnectorOperation();
  const listAccessControlsOperationDefinition = listAccessControlsOperation();
  const listAliasesOperationDefinition = listAliasesOperation();
  const listApiKeysOperationDefinition = listApiKeysOperation();
  const listAppsOperationDefinition = listAppsOperation();
  const listBranchesOperationDefinition = listBranchesOperation();
  const listDeploymentsForAppOperationDefinition =
    listDeploymentsForAppOperation();
  const listDeploymentsForEnvironmentOperationDefinition =
    listDeploymentsForEnvironmentOperation();
  const listDomainAssociationsForAccountOperationDefinition =
    listDomainAssociationsForAccountOperation();
  const listDomainAssociationsForAppOperationDefinition =
    listDomainAssociationsForAppOperation();
  const listEnvironmentVariablesOperationDefinition =
    listEnvironmentVariablesOperation();
  const listEnvironmentsOperationDefinition = listEnvironmentsOperation();
  const listGitBranchesOperationDefinition = listGitBranchesOperation();
  const listGitConnectionsOperationDefinition = listGitConnectionsOperation();
  const listIntegrationConfigurationsOperationDefinition =
    listIntegrationConfigurationsOperation();
  const listIntegrationConnectionsOperationDefinition =
    listIntegrationConnectionsOperation();
  const listIntegrationTypesOperationDefinition =
    listIntegrationTypesOperation();
  const listNetworkConnectorsOperationDefinition =
    listNetworkConnectorsOperation();
  const listPlanViolationsOperationDefinition = listPlanViolationsOperation();
  const listRepositoriesOperationDefinition = listRepositoriesOperation();
  const listSourceUploadsOperationDefinition = listSourceUploadsOperation();
  return {
    /** Accepts a deployment for a specific commit from a forked-repository pull request. Each commit must be accepted before it can be deployed to a preview environment. */
    acceptForkPullRequestDeployment: bindOperation(
      acceptForkPullRequestDeploymentOperation(),
    ),
    /** Cancels an in-progress gradual rollout for an alias of an environment and returns traffic to the previous deployment. Success means AWS accepted the request. */
    cancelGradualRollout: bindOperation(cancelGradualRolloutOperation()),
    /** Creates a new Amplify Gen 3 app. */
    createApp: bindOperation(createAppOperation()),
    /** Creates a deployment for an environment of a Gen 3 app. */
    createDeployment: bindOperation(createDeploymentOperation()),
    /** Creates a domain association that connects a custom domain to a Gen 3 app. */
    createDomainAssociation: bindOperation(createDomainAssociationOperation()),
    /** Creates an environment for a Gen 3 app. */
    createEnvironment: bindOperation(createEnvironmentOperation()),
    /** Creates an integration configuration that makes an external resource available to app environments. Amplify Gen 3 handles IAM permissions and credential management automatically, so there are no role assumptions in your application code. */
    createIntegrationConfiguration: bindOperation(
      createIntegrationConfigurationOperation(),
    ),
    /** Creates a connection between an integration configuration and an environment. */
    createIntegrationConnection: bindOperation(
      createIntegrationConnectionOperation(),
    ),
    /** Creates a network connector that provides a Gen 3 app with access to a virtual private cloud (VPC). */
    createNetworkConnector: bindOperation(createNetworkConnectorOperation()),
    /** Creates a source upload and returns a presigned URL for uploading application source artifacts from .zip files. */
    createSourceUpload: bindOperation(createSourceUploadOperation()),
    /** Deletes an alias for an environment of a Gen 3 app. Success means AWS accepted the request. */
    deleteAlias: bindOperation(deleteAliasOperation()),
    /** Deletes a Gen 3 app. Success means AWS accepted the request. */
    deleteApp: bindOperation(deleteAppOperation()),
    /** Removes the backend from an app. The app remains as a frontend-only app. The request returns after the backend is detached from the app, and the backend and its branches are deleted asynchronously. This permanently deletes the backend's data. If the app has no backend, the request succeeds. Success means AWS accepted the request. */
    deleteBackendFromApp: bindOperation(deleteBackendFromAppOperation()),
    /** Deletes a branch of an environment and its data. The deletion happens asynchronously. You can't delete the production branch. You can delete other branches even while deployments use them. Success means AWS accepted the request. */
    deleteBranch: bindOperation(deleteBranchOperation()),
    /** Deletes a deployment for an environment of a Gen 3 app. Success means AWS accepted the request. */
    deleteDeployment: bindOperation(deleteDeploymentOperation()),
    /** Deletes a domain association for a Gen 3 app. */
    deleteDomainAssociation: bindOperation(deleteDomainAssociationOperation()),
    /** Deletes an environment for a Gen 3 app. Success means AWS accepted the request. */
    deleteEnvironment: bindOperation(deleteEnvironmentOperation()),
    /** Deletes environment variables for an environment of a Gen 3 app. Success means AWS accepted the request. */
    deleteEnvironmentVariables: bindOperation(
      deleteEnvironmentVariablesOperation(),
    ),
    /** Deletes a Git connection, so that the service can no longer access repositories through it. This operation doesn't remove the app installation or authorization from your Git provider account. To remove them, use your Git provider's settings. If the connection doesn't exist, the operation succeeds and does nothing. Success means AWS accepted the request. */
    deleteGitConnection: bindOperation(deleteGitConnectionOperation()),
    /** Deletes the identity provider configuration for a Gen 3 app. Success means AWS accepted the request. */
    deleteIdentityProviderConfig: bindOperation(
      deleteIdentityProviderConfigOperation(),
    ),
    /** Deletes an integration configuration. Success means AWS accepted the request. */
    deleteIntegrationConfiguration: bindOperation(
      deleteIntegrationConfigurationOperation(),
    ),
    /** Deletes an integration connection. Success means AWS accepted the request. */
    deleteIntegrationConnection: bindOperation(
      deleteIntegrationConnectionOperation(),
    ),
    /** Deletes a network connector. */
    deleteNetworkConnector: bindOperation(deleteNetworkConnectorOperation()),
    /** Deletes a source upload. Success means AWS accepted the request. */
    deleteSourceUpload: bindOperation(deleteSourceUploadOperation()),
    /** Disables access control for an environment of a Gen 3 app. Success means AWS accepted the request. */
    disableAccessControl: bindOperation(disableAccessControlOperation()),
    /** Enables access control for an environment of a Gen 3 app so that only authorized users can access it. */
    enableAccessControl: bindOperation(enableAccessControlOperation()),
    /** Retrieves the access control configuration for an environment of a Gen 3 app. */
    getAccessControl: bindOperation(getAccessControlOperation()),
    /** Retrieves an alias for an environment of a Gen 3 app. */
    getAlias: bindOperation(getAliasOperation()),
    /** Returns an API key for a branch, including the key value. The key value is a credential. Store it securely and don't log it. */
    getApiKey: bindOperation(getApiKeyOperation()),
    /** Retrieves a Gen 3 app. */
    getApp: bindOperation(getAppOperation()),
    /** Returns information about a branch of an environment. */
    getBranch: bindOperation(getBranchOperation()),
    /** Retrieves a deployment for an environment of a Gen 3 app. */
    getDeployment: bindOperation(getDeploymentOperation()),
    /** Retrieves a domain association for a Gen 3 app. */
    getDomainAssociation: bindOperation(getDomainAssociationOperation()),
    /** Retrieves a signed URL you can use to configure DNS for a custom domain through a supported registrar. */
    getDomainConnectUrl: bindOperation(getDomainConnectUrlOperation()),
    /** Retrieves an environment for a Gen 3 app. */
    getEnvironment: bindOperation(getEnvironmentOperation()),
    /** Returns a list of the environments that have a network connector. This call returns one page. Use getEnvironmentsForNetworkConnectorPages to read subsequent pages. */
    getEnvironmentsForNetworkConnector: bindOperation(
      getEnvironmentsForNetworkConnectorOperationDefinition,
    ),
    /** Gets the contents of a file from a repository branch. Files can be up to 1 MiB. The AWS Management Console uses this operation when you create an app from a repository. To view files in detail, use your Git provider. */
    getFile: bindOperation(getFileOperation()),
    /** Lists the files and subfolders directly inside a folder of a repository branch. The AWS Management Console uses this operation when you create an app from a repository. To browse a repository in detail, use your Git provider. */
    getFolder: bindOperation(getFolderOperation()),
    /** Retrieves the identity provider configuration for a Gen 3 app. */
    getIdentityProviderConfig: bindOperation(
      getIdentityProviderConfigOperation(),
    ),
    /** Retrieves an integration configuration. */
    getIntegrationConfiguration: bindOperation(
      getIntegrationConfigurationOperation(),
    ),
    /** Retrieves an integration connection. */
    getIntegrationConnection: bindOperation(
      getIntegrationConnectionOperation(),
    ),
    /** Retrieves a network connector. */
    getNetworkConnector: bindOperation(getNetworkConnectorOperation()),
    /** Returns the point-in-time restore window for the production branch. The window is the range of times that you can specify in a RestoreBranch request. The latest restorable time advances continuously. If no restore window is available yet, for example because the production branch has no completed deployment, the response omits both times. */
    getRestoreWindow: bindOperation(getRestoreWindowOperation()),
    /** Retrieves a source upload. */
    getSourceUpload: bindOperation(getSourceUploadOperation()),
    /** Returns a list of the access control configurations for a Gen 3 app. This call returns one page. Use listAccessControlsPages to read subsequent pages. */
    listAccessControls: bindOperation(listAccessControlsOperationDefinition),
    /** Returns a list of the aliases for an environment of a Gen 3 app. This call returns one page. Use listAliasesPages to read subsequent pages. */
    listAliases: bindOperation(listAliasesOperationDefinition),
    /** Returns a list of the API keys for a branch. The response includes only the metadata for each key, not the key value. To get the value of a key, use GetApiKey. This call returns one page. Use listApiKeysPages to read subsequent pages. */
    listApiKeys: bindOperation(listApiKeysOperationDefinition),
    /** Returns a list of the existing Gen 3 apps. This call returns one page. Use listAppsPages to read subsequent pages. */
    listApps: bindOperation(listAppsOperationDefinition),
    /** Returns a list of the branches for an environment. This call returns one page. Use listBranchesPages to read subsequent pages. */
    listBranches: bindOperation(listBranchesOperationDefinition),
    /** Returns a list of the deployments for a Gen 3 app. This call returns one page. Use listDeploymentsForAppPages to read subsequent pages. */
    listDeploymentsForApp: bindOperation(
      listDeploymentsForAppOperationDefinition,
    ),
    /** Returns a list of the deployments for an environment of a Gen 3 app. This call returns one page. Use listDeploymentsForEnvironmentPages to read subsequent pages. */
    listDeploymentsForEnvironment: bindOperation(
      listDeploymentsForEnvironmentOperationDefinition,
    ),
    /** Returns a list of the domain associations for all Gen 3 apps in the account. This call returns one page. Use listDomainAssociationsForAccountPages to read subsequent pages. */
    listDomainAssociationsForAccount: bindOperation(
      listDomainAssociationsForAccountOperationDefinition,
    ),
    /** Returns a list of the domain associations for a Gen 3 app. This call returns one page. Use listDomainAssociationsForAppPages to read subsequent pages. */
    listDomainAssociationsForApp: bindOperation(
      listDomainAssociationsForAppOperationDefinition,
    ),
    /** Returns a list of the environment variables for an environment of a Gen 3 app. This call returns one page. Use listEnvironmentVariablesPages to read subsequent pages. */
    listEnvironmentVariables: bindOperation(
      listEnvironmentVariablesOperationDefinition,
    ),
    /** Returns a list of the environments for a Gen 3 app. This call returns one page. Use listEnvironmentsPages to read subsequent pages. */
    listEnvironments: bindOperation(listEnvironmentsOperationDefinition),
    /** Lists the branches of a repository. The AWS Management Console uses this operation to show the branches that you can choose from when you create an app. This call returns one page. Use listGitBranchesPages to read subsequent pages. */
    listGitBranches: bindOperation(listGitBranchesOperationDefinition),
    /** Lists the GitHub and GitLab accounts that are connected to your AWS account in this Region. This call returns one page. Use listGitConnectionsPages to read subsequent pages. */
    listGitConnections: bindOperation(listGitConnectionsOperationDefinition),
    /** Returns a list of the integration configurations in the account. This call returns one page. Use listIntegrationConfigurationsPages to read subsequent pages. */
    listIntegrationConfigurations: bindOperation(
      listIntegrationConfigurationsOperationDefinition,
    ),
    /** Returns a list of the integration connections. This call returns one page. Use listIntegrationConnectionsPages to read subsequent pages. */
    listIntegrationConnections: bindOperation(
      listIntegrationConnectionsOperationDefinition,
    ),
    /** Returns a list of the available integrations. This call returns one page. Use listIntegrationTypesPages to read subsequent pages. */
    listIntegrationTypes: bindOperation(
      listIntegrationTypesOperationDefinition,
    ),
    /** Returns a list of the network connectors. This call returns one page. Use listNetworkConnectorsPages to read subsequent pages. */
    listNetworkConnectors: bindOperation(
      listNetworkConnectorsOperationDefinition,
    ),
    /** List the violations preventing an account to change flat rate plans. An empty list means the account already fits the target plan. If you allow the ListPlanViolations permission for your account, any requestor can see all project names that violate a downgrade from all Regions. This call returns one page. Use listPlanViolationsPages to read subsequent pages. */
    listPlanViolations: bindOperation(listPlanViolationsOperationDefinition),
    /** Lists the repositories that a Git connection can access. For GitHub, these are the repositories that you granted to the app installation. For GitLab, these are the projects that you're a member of, with the most recently active first. The AWS Management Console uses this operation to show the repositories that you can choose from when you create an app. This call returns one page. Use listRepositoriesPages to read subsequent pages. */
    listRepositories: bindOperation(listRepositoriesOperationDefinition),
    /** Returns a list of the source uploads in the account. This call returns one page. Use listSourceUploadsPages to read subsequent pages. */
    listSourceUploads: bindOperation(listSourceUploadsOperationDefinition),
    /** Returns the tags for an Amplify resource. */
    listTagsForResource: bindOperation(listTagsForResourceOperation()),
    /** Updates environment variables for an environment of a Gen 3 app. Success means AWS accepted the request. */
    putEnvironmentVariables: bindOperation(putEnvironmentVariablesOperation()),
    /** Updates the identity provider configuration for a Gen 3 app. */
    putIdentityProviderConfig: bindOperation(
      putIdentityProviderConfigOperation(),
    ),
    /** Removes cached content for a deployment of an environment by cache tag. Success means AWS accepted the request. */
    resetCache: bindOperation(resetCacheOperation()),
    /** Restores the data of the production branch to a point in time in a new branch of the Production environment. The production branch isn't changed, and no deployment uses the new branch. The name of the new branch is production- followed by the restore time in seconds since the epoch. The restore runs asynchronously. To connect to the new branch, call GetBranch with the returned branch ARN until it returns a DatabaseConnection. When you no longer need the branch, delete it with DeleteBranch. A request to restore to the same time as an earlier request returns the branch that the earlier request created. */
    restoreBranch: bindOperation(restoreBranchOperation()),
    /** Resumes the paused backend of an app by restoring its database from a snapshot. The resume runs asynchronously. Call GetApp until the backend status is READY. You can resume only a backend that is PAUSED or PAUSING. For any other status, the request fails with a ConflictException. The operation isn't idempotent: repeating the request after the backend is RESUMING or READY fails with a ConflictException. A backend that was paused because a database reached its storage limit can't be resumed until the plan covers the size of the database or the database is deleted. A backend that used its plan's monthly allowance can't be resumed until the plan is upgraded or the allowance resets at the start of the next month (UTC). In both cases, the request fails with a ConflictException. If the account already has the maximum number of backends and the resume needs a new backend, the request fails with a ServiceQuotaExceededException. */
    resumeBackend: bindOperation(resumeBackendOperation()),
    /** Revokes an API key for a branch. A revoked key has a status of INACTIVE and is rejected. You can't reactivate a revoked key, and Amplify doesn't create a replacement key. Revoking a key that is already revoked succeeds and leaves the key INACTIVE. */
    revokeApiKey: bindOperation(revokeApiKeyOperation()),
    /** Rotates the client secret for the identity provider configuration of a Gen 3 app. Success means AWS accepted the request. */
    rotateIdentityProviderSecret: bindOperation(
      rotateIdentityProviderSecretOperation(),
    ),
    /** Starts connecting a GitHub or GitLab account to your AWS account. The returned URL opens the Git provider page where you sign in and grant access. The AWS Management Console uses this operation when you connect a Git provider account. */
    startAuthorizationFlow: bindOperation(startAuthorizationFlowOperation()),
    /** Revalidates cached content for a deployment of an environment by cache tag. Success means AWS accepted the request. */
    startCacheRevalidation: bindOperation(startCacheRevalidationOperation()),
    /** Adds tags to an Amplify resource. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation()),
    /** Removes tags from an Amplify resource. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation()),
    /** Updates the access control configuration for an environment of a Gen 3 app. */
    updateAccessControl: bindOperation(updateAccessControlOperation()),
    /** Updates the traffic routing for an alias of an environment. */
    updateAliasRouting: bindOperation(updateAliasRoutingOperation()),
    /** Updates a Gen 3 app. Success means AWS accepted the request. */
    updateApp: bindOperation(updateAppOperation()),
    /** Updates a domain association for a Gen 3 app. */
    updateDomainAssociation: bindOperation(updateDomainAssociationOperation()),
    /** Updates an environment for a Gen 3 app. Success means AWS accepted the request. */
    updateEnvironment: bindOperation(updateEnvironmentOperation()),
    /** Updates an integration configuration. Success means AWS accepted the request. */
    updateIntegrationConfiguration: bindOperation(
      updateIntegrationConfigurationOperation(),
    ),
    /** Updates a network connector. */
    updateNetworkConnector: bindOperation(updateNetworkConnectorOperation()),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getEnvironmentsForNetworkConnectorPages: bindOperationPages(
      getEnvironmentsForNetworkConnectorOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAccessControlsPages: bindOperationPages(
      listAccessControlsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAliasesPages: bindOperationPages(listAliasesOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listApiKeysPages: bindOperationPages(listApiKeysOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAppsPages: bindOperationPages(listAppsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listBranchesPages: bindOperationPages(listBranchesOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDeploymentsForAppPages: bindOperationPages(
      listDeploymentsForAppOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDeploymentsForEnvironmentPages: bindOperationPages(
      listDeploymentsForEnvironmentOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDomainAssociationsForAccountPages: bindOperationPages(
      listDomainAssociationsForAccountOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDomainAssociationsForAppPages: bindOperationPages(
      listDomainAssociationsForAppOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listEnvironmentVariablesPages: bindOperationPages(
      listEnvironmentVariablesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listEnvironmentsPages: bindOperationPages(
      listEnvironmentsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listGitBranchesPages: bindOperationPages(
      listGitBranchesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listGitConnectionsPages: bindOperationPages(
      listGitConnectionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listIntegrationConfigurationsPages: bindOperationPages(
      listIntegrationConfigurationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listIntegrationConnectionsPages: bindOperationPages(
      listIntegrationConnectionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listIntegrationTypesPages: bindOperationPages(
      listIntegrationTypesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listNetworkConnectorsPages: bindOperationPages(
      listNetworkConnectorsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPlanViolationsPages: bindOperationPages(
      listPlanViolationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listRepositoriesPages: bindOperationPages(
      listRepositoriesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listSourceUploadsPages: bindOperationPages(
      listSourceUploadsOperationDefinition,
    ),
  };
});
