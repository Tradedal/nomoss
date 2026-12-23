// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  isGreaterThanOrEqualTo,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMaxProperties,
  isMinCodePoints,
  isMinLength,
  isPattern,
  isPropertyNames,
  Literal,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Struct,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]{8}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9-_:]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\S\\s]*$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\S]+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):wickr:[a-z0-9-]+:[0-9]{12}:network\\/[0-9]{8}$",
      "u",
    ),
  ),
);

export const BadRequestError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
  }),
);

export type BadRequestError = typeof BadRequestError.Type;

export const ForbiddenError = BadRequestError;

export type ForbiddenError = typeof ForbiddenError.Type;

export const InternalServerError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String.check(schemaPattern_3),
  }),
);

export type InternalServerError = typeof InternalServerError.Type;

export const RateLimitError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(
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
  Struct({
    networkId: Schema_String.check(
      isMinCodePoints(8),
      isMaxCodePoints(8),
      schemaPattern,
    ),
    userIds: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(10), schemaPattern_4),
    ),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type BatchDeleteUserRequest = typeof BatchDeleteUserRequest.Type;

export const BatchLookupUserUnameRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      networkId: Schema_String.check(
        isMinCodePoints(8),
        isMaxCodePoints(8),
        schemaPattern,
      ),
      unames: Schema_Array(Schema_String.check(schemaPattern_3)),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(64),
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
    Struct({
      networkId: Schema_String.check(
        isMinCodePoints(8),
        isMaxCodePoints(8),
        schemaPattern,
      ),
      userId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(10),
        schemaPattern_4,
      ),
      appIds: Schema_Array(Schema_String.check(schemaPattern_3)),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(64),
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
    Struct({
      networkId: Schema_String.check(
        isMinCodePoints(8),
        isMaxCodePoints(8),
        schemaPattern,
      ),
      suspend: Schema_Boolean,
      userIds: Schema_Array(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(10),
          schemaPattern_4,
        ),
      ),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type BatchToggleUserSuspendStatusRequest =
  typeof BatchToggleUserSuspendStatusRequest.Type;

export const CreateBotRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    networkId: Schema_String.check(
      isMinCodePoints(8),
      isMaxCodePoints(8),
      schemaPattern,
    ),
    username: Schema_String.check(schemaPattern_3),
    displayName: optionalKey(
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
  Struct({
    message: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    botId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(10),
      schemaPattern_4,
    ),
    networkId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(8),
          isMaxCodePoints(8),
          schemaPattern,
        ),
      ),
    ),
    username: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    displayName: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    groupId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
  }),
);

export type CreateBotResponseContent = typeof CreateBotResponseContent.Type;

export const CreateDataRetentionBotRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      networkId: Schema_String.check(
        isMinCodePoints(8),
        isMaxCodePoints(8),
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
    Struct({
      challenge: Schema_String.annotate({ format: "password" }).check(
        schemaPattern_3,
      ),
    }),
  );

export type CreateDataRetentionBotChallengeResponseContent =
  typeof CreateDataRetentionBotChallengeResponseContent.Type;

export const CreateNetworkResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      networkId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(8),
            isMaxCodePoints(8),
            schemaPattern,
          ),
        ),
      ),
      networkName: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      encryptionKeyArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
    }),
);

export type CreateNetworkResponseContent =
  typeof CreateNetworkResponseContent.Type;

export const DeleteBotRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    networkId: Schema_String.check(
      isMinCodePoints(8),
      isMaxCodePoints(8),
      schemaPattern,
    ),
    botId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(10),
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
  Struct({
    networkId: Schema_String.check(
      isMinCodePoints(8),
      isMaxCodePoints(8),
      schemaPattern,
    ),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(64),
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
  Struct({
    networkId: Schema_String.check(
      isMinCodePoints(8),
      isMaxCodePoints(8),
      schemaPattern,
    ),
    groupId: Schema_String.check(schemaPattern_3),
  }),
);

export type DeleteSecurityGroupRequest = typeof DeleteSecurityGroupRequest.Type;

export const DeleteSecurityGroupResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      message: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      networkId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(8),
            isMaxCodePoints(8),
            schemaPattern,
          ),
        ),
      ),
      groupId: optionalKey(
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
    Struct({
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
    Struct({
      botName: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      botExists: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      isBotActive: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      isDataRetentionBotRegistered: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      isDataRetentionServiceEnabled: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      isPubkeyMsgAcked: optionalKey(optionalRestJsonMember(Schema_Boolean)),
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
  Struct({
    networkId: Schema_String.check(
      isMinCodePoints(8),
      isMaxCodePoints(8),
      schemaPattern,
    ),
    clientId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    code: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    grantType: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    redirectUri: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    url: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    clientSecret: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_3),
      ),
    ),
    codeVerifier: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    certificate: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
  }),
);

export type GetOidcInfoRequest = typeof GetOidcInfoRequest.Type;

export const GetOpentdfConfigRequest = CreateDataRetentionBotRequest;

export type GetOpentdfConfigRequest = typeof GetOpentdfConfigRequest.Type;

export const GetOpentdfConfigResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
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

export const GetServerlessDataRetentionResourcesRequest =
  CreateDataRetentionBotRequest;

export type GetServerlessDataRetentionResourcesRequest =
  typeof GetServerlessDataRetentionResourcesRequest.Type;

export const GetServerlessDataRetentionResourcesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      s3BucketName: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      kmsKeyArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      passwordRecoveryKmsKeyArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
    }),
  );

