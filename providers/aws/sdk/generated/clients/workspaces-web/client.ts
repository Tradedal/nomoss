import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  AssociateBrowserSettingsRequest as Schemas_AssociateBrowserSettingsRequest,
  AssociateBrowserSettingsResponseContent as Schemas_AssociateBrowserSettingsResponseContent,
  AssociateDataProtectionSettingsRequest as Schemas_AssociateDataProtectionSettingsRequest,
  AssociateDataProtectionSettingsResponseContent as Schemas_AssociateDataProtectionSettingsResponseContent,
  AssociateIpAccessSettingsRequest as Schemas_AssociateIpAccessSettingsRequest,
  AssociateIpAccessSettingsResponseContent as Schemas_AssociateIpAccessSettingsResponseContent,
  AssociateNetworkSettingsRequest as Schemas_AssociateNetworkSettingsRequest,
  AssociateNetworkSettingsResponseContent as Schemas_AssociateNetworkSettingsResponseContent,
  AssociateSessionLoggerRequest as Schemas_AssociateSessionLoggerRequest,
  AssociateSessionLoggerResponseContent as Schemas_AssociateSessionLoggerResponseContent,
  AssociateTrustStoreRequest as Schemas_AssociateTrustStoreRequest,
  AssociateTrustStoreResponseContent as Schemas_AssociateTrustStoreResponseContent,
  AssociateUserAccessLoggingSettingsRequest as Schemas_AssociateUserAccessLoggingSettingsRequest,
  AssociateUserAccessLoggingSettingsResponseContent as Schemas_AssociateUserAccessLoggingSettingsResponseContent,
  AssociateUserSettingsRequest as Schemas_AssociateUserSettingsRequest,
  AssociateUserSettingsResponseContent as Schemas_AssociateUserSettingsResponseContent,
  ConflictException as Schemas_ConflictException,
  CreateBrowserSettingsRequest as Schemas_CreateBrowserSettingsRequest,
  CreateBrowserSettingsResponseContent as Schemas_CreateBrowserSettingsResponseContent,
  CreateDataProtectionSettingsRequest as Schemas_CreateDataProtectionSettingsRequest,
  CreateDataProtectionSettingsResponseContent as Schemas_CreateDataProtectionSettingsResponseContent,
  CreateIdentityProviderRequest as Schemas_CreateIdentityProviderRequest,
  CreateIdentityProviderResponseContent as Schemas_CreateIdentityProviderResponseContent,
  CreateIpAccessSettingsRequest as Schemas_CreateIpAccessSettingsRequest,
  CreateIpAccessSettingsResponseContent as Schemas_CreateIpAccessSettingsResponseContent,
  CreateNetworkSettingsRequest as Schemas_CreateNetworkSettingsRequest,
  CreateNetworkSettingsResponseContent as Schemas_CreateNetworkSettingsResponseContent,
  CreatePortalRequest as Schemas_CreatePortalRequest,
  CreatePortalResponseContent as Schemas_CreatePortalResponseContent,
  CreateSessionLoggerRequest as Schemas_CreateSessionLoggerRequest,
  CreateSessionLoggerResponseContent as Schemas_CreateSessionLoggerResponseContent,
  CreateTrustStoreRequest as Schemas_CreateTrustStoreRequest,
  CreateTrustStoreResponseContent as Schemas_CreateTrustStoreResponseContent,
  CreateUserAccessLoggingSettingsRequest as Schemas_CreateUserAccessLoggingSettingsRequest,
  CreateUserAccessLoggingSettingsResponseContent as Schemas_CreateUserAccessLoggingSettingsResponseContent,
  CreateUserSettingsRequest as Schemas_CreateUserSettingsRequest,
  CreateUserSettingsResponseContent as Schemas_CreateUserSettingsResponseContent,
  DeleteBrowserSettingsRequest as Schemas_DeleteBrowserSettingsRequest,
  DeleteDataProtectionSettingsRequest as Schemas_DeleteDataProtectionSettingsRequest,
  DeleteIdentityProviderRequest as Schemas_DeleteIdentityProviderRequest,
  DeleteIpAccessSettingsRequest as Schemas_DeleteIpAccessSettingsRequest,
  DeleteNetworkSettingsRequest as Schemas_DeleteNetworkSettingsRequest,
  DeletePortalRequest as Schemas_DeletePortalRequest,
  DeleteSessionLoggerRequest as Schemas_DeleteSessionLoggerRequest,
  DeleteTrustStoreRequest as Schemas_DeleteTrustStoreRequest,
  DeleteUserAccessLoggingSettingsRequest as Schemas_DeleteUserAccessLoggingSettingsRequest,
  DeleteUserSettingsRequest as Schemas_DeleteUserSettingsRequest,
  DisassociateBrowserSettingsRequest as Schemas_DisassociateBrowserSettingsRequest,
  DisassociateDataProtectionSettingsRequest as Schemas_DisassociateDataProtectionSettingsRequest,
  DisassociateIpAccessSettingsRequest as Schemas_DisassociateIpAccessSettingsRequest,
  DisassociateNetworkSettingsRequest as Schemas_DisassociateNetworkSettingsRequest,
  DisassociateSessionLoggerRequest as Schemas_DisassociateSessionLoggerRequest,
  DisassociateTrustStoreRequest as Schemas_DisassociateTrustStoreRequest,
  DisassociateUserAccessLoggingSettingsRequest as Schemas_DisassociateUserAccessLoggingSettingsRequest,
  DisassociateUserSettingsRequest as Schemas_DisassociateUserSettingsRequest,
  ExpireSessionRequest as Schemas_ExpireSessionRequest,
  GetBrowserSettingsRequest as Schemas_GetBrowserSettingsRequest,
  GetBrowserSettingsResponseContent as Schemas_GetBrowserSettingsResponseContent,
  GetDataProtectionSettingsRequest as Schemas_GetDataProtectionSettingsRequest,
  GetDataProtectionSettingsResponseContent as Schemas_GetDataProtectionSettingsResponseContent,
  GetIdentityProviderRequest as Schemas_GetIdentityProviderRequest,
  GetIdentityProviderResponseContent as Schemas_GetIdentityProviderResponseContent,
  GetIpAccessSettingsRequest as Schemas_GetIpAccessSettingsRequest,
  GetIpAccessSettingsResponseContent as Schemas_GetIpAccessSettingsResponseContent,
  GetNetworkSettingsRequest as Schemas_GetNetworkSettingsRequest,
  GetNetworkSettingsResponseContent as Schemas_GetNetworkSettingsResponseContent,
  GetPortalRequest as Schemas_GetPortalRequest,
  GetPortalResponseContent as Schemas_GetPortalResponseContent,
  GetPortalServiceProviderMetadataRequest as Schemas_GetPortalServiceProviderMetadataRequest,
  GetPortalServiceProviderMetadataResponseContent as Schemas_GetPortalServiceProviderMetadataResponseContent,
  GetSessionLoggerRequest as Schemas_GetSessionLoggerRequest,
  GetSessionLoggerResponseContent as Schemas_GetSessionLoggerResponseContent,
  GetSessionRequest as Schemas_GetSessionRequest,
  GetSessionResponseContent as Schemas_GetSessionResponseContent,
  GetTrustStoreCertificateRequest as Schemas_GetTrustStoreCertificateRequest,
  GetTrustStoreCertificateResponseContent as Schemas_GetTrustStoreCertificateResponseContent,
  GetTrustStoreRequest as Schemas_GetTrustStoreRequest,
  GetTrustStoreResponseContent as Schemas_GetTrustStoreResponseContent,
  GetUserAccessLoggingSettingsRequest as Schemas_GetUserAccessLoggingSettingsRequest,
  GetUserAccessLoggingSettingsResponseContent as Schemas_GetUserAccessLoggingSettingsResponseContent,
  GetUserSettingsRequest as Schemas_GetUserSettingsRequest,
  GetUserSettingsResponseContent as Schemas_GetUserSettingsResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListBrowserSettingsRequest as Schemas_ListBrowserSettingsRequest,
  ListBrowserSettingsResponseContent as Schemas_ListBrowserSettingsResponseContent,
  ListDataProtectionSettingsRequest as Schemas_ListDataProtectionSettingsRequest,
  ListDataProtectionSettingsResponseContent as Schemas_ListDataProtectionSettingsResponseContent,
  ListIdentityProvidersRequest as Schemas_ListIdentityProvidersRequest,
  ListIdentityProvidersResponseContent as Schemas_ListIdentityProvidersResponseContent,
  ListIpAccessSettingsRequest as Schemas_ListIpAccessSettingsRequest,
  ListIpAccessSettingsResponseContent as Schemas_ListIpAccessSettingsResponseContent,
  ListNetworkSettingsRequest as Schemas_ListNetworkSettingsRequest,
  ListNetworkSettingsResponseContent as Schemas_ListNetworkSettingsResponseContent,
  ListPortalsRequest as Schemas_ListPortalsRequest,
  ListPortalsResponseContent as Schemas_ListPortalsResponseContent,
  ListSessionLoggersRequest as Schemas_ListSessionLoggersRequest,
  ListSessionLoggersResponseContent as Schemas_ListSessionLoggersResponseContent,
  ListSessionsRequest as Schemas_ListSessionsRequest,
  ListSessionsResponseContent as Schemas_ListSessionsResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ListTrustStoreCertificatesRequest as Schemas_ListTrustStoreCertificatesRequest,
  ListTrustStoreCertificatesResponseContent as Schemas_ListTrustStoreCertificatesResponseContent,
  ListTrustStoresRequest as Schemas_ListTrustStoresRequest,
  ListTrustStoresResponseContent as Schemas_ListTrustStoresResponseContent,
  ListUserAccessLoggingSettingsRequest as Schemas_ListUserAccessLoggingSettingsRequest,
  ListUserAccessLoggingSettingsResponseContent as Schemas_ListUserAccessLoggingSettingsResponseContent,
  ListUserSettingsRequest as Schemas_ListUserSettingsRequest,
  ListUserSettingsResponseContent as Schemas_ListUserSettingsResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  TooManyTagsException as Schemas_TooManyTagsException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateBrowserSettingsRequest as Schemas_UpdateBrowserSettingsRequest,
  UpdateBrowserSettingsResponseContent as Schemas_UpdateBrowserSettingsResponseContent,
  UpdateDataProtectionSettingsRequest as Schemas_UpdateDataProtectionSettingsRequest,
  UpdateDataProtectionSettingsResponseContent as Schemas_UpdateDataProtectionSettingsResponseContent,
  UpdateIdentityProviderRequest as Schemas_UpdateIdentityProviderRequest,
  UpdateIdentityProviderResponseContent as Schemas_UpdateIdentityProviderResponseContent,
  UpdateIpAccessSettingsRequest as Schemas_UpdateIpAccessSettingsRequest,
  UpdateIpAccessSettingsResponseContent as Schemas_UpdateIpAccessSettingsResponseContent,
  UpdateNetworkSettingsRequest as Schemas_UpdateNetworkSettingsRequest,
  UpdateNetworkSettingsResponseContent as Schemas_UpdateNetworkSettingsResponseContent,
  UpdatePortalRequest as Schemas_UpdatePortalRequest,
  UpdatePortalResponseContent as Schemas_UpdatePortalResponseContent,
  UpdateSessionLoggerRequest as Schemas_UpdateSessionLoggerRequest,
  UpdateSessionLoggerResponseContent as Schemas_UpdateSessionLoggerResponseContent,
  UpdateTrustStoreRequest as Schemas_UpdateTrustStoreRequest,
  UpdateTrustStoreResponseContent as Schemas_UpdateTrustStoreResponseContent,
  UpdateUserAccessLoggingSettingsRequest as Schemas_UpdateUserAccessLoggingSettingsRequest,
  UpdateUserAccessLoggingSettingsResponseContent as Schemas_UpdateUserAccessLoggingSettingsResponseContent,
  UpdateUserSettingsRequest as Schemas_UpdateUserSettingsRequest,
  UpdateUserSettingsResponseContent as Schemas_UpdateUserSettingsResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const workSpacesWebService: AwsServiceDefinition = {
  service: "com.amazonaws.workspacesweb#AWSErmineControlPlaneService",
  version: "2020-07-08",
  protocol: "restJson1",
  signingName: "workspaces-web",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://workspaces-web.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://workspaces-web.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://workspaces-web.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://workspaces-web.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://workspaces-web.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://workspaces-web.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://workspaces-web-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://workspaces-web-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://workspaces-web-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://workspaces-web-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://workspaces-web-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://workspaces-web-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://workspaces-web.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://workspaces-web.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://workspaces-web.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://workspaces-web.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://workspaces-web.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://workspaces-web.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://workspaces-web-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://workspaces-web-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://workspaces-web-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://workspaces-web-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://workspaces-web-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://workspaces-web-fips.{region}.api.amazonwebservices.eu",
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

const workSpacesWebErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const workSpacesWebErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const workSpacesWebErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const workSpacesWebErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const workSpacesWebErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const workSpacesWebErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const workSpacesWebErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const workSpacesWebErrorTooManyTagsException = {
  name: "TooManyTagsException",
  retryable: null,
  schema: Schemas_TooManyTagsException,
};

const associateBrowserSettingsOperation = () =>
  ({
    name: "AssociateBrowserSettings",
    method: "PUT",
    path: "/portals/{portalArn+}/browserSettings",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_AssociateBrowserSettingsRequest.mapFields(
        FxStruct_pick(["portalArn"]),
      ),
      query: Schemas_AssociateBrowserSettingsRequest.mapFields(
        FxStruct_pick(["browserSettingsArn"]),
      ),
    },
    input: Schemas_AssociateBrowserSettingsRequest,
    output: Schemas_AssociateBrowserSettingsResponseContent,
    errors: [
      workSpacesWebErrorAccessDeniedException,
      workSpacesWebErrorConflictException,
      workSpacesWebErrorInternalServerException,
      workSpacesWebErrorResourceNotFoundException,
      workSpacesWebErrorThrottlingException,
      workSpacesWebErrorValidationException,
    ],
  }) as const;

