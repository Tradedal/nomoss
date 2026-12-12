// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  Literal as Schema_Literal,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]{8}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9-_:]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\S\\s]*$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\S]+$", "u")),
);

export const BadRequestError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
  }),
);

export type BadRequestError = typeof BadRequestError.Type;

export const ForbiddenError = BadRequestError;

export type ForbiddenError = typeof ForbiddenError.Type;

export const InternalServerError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String.check(schemaPattern_3),
  }),
);

export type InternalServerError = typeof InternalServerError.Type;

export const RateLimitError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ default: "Too many requests sent" }).check(
          schemaPattern_3,
        ),
      ),
    ),
  }),
);

export type RateLimitError = typeof RateLimitError.Type;

export const ResourceNotFoundError = BadRequestError;

export type ResourceNotFoundError = typeof ResourceNotFoundError.Type;

export const UnauthorizedError = BadRequestError;

export type UnauthorizedError = typeof UnauthorizedError.Type;

export const BatchDeleteUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    networkId: Schema_String.check(
      Schema_isMinCodePoints(8),
      Schema_isMaxCodePoints(8),
      schemaPattern,
    ),
    userIds: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(10),
        schemaPattern_4,
      ),
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type BatchDeleteUserRequest = typeof BatchDeleteUserRequest.Type;

export const BatchLookupUserUnameRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      networkId: Schema_String.check(
        Schema_isMinCodePoints(8),
        Schema_isMaxCodePoints(8),
        schemaPattern,
      ),
      unames: Schema_Array(Schema_String.check(schemaPattern_3)),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type BatchLookupUserUnameRequest =
  typeof BatchLookupUserUnameRequest.Type;

export const BatchReinviteUserRequest = BatchDeleteUserRequest;

export type BatchReinviteUserRequest = typeof BatchReinviteUserRequest.Type;

export const BatchResetDevicesForUserRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      networkId: Schema_String.check(
        Schema_isMinCodePoints(8),
        Schema_isMaxCodePoints(8),
        schemaPattern,
      ),
      userId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(10),
        schemaPattern_4,
      ),
      appIds: Schema_Array(Schema_String.check(schemaPattern_3)),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type BatchResetDevicesForUserRequest =
  typeof BatchResetDevicesForUserRequest.Type;

export const BatchToggleUserSuspendStatusRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      networkId: Schema_String.check(
        Schema_isMinCodePoints(8),
        Schema_isMaxCodePoints(8),
        schemaPattern,
      ),
      suspend: Schema_Boolean,
      userIds: Schema_Array(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(10),
          schemaPattern_4,
        ),
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type BatchToggleUserSuspendStatusRequest =
  typeof BatchToggleUserSuspendStatusRequest.Type;

export const CreateBotRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    networkId: Schema_String.check(
      Schema_isMinCodePoints(8),
      Schema_isMaxCodePoints(8),
      schemaPattern,
    ),
    username: Schema_String.check(schemaPattern_3),
    displayName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    groupId: Schema_String.check(schemaPattern_3),
    challenge: Schema_String.annotate({ format: "password" }).check(
      schemaPattern_3,
    ),
  }),
);

export type CreateBotRequest = typeof CreateBotRequest.Type;

export const CreateBotResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    botId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(10),
      schemaPattern_4,
    ),
    networkId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(8),
          Schema_isMaxCodePoints(8),
          schemaPattern,
        ),
      ),
    ),
    username: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    displayName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    groupId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
  }),
);

export type CreateBotResponseContent = typeof CreateBotResponseContent.Type;

export const CreateDataRetentionBotRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      networkId: Schema_String.check(
        Schema_isMinCodePoints(8),
        Schema_isMaxCodePoints(8),
        schemaPattern,
      ),
    }),
);

export type CreateDataRetentionBotRequest =
  typeof CreateDataRetentionBotRequest.Type;

export const CreateDataRetentionBotResponseContent = BadRequestError;

export type CreateDataRetentionBotResponseContent =
  typeof CreateDataRetentionBotResponseContent.Type;

export const CreateDataRetentionBotChallengeRequest =
  CreateDataRetentionBotRequest;

export type CreateDataRetentionBotChallengeRequest =
  typeof CreateDataRetentionBotChallengeRequest.Type;

export const CreateDataRetentionBotChallengeResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      challenge: Schema_String.annotate({ format: "password" }).check(
        schemaPattern_3,
      ),
    }),
  );

export type CreateDataRetentionBotChallengeResponseContent =
  typeof CreateDataRetentionBotChallengeResponseContent.Type;

export const CreateNetworkResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      networkId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(8),
            Schema_isMaxCodePoints(8),
            schemaPattern,
          ),
        ),
      ),
      networkName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      encryptionKeyArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
    }),
);

export type CreateNetworkResponseContent =
  typeof CreateNetworkResponseContent.Type;

export const DeleteBotRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    networkId: Schema_String.check(
      Schema_isMinCodePoints(8),
      Schema_isMaxCodePoints(8),
      schemaPattern,
    ),
    botId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(10),
      schemaPattern_4,
    ),
  }),
);

export type DeleteBotRequest = typeof DeleteBotRequest.Type;

