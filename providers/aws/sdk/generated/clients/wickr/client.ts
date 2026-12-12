import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { encodeKeys as FxSchema_encodeKeys } from "effect/Schema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  BadRequestError as Schemas_BadRequestError,
  BatchCreateUserRequest as Schemas_BatchCreateUserRequest,
  BatchCreateUserResponseContent as Schemas_BatchCreateUserResponseContent,
  BatchDeleteUserRequest as Schemas_BatchDeleteUserRequest,
  BatchDeleteUserResponseContent as Schemas_BatchDeleteUserResponseContent,
  BatchLookupUserUnameRequest as Schemas_BatchLookupUserUnameRequest,
  BatchLookupUserUnameResponseContent as Schemas_BatchLookupUserUnameResponseContent,
  BatchReinviteUserRequest as Schemas_BatchReinviteUserRequest,
  BatchReinviteUserResponseContent as Schemas_BatchReinviteUserResponseContent,
  BatchResetDevicesForUserRequest as Schemas_BatchResetDevicesForUserRequest,
  BatchResetDevicesForUserResponseContent as Schemas_BatchResetDevicesForUserResponseContent,
  BatchToggleUserSuspendStatusRequest as Schemas_BatchToggleUserSuspendStatusRequest,
  BatchToggleUserSuspendStatusResponseContent as Schemas_BatchToggleUserSuspendStatusResponseContent,
  CreateBotRequest as Schemas_CreateBotRequest,
  CreateBotResponseContent as Schemas_CreateBotResponseContent,
  CreateDataRetentionBotChallengeRequest as Schemas_CreateDataRetentionBotChallengeRequest,
  CreateDataRetentionBotChallengeResponseContent as Schemas_CreateDataRetentionBotChallengeResponseContent,
  CreateDataRetentionBotRequest as Schemas_CreateDataRetentionBotRequest,
  CreateDataRetentionBotResponseContent as Schemas_CreateDataRetentionBotResponseContent,
  CreateNetworkRequest as Schemas_CreateNetworkRequest,
  CreateNetworkResponseContent as Schemas_CreateNetworkResponseContent,
  CreateSecurityGroupRequest as Schemas_CreateSecurityGroupRequest,
  CreateSecurityGroupResponseContent as Schemas_CreateSecurityGroupResponseContent,
  DeleteBotRequest as Schemas_DeleteBotRequest,
  DeleteBotResponseContent as Schemas_DeleteBotResponseContent,
  DeleteDataRetentionBotRequest as Schemas_DeleteDataRetentionBotRequest,
  DeleteDataRetentionBotResponseContent as Schemas_DeleteDataRetentionBotResponseContent,
  DeleteNetworkRequest as Schemas_DeleteNetworkRequest,
  DeleteNetworkResponseContent as Schemas_DeleteNetworkResponseContent,
  DeleteSecurityGroupRequest as Schemas_DeleteSecurityGroupRequest,
  DeleteSecurityGroupResponseContent as Schemas_DeleteSecurityGroupResponseContent,
  ForbiddenError as Schemas_ForbiddenError,
  GetBotRequest as Schemas_GetBotRequest,
  GetBotResponseContent as Schemas_GetBotResponseContent,
  GetBotsCountRequest as Schemas_GetBotsCountRequest,
  GetBotsCountResponseContent as Schemas_GetBotsCountResponseContent,
  GetDataRetentionBotRequest as Schemas_GetDataRetentionBotRequest,
  GetDataRetentionBotResponseContent as Schemas_GetDataRetentionBotResponseContent,
  GetGuestUserHistoryCountRequest as Schemas_GetGuestUserHistoryCountRequest,
  GetGuestUserHistoryCountResponseContent as Schemas_GetGuestUserHistoryCountResponseContent,
  GetNetworkRequest as Schemas_GetNetworkRequest,
  GetNetworkResponseContent as Schemas_GetNetworkResponseContent,
  GetNetworkSettingsRequest as Schemas_GetNetworkSettingsRequest,
  GetNetworkSettingsResponseContent as Schemas_GetNetworkSettingsResponseContent,
  GetOidcInfoRequest as Schemas_GetOidcInfoRequest,
  GetOidcInfoResponseContent as Schemas_GetOidcInfoResponseContent,
  GetOpentdfConfigRequest as Schemas_GetOpentdfConfigRequest,
  GetOpentdfConfigResponseContent as Schemas_GetOpentdfConfigResponseContent,
  GetSecurityGroupRequest as Schemas_GetSecurityGroupRequest,
  GetSecurityGroupResponseContent as Schemas_GetSecurityGroupResponseContent,
  GetUserRequest as Schemas_GetUserRequest,
  GetUserResponseContent as Schemas_GetUserResponseContent,
  GetUsersCountRequest as Schemas_GetUsersCountRequest,
  GetUsersCountResponseContent as Schemas_GetUsersCountResponseContent,
  InternalServerError as Schemas_InternalServerError,
  ListBlockedGuestUsersRequest as Schemas_ListBlockedGuestUsersRequest,
  ListBlockedGuestUsersResponseContent as Schemas_ListBlockedGuestUsersResponseContent,
  ListBotsRequest as Schemas_ListBotsRequest,
  ListBotsResponseContent as Schemas_ListBotsResponseContent,
  ListDevicesForUserRequest as Schemas_ListDevicesForUserRequest,
  ListDevicesForUserResponseContent as Schemas_ListDevicesForUserResponseContent,
  ListGuestUsersRequest as Schemas_ListGuestUsersRequest,
  ListGuestUsersResponseContent as Schemas_ListGuestUsersResponseContent,
  ListNetworksRequest as Schemas_ListNetworksRequest,
  ListNetworksResponseContent as Schemas_ListNetworksResponseContent,
  ListSecurityGroupsRequest as Schemas_ListSecurityGroupsRequest,
  ListSecurityGroupsResponseContent as Schemas_ListSecurityGroupsResponseContent,
  ListSecurityGroupUsersRequest as Schemas_ListSecurityGroupUsersRequest,
  ListSecurityGroupUsersResponseContent as Schemas_ListSecurityGroupUsersResponseContent,
  ListUsersRequest as Schemas_ListUsersRequest,
  ListUsersResponseContent as Schemas_ListUsersResponseContent,
  RateLimitError as Schemas_RateLimitError,
  RegisterOidcConfigRequest as Schemas_RegisterOidcConfigRequest,
  RegisterOidcConfigResponseContent as Schemas_RegisterOidcConfigResponseContent,
  RegisterOidcConfigTestRequest as Schemas_RegisterOidcConfigTestRequest,
  RegisterOidcConfigTestResponseContent as Schemas_RegisterOidcConfigTestResponseContent,
  RegisterOpentdfConfigRequest as Schemas_RegisterOpentdfConfigRequest,
  RegisterOpentdfConfigResponseContent as Schemas_RegisterOpentdfConfigResponseContent,
  ResourceNotFoundError as Schemas_ResourceNotFoundError,
  UnauthorizedError as Schemas_UnauthorizedError,
  UpdateBotRequest as Schemas_UpdateBotRequest,
  UpdateBotResponseContent as Schemas_UpdateBotResponseContent,
  UpdateDataRetentionRequest as Schemas_UpdateDataRetentionRequest,
  UpdateDataRetentionResponseContent as Schemas_UpdateDataRetentionResponseContent,
  UpdateGuestUserRequest as Schemas_UpdateGuestUserRequest,
  UpdateGuestUserResponseContent as Schemas_UpdateGuestUserResponseContent,
  UpdateNetworkRequest as Schemas_UpdateNetworkRequest,
  UpdateNetworkResponseContent as Schemas_UpdateNetworkResponseContent,
  UpdateNetworkSettingsRequest as Schemas_UpdateNetworkSettingsRequest,
  UpdateNetworkSettingsResponseContent as Schemas_UpdateNetworkSettingsResponseContent,
  UpdateSecurityGroupRequest as Schemas_UpdateSecurityGroupRequest,
  UpdateSecurityGroupResponseContent as Schemas_UpdateSecurityGroupResponseContent,
  UpdateUserRequest as Schemas_UpdateUserRequest,
  UpdateUserResponseContent as Schemas_UpdateUserResponseContent,
  ValidationError as Schemas_ValidationError,
} from "./schemas.js";

