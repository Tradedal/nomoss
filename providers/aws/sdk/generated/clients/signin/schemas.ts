// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  isGreaterThanOrEqualTo,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMinCodePoints,
  isMinLength,
  isPattern,
  isPropertyNames,
  Never,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws:((iam::[0-9]{12}:role\\/[a-zA-Z0-9_+=,.@-]{1,64})|(iam::[0-9]{12}:user\\/[a-zA-Z0-9_+=,.@-]{1,64})|(sts::[0-9]{12}:federated-user\\/[a-zA-Z0-9_+=,.@-]{2,193})|(iam::[0-9]{12}:root)|(iam::[0-9]{12}:[*]))$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^client_credentials$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^Bearer$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^aws_sigv4$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^urn:ietf:params:oauth:grant-type:(token-exchange|jwt-bearer)$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^urn:ietf:params:oauth:token-type:.+$", "u"),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^urn:ietf:params:oauth:token-type:access_token$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^(\\d{12}|o-[a-z0-9]{10}|r-[0-9a-z]{4,32})$", "u"),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9+/]{64}=?$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[!-~]+$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws:((iam::[0-9]{12}:role\\/[a-zA-Z0-9_+=,.@-]{1,64})|(iam::[0-9]{12}:user\\/[a-zA-Z0-9_+=,.@-]{1,64})|(sts::[0-9]{12}:federated-user\\/[a-zA-Z0-9_+=,.@-]{2,193})|(iam::[0-9]{12}:root))$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^ASO[AR][A-Za-z0-9+/=_\\-]+$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(access_token|refresh_token)$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[-a-zA-Z0-9+=/_]*$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^vpc-([0-9a-f]{8}|[0-9a-f]{17})$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^vpce-[a-z0-9]{8,20}$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z]{2}(-[a-z]+)+-\\d+$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[a-z]+)*:((iam::[0-9]{12}:role\\/[a-zA-Z0-9_+=,.@-]{1,64})|(iam::[0-9]{12}:user\\/[a-zA-Z0-9_+=,.@-]{1,64})|(sts::[0-9]{12}:federated-user\\/[a-zA-Z0-9_+=,.@-]{2,193})|(iam::[0-9]{12}:root))$",
      "u",
    ),
  ),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^ASOR[A-Za-z0-9+/=_\\-]+$", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws:signin:::devtools\\/(cross-device|same-device)$",
      "u",
    ),
  ),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(authorization_code|refresh_token)$", "u")),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9\\-._~]+$", "u")),
);

export const BatchRevokeSessionsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    principalArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern,
        ),
      ),
    ),
    sessionArns: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    ).check(isMinLength(1), isMaxLength(5)),
    reason: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
  }),
);

export type BatchRevokeSessionsInput = typeof BatchRevokeSessionsInput.Type;

export const CreateBearerTokenRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    grant_type: Schema_String.check(schemaPattern_2),
    resource: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    duration: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(300).annotate({
            expected: "a value greater than or equal to 300",
          }),
        ),
      ),
    ),
  }),
);

export type CreateBearerTokenRequest = typeof CreateBearerTokenRequest.Type;

export const CreateBearerTokenResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      access_token: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(4096),
      ),
      token_type: Schema_String.check(schemaPattern_3),
      expires_in: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    }),
  );

export type CreateBearerTokenResponseContent =
  typeof CreateBearerTokenResponseContent.Type;

export const CreateOAuth2TokenWithIAMRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      grant_type: Schema_String.check(schemaPattern_2),
      resource: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    }),
);

export type CreateOAuth2TokenWithIAMRequest =
  typeof CreateOAuth2TokenWithIAMRequest.Type;

export const CreateOAuth2TokenWithIAMResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      access_token: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(4096),
      ),
      token_type: Schema_String.check(schemaPattern_3),
      expires_in: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(3600).annotate({
          expected: "a value less than or equal to 3600",
        }),
      ),
    }),
  );

export type CreateOAuth2TokenWithIAMResponseContent =
  typeof CreateOAuth2TokenWithIAMResponseContent.Type;

export const CreateOAuth2TokenWithTokenExchangeRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      grant_type: Schema_String.check(schemaPattern_5),
      subject_token: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinCodePoints(4),
            isMaxCodePoints(20000),
          ),
        ),
      ),
      subject_token_type: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
      ),
      assertion: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinCodePoints(4),
            isMaxCodePoints(20000),
          ),
        ),
      ),
      client_id: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(212)),
        ),
      ),
      resource: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
      scope: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
        ),
      ),
    }),
  );

