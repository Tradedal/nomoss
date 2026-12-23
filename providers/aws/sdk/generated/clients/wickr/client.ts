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
  BadRequestError,
  BatchCreateUserRequest,
  BatchCreateUserResponseContent,
  BatchDeleteUserRequest,
  BatchDeleteUserResponseContent,
  BatchLookupUserUnameRequest,
  BatchLookupUserUnameResponseContent,
  BatchReinviteUserRequest,
  BatchReinviteUserResponseContent,
  BatchResetDevicesForUserRequest,
  BatchResetDevicesForUserResponseContent,
  BatchToggleUserSuspendStatusRequest,
  BatchToggleUserSuspendStatusResponseContent,
  CreateBotRequest,
  CreateBotResponseContent,
  CreateDataRetentionBotChallengeRequest,
  CreateDataRetentionBotChallengeResponseContent,
  CreateDataRetentionBotRequest,
  CreateDataRetentionBotResponseContent,
  CreateNetworkRequest,
  CreateNetworkResponseContent,
  CreateSecurityGroupRequest,
  CreateSecurityGroupResponseContent,
  DeleteBotRequest,
  DeleteBotResponseContent,
  DeleteDataRetentionBotRequest,
  DeleteDataRetentionBotResponseContent,
  DeleteNetworkRequest,
  DeleteNetworkResponseContent,
  DeleteSecurityGroupRequest,
  DeleteSecurityGroupResponseContent,
  ForbiddenError,
  GetBotRequest,
  GetBotResponseContent,
  GetBotsCountRequest,
  GetBotsCountResponseContent,
  GetDataRetentionBotRequest,
  GetDataRetentionBotResponseContent,
  GetGuestUserHistoryCountRequest,
  GetGuestUserHistoryCountResponseContent,
  GetNetworkRequest,
  GetNetworkResponseContent,
  GetNetworkSettingsRequest,
  GetNetworkSettingsResponseContent,
  GetOidcInfoRequest,
  GetOidcInfoResponseContent,
  GetOpentdfConfigRequest,
  GetOpentdfConfigResponseContent,
  GetSecurityGroupRequest,
  GetSecurityGroupResponseContent,
  GetServerlessDataRetentionResourcesRequest,
  GetServerlessDataRetentionResourcesResponseContent,
  GetUserRequest,
  GetUserResponseContent,
  GetUsersCountRequest,
  GetUsersCountResponseContent,
  InternalServerError,
  ListBlockedGuestUsersRequest,
  ListBlockedGuestUsersResponseContent,
  ListBotsRequest,
  ListBotsResponseContent,
  ListDevicesForUserRequest,
  ListDevicesForUserResponseContent,
  ListGuestUsersRequest,
  ListGuestUsersResponseContent,
  ListNetworksRequest,
  ListNetworksResponseContent,
  ListSecurityGroupsRequest,
  ListSecurityGroupsResponseContent,
  ListSecurityGroupUsersRequest,
  ListSecurityGroupUsersResponseContent,
  ListTagsForResourceRequest,
  ListTagsForResourceResponseContent,
  ListUsersRequest,
  ListUsersResponseContent,
  PutServerlessDataRetentionResourcesRequest,
  PutServerlessDataRetentionResourcesResponseContent,
  RateLimitError,
  RegisterOidcConfigRequest,
  RegisterOidcConfigResponseContent,
  RegisterOidcConfigTestRequest,
  RegisterOidcConfigTestResponseContent,
  RegisterOpentdfConfigRequest,
  RegisterOpentdfConfigResponseContent,
  RegisterServerlessDataRetentionPortfolioRequest,
  RegisterServerlessDataRetentionPortfolioResponseContent,
  ResourceNotFoundError,
  StartServerlessDataRetentionBotDeviceRequest,
  StartServerlessDataRetentionBotDeviceResponseContent,
  StopDataRetentionBotDeviceRequest,
  StopDataRetentionBotDeviceResponseContent,
  TagResourceRequest,
  UnauthorizedError,
  UntagResourceRequest,
  UpdateBotRequest,
  UpdateBotResponseContent,
  UpdateDataRetentionRequest,
  UpdateDataRetentionResponseContent,
  UpdateGuestUserRequest,
  UpdateGuestUserResponseContent,
  UpdateNetworkRequest,
  UpdateNetworkResponseContent,
  UpdateNetworkSettingsRequest,
  UpdateNetworkSettingsResponseContent,
  UpdateSecurityGroupRequest,
  UpdateSecurityGroupResponseContent,
  UpdateUserRequest,
  UpdateUserResponseContent,
  ValidationError,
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
  schema: BadRequestError,
};