export type GetServerlessDataRetentionResourcesResponseContent =
  typeof GetServerlessDataRetentionResourcesResponseContent.Type;

export const GetUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    networkId: Schema_String.check(
      isMinCodePoints(8),
      isMaxCodePoints(8),
      schemaPattern,
    ),
    userId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(10),
      schemaPattern_4,
    ),
    startTime: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    endTime: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type GetUserRequest = typeof GetUserRequest.Type;

export const GetUserResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    userId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(10),
      schemaPattern_4,
    ),
    firstName: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_3),
      ),
    ),
    lastName: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_3),
      ),
    ),
    username: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    isAdmin: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    suspended: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    status: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    lastActivity: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    lastLogin: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    securityGroupIds: optionalKey(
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
    Struct({
      pending: Schema_Number.check(Schema_isFinite()),
      active: Schema_Number.check(Schema_isFinite()),
      rejected: Schema_Number.check(Schema_isFinite()),
      remaining: Schema_Number.check(Schema_isFinite()),
      total: Schema_Number.check(Schema_isFinite()),
    }),
);

export type GetUsersCountResponseContent =
  typeof GetUsersCountResponseContent.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_6,
    ),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const PutServerlessDataRetentionResourcesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      networkId: Schema_String.check(
        isMinCodePoints(8),
        isMaxCodePoints(8),
        schemaPattern,
      ),
      s3BucketName: Schema_String.check(schemaPattern_3),
      kmsKeyArn: Schema_String.check(schemaPattern_3),
      passwordRecoveryKmsKeyArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
    }),
  );

export type PutServerlessDataRetentionResourcesRequest =
  typeof PutServerlessDataRetentionResourcesRequest.Type;

export const PutServerlessDataRetentionResourcesResponseContent =
  BadRequestError;

export type PutServerlessDataRetentionResourcesResponseContent =
  typeof PutServerlessDataRetentionResourcesResponseContent.Type;

export const RegisterOidcConfigRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    networkId: Schema_String.check(
      isMinCodePoints(8),
      isMaxCodePoints(8),
      schemaPattern,
    ),
    companyId: Schema_String.check(schemaPattern_3),
    customUsername: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    extraAuthParams: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    issuer: Schema_String.check(schemaPattern_3),
    scopes: Schema_String.check(schemaPattern_3),
    secret: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_3),
      ),
    ),
    ssoTokenBufferMinutes: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    userId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
  }),
);

export type RegisterOidcConfigRequest = typeof RegisterOidcConfigRequest.Type;

export const RegisterOidcConfigResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      applicationName: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      clientId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      companyId: Schema_String.check(schemaPattern_3),
      scopes: Schema_String.check(schemaPattern_3),
      issuer: Schema_String.check(schemaPattern_3),
      clientSecret: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(schemaPattern_3),
        ),
      ),
      secret: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(schemaPattern_3),
        ),
      ),
      redirectUrl: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      userId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      customUsername: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      caCertificate: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      applicationId: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(10).annotate({
              expected: "a value less than or equal to 10",
            }),
          ),
        ),
      ),
      ssoTokenBufferMinutes: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      extraAuthParams: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
    }),
  );

export type RegisterOidcConfigResponseContent =
  typeof RegisterOidcConfigResponseContent.Type;

export const RegisterOidcConfigTestRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      networkId: Schema_String.check(
        isMinCodePoints(8),
        isMaxCodePoints(8),
        schemaPattern,
      ),
      extraAuthParams: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      issuer: Schema_String.check(schemaPattern_3),
      scopes: Schema_String.check(schemaPattern_3),
      certificate: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
    }),
);

export type RegisterOidcConfigTestRequest =
  typeof RegisterOidcConfigTestRequest.Type;

export const RegisterOidcConfigTestResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      tokenEndpoint: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      userinfoEndpoint: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      responseTypesSupported: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_3)),
        ),
      ),
      scopesSupported: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_3)),
        ),
      ),
      issuer: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      authorizationEndpoint: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      endSessionEndpoint: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      logoutEndpoint: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      grantTypesSupported: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_3)),
        ),
      ),
      revocationEndpoint: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      tokenEndpointAuthMethodsSupported: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_3)),
        ),
      ),
      microsoftMultiRefreshToken: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }),
  );

export type RegisterOidcConfigTestResponseContent =
  typeof RegisterOidcConfigTestResponseContent.Type;

export const RegisterOpentdfConfigRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      networkId: Schema_String.check(
        isMinCodePoints(8),
        isMaxCodePoints(8),
        schemaPattern,
      ),
      clientId: Schema_String.check(schemaPattern_3),
      clientSecret: Schema_String.annotate({ format: "password" }).check(
        schemaPattern_3,
      ),
      domain: Schema_String.check(schemaPattern_3),
      provider: Schema_String.check(schemaPattern_3),
      dryRun: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }),
);

export type RegisterOpentdfConfigRequest =
  typeof RegisterOpentdfConfigRequest.Type;

export const RegisterOpentdfConfigResponseContent =
  GetOpentdfConfigResponseContent;

export type RegisterOpentdfConfigResponseContent =
  typeof RegisterOpentdfConfigResponseContent.Type;

export const RegisterServerlessDataRetentionPortfolioRequest =
  CreateDataRetentionBotRequest;

export type RegisterServerlessDataRetentionPortfolioRequest =
  typeof RegisterServerlessDataRetentionPortfolioRequest.Type;

export const RegisterServerlessDataRetentionPortfolioResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      portfolioId: Schema_String.check(schemaPattern_3),
    }),
  );

export type RegisterServerlessDataRetentionPortfolioResponseContent =
  typeof RegisterServerlessDataRetentionPortfolioResponseContent.Type;

export const StartServerlessDataRetentionBotDeviceRequest =
  CreateDataRetentionBotRequest;

export type StartServerlessDataRetentionBotDeviceRequest =
  typeof StartServerlessDataRetentionBotDeviceRequest.Type;

export const StartServerlessDataRetentionBotDeviceResponseContent =
  BadRequestError;

export type StartServerlessDataRetentionBotDeviceResponseContent =
  typeof StartServerlessDataRetentionBotDeviceResponseContent.Type;

export const StopDataRetentionBotDeviceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      networkId: Schema_String.check(
        isMinCodePoints(8),
        isMaxCodePoints(8),
        schemaPattern,
      ),
      dataRetentionType: Schema_String.check(schemaPattern_3),
    }),
  );

export type StopDataRetentionBotDeviceRequest =
  typeof StopDataRetentionBotDeviceRequest.Type;

export const StopDataRetentionBotDeviceResponseContent = BadRequestError;

export type StopDataRetentionBotDeviceResponseContent =
  typeof StopDataRetentionBotDeviceResponseContent.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_6,
    ),
    tagKeys: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ).check(isMaxLength(50)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateBotRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    networkId: Schema_String.check(
      isMinCodePoints(8),
      isMaxCodePoints(8),
      schemaPattern,
    ),
    botId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(10),
      schemaPattern_4,
    ),
    displayName: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    groupId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    challenge: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_3),
      ),
    ),
    suspend: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }),
);

export type UpdateBotRequest = typeof UpdateBotRequest.Type;

export const UpdateBotResponseContent = BadRequestError;

export type UpdateBotResponseContent = typeof UpdateBotResponseContent.Type;

export const UpdateDataRetentionResponseContent = BadRequestError;

export type UpdateDataRetentionResponseContent =
  typeof UpdateDataRetentionResponseContent.Type;

export const UpdateGuestUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    networkId: Schema_String.check(
      isMinCodePoints(8),
      isMaxCodePoints(8),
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
  Struct({
    networkId: Schema_String.check(
      isMinCodePoints(8),
      isMaxCodePoints(8),
      schemaPattern,
    ),
    networkName: Schema_String.check(schemaPattern_3),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    encryptionKeyArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
  }),
);

export type UpdateNetworkRequest = typeof UpdateNetworkRequest.Type;

export const UpdateNetworkResponseContent = BadRequestError;

export type UpdateNetworkResponseContent =
  typeof UpdateNetworkResponseContent.Type;

export const UpdateUserResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    userId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(10),
      schemaPattern_4,
    ),
    networkId: Schema_String.check(
      isMinCodePoints(8),
      isMaxCodePoints(8),
      schemaPattern,
    ),
    securityGroupIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_5)),
      ),
    ),
    firstName: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_3),
      ),
    ),
    lastName: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_3),
      ),
    ),
    middleName: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    suspended: Schema_Boolean,
    modified: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    status: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    inviteCode: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    inviteExpiration: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    codeValidation: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }),
);