export const DeleteBotResponseContent = BadRequestError;

export type DeleteBotResponseContent = typeof DeleteBotResponseContent.Type;

export const DeleteDataRetentionBotRequest = CreateDataRetentionBotRequest;

export type DeleteDataRetentionBotRequest =
  typeof DeleteDataRetentionBotRequest.Type;

export const DeleteDataRetentionBotResponseContent = BadRequestError;

export type DeleteDataRetentionBotResponseContent =
  typeof DeleteDataRetentionBotResponseContent.Type;

export const DeleteNetworkRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    networkId: Schema_String.check(
      Schema_isMinCodePoints(8),
      Schema_isMaxCodePoints(8),
      schemaPattern,
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type DeleteNetworkRequest = typeof DeleteNetworkRequest.Type;

export const DeleteNetworkResponseContent = BadRequestError;

export type DeleteNetworkResponseContent =
  typeof DeleteNetworkResponseContent.Type;

export const DeleteSecurityGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    networkId: Schema_String.check(
      Schema_isMinCodePoints(8),
      Schema_isMaxCodePoints(8),
      schemaPattern,
    ),
    groupId: Schema_String.check(schemaPattern_3),
  }),
);

export type DeleteSecurityGroupRequest = typeof DeleteSecurityGroupRequest.Type;

export const DeleteSecurityGroupResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      message: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      networkId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(8),
            Schema_isMaxCodePoints(8),
            schemaPattern,
          ),
        ),
      ),
      groupId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
    }),
  );

export type DeleteSecurityGroupResponseContent =
  typeof DeleteSecurityGroupResponseContent.Type;

export const GetBotRequest = DeleteBotRequest;

export type GetBotRequest = typeof GetBotRequest.Type;

export const GetBotsCountRequest = CreateDataRetentionBotRequest;

export type GetBotsCountRequest = typeof GetBotsCountRequest.Type;

export const GetBotsCountResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      pending: Schema_Number.check(Schema_isFinite()),
      active: Schema_Number.check(Schema_isFinite()),
      total: Schema_Number.check(Schema_isFinite()),
    }),
);

export type GetBotsCountResponseContent =
  typeof GetBotsCountResponseContent.Type;

export const GetDataRetentionBotRequest = CreateDataRetentionBotRequest;

export type GetDataRetentionBotRequest = typeof GetDataRetentionBotRequest.Type;

export const GetDataRetentionBotResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      botName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      botExists: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      isBotActive: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      isDataRetentionBotRegistered: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      isDataRetentionServiceEnabled: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      isPubkeyMsgAcked: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }),
  );

export type GetDataRetentionBotResponseContent =
  typeof GetDataRetentionBotResponseContent.Type;

export const GetGuestUserHistoryCountRequest = CreateDataRetentionBotRequest;

export type GetGuestUserHistoryCountRequest =
  typeof GetGuestUserHistoryCountRequest.Type;

export const GetNetworkRequest = CreateDataRetentionBotRequest;

export type GetNetworkRequest = typeof GetNetworkRequest.Type;

export const GetNetworkSettingsRequest = CreateDataRetentionBotRequest;

export type GetNetworkSettingsRequest = typeof GetNetworkSettingsRequest.Type;

export const GetOidcInfoRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    networkId: Schema_String.check(
      Schema_isMinCodePoints(8),
      Schema_isMaxCodePoints(8),
      schemaPattern,
    ),
    clientId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    code: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    grantType: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    redirectUri: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    url: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    clientSecret: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_3),
      ),
    ),
    codeVerifier: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    certificate: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
  }),
);

export type GetOidcInfoRequest = typeof GetOidcInfoRequest.Type;

export const GetOpentdfConfigRequest = CreateDataRetentionBotRequest;

export type GetOpentdfConfigRequest = typeof GetOpentdfConfigRequest.Type;

export const GetOpentdfConfigResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      clientId: Schema_String.check(schemaPattern_3),
      domain: Schema_String.check(schemaPattern_3),
      clientSecret: Schema_String.annotate({ format: "password" }).check(
        schemaPattern_3,
      ),
      provider: Schema_String.check(schemaPattern_3),
    }),
);

export type GetOpentdfConfigResponseContent =
  typeof GetOpentdfConfigResponseContent.Type;

export const GetSecurityGroupRequest = DeleteSecurityGroupRequest;

export type GetSecurityGroupRequest = typeof GetSecurityGroupRequest.Type;

export const GetUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    networkId: Schema_String.check(
      Schema_isMinCodePoints(8),
      Schema_isMaxCodePoints(8),
      schemaPattern,
    ),
    userId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(10),
      schemaPattern_4,
    ),
    startTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    endTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type GetUserRequest = typeof GetUserRequest.Type;

export const GetUserResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    userId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(10),
      schemaPattern_4,
    ),
    firstName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_3),
      ),
    ),
    lastName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_3),
      ),
    ),
    username: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    isAdmin: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    suspended: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    status: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    lastActivity: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    lastLogin: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    securityGroupIds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_5)),
      ),
    ),
  }),
);

export type GetUserResponseContent = typeof GetUserResponseContent.Type;

export const GetUsersCountRequest = CreateDataRetentionBotRequest;