const wickrErrorForbiddenError = {
  name: "ForbiddenError",
  retryable: null,
  schema: ForbiddenError,
};

const wickrErrorInternalServerError = {
  name: "InternalServerError",
  retryable: null,
  schema: InternalServerError,
};

const wickrErrorRateLimitError = {
  name: "RateLimitError",
  retryable: null,
  schema: RateLimitError,
};

const wickrErrorResourceNotFoundError = {
  name: "ResourceNotFoundError",
  retryable: null,
  schema: ResourceNotFoundError,
};

const wickrErrorUnauthorizedError = {
  name: "UnauthorizedError",
  retryable: null,
  schema: UnauthorizedError,
};

const wickrErrorValidationError = {
  name: "ValidationError",
  retryable: null,
  schema: ValidationError,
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
      params: BatchCreateUserRequest.mapFields(pick(["networkId"])),
      headers: BatchCreateUserRequest.mapFields(pick(["clientToken"])).pipe(
        encodeKeys({
          clientToken: "X-Client-Token",
        }),
      ),
      payload: BatchCreateUserRequest.mapFields(pick(["users"])),
    },
    input: BatchCreateUserRequest,
    output: BatchCreateUserResponseContent,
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
      params: BatchDeleteUserRequest.mapFields(pick(["networkId"])),
      headers: BatchDeleteUserRequest.mapFields(pick(["clientToken"])).pipe(
        encodeKeys({
          clientToken: "X-Client-Token",
        }),
      ),
      payload: BatchDeleteUserRequest.mapFields(pick(["userIds"])),
    },
    input: BatchDeleteUserRequest,
    output: BatchDeleteUserResponseContent,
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
      params: BatchLookupUserUnameRequest.mapFields(pick(["networkId"])),
      headers: BatchLookupUserUnameRequest.mapFields(
        pick(["clientToken"]),
      ).pipe(
        encodeKeys({
          clientToken: "X-Client-Token",
        }),
      ),
      payload: BatchLookupUserUnameRequest.mapFields(pick(["unames"])),
    },
    input: BatchLookupUserUnameRequest,
    output: BatchLookupUserUnameResponseContent,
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
      params: BatchReinviteUserRequest.mapFields(pick(["networkId"])),
      headers: BatchReinviteUserRequest.mapFields(pick(["clientToken"])).pipe(
        encodeKeys({
          clientToken: "X-Client-Token",
        }),
      ),
      payload: BatchReinviteUserRequest.mapFields(pick(["userIds"])),
    },
    input: BatchReinviteUserRequest,
    output: BatchReinviteUserResponseContent,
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
      params: BatchResetDevicesForUserRequest.mapFields(
        pick(["networkId", "userId"]),
      ),
      headers: BatchResetDevicesForUserRequest.mapFields(
        pick(["clientToken"]),
      ).pipe(
        encodeKeys({
          clientToken: "X-Client-Token",
        }),
      ),
      payload: BatchResetDevicesForUserRequest.mapFields(pick(["appIds"])),
    },
    input: BatchResetDevicesForUserRequest,
    output: BatchResetDevicesForUserResponseContent,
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
      params: BatchToggleUserSuspendStatusRequest.mapFields(
        pick(["networkId"]),
      ),
      query: BatchToggleUserSuspendStatusRequest.mapFields(pick(["suspend"])),
      headers: BatchToggleUserSuspendStatusRequest.mapFields(
        pick(["clientToken"]),
      ).pipe(
        encodeKeys({
          clientToken: "X-Client-Token",
        }),
      ),
      payload: BatchToggleUserSuspendStatusRequest.mapFields(pick(["userIds"])),
    },
    input: BatchToggleUserSuspendStatusRequest,
    output: BatchToggleUserSuspendStatusResponseContent,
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
      params: CreateBotRequest.mapFields(pick(["networkId"])),
      payload: CreateBotRequest.mapFields(
        pick(["displayName", "groupId", "challenge", "username"]),
      ),
    },
    input: CreateBotRequest,
    output: CreateBotResponseContent,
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
      params: CreateDataRetentionBotRequest.mapFields(pick(["networkId"])),
    },
    input: CreateDataRetentionBotRequest,
    output: CreateDataRetentionBotResponseContent,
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
      params: CreateDataRetentionBotChallengeRequest.mapFields(
        pick(["networkId"]),
      ),
    },
    input: CreateDataRetentionBotChallengeRequest,
    output: CreateDataRetentionBotChallengeResponseContent,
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
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      headers: CreateNetworkRequest.mapFields(pick(["clientToken"])).pipe(
        encodeKeys({
          clientToken: "X-Client-Token",
        }),
      ),
      payload: CreateNetworkRequest.mapFields(
        pick([
          "enablePremiumFreeTrial",
          "encryptionKeyArn",
          "accessLevel",
          "networkName",
          "tags",
        ]),
      ),
    },
    input: CreateNetworkRequest,
    output: CreateNetworkResponseContent,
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
      params: CreateSecurityGroupRequest.mapFields(pick(["networkId"])),
      headers: CreateSecurityGroupRequest.mapFields(pick(["clientToken"])).pipe(
        encodeKeys({
          clientToken: "X-Client-Token",
        }),
      ),
      payload: CreateSecurityGroupRequest.mapFields(
        pick(["securityGroupSettings", "name"]),
      ),
    },
    input: CreateSecurityGroupRequest,
    output: CreateSecurityGroupResponseContent,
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
      params: DeleteBotRequest.mapFields(pick(["networkId", "botId"])),
    },
    input: DeleteBotRequest,
    output: DeleteBotResponseContent,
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
      params: DeleteDataRetentionBotRequest.mapFields(pick(["networkId"])),
    },
    input: DeleteDataRetentionBotRequest,
    output: DeleteDataRetentionBotResponseContent,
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
      params: DeleteNetworkRequest.mapFields(pick(["networkId"])),
      headers: DeleteNetworkRequest.mapFields(pick(["clientToken"])).pipe(
        encodeKeys({
          clientToken: "X-Client-Token",
        }),
      ),
    },
    input: DeleteNetworkRequest,
    output: DeleteNetworkResponseContent,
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
      params: DeleteSecurityGroupRequest.mapFields(
        pick(["groupId", "networkId"]),
      ),
    },
    input: DeleteSecurityGroupRequest,
    output: DeleteSecurityGroupResponseContent,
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
      params: GetBotRequest.mapFields(pick(["networkId", "botId"])),
    },
    input: GetBotRequest,
    output: GetBotResponseContent,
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
      params: GetBotsCountRequest.mapFields(pick(["networkId"])),
    },
    input: GetBotsCountRequest,
    output: GetBotsCountResponseContent,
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
      params: GetDataRetentionBotRequest.mapFields(pick(["networkId"])),
    },
    input: GetDataRetentionBotRequest,
    output: GetDataRetentionBotResponseContent,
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
      params: GetGuestUserHistoryCountRequest.mapFields(pick(["networkId"])),
    },
    input: GetGuestUserHistoryCountRequest,
    output: GetGuestUserHistoryCountResponseContent,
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
      params: GetNetworkRequest.mapFields(pick(["networkId"])),
    },
    input: GetNetworkRequest,
    output: GetNetworkResponseContent,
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
      params: GetNetworkSettingsRequest.mapFields(pick(["networkId"])),
    },
    input: GetNetworkSettingsRequest,
    output: GetNetworkSettingsResponseContent,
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
      params: GetOidcInfoRequest.mapFields(pick(["networkId"])),
      query: GetOidcInfoRequest.mapFields(
        pick([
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
    input: GetOidcInfoRequest,
    output: GetOidcInfoResponseContent,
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
      params: GetOpentdfConfigRequest.mapFields(pick(["networkId"])),
    },
    input: GetOpentdfConfigRequest,
    output: GetOpentdfConfigResponseContent,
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
      params: GetSecurityGroupRequest.mapFields(pick(["groupId", "networkId"])),
    },
    input: GetSecurityGroupRequest,
    output: GetSecurityGroupResponseContent,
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

const getServerlessDataRetentionResourcesOperation = () =>
  ({
    name: "GetServerlessDataRetentionResources",
    method: "GET",
    path: "/networks/:networkId/data-retention-bots/serverless/resources",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetServerlessDataRetentionResourcesRequest.mapFields(
        pick(["networkId"]),
      ),
    },
    input: GetServerlessDataRetentionResourcesRequest,
    output: GetServerlessDataRetentionResourcesResponseContent,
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
      params: GetUserRequest.mapFields(pick(["networkId", "userId"])),
      query: GetUserRequest.mapFields(pick(["startTime", "endTime"])),
    },
    input: GetUserRequest,
    output: GetUserResponseContent,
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
      params: GetUsersCountRequest.mapFields(pick(["networkId"])),
    },
    input: GetUsersCountRequest,
    output: GetUsersCountResponseContent,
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
      params: ListBlockedGuestUsersRequest.mapFields(pick(["networkId"])),
      query: ListBlockedGuestUsersRequest.mapFields(
        pick([
          "sortDirection",
          "maxResults",
          "nextToken",
          "admin",
          "sortFields",
          "username",
        ]),
      ),
    },
    input: ListBlockedGuestUsersRequest,
    output: ListBlockedGuestUsersResponseContent,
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
      params: ListBotsRequest.mapFields(pick(["networkId"])),
      query: ListBotsRequest.mapFields(
        pick([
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
    input: ListBotsRequest,
    output: ListBotsResponseContent,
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
      params: ListDevicesForUserRequest.mapFields(
        pick(["networkId", "userId"]),
      ),
      query: ListDevicesForUserRequest.mapFields(
        pick(["sortDirection", "nextToken", "maxResults", "sortFields"]),
      ),
    },
    input: ListDevicesForUserRequest,
    output: ListDevicesForUserResponseContent,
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
      params: ListGuestUsersRequest.mapFields(pick(["networkId"])),
      query: ListGuestUsersRequest.mapFields(
        pick([
          "sortDirection",
          "billingPeriod",
          "maxResults",
          "nextToken",
          "sortFields",
          "username",
        ]),
      ),
    },
    input: ListGuestUsersRequest,
    output: ListGuestUsersResponseContent,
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
      query: ListNetworksRequest.mapFields(
        pick(["sortDirection", "maxResults", "nextToken", "sortFields"]),
      ),
    },
    input: ListNetworksRequest,
    output: ListNetworksResponseContent,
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
      params: ListSecurityGroupUsersRequest.mapFields(
        pick(["groupId", "networkId"]),
      ),
      query: ListSecurityGroupUsersRequest.mapFields(
        pick(["sortDirection", "nextToken", "maxResults", "sortFields"]),
      ),
    },
    input: ListSecurityGroupUsersRequest,
    output: ListSecurityGroupUsersResponseContent,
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
      params: ListSecurityGroupsRequest.mapFields(pick(["networkId"])),
      query: ListSecurityGroupsRequest.mapFields(
        pick(["sortDirection", "nextToken", "maxResults", "sortFields"]),
      ),
    },
    input: ListSecurityGroupsRequest,
    output: ListSecurityGroupsResponseContent,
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

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/tags/:arn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListTagsForResourceRequest.mapFields(pick(["arn"])),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponseContent,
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
      params: ListUsersRequest.mapFields(pick(["networkId"])),
      query: ListUsersRequest.mapFields(
        pick([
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
    input: ListUsersRequest,
    output: ListUsersResponseContent,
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

const putServerlessDataRetentionResourcesOperation = () =>
  ({
    name: "PutServerlessDataRetentionResources",
    method: "PUT",
    path: "/networks/:networkId/data-retention-bots/serverless/resources",
    rest: {
      status: 200,
    },
    requestFields: {
      params: PutServerlessDataRetentionResourcesRequest.mapFields(
        pick(["networkId"]),
      ),
      payload: PutServerlessDataRetentionResourcesRequest.mapFields(
        pick(["kmsKeyArn", "s3BucketName", "passwordRecoveryKmsKeyArn"]),
      ),
    },
    input: PutServerlessDataRetentionResourcesRequest,
    output: PutServerlessDataRetentionResourcesResponseContent,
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
      params: RegisterOidcConfigRequest.mapFields(pick(["networkId"])),
      payload: RegisterOidcConfigRequest.mapFields(
        pick([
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
    input: RegisterOidcConfigRequest,
    output: RegisterOidcConfigResponseContent,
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
      params: RegisterOidcConfigTestRequest.mapFields(pick(["networkId"])),
      payload: RegisterOidcConfigTestRequest.mapFields(
        pick(["extraAuthParams", "certificate", "scopes", "issuer"]),
      ),
    },
    input: RegisterOidcConfigTestRequest,
    output: RegisterOidcConfigTestResponseContent,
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
      params: RegisterOpentdfConfigRequest.mapFields(pick(["networkId"])),
      query: RegisterOpentdfConfigRequest.mapFields(pick(["dryRun"])),
      payload: RegisterOpentdfConfigRequest.mapFields(
        pick(["clientId", "provider", "domain", "clientSecret"]),
      ),
    },
    input: RegisterOpentdfConfigRequest,
    output: RegisterOpentdfConfigResponseContent,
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

const registerServerlessDataRetentionPortfolioOperation = () =>
  ({
    name: "RegisterServerlessDataRetentionPortfolio",
    method: "POST",
    path: "/networks/:networkId/data-retention-bots/serverless/portfolio",
    rest: {
      status: 200,
    },
    requestFields: {
      params: RegisterServerlessDataRetentionPortfolioRequest.mapFields(
        pick(["networkId"]),
      ),
    },
    input: RegisterServerlessDataRetentionPortfolioRequest,
    output: RegisterServerlessDataRetentionPortfolioResponseContent,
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

const startServerlessDataRetentionBotDeviceOperation = () =>
  ({
    name: "StartServerlessDataRetentionBotDevice",
    method: "POST",
    path: "/networks/:networkId/data-retention-bots/device/start",
    rest: {
      status: 200,
    },
    requestFields: {
      params: StartServerlessDataRetentionBotDeviceRequest.mapFields(
        pick(["networkId"]),
      ),
    },
    input: StartServerlessDataRetentionBotDeviceRequest,
    output: StartServerlessDataRetentionBotDeviceResponseContent,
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

const stopDataRetentionBotDeviceOperation = () =>
  ({
    name: "StopDataRetentionBotDevice",
    method: "POST",
    path: "/networks/:networkId/data-retention-bots/device/stop",
    rest: {
      status: 200,
    },
    requestFields: {
      params: StopDataRetentionBotDeviceRequest.mapFields(pick(["networkId"])),
      payload: StopDataRetentionBotDeviceRequest.mapFields(
        pick(["dataRetentionType"]),
      ),
    },
    input: StopDataRetentionBotDeviceRequest,
    output: StopDataRetentionBotDeviceResponseContent,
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

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tags/:arn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: TagResourceRequest.mapFields(pick(["arn"])),
      payload: TagResourceRequest.mapFields(pick(["tags"])),
    },
    input: TagResourceRequest,
    output: Empty(200),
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

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/tags/:arn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UntagResourceRequest.mapFields(pick(["arn"])),
      query: UntagResourceRequest.mapFields(pick(["tagKeys"])),
    },
    input: UntagResourceRequest,
    output: Empty(200),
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
      params: UpdateBotRequest.mapFields(pick(["networkId", "botId"])),
      payload: UpdateBotRequest.mapFields(
        pick(["suspend", "displayName", "groupId", "challenge"]),
      ),
    },
    input: UpdateBotRequest,
    output: UpdateBotResponseContent,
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
      params: UpdateDataRetentionRequest.mapFields(pick(["networkId"])),
      payload: UpdateDataRetentionRequest.mapFields(pick(["actionType"])),
    },
    input: UpdateDataRetentionRequest,
    output: UpdateDataRetentionResponseContent,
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
      params: UpdateGuestUserRequest.mapFields(
        pick(["networkId", "usernameHash"]),
      ),
      payload: UpdateGuestUserRequest.mapFields(pick(["block"])),
    },
    input: UpdateGuestUserRequest,
    output: UpdateGuestUserResponseContent,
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
      params: UpdateNetworkRequest.mapFields(pick(["networkId"])),
      headers: UpdateNetworkRequest.mapFields(pick(["clientToken"])).pipe(
        encodeKeys({
          clientToken: "X-Client-Token",
        }),
      ),
      payload: UpdateNetworkRequest.mapFields(
        pick(["encryptionKeyArn", "networkName"]),
      ),
    },
    input: UpdateNetworkRequest,
    output: UpdateNetworkResponseContent,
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
      params: UpdateNetworkSettingsRequest.mapFields(pick(["networkId"])),
      payload: UpdateNetworkSettingsRequest.mapFields(pick(["settings"])),
    },
    input: UpdateNetworkSettingsRequest,
    output: UpdateNetworkSettingsResponseContent,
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
      params: UpdateSecurityGroupRequest.mapFields(
        pick(["groupId", "networkId"]),
      ),
      payload: UpdateSecurityGroupRequest.mapFields(
        pick(["securityGroupSettings", "name"]),
      ),
    },
    input: UpdateSecurityGroupRequest,
    output: UpdateSecurityGroupResponseContent,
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
      params: UpdateUserRequest.mapFields(pick(["networkId"])),
      payload: UpdateUserRequest.mapFields(pick(["userId", "userDetails"])),
    },
    input: UpdateUserRequest,
    output: UpdateUserResponseContent,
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
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(batchCreateUserOperation()),
  );

/** Deletes multiple users from a specified Wickr network. This operation permanently removes user accounts and their associated data from the network. */
export const makeBatchDeleteUser = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(batchDeleteUserOperation()),
  );

/** Looks up multiple user usernames from their unique username hashes (unames). This operation allows you to retrieve the email addresses associated with a list of username hashes. */
export const makeBatchLookupUserUname = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(batchLookupUserUnameOperation()),
  );

