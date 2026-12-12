import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import { encodeKeys as FxSchema_encodeKeys } from "effect/Schema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  AssociateLicenseRequest as Schemas_AssociateLicenseRequest,
  AssociateLicenseResponseContent as Schemas_AssociateLicenseResponseContent,
  ConflictException as Schemas_ConflictException,
  CreateWorkspaceApiKeyRequest as Schemas_CreateWorkspaceApiKeyRequest,
  CreateWorkspaceApiKeyResponseContent as Schemas_CreateWorkspaceApiKeyResponseContent,
  CreateWorkspaceRequest as Schemas_CreateWorkspaceRequest,
  CreateWorkspaceResponseContent as Schemas_CreateWorkspaceResponseContent,
  CreateWorkspaceServiceAccountRequest as Schemas_CreateWorkspaceServiceAccountRequest,
  CreateWorkspaceServiceAccountResponseContent as Schemas_CreateWorkspaceServiceAccountResponseContent,
  CreateWorkspaceServiceAccountTokenRequest as Schemas_CreateWorkspaceServiceAccountTokenRequest,
  CreateWorkspaceServiceAccountTokenResponseContent as Schemas_CreateWorkspaceServiceAccountTokenResponseContent,
  DeleteWorkspaceApiKeyRequest as Schemas_DeleteWorkspaceApiKeyRequest,
  DeleteWorkspaceApiKeyResponseContent as Schemas_DeleteWorkspaceApiKeyResponseContent,
  DeleteWorkspaceRequest as Schemas_DeleteWorkspaceRequest,
  DeleteWorkspaceResponseContent as Schemas_DeleteWorkspaceResponseContent,
  DeleteWorkspaceServiceAccountRequest as Schemas_DeleteWorkspaceServiceAccountRequest,
  DeleteWorkspaceServiceAccountResponseContent as Schemas_DeleteWorkspaceServiceAccountResponseContent,
  DeleteWorkspaceServiceAccountTokenRequest as Schemas_DeleteWorkspaceServiceAccountTokenRequest,
  DeleteWorkspaceServiceAccountTokenResponseContent as Schemas_DeleteWorkspaceServiceAccountTokenResponseContent,
  DescribeWorkspaceAuthenticationRequest as Schemas_DescribeWorkspaceAuthenticationRequest,
  DescribeWorkspaceAuthenticationResponseContent as Schemas_DescribeWorkspaceAuthenticationResponseContent,
  DescribeWorkspaceConfigurationRequest as Schemas_DescribeWorkspaceConfigurationRequest,
  DescribeWorkspaceConfigurationResponseContent as Schemas_DescribeWorkspaceConfigurationResponseContent,
  DescribeWorkspaceRequest as Schemas_DescribeWorkspaceRequest,
  DescribeWorkspaceResponseContent as Schemas_DescribeWorkspaceResponseContent,
  DisassociateLicenseRequest as Schemas_DisassociateLicenseRequest,
  DisassociateLicenseResponseContent as Schemas_DisassociateLicenseResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListPermissionsRequest as Schemas_ListPermissionsRequest,
  ListPermissionsResponseContent as Schemas_ListPermissionsResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ListVersionsRequest as Schemas_ListVersionsRequest,
  ListVersionsResponseContent as Schemas_ListVersionsResponseContent,
  ListWorkspaceServiceAccountsRequest as Schemas_ListWorkspaceServiceAccountsRequest,
  ListWorkspaceServiceAccountsResponseContent as Schemas_ListWorkspaceServiceAccountsResponseContent,
  ListWorkspaceServiceAccountTokensRequest as Schemas_ListWorkspaceServiceAccountTokensRequest,
  ListWorkspaceServiceAccountTokensResponseContent as Schemas_ListWorkspaceServiceAccountTokensResponseContent,
  ListWorkspacesRequest as Schemas_ListWorkspacesRequest,
  ListWorkspacesResponseContent as Schemas_ListWorkspacesResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdatePermissionsRequest as Schemas_UpdatePermissionsRequest,
  UpdatePermissionsResponseContent as Schemas_UpdatePermissionsResponseContent,
  UpdateWorkspaceAuthenticationRequest as Schemas_UpdateWorkspaceAuthenticationRequest,
  UpdateWorkspaceAuthenticationResponseContent as Schemas_UpdateWorkspaceAuthenticationResponseContent,
  UpdateWorkspaceConfigurationRequest as Schemas_UpdateWorkspaceConfigurationRequest,
  UpdateWorkspaceRequest as Schemas_UpdateWorkspaceRequest,
  UpdateWorkspaceResponseContent as Schemas_UpdateWorkspaceResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const grafanaService: AwsServiceDefinition = {
  service: "com.amazonaws.grafana#AWSGrafanaControlPlane",
  version: "2020-08-18",
  protocol: "restJson1",
  signingName: "grafana",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://grafana.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://grafana.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://grafana.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://grafana.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://grafana.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://grafana.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://grafana-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://grafana-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://grafana-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://grafana-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://grafana-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://grafana-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://grafana.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://grafana.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://grafana.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://grafana.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://grafana.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://grafana.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://grafana-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://grafana-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://grafana-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://grafana-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://grafana-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://grafana-fips.{region}.api.amazonwebservices.eu",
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

const grafanaErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const grafanaErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: Schemas_InternalServerException,
};

const grafanaErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const grafanaErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {},
  schema: Schemas_ThrottlingException,
};

const grafanaErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const grafanaErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const grafanaErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const associateLicenseOperation = () =>
  ({
    name: "AssociateLicense",
    method: "POST",
    path: "/workspaces/:workspaceId/licenses/:licenseType",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_AssociateLicenseRequest.mapFields(
        FxStruct_pick(["licenseType", "workspaceId"]),
      ),
      headers: Schemas_AssociateLicenseRequest.mapFields(
        FxStruct_pick(["grafanaToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          grafanaToken: "Grafana-Token",
        }),
      ),
    },
    input: Schemas_AssociateLicenseRequest,
    output: Schemas_AssociateLicenseResponseContent,
    errors: [
      grafanaErrorAccessDeniedException,
      grafanaErrorInternalServerException,
      grafanaErrorResourceNotFoundException,
      grafanaErrorThrottlingException,
      grafanaErrorValidationException,
    ],
  }) as const;

const createWorkspaceOperation = () =>
  ({
    name: "CreateWorkspace",
    method: "POST",
    path: "/workspaces",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      payload: Schemas_CreateWorkspaceRequest.mapFields(
        FxStruct_pick([
          "permissionType",
          "workspaceNotificationDestinations",
          "workspaceOrganizationalUnits",
          "configuration",
          "clientToken",
          "workspaceDescription",
          "workspaceDataSources",
          "accountAccessType",
          "organizationRoleName",
          "grafanaVersion",
          "workspaceRoleArn",
          "tags",
          "ipAddressType",
          "stackSetName",
          "authenticationProviders",
          "networkAccessControl",
          "workspaceName",
          "kmsKeyId",
          "vpcConfiguration",
        ]),
      ),
    },
    input: Schemas_CreateWorkspaceRequest,
    output: Schemas_CreateWorkspaceResponseContent,
    errors: [
      grafanaErrorAccessDeniedException,
      grafanaErrorConflictException,
      grafanaErrorInternalServerException,
      grafanaErrorServiceQuotaExceededException,
      grafanaErrorThrottlingException,
      grafanaErrorValidationException,
    ],
  }) as const;

const createWorkspaceApiKeyOperation = () =>
  ({
    name: "CreateWorkspaceApiKey",
    method: "POST",
    path: "/workspaces/:workspaceId/apikeys",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateWorkspaceApiKeyRequest.mapFields(
        FxStruct_pick(["workspaceId"]),
      ),
      payload: Schemas_CreateWorkspaceApiKeyRequest.mapFields(
        FxStruct_pick(["keyRole", "keyName", "secondsToLive"]),
      ),
    },
    input: Schemas_CreateWorkspaceApiKeyRequest,
    output: Schemas_CreateWorkspaceApiKeyResponseContent,
    errors: [
      grafanaErrorAccessDeniedException,
      grafanaErrorConflictException,
      grafanaErrorInternalServerException,
      grafanaErrorResourceNotFoundException,
      grafanaErrorServiceQuotaExceededException,
      grafanaErrorThrottlingException,
      grafanaErrorValidationException,
    ],
  }) as const;

const createWorkspaceServiceAccountOperation = () =>
  ({
    name: "CreateWorkspaceServiceAccount",
    method: "POST",
    path: "/workspaces/:workspaceId/serviceaccounts",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateWorkspaceServiceAccountRequest.mapFields(
        FxStruct_pick(["workspaceId"]),
      ),
      payload: Schemas_CreateWorkspaceServiceAccountRequest.mapFields(
        FxStruct_pick(["grafanaRole", "name"]),
      ),
    },
    input: Schemas_CreateWorkspaceServiceAccountRequest,
    output: Schemas_CreateWorkspaceServiceAccountResponseContent,
    errors: [
      grafanaErrorAccessDeniedException,
      grafanaErrorConflictException,
      grafanaErrorInternalServerException,
      grafanaErrorResourceNotFoundException,
      grafanaErrorServiceQuotaExceededException,
      grafanaErrorThrottlingException,
      grafanaErrorValidationException,
    ],
  }) as const;