export const wickrService: AwsServiceDefinition = {
  service: "com.amazonaws.wickr#WickrAdminApi",
  version: "2024-02-01",
  protocol: "restJson1",
  signingName: "wickr",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://admin.wickr.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://admin.wickr.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://admin.wickr.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://admin.wickr.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://admin.wickr.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://admin.wickr.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://admin.wickr-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://admin.wickr-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://admin.wickr-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://admin.wickr-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://admin.wickr-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://admin.wickr-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://admin.wickr.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://admin.wickr.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://admin.wickr.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://admin.wickr.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://admin.wickr.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://admin.wickr.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://admin.wickr-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://admin.wickr-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://admin.wickr-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://admin.wickr-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://admin.wickr-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://admin.wickr-fips.{region}.api.amazonwebservices.eu",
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

const wickrErrorBadRequestError = {
  name: "BadRequestError",
  retryable: null,
  schema: Schemas_BadRequestError,
};

const wickrErrorForbiddenError = {
  name: "ForbiddenError",
  retryable: null,
  schema: Schemas_ForbiddenError,
};

const wickrErrorInternalServerError = {
  name: "InternalServerError",
  retryable: null,
  schema: Schemas_InternalServerError,
};

const wickrErrorRateLimitError = {
  name: "RateLimitError",
  retryable: null,
  schema: Schemas_RateLimitError,
};

const wickrErrorResourceNotFoundError = {
  name: "ResourceNotFoundError",
  retryable: null,
  schema: Schemas_ResourceNotFoundError,
};

const wickrErrorUnauthorizedError = {
  name: "UnauthorizedError",
  retryable: null,
  schema: Schemas_UnauthorizedError,
};

const wickrErrorValidationError = {
  name: "ValidationError",
  retryable: null,
  schema: Schemas_ValidationError,
};

const batchCreateUserOperation = () =>
  ({
    name: "BatchCreateUser",
    method: "POST",
    path: "/networks/:networkId/users",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_BatchCreateUserRequest.mapFields(
        FxStruct_pick(["networkId"]),
      ),
      headers: Schemas_BatchCreateUserRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          clientToken: "X-Client-Token",
        }),
      ),
      payload: Schemas_BatchCreateUserRequest.mapFields(
        FxStruct_pick(["users"]),
      ),
    },
    input: Schemas_BatchCreateUserRequest,
    output: Schemas_BatchCreateUserResponseContent,
    errors: [
      wickrErrorBadRequestError,
      wickrErrorForbiddenError,
      wickrErrorInternalServerError,
      wickrErrorRateLimitError,
      wickrErrorResourceNotFoundError,
      wickrErrorUnauthorizedError,
      wickrErrorValidationError,
    ],
  }) as const;

const batchDeleteUserOperation = () =>
  ({
    name: "BatchDeleteUser",
    method: "POST",
    path: "/networks/:networkId/users/batch-delete",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_BatchDeleteUserRequest.mapFields(
        FxStruct_pick(["networkId"]),
      ),
      headers: Schemas_BatchDeleteUserRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          clientToken: "X-Client-Token",
        }),
      ),
      payload: Schemas_BatchDeleteUserRequest.mapFields(
        FxStruct_pick(["userIds"]),
      ),
    },
    input: Schemas_BatchDeleteUserRequest,
    output: Schemas_BatchDeleteUserResponseContent,
    errors: [
      wickrErrorBadRequestError,
      wickrErrorForbiddenError,
      wickrErrorInternalServerError,
      wickrErrorRateLimitError,
      wickrErrorResourceNotFoundError,
      wickrErrorUnauthorizedError,
      wickrErrorValidationError,
    ],
  }) as const;

const batchLookupUserUnameOperation = () =>
  ({
    name: "BatchLookupUserUname",
    method: "POST",
    path: "/networks/:networkId/users/uname-lookup",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_BatchLookupUserUnameRequest.mapFields(
        FxStruct_pick(["networkId"]),
      ),
      headers: Schemas_BatchLookupUserUnameRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          clientToken: "X-Client-Token",
        }),
      ),
      payload: Schemas_BatchLookupUserUnameRequest.mapFields(
        FxStruct_pick(["unames"]),
      ),
    },
    input: Schemas_BatchLookupUserUnameRequest,
    output: Schemas_BatchLookupUserUnameResponseContent,
    errors: [
      wickrErrorBadRequestError,
      wickrErrorForbiddenError,
      wickrErrorInternalServerError,
      wickrErrorRateLimitError,
      wickrErrorResourceNotFoundError,
      wickrErrorUnauthorizedError,
      wickrErrorValidationError,
    ],
  }) as const;

const batchReinviteUserOperation = () =>
  ({
    name: "BatchReinviteUser",
    method: "PATCH",
    path: "/networks/:networkId/users/re-invite",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_BatchReinviteUserRequest.mapFields(
        FxStruct_pick(["networkId"]),
      ),
      headers: Schemas_BatchReinviteUserRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          clientToken: "X-Client-Token",
        }),
      ),
      payload: Schemas_BatchReinviteUserRequest.mapFields(
        FxStruct_pick(["userIds"]),
      ),
    },
    input: Schemas_BatchReinviteUserRequest,
    output: Schemas_BatchReinviteUserResponseContent,
    errors: [
      wickrErrorBadRequestError,
      wickrErrorForbiddenError,
      wickrErrorInternalServerError,
      wickrErrorRateLimitError,
      wickrErrorResourceNotFoundError,
      wickrErrorUnauthorizedError,
      wickrErrorValidationError,
    ],
  }) as const;

const batchResetDevicesForUserOperation = () =>
  ({
    name: "BatchResetDevicesForUser",
    method: "PATCH",
    path: "/networks/:networkId/users/:userId/devices",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_BatchResetDevicesForUserRequest.mapFields(
        FxStruct_pick(["networkId", "userId"]),
      ),
      headers: Schemas_BatchResetDevicesForUserRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          clientToken: "X-Client-Token",
        }),
      ),
      payload: Schemas_BatchResetDevicesForUserRequest.mapFields(
        FxStruct_pick(["appIds"]),
      ),
    },
    input: Schemas_BatchResetDevicesForUserRequest,
    output: Schemas_BatchResetDevicesForUserResponseContent,
    errors: [
      wickrErrorBadRequestError,
      wickrErrorForbiddenError,
      wickrErrorInternalServerError,
      wickrErrorRateLimitError,
      wickrErrorResourceNotFoundError,
      wickrErrorUnauthorizedError,
      wickrErrorValidationError,
    ],
  }) as const;

const batchToggleUserSuspendStatusOperation = () =>
  ({
    name: "BatchToggleUserSuspendStatus",
    method: "PATCH",
    path: "/networks/:networkId/users/toggleSuspend",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_BatchToggleUserSuspendStatusRequest.mapFields(
        FxStruct_pick(["networkId"]),
      ),
      query: Schemas_BatchToggleUserSuspendStatusRequest.mapFields(
        FxStruct_pick(["suspend"]),
      ),
      headers: Schemas_BatchToggleUserSuspendStatusRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          clientToken: "X-Client-Token",
        }),
      ),
      payload: Schemas_BatchToggleUserSuspendStatusRequest.mapFields(
        FxStruct_pick(["userIds"]),
      ),
    },
    input: Schemas_BatchToggleUserSuspendStatusRequest,
    output: Schemas_BatchToggleUserSuspendStatusResponseContent,
    errors: [
      wickrErrorBadRequestError,
      wickrErrorForbiddenError,
      wickrErrorInternalServerError,
      wickrErrorRateLimitError,
      wickrErrorResourceNotFoundError,
      wickrErrorUnauthorizedError,
      wickrErrorValidationError,
    ],
  }) as const;

const createBotOperation = () =>
  ({
    name: "CreateBot",
    method: "POST",
    path: "/networks/:networkId/bots",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateBotRequest.mapFields(FxStruct_pick(["networkId"])),
      payload: Schemas_CreateBotRequest.mapFields(
        FxStruct_pick(["displayName", "groupId", "challenge", "username"]),
      ),
    },
    input: Schemas_CreateBotRequest,
    output: Schemas_CreateBotResponseContent,
    errors: [
      wickrErrorBadRequestError,
      wickrErrorForbiddenError,
      wickrErrorInternalServerError,
      wickrErrorRateLimitError,
      wickrErrorResourceNotFoundError,
      wickrErrorUnauthorizedError,
      wickrErrorValidationError,
    ],
  }) as const;