export type UpdateUserResponseContent = typeof UpdateUserResponseContent.Type;

export const BatchCreateUserRequestItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    firstName: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_3),
      ),
    ),
    lastName: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_3),
      ),
    ),
    securityGroupIds: Schema_Array(Schema_String.check(schemaPattern_5)),
    username: Schema_String.check(schemaPattern_3),
    inviteCode: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    inviteCodeTtl: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    codeValidation: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "BatchCreateUserRequestItem" }),
);

export type BatchCreateUserRequestItem = typeof BatchCreateUserRequestItem.Type;

export const User = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    userId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(10),
          schemaPattern_4,
        ),
      ),
    ),
    firstName: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_3),
      ),
    ),
    lastName: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_3),
      ),
    ),
    username: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    securityGroups: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_5)),
      ),
    ),
    isAdmin: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    suspended: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    status: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    otpEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    scimId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    type: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    cell: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    countryCode: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    challengeFailures: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    isInviteExpired: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    isUser: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    inviteCode: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    codeValidation: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    uname: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
  }).annotate({ identifier: "User" }),
);

export type User = typeof User.Type;

export const BatchUserErrorResponseItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    field: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    reason: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    userId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(10),
      schemaPattern_4,
    ),
  }).annotate({ identifier: "BatchUserErrorResponseItem" }),
);

export type BatchUserErrorResponseItem = typeof BatchUserErrorResponseItem.Type;

export const ErrorDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    field: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    reason: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
  }).annotate({ identifier: "ErrorDetail" }),
);

export type ErrorDetail = typeof ErrorDetail.Type;

export const BatchUserSuccessResponseItem = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      userId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(10),
        schemaPattern_4,
      ),
    }).annotate({ identifier: "BatchUserSuccessResponseItem" }),
);

export type BatchUserSuccessResponseItem =
  typeof BatchUserSuccessResponseItem.Type;

export const BatchUnameSuccessResponseItem = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      uname: Schema_String,
      username: Schema_String.check(schemaPattern_3),
    }).annotate({ identifier: "BatchUnameSuccessResponseItem" }),
);

export type BatchUnameSuccessResponseItem =
  typeof BatchUnameSuccessResponseItem.Type;

export const BatchUnameErrorResponseItem = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      field: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      reason: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      uname: Schema_String,
    }).annotate({ identifier: "BatchUnameErrorResponseItem" }),
);

export type BatchUnameErrorResponseItem =
  typeof BatchUnameErrorResponseItem.Type;

export const BatchDeviceSuccessResponseItem = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      appId: Schema_String.check(schemaPattern_3),
    }).annotate({ identifier: "BatchDeviceSuccessResponseItem" }),
);

export type BatchDeviceSuccessResponseItem =
  typeof BatchDeviceSuccessResponseItem.Type;

export const BatchDeviceErrorResponseItem = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      field: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      reason: optionalKey(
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

export const NetworkTags = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
  ).check(
    isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ).annotate({
      identifier: "NetworkTags",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type NetworkTags = typeof NetworkTags.Type;

export const BotStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal(1), Literal(2)]).annotate({ identifier: "BotStatus" }),
);

export type BotStatus = typeof BotStatus.Type;

export const GuestUserHistoryCount = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    month: Schema_String.check(schemaPattern_3),
    count: Schema_String.check(schemaPattern_3),
  }).annotate({ identifier: "GuestUserHistoryCount" }),
);

export type GuestUserHistoryCount = typeof GuestUserHistoryCount.Type;

export const Setting = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    optionName: Schema_String.check(schemaPattern_3),
    value: Schema_String.check(schemaPattern_3),
    type: Schema_String.check(schemaPattern_3),
  }).annotate({ identifier: "Setting" }),
);

export type Setting = typeof Setting.Type;

export const OidcConfigInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    applicationName: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    clientId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    companyId: Schema_String.check(schemaPattern_3),
    scopes: Schema_String.check(schemaPattern_3),
    issuer: Schema_String.check(schemaPattern_3),
    clientSecret: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_3),
      ),
    ),
    secret: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_3),
      ),
    ),
    redirectUrl: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    userId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    customUsername: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    caCertificate: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    applicationId: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
    ),
    ssoTokenBufferMinutes: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    extraAuthParams: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
  }).annotate({ identifier: "OidcConfigInfo" }),
);

export type OidcConfigInfo = typeof OidcConfigInfo.Type;

