// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import * as Schema from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^aws_sigv4$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^client_credentials$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^Bearer$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^urn:ietf:params:oauth:grant-type:token-exchange$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^urn:ietf:params:oauth:token-type:.+$", "u"),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^urn:ietf:params:oauth:token-type:access_token$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^(\\d{12}|o-[a-z0-9]{10}|r-[0-9a-z]{4,32})$", "u"),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[A-Za-z0-9+/]{64}=?$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[!-~]+$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^ASO[AR][A-Za-z0-9+/=_\\-]+$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^(access_token|refresh_token)$", "u"),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[-a-zA-Z0-9+=/_]*$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^vpc-([0-9a-f]{8}|[0-9a-f]{17})$", "u"),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^vpce-[a-z0-9]{8,20}$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-z]{2}(-[a-z]+)+-\\d+$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:aws:((iam::[0-9]{12}:role\\/[a-zA-Z0-9_+=,.@-]{1,64})|(iam::[0-9]{12}:user\\/[a-zA-Z0-9_+=,.@-]{1,64})|(sts::[0-9]{12}:federated-user\\/[a-zA-Z0-9_+=,.@-]{2,193})|(iam::[0-9]{12}:root))$",
      "u",
    ),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^ASOR[A-Za-z0-9+/=_\\-]+$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:aws:signin:::devtools\\/(cross-device|same-device)$",
      "u",
    ),
  ),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^(authorization_code|refresh_token)$", "u"),
  ),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[A-Za-z0-9\\-._~]+$", "u")),
);

export const CreateOAuth2TokenWithIAMRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      grant_type: Schema.String.check(schemaPattern_2),
      resource: Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(2048),
      ),
    }),
);

export type CreateOAuth2TokenWithIAMRequest =
  typeof CreateOAuth2TokenWithIAMRequest.Type;

export const CreateOAuth2TokenWithIAMResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      access_token: Schema.String.annotate({ format: "password" }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(4096),
      ),
      token_type: Schema.String.check(schemaPattern_3),
      expires_in: Schema.Number.check(
        Schema.isFinite(),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(3600).annotate({
          expected: "a value less than or equal to 3600",
        }),
      ),
    }),
  );

export type CreateOAuth2TokenWithIAMResponseContent =
  typeof CreateOAuth2TokenWithIAMResponseContent.Type;

export const CreateOAuth2TokenWithTokenExchangeRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      grant_type: Schema.String.check(schemaPattern_4),
      subject_token: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.annotate({ format: "password" }).check(
            Schema.isMinCodePoints(4),
            Schema.isMaxCodePoints(20000),
          ),
        ),
      ),
      subject_token_type: Schema.optionalKey(
        optionalRestJsonMember(Schema.String.check(schemaPattern_5)),
      ),
      resource: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(2048),
          ),
        ),
      ),
      scope: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(4096),
          ),
        ),
      ),
    }),
  );

export type CreateOAuth2TokenWithTokenExchangeRequest =
  typeof CreateOAuth2TokenWithTokenExchangeRequest.Type;

export const CreateOAuth2TokenWithTokenExchangeResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      access_token: Schema.String.annotate({ format: "password" }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(4096),
      ),
      issued_token_type: Schema.optionalKey(
        optionalRestJsonMember(Schema.String.check(schemaPattern_6)),
      ),
      token_type: Schema.String.check(schemaPattern_3),
      expires_in: Schema.Number.check(
        Schema.isFinite(),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(3600).annotate({
          expected: "a value less than or equal to 3600",
        }),
      ),
    }),
  );

export type CreateOAuth2TokenWithTokenExchangeResponseContent =
  typeof CreateOAuth2TokenWithTokenExchangeResponseContent.Type;

export const DeleteConsoleAuthorizationConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      targetId: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(12),
            Schema.isMaxCodePoints(32),
            schemaPattern_7,
          ),
        ),
      ),
    }),
  );

export type DeleteConsoleAuthorizationConfigurationInput =
  typeof DeleteConsoleAuthorizationConfigurationInput.Type;

export const DeleteConsoleAuthorizationConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      targetId: Schema.String.check(
        Schema.isMinCodePoints(12),
        Schema.isMaxCodePoints(32),
        schemaPattern_7,
      ),
      scope: Schema.String,
      consoleAuthorizationEnabled: Schema.Boolean,
    }),
  );

export type DeleteConsoleAuthorizationConfigurationResponseContent =
  typeof DeleteConsoleAuthorizationConfigurationResponseContent.Type;

export const DeleteResourcePermissionStatementInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      statementId: Schema.String.check(schemaPattern_8),
      clientToken: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(64),
            schemaPattern_9,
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
  Schema.Record(Schema.String, Schema.Never),
);

export type GetResourcePolicyInput = typeof GetResourcePolicyInput.Type;

export const IntrospectOAuth2TokenWithIAMRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      token: Schema.String.annotate({ format: "password" }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(4096),
        schemaPattern_10,
      ),
      token_type_hint: Schema.optionalKey(
        optionalRestJsonMember(Schema.String.check(schemaPattern_11)),
      ),
    }),
  );

export type IntrospectOAuth2TokenWithIAMRequest =
  typeof IntrospectOAuth2TokenWithIAMRequest.Type;

export const IntrospectOAuth2TokenWithIAMResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      active: Schema.Boolean,
      client_id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      user_id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      token_type: Schema.optionalKey(
        optionalRestJsonMember(Schema.String.check(schemaPattern_11)),
      ),
      exp: Schema.optionalKey(
        optionalRestJsonMember(Schema.Number.check(Schema.isFinite())),
      ),
      iat: Schema.optionalKey(
        optionalRestJsonMember(Schema.Number.check(Schema.isFinite())),
      ),
      nbf: Schema.optionalKey(
        optionalRestJsonMember(Schema.Number.check(Schema.isFinite())),
      ),
      sub: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      aud: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      iss: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      jti: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      account_id: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(12),
            Schema.isMaxCodePoints(12),
            schemaPattern_12,
          ),
        ),
      ),
      signin_session: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      resource: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
  );

export type IntrospectOAuth2TokenWithIAMResponseContent =
  typeof IntrospectOAuth2TokenWithIAMResponseContent.Type;

export const ListResourcePermissionStatementsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      maxResults: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite(),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema.isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      nextToken: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(0),
            Schema.isMaxCodePoints(2048),
            schemaPattern_13,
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
    Schema.Struct({
      sourceVpc: Schema.optionalKey(
        optionalRestJsonMember(Schema.String.check(schemaPattern_14)),
      ),
      signinSourceVpce: Schema.optionalKey(
        optionalRestJsonMember(Schema.String.check(schemaPattern_15)),
      ),
      consoleSourceVpce: Schema.optionalKey(
        optionalRestJsonMember(Schema.String.check(schemaPattern_15)),
      ),
      vpcSourceIp: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      sourceIp: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      requestedRegion: Schema.optionalKey(
        optionalRestJsonMember(Schema.String.check(schemaPattern_16)),
      ),
      excludedPrincipal: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(20),
            Schema.isMaxCodePoints(2048),
            schemaPattern_17,
          ),
        ),
      ),
      clientToken: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(64),
            schemaPattern_9,
          ),
        ),
      ),
    }),
  );

export type PutResourcePermissionStatementInput =
  typeof PutResourcePermissionStatementInput.Type;

export const PutResourcePermissionStatementResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      statementId: Schema.String.check(schemaPattern_8),
    }),
  );

export type PutResourcePermissionStatementResponseContent =
  typeof PutResourcePermissionStatementResponseContent.Type;

export const RevokeOAuth2TokenWithIAMRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      token: Schema.String.annotate({ format: "password" }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(4096),
        schemaPattern_18,
      ),
    }),
);

export type RevokeOAuth2TokenWithIAMRequest =
  typeof RevokeOAuth2TokenWithIAMRequest.Type;