const createWorkspaceServiceAccountTokenOperation = () =>
  ({
    name: "CreateWorkspaceServiceAccountToken",
    method: "POST",
    path: "/workspaces/:workspaceId/serviceaccounts/:serviceAccountId/tokens",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateWorkspaceServiceAccountTokenRequest.mapFields(
        FxStruct_pick(["serviceAccountId", "workspaceId"]),
      ),
      payload: Schemas_CreateWorkspaceServiceAccountTokenRequest.mapFields(
        FxStruct_pick(["name", "secondsToLive"]),
      ),
    },
    input: Schemas_CreateWorkspaceServiceAccountTokenRequest,
    output: Schemas_CreateWorkspaceServiceAccountTokenResponseContent,
    errors: [
      grafanaErrorAccessDeniedException,
      grafanaErrorConflictException,
      grafanaErrorInternalServerException,
      grafanaErrorResourceNotFoundException,
      grafanaErrorServiceQuotaExceededException,
      grafanaErrorThrottlingException,
      grafanaErrorValidationException,
    ],
  }) as const;

const deleteWorkspaceOperation = () =>
  ({
    name: "DeleteWorkspace",
    method: "DELETE",
    path: "/workspaces/:workspaceId",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeleteWorkspaceRequest.mapFields(
        FxStruct_pick(["workspaceId"]),
      ),
    },
    input: Schemas_DeleteWorkspaceRequest,
    output: Schemas_DeleteWorkspaceResponseContent,
    errors: [
      grafanaErrorAccessDeniedException,
      grafanaErrorConflictException,
      grafanaErrorInternalServerException,
      grafanaErrorResourceNotFoundException,
      grafanaErrorThrottlingException,
      grafanaErrorValidationException,
    ],
  }) as const;

const deleteWorkspaceApiKeyOperation = () =>
  ({
    name: "DeleteWorkspaceApiKey",
    method: "DELETE",
    path: "/workspaces/:workspaceId/apikeys/:keyName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteWorkspaceApiKeyRequest.mapFields(
        FxStruct_pick(["keyName", "workspaceId"]),
      ),
    },
    input: Schemas_DeleteWorkspaceApiKeyRequest,
    output: Schemas_DeleteWorkspaceApiKeyResponseContent,
    errors: [
      grafanaErrorAccessDeniedException,
      grafanaErrorConflictException,
      grafanaErrorInternalServerException,
      grafanaErrorResourceNotFoundException,
      grafanaErrorThrottlingException,
      grafanaErrorValidationException,
    ],
  }) as const;

const deleteWorkspaceServiceAccountOperation = () =>
  ({
    name: "DeleteWorkspaceServiceAccount",
    method: "DELETE",
    path: "/workspaces/:workspaceId/serviceaccounts/:serviceAccountId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteWorkspaceServiceAccountRequest.mapFields(
        FxStruct_pick(["serviceAccountId", "workspaceId"]),
      ),
    },
    input: Schemas_DeleteWorkspaceServiceAccountRequest,
    output: Schemas_DeleteWorkspaceServiceAccountResponseContent,
    errors: [
      grafanaErrorAccessDeniedException,
      grafanaErrorConflictException,
      grafanaErrorInternalServerException,
      grafanaErrorResourceNotFoundException,
      grafanaErrorThrottlingException,
      grafanaErrorValidationException,
    ],
  }) as const;

const deleteWorkspaceServiceAccountTokenOperation = () =>
  ({
    name: "DeleteWorkspaceServiceAccountToken",
    method: "DELETE",
    path: "/workspaces/:workspaceId/serviceaccounts/:serviceAccountId/tokens/:tokenId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteWorkspaceServiceAccountTokenRequest.mapFields(
        FxStruct_pick(["serviceAccountId", "tokenId", "workspaceId"]),
      ),
    },
    input: Schemas_DeleteWorkspaceServiceAccountTokenRequest,
    output: Schemas_DeleteWorkspaceServiceAccountTokenResponseContent,
    errors: [
      grafanaErrorAccessDeniedException,
      grafanaErrorConflictException,
      grafanaErrorInternalServerException,
      grafanaErrorResourceNotFoundException,
      grafanaErrorThrottlingException,
      grafanaErrorValidationException,
    ],
  }) as const;

const describeWorkspaceOperation = () =>
  ({
    name: "DescribeWorkspace",
    method: "GET",
    path: "/workspaces/:workspaceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeWorkspaceRequest.mapFields(
        FxStruct_pick(["workspaceId"]),
      ),
    },
    input: Schemas_DescribeWorkspaceRequest,
    output: Schemas_DescribeWorkspaceResponseContent,
    errors: [
      grafanaErrorAccessDeniedException,
      grafanaErrorInternalServerException,
      grafanaErrorResourceNotFoundException,
      grafanaErrorThrottlingException,
      grafanaErrorValidationException,
    ],
  }) as const;