const associateDataProtectionSettingsOperation = () =>
  ({
    name: "AssociateDataProtectionSettings",
    method: "PUT",
    path: "/portals/{portalArn+}/dataProtectionSettings",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_AssociateDataProtectionSettingsRequest.mapFields(
        FxStruct_pick(["portalArn"]),
      ),
      query: Schemas_AssociateDataProtectionSettingsRequest.mapFields(
        FxStruct_pick(["dataProtectionSettingsArn"]),
      ),
    },
    input: Schemas_AssociateDataProtectionSettingsRequest,
    output: Schemas_AssociateDataProtectionSettingsResponseContent,
    errors: [
      workSpacesWebErrorAccessDeniedException,
      workSpacesWebErrorConflictException,
      workSpacesWebErrorInternalServerException,
      workSpacesWebErrorResourceNotFoundException,
      workSpacesWebErrorThrottlingException,
      workSpacesWebErrorValidationException,
    ],
  }) as const;

const associateIpAccessSettingsOperation = () =>
  ({
    name: "AssociateIpAccessSettings",
    method: "PUT",
    path: "/portals/{portalArn+}/ipAccessSettings",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_AssociateIpAccessSettingsRequest.mapFields(
        FxStruct_pick(["portalArn"]),
      ),
      query: Schemas_AssociateIpAccessSettingsRequest.mapFields(
        FxStruct_pick(["ipAccessSettingsArn"]),
      ),
    },
    input: Schemas_AssociateIpAccessSettingsRequest,
    output: Schemas_AssociateIpAccessSettingsResponseContent,
    errors: [
      workSpacesWebErrorAccessDeniedException,
      workSpacesWebErrorConflictException,
      workSpacesWebErrorInternalServerException,
      workSpacesWebErrorResourceNotFoundException,
      workSpacesWebErrorThrottlingException,
      workSpacesWebErrorValidationException,
    ],
  }) as const;

const associateNetworkSettingsOperation = () =>
  ({
    name: "AssociateNetworkSettings",
    method: "PUT",
    path: "/portals/{portalArn+}/networkSettings",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_AssociateNetworkSettingsRequest.mapFields(
        FxStruct_pick(["portalArn"]),
      ),
      query: Schemas_AssociateNetworkSettingsRequest.mapFields(
        FxStruct_pick(["networkSettingsArn"]),
      ),
    },
    input: Schemas_AssociateNetworkSettingsRequest,
    output: Schemas_AssociateNetworkSettingsResponseContent,
    errors: [
      workSpacesWebErrorAccessDeniedException,
      workSpacesWebErrorConflictException,
      workSpacesWebErrorInternalServerException,
      workSpacesWebErrorResourceNotFoundException,
      workSpacesWebErrorThrottlingException,
      workSpacesWebErrorValidationException,
    ],
  }) as const;

const associateSessionLoggerOperation = () =>
  ({
    name: "AssociateSessionLogger",
    method: "PUT",
    path: "/portals/{portalArn+}/sessionLogger",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_AssociateSessionLoggerRequest.mapFields(
        FxStruct_pick(["portalArn"]),
      ),
      query: Schemas_AssociateSessionLoggerRequest.mapFields(
        FxStruct_pick(["sessionLoggerArn"]),
      ),
    },
    input: Schemas_AssociateSessionLoggerRequest,
    output: Schemas_AssociateSessionLoggerResponseContent,
    errors: [
      workSpacesWebErrorAccessDeniedException,
      workSpacesWebErrorConflictException,
      workSpacesWebErrorInternalServerException,
      workSpacesWebErrorResourceNotFoundException,
      workSpacesWebErrorThrottlingException,
      workSpacesWebErrorValidationException,
    ],
  }) as const;

const associateTrustStoreOperation = () =>
  ({
    name: "AssociateTrustStore",
    method: "PUT",
    path: "/portals/{portalArn+}/trustStores",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_AssociateTrustStoreRequest.mapFields(
        FxStruct_pick(["portalArn"]),
      ),
      query: Schemas_AssociateTrustStoreRequest.mapFields(
        FxStruct_pick(["trustStoreArn"]),
      ),
    },
    input: Schemas_AssociateTrustStoreRequest,
    output: Schemas_AssociateTrustStoreResponseContent,
    errors: [
      workSpacesWebErrorAccessDeniedException,
      workSpacesWebErrorConflictException,
      workSpacesWebErrorInternalServerException,
      workSpacesWebErrorResourceNotFoundException,
      workSpacesWebErrorThrottlingException,
      workSpacesWebErrorValidationException,
    ],
  }) as const;

const associateUserAccessLoggingSettingsOperation = () =>
  ({
    name: "AssociateUserAccessLoggingSettings",
    method: "PUT",
    path: "/portals/{portalArn+}/userAccessLoggingSettings",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_AssociateUserAccessLoggingSettingsRequest.mapFields(
        FxStruct_pick(["portalArn"]),
      ),
      query: Schemas_AssociateUserAccessLoggingSettingsRequest.mapFields(
        FxStruct_pick(["userAccessLoggingSettingsArn"]),
      ),
    },
    input: Schemas_AssociateUserAccessLoggingSettingsRequest,
    output: Schemas_AssociateUserAccessLoggingSettingsResponseContent,
    errors: [
      workSpacesWebErrorAccessDeniedException,
      workSpacesWebErrorConflictException,
      workSpacesWebErrorInternalServerException,
      workSpacesWebErrorResourceNotFoundException,
      workSpacesWebErrorThrottlingException,
      workSpacesWebErrorValidationException,
    ],
  }) as const;

const associateUserSettingsOperation = () =>
  ({
    name: "AssociateUserSettings",
    method: "PUT",
    path: "/portals/{portalArn+}/userSettings",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_AssociateUserSettingsRequest.mapFields(
        FxStruct_pick(["portalArn"]),
      ),
      query: Schemas_AssociateUserSettingsRequest.mapFields(
        FxStruct_pick(["userSettingsArn"]),
      ),
    },
    input: Schemas_AssociateUserSettingsRequest,
    output: Schemas_AssociateUserSettingsResponseContent,
    errors: [
      workSpacesWebErrorAccessDeniedException,
      workSpacesWebErrorConflictException,
      workSpacesWebErrorInternalServerException,
      workSpacesWebErrorResourceNotFoundException,
      workSpacesWebErrorThrottlingException,
      workSpacesWebErrorValidationException,
    ],
  }) as const;