/** Resends invitation codes to multiple users who have pending invitations in a Wickr network. This operation is useful when users haven't accepted their initial invitations or when invitations have expired. */
export const makeBatchReinviteUser = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(batchReinviteUserOperation()),
  );

/** Resets multiple devices for a specific user in a Wickr network. This operation forces the selected devices to log out and requires users to re-authenticate, which is useful for security purposes or when devices need to be revoked. */
export const makeBatchResetDevicesForUser = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(batchResetDevicesForUserOperation()),
  );

/** Suspends or unsuspends multiple users in a Wickr network. Suspended users cannot access the network until they are unsuspended. This operation is useful for temporarily restricting access without deleting user accounts. */
export const makeBatchToggleUserSuspendStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(batchToggleUserSuspendStatusOperation()),
  );

/** Creates a new bot in a specified Wickr network. Bots are automated accounts that can send and receive messages, enabling integration with external systems and automation of tasks. */
export const makeCreateBot = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(createBotOperation()),
  );

/** Creates a data retention bot in a Wickr network. Data retention bots are specialized bots that handle message archiving and compliance by capturing and storing messages for regulatory or organizational requirements. */
export const makeCreateDataRetentionBot = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(createDataRetentionBotOperation()),
  );

/** Creates a new challenge password for the data retention bot. This password is used for authentication when the bot connects to the network. */
export const makeCreateDataRetentionBotChallenge = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(createDataRetentionBotChallengeOperation()),
  );