const describeWorkspaceAuthenticationOperation = () =>
  ({
    name: "DescribeWorkspaceAuthentication",
    method: "GET",
    path: "/workspaces/:workspaceId/authentication",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeWorkspaceAuthenticationRequest.mapFields(
        FxStruct_pick(["workspaceId"]),
      ),
    },
    input: Schemas_DescribeWorkspaceAuthenticationRequest,
    output: Schemas_DescribeWorkspaceAuthenticationResponseContent,
    errors: [
      grafanaErrorAccessDeniedException,
      grafanaErrorConflictException,
      grafanaErrorInternalServerException,
      grafanaErrorResourceNotFoundException,
      grafanaErrorThrottlingException,
      grafanaErrorValidationException,
    ],
  }) as const;

const describeWorkspaceConfigurationOperation = () =>
  ({
    name: "DescribeWorkspaceConfiguration",
    method: "GET",
    path: "/workspaces/:workspaceId/configuration",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeWorkspaceConfigurationRequest.mapFields(
        FxStruct_pick(["workspaceId"]),
      ),
    },
    input: Schemas_DescribeWorkspaceConfigurationRequest,
    output: Schemas_DescribeWorkspaceConfigurationResponseContent,
    errors: [
      grafanaErrorAccessDeniedException,
      grafanaErrorInternalServerException,
      grafanaErrorResourceNotFoundException,
      grafanaErrorThrottlingException,
    ],
  }) as const;

const disassociateLicenseOperation = () =>
  ({
    name: "DisassociateLicense",
    method: "DELETE",
    path: "/workspaces/:workspaceId/licenses/:licenseType",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DisassociateLicenseRequest.mapFields(
        FxStruct_pick(["licenseType", "workspaceId"]),
      ),
    },
    input: Schemas_DisassociateLicenseRequest,
    output: Schemas_DisassociateLicenseResponseContent,
    errors: [
      grafanaErrorAccessDeniedException,
      grafanaErrorInternalServerException,
      grafanaErrorResourceNotFoundException,
      grafanaErrorThrottlingException,
      grafanaErrorValidationException,
    ],
  }) as const;

const listPermissionsOperation = () =>
  ({
    name: "ListPermissions",
    method: "GET",
    path: "/workspaces/:workspaceId/permissions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListPermissionsRequest.mapFields(
        FxStruct_pick(["workspaceId"]),
      ),
      query: Schemas_ListPermissionsRequest.mapFields(
        FxStruct_pick([
          "maxResults",
          "nextToken",
          "groupId",
          "userType",
          "userId",
        ]),
      ),
    },
    input: Schemas_ListPermissionsRequest,
    output: Schemas_ListPermissionsResponseContent,
    errors: [
      grafanaErrorAccessDeniedException,
      grafanaErrorInternalServerException,
      grafanaErrorResourceNotFoundException,
      grafanaErrorThrottlingException,
      grafanaErrorValidationException,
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
      params: Schemas_ListTagsForResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponseContent,
    errors: [
      grafanaErrorAccessDeniedException,
      grafanaErrorInternalServerException,
      grafanaErrorResourceNotFoundException,
      grafanaErrorThrottlingException,
      grafanaErrorValidationException,
    ],
  }) as const;

const listVersionsOperation = () =>
  ({
    name: "ListVersions",
    method: "GET",
    path: "/versions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListVersionsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "workspaceId"]),
      ).pipe(
        FxSchema_encodeKeys({
          workspaceId: "workspace-id",
        }),
      ),
    },
    input: Schemas_ListVersionsRequest,
    output: Schemas_ListVersionsResponseContent,
    errors: [
      grafanaErrorAccessDeniedException,
      grafanaErrorInternalServerException,
      grafanaErrorResourceNotFoundException,
      grafanaErrorThrottlingException,
      grafanaErrorValidationException,
    ],
  }) as const;

const listWorkspaceServiceAccountTokensOperation = () =>
  ({
    name: "ListWorkspaceServiceAccountTokens",
    method: "GET",
    path: "/workspaces/:workspaceId/serviceaccounts/:serviceAccountId/tokens",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListWorkspaceServiceAccountTokensRequest.mapFields(
        FxStruct_pick(["serviceAccountId", "workspaceId"]),
      ),
      query: Schemas_ListWorkspaceServiceAccountTokensRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListWorkspaceServiceAccountTokensRequest,
    output: Schemas_ListWorkspaceServiceAccountTokensResponseContent,
    errors: [
      grafanaErrorAccessDeniedException,
      grafanaErrorConflictException,
      grafanaErrorInternalServerException,
      grafanaErrorResourceNotFoundException,
      grafanaErrorThrottlingException,
      grafanaErrorValidationException,
    ],
  }) as const;