const createBrowserSettingsOperation = () =>
  ({
    name: "CreateBrowserSettings",
    method: "POST",
    path: "/browserSettings",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateBrowserSettingsRequest.mapFields(
        FxStruct_pick([
          "webContentFilteringPolicy",
          "browserPolicy",
          "clientToken",
          "additionalEncryptionContext",
          "customerManagedKey",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateBrowserSettingsRequest,
    output: Schemas_CreateBrowserSettingsResponseContent,
    errors: [
      workSpacesWebErrorAccessDeniedException,
      workSpacesWebErrorConflictException,
      workSpacesWebErrorInternalServerException,
      workSpacesWebErrorResourceNotFoundException,
      workSpacesWebErrorServiceQuotaExceededException,
      workSpacesWebErrorThrottlingException,
      workSpacesWebErrorValidationException,
    ],
  }) as const;

const createDataProtectionSettingsOperation = () =>
  ({
    name: "CreateDataProtectionSettings",
    method: "POST",
    path: "/dataProtectionSettings",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateDataProtectionSettingsRequest.mapFields(
        FxStruct_pick([
          "inlineRedactionConfiguration",
          "displayName",
          "clientToken",
          "description",
          "additionalEncryptionContext",
          "customerManagedKey",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateDataProtectionSettingsRequest,
    output: Schemas_CreateDataProtectionSettingsResponseContent,
    errors: [
      workSpacesWebErrorAccessDeniedException,
      workSpacesWebErrorConflictException,
      workSpacesWebErrorInternalServerException,
      workSpacesWebErrorResourceNotFoundException,
      workSpacesWebErrorServiceQuotaExceededException,
      workSpacesWebErrorThrottlingException,
      workSpacesWebErrorValidationException,
    ],
  }) as const;

const createIdentityProviderOperation = () =>
  ({
    name: "CreateIdentityProvider",
    method: "POST",
    path: "/identityProviders",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateIdentityProviderRequest.mapFields(
        FxStruct_pick([
          "portalArn",
          "clientToken",
          "identityProviderName",
          "identityProviderType",
          "identityProviderDetails",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateIdentityProviderRequest,
    output: Schemas_CreateIdentityProviderResponseContent,
    errors: [
      workSpacesWebErrorAccessDeniedException,
      workSpacesWebErrorConflictException,
      workSpacesWebErrorInternalServerException,
      workSpacesWebErrorResourceNotFoundException,
      workSpacesWebErrorServiceQuotaExceededException,
      workSpacesWebErrorThrottlingException,
      workSpacesWebErrorValidationException,
    ],
  }) as const;

const createIpAccessSettingsOperation = () =>
  ({
    name: "CreateIpAccessSettings",
    method: "POST",
    path: "/ipAccessSettings",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateIpAccessSettingsRequest.mapFields(
        FxStruct_pick([
          "displayName",
          "clientToken",
          "ipRules",
          "description",
          "additionalEncryptionContext",
          "customerManagedKey",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateIpAccessSettingsRequest,
    output: Schemas_CreateIpAccessSettingsResponseContent,
    errors: [
      workSpacesWebErrorAccessDeniedException,
      workSpacesWebErrorConflictException,
      workSpacesWebErrorInternalServerException,
      workSpacesWebErrorServiceQuotaExceededException,
      workSpacesWebErrorThrottlingException,
      workSpacesWebErrorValidationException,
    ],
  }) as const;

const createNetworkSettingsOperation = () =>
  ({
    name: "CreateNetworkSettings",
    method: "POST",
    path: "/networkSettings",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateNetworkSettingsRequest.mapFields(
        FxStruct_pick([
          "securityGroupIds",
          "clientToken",
          "vpcId",
          "subnetIds",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateNetworkSettingsRequest,
    output: Schemas_CreateNetworkSettingsResponseContent,
    errors: [
      workSpacesWebErrorAccessDeniedException,
      workSpacesWebErrorConflictException,
      workSpacesWebErrorInternalServerException,
      workSpacesWebErrorServiceQuotaExceededException,
      workSpacesWebErrorThrottlingException,
      workSpacesWebErrorValidationException,
    ],
  }) as const;

const createPortalOperation = () =>
  ({
    name: "CreatePortal",
    method: "POST",
    path: "/portals",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreatePortalRequest.mapFields(
        FxStruct_pick([
          "portalCustomDomain",
          "displayName",
          "clientToken",
          "instanceType",
          "additionalEncryptionContext",
          "customerManagedKey",
          "authenticationType",
          "maxConcurrentSessions",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreatePortalRequest,
    output: Schemas_CreatePortalResponseContent,
    errors: [
      workSpacesWebErrorAccessDeniedException,
      workSpacesWebErrorConflictException,
      workSpacesWebErrorInternalServerException,
      workSpacesWebErrorResourceNotFoundException,
      workSpacesWebErrorServiceQuotaExceededException,
      workSpacesWebErrorThrottlingException,
      workSpacesWebErrorValidationException,
    ],
  }) as const;

const createSessionLoggerOperation = () =>
  ({
    name: "CreateSessionLogger",
    method: "POST",
    path: "/sessionLoggers",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateSessionLoggerRequest.mapFields(
        FxStruct_pick([
          "eventFilter",
          "displayName",
          "clientToken",
          "logConfiguration",
          "additionalEncryptionContext",
          "customerManagedKey",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateSessionLoggerRequest,
    output: Schemas_CreateSessionLoggerResponseContent,
    errors: [
      workSpacesWebErrorAccessDeniedException,
      workSpacesWebErrorConflictException,
      workSpacesWebErrorInternalServerException,
      workSpacesWebErrorServiceQuotaExceededException,
      workSpacesWebErrorThrottlingException,
      workSpacesWebErrorValidationException,
    ],
  }) as const;

const createTrustStoreOperation = () =>
  ({
    name: "CreateTrustStore",
    method: "POST",
    path: "/trustStores",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateTrustStoreRequest.mapFields(
        FxStruct_pick(["clientToken", "certificateList", "tags"]),
      ),
    },
    input: Schemas_CreateTrustStoreRequest,
    output: Schemas_CreateTrustStoreResponseContent,
    errors: [
      workSpacesWebErrorAccessDeniedException,
      workSpacesWebErrorConflictException,
      workSpacesWebErrorInternalServerException,
      workSpacesWebErrorServiceQuotaExceededException,
      workSpacesWebErrorThrottlingException,
      workSpacesWebErrorValidationException,
    ],
  }) as const;

const createUserAccessLoggingSettingsOperation = () =>
  ({
    name: "CreateUserAccessLoggingSettings",
    method: "POST",
    path: "/userAccessLoggingSettings",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateUserAccessLoggingSettingsRequest.mapFields(
        FxStruct_pick(["clientToken", "kinesisStreamArn", "tags"]),
      ),
    },
    input: Schemas_CreateUserAccessLoggingSettingsRequest,
    output: Schemas_CreateUserAccessLoggingSettingsResponseContent,
    errors: [
      workSpacesWebErrorAccessDeniedException,
      workSpacesWebErrorConflictException,
      workSpacesWebErrorInternalServerException,
      workSpacesWebErrorServiceQuotaExceededException,
      workSpacesWebErrorThrottlingException,
      workSpacesWebErrorValidationException,
    ],
  }) as const;

const createUserSettingsOperation = () =>
  ({
    name: "CreateUserSettings",
    method: "POST",
    path: "/userSettings",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateUserSettingsRequest.mapFields(
        FxStruct_pick([
          "disconnectTimeoutInMinutes",
          "cookieSynchronizationConfiguration",
          "clientToken",
          "pasteAllowed",
          "brandingConfigurationInput",
          "toolbarConfiguration",
          "tags",
          "uploadAllowed",
          "deepLinkAllowed",
          "webAuthnAllowed",
          "idleDisconnectTimeoutInMinutes",
          "downloadAllowed",
          "additionalEncryptionContext",
          "customerManagedKey",
          "copyAllowed",
          "printAllowed",
        ]),
      ),
    },
    input: Schemas_CreateUserSettingsRequest,
    output: Schemas_CreateUserSettingsResponseContent,
    errors: [
      workSpacesWebErrorAccessDeniedException,
      workSpacesWebErrorConflictException,
      workSpacesWebErrorInternalServerException,
      workSpacesWebErrorResourceNotFoundException,
      workSpacesWebErrorServiceQuotaExceededException,
      workSpacesWebErrorThrottlingException,
      workSpacesWebErrorValidationException,
    ],
  }) as const;

const deleteBrowserSettingsOperation = () =>
  ({
    name: "DeleteBrowserSettings",
    method: "DELETE",
    path: "/browserSettings/{browserSettingsArn+}",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteBrowserSettingsRequest.mapFields(
        FxStruct_pick(["browserSettingsArn"]),
      ),
    },
    input: Schemas_DeleteBrowserSettingsRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      workSpacesWebErrorAccessDeniedException,
      workSpacesWebErrorConflictException,
      workSpacesWebErrorInternalServerException,
      workSpacesWebErrorThrottlingException,
      workSpacesWebErrorValidationException,
    ],
  }) as const;

const deleteDataProtectionSettingsOperation = () =>
  ({
    name: "DeleteDataProtectionSettings",
    method: "DELETE",
    path: "/dataProtectionSettings/{dataProtectionSettingsArn+}",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteDataProtectionSettingsRequest.mapFields(
        FxStruct_pick(["dataProtectionSettingsArn"]),
      ),
    },
    input: Schemas_DeleteDataProtectionSettingsRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      workSpacesWebErrorAccessDeniedException,
      workSpacesWebErrorConflictException,
      workSpacesWebErrorInternalServerException,
      workSpacesWebErrorThrottlingException,
      workSpacesWebErrorValidationException,
    ],
  }) as const;

const deleteIdentityProviderOperation = () =>
  ({
    name: "DeleteIdentityProvider",
    method: "DELETE",
    path: "/identityProviders/{identityProviderArn+}",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteIdentityProviderRequest.mapFields(
        FxStruct_pick(["identityProviderArn"]),
      ),
    },
    input: Schemas_DeleteIdentityProviderRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      workSpacesWebErrorAccessDeniedException,
      workSpacesWebErrorConflictException,
      workSpacesWebErrorInternalServerException,
      workSpacesWebErrorThrottlingException,
      workSpacesWebErrorValidationException,
    ],
  }) as const;

const deleteIpAccessSettingsOperation = () =>
  ({
    name: "DeleteIpAccessSettings",
    method: "DELETE",
    path: "/ipAccessSettings/{ipAccessSettingsArn+}",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteIpAccessSettingsRequest.mapFields(
        FxStruct_pick(["ipAccessSettingsArn"]),
      ),
    },
    input: Schemas_DeleteIpAccessSettingsRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      workSpacesWebErrorAccessDeniedException,
      workSpacesWebErrorConflictException,
      workSpacesWebErrorInternalServerException,
      workSpacesWebErrorThrottlingException,
      workSpacesWebErrorValidationException,
    ],
  }) as const;

const deleteNetworkSettingsOperation = () =>
  ({
    name: "DeleteNetworkSettings",
    method: "DELETE",
    path: "/networkSettings/{networkSettingsArn+}",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteNetworkSettingsRequest.mapFields(
        FxStruct_pick(["networkSettingsArn"]),
      ),
    },
    input: Schemas_DeleteNetworkSettingsRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      workSpacesWebErrorAccessDeniedException,
      workSpacesWebErrorConflictException,
      workSpacesWebErrorInternalServerException,
      workSpacesWebErrorThrottlingException,
      workSpacesWebErrorValidationException,
    ],
  }) as const;

const deletePortalOperation = () =>
  ({
    name: "DeletePortal",
    method: "DELETE",
    path: "/portals/{portalArn+}",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeletePortalRequest.mapFields(
        FxStruct_pick(["portalArn"]),
      ),
    },
    input: Schemas_DeletePortalRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      workSpacesWebErrorAccessDeniedException,
      workSpacesWebErrorConflictException,
      workSpacesWebErrorInternalServerException,
      workSpacesWebErrorThrottlingException,
      workSpacesWebErrorValidationException,
    ],
  }) as const;

const deleteSessionLoggerOperation = () =>
  ({
    name: "DeleteSessionLogger",
    method: "DELETE",
    path: "/sessionLoggers/{sessionLoggerArn+}",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteSessionLoggerRequest.mapFields(
        FxStruct_pick(["sessionLoggerArn"]),
      ),
    },
    input: Schemas_DeleteSessionLoggerRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      workSpacesWebErrorAccessDeniedException,
      workSpacesWebErrorConflictException,
      workSpacesWebErrorInternalServerException,
      workSpacesWebErrorThrottlingException,
      workSpacesWebErrorValidationException,
    ],
  }) as const;

const deleteTrustStoreOperation = () =>
  ({
    name: "DeleteTrustStore",
    method: "DELETE",
    path: "/trustStores/{trustStoreArn+}",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteTrustStoreRequest.mapFields(
        FxStruct_pick(["trustStoreArn"]),
      ),
    },
    input: Schemas_DeleteTrustStoreRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      workSpacesWebErrorAccessDeniedException,
      workSpacesWebErrorConflictException,
      workSpacesWebErrorInternalServerException,
      workSpacesWebErrorThrottlingException,
      workSpacesWebErrorValidationException,
    ],
  }) as const;

const deleteUserAccessLoggingSettingsOperation = () =>
  ({
    name: "DeleteUserAccessLoggingSettings",
    method: "DELETE",
    path: "/userAccessLoggingSettings/{userAccessLoggingSettingsArn+}",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteUserAccessLoggingSettingsRequest.mapFields(
        FxStruct_pick(["userAccessLoggingSettingsArn"]),
      ),
    },
    input: Schemas_DeleteUserAccessLoggingSettingsRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      workSpacesWebErrorAccessDeniedException,
      workSpacesWebErrorConflictException,
      workSpacesWebErrorInternalServerException,
      workSpacesWebErrorThrottlingException,
      workSpacesWebErrorValidationException,
    ],
  }) as const;

const deleteUserSettingsOperation = () =>
  ({
    name: "DeleteUserSettings",
    method: "DELETE",
    path: "/userSettings/{userSettingsArn+}",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteUserSettingsRequest.mapFields(
        FxStruct_pick(["userSettingsArn"]),
      ),
    },
    input: Schemas_DeleteUserSettingsRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      workSpacesWebErrorAccessDeniedException,
      workSpacesWebErrorConflictException,
      workSpacesWebErrorInternalServerException,
      workSpacesWebErrorThrottlingException,
      workSpacesWebErrorValidationException,
    ],
  }) as const;