/** Creates a new Wickr network with specified access level and configuration. This operation provisions a new communication network for your organization. */
export const makeCreateNetwork = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(createNetworkOperation()),
  );

/** Creates a new security group in a Wickr network. Security groups allow you to organize users and control their permissions, features, and security settings. */
export const makeCreateSecurityGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(createSecurityGroupOperation()),
  );

/** Deletes a bot from a specified Wickr network. This operation permanently removes the bot account and its associated data from the network. */
export const makeDeleteBot = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(deleteBotOperation()),
  );

/** Deletes the data retention bot from a Wickr network. This operation permanently removes the bot and all its associated data from the database. */
export const makeDeleteDataRetentionBot = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(deleteDataRetentionBotOperation()),
  );

/** Deletes a Wickr network and all its associated resources, including users, bots, security groups, and settings. This operation is permanent and cannot be undone. */
export const makeDeleteNetwork = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(deleteNetworkOperation()),
  );

/** Deletes a security group from a Wickr network. This operation cannot be performed on the default security group. */
export const makeDeleteSecurityGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(deleteSecurityGroupOperation()),
  );

/** Retrieves detailed information about a specific bot in a Wickr network, including its status, group membership, and authentication details. */
export const makeGetBot = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(getBotOperation()),
  );

/** Retrieves the count of bots in a Wickr network, categorized by their status (pending, active, and total). */
export const makeGetBotsCount = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(getBotsCountOperation()),
  );