export type CreateOAuth2TokenWithTokenExchangeRequest =
  typeof CreateOAuth2TokenWithTokenExchangeRequest.Type;

export const CreateOAuth2TokenWithTokenExchangeResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      access_token: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(4096),
      ),
      issued_token_type: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
      ),
      token_type: Schema_String.check(schemaPattern_3),
      expires_in: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(3600).annotate({
          expected: "a value less than or equal to 3600",
        }),
      ),
      resource: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
      scope: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
        ),
      ),
    }),
  );

export type CreateOAuth2TokenWithTokenExchangeResponseContent =
  typeof CreateOAuth2TokenWithTokenExchangeResponseContent.Type;

export const DeleteConsoleAuthorizationConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      targetId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(32),
            schemaPattern_8,
          ),
        ),
      ),
    }),
  );

export type DeleteConsoleAuthorizationConfigurationInput =
  typeof DeleteConsoleAuthorizationConfigurationInput.Type;

export const DeleteConsoleAuthorizationConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      targetId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(32),
        schemaPattern_8,
      ),
      scope: Schema_String,
      consoleAuthorizationEnabled: Schema_Boolean,
    }),
  );

export type DeleteConsoleAuthorizationConfigurationResponseContent =
  typeof DeleteConsoleAuthorizationConfigurationResponseContent.Type;

export const DeleteResourcePermissionStatementInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      statementId: Schema_String.check(schemaPattern_9),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_10,
          ),
        ),
      ),
    }),
  );

export type DeleteResourcePermissionStatementInput =
  typeof DeleteResourcePermissionStatementInput.Type;

export const GetConsoleAuthorizationConfigurationInput =
  DeleteConsoleAuthorizationConfigurationInput;

export type GetConsoleAuthorizationConfigurationInput =
  typeof GetConsoleAuthorizationConfigurationInput.Type;

export const GetConsoleAuthorizationConfigurationResponseContent =
  DeleteConsoleAuthorizationConfigurationResponseContent;

export type GetConsoleAuthorizationConfigurationResponseContent =
  typeof GetConsoleAuthorizationConfigurationResponseContent.Type;

export const GetResourcePolicyInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Never),
);

export type GetResourcePolicyInput = typeof GetResourcePolicyInput.Type;

export const GetSessionInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sessionArn: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    principalArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern,
        ),
      ),
    ),
  }),
);

export type GetSessionInput = typeof GetSessionInput.Type;

export const IntrospectOAuth2TokenWithIAMRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      token: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(12288),
        schemaPattern_12,
      ),
      token_type_hint: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_13)),
      ),
    }),
  );

export type IntrospectOAuth2TokenWithIAMRequest =
  typeof IntrospectOAuth2TokenWithIAMRequest.Type;

export const IntrospectOAuth2TokenWithIAMResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      active: Schema_Boolean,
      client_id: optionalKey(optionalRestJsonMember(Schema_String)),
      user_id: optionalKey(optionalRestJsonMember(Schema_String)),
      token_type: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_13)),
      ),
      exp: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      iat: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      nbf: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      sub: optionalKey(optionalRestJsonMember(Schema_String)),
      aud: optionalKey(optionalRestJsonMember(Schema_String)),
      iss: optionalKey(optionalRestJsonMember(Schema_String)),
      jti: optionalKey(optionalRestJsonMember(Schema_String)),
      account_id: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
            schemaPattern_14,
          ),
        ),
      ),
      signin_session: optionalKey(optionalRestJsonMember(Schema_String)),
      resource: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type IntrospectOAuth2TokenWithIAMResponseContent =
  typeof IntrospectOAuth2TokenWithIAMResponseContent.Type;

export const ListResourcePermissionStatementsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(2048),
            schemaPattern_15,
          ),
        ),
      ),
    }),
  );

export type ListResourcePermissionStatementsInput =
  typeof ListResourcePermissionStatementsInput.Type;

export const PutConsoleAuthorizationConfigurationInput =
  DeleteConsoleAuthorizationConfigurationInput;

export type PutConsoleAuthorizationConfigurationInput =
  typeof PutConsoleAuthorizationConfigurationInput.Type;

