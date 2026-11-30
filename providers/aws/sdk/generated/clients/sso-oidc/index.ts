// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import { AwsClient } from "@nomoss/aws";
import { optionalRestJsonMember } from "@nomoss/aws/http-operation";
import type { AwsServiceDefinition } from "@nomoss/aws/model";
import * as Fx from "effect";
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

export const ssooidcService: AwsServiceDefinition = {
  service: "com.amazonaws.ssooidc#AWSSSOOIDCService",
  version: "2019-06-10",
  protocol: "restJson1",
  signingName: "sso-oauth",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://oidc.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://oidc.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://oidc.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://oidc.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://oidc.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://oidc.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://oidc-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://oidc.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://oidc-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://oidc-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://oidc-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://oidc-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://oidc-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://oidc.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://oidc.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://oidc.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://oidc.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://oidc.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://oidc.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://oidc-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://oidc-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://oidc-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://oidc-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://oidc-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://oidc-fips.{region}.api.amazonwebservices.eu",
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

const ssooidcErrors = {
  AccessDeniedException: {
    name: "AccessDeniedException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: AccessDeniedException,
  },
  AuthorizationPendingException: {
    name: "AuthorizationPendingException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: AuthorizationPendingException,
  },
  ExpiredTokenException: {
    name: "ExpiredTokenException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ExpiredTokenException,
  },
  InternalServerException: {
    name: "InternalServerException",
    fault: "server",
    httpStatus: 500,
    retryable: null,
    schema: InternalServerException,
  },
  InvalidClientException: {
    name: "InvalidClientException",
    fault: "client",
    httpStatus: 401,
    retryable: null,
    schema: InvalidClientException,
  },
  InvalidGrantException: {
    name: "InvalidGrantException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidGrantException,
  },
  InvalidRequestException: {
    name: "InvalidRequestException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidRequestException,
  },
  InvalidScopeException: {
    name: "InvalidScopeException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidScopeException,
  },
  SlowDownException: {
    name: "SlowDownException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: SlowDownException,
  },
  UnauthorizedClientException: {
    name: "UnauthorizedClientException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: UnauthorizedClientException,
  },
  UnsupportedGrantTypeException: {
    name: "UnsupportedGrantTypeException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: UnsupportedGrantTypeException,
  },
};

const createTokenOperation = {
  name: "CreateToken",
  unsigned: true,
  method: "POST",
  path: "/token",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    payload: CreateTokenRequest.mapFields(
      Fx.Struct.pick([
        "redirectUri",
        "clientId",
        "code",
        "codeVerifier",
        "scope",
        "clientSecret",
        "deviceCode",
        "grantType",
        "refreshToken",
      ]),
    ),
  },
  input: CreateTokenRequest,
  output: CreateTokenResponseContent,
  errors: [
    ssooidcErrors.AccessDeniedException,
    ssooidcErrors.AuthorizationPendingException,
    ssooidcErrors.ExpiredTokenException,
    ssooidcErrors.InternalServerException,
    ssooidcErrors.InvalidClientException,
    ssooidcErrors.InvalidGrantException,
    ssooidcErrors.InvalidRequestException,
    ssooidcErrors.InvalidScopeException,
    ssooidcErrors.SlowDownException,
    ssooidcErrors.UnauthorizedClientException,
    ssooidcErrors.UnsupportedGrantTypeException,
  ],
} as const;

/** The makeSSOOIDCClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeSSOOIDCClient = Fx.Effect.map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(ssooidcService);
  return {
    /** Creates and returns access and refresh tokens for clients that are authenticated using client secrets. The access token can be used to fetch short-lived credentials for the assigned AWS accounts or to access application APIs using bearer authentication. */
    createToken: bindOperation(createTokenOperation),
  };
});