const disassociateBrowserSettingsOperation = () =>
  ({
    name: "DisassociateBrowserSettings",
    method: "DELETE",
    path: "/portals/{portalArn+}/browserSettings",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DisassociateBrowserSettingsRequest.mapFields(
        FxStruct_pick(["portalArn"]),
      ),
    },
    input: Schemas_DisassociateBrowserSettingsRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      workSpacesWebErrorAccessDeniedException,
      workSpacesWebErrorConflictException,
      workSpacesWebErrorInternalServerException,
      workSpacesWebErrorResourceNotFoundException,
      workSpacesWebErrorThrottlingException,
      workSpacesWebErrorValidationException,
    ],
  }) as const;

const disassociateDataProtectionSettingsOperation = () =>
  ({
    name: "DisassociateDataProtectionSettings",
    method: "DELETE",
    path: "/portals/{portalArn+}/dataProtectionSettings",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DisassociateDataProtectionSettingsRequest.mapFields(
        FxStruct_pick(["portalArn"]),
      ),
    },
    input: Schemas_DisassociateDataProtectionSettingsRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      workSpacesWebErrorAccessDeniedException,
      workSpacesWebErrorConflictException,
      workSpacesWebErrorInternalServerException,
      workSpacesWebErrorResourceNotFoundException,
      workSpacesWebErrorThrottlingException,
      workSpacesWebErrorValidationException,
    ],
  }) as const;

const disassociateIpAccessSettingsOperation = () =>
  ({
    name: "DisassociateIpAccessSettings",
    method: "DELETE",
    path: "/portals/{portalArn+}/ipAccessSettings",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DisassociateIpAccessSettingsRequest.mapFields(
        FxStruct_pick(["portalArn"]),
      ),
    },
    input: Schemas_DisassociateIpAccessSettingsRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      workSpacesWebErrorAccessDeniedException,
      workSpacesWebErrorConflictException,
      workSpacesWebErrorInternalServerException,
      workSpacesWebErrorResourceNotFoundException,
      workSpacesWebErrorThrottlingException,
      workSpacesWebErrorValidationException,
    ],
  }) as const;

const disassociateNetworkSettingsOperation = () =>
  ({
    name: "DisassociateNetworkSettings",
    method: "DELETE",
    path: "/portals/{portalArn+}/networkSettings",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DisassociateNetworkSettingsRequest.mapFields(
        FxStruct_pick(["portalArn"]),
      ),
    },
    input: Schemas_DisassociateNetworkSettingsRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      workSpacesWebErrorAccessDeniedException,
      workSpacesWebErrorConflictException,
      workSpacesWebErrorInternalServerException,
      workSpacesWebErrorResourceNotFoundException,
      workSpacesWebErrorThrottlingException,
      workSpacesWebErrorValidationException,
    ],
  }) as const;

const disassociateSessionLoggerOperation = () =>
  ({
    name: "DisassociateSessionLogger",
    method: "DELETE",
    path: "/portals/{portalArn+}/sessionLogger",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DisassociateSessionLoggerRequest.mapFields(
        FxStruct_pick(["portalArn"]),
      ),
    },
    input: Schemas_DisassociateSessionLoggerRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      workSpacesWebErrorAccessDeniedException,
      workSpacesWebErrorInternalServerException,
      workSpacesWebErrorResourceNotFoundException,
      workSpacesWebErrorThrottlingException,
      workSpacesWebErrorValidationException,
    ],
  }) as const;

const disassociateTrustStoreOperation = () =>
  ({
    name: "DisassociateTrustStore",
    method: "DELETE",
    path: "/portals/{portalArn+}/trustStores",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DisassociateTrustStoreRequest.mapFields(
        FxStruct_pick(["portalArn"]),
      ),
    },
    input: Schemas_DisassociateTrustStoreRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      workSpacesWebErrorAccessDeniedException,
      workSpacesWebErrorConflictException,
      workSpacesWebErrorInternalServerException,
      workSpacesWebErrorResourceNotFoundException,
      workSpacesWebErrorThrottlingException,
      workSpacesWebErrorValidationException,
    ],
  }) as const;

const disassociateUserAccessLoggingSettingsOperation = () =>
  ({
    name: "DisassociateUserAccessLoggingSettings",
    method: "DELETE",
    path: "/portals/{portalArn+}/userAccessLoggingSettings",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DisassociateUserAccessLoggingSettingsRequest.mapFields(
        FxStruct_pick(["portalArn"]),
      ),
    },
    input: Schemas_DisassociateUserAccessLoggingSettingsRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      workSpacesWebErrorAccessDeniedException,
      workSpacesWebErrorConflictException,
      workSpacesWebErrorInternalServerException,
      workSpacesWebErrorResourceNotFoundException,
      workSpacesWebErrorThrottlingException,
      workSpacesWebErrorValidationException,
    ],
  }) as const;

const disassociateUserSettingsOperation = () =>
  ({
    name: "DisassociateUserSettings",
    method: "DELETE",
    path: "/portals/{portalArn+}/userSettings",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DisassociateUserSettingsRequest.mapFields(
        FxStruct_pick(["portalArn"]),
      ),
    },
    input: Schemas_DisassociateUserSettingsRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      workSpacesWebErrorAccessDeniedException,
      workSpacesWebErrorConflictException,
      workSpacesWebErrorInternalServerException,
      workSpacesWebErrorResourceNotFoundException,
      workSpacesWebErrorThrottlingException,
      workSpacesWebErrorValidationException,
    ],
  }) as const;

const expireSessionOperation = () =>
  ({
    name: "ExpireSession",
    method: "DELETE",
    path: "/portals/:portalId/sessions/:sessionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ExpireSessionRequest.mapFields(
        FxStruct_pick(["portalId", "sessionId"]),
      ),
    },
    input: Schemas_ExpireSessionRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      workSpacesWebErrorAccessDeniedException,
      workSpacesWebErrorInternalServerException,
      workSpacesWebErrorResourceNotFoundException,
      workSpacesWebErrorThrottlingException,
      workSpacesWebErrorValidationException,
    ],
  }) as const;

const getBrowserSettingsOperation = () =>
  ({
    name: "GetBrowserSettings",
    method: "GET",
    path: "/browserSettings/{browserSettingsArn+}",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetBrowserSettingsRequest.mapFields(
        FxStruct_pick(["browserSettingsArn"]),
      ),
    },
    input: Schemas_GetBrowserSettingsRequest,
    output: Schemas_GetBrowserSettingsResponseContent,
    errors: [
      workSpacesWebErrorAccessDeniedException,
      workSpacesWebErrorInternalServerException,
      workSpacesWebErrorResourceNotFoundException,
      workSpacesWebErrorThrottlingException,
      workSpacesWebErrorValidationException,
    ],
  }) as const;

const getDataProtectionSettingsOperation = () =>
  ({
    name: "GetDataProtectionSettings",
    method: "GET",
    path: "/dataProtectionSettings/{dataProtectionSettingsArn+}",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetDataProtectionSettingsRequest.mapFields(
        FxStruct_pick(["dataProtectionSettingsArn"]),
      ),
    },
    input: Schemas_GetDataProtectionSettingsRequest,
    output: Schemas_GetDataProtectionSettingsResponseContent,
    errors: [
      workSpacesWebErrorAccessDeniedException,
      workSpacesWebErrorInternalServerException,
      workSpacesWebErrorResourceNotFoundException,
      workSpacesWebErrorThrottlingException,
      workSpacesWebErrorValidationException,
    ],
  }) as const;

const getIdentityProviderOperation = () =>
  ({
    name: "GetIdentityProvider",
    method: "GET",
    path: "/identityProviders/{identityProviderArn+}",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetIdentityProviderRequest.mapFields(
        FxStruct_pick(["identityProviderArn"]),
      ),
    },
    input: Schemas_GetIdentityProviderRequest,
    output: Schemas_GetIdentityProviderResponseContent,
    errors: [
      workSpacesWebErrorAccessDeniedException,
      workSpacesWebErrorInternalServerException,
      workSpacesWebErrorResourceNotFoundException,
      workSpacesWebErrorThrottlingException,
      workSpacesWebErrorValidationException,
    ],
  }) as const;

const getIpAccessSettingsOperation = () =>
  ({
    name: "GetIpAccessSettings",
    method: "GET",
    path: "/ipAccessSettings/{ipAccessSettingsArn+}",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetIpAccessSettingsRequest.mapFields(
        FxStruct_pick(["ipAccessSettingsArn"]),
      ),
    },
    input: Schemas_GetIpAccessSettingsRequest,
    output: Schemas_GetIpAccessSettingsResponseContent,
    errors: [
      workSpacesWebErrorAccessDeniedException,
      workSpacesWebErrorInternalServerException,
      workSpacesWebErrorResourceNotFoundException,
      workSpacesWebErrorThrottlingException,
      workSpacesWebErrorValidationException,
    ],
  }) as const;

const getNetworkSettingsOperation = () =>
  ({
    name: "GetNetworkSettings",
    method: "GET",
    path: "/networkSettings/{networkSettingsArn+}",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetNetworkSettingsRequest.mapFields(
        FxStruct_pick(["networkSettingsArn"]),
      ),
    },
    input: Schemas_GetNetworkSettingsRequest,
    output: Schemas_GetNetworkSettingsResponseContent,
    errors: [
      workSpacesWebErrorAccessDeniedException,
      workSpacesWebErrorInternalServerException,
      workSpacesWebErrorResourceNotFoundException,
      workSpacesWebErrorThrottlingException,
      workSpacesWebErrorValidationException,
    ],
  }) as const;

const getPortalOperation = () =>
  ({
    name: "GetPortal",
    method: "GET",
    path: "/portals/{portalArn+}",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetPortalRequest.mapFields(FxStruct_pick(["portalArn"])),
    },
    input: Schemas_GetPortalRequest,
    output: Schemas_GetPortalResponseContent,
    errors: [
      workSpacesWebErrorAccessDeniedException,
      workSpacesWebErrorInternalServerException,
      workSpacesWebErrorResourceNotFoundException,
      workSpacesWebErrorThrottlingException,
      workSpacesWebErrorValidationException,
    ],
  }) as const;

const getPortalServiceProviderMetadataOperation = () =>
  ({
    name: "GetPortalServiceProviderMetadata",
    method: "GET",
    path: "/portalIdp/{portalArn+}",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetPortalServiceProviderMetadataRequest.mapFields(
        FxStruct_pick(["portalArn"]),
      ),
    },
    input: Schemas_GetPortalServiceProviderMetadataRequest,
    output: Schemas_GetPortalServiceProviderMetadataResponseContent,
    errors: [
      workSpacesWebErrorAccessDeniedException,
      workSpacesWebErrorInternalServerException,
      workSpacesWebErrorResourceNotFoundException,
      workSpacesWebErrorThrottlingException,
      workSpacesWebErrorValidationException,
    ],
  }) as const;

const getSessionOperation = () =>
  ({
    name: "GetSession",
    method: "GET",
    path: "/portals/:portalId/sessions/:sessionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetSessionRequest.mapFields(
        FxStruct_pick(["portalId", "sessionId"]),
      ),
    },
    input: Schemas_GetSessionRequest,
    output: Schemas_GetSessionResponseContent,
    errors: [
      workSpacesWebErrorAccessDeniedException,
      workSpacesWebErrorInternalServerException,
      workSpacesWebErrorResourceNotFoundException,
      workSpacesWebErrorThrottlingException,
      workSpacesWebErrorValidationException,
    ],
  }) as const;