export const OidcTokenInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    codeVerifier: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    codeChallenge: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    accessToken: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    idToken: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    refreshToken: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    tokenType: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    expiresIn: optionalKey(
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
  Struct({
    username: Schema_String.check(schemaPattern_3),
    admin: Schema_String.check(schemaPattern_3),
    modified: Schema_String.check(schemaPattern_3),
    usernameHash: Schema_String.check(schemaPattern_3),
  }).annotate({ identifier: "BlockedGuestUser" }),
);

export type BlockedGuestUser = typeof BlockedGuestUser.Type;

export const BasicDeviceObject = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    appId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    created: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    lastLogin: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    statusText: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    suspend: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    type: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
  }).annotate({ identifier: "BasicDeviceObject" }),
);

export type BasicDeviceObject = typeof BasicDeviceObject.Type;

export const GuestUser = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    billingPeriod: Schema_String.check(schemaPattern_3),
    username: Schema_String.check(schemaPattern_3),
    usernameHash: Schema_String.check(schemaPattern_3),
  }).annotate({ identifier: "GuestUser" }),
);

export type GuestUser = typeof GuestUser.Type;

export const UserStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal(1), Literal(2)]).annotate({ identifier: "UserStatus" }),
);

export type UserStatus = typeof UserStatus.Type;

export const DataRetentionActionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DataRetentionActionType" }),
);

export type DataRetentionActionType = typeof DataRetentionActionType.Type;

export const UpdateUserDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    firstName: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_3),
      ),
    ),
    lastName: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_3),
      ),
    ),
    username: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    securityGroupIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_5)),
      ),
    ),
    inviteCode: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    inviteCodeTtl: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    codeValidation: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "UpdateUserDetails" }),
);

export type UpdateUserDetails = typeof UpdateUserDetails.Type;

export const WickrAwsNetworks = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    region: Schema_String.check(schemaPattern_3),
    networkId: Schema_String.check(
      isMinCodePoints(8),
      isMaxCodePoints(8),
      schemaPattern,
    ),
  }).annotate({ identifier: "WickrAwsNetworks" }),
);

export type WickrAwsNetworks = typeof WickrAwsNetworks.Type;

export const PermittedWickrEnterpriseNetwork = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      domain: Schema_String.check(schemaPattern_3),
      networkId: Schema_String.check(
        isMinCodePoints(8),
        isMaxCodePoints(8),
        schemaPattern,
      ),
    }).annotate({ identifier: "PermittedWickrEnterpriseNetwork" }),
);

export type PermittedWickrEnterpriseNetwork =
  typeof PermittedWickrEnterpriseNetwork.Type;

export const ConsentPopupConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    enabled: Schema_Boolean,
    header: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(100), schemaPattern_3),
      ),
    ),
    content: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(5000), schemaPattern_3),
      ),
    ),
    closeButtonLabel: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(20), schemaPattern_3),
      ),
    ),
  }).annotate({ identifier: "ConsentPopupConfig" }),
);

export type ConsentPopupConfig = typeof ConsentPopupConfig.Type;

export const CallingSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    canStart11Call: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    canVideoCall: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    forceTcpCall: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "CallingSettings" }),
);

export type CallingSettings = typeof CallingSettings.Type;

export const PasswordRequirements = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    lowercase: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    minLength: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    numbers: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    symbols: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    uppercase: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "PasswordRequirements" }),
);

export type PasswordRequirements = typeof PasswordRequirements.Type;

export const ShredderSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    canProcessManually: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    intensity: optionalKey(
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
  Struct({
    networkId: Schema_String.check(
      isMinCodePoints(8),
      isMaxCodePoints(8),
      schemaPattern,
    ),
    users: Schema_Array(BatchCreateUserRequestItem),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type BatchCreateUserRequest = typeof BatchCreateUserRequest.Type;

export const ListSecurityGroupUsersResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      users: Schema_Array(User),
      nextToken: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
    }),
  );

export type ListSecurityGroupUsersResponseContent =
  typeof ListSecurityGroupUsersResponseContent.Type;

export const ListUsersResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nextToken: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    users: optionalKey(optionalRestJsonMember(Schema_Array(User))),
  }),
);

export type ListUsersResponseContent = typeof ListUsersResponseContent.Type;

export const BatchCreateUserResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      message: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      successful: optionalKey(optionalRestJsonMember(Schema_Array(User))),
      failed: optionalKey(
        optionalRestJsonMember(Schema_Array(BatchUserErrorResponseItem)),
      ),
    }),
);

export type BatchCreateUserResponseContent =
  typeof BatchCreateUserResponseContent.Type;

export const ValidationError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    reasons: optionalKey(optionalRestJsonMember(Schema_Array(ErrorDetail))),
    message: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
  }),
);

export type ValidationError = typeof ValidationError.Type;