const createDataRetentionBotOperation = () =>
  ({
    name: "CreateDataRetentionBot",
    method: "POST",
    path: "/networks/:networkId/data-retention-bots",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateDataRetentionBotRequest.mapFields(
        FxStruct_pick(["networkId"]),
      ),
    },
    input: Schemas_CreateDataRetentionBotRequest,
    output: Schemas_CreateDataRetentionBotResponseContent,
    errors: [
      wickrErrorBadRequestError,
      wickrErrorForbiddenError,
      wickrErrorInternalServerError,
      wickrErrorRateLimitError,
      wickrErrorResourceNotFoundError,
      wickrErrorUnauthorizedError,
      wickrErrorValidationError,
    ],
  }) as const;

const createDataRetentionBotChallengeOperation = () =>
  ({
    name: "CreateDataRetentionBotChallenge",
    method: "POST",
    path: "/networks/:networkId/data-retention-bots/challenge",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateDataRetentionBotChallengeRequest.mapFields(
        FxStruct_pick(["networkId"]),
      ),
    },
    input: Schemas_CreateDataRetentionBotChallengeRequest,
    output: Schemas_CreateDataRetentionBotChallengeResponseContent,
    errors: [
      wickrErrorBadRequestError,
      wickrErrorForbiddenError,
      wickrErrorInternalServerError,
      wickrErrorRateLimitError,
      wickrErrorResourceNotFoundError,
      wickrErrorUnauthorizedError,
      wickrErrorValidationError,
    ],
  }) as const;

const createNetworkOperation = () =>
  ({
    name: "CreateNetwork",
    method: "POST",
    path: "/networks",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateNetworkRequest.mapFields(
        FxStruct_pick([
          "enablePremiumFreeTrial",
          "encryptionKeyArn",
          "accessLevel",
          "networkName",
        ]),
      ),
    },
    input: Schemas_CreateNetworkRequest,
    output: Schemas_CreateNetworkResponseContent,
    errors: [
      wickrErrorBadRequestError,
      wickrErrorForbiddenError,
      wickrErrorInternalServerError,
      wickrErrorRateLimitError,
      wickrErrorResourceNotFoundError,
      wickrErrorUnauthorizedError,
      wickrErrorValidationError,
    ],
  }) as const;

const createSecurityGroupOperation = () =>
  ({
    name: "CreateSecurityGroup",
    method: "POST",
    path: "/networks/:networkId/security-groups",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateSecurityGroupRequest.mapFields(
        FxStruct_pick(["networkId"]),
      ),
      headers: Schemas_CreateSecurityGroupRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          clientToken: "X-Client-Token",
        }),
      ),
      payload: Schemas_CreateSecurityGroupRequest.mapFields(
        FxStruct_pick(["securityGroupSettings", "name"]),
      ),
    },
    input: Schemas_CreateSecurityGroupRequest,
    output: Schemas_CreateSecurityGroupResponseContent,
    errors: [
      wickrErrorBadRequestError,
      wickrErrorForbiddenError,
      wickrErrorInternalServerError,
      wickrErrorRateLimitError,
      wickrErrorResourceNotFoundError,
      wickrErrorUnauthorizedError,
      wickrErrorValidationError,
    ],
  }) as const;

const deleteBotOperation = () =>
  ({
    name: "DeleteBot",
    method: "DELETE",
    path: "/networks/:networkId/bots/:botId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteBotRequest.mapFields(
        FxStruct_pick(["networkId", "botId"]),
      ),
    },
    input: Schemas_DeleteBotRequest,
    output: Schemas_DeleteBotResponseContent,
    errors: [
      wickrErrorBadRequestError,
      wickrErrorForbiddenError,
      wickrErrorInternalServerError,
      wickrErrorRateLimitError,
      wickrErrorResourceNotFoundError,
      wickrErrorUnauthorizedError,
      wickrErrorValidationError,
    ],
  }) as const;

const deleteDataRetentionBotOperation = () =>
  ({
    name: "DeleteDataRetentionBot",
    method: "DELETE",
    path: "/networks/:networkId/data-retention-bots",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteDataRetentionBotRequest.mapFields(
        FxStruct_pick(["networkId"]),
      ),
    },
    input: Schemas_DeleteDataRetentionBotRequest,
    output: Schemas_DeleteDataRetentionBotResponseContent,
    errors: [
      wickrErrorBadRequestError,
      wickrErrorForbiddenError,
      wickrErrorInternalServerError,
      wickrErrorRateLimitError,
      wickrErrorResourceNotFoundError,
      wickrErrorUnauthorizedError,
      wickrErrorValidationError,
    ],
  }) as const;

const deleteNetworkOperation = () =>
  ({
    name: "DeleteNetwork",
    method: "DELETE",
    path: "/networks/:networkId",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteNetworkRequest.mapFields(
        FxStruct_pick(["networkId"]),
      ),
      headers: Schemas_DeleteNetworkRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          clientToken: "X-Client-Token",
        }),
      ),
    },
    input: Schemas_DeleteNetworkRequest,
    output: Schemas_DeleteNetworkResponseContent,
    errors: [
      wickrErrorBadRequestError,
      wickrErrorForbiddenError,
      wickrErrorInternalServerError,
      wickrErrorRateLimitError,
      wickrErrorResourceNotFoundError,
      wickrErrorUnauthorizedError,
      wickrErrorValidationError,
    ],
  }) as const;

const deleteSecurityGroupOperation = () =>
  ({
    name: "DeleteSecurityGroup",
    method: "DELETE",
    path: "/networks/:networkId/security-groups/:groupId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteSecurityGroupRequest.mapFields(
        FxStruct_pick(["groupId", "networkId"]),
      ),
    },
    input: Schemas_DeleteSecurityGroupRequest,
    output: Schemas_DeleteSecurityGroupResponseContent,
    errors: [
      wickrErrorBadRequestError,
      wickrErrorForbiddenError,
      wickrErrorInternalServerError,
      wickrErrorRateLimitError,
      wickrErrorResourceNotFoundError,
      wickrErrorUnauthorizedError,
      wickrErrorValidationError,
    ],
  }) as const;

const getBotOperation = () =>
  ({
    name: "GetBot",
    method: "GET",
    path: "/networks/:networkId/bots/:botId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetBotRequest.mapFields(
        FxStruct_pick(["networkId", "botId"]),
      ),
    },
    input: Schemas_GetBotRequest,
    output: Schemas_GetBotResponseContent,
    errors: [
      wickrErrorBadRequestError,
      wickrErrorForbiddenError,
      wickrErrorInternalServerError,
      wickrErrorRateLimitError,
      wickrErrorResourceNotFoundError,
      wickrErrorUnauthorizedError,
      wickrErrorValidationError,
    ],
  }) as const;

const getBotsCountOperation = () =>
  ({
    name: "GetBotsCount",
    method: "GET",
    path: "/networks/:networkId/bots/count",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetBotsCountRequest.mapFields(
        FxStruct_pick(["networkId"]),
      ),
    },
    input: Schemas_GetBotsCountRequest,
    output: Schemas_GetBotsCountResponseContent,
    errors: [
      wickrErrorBadRequestError,
      wickrErrorForbiddenError,
      wickrErrorInternalServerError,
      wickrErrorRateLimitError,
      wickrErrorResourceNotFoundError,
      wickrErrorUnauthorizedError,
      wickrErrorValidationError,
    ],
  }) as const;

const getDataRetentionBotOperation = () =>
  ({
    name: "GetDataRetentionBot",
    method: "GET",
    path: "/networks/:networkId/data-retention-bots",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetDataRetentionBotRequest.mapFields(
        FxStruct_pick(["networkId"]),
      ),
    },
    input: Schemas_GetDataRetentionBotRequest,
    output: Schemas_GetDataRetentionBotResponseContent,
    errors: [
      wickrErrorBadRequestError,
      wickrErrorForbiddenError,
      wickrErrorInternalServerError,
      wickrErrorRateLimitError,
      wickrErrorResourceNotFoundError,
      wickrErrorUnauthorizedError,
      wickrErrorValidationError,
    ],
  }) as const;