const getSessionLoggerOperation = () =>
  ({
    name: "GetSessionLogger",
    method: "GET",
    path: "/sessionLoggers/{sessionLoggerArn+}",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetSessionLoggerRequest.mapFields(
        FxStruct_pick(["sessionLoggerArn"]),
      ),
    },
    input: Schemas_GetSessionLoggerRequest,
    output: Schemas_GetSessionLoggerResponseContent,
    errors: [
      workSpacesWebErrorAccessDeniedException,
      workSpacesWebErrorInternalServerException,
      workSpacesWebErrorResourceNotFoundException,
      workSpacesWebErrorThrottlingException,
      workSpacesWebErrorValidationException,
    ],
  }) as const;

const getTrustStoreOperation = () =>
  ({
    name: "GetTrustStore",
    method: "GET",
    path: "/trustStores/{trustStoreArn+}",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetTrustStoreRequest.mapFields(
        FxStruct_pick(["trustStoreArn"]),
      ),
    },
    input: Schemas_GetTrustStoreRequest,
    output: Schemas_GetTrustStoreResponseContent,
    errors: [
      workSpacesWebErrorAccessDeniedException,
      workSpacesWebErrorInternalServerException,
      workSpacesWebErrorResourceNotFoundException,
      workSpacesWebErrorThrottlingException,
      workSpacesWebErrorValidationException,
    ],
  }) as const;

const getTrustStoreCertificateOperation = () =>
  ({
    name: "GetTrustStoreCertificate",
    method: "GET",
    path: "/trustStores/{trustStoreArn+}/certificate",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetTrustStoreCertificateRequest.mapFields(
        FxStruct_pick(["trustStoreArn"]),
      ),
      query: Schemas_GetTrustStoreCertificateRequest.mapFields(
        FxStruct_pick(["thumbprint"]),
      ),
    },
    input: Schemas_GetTrustStoreCertificateRequest,
    output: Schemas_GetTrustStoreCertificateResponseContent,
    errors: [
      workSpacesWebErrorAccessDeniedException,
      workSpacesWebErrorInternalServerException,
      workSpacesWebErrorResourceNotFoundException,
      workSpacesWebErrorThrottlingException,
      workSpacesWebErrorValidationException,
    ],
  }) as const;

const getUserAccessLoggingSettingsOperation = () =>
  ({
    name: "GetUserAccessLoggingSettings",
    method: "GET",
    path: "/userAccessLoggingSettings/{userAccessLoggingSettingsArn+}",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetUserAccessLoggingSettingsRequest.mapFields(
        FxStruct_pick(["userAccessLoggingSettingsArn"]),
      ),
    },
    input: Schemas_GetUserAccessLoggingSettingsRequest,
    output: Schemas_GetUserAccessLoggingSettingsResponseContent,
    errors: [
      workSpacesWebErrorAccessDeniedException,
      workSpacesWebErrorInternalServerException,
      workSpacesWebErrorResourceNotFoundException,
      workSpacesWebErrorThrottlingException,
      workSpacesWebErrorValidationException,
    ],
  }) as const;

const getUserSettingsOperation = () =>
  ({
    name: "GetUserSettings",
    method: "GET",
    path: "/userSettings/{userSettingsArn+}",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetUserSettingsRequest.mapFields(
        FxStruct_pick(["userSettingsArn"]),
      ),
    },
    input: Schemas_GetUserSettingsRequest,
    output: Schemas_GetUserSettingsResponseContent,
    errors: [
      workSpacesWebErrorAccessDeniedException,
      workSpacesWebErrorInternalServerException,
      workSpacesWebErrorResourceNotFoundException,
      workSpacesWebErrorThrottlingException,
      workSpacesWebErrorValidationException,
    ],
  }) as const;

const listBrowserSettingsOperation = () =>
  ({
    name: "ListBrowserSettings",
    method: "GET",
    path: "/browserSettings",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListBrowserSettingsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListBrowserSettingsRequest,
    output: Schemas_ListBrowserSettingsResponseContent,
    errors: [
      workSpacesWebErrorAccessDeniedException,
      workSpacesWebErrorInternalServerException,
      workSpacesWebErrorThrottlingException,
      workSpacesWebErrorValidationException,
    ],
  }) as const;

const listDataProtectionSettingsOperation = () =>
  ({
    name: "ListDataProtectionSettings",
    method: "GET",
    path: "/dataProtectionSettings",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListDataProtectionSettingsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListDataProtectionSettingsRequest,
    output: Schemas_ListDataProtectionSettingsResponseContent,
    errors: [
      workSpacesWebErrorAccessDeniedException,
      workSpacesWebErrorInternalServerException,
      workSpacesWebErrorThrottlingException,
      workSpacesWebErrorValidationException,
    ],
  }) as const;

const listIdentityProvidersOperation = () =>
  ({
    name: "ListIdentityProviders",
    method: "GET",
    path: "/portals/{portalArn+}/identityProviders",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListIdentityProvidersRequest.mapFields(
        FxStruct_pick(["portalArn"]),
      ),
      query: Schemas_ListIdentityProvidersRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListIdentityProvidersRequest,
    output: Schemas_ListIdentityProvidersResponseContent,
    errors: [
      workSpacesWebErrorAccessDeniedException,
      workSpacesWebErrorInternalServerException,
      workSpacesWebErrorThrottlingException,
      workSpacesWebErrorValidationException,
    ],
  }) as const;

const listIpAccessSettingsOperation = () =>
  ({
    name: "ListIpAccessSettings",
    method: "GET",
    path: "/ipAccessSettings",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListIpAccessSettingsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListIpAccessSettingsRequest,
    output: Schemas_ListIpAccessSettingsResponseContent,
    errors: [
      workSpacesWebErrorAccessDeniedException,
      workSpacesWebErrorInternalServerException,
      workSpacesWebErrorThrottlingException,
      workSpacesWebErrorValidationException,
    ],
  }) as const;

const listNetworkSettingsOperation = () =>
  ({
    name: "ListNetworkSettings",
    method: "GET",
    path: "/networkSettings",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListNetworkSettingsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListNetworkSettingsRequest,
    output: Schemas_ListNetworkSettingsResponseContent,
    errors: [
      workSpacesWebErrorAccessDeniedException,
      workSpacesWebErrorInternalServerException,
      workSpacesWebErrorThrottlingException,
      workSpacesWebErrorValidationException,
    ],
  }) as const;

const listPortalsOperation = () =>
  ({
    name: "ListPortals",
    method: "GET",
    path: "/portals",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListPortalsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListPortalsRequest,
    output: Schemas_ListPortalsResponseContent,
    errors: [
      workSpacesWebErrorAccessDeniedException,
      workSpacesWebErrorInternalServerException,
      workSpacesWebErrorThrottlingException,
      workSpacesWebErrorValidationException,
    ],
  }) as const;

const listSessionLoggersOperation = () =>
  ({
    name: "ListSessionLoggers",
    method: "GET",
    path: "/sessionLoggers",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListSessionLoggersRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListSessionLoggersRequest,
    output: Schemas_ListSessionLoggersResponseContent,
    errors: [
      workSpacesWebErrorAccessDeniedException,
      workSpacesWebErrorInternalServerException,
      workSpacesWebErrorThrottlingException,
      workSpacesWebErrorValidationException,
    ],
  }) as const;

const listSessionsOperation = () =>
  ({
    name: "ListSessions",
    method: "GET",
    path: "/portals/:portalId/sessions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListSessionsRequest.mapFields(
        FxStruct_pick(["portalId"]),
      ),
      query: Schemas_ListSessionsRequest.mapFields(
        FxStruct_pick([
          "maxResults",
          "nextToken",
          "sortBy",
          "sessionId",
          "username",
          "status",
        ]),
      ),
    },
    input: Schemas_ListSessionsRequest,
    output: Schemas_ListSessionsResponseContent,
    errors: [
      workSpacesWebErrorAccessDeniedException,
      workSpacesWebErrorInternalServerException,
      workSpacesWebErrorResourceNotFoundException,
      workSpacesWebErrorThrottlingException,
      workSpacesWebErrorValidationException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/tags/{resourceArn+}",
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
      workSpacesWebErrorAccessDeniedException,
      workSpacesWebErrorInternalServerException,
      workSpacesWebErrorResourceNotFoundException,
      workSpacesWebErrorThrottlingException,
      workSpacesWebErrorValidationException,
    ],
  }) as const;

const listTrustStoreCertificatesOperation = () =>
  ({
    name: "ListTrustStoreCertificates",
    method: "GET",
    path: "/trustStores/{trustStoreArn+}/certificates",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListTrustStoreCertificatesRequest.mapFields(
        FxStruct_pick(["trustStoreArn"]),
      ),
      query: Schemas_ListTrustStoreCertificatesRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListTrustStoreCertificatesRequest,
    output: Schemas_ListTrustStoreCertificatesResponseContent,
    errors: [
      workSpacesWebErrorAccessDeniedException,
      workSpacesWebErrorInternalServerException,
      workSpacesWebErrorResourceNotFoundException,
      workSpacesWebErrorThrottlingException,
      workSpacesWebErrorValidationException,
    ],
  }) as const;

const listTrustStoresOperation = () =>
  ({
    name: "ListTrustStores",
    method: "GET",
    path: "/trustStores",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListTrustStoresRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListTrustStoresRequest,
    output: Schemas_ListTrustStoresResponseContent,
    errors: [
      workSpacesWebErrorAccessDeniedException,
      workSpacesWebErrorInternalServerException,
      workSpacesWebErrorThrottlingException,
      workSpacesWebErrorValidationException,
    ],
  }) as const;

const listUserAccessLoggingSettingsOperation = () =>
  ({
    name: "ListUserAccessLoggingSettings",
    method: "GET",
    path: "/userAccessLoggingSettings",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListUserAccessLoggingSettingsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListUserAccessLoggingSettingsRequest,
    output: Schemas_ListUserAccessLoggingSettingsResponseContent,
    errors: [
      workSpacesWebErrorAccessDeniedException,
      workSpacesWebErrorInternalServerException,
      workSpacesWebErrorThrottlingException,
      workSpacesWebErrorValidationException,
    ],
  }) as const;

const listUserSettingsOperation = () =>
  ({
    name: "ListUserSettings",
    method: "GET",
    path: "/userSettings",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListUserSettingsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListUserSettingsRequest,
    output: Schemas_ListUserSettingsResponseContent,
    errors: [
      workSpacesWebErrorAccessDeniedException,
      workSpacesWebErrorInternalServerException,
      workSpacesWebErrorThrottlingException,
      workSpacesWebErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tags/{resourceArn+}",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      payload: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["clientToken", "tags"]),
      ),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      workSpacesWebErrorAccessDeniedException,
      workSpacesWebErrorInternalServerException,
      workSpacesWebErrorResourceNotFoundException,
      workSpacesWebErrorThrottlingException,
      workSpacesWebErrorTooManyTagsException,
      workSpacesWebErrorValidationException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/tags/{resourceArn+}",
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
      workSpacesWebErrorAccessDeniedException,
      workSpacesWebErrorInternalServerException,
      workSpacesWebErrorResourceNotFoundException,
      workSpacesWebErrorThrottlingException,
      workSpacesWebErrorValidationException,
    ],
  }) as const;

const updateBrowserSettingsOperation = () =>
  ({
    name: "UpdateBrowserSettings",
    method: "PATCH",
    path: "/browserSettings/{browserSettingsArn+}",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateBrowserSettingsRequest.mapFields(
        FxStruct_pick(["browserSettingsArn"]),
      ),
      payload: Schemas_UpdateBrowserSettingsRequest.mapFields(
        FxStruct_pick([
          "webContentFilteringPolicy",
          "browserPolicy",
          "clientToken",
        ]),
      ),
    },
    input: Schemas_UpdateBrowserSettingsRequest,
    output: Schemas_UpdateBrowserSettingsResponseContent,
    errors: [
      workSpacesWebErrorAccessDeniedException,
      workSpacesWebErrorInternalServerException,
      workSpacesWebErrorResourceNotFoundException,
      workSpacesWebErrorThrottlingException,
      workSpacesWebErrorValidationException,
    ],
  }) as const;