export const PutConsoleAuthorizationConfigurationResponseContent =
  DeleteConsoleAuthorizationConfigurationResponseContent;

export type PutConsoleAuthorizationConfigurationResponseContent =
  typeof PutConsoleAuthorizationConfigurationResponseContent.Type;

export const PutResourcePermissionStatementInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      sourceVpc: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_16)),
      ),
      signinSourceVpce: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_17)),
      ),
      consoleSourceVpce: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_17)),
      ),
      vpcSourceIp: optionalKey(optionalRestJsonMember(Schema_String)),
      sourceIp: optionalKey(optionalRestJsonMember(Schema_String)),
      requestedRegion: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_18)),
      ),
      excludedPrincipal: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_19,
          ),
        ),
      ),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_10,
          ),
        ),
      ),
    }),
  );

export type PutResourcePermissionStatementInput =
  typeof PutResourcePermissionStatementInput.Type;

export const PutResourcePermissionStatementResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      statementId: Schema_String.check(schemaPattern_9),
    }),
  );

export type PutResourcePermissionStatementResponseContent =
  typeof PutResourcePermissionStatementResponseContent.Type;

export const RevokeOAuth2TokenWithIAMRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      token: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(12288),
        schemaPattern_20,
      ),
    }),
);

export type RevokeOAuth2TokenWithIAMRequest =
  typeof RevokeOAuth2TokenWithIAMRequest.Type;

export const RevokedSession = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sessionArn: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
  }).annotate({ identifier: "RevokedSession" }),
);

export type RevokedSession = typeof RevokedSession.Type;

export const BatchRevokeSessionError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sessionArn: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    code: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "BatchRevokeSessionError" }),
);

export type BatchRevokeSessionError = typeof BatchRevokeSessionError.Type;

export const OAuth2ErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OAuth2ErrorCode" }),
);

export type OAuth2ErrorCode = typeof OAuth2ErrorCode.Type;

export const CreateOAuth2TokenRequestBody = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      clientId: Schema_String.check(schemaPattern_21),
      grantType: Schema_String.check(schemaPattern_22),
      code: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
        ),
      ),
      redirectUri: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
      codeVerifier: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(43),
            isMaxCodePoints(128),
            schemaPattern_23,
          ),
        ),
      ),
      refreshToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(12288),
          ),
        ),
      ),
    }).annotate({ identifier: "CreateOAuth2TokenRequestBody" }),
);

export type CreateOAuth2TokenRequestBody =
  typeof CreateOAuth2TokenRequestBody.Type;

export const AccessToken = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accessKeyId: Schema_String,
    secretAccessKey: Schema_String,
    sessionToken: Schema_String,
  }).annotate({ identifier: "AccessToken", format: "password" }),
);

export type AccessToken = typeof AccessToken.Type;

export const SessionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SessionStatus" }),
);

export type SessionStatus = typeof SessionStatus.Type;

export const ClientType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ClientType" }),
);

export type ClientType = typeof ClientType.Type;

export const Principal = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "Principal",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Principal = typeof Principal.Type;

export const Condition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Array(Schema_String)).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "Condition",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Condition = typeof Condition.Type;

export const BatchRevokeSessionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      revokedSessions: Schema_Array(RevokedSession),
      errors: Schema_Array(BatchRevokeSessionError),
    }),
  );

export type BatchRevokeSessionsResponseContent =
  typeof BatchRevokeSessionsResponseContent.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    error: OAuth2ErrorCode,
    message: Schema_String,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const InternalServerException = AccessDeniedException;

export type InternalServerException = typeof InternalServerException.Type;

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const TooManyRequestsError = AccessDeniedException;

export type TooManyRequestsError = typeof TooManyRequestsError.Type;

export const ValidationException = AccessDeniedException;

export type ValidationException = typeof ValidationException.Type;

export const InvalidGrantException = AccessDeniedException;

export type InvalidGrantException = typeof InvalidGrantException.Type;

export const InvalidScopeException = AccessDeniedException;

export type InvalidScopeException = typeof InvalidScopeException.Type;

export const ServiceUnavailableException = AccessDeniedException;

export type ServiceUnavailableException =
  typeof ServiceUnavailableException.Type;

export const ConflictException = AccessDeniedException;

export type ConflictException = typeof ConflictException.Type;

export const ServiceQuotaExceededException = AccessDeniedException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const CreateOAuth2TokenRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    tokenInput: CreateOAuth2TokenRequestBody,
  }),
);