export type GetUsersCountRequest = typeof GetUsersCountRequest.Type;

export const GetUsersCountResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      pending: Schema_Number.check(Schema_isFinite()),
      active: Schema_Number.check(Schema_isFinite()),
      rejected: Schema_Number.check(Schema_isFinite()),
      remaining: Schema_Number.check(Schema_isFinite()),
      total: Schema_Number.check(Schema_isFinite()),
    }),
);

export type GetUsersCountResponseContent =
  typeof GetUsersCountResponseContent.Type;

export const RegisterOidcConfigRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    networkId: Schema_String.check(
      Schema_isMinCodePoints(8),
      Schema_isMaxCodePoints(8),
      schemaPattern,
    ),
    companyId: Schema_String.check(schemaPattern_3),
    customUsername: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    extraAuthParams: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    issuer: Schema_String.check(schemaPattern_3),
    scopes: Schema_String.check(schemaPattern_3),
    secret: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_3),
      ),
    ),
    ssoTokenBufferMinutes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    userId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
  }),
);

export type RegisterOidcConfigRequest = typeof RegisterOidcConfigRequest.Type;

export const RegisterOidcConfigResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      applicationName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      clientId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      companyId: Schema_String.check(schemaPattern_3),
      scopes: Schema_String.check(schemaPattern_3),
      issuer: Schema_String.check(schemaPattern_3),
      clientSecret: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(schemaPattern_3),
        ),
      ),
      secret: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(schemaPattern_3),
        ),
      ),
      redirectUrl: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      userId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      customUsername: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      caCertificate: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      applicationId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(10).annotate({
              expected: "a value less than or equal to 10",
            }),
          ),
        ),
      ),
      ssoTokenBufferMinutes: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      extraAuthParams: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
    }),
  );

export type RegisterOidcConfigResponseContent =
  typeof RegisterOidcConfigResponseContent.Type;

export const RegisterOidcConfigTestRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      networkId: Schema_String.check(
        Schema_isMinCodePoints(8),
        Schema_isMaxCodePoints(8),
        schemaPattern,
      ),
      extraAuthParams: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      issuer: Schema_String.check(schemaPattern_3),
      scopes: Schema_String.check(schemaPattern_3),
      certificate: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
    }),
);

export type RegisterOidcConfigTestRequest =
  typeof RegisterOidcConfigTestRequest.Type;

export const RegisterOidcConfigTestResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tokenEndpoint: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      userinfoEndpoint: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      responseTypesSupported: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_3)),
        ),
      ),
      scopesSupported: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_3)),
        ),
      ),
      issuer: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      authorizationEndpoint: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      endSessionEndpoint: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      logoutEndpoint: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      grantTypesSupported: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_3)),
        ),
      ),
      revocationEndpoint: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      tokenEndpointAuthMethodsSupported: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_3)),
        ),
      ),
      microsoftMultiRefreshToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }),
  );

export type RegisterOidcConfigTestResponseContent =
  typeof RegisterOidcConfigTestResponseContent.Type;

export const RegisterOpentdfConfigRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      networkId: Schema_String.check(
        Schema_isMinCodePoints(8),
        Schema_isMaxCodePoints(8),
        schemaPattern,
      ),
      clientId: Schema_String.check(schemaPattern_3),
      clientSecret: Schema_String.annotate({ format: "password" }).check(
        schemaPattern_3,
      ),
      domain: Schema_String.check(schemaPattern_3),
      provider: Schema_String.check(schemaPattern_3),
      dryRun: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }),
);

export type RegisterOpentdfConfigRequest =
  typeof RegisterOpentdfConfigRequest.Type;

export const RegisterOpentdfConfigResponseContent =
  GetOpentdfConfigResponseContent;

export type RegisterOpentdfConfigResponseContent =
  typeof RegisterOpentdfConfigResponseContent.Type;

export const UpdateBotRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    networkId: Schema_String.check(
      Schema_isMinCodePoints(8),
      Schema_isMaxCodePoints(8),
      schemaPattern,
    ),
    botId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(10),
      schemaPattern_4,
    ),
    displayName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    groupId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    challenge: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_3),
      ),
    ),
    suspend: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }),
);

export type UpdateBotRequest = typeof UpdateBotRequest.Type;

export const UpdateBotResponseContent = BadRequestError;

export type UpdateBotResponseContent = typeof UpdateBotResponseContent.Type;

export const UpdateDataRetentionResponseContent = BadRequestError;

export type UpdateDataRetentionResponseContent =
  typeof UpdateDataRetentionResponseContent.Type;

export const UpdateGuestUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    networkId: Schema_String.check(
      Schema_isMinCodePoints(8),
      Schema_isMaxCodePoints(8),
      schemaPattern,
    ),
    usernameHash: Schema_String.check(schemaPattern_3),
    block: Schema_Boolean,
  }),
);

export type UpdateGuestUserRequest = typeof UpdateGuestUserRequest.Type;

export const UpdateGuestUserResponseContent = BadRequestError;

export type UpdateGuestUserResponseContent =
  typeof UpdateGuestUserResponseContent.Type;