/** Retrieves information about the data retention bot in a Wickr network, including its status and whether the data retention service is enabled. */
export const makeGetDataRetentionBot = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(getDataRetentionBotOperation()),
  );

/** Retrieves historical guest user count data for a Wickr network, showing the number of guest users per billing period over the past 90 days. */
export const makeGetGuestUserHistoryCount = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(getGuestUserHistoryCountOperation()),
  );

/** Retrieves detailed information about a specific Wickr network, including its configuration, access level, and status. */
export const makeGetNetwork = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(getNetworkOperation()),
  );

/** Retrieves all network-level settings for a Wickr network, including client metrics, data retention, and other configuration options. */
export const makeGetNetworkSettings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(getNetworkSettingsOperation()),
  );

/** Retrieves the OpenID Connect (OIDC) configuration for a Wickr network, including SSO settings. */
export const makeGetOidcInfo = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(getOidcInfoOperation()),
  );

/** Retrieves the OpenTDF integration configuration for a Wickr network. */
export const makeGetOpentdfConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(getOpentdfConfigOperation()),
  );

/** Retrieves detailed information about a specific security group in a Wickr network, including its settings, member counts, and configuration. */
export const makeGetSecurityGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(getSecurityGroupOperation()),
  );

/** Retrieves the serverless data retention resources configured for a Wickr network, including the Amazon S3 bucket and Amazon Web Services KMS keys. */
export const makeGetServerlessDataRetentionResources = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(
      getServerlessDataRetentionResourcesOperation(),
    ),
  );