const getGuestUserHistoryCountOperation = () =>
  ({
    name: "GetGuestUserHistoryCount",
    method: "GET",
    path: "/networks/:networkId/guest-users/count",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetGuestUserHistoryCountRequest.mapFields(
        FxStruct_pick(["networkId"]),
      ),
    },
    input: Schemas_GetGuestUserHistoryCountRequest,
    output: Schemas_GetGuestUserHistoryCountResponseContent,
    errors: [
      wickrErrorBadRequestError,
      wickrErrorForbiddenError,
      wickrErrorInternalServerError,
      wickrErrorRateLimitError,
      wickrErrorResourceNotFoundError,
      wickrErrorUnauthorizedError,
      wickrErrorValidationError,
    ],
  }) as const;

const getNetworkOperation = () =>
  ({
    name: "GetNetwork",
    method: "GET",
    path: "/networks/:networkId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetNetworkRequest.mapFields(FxStruct_pick(["networkId"])),
    },
    input: Schemas_GetNetworkRequest,
    output: Schemas_GetNetworkResponseContent,
    errors: [
      wickrErrorBadRequestError,
      wickrErrorForbiddenError,
      wickrErrorInternalServerError,
      wickrErrorRateLimitError,
      wickrErrorResourceNotFoundError,
      wickrErrorUnauthorizedError,
      wickrErrorValidationError,
    ],
  }) as const;

const getNetworkSettingsOperation = () =>
  ({
    name: "GetNetworkSettings",
    method: "GET",
    path: "/networks/:networkId/settings",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetNetworkSettingsRequest.mapFields(
        FxStruct_pick(["networkId"]),
      ),
    },
    input: Schemas_GetNetworkSettingsRequest,
    output: Schemas_GetNetworkSettingsResponseContent,
    errors: [
      wickrErrorBadRequestError,
      wickrErrorForbiddenError,
      wickrErrorInternalServerError,
      wickrErrorRateLimitError,
      wickrErrorResourceNotFoundError,
      wickrErrorUnauthorizedError,
      wickrErrorValidationError,
    ],
  }) as const;

const getOidcInfoOperation = () =>
  ({
    name: "GetOidcInfo",
    method: "GET",
    path: "/networks/:networkId/oidc",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetOidcInfoRequest.mapFields(
        FxStruct_pick(["networkId"]),
      ),
      query: Schemas_GetOidcInfoRequest.mapFields(
        FxStruct_pick([
          "redirectUri",
          "clientId",
          "code",
          "codeVerifier",
          "certificate",
          "clientSecret",
          "grantType",
          "url",
        ]),
      ),
    },
    input: Schemas_GetOidcInfoRequest,
    output: Schemas_GetOidcInfoResponseContent,
    errors: [
      wickrErrorBadRequestError,
      wickrErrorForbiddenError,
      wickrErrorInternalServerError,
      wickrErrorRateLimitError,
      wickrErrorResourceNotFoundError,
      wickrErrorUnauthorizedError,
      wickrErrorValidationError,
    ],
  }) as const;

const getOpentdfConfigOperation = () =>
  ({
    name: "GetOpentdfConfig",
    method: "GET",
    path: "/networks/:networkId/tdf",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetOpentdfConfigRequest.mapFields(
        FxStruct_pick(["networkId"]),
      ),
    },
    input: Schemas_GetOpentdfConfigRequest,
    output: Schemas_GetOpentdfConfigResponseContent,
    errors: [
      wickrErrorBadRequestError,
      wickrErrorForbiddenError,
      wickrErrorInternalServerError,
      wickrErrorRateLimitError,
      wickrErrorResourceNotFoundError,
      wickrErrorUnauthorizedError,
      wickrErrorValidationError,
    ],
  }) as const;

const getSecurityGroupOperation = () =>
  ({
    name: "GetSecurityGroup",
    method: "GET",
    path: "/networks/:networkId/security-groups/:groupId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetSecurityGroupRequest.mapFields(
        FxStruct_pick(["groupId", "networkId"]),
      ),
    },
    input: Schemas_GetSecurityGroupRequest,
    output: Schemas_GetSecurityGroupResponseContent,
    errors: [
      wickrErrorBadRequestError,
      wickrErrorForbiddenError,
      wickrErrorInternalServerError,
      wickrErrorRateLimitError,
      wickrErrorResourceNotFoundError,
      wickrErrorUnauthorizedError,
      wickrErrorValidationError,
    ],
  }) as const;

const getUserOperation = () =>
  ({
    name: "GetUser",
    method: "GET",
    path: "/networks/:networkId/users/:userId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetUserRequest.mapFields(
        FxStruct_pick(["networkId", "userId"]),
      ),
      query: Schemas_GetUserRequest.mapFields(
        FxStruct_pick(["startTime", "endTime"]),
      ),
    },
    input: Schemas_GetUserRequest,
    output: Schemas_GetUserResponseContent,
    errors: [
      wickrErrorBadRequestError,
      wickrErrorForbiddenError,
      wickrErrorInternalServerError,
      wickrErrorRateLimitError,
      wickrErrorResourceNotFoundError,
      wickrErrorUnauthorizedError,
      wickrErrorValidationError,
    ],
  }) as const;

const getUsersCountOperation = () =>
  ({
    name: "GetUsersCount",
    method: "GET",
    path: "/networks/:networkId/users/count",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetUsersCountRequest.mapFields(
        FxStruct_pick(["networkId"]),
      ),
    },
    input: Schemas_GetUsersCountRequest,
    output: Schemas_GetUsersCountResponseContent,
    errors: [
      wickrErrorBadRequestError,
      wickrErrorForbiddenError,
      wickrErrorInternalServerError,
      wickrErrorRateLimitError,
      wickrErrorResourceNotFoundError,
      wickrErrorUnauthorizedError,
      wickrErrorValidationError,
    ],
  }) as const;

const listBlockedGuestUsersOperation = () =>
  ({
    name: "ListBlockedGuestUsers",
    method: "GET",
    path: "/networks/:networkId/guest-users/blocklist",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListBlockedGuestUsersRequest.mapFields(
        FxStruct_pick(["networkId"]),
      ),
      query: Schemas_ListBlockedGuestUsersRequest.mapFields(
        FxStruct_pick([
          "sortDirection",
          "maxResults",
          "nextToken",
          "admin",
          "sortFields",
          "username",
        ]),
      ),
    },
    input: Schemas_ListBlockedGuestUsersRequest,
    output: Schemas_ListBlockedGuestUsersResponseContent,
    errors: [
      wickrErrorBadRequestError,
      wickrErrorForbiddenError,
      wickrErrorInternalServerError,
      wickrErrorRateLimitError,
      wickrErrorResourceNotFoundError,
      wickrErrorUnauthorizedError,
      wickrErrorValidationError,
    ],
  }) as const;

const listBotsOperation = () =>
  ({
    name: "ListBots",
    method: "GET",
    path: "/networks/:networkId/bots",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListBotsRequest.mapFields(FxStruct_pick(["networkId"])),
      query: Schemas_ListBotsRequest.mapFields(
        FxStruct_pick([
          "sortDirection",
          "nextToken",
          "maxResults",
          "displayName",
          "groupId",
          "sortFields",
          "username",
          "status",
        ]),
      ),
    },
    input: Schemas_ListBotsRequest,
    output: Schemas_ListBotsResponseContent,
    errors: [
      wickrErrorBadRequestError,
      wickrErrorForbiddenError,
      wickrErrorInternalServerError,
      wickrErrorRateLimitError,
      wickrErrorResourceNotFoundError,
      wickrErrorUnauthorizedError,
      wickrErrorValidationError,
    ],
  }) as const;

const listDevicesForUserOperation = () =>
  ({
    name: "ListDevicesForUser",
    method: "GET",
    path: "/networks/:networkId/users/:userId/devices",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListDevicesForUserRequest.mapFields(
        FxStruct_pick(["networkId", "userId"]),
      ),
      query: Schemas_ListDevicesForUserRequest.mapFields(
        FxStruct_pick([
          "sortDirection",
          "nextToken",
          "maxResults",
          "sortFields",
        ]),
      ),
    },
    input: Schemas_ListDevicesForUserRequest,
    output: Schemas_ListDevicesForUserResponseContent,
    errors: [
      wickrErrorBadRequestError,
      wickrErrorForbiddenError,
      wickrErrorInternalServerError,
      wickrErrorRateLimitError,
      wickrErrorResourceNotFoundError,
      wickrErrorUnauthorizedError,
      wickrErrorValidationError,
    ],
  }) as const;

