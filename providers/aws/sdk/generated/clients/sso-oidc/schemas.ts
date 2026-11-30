// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import { optionalRestJsonMember } from "@nomoss/aws/http-operation";
import { Schema } from "effect";

export type AccessDeniedExceptionReason = "KMS_AccessDeniedException";

export const AccessDeniedExceptionReason = Schema.Literal(
  "KMS_AccessDeniedException",
).annotate({ identifier: "AccessDeniedExceptionReason" });

export type InvalidRequestExceptionReason =
  | "KMS_NotFoundException"
  | "KMS_InvalidKeyUsageException"
  | "KMS_InvalidStateException"
  | "KMS_DisabledException"
  | string;

export const InvalidRequestExceptionReason = Schema.Union([
  Schema.Literal("KMS_NotFoundException"),
  Schema.Literal("KMS_InvalidKeyUsageException"),
  Schema.Literal("KMS_InvalidStateException"),
  Schema.Literal("KMS_DisabledException"),
  Schema.String,
]).annotate({ identifier: "InvalidRequestExceptionReason" });

export type CreateTokenRequest = {
  readonly clientId: string;
  readonly clientSecret: string;
  readonly grantType: string;
  readonly deviceCode?: string;
  readonly code?: string;
  readonly refreshToken?: string;
  readonly scope?: globalThis.ReadonlyArray<string>;
  readonly redirectUri?: string;
  readonly codeVerifier?: string;
};

export const CreateTokenRequest = Schema.Struct({
  clientId: Schema.String,
  clientSecret: Schema.String.annotate({ format: "password" }),
  grantType: Schema.String,
  deviceCode: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  code: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  refreshToken: Schema.optionalKey(
    optionalRestJsonMember(Schema.String.annotate({ format: "password" })),
  ),
  scope: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  redirectUri: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  codeVerifier: Schema.optionalKey(
    optionalRestJsonMember(Schema.String.annotate({ format: "password" })),
  ),
});

export type CreateTokenResponseContent = {
  readonly accessToken?: string;
  readonly tokenType?: string;
  readonly expiresIn?: number;
  readonly refreshToken?: string;
  readonly idToken?: string;
};

export const CreateTokenResponseContent = Schema.Struct({
  accessToken: Schema.optionalKey(
    optionalRestJsonMember(Schema.String.annotate({ format: "password" })),
  ),
  tokenType: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  expiresIn: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  refreshToken: Schema.optionalKey(
    optionalRestJsonMember(Schema.String.annotate({ format: "password" })),
  ),
  idToken: Schema.optionalKey(
    optionalRestJsonMember(Schema.String.annotate({ format: "password" })),
  ),
});

export type AccessDeniedException = {
  readonly error?: string;
  readonly reason?: AccessDeniedExceptionReason;
  readonly error_description?: string;
};

export const AccessDeniedException = Schema.Struct({
  error: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  reason: Schema.optionalKey(
    optionalRestJsonMember(AccessDeniedExceptionReason),
  ),
  error_description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type AuthorizationPendingException = {
  readonly error?: string;
  readonly error_description?: string;
};

export const AuthorizationPendingException = Schema.Struct({
  error: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  error_description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ExpiredTokenException = {
  readonly error?: string;
  readonly error_description?: string;
};

export const ExpiredTokenException = Schema.Struct({
  error: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  error_description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type InternalServerException = {
  readonly error?: string;
  readonly error_description?: string;
};

export const InternalServerException = Schema.Struct({
  error: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  error_description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type InvalidClientException = {
  readonly error?: string;
  readonly error_description?: string;
};

export const InvalidClientException = Schema.Struct({
  error: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  error_description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type InvalidGrantException = {
  readonly error?: string;
  readonly error_description?: string;
};

export const InvalidGrantException = Schema.Struct({
  error: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  error_description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type InvalidRequestException = {
  readonly error?: string;
  readonly reason?: InvalidRequestExceptionReason;
  readonly error_description?: string;
};

export const InvalidRequestException = Schema.Struct({
  error: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  reason: Schema.optionalKey(
    optionalRestJsonMember(InvalidRequestExceptionReason),
  ),
  error_description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type InvalidScopeException = {
  readonly error?: string;
  readonly error_description?: string;
};

export const InvalidScopeException = Schema.Struct({
  error: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  error_description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type SlowDownException = {
  readonly error?: string;
  readonly error_description?: string;
};

export const SlowDownException = Schema.Struct({
  error: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  error_description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type UnauthorizedClientException = {
  readonly error?: string;
  readonly error_description?: string;
};

export const UnauthorizedClientException = Schema.Struct({
  error: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  error_description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type UnsupportedGrantTypeException = {
  readonly error?: string;
  readonly error_description?: string;
};

export const UnsupportedGrantTypeException = Schema.Struct({
  error: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  error_description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});