/** Retrieves detailed information about a specific user in a Wickr network, including their profile, status, and activity history. */
export const makeGetUser = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(getUserOperation()),
  );

/** Retrieves the count of users in a Wickr network, categorized by their status (pending, active, rejected) and showing how many users can still be added. */
export const makeGetUsersCount = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(getUsersCountOperation()),
  );

/** Retrieves a paginated list of guest users who have been blocked from a Wickr network. You can filter and sort the results. This call returns one page. Use listBlockedGuestUsersPages to read subsequent pages. */
export const makeListBlockedGuestUsers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(listBlockedGuestUsersOperation()),
  );

/** Retrieves a paginated list of bots in a specified Wickr network. You can filter and sort the results based on various criteria. This call returns one page. Use listBotsPages to read subsequent pages. */
export const makeListBots = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(listBotsOperation()),
  );

/** Retrieves a paginated list of devices associated with a specific user in a Wickr network. This operation returns information about all devices where the user has logged into Wickr. This call returns one page. Use listDevicesForUserPages to read subsequent pages. */
export const makeListDevicesForUser = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(listDevicesForUserOperation()),
  );

/** Retrieves a paginated list of guest users who have communicated with your Wickr network. Guest users are external users from federated networks who can communicate with network members. This call returns one page. Use listGuestUsersPages to read subsequent pages. */
export const makeListGuestUsers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(listGuestUsersOperation()),
  );