export const UpdateNetworkRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    networkId: Schema_String.check(
      Schema_isMinCodePoints(8),
      Schema_isMaxCodePoints(8),
      schemaPattern,
    ),
    networkName: Schema_String.check(schemaPattern_3),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    encryptionKeyArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
  }),
);

export type UpdateNetworkRequest = typeof UpdateNetworkRequest.Type;

export const UpdateNetworkResponseContent = BadRequestError;

export type UpdateNetworkResponseContent =
  typeof UpdateNetworkResponseContent.Type;

export const UpdateUserResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    userId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(10),
      schemaPattern_4,
    ),
    networkId: Schema_String.check(
      Schema_isMinCodePoints(8),
      Schema_isMaxCodePoints(8),
      schemaPattern,
    ),
    securityGroupIds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_5)),
      ),
    ),
    firstName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_3),
      ),
    ),
    lastName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_3),
      ),
    ),
    middleName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    suspended: Schema_Boolean,
    modified: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    status: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    inviteCode: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    inviteExpiration: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    codeValidation: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }),
);

export type UpdateUserResponseContent = typeof UpdateUserResponseContent.Type;

export const BatchCreateUserRequestItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    firstName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_3),
      ),
    ),
    lastName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_3),
      ),
    ),
    securityGroupIds: Schema_Array(Schema_String.check(schemaPattern_5)),
    username: Schema_String.check(schemaPattern_3),
    inviteCode: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    inviteCodeTtl: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    codeValidation: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "BatchCreateUserRequestItem" }),
);

export type BatchCreateUserRequestItem = typeof BatchCreateUserRequestItem.Type;

export const User = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    userId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(10),
          schemaPattern_4,
        ),
      ),
    ),
    firstName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_3),
      ),
    ),
    lastName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_3),
      ),
    ),
    username: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    securityGroups: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_5)),
      ),
    ),
    isAdmin: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    suspended: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    status: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    otpEnabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    scimId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    type: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    cell: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    countryCode: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    challengeFailures: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    isInviteExpired: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    isUser: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    inviteCode: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    codeValidation: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    uname: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
  }).annotate({ identifier: "User" }),
);

export type User = typeof User.Type;

export const BatchUserErrorResponseItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    field: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    reason: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    userId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(10),
      schemaPattern_4,
    ),
  }).annotate({ identifier: "BatchUserErrorResponseItem" }),
);

export type BatchUserErrorResponseItem = typeof BatchUserErrorResponseItem.Type;

export const ErrorDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    field: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    reason: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
  }).annotate({ identifier: "ErrorDetail" }),
);

export type ErrorDetail = typeof ErrorDetail.Type;

export const BatchUserSuccessResponseItem = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      userId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(10),
        schemaPattern_4,
      ),
    }).annotate({ identifier: "BatchUserSuccessResponseItem" }),
);

export type BatchUserSuccessResponseItem =
  typeof BatchUserSuccessResponseItem.Type;

export const BatchUnameSuccessResponseItem = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      uname: Schema_String,
      username: Schema_String.check(schemaPattern_3),
    }).annotate({ identifier: "BatchUnameSuccessResponseItem" }),
);

export type BatchUnameSuccessResponseItem =
  typeof BatchUnameSuccessResponseItem.Type;

export const BatchUnameErrorResponseItem = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      field: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      reason: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      uname: Schema_String,
    }).annotate({ identifier: "BatchUnameErrorResponseItem" }),
);

export type BatchUnameErrorResponseItem =
  typeof BatchUnameErrorResponseItem.Type;

export const BatchDeviceSuccessResponseItem = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      appId: Schema_String.check(schemaPattern_3),
    }).annotate({ identifier: "BatchDeviceSuccessResponseItem" }),
);

export type BatchDeviceSuccessResponseItem =
  typeof BatchDeviceSuccessResponseItem.Type;

export const BatchDeviceErrorResponseItem = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      field: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      reason: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      appId: Schema_String.check(schemaPattern_3),
    }).annotate({ identifier: "BatchDeviceErrorResponseItem" }),
);

export type BatchDeviceErrorResponseItem =
  typeof BatchDeviceErrorResponseItem.Type;

export const AccessLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AccessLevel" }),
);

export type AccessLevel = typeof AccessLevel.Type;

export const BotStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal(1), Schema_Literal(2)]).annotate({
    identifier: "BotStatus",
  }),
);

export type BotStatus = typeof BotStatus.Type;

export const GuestUserHistoryCount = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    month: Schema_String.check(schemaPattern_3),
    count: Schema_String.check(schemaPattern_3),
  }).annotate({ identifier: "GuestUserHistoryCount" }),
);

export type GuestUserHistoryCount = typeof GuestUserHistoryCount.Type;

export const Setting = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    optionName: Schema_String.check(schemaPattern_3),
    value: Schema_String.check(schemaPattern_3),
    type: Schema_String.check(schemaPattern_3),
  }).annotate({ identifier: "Setting" }),
);

export type Setting = typeof Setting.Type;