const listWorkspaceServiceAccountsOperation = () =>
  ({
    name: "ListWorkspaceServiceAccounts",
    method: "GET",
    path: "/workspaces/:workspaceId/serviceaccounts",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListWorkspaceServiceAccountsRequest.mapFields(
        FxStruct_pick(["workspaceId"]),
      ),
      query: Schemas_ListWorkspaceServiceAccountsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListWorkspaceServiceAccountsRequest,
    output: Schemas_ListWorkspaceServiceAccountsResponseContent,
    errors: [
      grafanaErrorAccessDeniedException,
      grafanaErrorConflictException,
      grafanaErrorInternalServerException,
      grafanaErrorResourceNotFoundException,
      grafanaErrorThrottlingException,
      grafanaErrorValidationException,
    ],
  }) as const;

const listWorkspacesOperation = () =>
  ({
    name: "ListWorkspaces",
    method: "GET",
    path: "/workspaces",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListWorkspacesRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListWorkspacesRequest,
    output: Schemas_ListWorkspacesResponseContent,
    errors: [
      grafanaErrorAccessDeniedException,
      grafanaErrorInternalServerException,
      grafanaErrorThrottlingException,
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
      params: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      payload: Schemas_TagResourceRequest.mapFields(FxStruct_pick(["tags"])),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      grafanaErrorAccessDeniedException,
      grafanaErrorInternalServerException,
      grafanaErrorResourceNotFoundException,
      grafanaErrorThrottlingException,
      grafanaErrorValidationException,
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
      params: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      query: Schemas_UntagResourceRequest.mapFields(FxStruct_pick(["tagKeys"])),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      grafanaErrorAccessDeniedException,
      grafanaErrorInternalServerException,
      grafanaErrorResourceNotFoundException,
      grafanaErrorThrottlingException,
      grafanaErrorValidationException,
    ],
  }) as const;

const updatePermissionsOperation = () =>
  ({
    name: "UpdatePermissions",
    method: "PATCH",
    path: "/workspaces/:workspaceId/permissions",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdatePermissionsRequest.mapFields(
        FxStruct_pick(["workspaceId"]),
      ),
      payload: Schemas_UpdatePermissionsRequest.mapFields(
        FxStruct_pick(["updateInstructionBatch"]),
      ),
    },
    input: Schemas_UpdatePermissionsRequest,
    output: Schemas_UpdatePermissionsResponseContent,
    errors: [
      grafanaErrorAccessDeniedException,
      grafanaErrorInternalServerException,
      grafanaErrorResourceNotFoundException,
      grafanaErrorThrottlingException,
      grafanaErrorValidationException,
    ],
  }) as const;

const updateWorkspaceOperation = () =>
  ({
    name: "UpdateWorkspace",
    method: "PUT",
    path: "/workspaces/:workspaceId",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_UpdateWorkspaceRequest.mapFields(
        FxStruct_pick(["workspaceId"]),
      ),
      payload: Schemas_UpdateWorkspaceRequest.mapFields(
        FxStruct_pick([
          "permissionType",
          "workspaceNotificationDestinations",
          "workspaceOrganizationalUnits",
          "workspaceDescription",
          "workspaceDataSources",
          "accountAccessType",
          "organizationRoleName",
          "workspaceRoleArn",
          "removeNetworkAccessConfiguration",
          "ipAddressType",
          "stackSetName",
          "removeVpcConfiguration",
          "networkAccessControl",
          "workspaceName",
          "vpcConfiguration",
        ]),
      ),
    },
    input: Schemas_UpdateWorkspaceRequest,
    output: Schemas_UpdateWorkspaceResponseContent,
    errors: [
      grafanaErrorAccessDeniedException,
      grafanaErrorConflictException,
      grafanaErrorInternalServerException,
      grafanaErrorResourceNotFoundException,
      grafanaErrorThrottlingException,
      grafanaErrorValidationException,
    ],
  }) as const;

const updateWorkspaceAuthenticationOperation = () =>
  ({
    name: "UpdateWorkspaceAuthentication",
    method: "POST",
    path: "/workspaces/:workspaceId/authentication",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateWorkspaceAuthenticationRequest.mapFields(
        FxStruct_pick(["workspaceId"]),
      ),
      payload: Schemas_UpdateWorkspaceAuthenticationRequest.mapFields(
        FxStruct_pick(["authenticationProviders", "samlConfiguration"]),
      ),
    },
    input: Schemas_UpdateWorkspaceAuthenticationRequest,
    output: Schemas_UpdateWorkspaceAuthenticationResponseContent,
    errors: [
      grafanaErrorAccessDeniedException,
      grafanaErrorConflictException,
      grafanaErrorInternalServerException,
      grafanaErrorResourceNotFoundException,
      grafanaErrorThrottlingException,
      grafanaErrorValidationException,
    ],
  }) as const;