/** Retrieves a paginated list of all Wickr networks associated with your Amazon Web Services account. You can sort the results by network ID or name. This call returns one page. Use listNetworksPages to read subsequent pages. */
export const makeListNetworks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(listNetworksOperation()),
  );

/** Retrieves a paginated list of users who belong to a specific security group in a Wickr network. This call returns one page. Use listSecurityGroupUsersPages to read subsequent pages. */
export const makeListSecurityGroupUsers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(listSecurityGroupUsersOperation()),
  );

/** Retrieves a paginated list of security groups in a specified Wickr network. You can sort the results by various criteria. This call returns one page. Use listSecurityGroupsPages to read subsequent pages. */
export const makeListSecurityGroups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(listSecurityGroupsOperation()),
  );

/** Lists the tags associated with a specified Wickr network. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(listTagsForResourceOperation()),
  );

/** Retrieves a paginated list of users in a specified Wickr network. You can filter and sort the results based on various criteria such as name, status, or security group membership. This call returns one page. Use listUsersPages to read subsequent pages. */
export const makeListUsers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(listUsersOperation()),
  );

/** Configures the serverless data retention resources for a Wickr network, including the Amazon S3 bucket and Amazon Web Services KMS key used to store retained data. */
export const makePutServerlessDataRetentionResources = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(
      putServerlessDataRetentionResourcesOperation(),
    ),
  );

/** Registers and saves an OpenID Connect (OIDC) configuration for a Wickr network, enabling Single Sign-On (SSO) authentication through an identity provider. */
export const makeRegisterOidcConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(registerOidcConfigOperation()),
  );

/** Tests an OpenID Connect (OIDC) configuration for a Wickr network by validating the connection to the identity provider and retrieving its supported capabilities. */
export const makeRegisterOidcConfigTest = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(registerOidcConfigTestOperation()),
  );

/** Registers and saves OpenTDF configuration for a Wickr network, enabling attribute-based access control for Wickr through an OpenTDF provider. */
export const makeRegisterOpentdfConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(registerOpentdfConfigOperation()),
  );

/** Registers a Wickr network for serverless data retention by associating the network with a Service Catalog portfolio, and returns the portfolio identifier. */
export const makeRegisterServerlessDataRetentionPortfolio = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(
      registerServerlessDataRetentionPortfolioOperation(),
    ),
  );

/** Starts the serverless data retention bot device for a Wickr network. */
export const makeStartServerlessDataRetentionBotDevice = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(
      startServerlessDataRetentionBotDeviceOperation(),
    ),
  );

/** Stops the data retention bot device for a Wickr network. */
export const makeStopDataRetentionBotDevice = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(stopDataRetentionBotDeviceOperation()),
  );