const listGuestUsersOperation = () =>
  ({
    name: "ListGuestUsers",
    method: "GET",
    path: "/networks/:networkId/guest-users",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListGuestUsersRequest.mapFields(
        FxStruct_pick(["networkId"]),
      ),
      query: Schemas_ListGuestUsersRequest.mapFields(
        FxStruct_pick([
          "sortDirection",
          "billingPeriod",
          "maxResults",
          "nextToken",
          "sortFields",
          "username",
        ]),
      ),
    },
    input: Schemas_ListGuestUsersRequest,
    output: Schemas_ListGuestUsersResponseContent,
    errors: [
      wickrErrorBadRequestError,
      wickrErrorForbiddenError,
      wickrErrorInternalServerError,
      wickrErrorRateLimitError,
      wickrErrorResourceNotFoundError,
      wickrErrorUnauthorizedError,
      wickrErrorValidationError,
    ],
  }) as const;

const listNetworksOperation = () =>
  ({
    name: "ListNetworks",
    method: "GET",
    path: "/networks",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListNetworksRequest.mapFields(
        FxStruct_pick([
          "sortDirection",
          "maxResults",
          "nextToken",
          "sortFields",
        ]),
      ),
    },
    input: Schemas_ListNetworksRequest,
    output: Schemas_ListNetworksResponseContent,
    errors: [
      wickrErrorBadRequestError,
      wickrErrorForbiddenError,
      wickrErrorInternalServerError,
      wickrErrorRateLimitError,
      wickrErrorUnauthorizedError,
      wickrErrorValidationError,
    ],
  }) as const;

const listSecurityGroupUsersOperation = () =>
  ({
    name: "ListSecurityGroupUsers",
    method: "GET",
    path: "/networks/:networkId/security-groups/:groupId/users",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListSecurityGroupUsersRequest.mapFields(
        FxStruct_pick(["groupId", "networkId"]),
      ),
      query: Schemas_ListSecurityGroupUsersRequest.mapFields(
        FxStruct_pick([
          "sortDirection",
          "nextToken",
          "maxResults",
          "sortFields",
        ]),
      ),
    },
    input: Schemas_ListSecurityGroupUsersRequest,
    output: Schemas_ListSecurityGroupUsersResponseContent,
    errors: [
      wickrErrorBadRequestError,
      wickrErrorForbiddenError,
      wickrErrorInternalServerError,
      wickrErrorRateLimitError,
      wickrErrorResourceNotFoundError,
      wickrErrorUnauthorizedError,
      wickrErrorValidationError,
    ],
  }) as const;

const listSecurityGroupsOperation = () =>
  ({
    name: "ListSecurityGroups",
    method: "GET",
    path: "/networks/:networkId/security-groups",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListSecurityGroupsRequest.mapFields(
        FxStruct_pick(["networkId"]),
      ),
      query: Schemas_ListSecurityGroupsRequest.mapFields(
        FxStruct_pick([
          "sortDirection",
          "nextToken",
          "maxResults",
          "sortFields",
        ]),
      ),
    },
    input: Schemas_ListSecurityGroupsRequest,
    output: Schemas_ListSecurityGroupsResponseContent,
    errors: [
      wickrErrorBadRequestError,
      wickrErrorForbiddenError,
      wickrErrorInternalServerError,
      wickrErrorRateLimitError,
      wickrErrorResourceNotFoundError,
      wickrErrorUnauthorizedError,
      wickrErrorValidationError,
    ],
  }) as const;

const listUsersOperation = () =>
  ({
    name: "ListUsers",
    method: "GET",
    path: "/networks/:networkId/users",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListUsersRequest.mapFields(FxStruct_pick(["networkId"])),
      query: Schemas_ListUsersRequest.mapFields(
        FxStruct_pick([
          "firstName",
          "lastName",
          "sortDirection",
          "nextToken",
          "maxResults",
          "groupId",
          "sortFields",
          "username",
          "status",
        ]),
      ),
    },
    input: Schemas_ListUsersRequest,
    output: Schemas_ListUsersResponseContent,
    errors: [
      wickrErrorBadRequestError,
      wickrErrorForbiddenError,
      wickrErrorInternalServerError,
      wickrErrorRateLimitError,
      wickrErrorResourceNotFoundError,
      wickrErrorUnauthorizedError,
      wickrErrorValidationError,
    ],
  }) as const;

const registerOidcConfigOperation = () =>
  ({
    name: "RegisterOidcConfig",
    method: "POST",
    path: "/networks/:networkId/oidc/save",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_RegisterOidcConfigRequest.mapFields(
        FxStruct_pick(["networkId"]),
      ),
      payload: Schemas_RegisterOidcConfigRequest.mapFields(
        FxStruct_pick([
          "companyId",
          "customUsername",
          "ssoTokenBufferMinutes",
          "extraAuthParams",
          "scopes",
          "secret",
          "userId",
          "issuer",
        ]),
      ),
    },
    input: Schemas_RegisterOidcConfigRequest,
    output: Schemas_RegisterOidcConfigResponseContent,
    errors: [
      wickrErrorBadRequestError,
      wickrErrorForbiddenError,
      wickrErrorInternalServerError,
      wickrErrorRateLimitError,
      wickrErrorResourceNotFoundError,
      wickrErrorUnauthorizedError,
      wickrErrorValidationError,
    ],
  }) as const;

const registerOidcConfigTestOperation = () =>
  ({
    name: "RegisterOidcConfigTest",
    method: "POST",
    path: "/networks/:networkId/oidc/test",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_RegisterOidcConfigTestRequest.mapFields(
        FxStruct_pick(["networkId"]),
      ),
      payload: Schemas_RegisterOidcConfigTestRequest.mapFields(
        FxStruct_pick(["extraAuthParams", "certificate", "scopes", "issuer"]),
      ),
    },
    input: Schemas_RegisterOidcConfigTestRequest,
    output: Schemas_RegisterOidcConfigTestResponseContent,
    errors: [
      wickrErrorBadRequestError,
      wickrErrorForbiddenError,
      wickrErrorInternalServerError,
      wickrErrorRateLimitError,
      wickrErrorResourceNotFoundError,
      wickrErrorUnauthorizedError,
      wickrErrorValidationError,
    ],
  }) as const;

const registerOpentdfConfigOperation = () =>
  ({
    name: "RegisterOpentdfConfig",
    method: "POST",
    path: "/networks/:networkId/tdf",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_RegisterOpentdfConfigRequest.mapFields(
        FxStruct_pick(["networkId"]),
      ),
      query: Schemas_RegisterOpentdfConfigRequest.mapFields(
        FxStruct_pick(["dryRun"]),
      ),
      payload: Schemas_RegisterOpentdfConfigRequest.mapFields(
        FxStruct_pick(["clientId", "provider", "domain", "clientSecret"]),
      ),
    },
    input: Schemas_RegisterOpentdfConfigRequest,
    output: Schemas_RegisterOpentdfConfigResponseContent,
    errors: [
      wickrErrorBadRequestError,
      wickrErrorForbiddenError,
      wickrErrorInternalServerError,
      wickrErrorRateLimitError,
      wickrErrorResourceNotFoundError,
      wickrErrorUnauthorizedError,
      wickrErrorValidationError,
    ],
  }) as const;

const updateBotOperation = () =>
  ({
    name: "UpdateBot",
    method: "PATCH",
    path: "/networks/:networkId/bots/:botId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateBotRequest.mapFields(
        FxStruct_pick(["networkId", "botId"]),
      ),
      payload: Schemas_UpdateBotRequest.mapFields(
        FxStruct_pick(["suspend", "displayName", "groupId", "challenge"]),
      ),
    },
    input: Schemas_UpdateBotRequest,
    output: Schemas_UpdateBotResponseContent,
    errors: [
      wickrErrorBadRequestError,
      wickrErrorForbiddenError,
      wickrErrorInternalServerError,
      wickrErrorRateLimitError,
      wickrErrorResourceNotFoundError,
      wickrErrorUnauthorizedError,
      wickrErrorValidationError,
    ],
  }) as const;