const updateWorkspaceConfigurationOperation = () =>
  ({
    name: "UpdateWorkspaceConfiguration",
    method: "PUT",
    path: "/workspaces/:workspaceId/configuration",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_UpdateWorkspaceConfigurationRequest.mapFields(
        FxStruct_pick(["workspaceId"]),
      ),
      payload: Schemas_UpdateWorkspaceConfigurationRequest.mapFields(
        FxStruct_pick(["configuration", "grafanaVersion"]),
      ),
    },
    input: Schemas_UpdateWorkspaceConfigurationRequest,
    output: HttpApiSchema_Empty(202),
    errors: [
      grafanaErrorAccessDeniedException,
      grafanaErrorConflictException,
      grafanaErrorInternalServerException,
      grafanaErrorResourceNotFoundException,
      grafanaErrorThrottlingException,
      grafanaErrorValidationException,
    ],
  }) as const;

/** Assigns a Grafana Enterprise license to a workspace. To upgrade, you must use ENTERPRISE for the licenseType, and pass in a valid Grafana Labs token for the grafanaToken. Upgrading to Grafana Enterprise incurs additional fees. For more information, see Upgrade a workspace to Grafana Enterprise. */
export const makeAssociateLicense = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(grafanaService)(associateLicenseOperation()),
  );

/** Creates a workspace. In a workspace, you can create Grafana dashboards and visualizations to analyze your metrics, logs, and traces. You don't have to build, package, or deploy any hardware to run the Grafana server. */
export const makeCreateWorkspace = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(grafanaService)(createWorkspaceOperation()),
  );

/** Creates a Grafana API key for the workspace. This key can be used to authenticate requests sent to the workspace's HTTP API. See for available APIs and example requests. */
export const makeCreateWorkspaceApiKey = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(grafanaService)(createWorkspaceApiKeyOperation()),
  );

/** Creates a service account for the workspace. A service account can be used to call Grafana HTTP APIs, and run automated workloads. After creating the service account with the correct GrafanaRole for your use case, use CreateWorkspaceServiceAccountToken to create a token that can be used to authenticate and authorize Grafana HTTP API calls. */
export const makeCreateWorkspaceServiceAccount = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(grafanaService)(createWorkspaceServiceAccountOperation()),
  );

/** Creates a token that can be used to authenticate and authorize Grafana HTTP API operations for the given workspace service account. The service account acts as a user for the API operations, and defines the permissions that are used by the API. */
export const makeCreateWorkspaceServiceAccountToken = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(grafanaService)(
      createWorkspaceServiceAccountTokenOperation(),
    ),
  );

/** Deletes an Amazon Managed Grafana workspace. */
export const makeDeleteWorkspace = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(grafanaService)(deleteWorkspaceOperation()),
  );

/** Deletes a Grafana API key for the workspace. */
export const makeDeleteWorkspaceApiKey = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(grafanaService)(deleteWorkspaceApiKeyOperation()),
  );

/** Deletes a workspace service account from the workspace. */
export const makeDeleteWorkspaceServiceAccount = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(grafanaService)(deleteWorkspaceServiceAccountOperation()),
  );

/** Deletes a token for the workspace service account. */
export const makeDeleteWorkspaceServiceAccountToken = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(grafanaService)(
      deleteWorkspaceServiceAccountTokenOperation(),
    ),
  );

/** Displays information about one Amazon Managed Grafana workspace. */
export const makeDescribeWorkspace = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(grafanaService)(describeWorkspaceOperation()),
  );

/** Displays information about the authentication methods used in one Amazon Managed Grafana workspace. */
export const makeDescribeWorkspaceAuthentication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(grafanaService)(
      describeWorkspaceAuthenticationOperation(),
    ),
  );

/** Gets the current configuration string for the given workspace. */
export const makeDescribeWorkspaceConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(grafanaService)(
      describeWorkspaceConfigurationOperation(),
    ),
  );

/** Removes the Grafana Enterprise license from a workspace. */
export const makeDisassociateLicense = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(grafanaService)(disassociateLicenseOperation()),
  );

/** Lists the users and groups who have the Grafana Admin and Editor roles in this workspace. If you use this operation without specifying userId or groupId, the operation returns the roles of all users and groups. If you specify a userId or a groupId, only the roles for that user or group are returned. If you do this, you can specify only one userId or one groupId. This call returns one page. Use listPermissionsPages to read subsequent pages. */
export const makeListPermissions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(grafanaService)(listPermissionsOperation()),
  );