/** Adds or updates tags for a specified Wickr network. If a tag key is already associated with the network, this operation replaces its value. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(tagResourceOperation()),
  );

/** Removes the specified tag keys from a Wickr network. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(untagResourceOperation()),
  );

/** Updates the properties of an existing bot in a Wickr network. This operation allows you to modify the bot's display name, security group, password, or suspension status. */
export const makeUpdateBot = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(updateBotOperation()),
  );

/** Updates the data retention bot settings, allowing you to enable or disable the data retention service, or acknowledge the public key message. */
export const makeUpdateDataRetention = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(updateDataRetentionOperation()),
  );

/** Updates the block status of a guest user in a Wickr network. This operation allows you to block or unblock a guest user from accessing the network. */
export const makeUpdateGuestUser = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(updateGuestUserOperation()),
  );

/** Updates the properties of an existing Wickr network, such as its name or encryption key configuration. */
export const makeUpdateNetwork = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(updateNetworkOperation()),
  );

/** Updates network-level settings for a Wickr network. You can modify settings such as client metrics, data retention, and other network-wide options. */
export const makeUpdateNetworkSettings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(updateNetworkSettingsOperation()),
  );

/** Updates the properties of an existing security group in a Wickr network, such as its name or settings. */
export const makeUpdateSecurityGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(updateSecurityGroupOperation()),
  );

/** Updates the properties of an existing user in a Wickr network. This operation allows you to modify the user's name, password, security group membership, and invite code settings. */
export const makeUpdateUser = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wickrService)(updateUserOperation()),
  );

/** The makeWickrClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeWickrClient = /* @__PURE__ */ map(AwsClient, (aws) => {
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
    /** Retrieves the OpenID Connect (OIDC) configuration for a Wickr network, including SSO settings. */
    getOidcInfo: bindOperation(getOidcInfoOperation()),
    /** Retrieves the OpenTDF integration configuration for a Wickr network. */
    getOpentdfConfig: bindOperation(getOpentdfConfigOperation()),
    /** Retrieves detailed information about a specific security group in a Wickr network, including its settings, member counts, and configuration. */
    getSecurityGroup: bindOperation(getSecurityGroupOperation()),
    /** Retrieves the serverless data retention resources configured for a Wickr network, including the Amazon S3 bucket and Amazon Web Services KMS keys. */
    getServerlessDataRetentionResources: bindOperation(
      getServerlessDataRetentionResourcesOperation(),
    ),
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
    /** Lists the tags associated with a specified Wickr network. */
    listTagsForResource: bindOperation(listTagsForResourceOperation()),
    /** Retrieves a paginated list of users in a specified Wickr network. You can filter and sort the results based on various criteria such as name, status, or security group membership. This call returns one page. Use listUsersPages to read subsequent pages. */
    listUsers: bindOperation(listUsersOperationDefinition),
    /** Configures the serverless data retention resources for a Wickr network, including the Amazon S3 bucket and Amazon Web Services KMS key used to store retained data. */
    putServerlessDataRetentionResources: bindOperation(
      putServerlessDataRetentionResourcesOperation(),
    ),
    /** Registers and saves an OpenID Connect (OIDC) configuration for a Wickr network, enabling Single Sign-On (SSO) authentication through an identity provider. */
    registerOidcConfig: bindOperation(registerOidcConfigOperation()),
    /** Tests an OpenID Connect (OIDC) configuration for a Wickr network by validating the connection to the identity provider and retrieving its supported capabilities. */
    registerOidcConfigTest: bindOperation(registerOidcConfigTestOperation()),
    /** Registers and saves OpenTDF configuration for a Wickr network, enabling attribute-based access control for Wickr through an OpenTDF provider. */
    registerOpentdfConfig: bindOperation(registerOpentdfConfigOperation()),
    /** Registers a Wickr network for serverless data retention by associating the network with a Service Catalog portfolio, and returns the portfolio identifier. */
    registerServerlessDataRetentionPortfolio: bindOperation(
      registerServerlessDataRetentionPortfolioOperation(),
    ),
    /** Starts the serverless data retention bot device for a Wickr network. */
    startServerlessDataRetentionBotDevice: bindOperation(
      startServerlessDataRetentionBotDeviceOperation(),
    ),
    /** Stops the data retention bot device for a Wickr network. */
    stopDataRetentionBotDevice: bindOperation(
      stopDataRetentionBotDeviceOperation(),
    ),
    /** Adds or updates tags for a specified Wickr network. If a tag key is already associated with the network, this operation replaces its value. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation()),
    /** Removes the specified tag keys from a Wickr network. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation()),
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
    listGuestUsersPages: bindOperationPages(listGuestUsersOperationDefinition),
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
});
