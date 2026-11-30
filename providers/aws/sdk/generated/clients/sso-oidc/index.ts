// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import { AwsClient } from "@nomoss/aws";
import {
  awsHttpEndpoint,
  optionalRestJsonMember,
} from "@nomoss/aws/http-operation";
import type {
  AwsRestJsonOperation,
  AwsServiceDefinition,
} from "@nomoss/aws/model";
import { Effect, Schema } from "effect";
import { HttpApi, HttpApiGroup } from "effect/http-api";

export const AccessDeniedExceptionReason = Schema.Literal(
  "KMS_AccessDeniedException",
).annotate({ identifier: "AccessDeniedExceptionReason" });

export type AccessDeniedExceptionReason =
  typeof AccessDeniedExceptionReason.Type;

export const InvalidRequestExceptionReason = Schema.Union([
  Schema.Literals([
    "KMS_NotFoundException",
    "KMS_InvalidKeyUsageException",
    "KMS_InvalidStateException",
    "KMS_DisabledException",
  ]),
  Schema.String,
]).annotate({ identifier: "InvalidRequestExceptionReason" });

export type InvalidRequestExceptionReason =
  typeof InvalidRequestExceptionReason.Type;

export const CreateTokenRequest = Schema.StructWithRest(
  Schema.Struct({
    clientId: Schema.String,
    clientSecret: Schema.String.annotate({ format: "password" }),
    grantType: Schema.String,
    deviceCode: optionalRestJsonMember(Schema.String),
    code: optionalRestJsonMember(Schema.String),
    refreshToken: optionalRestJsonMember(
      Schema.String.annotate({ format: "password" }),
    ),
    scope: optionalRestJsonMember(Schema.Array(Schema.String)),
    redirectUri: optionalRestJsonMember(Schema.String),
    codeVerifier: optionalRestJsonMember(
      Schema.String.annotate({ format: "password" }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type CreateTokenRequest = typeof CreateTokenRequest.Type;

export const CreateTokenResponseContent = Schema.StructWithRest(
  Schema.Struct({
    accessToken: optionalRestJsonMember(
      Schema.String.annotate({ format: "password" }),
    ),
    tokenType: optionalRestJsonMember(Schema.String),
    expiresIn: optionalRestJsonMember(
      Schema.Number.annotate({ default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    refreshToken: optionalRestJsonMember(
      Schema.String.annotate({ format: "password" }),
    ),
    idToken: optionalRestJsonMember(
      Schema.String.annotate({ format: "password" }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type CreateTokenResponseContent = typeof CreateTokenResponseContent.Type;

export const AccessDeniedException = Schema.StructWithRest(
  Schema.Struct({
    error: optionalRestJsonMember(Schema.String),
    reason: optionalRestJsonMember(AccessDeniedExceptionReason),
    error_description: optionalRestJsonMember(Schema.String),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const AuthorizationPendingException = Schema.StructWithRest(
  Schema.Struct({
    error: optionalRestJsonMember(Schema.String),
    error_description: optionalRestJsonMember(Schema.String),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type AuthorizationPendingException =
  typeof AuthorizationPendingException.Type;

export const ExpiredTokenException = Schema.StructWithRest(
  Schema.Struct({
    error: optionalRestJsonMember(Schema.String),
    error_description: optionalRestJsonMember(Schema.String),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ExpiredTokenException = typeof ExpiredTokenException.Type;

export const InternalServerException = Schema.StructWithRest(
  Schema.Struct({
    error: optionalRestJsonMember(Schema.String),
    error_description: optionalRestJsonMember(Schema.String),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type InternalServerException = typeof InternalServerException.Type;

export const InvalidClientException = Schema.StructWithRest(
  Schema.Struct({
    error: optionalRestJsonMember(Schema.String),
    error_description: optionalRestJsonMember(Schema.String),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type InvalidClientException = typeof InvalidClientException.Type;

export const InvalidGrantException = Schema.StructWithRest(
  Schema.Struct({
    error: optionalRestJsonMember(Schema.String),
    error_description: optionalRestJsonMember(Schema.String),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type InvalidGrantException = typeof InvalidGrantException.Type;

export const InvalidRequestException = Schema.StructWithRest(
  Schema.Struct({
    error: optionalRestJsonMember(Schema.String),
    reason: optionalRestJsonMember(InvalidRequestExceptionReason),
    error_description: optionalRestJsonMember(Schema.String),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type InvalidRequestException = typeof InvalidRequestException.Type;

export const InvalidScopeException = Schema.StructWithRest(
  Schema.Struct({
    error: optionalRestJsonMember(Schema.String),
    error_description: optionalRestJsonMember(Schema.String),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type InvalidScopeException = typeof InvalidScopeException.Type;

export const SlowDownException = Schema.StructWithRest(
  Schema.Struct({
    error: optionalRestJsonMember(Schema.String),
    error_description: optionalRestJsonMember(Schema.String),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type SlowDownException = typeof SlowDownException.Type;

export const UnauthorizedClientException = Schema.StructWithRest(
  Schema.Struct({
    error: optionalRestJsonMember(Schema.String),
    error_description: optionalRestJsonMember(Schema.String),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type UnauthorizedClientException =
  typeof UnauthorizedClientException.Type;

export const UnsupportedGrantTypeException = Schema.StructWithRest(
  Schema.Struct({
    error: optionalRestJsonMember(Schema.String),
    error_description: optionalRestJsonMember(Schema.String),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type UnsupportedGrantTypeException =
  typeof UnsupportedGrantTypeException.Type;

export const ssooidcErrors = {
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

export const createTokenErrors = [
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
];

export const createTokenOperation: AwsRestJsonOperation & {
  readonly input: typeof CreateTokenRequest;
  readonly output: typeof CreateTokenResponseContent;
} = {
  name: "CreateToken",
  unsigned: true,
  method: "POST",
  path: "/token",
  headers: {},
  rest: {
    bindings: {},
    status: 200,
    body: true,
  },
  idempotencyTokens: [],
  pagination: {},
  input: CreateTokenRequest,
  output: CreateTokenResponseContent,
  errors: createTokenErrors,
};

export const createTokenEndpoint = awsHttpEndpoint(
  "CreateToken",
  createTokenOperation,
);

export const ssooidcOperations = {
  CreateToken: createTokenOperation,
};

export const ssooidcApi = HttpApi.make("SSOOIDC").add(
  HttpApiGroup.make("ssooidc").add(createTokenEndpoint),
);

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

/** The makeSSOOIDCClient Effect gives callers access to SSOOIDC with the region and credentials configured in their AWS runtime. */
export const makeSSOOIDCClient = Effect.gen(function* () {
  const aws = yield* AwsClient;

  const bindOperation = aws.bindOperation(ssooidcService);

  return {
    /** Creates and returns access and refresh tokens for clients that are authenticated using client secrets. The access token can be used to fetch short-lived credentials for the assigned AWS accounts or to access application APIs using bearer authentication. */
    createToken: bindOperation(createTokenOperation),
  };
});