/** The ListTagsForResource operation returns the tags that are associated with the Amazon Managed Service for Grafana resource specified by the resourceArn. Currently, the only resource that can be tagged is a workspace. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(grafanaService)(listTagsForResourceOperation()),
  );

/** Lists available versions of Grafana. These are available when calling CreateWorkspace. Optionally, include a workspace to list the versions to which it can be upgraded. This call returns one page. Use listVersionsPages to read subsequent pages. */
export const makeListVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(grafanaService)(listVersionsOperation()),
  );

/** Returns a list of tokens for a workspace service account. This call returns one page. Use listWorkspaceServiceAccountTokensPages to read subsequent pages. */
export const makeListWorkspaceServiceAccountTokens = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(grafanaService)(
      listWorkspaceServiceAccountTokensOperation(),
    ),
  );

/** Returns a list of service accounts for a workspace. This call returns one page. Use listWorkspaceServiceAccountsPages to read subsequent pages. */
export const makeListWorkspaceServiceAccounts = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(grafanaService)(listWorkspaceServiceAccountsOperation()),
  );

/** Returns a list of Amazon Managed Grafana workspaces in the account, with some information about each workspace. For more complete information about one workspace, use DescribeWorkspace. This call returns one page. Use listWorkspacesPages to read subsequent pages. */
export const makeListWorkspaces = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(grafanaService)(listWorkspacesOperation()),
  );

/** The TagResource operation associates tags with an Amazon Managed Grafana resource. Currently, the only resource that can be tagged is workspaces. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(grafanaService)(tagResourceOperation()),
  );

/** The UntagResource operation removes the association of the tag with the Amazon Managed Grafana resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(grafanaService)(untagResourceOperation()),
  );

/** Updates which users in a workspace have the Grafana Admin or Editor roles. */
export const makeUpdatePermissions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(grafanaService)(updatePermissionsOperation()),
  );

/** Modifies an existing Amazon Managed Grafana workspace. If you use this operation and omit any optional parameters, the existing values of those parameters are not changed. */
export const makeUpdateWorkspace = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(grafanaService)(updateWorkspaceOperation()),
  );

/** Use this operation to define the identity provider (IdP) that this workspace authenticates users from, using SAML. You can also map SAML assertion attributes to workspace user information and define which groups in the assertion attribute are to have the Admin and Editor roles in the workspace. */
export const makeUpdateWorkspaceAuthentication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(grafanaService)(updateWorkspaceAuthenticationOperation()),
  );

/** Updates the configuration string for the given workspace Success means AWS accepted the request. */
export const makeUpdateWorkspaceConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(grafanaService)(updateWorkspaceConfigurationOperation()),
  );