const updateDataProtectionSettingsOperation = () =>
  ({
    name: "UpdateDataProtectionSettings",
    method: "PATCH",
    path: "/dataProtectionSettings/{dataProtectionSettingsArn+}",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateDataProtectionSettingsRequest.mapFields(
        FxStruct_pick(["dataProtectionSettingsArn"]),
      ),
      payload: Schemas_UpdateDataProtectionSettingsRequest.mapFields(
        FxStruct_pick([
          "inlineRedactionConfiguration",
          "displayName",
          "clientToken",
          "description",
        ]),
      ),
    },
    input: Schemas_UpdateDataProtectionSettingsRequest,
    output: Schemas_UpdateDataProtectionSettingsResponseContent,
    errors: [
      workSpacesWebErrorAccessDeniedException,
      workSpacesWebErrorInternalServerException,
      workSpacesWebErrorResourceNotFoundException,
      workSpacesWebErrorThrottlingException,
      workSpacesWebErrorValidationException,
    ],
  }) as const;

const updateIdentityProviderOperation = () =>
  ({
    name: "UpdateIdentityProvider",
    method: "PATCH",
    path: "/identityProviders/{identityProviderArn+}",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateIdentityProviderRequest.mapFields(
        FxStruct_pick(["identityProviderArn"]),
      ),
      payload: Schemas_UpdateIdentityProviderRequest.mapFields(
        FxStruct_pick([
          "clientToken",
          "identityProviderName",
          "identityProviderType",
          "identityProviderDetails",
        ]),
      ),
    },
    input: Schemas_UpdateIdentityProviderRequest,
    output: Schemas_UpdateIdentityProviderResponseContent,
    errors: [
      workSpacesWebErrorAccessDeniedException,
      workSpacesWebErrorInternalServerException,
      workSpacesWebErrorResourceNotFoundException,
      workSpacesWebErrorThrottlingException,
      workSpacesWebErrorValidationException,
    ],
  }) as const;

const updateIpAccessSettingsOperation = () =>
  ({
    name: "UpdateIpAccessSettings",
    method: "PATCH",
    path: "/ipAccessSettings/{ipAccessSettingsArn+}",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateIpAccessSettingsRequest.mapFields(
        FxStruct_pick(["ipAccessSettingsArn"]),
      ),
      payload: Schemas_UpdateIpAccessSettingsRequest.mapFields(
        FxStruct_pick(["displayName", "clientToken", "ipRules", "description"]),
      ),
    },
    input: Schemas_UpdateIpAccessSettingsRequest,
    output: Schemas_UpdateIpAccessSettingsResponseContent,
    errors: [
      workSpacesWebErrorAccessDeniedException,
      workSpacesWebErrorInternalServerException,
      workSpacesWebErrorResourceNotFoundException,
      workSpacesWebErrorThrottlingException,
      workSpacesWebErrorValidationException,
    ],
  }) as const;

const updateNetworkSettingsOperation = () =>
  ({
    name: "UpdateNetworkSettings",
    method: "PATCH",
    path: "/networkSettings/{networkSettingsArn+}",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateNetworkSettingsRequest.mapFields(
        FxStruct_pick(["networkSettingsArn"]),
      ),
      payload: Schemas_UpdateNetworkSettingsRequest.mapFields(
        FxStruct_pick([
          "securityGroupIds",
          "clientToken",
          "vpcId",
          "subnetIds",
        ]),
      ),
    },
    input: Schemas_UpdateNetworkSettingsRequest,
    output: Schemas_UpdateNetworkSettingsResponseContent,
    errors: [
      workSpacesWebErrorAccessDeniedException,
      workSpacesWebErrorInternalServerException,
      workSpacesWebErrorResourceNotFoundException,
      workSpacesWebErrorThrottlingException,
      workSpacesWebErrorValidationException,
    ],
  }) as const;

const updatePortalOperation = () =>
  ({
    name: "UpdatePortal",
    method: "PUT",
    path: "/portals/{portalArn+}",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdatePortalRequest.mapFields(
        FxStruct_pick(["portalArn"]),
      ),
      payload: Schemas_UpdatePortalRequest.mapFields(
        FxStruct_pick([
          "portalCustomDomain",
          "displayName",
          "instanceType",
          "authenticationType",
          "maxConcurrentSessions",
        ]),
      ),
    },
    input: Schemas_UpdatePortalRequest,
    output: Schemas_UpdatePortalResponseContent,
    errors: [
      workSpacesWebErrorAccessDeniedException,
      workSpacesWebErrorConflictException,
      workSpacesWebErrorInternalServerException,
      workSpacesWebErrorResourceNotFoundException,
      workSpacesWebErrorServiceQuotaExceededException,
      workSpacesWebErrorThrottlingException,
      workSpacesWebErrorValidationException,
    ],
  }) as const;

const updateSessionLoggerOperation = () =>
  ({
    name: "UpdateSessionLogger",
    method: "POST",
    path: "/sessionLoggers/{sessionLoggerArn+}",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateSessionLoggerRequest.mapFields(
        FxStruct_pick(["sessionLoggerArn"]),
      ),
      payload: Schemas_UpdateSessionLoggerRequest.mapFields(
        FxStruct_pick(["eventFilter", "displayName", "logConfiguration"]),
      ),
    },
    input: Schemas_UpdateSessionLoggerRequest,
    output: Schemas_UpdateSessionLoggerResponseContent,
    errors: [
      workSpacesWebErrorAccessDeniedException,
      workSpacesWebErrorInternalServerException,
      workSpacesWebErrorResourceNotFoundException,
      workSpacesWebErrorThrottlingException,
      workSpacesWebErrorValidationException,
    ],
  }) as const;

const updateTrustStoreOperation = () =>
  ({
    name: "UpdateTrustStore",
    method: "PATCH",
    path: "/trustStores/{trustStoreArn+}",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateTrustStoreRequest.mapFields(
        FxStruct_pick(["trustStoreArn"]),
      ),
      payload: Schemas_UpdateTrustStoreRequest.mapFields(
        FxStruct_pick([
          "clientToken",
          "certificatesToDelete",
          "certificatesToAdd",
        ]),
      ),
    },
    input: Schemas_UpdateTrustStoreRequest,
    output: Schemas_UpdateTrustStoreResponseContent,
    errors: [
      workSpacesWebErrorAccessDeniedException,
      workSpacesWebErrorInternalServerException,
      workSpacesWebErrorResourceNotFoundException,
      workSpacesWebErrorServiceQuotaExceededException,
      workSpacesWebErrorThrottlingException,
      workSpacesWebErrorValidationException,
    ],
  }) as const;

const updateUserAccessLoggingSettingsOperation = () =>
  ({
    name: "UpdateUserAccessLoggingSettings",
    method: "PATCH",
    path: "/userAccessLoggingSettings/{userAccessLoggingSettingsArn+}",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateUserAccessLoggingSettingsRequest.mapFields(
        FxStruct_pick(["userAccessLoggingSettingsArn"]),
      ),
      payload: Schemas_UpdateUserAccessLoggingSettingsRequest.mapFields(
        FxStruct_pick(["clientToken", "kinesisStreamArn"]),
      ),
    },
    input: Schemas_UpdateUserAccessLoggingSettingsRequest,
    output: Schemas_UpdateUserAccessLoggingSettingsResponseContent,
    errors: [
      workSpacesWebErrorAccessDeniedException,
      workSpacesWebErrorInternalServerException,
      workSpacesWebErrorResourceNotFoundException,
      workSpacesWebErrorThrottlingException,
      workSpacesWebErrorValidationException,
    ],
  }) as const;

const updateUserSettingsOperation = () =>
  ({
    name: "UpdateUserSettings",
    method: "PATCH",
    path: "/userSettings/{userSettingsArn+}",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateUserSettingsRequest.mapFields(
        FxStruct_pick(["userSettingsArn"]),
      ),
      payload: Schemas_UpdateUserSettingsRequest.mapFields(
        FxStruct_pick([
          "disconnectTimeoutInMinutes",
          "cookieSynchronizationConfiguration",
          "clientToken",
          "pasteAllowed",
          "brandingConfigurationInput",
          "toolbarConfiguration",
          "uploadAllowed",
          "deepLinkAllowed",
          "webAuthnAllowed",
          "idleDisconnectTimeoutInMinutes",
          "downloadAllowed",
          "copyAllowed",
          "printAllowed",
        ]),
      ),
    },
    input: Schemas_UpdateUserSettingsRequest,
    output: Schemas_UpdateUserSettingsResponseContent,
    errors: [
      workSpacesWebErrorAccessDeniedException,
      workSpacesWebErrorInternalServerException,
      workSpacesWebErrorResourceNotFoundException,
      workSpacesWebErrorThrottlingException,
      workSpacesWebErrorValidationException,
    ],
  }) as const;

/** Associates a browser settings resource with a web portal. */
export const makeAssociateBrowserSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesWebService)(
      associateBrowserSettingsOperation(),
    ),
  );

/** Associates a data protection settings resource with a web portal. */
export const makeAssociateDataProtectionSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesWebService)(
      associateDataProtectionSettingsOperation(),
    ),
  );

/** Associates an IP access settings resource with a web portal. */
export const makeAssociateIpAccessSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesWebService)(
      associateIpAccessSettingsOperation(),
    ),
  );

/** Associates a network settings resource with a web portal. */
export const makeAssociateNetworkSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesWebService)(
      associateNetworkSettingsOperation(),
    ),
  );

/** Associates a session logger with a portal. */
export const makeAssociateSessionLogger = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesWebService)(associateSessionLoggerOperation()),
  );

/** Associates a trust store with a web portal. */
export const makeAssociateTrustStore = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesWebService)(associateTrustStoreOperation()),
  );

/** Associates a user access logging settings resource with a web portal. */
export const makeAssociateUserAccessLoggingSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesWebService)(
      associateUserAccessLoggingSettingsOperation(),
    ),
  );

/** Associates a user settings resource with a web portal. */
export const makeAssociateUserSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesWebService)(associateUserSettingsOperation()),
  );

/** Creates a browser settings resource that can be associated with a web portal. Once associated with a web portal, browser settings control how the browser will behave once a user starts a streaming session for the web portal. */
export const makeCreateBrowserSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesWebService)(createBrowserSettingsOperation()),
  );

/** Creates a data protection settings resource that can be associated with a web portal. */
export const makeCreateDataProtectionSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesWebService)(
      createDataProtectionSettingsOperation(),
    ),
  );

/** Creates an identity provider resource that is then associated with a web portal. */
export const makeCreateIdentityProvider = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesWebService)(createIdentityProviderOperation()),
  );

/** Creates an IP access settings resource that can be associated with a web portal. */
export const makeCreateIpAccessSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesWebService)(createIpAccessSettingsOperation()),
  );

/** Creates a network settings resource that can be associated with a web portal. Once associated with a web portal, network settings define how streaming instances will connect with your specified VPC. */
export const makeCreateNetworkSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesWebService)(createNetworkSettingsOperation()),
  );

/** Creates a web portal. */
export const makeCreatePortal = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesWebService)(createPortalOperation()),
  );

/** Creates a session logger. */
export const makeCreateSessionLogger = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesWebService)(createSessionLoggerOperation()),
  );

/** Creates a trust store that can be associated with a web portal. A trust store contains certificate authority (CA) certificates. Once associated with a web portal, the browser in a streaming session will recognize certificates that have been issued using any of the CAs in the trust store. If your organization has internal websites that use certificates issued by private CAs, you should add the private CA certificate to the trust store. */
export const makeCreateTrustStore = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesWebService)(createTrustStoreOperation()),
  );