export type CreateOAuth2TokenRequest = typeof CreateOAuth2TokenRequest.Type;

export const CreateOAuth2TokenResponseBody = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      accessToken: AccessToken,
      tokenType: Schema_String.check(schemaPattern_4),
      expiresIn: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(900).annotate({
          expected: "a value less than or equal to 900",
        }),
      ),
      refreshToken: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(12288),
      ),
      idToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
        ),
      ),
    }),
);

export type CreateOAuth2TokenResponseBody =
  typeof CreateOAuth2TokenResponseBody.Type;

export const ListSessionsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    principalArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern,
        ),
      ),
    ),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(2048),
          schemaPattern_15,
        ),
      ),
    ),
    status: optionalKey(optionalRestJsonMember(SessionStatus)),
    clientId: optionalKey(optionalRestJsonMember(Schema_String)),
    issuedAfter: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    issuedBefore: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type ListSessionsInput = typeof ListSessionsInput.Type;

export const GetSessionResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sessionArn: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    principalArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
      schemaPattern_11,
    ),
    role: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_11,
        ),
      ),
    ),
    status: optionalKey(optionalRestJsonMember(SessionStatus)),
    clientId: optionalKey(optionalRestJsonMember(Schema_String)),
    clientType: optionalKey(optionalRestJsonMember(ClientType)),
    resource: optionalKey(optionalRestJsonMember(Schema_String)),
    issuedAt: Schema_Number.check(Schema_isFinite()),
    expiresAt: Schema_Number.check(Schema_isFinite()),
    lastUsedAt: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    issuedInRegion: optionalKey(optionalRestJsonMember(Schema_String)),
    originSessionArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
    userAgent: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type GetSessionResponseContent = typeof GetSessionResponseContent.Type;

export const Session = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sessionArn: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    principalArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
      schemaPattern_11,
    ),
    role: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_11,
        ),
      ),
    ),
    status: optionalKey(optionalRestJsonMember(SessionStatus)),
    issuedAt: Schema_Number.check(Schema_isFinite()),
    expiresAt: Schema_Number.check(Schema_isFinite()),
    clientId: optionalKey(optionalRestJsonMember(Schema_String)),
    clientType: optionalKey(optionalRestJsonMember(ClientType)),
    resource: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Session" }),
);

export type Session = typeof Session.Type;

export const ConditionBlock = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Condition).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "ConditionBlock",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ConditionBlock = typeof ConditionBlock.Type;

export const ListSessionsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      items: Schema_Array(Session),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(2048),
            schemaPattern_15,
          ),
        ),
      ),
    }),
);

export type ListSessionsResponseContent =
  typeof ListSessionsResponseContent.Type;

export const PermissionStatementSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sid: Schema_String.check(schemaPattern_9),
    condition: optionalKey(optionalRestJsonMember(ConditionBlock)),
  }).annotate({ identifier: "PermissionStatementSummary" }),
);

export type PermissionStatementSummary = typeof PermissionStatementSummary.Type;

export const PolicyStatement = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Effect: optionalKey(optionalRestJsonMember(Schema_String)),
    Principal: optionalKey(optionalRestJsonMember(Principal)),
    Action: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
    Resource: optionalKey(optionalRestJsonMember(Schema_String)),
    Condition: optionalKey(optionalRestJsonMember(ConditionBlock)),
  }).annotate({ identifier: "PolicyStatement" }),
);

export type PolicyStatement = typeof PolicyStatement.Type;

export const ListResourcePermissionStatementsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      permissionStatements: Schema_Array(PermissionStatementSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(2048),
            schemaPattern_15,
          ),
        ),
      ),
    }),
  );

export type ListResourcePermissionStatementsResponseContent =
  typeof ListResourcePermissionStatementsResponseContent.Type;

export const SigninResourceBasedPolicy = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Version: optionalKey(optionalRestJsonMember(Schema_String)),
    Statement: optionalKey(
      optionalRestJsonMember(Schema_Array(PolicyStatement)),
    ),
  }).annotate({ identifier: "SigninResourceBasedPolicy" }),
);

export type SigninResourceBasedPolicy = typeof SigninResourceBasedPolicy.Type;

export const GetResourcePolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      signinResourceBasedPolicy: SigninResourceBasedPolicy,
    }),
  );

export type GetResourcePolicyResponseContent =
  typeof GetResourcePolicyResponseContent.Type;