const updateDataRetentionOperation = () =>
  ({
    name: "UpdateDataRetention",
    method: "PATCH",
    path: "/networks/:networkId/data-retention-bots",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateDataRetentionRequest.mapFields(
        FxStruct_pick(["networkId"]),
      ),
      payload: Schemas_UpdateDataRetentionRequest.mapFields(
        FxStruct_pick(["actionType"]),
      ),
    },
    input: Schemas_UpdateDataRetentionRequest,
    output: Schemas_UpdateDataRetentionResponseContent,
    errors: [
      wickrErrorBadRequestError,
      wickrErrorForbiddenError,
      wickrErrorInternalServerError,
      wickrErrorRateLimitError,
      wickrErrorResourceNotFoundError,
      wickrErrorUnauthorizedError,
      wickrErrorValidationError,
    ],
  }) as const;

const updateGuestUserOperation = () =>
  ({
    name: "UpdateGuestUser",
    method: "PATCH",
    path: "/networks/:networkId/guest-users/:usernameHash",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateGuestUserRequest.mapFields(
        FxStruct_pick(["networkId", "usernameHash"]),
      ),
      payload: Schemas_UpdateGuestUserRequest.mapFields(
        FxStruct_pick(["block"]),
      ),
    },
    input: Schemas_UpdateGuestUserRequest,
    output: Schemas_UpdateGuestUserResponseContent,
    errors: [
      wickrErrorBadRequestError,
      wickrErrorForbiddenError,
      wickrErrorInternalServerError,
      wickrErrorRateLimitError,
      wickrErrorResourceNotFoundError,
      wickrErrorUnauthorizedError,
      wickrErrorValidationError,
    ],
  }) as const;

const updateNetworkOperation = () =>
  ({
    name: "UpdateNetwork",
    method: "PATCH",
    path: "/networks/:networkId",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateNetworkRequest.mapFields(
        FxStruct_pick(["networkId"]),
      ),
      headers: Schemas_UpdateNetworkRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          clientToken: "X-Client-Token",
        }),
      ),
      payload: Schemas_UpdateNetworkRequest.mapFields(
        FxStruct_pick(["encryptionKeyArn", "networkName"]),
      ),
    },
    input: Schemas_UpdateNetworkRequest,
    output: Schemas_UpdateNetworkResponseContent,
    errors: [
      wickrErrorBadRequestError,
      wickrErrorForbiddenError,
      wickrErrorInternalServerError,
      wickrErrorRateLimitError,
      wickrErrorResourceNotFoundError,
      wickrErrorUnauthorizedError,
      wickrErrorValidationError,
    ],
  }) as const;

const updateNetworkSettingsOperation = () =>
  ({
    name: "UpdateNetworkSettings",
    method: "PATCH",
    path: "/networks/:networkId/settings",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateNetworkSettingsRequest.mapFields(
        FxStruct_pick(["networkId"]),
      ),
      payload: Schemas_UpdateNetworkSettingsRequest.mapFields(
        FxStruct_pick(["settings"]),
      ),
    },
    input: Schemas_UpdateNetworkSettingsRequest,
    output: Schemas_UpdateNetworkSettingsResponseContent,
    errors: [
      wickrErrorBadRequestError,
      wickrErrorForbiddenError,
      wickrErrorInternalServerError,
      wickrErrorRateLimitError,
      wickrErrorResourceNotFoundError,
      wickrErrorUnauthorizedError,
      wickrErrorValidationError,
    ],
  }) as const;

const updateSecurityGroupOperation = () =>
  ({
    name: "UpdateSecurityGroup",
    method: "PATCH",
    path: "/networks/:networkId/security-groups/:groupId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateSecurityGroupRequest.mapFields(
        FxStruct_pick(["groupId", "networkId"]),
      ),
      payload: Schemas_UpdateSecurityGroupRequest.mapFields(
        FxStruct_pick(["securityGroupSettings", "name"]),
      ),
    },
    input: Schemas_UpdateSecurityGroupRequest,
    output: Schemas_UpdateSecurityGroupResponseContent,
    errors: [
      wickrErrorBadRequestError,
      wickrErrorForbiddenError,
      wickrErrorInternalServerError,
      wickrErrorRateLimitError,
      wickrErrorResourceNotFoundError,
      wickrErrorUnauthorizedError,
      wickrErrorValidationError,
    ],
  }) as const;

const updateUserOperation = () =>
  ({
    name: "UpdateUser",
    method: "PATCH",
    path: "/networks/:networkId/users",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateUserRequest.mapFields(FxStruct_pick(["networkId"])),
      payload: Schemas_UpdateUserRequest.mapFields(
        FxStruct_pick(["userId", "userDetails"]),
      ),
    },
    input: Schemas_UpdateUserRequest,
    output: Schemas_UpdateUserResponseContent,
    errors: [
      wickrErrorBadRequestError,
      wickrErrorForbiddenError,
      wickrErrorInternalServerError,
      wickrErrorRateLimitError,
      wickrErrorResourceNotFoundError,
      wickrErrorUnauthorizedError,
      wickrErrorValidationError,
    ],
  }) as const;

/** Creates multiple users in a specified Wickr network. This operation allows you to provision multiple user accounts simultaneously, optionally specifying security groups, and validation requirements for each user. */
export const makeBatchCreateUser = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(batchCreateUserOperation()),
  );

/** Deletes multiple users from a specified Wickr network. This operation permanently removes user accounts and their associated data from the network. */
export const makeBatchDeleteUser = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(batchDeleteUserOperation()),
  );

/** Looks up multiple user usernames from their unique username hashes (unames). This operation allows you to retrieve the email addresses associated with a list of username hashes. */
export const makeBatchLookupUserUname = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(batchLookupUserUnameOperation()),
  );

/** Resends invitation codes to multiple users who have pending invitations in a Wickr network. This operation is useful when users haven't accepted their initial invitations or when invitations have expired. */
export const makeBatchReinviteUser = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(batchReinviteUserOperation()),
  );

/** Resets multiple devices for a specific user in a Wickr network. This operation forces the selected devices to log out and requires users to re-authenticate, which is useful for security purposes or when devices need to be revoked. */
export const makeBatchResetDevicesForUser = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(batchResetDevicesForUserOperation()),
  );

/** Suspends or unsuspends multiple users in a Wickr network. Suspended users cannot access the network until they are unsuspended. This operation is useful for temporarily restricting access without deleting user accounts. */
export const makeBatchToggleUserSuspendStatus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(batchToggleUserSuspendStatusOperation()),
  );

/** Creates a new bot in a specified Wickr network. Bots are automated accounts that can send and receive messages, enabling integration with external systems and automation of tasks. */
export const makeCreateBot = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(createBotOperation()),
  );

/** Creates a data retention bot in a Wickr network. Data retention bots are specialized bots that handle message archiving and compliance by capturing and storing messages for regulatory or organizational requirements. */
export const makeCreateDataRetentionBot = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(createDataRetentionBotOperation()),
  );

/** Creates a new challenge password for the data retention bot. This password is used for authentication when the bot connects to the network. */
export const makeCreateDataRetentionBotChallenge = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(createDataRetentionBotChallengeOperation()),
  );

/** Creates a new Wickr network with specified access level and configuration. This operation provisions a new communication network for your organization. */
export const makeCreateNetwork = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(createNetworkOperation()),
  );

/** Creates a new security group in a Wickr network. Security groups allow you to organize users and control their permissions, features, and security settings. */
export const makeCreateSecurityGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(createSecurityGroupOperation()),
  );

/** Deletes a bot from a specified Wickr network. This operation permanently removes the bot account and its associated data from the network. */
export const makeDeleteBot = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(deleteBotOperation()),
  );

/** Deletes the data retention bot from a Wickr network. This operation permanently removes the bot and all its associated data from the database. */
export const makeDeleteDataRetentionBot = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(deleteDataRetentionBotOperation()),
  );

/** Deletes a Wickr network and all its associated resources, including users, bots, security groups, and settings. This operation is permanent and cannot be undone. */
export const makeDeleteNetwork = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(deleteNetworkOperation()),
  );