/** Creates a user access logging settings resource that can be associated with a web portal. */
export const makeCreateUserAccessLoggingSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesWebService)(
      createUserAccessLoggingSettingsOperation(),
    ),
  );

/** Creates a user settings resource that can be associated with a web portal. Once associated with a web portal, user settings control how users can transfer data between a streaming session and the their local devices. */
export const makeCreateUserSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesWebService)(createUserSettingsOperation()),
  );

/** Deletes browser settings. Success means AWS accepted the request. */
export const makeDeleteBrowserSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesWebService)(deleteBrowserSettingsOperation()),
  );

/** Deletes data protection settings. Success means AWS accepted the request. */
export const makeDeleteDataProtectionSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesWebService)(
      deleteDataProtectionSettingsOperation(),
    ),
  );

/** Deletes the identity provider. Success means AWS accepted the request. */
export const makeDeleteIdentityProvider = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesWebService)(deleteIdentityProviderOperation()),
  );

/** Deletes IP access settings. Success means AWS accepted the request. */
export const makeDeleteIpAccessSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesWebService)(deleteIpAccessSettingsOperation()),
  );

/** Deletes network settings. Success means AWS accepted the request. */
export const makeDeleteNetworkSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesWebService)(deleteNetworkSettingsOperation()),
  );

/** Deletes a web portal. Success means AWS accepted the request. */
export const makeDeletePortal = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesWebService)(deletePortalOperation()),
  );

/** Deletes a session logger resource. Success means AWS accepted the request. */
export const makeDeleteSessionLogger = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesWebService)(deleteSessionLoggerOperation()),
  );

/** Deletes the trust store. Success means AWS accepted the request. */
export const makeDeleteTrustStore = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesWebService)(deleteTrustStoreOperation()),
  );

/** Deletes user access logging settings. Success means AWS accepted the request. */
export const makeDeleteUserAccessLoggingSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesWebService)(
      deleteUserAccessLoggingSettingsOperation(),
    ),
  );

/** Deletes user settings. Success means AWS accepted the request. */
export const makeDeleteUserSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesWebService)(deleteUserSettingsOperation()),
  );

/** Disassociates browser settings from a web portal. Success means AWS accepted the request. */
export const makeDisassociateBrowserSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesWebService)(
      disassociateBrowserSettingsOperation(),
    ),
  );

/** Disassociates data protection settings from a web portal. Success means AWS accepted the request. */
export const makeDisassociateDataProtectionSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesWebService)(
      disassociateDataProtectionSettingsOperation(),
    ),
  );

/** Disassociates IP access settings from a web portal. Success means AWS accepted the request. */
export const makeDisassociateIpAccessSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesWebService)(
      disassociateIpAccessSettingsOperation(),
    ),
  );

/** Disassociates network settings from a web portal. Success means AWS accepted the request. */
export const makeDisassociateNetworkSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesWebService)(
      disassociateNetworkSettingsOperation(),
    ),
  );

/** Disassociates a session logger from a portal. Success means AWS accepted the request. */
export const makeDisassociateSessionLogger = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesWebService)(
      disassociateSessionLoggerOperation(),
    ),
  );

/** Disassociates a trust store from a web portal. Success means AWS accepted the request. */
export const makeDisassociateTrustStore = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesWebService)(disassociateTrustStoreOperation()),
  );

/** Disassociates user access logging settings from a web portal. Success means AWS accepted the request. */
export const makeDisassociateUserAccessLoggingSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesWebService)(
      disassociateUserAccessLoggingSettingsOperation(),
    ),
  );

/** Disassociates user settings from a web portal. Success means AWS accepted the request. */
export const makeDisassociateUserSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesWebService)(
      disassociateUserSettingsOperation(),
    ),
  );

/** Expires an active secure browser session. Success means AWS accepted the request. */
export const makeExpireSession = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesWebService)(expireSessionOperation()),
  );

/** Gets browser settings. */
export const makeGetBrowserSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesWebService)(getBrowserSettingsOperation()),
  );

/** Gets the data protection settings. */
export const makeGetDataProtectionSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesWebService)(
      getDataProtectionSettingsOperation(),
    ),
  );

/** Gets the identity provider. */
export const makeGetIdentityProvider = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesWebService)(getIdentityProviderOperation()),
  );

/** Gets the IP access settings. */
export const makeGetIpAccessSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesWebService)(getIpAccessSettingsOperation()),
  );

/** Gets the network settings. */
export const makeGetNetworkSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesWebService)(getNetworkSettingsOperation()),
  );

/** Gets the web portal. */
export const makeGetPortal = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesWebService)(getPortalOperation()),
  );

/** Gets the service provider metadata. */
export const makeGetPortalServiceProviderMetadata = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesWebService)(
      getPortalServiceProviderMetadataOperation(),
    ),
  );

/** Gets information for a secure browser session. */
export const makeGetSession = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesWebService)(getSessionOperation()),
  );

/** Gets details about a specific session logger resource. */
export const makeGetSessionLogger = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesWebService)(getSessionLoggerOperation()),
  );

/** Gets the trust store. */
export const makeGetTrustStore = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesWebService)(getTrustStoreOperation()),
  );

/** Gets the trust store certificate. */
export const makeGetTrustStoreCertificate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesWebService)(
      getTrustStoreCertificateOperation(),
    ),
  );

/** Gets user access logging settings. */
export const makeGetUserAccessLoggingSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesWebService)(
      getUserAccessLoggingSettingsOperation(),
    ),
  );

/** Gets user settings. */
export const makeGetUserSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesWebService)(getUserSettingsOperation()),
  );

/** Retrieves a list of browser settings. This call returns one page. Use listBrowserSettingsPages to read subsequent pages. */
export const makeListBrowserSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesWebService)(listBrowserSettingsOperation()),
  );

/** Retrieves a list of data protection settings. This call returns one page. Use listDataProtectionSettingsPages to read subsequent pages. */
export const makeListDataProtectionSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesWebService)(
      listDataProtectionSettingsOperation(),
    ),
  );

/** Retrieves a list of identity providers for a specific web portal. This call returns one page. Use listIdentityProvidersPages to read subsequent pages. */
export const makeListIdentityProviders = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesWebService)(listIdentityProvidersOperation()),
  );

/** Retrieves a list of IP access settings. This call returns one page. Use listIpAccessSettingsPages to read subsequent pages. */
export const makeListIpAccessSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesWebService)(listIpAccessSettingsOperation()),
  );

/** Retrieves a list of network settings. This call returns one page. Use listNetworkSettingsPages to read subsequent pages. */
export const makeListNetworkSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesWebService)(listNetworkSettingsOperation()),
  );

/** Retrieves a list or web portals. This call returns one page. Use listPortalsPages to read subsequent pages. */
export const makeListPortals = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesWebService)(listPortalsOperation()),
  );

/** Lists all available session logger resources. This call returns one page. Use listSessionLoggersPages to read subsequent pages. */
export const makeListSessionLoggers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesWebService)(listSessionLoggersOperation()),
  );

/** Lists information for multiple secure browser sessions from a specific portal. This call returns one page. Use listSessionsPages to read subsequent pages. */
export const makeListSessions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesWebService)(listSessionsOperation()),
  );

/** Retrieves a list of tags for a resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesWebService)(listTagsForResourceOperation()),
  );

/** Retrieves a list of trust store certificates. This call returns one page. Use listTrustStoreCertificatesPages to read subsequent pages. */
export const makeListTrustStoreCertificates = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesWebService)(
      listTrustStoreCertificatesOperation(),
    ),
  );

/** Retrieves a list of trust stores. This call returns one page. Use listTrustStoresPages to read subsequent pages. */
export const makeListTrustStores = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesWebService)(listTrustStoresOperation()),
  );

/** Retrieves a list of user access logging settings. This call returns one page. Use listUserAccessLoggingSettingsPages to read subsequent pages. */
export const makeListUserAccessLoggingSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesWebService)(
      listUserAccessLoggingSettingsOperation(),
    ),
  );

/** Retrieves a list of user settings. This call returns one page. Use listUserSettingsPages to read subsequent pages. */
export const makeListUserSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesWebService)(listUserSettingsOperation()),
  );

/** Adds or overwrites one or more tags for the specified resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesWebService)(tagResourceOperation()),
  );

/** Removes one or more tags from the specified resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesWebService)(untagResourceOperation()),
  );

/** Updates browser settings. */
export const makeUpdateBrowserSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesWebService)(updateBrowserSettingsOperation()),
  );

/** Updates data protection settings. */
export const makeUpdateDataProtectionSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesWebService)(
      updateDataProtectionSettingsOperation(),
    ),
  );

/** Updates the identity provider. */
export const makeUpdateIdentityProvider = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesWebService)(updateIdentityProviderOperation()),
  );

/** Updates IP access settings. */
export const makeUpdateIpAccessSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesWebService)(updateIpAccessSettingsOperation()),
  );

/** Updates network settings. */
export const makeUpdateNetworkSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesWebService)(updateNetworkSettingsOperation()),
  );

/** Updates a web portal. */
export const makeUpdatePortal = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesWebService)(updatePortalOperation()),
  );

/** Updates the details of a session logger. */
export const makeUpdateSessionLogger = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesWebService)(updateSessionLoggerOperation()),
  );

/** Updates the trust store. */
export const makeUpdateTrustStore = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesWebService)(updateTrustStoreOperation()),
  );

/** Updates the user access logging settings. */
export const makeUpdateUserAccessLoggingSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesWebService)(
      updateUserAccessLoggingSettingsOperation(),
    ),
  );

/** Updates the user settings. */
export const makeUpdateUserSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesWebService)(updateUserSettingsOperation()),
  );