export const OidcConfigInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    clientId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    companyId: Schema_String.check(schemaPattern_3),
    scopes: Schema_String.check(schemaPattern_3),
    issuer: Schema_String.check(schemaPattern_3),
    clientSecret: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_3),
      ),
    ),
    secret: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_3),
      ),
    ),
    redirectUrl: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    userId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    customUsername: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    caCertificate: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    applicationId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
    ),
    ssoTokenBufferMinutes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    extraAuthParams: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
  }).annotate({ identifier: "OidcConfigInfo" }),
);

export type OidcConfigInfo = typeof OidcConfigInfo.Type;

export const OidcTokenInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    codeVerifier: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    codeChallenge: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    accessToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    idToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    refreshToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    tokenType: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    expiresIn: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "OidcTokenInfo" }),
);

export type OidcTokenInfo = typeof OidcTokenInfo.Type;

export const SortDirection = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SortDirection" }),
);

export type SortDirection = typeof SortDirection.Type;

export const BlockedGuestUser = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    username: Schema_String.check(schemaPattern_3),
    admin: Schema_String.check(schemaPattern_3),
    modified: Schema_String.check(schemaPattern_3),
    usernameHash: Schema_String.check(schemaPattern_3),
  }).annotate({ identifier: "BlockedGuestUser" }),
);

export type BlockedGuestUser = typeof BlockedGuestUser.Type;

export const BasicDeviceObject = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    appId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    created: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    lastLogin: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    statusText: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    suspend: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    type: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
  }).annotate({ identifier: "BasicDeviceObject" }),
);

export type BasicDeviceObject = typeof BasicDeviceObject.Type;

export const GuestUser = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    billingPeriod: Schema_String.check(schemaPattern_3),
    username: Schema_String.check(schemaPattern_3),
    usernameHash: Schema_String.check(schemaPattern_3),
  }).annotate({ identifier: "GuestUser" }),
);

export type GuestUser = typeof GuestUser.Type;

export const UserStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal(1), Schema_Literal(2)]).annotate({
    identifier: "UserStatus",
  }),
);

export type UserStatus = typeof UserStatus.Type;

export const DataRetentionActionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DataRetentionActionType" }),
);

export type DataRetentionActionType = typeof DataRetentionActionType.Type;

export const UpdateUserDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    firstName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_3),
      ),
    ),
    lastName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_3),
      ),
    ),
    username: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    securityGroupIds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_5)),
      ),
    ),
    inviteCode: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    inviteCodeTtl: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    codeValidation: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "UpdateUserDetails" }),
);

export type UpdateUserDetails = typeof UpdateUserDetails.Type;

export const WickrAwsNetworks = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    region: Schema_String.check(schemaPattern_3),
    networkId: Schema_String.check(
      Schema_isMinCodePoints(8),
      Schema_isMaxCodePoints(8),
      schemaPattern,
    ),
  }).annotate({ identifier: "WickrAwsNetworks" }),
);

export type WickrAwsNetworks = typeof WickrAwsNetworks.Type;

export const PermittedWickrEnterpriseNetwork = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      domain: Schema_String.check(schemaPattern_3),
      networkId: Schema_String.check(
        Schema_isMinCodePoints(8),
        Schema_isMaxCodePoints(8),
        schemaPattern,
      ),
    }).annotate({ identifier: "PermittedWickrEnterpriseNetwork" }),
);

export type PermittedWickrEnterpriseNetwork =
  typeof PermittedWickrEnterpriseNetwork.Type;

export const ConsentPopupConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    enabled: Schema_Boolean,
    header: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(100), schemaPattern_3),
      ),
    ),
    content: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(5000), schemaPattern_3),
      ),
    ),
    closeButtonLabel: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(20), schemaPattern_3),
      ),
    ),
  }).annotate({ identifier: "ConsentPopupConfig" }),
);

export type ConsentPopupConfig = typeof ConsentPopupConfig.Type;

export const CallingSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    canStart11Call: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    canVideoCall: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    forceTcpCall: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "CallingSettings" }),
);

export type CallingSettings = typeof CallingSettings.Type;

export const PasswordRequirements = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    lowercase: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    minLength: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    numbers: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    symbols: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    uppercase: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "PasswordRequirements" }),
);

export type PasswordRequirements = typeof PasswordRequirements.Type;

export const ShredderSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    canProcessManually: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    intensity: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "ShredderSettings" }),
);

export type ShredderSettings = typeof ShredderSettings.Type;

export const Status = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Status" }),
);

export type Status = typeof Status.Type;

export const BatchCreateUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    networkId: Schema_String.check(
      Schema_isMinCodePoints(8),
      Schema_isMaxCodePoints(8),
      schemaPattern,
    ),
    users: Schema_Array(BatchCreateUserRequestItem),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type BatchCreateUserRequest = typeof BatchCreateUserRequest.Type;

export const ListSecurityGroupUsersResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      users: Schema_Array(User),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
    }),
  );

export type ListSecurityGroupUsersResponseContent =
  typeof ListSecurityGroupUsersResponseContent.Type;

export const ListUsersResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    users: Schema_optionalKey(optionalRestJsonMember(Schema_Array(User))),
  }),
);

export type ListUsersResponseContent = typeof ListUsersResponseContent.Type;

export const BatchCreateUserResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      message: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      successful: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(User)),
      ),
      failed: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(BatchUserErrorResponseItem)),
      ),
    }),
);

