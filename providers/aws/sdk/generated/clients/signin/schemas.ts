// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws/json-codecs";
import { apply } from "effect/Function";
import * as Schema from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^aws_sigv4$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:aws:signin:::devtools\\/(cross-device|same-device)$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^(authorization_code|refresh_token)$", "u"),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[A-Za-z0-9\\-._~]+$", "u")),
);

export const CreateOAuth2TokenRequestBody = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      clientId: Schema.String.check(schemaPattern_2),
      grantType: Schema.String.check(schemaPattern_3),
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
            schemaPattern_4,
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