/** Deletes a security group from a Wickr network. This operation cannot be performed on the default security group. */
export const makeDeleteSecurityGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(deleteSecurityGroupOperation()),
  );

/** Retrieves detailed information about a specific bot in a Wickr network, including its status, group membership, and authentication details. */
export const makeGetBot = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(getBotOperation()),
  );

/** Retrieves the count of bots in a Wickr network, categorized by their status (pending, active, and total). */
export const makeGetBotsCount = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(getBotsCountOperation()),
  );

/** Retrieves information about the data retention bot in a Wickr network, including its status and whether the data retention service is enabled. */
export const makeGetDataRetentionBot = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(getDataRetentionBotOperation()),
  );

/** Retrieves historical guest user count data for a Wickr network, showing the number of guest users per billing period over the past 90 days. */
export const makeGetGuestUserHistoryCount = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(getGuestUserHistoryCountOperation()),
  );

/** Retrieves detailed information about a specific Wickr network, including its configuration, access level, and status. */
export const makeGetNetwork = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(getNetworkOperation()),
  );

/** Retrieves all network-level settings for a Wickr network, including client metrics, data retention, and other configuration options. */
export const makeGetNetworkSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(getNetworkSettingsOperation()),
  );

/** Retrieves the OpenID Connect (OIDC) configuration for a Wickr network, including SSO settings and optional token information if access token parameters are provided. */
export const makeGetOidcInfo = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(getOidcInfoOperation()),
  );

/** Retrieves the OpenTDF integration configuration for a Wickr network. */
export const makeGetOpentdfConfig = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(getOpentdfConfigOperation()),
  );

/** Retrieves detailed information about a specific security group in a Wickr network, including its settings, member counts, and configuration. */
export const makeGetSecurityGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(getSecurityGroupOperation()),
  );

/** Retrieves detailed information about a specific user in a Wickr network, including their profile, status, and activity history. */
export const makeGetUser = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(getUserOperation()),
  );

/** Retrieves the count of users in a Wickr network, categorized by their status (pending, active, rejected) and showing how many users can still be added. */
export const makeGetUsersCount = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(getUsersCountOperation()),
  );

/** Retrieves a paginated list of guest users who have been blocked from a Wickr network. You can filter and sort the results. This call returns one page. Use listBlockedGuestUsersPages to read subsequent pages. */
export const makeListBlockedGuestUsers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(listBlockedGuestUsersOperation()),
  );

/** Retrieves a paginated list of bots in a specified Wickr network. You can filter and sort the results based on various criteria. This call returns one page. Use listBotsPages to read subsequent pages. */
export const makeListBots = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(listBotsOperation()),
  );

/** Retrieves a paginated list of devices associated with a specific user in a Wickr network. This operation returns information about all devices where the user has logged into Wickr. This call returns one page. Use listDevicesForUserPages to read subsequent pages. */
export const makeListDevicesForUser = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(listDevicesForUserOperation()),
  );

/** Retrieves a paginated list of guest users who have communicated with your Wickr network. Guest users are external users from federated networks who can communicate with network members. This call returns one page. Use listGuestUsersPages to read subsequent pages. */
export const makeListGuestUsers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(listGuestUsersOperation()),
  );

/** Retrieves a paginated list of all Wickr networks associated with your Amazon Web Services account. You can sort the results by network ID or name. This call returns one page. Use listNetworksPages to read subsequent pages. */
export const makeListNetworks = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(listNetworksOperation()),
  );

/** Retrieves a paginated list of users who belong to a specific security group in a Wickr network. This call returns one page. Use listSecurityGroupUsersPages to read subsequent pages. */
export const makeListSecurityGroupUsers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(listSecurityGroupUsersOperation()),
  );

/** Retrieves a paginated list of security groups in a specified Wickr network. You can sort the results by various criteria. This call returns one page. Use listSecurityGroupsPages to read subsequent pages. */
export const makeListSecurityGroups = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(listSecurityGroupsOperation()),
  );

/** Retrieves a paginated list of users in a specified Wickr network. You can filter and sort the results based on various criteria such as name, status, or security group membership. This call returns one page. Use listUsersPages to read subsequent pages. */
export const makeListUsers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(listUsersOperation()),
  );

/** Registers and saves an OpenID Connect (OIDC) configuration for a Wickr network, enabling Single Sign-On (SSO) authentication through an identity provider. */
export const makeRegisterOidcConfig = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(registerOidcConfigOperation()),
  );

/** Tests an OpenID Connect (OIDC) configuration for a Wickr network by validating the connection to the identity provider and retrieving its supported capabilities. */
export const makeRegisterOidcConfigTest = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(registerOidcConfigTestOperation()),
  );

/** Registers and saves OpenTDF configuration for a Wickr network, enabling attribute-based access control for Wickr through an OpenTDF provider. */
export const makeRegisterOpentdfConfig = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(registerOpentdfConfigOperation()),
  );

/** Updates the properties of an existing bot in a Wickr network. This operation allows you to modify the bot's display name, security group, password, or suspension status. */
export const makeUpdateBot = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(updateBotOperation()),
  );

/** Updates the data retention bot settings, allowing you to enable or disable the data retention service, or acknowledge the public key message. */
export const makeUpdateDataRetention = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(updateDataRetentionOperation()),
  );

/** Updates the block status of a guest user in a Wickr network. This operation allows you to block or unblock a guest user from accessing the network. */
export const makeUpdateGuestUser = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(updateGuestUserOperation()),
  );

/** Updates the properties of an existing Wickr network, such as its name or encryption key configuration. */
export const makeUpdateNetwork = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(updateNetworkOperation()),
  );

/** Updates network-level settings for a Wickr network. You can modify settings such as client metrics, data retention, and other network-wide options. */
export const makeUpdateNetworkSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(updateNetworkSettingsOperation()),
  );

/** Updates the properties of an existing security group in a Wickr network, such as its name or settings. */
export const makeUpdateSecurityGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(updateSecurityGroupOperation()),
  );

/** Updates the properties of an existing user in a Wickr network. This operation allows you to modify the user's name, password, security group membership, and invite code settings. */
export const makeUpdateUser = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(updateUserOperation()),
  );