export const BatchDeleteUserResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      message: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      successful: optionalKey(
        optionalRestJsonMember(Schema_Array(BatchUserSuccessResponseItem)),
      ),
      failed: optionalKey(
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
    Struct({
      message: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      successful: optionalKey(
        optionalRestJsonMember(Schema_Array(BatchUnameSuccessResponseItem)),
      ),
      failed: optionalKey(
        optionalRestJsonMember(Schema_Array(BatchUnameErrorResponseItem)),
      ),
    }),
  );

export type BatchLookupUserUnameResponseContent =
  typeof BatchLookupUserUnameResponseContent.Type;

export const BatchResetDevicesForUserResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      message: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      successful: optionalKey(
        optionalRestJsonMember(Schema_Array(BatchDeviceSuccessResponseItem)),
      ),
      failed: optionalKey(
        optionalRestJsonMember(Schema_Array(BatchDeviceErrorResponseItem)),
      ),
    }),
  );

export type BatchResetDevicesForUserResponseContent =
  typeof BatchResetDevicesForUserResponseContent.Type;

export const CreateNetworkRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    networkName: Schema_String.check(schemaPattern_3),
    accessLevel: AccessLevel,
    enablePremiumFreeTrial: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    encryptionKeyArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    tags: optionalKey(optionalRestJsonMember(NetworkTags)),
  }),
);

export type CreateNetworkRequest = typeof CreateNetworkRequest.Type;

export const GetNetworkResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    networkId: Schema_String.check(
      isMinCodePoints(8),
      isMaxCodePoints(8),
      schemaPattern,
    ),
    networkName: Schema_String.check(schemaPattern_3),
    accessLevel: AccessLevel,
    awsAccountId: Schema_String.check(schemaPattern_3),
    networkArn: Schema_String.check(schemaPattern_3),
    standing: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    freeTrialExpiration: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    migrationState: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    encryptionKeyArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    tags: optionalKey(optionalRestJsonMember(NetworkTags)),
  }),
);

export type GetNetworkResponseContent = typeof GetNetworkResponseContent.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      tags: optionalKey(optionalRestJsonMember(NetworkTags)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_6,
    ),
    tags: NetworkTags,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const Network = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    networkId: Schema_String.check(
      isMinCodePoints(8),
      isMaxCodePoints(8),
      schemaPattern,
    ),
    networkName: Schema_String.check(schemaPattern_3),
    accessLevel: AccessLevel,
    awsAccountId: Schema_String.check(schemaPattern_3),
    networkArn: Schema_String.check(schemaPattern_3),
    standing: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    freeTrialExpiration: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    migrationState: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    encryptionKeyArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    tags: optionalKey(optionalRestJsonMember(NetworkTags)),
  }).annotate({ identifier: "Network" }),
);

export type Network = typeof Network.Type;

export const GetBotResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    botId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    displayName: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    username: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    uname: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    pubkey: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    status: optionalKey(optionalRestJsonMember(BotStatus)),
    groupId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    hasChallenge: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    suspended: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    lastLogin: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
  }),
);

export type GetBotResponseContent = typeof GetBotResponseContent.Type;

export const Bot = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    botId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    displayName: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    username: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    uname: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    pubkey: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    status: optionalKey(optionalRestJsonMember(BotStatus)),
    groupId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    hasChallenge: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    suspended: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    lastLogin: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
  }).annotate({ identifier: "Bot" }),
);

export type Bot = typeof Bot.Type;

export const GetGuestUserHistoryCountResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      history: Schema_Array(GuestUserHistoryCount),
    }),
  );

export type GetGuestUserHistoryCountResponseContent =
  typeof GetGuestUserHistoryCountResponseContent.Type;

export const GetNetworkSettingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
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
  Struct({
    openidConnectInfo: optionalKey(optionalRestJsonMember(OidcConfigInfo)),
    tokenInfo: optionalKey(optionalRestJsonMember(OidcTokenInfo)),
  }),
);

export type GetOidcInfoResponseContent = typeof GetOidcInfoResponseContent.Type;

export const ListBlockedGuestUsersRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      networkId: Schema_String.check(
        isMinCodePoints(8),
        isMaxCodePoints(8),
        schemaPattern,
      ),
      maxResults: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      sortDirection: optionalKey(optionalRestJsonMember(SortDirection)),
      sortFields: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      username: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      admin: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
    }),
);

export type ListBlockedGuestUsersRequest =
  typeof ListBlockedGuestUsersRequest.Type;

export const ListBotsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    networkId: Schema_String.check(
      isMinCodePoints(8),
      isMaxCodePoints(8),
      schemaPattern,
    ),
    nextToken: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    maxResults: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    sortFields: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    sortDirection: optionalKey(optionalRestJsonMember(SortDirection)),
    displayName: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    username: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    status: optionalKey(optionalRestJsonMember(BotStatus)),
    groupId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
  }),
);