export const CreateOAuth2TokenRequestBody = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      clientId: Schema.String.check(schemaPattern_19),
      grantType: Schema.String.check(schemaPattern_20),
      code: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(512),
          ),
        ),
      ),
      redirectUri: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(2048),
          ),
        ),
      ),
      codeVerifier: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(43),
            Schema.isMaxCodePoints(128),
            schemaPattern_21,
          ),
        ),
      ),
      refreshToken: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.annotate({ format: "password" }).check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(2048),
          ),
        ),
      ),
    }).annotate({ identifier: "CreateOAuth2TokenRequestBody" }),
);

export type CreateOAuth2TokenRequestBody =
  typeof CreateOAuth2TokenRequestBody.Type;

export const AccessToken = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    accessKeyId: Schema.String,
    secretAccessKey: Schema.String,
    sessionToken: Schema.String,
  }).annotate({ identifier: "AccessToken", format: "password" }),
);

export type AccessToken = typeof AccessToken.Type;

export const OAuth2ErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "OAuth2ErrorCode" }),
);

export type OAuth2ErrorCode = typeof OAuth2ErrorCode.Type;

export const Principal = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, Schema.String).check(
    Schema.isPropertyNames(Schema.String).annotate({
      identifier: "Principal",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Principal = typeof Principal.Type;

export const Condition = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, Schema.Array(Schema.String)).check(
    Schema.isPropertyNames(Schema.String).annotate({
      identifier: "Condition",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Condition = typeof Condition.Type;

export const CreateOAuth2TokenRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    tokenInput: CreateOAuth2TokenRequestBody,
  }),
);

export type CreateOAuth2TokenRequest = typeof CreateOAuth2TokenRequest.Type;

export const CreateOAuth2TokenResponseBody = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      accessToken: AccessToken,
      tokenType: Schema.String.check(schemaPattern),
      expiresIn: Schema.Number.check(
        Schema.isFinite(),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(900).annotate({
          expected: "a value less than or equal to 900",
        }),
      ),
      refreshToken: Schema.String.annotate({ format: "password" }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(2048),
      ),
      idToken: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(4096),
          ),
        ),
      ),
    }),
);

export type CreateOAuth2TokenResponseBody =
  typeof CreateOAuth2TokenResponseBody.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    error: OAuth2ErrorCode,
    message: Schema.String,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const InternalServerException = AccessDeniedException;

export type InternalServerException = typeof InternalServerException.Type;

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

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ConflictException = AccessDeniedException;

export type ConflictException = typeof ConflictException.Type;

export const ServiceQuotaExceededException = AccessDeniedException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const ConditionBlock = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, Condition).check(
    Schema.isPropertyNames(Schema.String).annotate({
      identifier: "ConditionBlock",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ConditionBlock = typeof ConditionBlock.Type;

export const PermissionStatementSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    sid: Schema.String.check(schemaPattern_8),
    condition: Schema.optionalKey(optionalRestJsonMember(ConditionBlock)),
  }).annotate({ identifier: "PermissionStatementSummary" }),
);

export type PermissionStatementSummary = typeof PermissionStatementSummary.Type;

export const PolicyStatement = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Effect: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    Principal: Schema.optionalKey(optionalRestJsonMember(Principal)),
    Action: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
    Resource: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    Condition: Schema.optionalKey(optionalRestJsonMember(ConditionBlock)),
  }).annotate({ identifier: "PolicyStatement" }),
);

export type PolicyStatement = typeof PolicyStatement.Type;

export const ListResourcePermissionStatementsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      permissionStatements: Schema.Array(PermissionStatementSummary),
      nextToken: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(0),
            Schema.isMaxCodePoints(2048),
            schemaPattern_13,
          ),
        ),
      ),
    }),
  );

export type ListResourcePermissionStatementsResponseContent =
  typeof ListResourcePermissionStatementsResponseContent.Type;

export const SigninResourceBasedPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Version: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    Statement: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(PolicyStatement)),
    ),
  }).annotate({ identifier: "SigninResourceBasedPolicy" }),
);

export type SigninResourceBasedPolicy = typeof SigninResourceBasedPolicy.Type;

export const GetResourcePolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      signinResourceBasedPolicy: SigninResourceBasedPolicy,
    }),
  );

export type GetResourcePolicyResponseContent =
  typeof GetResourcePolicyResponseContent.Type;