/** The makeWickrClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeWickrClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(wickrService);
    const bindOperationPages = aws.bindOperationPages(wickrService);
    const listBlockedGuestUsersOperationDefinition =
      listBlockedGuestUsersOperation();
    const listBotsOperationDefinition = listBotsOperation();
    const listDevicesForUserOperationDefinition = listDevicesForUserOperation();
    const listGuestUsersOperationDefinition = listGuestUsersOperation();
    const listNetworksOperationDefinition = listNetworksOperation();
    const listSecurityGroupUsersOperationDefinition =
      listSecurityGroupUsersOperation();
    const listSecurityGroupsOperationDefinition = listSecurityGroupsOperation();
    const listUsersOperationDefinition = listUsersOperation();
    return {
      /** Creates multiple users in a specified Wickr network. This operation allows you to provision multiple user accounts simultaneously, optionally specifying security groups, and validation requirements for each user. */
      batchCreateUser: bindOperation(batchCreateUserOperation()),
      /** Deletes multiple users from a specified Wickr network. This operation permanently removes user accounts and their associated data from the network. */
      batchDeleteUser: bindOperation(batchDeleteUserOperation()),
      /** Looks up multiple user usernames from their unique username hashes (unames). This operation allows you to retrieve the email addresses associated with a list of username hashes. */
      batchLookupUserUname: bindOperation(batchLookupUserUnameOperation()),
      /** Resends invitation codes to multiple users who have pending invitations in a Wickr network. This operation is useful when users haven't accepted their initial invitations or when invitations have expired. */
      batchReinviteUser: bindOperation(batchReinviteUserOperation()),
      /** Resets multiple devices for a specific user in a Wickr network. This operation forces the selected devices to log out and requires users to re-authenticate, which is useful for security purposes or when devices need to be revoked. */
      batchResetDevicesForUser: bindOperation(
        batchResetDevicesForUserOperation(),
      ),
      /** Suspends or unsuspends multiple users in a Wickr network. Suspended users cannot access the network until they are unsuspended. This operation is useful for temporarily restricting access without deleting user accounts. */
      batchToggleUserSuspendStatus: bindOperation(
        batchToggleUserSuspendStatusOperation(),
      ),
      /** Creates a new bot in a specified Wickr network. Bots are automated accounts that can send and receive messages, enabling integration with external systems and automation of tasks. */
      createBot: bindOperation(createBotOperation()),
      /** Creates a data retention bot in a Wickr network. Data retention bots are specialized bots that handle message archiving and compliance by capturing and storing messages for regulatory or organizational requirements. */
      createDataRetentionBot: bindOperation(createDataRetentionBotOperation()),
      /** Creates a new challenge password for the data retention bot. This password is used for authentication when the bot connects to the network. */
      createDataRetentionBotChallenge: bindOperation(
        createDataRetentionBotChallengeOperation(),
      ),
      /** Creates a new Wickr network with specified access level and configuration. This operation provisions a new communication network for your organization. */
      createNetwork: bindOperation(createNetworkOperation()),
      /** Creates a new security group in a Wickr network. Security groups allow you to organize users and control their permissions, features, and security settings. */
      createSecurityGroup: bindOperation(createSecurityGroupOperation()),
      /** Deletes a bot from a specified Wickr network. This operation permanently removes the bot account and its associated data from the network. */
      deleteBot: bindOperation(deleteBotOperation()),
      /** Deletes the data retention bot from a Wickr network. This operation permanently removes the bot and all its associated data from the database. */
      deleteDataRetentionBot: bindOperation(deleteDataRetentionBotOperation()),
      /** Deletes a Wickr network and all its associated resources, including users, bots, security groups, and settings. This operation is permanent and cannot be undone. */
      deleteNetwork: bindOperation(deleteNetworkOperation()),
      /** Deletes a security group from a Wickr network. This operation cannot be performed on the default security group. */
      deleteSecurityGroup: bindOperation(deleteSecurityGroupOperation()),
      /** Retrieves detailed information about a specific bot in a Wickr network, including its status, group membership, and authentication details. */
      getBot: bindOperation(getBotOperation()),
      /** Retrieves the count of bots in a Wickr network, categorized by their status (pending, active, and total). */
      getBotsCount: bindOperation(getBotsCountOperation()),
      /** Retrieves information about the data retention bot in a Wickr network, including its status and whether the data retention service is enabled. */
      getDataRetentionBot: bindOperation(getDataRetentionBotOperation()),
      /** Retrieves historical guest user count data for a Wickr network, showing the number of guest users per billing period over the past 90 days. */
      getGuestUserHistoryCount: bindOperation(
        getGuestUserHistoryCountOperation(),
      ),
      /** Retrieves detailed information about a specific Wickr network, including its configuration, access level, and status. */
      getNetwork: bindOperation(getNetworkOperation()),
      /** Retrieves all network-level settings for a Wickr network, including client metrics, data retention, and other configuration options. */
      getNetworkSettings: bindOperation(getNetworkSettingsOperation()),
      /** Retrieves the OpenID Connect (OIDC) configuration for a Wickr network, including SSO settings and optional token information if access token parameters are provided. */
      getOidcInfo: bindOperation(getOidcInfoOperation()),
      /** Retrieves the OpenTDF integration configuration for a Wickr network. */
      getOpentdfConfig: bindOperation(getOpentdfConfigOperation()),
      /** Retrieves detailed information about a specific security group in a Wickr network, including its settings, member counts, and configuration. */
      getSecurityGroup: bindOperation(getSecurityGroupOperation()),
      /** Retrieves detailed information about a specific user in a Wickr network, including their profile, status, and activity history. */
      getUser: bindOperation(getUserOperation()),
      /** Retrieves the count of users in a Wickr network, categorized by their status (pending, active, rejected) and showing how many users can still be added. */
      getUsersCount: bindOperation(getUsersCountOperation()),
      /** Retrieves a paginated list of guest users who have been blocked from a Wickr network. You can filter and sort the results. This call returns one page. Use listBlockedGuestUsersPages to read subsequent pages. */
      listBlockedGuestUsers: bindOperation(
        listBlockedGuestUsersOperationDefinition,
      ),
      /** Retrieves a paginated list of bots in a specified Wickr network. You can filter and sort the results based on various criteria. This call returns one page. Use listBotsPages to read subsequent pages. */
      listBots: bindOperation(listBotsOperationDefinition),
      /** Retrieves a paginated list of devices associated with a specific user in a Wickr network. This operation returns information about all devices where the user has logged into Wickr. This call returns one page. Use listDevicesForUserPages to read subsequent pages. */
      listDevicesForUser: bindOperation(listDevicesForUserOperationDefinition),
      /** Retrieves a paginated list of guest users who have communicated with your Wickr network. Guest users are external users from federated networks who can communicate with network members. This call returns one page. Use listGuestUsersPages to read subsequent pages. */
      listGuestUsers: bindOperation(listGuestUsersOperationDefinition),
      /** Retrieves a paginated list of all Wickr networks associated with your Amazon Web Services account. You can sort the results by network ID or name. This call returns one page. Use listNetworksPages to read subsequent pages. */
      listNetworks: bindOperation(listNetworksOperationDefinition),
      /** Retrieves a paginated list of users who belong to a specific security group in a Wickr network. This call returns one page. Use listSecurityGroupUsersPages to read subsequent pages. */
      listSecurityGroupUsers: bindOperation(
        listSecurityGroupUsersOperationDefinition,
      ),
      /** Retrieves a paginated list of security groups in a specified Wickr network. You can sort the results by various criteria. This call returns one page. Use listSecurityGroupsPages to read subsequent pages. */
      listSecurityGroups: bindOperation(listSecurityGroupsOperationDefinition),
      /** Retrieves a paginated list of users in a specified Wickr network. You can filter and sort the results based on various criteria such as name, status, or security group membership. This call returns one page. Use listUsersPages to read subsequent pages. */
      listUsers: bindOperation(listUsersOperationDefinition),
      /** Registers and saves an OpenID Connect (OIDC) configuration for a Wickr network, enabling Single Sign-On (SSO) authentication through an identity provider. */
      registerOidcConfig: bindOperation(registerOidcConfigOperation()),
      /** Tests an OpenID Connect (OIDC) configuration for a Wickr network by validating the connection to the identity provider and retrieving its supported capabilities. */
      registerOidcConfigTest: bindOperation(registerOidcConfigTestOperation()),
      /** Registers and saves OpenTDF configuration for a Wickr network, enabling attribute-based access control for Wickr through an OpenTDF provider. */
      registerOpentdfConfig: bindOperation(registerOpentdfConfigOperation()),
      /** Updates the properties of an existing bot in a Wickr network. This operation allows you to modify the bot's display name, security group, password, or suspension status. */
      updateBot: bindOperation(updateBotOperation()),
      /** Updates the data retention bot settings, allowing you to enable or disable the data retention service, or acknowledge the public key message. */
      updateDataRetention: bindOperation(updateDataRetentionOperation()),
      /** Updates the block status of a guest user in a Wickr network. This operation allows you to block or unblock a guest user from accessing the network. */
      updateGuestUser: bindOperation(updateGuestUserOperation()),
      /** Updates the properties of an existing Wickr network, such as its name or encryption key configuration. */
      updateNetwork: bindOperation(updateNetworkOperation()),
      /** Updates network-level settings for a Wickr network. You can modify settings such as client metrics, data retention, and other network-wide options. */
      updateNetworkSettings: bindOperation(updateNetworkSettingsOperation()),
      /** Updates the properties of an existing security group in a Wickr network, such as its name or settings. */
      updateSecurityGroup: bindOperation(updateSecurityGroupOperation()),
      /** Updates the properties of an existing user in a Wickr network. This operation allows you to modify the user's name, password, security group membership, and invite code settings. */
      updateUser: bindOperation(updateUserOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listBlockedGuestUsersPages: bindOperationPages(
        listBlockedGuestUsersOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listBotsPages: bindOperationPages(listBotsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDevicesForUserPages: bindOperationPages(
        listDevicesForUserOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listGuestUsersPages: bindOperationPages(
        listGuestUsersOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listNetworksPages: bindOperationPages(listNetworksOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSecurityGroupUsersPages: bindOperationPages(
        listSecurityGroupUsersOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSecurityGroupsPages: bindOperationPages(
        listSecurityGroupsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listUsersPages: bindOperationPages(listUsersOperationDefinition),
    };
  },
);