export type ListBotsRequest = typeof ListBotsRequest.Type;

export const ListDevicesForUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    networkId: Schema_String.check(
      isMinCodePoints(8),
      isMaxCodePoints(8),
      schemaPattern,
    ),
    userId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(10),
      schemaPattern_4,
    ),
    nextToken: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    maxResults: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    sortFields: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    sortDirection: optionalKey(optionalRestJsonMember(SortDirection)),
  }),
);

export type ListDevicesForUserRequest = typeof ListDevicesForUserRequest.Type;

export const ListGuestUsersRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    networkId: Schema_String.check(
      isMinCodePoints(8),
      isMaxCodePoints(8),
      schemaPattern,
    ),
    maxResults: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    sortDirection: optionalKey(optionalRestJsonMember(SortDirection)),
    sortFields: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    username: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    billingPeriod: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    nextToken: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
  }),
);

export type ListGuestUsersRequest = typeof ListGuestUsersRequest.Type;

export const ListNetworksRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    maxResults: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    sortFields: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    sortDirection: optionalKey(optionalRestJsonMember(SortDirection)),
    nextToken: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
  }),
);

export type ListNetworksRequest = typeof ListNetworksRequest.Type;

export const ListSecurityGroupUsersRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      networkId: Schema_String.check(
        isMinCodePoints(8),
        isMaxCodePoints(8),
        schemaPattern,
      ),
      groupId: Schema_String.check(schemaPattern_3),
      nextToken: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      maxResults: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      sortFields: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      sortDirection: optionalKey(optionalRestJsonMember(SortDirection)),
    }),
);

export type ListSecurityGroupUsersRequest =
  typeof ListSecurityGroupUsersRequest.Type;

export const ListSecurityGroupsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    networkId: Schema_String.check(
      isMinCodePoints(8),
      isMaxCodePoints(8),
      schemaPattern,
    ),
    nextToken: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    maxResults: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    sortFields: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    sortDirection: optionalKey(optionalRestJsonMember(SortDirection)),
  }),
);

export type ListSecurityGroupsRequest = typeof ListSecurityGroupsRequest.Type;

export const ListBlockedGuestUsersResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nextToken: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      blocklist: Schema_Array(BlockedGuestUser),
    }),
  );

export type ListBlockedGuestUsersResponseContent =
  typeof ListBlockedGuestUsersResponseContent.Type;

export const ListDevicesForUserResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nextToken: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      devices: Schema_Array(BasicDeviceObject),
    }),
  );

export type ListDevicesForUserResponseContent =
  typeof ListDevicesForUserResponseContent.Type;

export const ListGuestUsersResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      nextToken: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      guestlist: Schema_Array(GuestUser),
    }),
);

export type ListGuestUsersResponseContent =
  typeof ListGuestUsersResponseContent.Type;

export const ListUsersRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    networkId: Schema_String.check(
      isMinCodePoints(8),
      isMaxCodePoints(8),
      schemaPattern,
    ),
    nextToken: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    maxResults: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    sortFields: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    sortDirection: optionalKey(optionalRestJsonMember(SortDirection)),
    firstName: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_3),
      ),
    ),
    lastName: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_3),
      ),
    ),
    username: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    status: optionalKey(optionalRestJsonMember(UserStatus)),
    groupId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
  }),
);

export type ListUsersRequest = typeof ListUsersRequest.Type;

export const UpdateDataRetentionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    networkId: Schema_String.check(
      isMinCodePoints(8),
      isMaxCodePoints(8),
      schemaPattern,
    ),
    actionType: DataRetentionActionType,
  }),
);

export type UpdateDataRetentionRequest = typeof UpdateDataRetentionRequest.Type;

export const UpdateUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    networkId: Schema_String.check(
      isMinCodePoints(8),
      isMaxCodePoints(8),
      schemaPattern,
    ),
    userId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(10),
      schemaPattern_4,
    ),
    userDetails: optionalKey(optionalRestJsonMember(UpdateUserDetails)),
  }),
);

export type UpdateUserRequest = typeof UpdateUserRequest.Type;

export const SecurityGroupSettingsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      lockoutThreshold: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      permittedNetworks: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(8),
              isMaxCodePoints(8),
              schemaPattern,
            ),
          ),
        ),
      ),
      enableGuestFederation: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      globalFederation: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      federationMode: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      enableRestrictedGlobalFederation: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      permittedWickrAwsNetworks: optionalKey(
        optionalRestJsonMember(Schema_Array(WickrAwsNetworks)),
      ),
      permittedWickrEnterpriseNetworks: optionalKey(
        optionalRestJsonMember(Schema_Array(PermittedWickrEnterpriseNetwork)),
      ),
    }).annotate({ identifier: "SecurityGroupSettingsRequest" }),
);