/** The makeWorkSpacesWebClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeWorkSpacesWebClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(workSpacesWebService);
    const bindOperationPages = aws.bindOperationPages(workSpacesWebService);
    const listBrowserSettingsOperationDefinition =
      listBrowserSettingsOperation();
    const listDataProtectionSettingsOperationDefinition =
      listDataProtectionSettingsOperation();
    const listIdentityProvidersOperationDefinition =
      listIdentityProvidersOperation();
    const listIpAccessSettingsOperationDefinition =
      listIpAccessSettingsOperation();
    const listNetworkSettingsOperationDefinition =
      listNetworkSettingsOperation();
    const listPortalsOperationDefinition = listPortalsOperation();
    const listSessionLoggersOperationDefinition = listSessionLoggersOperation();
    const listSessionsOperationDefinition = listSessionsOperation();
    const listTrustStoreCertificatesOperationDefinition =
      listTrustStoreCertificatesOperation();
    const listTrustStoresOperationDefinition = listTrustStoresOperation();
    const listUserAccessLoggingSettingsOperationDefinition =
      listUserAccessLoggingSettingsOperation();
    const listUserSettingsOperationDefinition = listUserSettingsOperation();
    return {
      /** Associates a browser settings resource with a web portal. */
      associateBrowserSettings: bindOperation(
        associateBrowserSettingsOperation(),
      ),
      /** Associates a data protection settings resource with a web portal. */
      associateDataProtectionSettings: bindOperation(
        associateDataProtectionSettingsOperation(),
      ),
      /** Associates an IP access settings resource with a web portal. */
      associateIpAccessSettings: bindOperation(
        associateIpAccessSettingsOperation(),
      ),
      /** Associates a network settings resource with a web portal. */
      associateNetworkSettings: bindOperation(
        associateNetworkSettingsOperation(),
      ),
      /** Associates a session logger with a portal. */
      associateSessionLogger: bindOperation(associateSessionLoggerOperation()),
      /** Associates a trust store with a web portal. */
      associateTrustStore: bindOperation(associateTrustStoreOperation()),
      /** Associates a user access logging settings resource with a web portal. */
      associateUserAccessLoggingSettings: bindOperation(
        associateUserAccessLoggingSettingsOperation(),
      ),
      /** Associates a user settings resource with a web portal. */
      associateUserSettings: bindOperation(associateUserSettingsOperation()),
      /** Creates a browser settings resource that can be associated with a web portal. Once associated with a web portal, browser settings control how the browser will behave once a user starts a streaming session for the web portal. */
      createBrowserSettings: bindOperation(createBrowserSettingsOperation()),
      /** Creates a data protection settings resource that can be associated with a web portal. */
      createDataProtectionSettings: bindOperation(
        createDataProtectionSettingsOperation(),
      ),
      /** Creates an identity provider resource that is then associated with a web portal. */
      createIdentityProvider: bindOperation(createIdentityProviderOperation()),
      /** Creates an IP access settings resource that can be associated with a web portal. */
      createIpAccessSettings: bindOperation(createIpAccessSettingsOperation()),
      /** Creates a network settings resource that can be associated with a web portal. Once associated with a web portal, network settings define how streaming instances will connect with your specified VPC. */
      createNetworkSettings: bindOperation(createNetworkSettingsOperation()),
      /** Creates a web portal. */
      createPortal: bindOperation(createPortalOperation()),
      /** Creates a session logger. */
      createSessionLogger: bindOperation(createSessionLoggerOperation()),
      /** Creates a trust store that can be associated with a web portal. A trust store contains certificate authority (CA) certificates. Once associated with a web portal, the browser in a streaming session will recognize certificates that have been issued using any of the CAs in the trust store. If your organization has internal websites that use certificates issued by private CAs, you should add the private CA certificate to the trust store. */
      createTrustStore: bindOperation(createTrustStoreOperation()),
      /** Creates a user access logging settings resource that can be associated with a web portal. */
      createUserAccessLoggingSettings: bindOperation(
        createUserAccessLoggingSettingsOperation(),
      ),
      /** Creates a user settings resource that can be associated with a web portal. Once associated with a web portal, user settings control how users can transfer data between a streaming session and the their local devices. */
      createUserSettings: bindOperation(createUserSettingsOperation()),
      /** Deletes browser settings. Success means AWS accepted the request. */
      deleteBrowserSettings: bindOperation(deleteBrowserSettingsOperation()),
      /** Deletes data protection settings. Success means AWS accepted the request. */
      deleteDataProtectionSettings: bindOperation(
        deleteDataProtectionSettingsOperation(),
      ),
      /** Deletes the identity provider. Success means AWS accepted the request. */
      deleteIdentityProvider: bindOperation(deleteIdentityProviderOperation()),
      /** Deletes IP access settings. Success means AWS accepted the request. */
      deleteIpAccessSettings: bindOperation(deleteIpAccessSettingsOperation()),
      /** Deletes network settings. Success means AWS accepted the request. */
      deleteNetworkSettings: bindOperation(deleteNetworkSettingsOperation()),
      /** Deletes a web portal. Success means AWS accepted the request. */
      deletePortal: bindOperation(deletePortalOperation()),
      /** Deletes a session logger resource. Success means AWS accepted the request. */
      deleteSessionLogger: bindOperation(deleteSessionLoggerOperation()),
      /** Deletes the trust store. Success means AWS accepted the request. */
      deleteTrustStore: bindOperation(deleteTrustStoreOperation()),
      /** Deletes user access logging settings. Success means AWS accepted the request. */
      deleteUserAccessLoggingSettings: bindOperation(
        deleteUserAccessLoggingSettingsOperation(),
      ),
      /** Deletes user settings. Success means AWS accepted the request. */
      deleteUserSettings: bindOperation(deleteUserSettingsOperation()),
      /** Disassociates browser settings from a web portal. Success means AWS accepted the request. */
      disassociateBrowserSettings: bindOperation(
        disassociateBrowserSettingsOperation(),
      ),
      /** Disassociates data protection settings from a web portal. Success means AWS accepted the request. */
      disassociateDataProtectionSettings: bindOperation(
        disassociateDataProtectionSettingsOperation(),
      ),
      /** Disassociates IP access settings from a web portal. Success means AWS accepted the request. */
      disassociateIpAccessSettings: bindOperation(
        disassociateIpAccessSettingsOperation(),
      ),
      /** Disassociates network settings from a web portal. Success means AWS accepted the request. */
      disassociateNetworkSettings: bindOperation(
        disassociateNetworkSettingsOperation(),
      ),
      /** Disassociates a session logger from a portal. Success means AWS accepted the request. */
      disassociateSessionLogger: bindOperation(
        disassociateSessionLoggerOperation(),
      ),
      /** Disassociates a trust store from a web portal. Success means AWS accepted the request. */
      disassociateTrustStore: bindOperation(disassociateTrustStoreOperation()),
      /** Disassociates user access logging settings from a web portal. Success means AWS accepted the request. */
      disassociateUserAccessLoggingSettings: bindOperation(
        disassociateUserAccessLoggingSettingsOperation(),
      ),
      /** Disassociates user settings from a web portal. Success means AWS accepted the request. */
      disassociateUserSettings: bindOperation(
        disassociateUserSettingsOperation(),
      ),
      /** Expires an active secure browser session. Success means AWS accepted the request. */
      expireSession: bindOperation(expireSessionOperation()),
      /** Gets browser settings. */
      getBrowserSettings: bindOperation(getBrowserSettingsOperation()),
      /** Gets the data protection settings. */
      getDataProtectionSettings: bindOperation(
        getDataProtectionSettingsOperation(),
      ),
      /** Gets the identity provider. */
      getIdentityProvider: bindOperation(getIdentityProviderOperation()),
      /** Gets the IP access settings. */
      getIpAccessSettings: bindOperation(getIpAccessSettingsOperation()),
      /** Gets the network settings. */
      getNetworkSettings: bindOperation(getNetworkSettingsOperation()),
      /** Gets the web portal. */
      getPortal: bindOperation(getPortalOperation()),
      /** Gets the service provider metadata. */
      getPortalServiceProviderMetadata: bindOperation(
        getPortalServiceProviderMetadataOperation(),
      ),
      /** Gets information for a secure browser session. */
      getSession: bindOperation(getSessionOperation()),
      /** Gets details about a specific session logger resource. */
      getSessionLogger: bindOperation(getSessionLoggerOperation()),
      /** Gets the trust store. */
      getTrustStore: bindOperation(getTrustStoreOperation()),
      /** Gets the trust store certificate. */
      getTrustStoreCertificate: bindOperation(
        getTrustStoreCertificateOperation(),
      ),
      /** Gets user access logging settings. */
      getUserAccessLoggingSettings: bindOperation(
        getUserAccessLoggingSettingsOperation(),
      ),
      /** Gets user settings. */
      getUserSettings: bindOperation(getUserSettingsOperation()),
      /** Retrieves a list of browser settings. This call returns one page. Use listBrowserSettingsPages to read subsequent pages. */
      listBrowserSettings: bindOperation(
        listBrowserSettingsOperationDefinition,
      ),
      /** Retrieves a list of data protection settings. This call returns one page. Use listDataProtectionSettingsPages to read subsequent pages. */
      listDataProtectionSettings: bindOperation(
        listDataProtectionSettingsOperationDefinition,
      ),
      /** Retrieves a list of identity providers for a specific web portal. This call returns one page. Use listIdentityProvidersPages to read subsequent pages. */
      listIdentityProviders: bindOperation(
        listIdentityProvidersOperationDefinition,
      ),
      /** Retrieves a list of IP access settings. This call returns one page. Use listIpAccessSettingsPages to read subsequent pages. */
      listIpAccessSettings: bindOperation(
        listIpAccessSettingsOperationDefinition,
      ),
      /** Retrieves a list of network settings. This call returns one page. Use listNetworkSettingsPages to read subsequent pages. */
      listNetworkSettings: bindOperation(
        listNetworkSettingsOperationDefinition,
      ),
      /** Retrieves a list or web portals. This call returns one page. Use listPortalsPages to read subsequent pages. */
      listPortals: bindOperation(listPortalsOperationDefinition),
      /** Lists all available session logger resources. This call returns one page. Use listSessionLoggersPages to read subsequent pages. */
      listSessionLoggers: bindOperation(listSessionLoggersOperationDefinition),
      /** Lists information for multiple secure browser sessions from a specific portal. This call returns one page. Use listSessionsPages to read subsequent pages. */
      listSessions: bindOperation(listSessionsOperationDefinition),
      /** Retrieves a list of tags for a resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Retrieves a list of trust store certificates. This call returns one page. Use listTrustStoreCertificatesPages to read subsequent pages. */
      listTrustStoreCertificates: bindOperation(
        listTrustStoreCertificatesOperationDefinition,
      ),
      /** Retrieves a list of trust stores. This call returns one page. Use listTrustStoresPages to read subsequent pages. */
      listTrustStores: bindOperation(listTrustStoresOperationDefinition),
      /** Retrieves a list of user access logging settings. This call returns one page. Use listUserAccessLoggingSettingsPages to read subsequent pages. */
      listUserAccessLoggingSettings: bindOperation(
        listUserAccessLoggingSettingsOperationDefinition,
      ),
      /** Retrieves a list of user settings. This call returns one page. Use listUserSettingsPages to read subsequent pages. */
      listUserSettings: bindOperation(listUserSettingsOperationDefinition),
      /** Adds or overwrites one or more tags for the specified resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes one or more tags from the specified resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates browser settings. */
      updateBrowserSettings: bindOperation(updateBrowserSettingsOperation()),
      /** Updates data protection settings. */
      updateDataProtectionSettings: bindOperation(
        updateDataProtectionSettingsOperation(),
      ),
      /** Updates the identity provider. */
      updateIdentityProvider: bindOperation(updateIdentityProviderOperation()),
      /** Updates IP access settings. */
      updateIpAccessSettings: bindOperation(updateIpAccessSettingsOperation()),
      /** Updates network settings. */
      updateNetworkSettings: bindOperation(updateNetworkSettingsOperation()),
      /** Updates a web portal. */
      updatePortal: bindOperation(updatePortalOperation()),
      /** Updates the details of a session logger. */
      updateSessionLogger: bindOperation(updateSessionLoggerOperation()),
      /** Updates the trust store. */
      updateTrustStore: bindOperation(updateTrustStoreOperation()),
      /** Updates the user access logging settings. */
      updateUserAccessLoggingSettings: bindOperation(
        updateUserAccessLoggingSettingsOperation(),
      ),
      /** Updates the user settings. */
      updateUserSettings: bindOperation(updateUserSettingsOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listBrowserSettingsPages: bindOperationPages(
        listBrowserSettingsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDataProtectionSettingsPages: bindOperationPages(
        listDataProtectionSettingsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listIdentityProvidersPages: bindOperationPages(
        listIdentityProvidersOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listIpAccessSettingsPages: bindOperationPages(
        listIpAccessSettingsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listNetworkSettingsPages: bindOperationPages(
        listNetworkSettingsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPortalsPages: bindOperationPages(listPortalsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSessionLoggersPages: bindOperationPages(
        listSessionLoggersOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSessionsPages: bindOperationPages(listSessionsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTrustStoreCertificatesPages: bindOperationPages(
        listTrustStoreCertificatesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTrustStoresPages: bindOperationPages(
        listTrustStoresOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listUserAccessLoggingSettingsPages: bindOperationPages(
        listUserAccessLoggingSettingsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listUserSettingsPages: bindOperationPages(
        listUserSettingsOperationDefinition,
      ),
    };
  },
);