/** The makeGrafanaClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeGrafanaClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(grafanaService);
    const bindOperationPages = aws.bindOperationPages(grafanaService);
    const listPermissionsOperationDefinition = listPermissionsOperation();
    const listVersionsOperationDefinition = listVersionsOperation();
    const listWorkspaceServiceAccountTokensOperationDefinition =
      listWorkspaceServiceAccountTokensOperation();
    const listWorkspaceServiceAccountsOperationDefinition =
      listWorkspaceServiceAccountsOperation();
    const listWorkspacesOperationDefinition = listWorkspacesOperation();
    return {
      /** Assigns a Grafana Enterprise license to a workspace. To upgrade, you must use ENTERPRISE for the licenseType, and pass in a valid Grafana Labs token for the grafanaToken. Upgrading to Grafana Enterprise incurs additional fees. For more information, see Upgrade a workspace to Grafana Enterprise. */
      associateLicense: bindOperation(associateLicenseOperation()),
      /** Creates a workspace. In a workspace, you can create Grafana dashboards and visualizations to analyze your metrics, logs, and traces. You don't have to build, package, or deploy any hardware to run the Grafana server. */
      createWorkspace: bindOperation(createWorkspaceOperation()),
      /** Creates a Grafana API key for the workspace. This key can be used to authenticate requests sent to the workspace's HTTP API. See for available APIs and example requests. */
      createWorkspaceApiKey: bindOperation(createWorkspaceApiKeyOperation()),
      /** Creates a service account for the workspace. A service account can be used to call Grafana HTTP APIs, and run automated workloads. After creating the service account with the correct GrafanaRole for your use case, use CreateWorkspaceServiceAccountToken to create a token that can be used to authenticate and authorize Grafana HTTP API calls. */
      createWorkspaceServiceAccount: bindOperation(
        createWorkspaceServiceAccountOperation(),
      ),
      /** Creates a token that can be used to authenticate and authorize Grafana HTTP API operations for the given workspace service account. The service account acts as a user for the API operations, and defines the permissions that are used by the API. */
      createWorkspaceServiceAccountToken: bindOperation(
        createWorkspaceServiceAccountTokenOperation(),
      ),
      /** Deletes an Amazon Managed Grafana workspace. */
      deleteWorkspace: bindOperation(deleteWorkspaceOperation()),
      /** Deletes a Grafana API key for the workspace. */
      deleteWorkspaceApiKey: bindOperation(deleteWorkspaceApiKeyOperation()),
      /** Deletes a workspace service account from the workspace. */
      deleteWorkspaceServiceAccount: bindOperation(
        deleteWorkspaceServiceAccountOperation(),
      ),
      /** Deletes a token for the workspace service account. */
      deleteWorkspaceServiceAccountToken: bindOperation(
        deleteWorkspaceServiceAccountTokenOperation(),
      ),
      /** Displays information about one Amazon Managed Grafana workspace. */
      describeWorkspace: bindOperation(describeWorkspaceOperation()),
      /** Displays information about the authentication methods used in one Amazon Managed Grafana workspace. */
      describeWorkspaceAuthentication: bindOperation(
        describeWorkspaceAuthenticationOperation(),
      ),
      /** Gets the current configuration string for the given workspace. */
      describeWorkspaceConfiguration: bindOperation(
        describeWorkspaceConfigurationOperation(),
      ),
      /** Removes the Grafana Enterprise license from a workspace. */
      disassociateLicense: bindOperation(disassociateLicenseOperation()),
      /** Lists the users and groups who have the Grafana Admin and Editor roles in this workspace. If you use this operation without specifying userId or groupId, the operation returns the roles of all users and groups. If you specify a userId or a groupId, only the roles for that user or group are returned. If you do this, you can specify only one userId or one groupId. This call returns one page. Use listPermissionsPages to read subsequent pages. */
      listPermissions: bindOperation(listPermissionsOperationDefinition),
      /** The ListTagsForResource operation returns the tags that are associated with the Amazon Managed Service for Grafana resource specified by the resourceArn. Currently, the only resource that can be tagged is a workspace. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Lists available versions of Grafana. These are available when calling CreateWorkspace. Optionally, include a workspace to list the versions to which it can be upgraded. This call returns one page. Use listVersionsPages to read subsequent pages. */
      listVersions: bindOperation(listVersionsOperationDefinition),
      /** Returns a list of tokens for a workspace service account. This call returns one page. Use listWorkspaceServiceAccountTokensPages to read subsequent pages. */
      listWorkspaceServiceAccountTokens: bindOperation(
        listWorkspaceServiceAccountTokensOperationDefinition,
      ),
      /** Returns a list of service accounts for a workspace. This call returns one page. Use listWorkspaceServiceAccountsPages to read subsequent pages. */
      listWorkspaceServiceAccounts: bindOperation(
        listWorkspaceServiceAccountsOperationDefinition,
      ),
      /** Returns a list of Amazon Managed Grafana workspaces in the account, with some information about each workspace. For more complete information about one workspace, use DescribeWorkspace. This call returns one page. Use listWorkspacesPages to read subsequent pages. */
      listWorkspaces: bindOperation(listWorkspacesOperationDefinition),
      /** The TagResource operation associates tags with an Amazon Managed Grafana resource. Currently, the only resource that can be tagged is workspaces. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** The UntagResource operation removes the association of the tag with the Amazon Managed Grafana resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates which users in a workspace have the Grafana Admin or Editor roles. */
      updatePermissions: bindOperation(updatePermissionsOperation()),
      /** Modifies an existing Amazon Managed Grafana workspace. If you use this operation and omit any optional parameters, the existing values of those parameters are not changed. */
      updateWorkspace: bindOperation(updateWorkspaceOperation()),
      /** Use this operation to define the identity provider (IdP) that this workspace authenticates users from, using SAML. You can also map SAML assertion attributes to workspace user information and define which groups in the assertion attribute are to have the Admin and Editor roles in the workspace. */
      updateWorkspaceAuthentication: bindOperation(
        updateWorkspaceAuthenticationOperation(),
      ),
      /** Updates the configuration string for the given workspace Success means AWS accepted the request. */
      updateWorkspaceConfiguration: bindOperation(
        updateWorkspaceConfigurationOperation(),
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPermissionsPages: bindOperationPages(
        listPermissionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listVersionsPages: bindOperationPages(listVersionsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listWorkspaceServiceAccountTokensPages: bindOperationPages(
        listWorkspaceServiceAccountTokensOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listWorkspaceServiceAccountsPages: bindOperationPages(
        listWorkspaceServiceAccountsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listWorkspacesPages: bindOperationPages(
        listWorkspacesOperationDefinition,
      ),
    };
  },
);