export type SecurityGroupSettingsRequest =
  typeof SecurityGroupSettingsRequest.Type;

export const SecurityGroupSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    alwaysReauthenticate: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    atakPackageValues: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_3)),
      ),
    ),
    calling: optionalKey(optionalRestJsonMember(CallingSettings)),
    checkForUpdates: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    enableAtak: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    enableCrashReports: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    enableFileDownload: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    enableGuestFederation: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    enableNotificationPreview: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    enableOpenAccessOption: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    enableRestrictedGlobalFederation: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    filesEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    forceDeviceLockout: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    forceOpenAccess: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    forceReadReceipts: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    globalFederation: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    isAtoEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    isLinkPreviewEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    locationAllowMaps: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    locationEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    maxAutoDownloadSize: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    maxBor: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    maxTtl: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    messageForwardingEnabled: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    passwordRequirements: optionalKey(
      optionalRestJsonMember(PasswordRequirements),
    ),
    presenceEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    quickResponses: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_3)),
      ),
    ),
    showMasterRecoveryKey: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    shredder: optionalKey(optionalRestJsonMember(ShredderSettings)),
    ssoMaxIdleMinutes: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    maxNonSsoSessionMinutes: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(525600).annotate({
            expected: "a value less than or equal to 525600",
          }),
        ),
      ),
    ),
    federationMode: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    lockoutThreshold: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    permittedNetworks: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(8),
            isMaxCodePoints(8),
            schemaPattern,
          ),
        ),
      ),
    ),
    permittedWickrAwsNetworks: optionalKey(
      optionalRestJsonMember(Schema_Array(WickrAwsNetworks)),
    ),
    permittedWickrEnterpriseNetworks: optionalKey(
      optionalRestJsonMember(Schema_Array(PermittedWickrEnterpriseNetwork)),
    ),
  }).annotate({ identifier: "SecurityGroupSettings" }),
);

export type SecurityGroupSettings = typeof SecurityGroupSettings.Type;

export const ReadReceiptConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: optionalKey(optionalRestJsonMember(Status)),
  }).annotate({ identifier: "ReadReceiptConfig" }),
);

export type ReadReceiptConfig = typeof ReadReceiptConfig.Type;

export const ListNetworksResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      networks: Schema_Array(Network),
      nextToken: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
    }),
);

export type ListNetworksResponseContent =
  typeof ListNetworksResponseContent.Type;

export const ListBotsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bots: Schema_Array(Bot),
    nextToken: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
  }),
);

export type ListBotsResponseContent = typeof ListBotsResponseContent.Type;

export const CreateSecurityGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    networkId: Schema_String.check(
      isMinCodePoints(8),
      isMaxCodePoints(8),
      schemaPattern,
    ),
    name: Schema_String.check(schemaPattern_3),
    securityGroupSettings: SecurityGroupSettingsRequest,
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type CreateSecurityGroupRequest = typeof CreateSecurityGroupRequest.Type;

export const UpdateSecurityGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    networkId: Schema_String.check(
      isMinCodePoints(8),
      isMaxCodePoints(8),
      schemaPattern,
    ),
    groupId: Schema_String.check(schemaPattern_3),
    name: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    securityGroupSettings: optionalKey(
      optionalRestJsonMember(SecurityGroupSettings),
    ),
  }),
);

export type UpdateSecurityGroupRequest = typeof UpdateSecurityGroupRequest.Type;

export const SecurityGroup = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    activeMembers: Schema_Number.check(Schema_isFinite()),
    botMembers: Schema_Number.check(Schema_isFinite()),
    activeDirectoryGuid: optionalKey(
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
  Struct({
    enableClientMetrics: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    readReceiptConfig: optionalKey(optionalRestJsonMember(ReadReceiptConfig)),
    dataRetention: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    enableTrustedDataFormat: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    consentPopup: optionalKey(optionalRestJsonMember(ConsentPopupConfig)),
  }).annotate({ identifier: "NetworkSettings" }),
);

export type NetworkSettings = typeof NetworkSettings.Type;

export const CreateSecurityGroupResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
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
    Struct({
      securityGroups: optionalKey(
        optionalRestJsonMember(Schema_Array(SecurityGroup)),
      ),
      nextToken: optionalKey(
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
    Struct({
      networkId: Schema_String.check(
        isMinCodePoints(8),
        isMaxCodePoints(8),
        schemaPattern,
      ),
      settings: NetworkSettings,
    }),
);

export type UpdateNetworkSettingsRequest =
  typeof UpdateNetworkSettingsRequest.Type;