export type BatchCreateUserResponseContent =
  typeof BatchCreateUserResponseContent.Type;

export const ValidationError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    reasons: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ErrorDetail)),
    ),
    message: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
  }),
);

export type ValidationError = typeof ValidationError.Type;

export const BatchDeleteUserResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      message: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      successful: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(BatchUserSuccessResponseItem)),
      ),
      failed: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(BatchUserErrorResponseItem)),
      ),
    }),
);

export type BatchDeleteUserResponseContent =
  typeof BatchDeleteUserResponseContent.Type;

export const BatchReinviteUserResponseContent = BatchDeleteUserResponseContent;

export type BatchReinviteUserResponseContent =
  typeof BatchReinviteUserResponseContent.Type;

export const BatchToggleUserSuspendStatusResponseContent =
  BatchDeleteUserResponseContent;

export type BatchToggleUserSuspendStatusResponseContent =
  typeof BatchToggleUserSuspendStatusResponseContent.Type;

export const BatchLookupUserUnameResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      message: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      successful: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(BatchUnameSuccessResponseItem)),
      ),
      failed: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(BatchUnameErrorResponseItem)),
      ),
    }),
  );

export type BatchLookupUserUnameResponseContent =
  typeof BatchLookupUserUnameResponseContent.Type;

export const BatchResetDevicesForUserResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      message: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      successful: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(BatchDeviceSuccessResponseItem)),
      ),
      failed: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(BatchDeviceErrorResponseItem)),
      ),
    }),
  );

export type BatchResetDevicesForUserResponseContent =
  typeof BatchResetDevicesForUserResponseContent.Type;

export const CreateNetworkRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    networkName: Schema_String.check(schemaPattern_3),
    accessLevel: AccessLevel,
    enablePremiumFreeTrial: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    encryptionKeyArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
  }),
);

export type CreateNetworkRequest = typeof CreateNetworkRequest.Type;

export const GetNetworkResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    networkId: Schema_String.check(
      Schema_isMinCodePoints(8),
      Schema_isMaxCodePoints(8),
      schemaPattern,
    ),
    networkName: Schema_String.check(schemaPattern_3),
    accessLevel: AccessLevel,
    awsAccountId: Schema_String.check(schemaPattern_3),
    networkArn: Schema_String.check(schemaPattern_3),
    standing: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    freeTrialExpiration: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    migrationState: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    encryptionKeyArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
  }),
);

export type GetNetworkResponseContent = typeof GetNetworkResponseContent.Type;

export const Network = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    networkId: Schema_String.check(
      Schema_isMinCodePoints(8),
      Schema_isMaxCodePoints(8),
      schemaPattern,
    ),
    networkName: Schema_String.check(schemaPattern_3),
    accessLevel: AccessLevel,
    awsAccountId: Schema_String.check(schemaPattern_3),
    networkArn: Schema_String.check(schemaPattern_3),
    standing: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    freeTrialExpiration: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    migrationState: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    encryptionKeyArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
  }).annotate({ identifier: "Network" }),
);

export type Network = typeof Network.Type;

export const GetBotResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    botId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    displayName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    username: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    uname: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    pubkey: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(BotStatus)),
    groupId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    hasChallenge: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    suspended: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    lastLogin: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
  }),
);

export type GetBotResponseContent = typeof GetBotResponseContent.Type;

export const Bot = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    botId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    displayName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    username: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    uname: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    pubkey: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(BotStatus)),
    groupId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    hasChallenge: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    suspended: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    lastLogin: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
  }).annotate({ identifier: "Bot" }),
);

export type Bot = typeof Bot.Type;

export const GetGuestUserHistoryCountResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      history: Schema_Array(GuestUserHistoryCount),
    }),
  );

export type GetGuestUserHistoryCountResponseContent =
  typeof GetGuestUserHistoryCountResponseContent.Type;

export const GetNetworkSettingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      settings: Schema_Array(Setting),
    }),
  );

export type GetNetworkSettingsResponseContent =
  typeof GetNetworkSettingsResponseContent.Type;

export const UpdateNetworkSettingsResponseContent =
  GetNetworkSettingsResponseContent;

export type UpdateNetworkSettingsResponseContent =
  typeof UpdateNetworkSettingsResponseContent.Type;

export const GetOidcInfoResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    openidConnectInfo: Schema_optionalKey(
      optionalRestJsonMember(OidcConfigInfo),
    ),
    tokenInfo: Schema_optionalKey(optionalRestJsonMember(OidcTokenInfo)),
  }),
);

export type GetOidcInfoResponseContent = typeof GetOidcInfoResponseContent.Type;

export const ListBlockedGuestUsersRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      networkId: Schema_String.check(
        Schema_isMinCodePoints(8),
        Schema_isMaxCodePoints(8),
        schemaPattern,
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      sortDirection: Schema_optionalKey(optionalRestJsonMember(SortDirection)),
      sortFields: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      username: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      admin: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
    }),
);

export type ListBlockedGuestUsersRequest =
  typeof ListBlockedGuestUsersRequest.Type;

export const ListBotsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    networkId: Schema_String.check(
      Schema_isMinCodePoints(8),
      Schema_isMaxCodePoints(8),
      schemaPattern,
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    sortFields: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    sortDirection: Schema_optionalKey(optionalRestJsonMember(SortDirection)),
    displayName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    username: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(BotStatus)),
    groupId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
  }),
);

export type ListBotsRequest = typeof ListBotsRequest.Type;

export const ListDevicesForUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    networkId: Schema_String.check(
      Schema_isMinCodePoints(8),
      Schema_isMaxCodePoints(8),
      schemaPattern,
    ),
    userId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(10),
      schemaPattern_4,
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    sortFields: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    sortDirection: Schema_optionalKey(optionalRestJsonMember(SortDirection)),
  }),
);

export type ListDevicesForUserRequest = typeof ListDevicesForUserRequest.Type;

export const ListGuestUsersRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    networkId: Schema_String.check(
      Schema_isMinCodePoints(8),
      Schema_isMaxCodePoints(8),
      schemaPattern,
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    sortDirection: Schema_optionalKey(optionalRestJsonMember(SortDirection)),
    sortFields: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    username: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    billingPeriod: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
  }),
);

export type ListGuestUsersRequest = typeof ListGuestUsersRequest.Type;

export const ListNetworksRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    sortFields: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    sortDirection: Schema_optionalKey(optionalRestJsonMember(SortDirection)),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
  }),
);

export type ListNetworksRequest = typeof ListNetworksRequest.Type;

export const ListSecurityGroupUsersRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      networkId: Schema_String.check(
        Schema_isMinCodePoints(8),
        Schema_isMaxCodePoints(8),
        schemaPattern,
      ),
      groupId: Schema_String.check(schemaPattern_3),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      sortFields: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      sortDirection: Schema_optionalKey(optionalRestJsonMember(SortDirection)),
    }),
);

export type ListSecurityGroupUsersRequest =
  typeof ListSecurityGroupUsersRequest.Type;

export const ListSecurityGroupsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    networkId: Schema_String.check(
      Schema_isMinCodePoints(8),
      Schema_isMaxCodePoints(8),
      schemaPattern,
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    sortFields: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    sortDirection: Schema_optionalKey(optionalRestJsonMember(SortDirection)),
  }),
);

export type ListSecurityGroupsRequest = typeof ListSecurityGroupsRequest.Type;

export const ListBlockedGuestUsersResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      blocklist: Schema_Array(BlockedGuestUser),
    }),
  );

export type ListBlockedGuestUsersResponseContent =
  typeof ListBlockedGuestUsersResponseContent.Type;

export const ListDevicesForUserResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      devices: Schema_Array(BasicDeviceObject),
    }),
  );

export type ListDevicesForUserResponseContent =
  typeof ListDevicesForUserResponseContent.Type;

export const ListGuestUsersResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      guestlist: Schema_Array(GuestUser),
    }),
);

export type ListGuestUsersResponseContent =
  typeof ListGuestUsersResponseContent.Type;

export const ListUsersRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    networkId: Schema_String.check(
      Schema_isMinCodePoints(8),
      Schema_isMaxCodePoints(8),
      schemaPattern,
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    sortFields: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    sortDirection: Schema_optionalKey(optionalRestJsonMember(SortDirection)),
    firstName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_3),
      ),
    ),
    lastName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_3),
      ),
    ),
    username: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(UserStatus)),
    groupId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
  }),
);

export type ListUsersRequest = typeof ListUsersRequest.Type;

export const UpdateDataRetentionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    networkId: Schema_String.check(
      Schema_isMinCodePoints(8),
      Schema_isMaxCodePoints(8),
      schemaPattern,
    ),
    actionType: DataRetentionActionType,
  }),
);

export type UpdateDataRetentionRequest = typeof UpdateDataRetentionRequest.Type;

export const UpdateUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    networkId: Schema_String.check(
      Schema_isMinCodePoints(8),
      Schema_isMaxCodePoints(8),
      schemaPattern,
    ),
    userId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(10),
      schemaPattern_4,
    ),
    userDetails: Schema_optionalKey(optionalRestJsonMember(UpdateUserDetails)),
  }),
);

export type UpdateUserRequest = typeof UpdateUserRequest.Type;

export const SecurityGroupSettingsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      lockoutThreshold: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      permittedNetworks: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(8),
              Schema_isMaxCodePoints(8),
              schemaPattern,
            ),
          ),
        ),
      ),
      enableGuestFederation: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      globalFederation: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      federationMode: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      enableRestrictedGlobalFederation: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      permittedWickrAwsNetworks: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(WickrAwsNetworks)),
      ),
      permittedWickrEnterpriseNetworks: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(PermittedWickrEnterpriseNetwork)),
      ),
    }).annotate({ identifier: "SecurityGroupSettingsRequest" }),
);

export type SecurityGroupSettingsRequest =
  typeof SecurityGroupSettingsRequest.Type;

export const SecurityGroupSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    alwaysReauthenticate: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    atakPackageValues: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_3)),
      ),
    ),
    calling: Schema_optionalKey(optionalRestJsonMember(CallingSettings)),
    checkForUpdates: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    enableAtak: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    enableCrashReports: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    enableFileDownload: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    enableGuestFederation: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    enableNotificationPreview: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    enableOpenAccessOption: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    enableRestrictedGlobalFederation: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    filesEnabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    forceDeviceLockout: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    forceOpenAccess: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    forceReadReceipts: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    globalFederation: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    isAtoEnabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    isLinkPreviewEnabled: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    locationAllowMaps: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    locationEnabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    maxAutoDownloadSize: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    maxBor: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    maxTtl: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    messageForwardingEnabled: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    passwordRequirements: Schema_optionalKey(
      optionalRestJsonMember(PasswordRequirements),
    ),
    presenceEnabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    quickResponses: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_3)),
      ),
    ),
    showMasterRecoveryKey: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    shredder: Schema_optionalKey(optionalRestJsonMember(ShredderSettings)),
    ssoMaxIdleMinutes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    maxNonSsoSessionMinutes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(525600).annotate({
            expected: "a value less than or equal to 525600",
          }),
        ),
      ),
    ),
    federationMode: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    lockoutThreshold: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    permittedNetworks: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(8),
            Schema_isMaxCodePoints(8),
            schemaPattern,
          ),
        ),
      ),
    ),
    permittedWickrAwsNetworks: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(WickrAwsNetworks)),
    ),
    permittedWickrEnterpriseNetworks: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(PermittedWickrEnterpriseNetwork)),
    ),
  }).annotate({ identifier: "SecurityGroupSettings" }),
);

export type SecurityGroupSettings = typeof SecurityGroupSettings.Type;

export const ReadReceiptConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: Schema_optionalKey(optionalRestJsonMember(Status)),
  }).annotate({ identifier: "ReadReceiptConfig" }),
);

export type ReadReceiptConfig = typeof ReadReceiptConfig.Type;

export const ListNetworksResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      networks: Schema_Array(Network),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
    }),
);

export type ListNetworksResponseContent =
  typeof ListNetworksResponseContent.Type;

export const ListBotsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bots: Schema_Array(Bot),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
  }),
);

export type ListBotsResponseContent = typeof ListBotsResponseContent.Type;

export const CreateSecurityGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    networkId: Schema_String.check(
      Schema_isMinCodePoints(8),
      Schema_isMaxCodePoints(8),
      schemaPattern,
    ),
    name: Schema_String.check(schemaPattern_3),
    securityGroupSettings: SecurityGroupSettingsRequest,
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type CreateSecurityGroupRequest = typeof CreateSecurityGroupRequest.Type;

export const UpdateSecurityGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    networkId: Schema_String.check(
      Schema_isMinCodePoints(8),
      Schema_isMaxCodePoints(8),
      schemaPattern,
    ),
    groupId: Schema_String.check(schemaPattern_3),
    name: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    securityGroupSettings: Schema_optionalKey(
      optionalRestJsonMember(SecurityGroupSettings),
    ),
  }),
);

export type UpdateSecurityGroupRequest = typeof UpdateSecurityGroupRequest.Type;

export const SecurityGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    activeMembers: Schema_Number.check(Schema_isFinite()),
    botMembers: Schema_Number.check(Schema_isFinite()),
    activeDirectoryGuid: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    id: Schema_String.check(schemaPattern_3),
    isDefault: Schema_Boolean,
    name: Schema_String.check(schemaPattern_3),
    modified: Schema_Number.check(Schema_isFinite()),
    securityGroupSettings: SecurityGroupSettings,
  }).annotate({ identifier: "SecurityGroup" }),
);

export type SecurityGroup = typeof SecurityGroup.Type;

export const NetworkSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    enableClientMetrics: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    readReceiptConfig: Schema_optionalKey(
      optionalRestJsonMember(ReadReceiptConfig),
    ),
    dataRetention: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    enableTrustedDataFormat: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    consentPopup: Schema_optionalKey(
      optionalRestJsonMember(ConsentPopupConfig),
    ),
  }).annotate({ identifier: "NetworkSettings" }),
);

export type NetworkSettings = typeof NetworkSettings.Type;

export const CreateSecurityGroupResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      securityGroup: SecurityGroup,
    }),
  );

export type CreateSecurityGroupResponseContent =
  typeof CreateSecurityGroupResponseContent.Type;

export const GetSecurityGroupResponseContent =
  CreateSecurityGroupResponseContent;

export type GetSecurityGroupResponseContent =
  typeof GetSecurityGroupResponseContent.Type;

export const ListSecurityGroupsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      securityGroups: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SecurityGroup)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
    }),
  );

export type ListSecurityGroupsResponseContent =
  typeof ListSecurityGroupsResponseContent.Type;

export const UpdateSecurityGroupResponseContent =
  CreateSecurityGroupResponseContent;

export type UpdateSecurityGroupResponseContent =
  typeof UpdateSecurityGroupResponseContent.Type;

export const UpdateNetworkSettingsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      networkId: Schema_String.check(
        Schema_isMinCodePoints(8),
        Schema_isMaxCodePoints(8),
        schemaPattern,
      ),
      settings: NetworkSettings,
    }),
);

export type UpdateNetworkSettingsRequest =
  typeof UpdateNetworkSettingsRequest.Type;
