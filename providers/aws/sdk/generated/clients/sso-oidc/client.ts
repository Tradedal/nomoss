import { AwsClient } from "@nomoss/aws";
import type { AwsServiceDefinition } from "@nomoss/aws/model";
import * as Fx from "effect";
import * as Schemas from "./schemas.js";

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
    retryable: null,
    schema: Schemas.AccessDeniedException,
  },
  AuthorizationPendingException: {
    name: "AuthorizationPendingException",
    retryable: null,
    schema: Schemas.AuthorizationPendingException,
  },
  ExpiredTokenException: {
    name: "ExpiredTokenException",
    retryable: null,
    schema: Schemas.ExpiredTokenException,
  },
  InternalServerException: {
    name: "InternalServerException",
    retryable: null,
    schema: Schemas.InternalServerException,
  },
  InvalidClientException: {
    name: "InvalidClientException",
    retryable: null,
    schema: Schemas.InvalidClientException,
  },
  InvalidGrantException: {
    name: "InvalidGrantException",
    retryable: null,
    schema: Schemas.InvalidGrantException,
  },
  InvalidRequestException: {
    name: "InvalidRequestException",
    retryable: null,
    schema: Schemas.InvalidRequestException,
  },
  InvalidScopeException: {
    name: "InvalidScopeException",
    retryable: null,
    schema: Schemas.InvalidScopeException,
  },
  SlowDownException: {
    name: "SlowDownException",
    retryable: null,
    schema: Schemas.SlowDownException,
  },
  UnauthorizedClientException: {
    name: "UnauthorizedClientException",
    retryable: null,
    schema: Schemas.UnauthorizedClientException,
  },
  UnsupportedGrantTypeException: {
    name: "UnsupportedGrantTypeException",
    retryable: null,
    schema: Schemas.UnsupportedGrantTypeException,
  },
};

const createTokenOperation = {
  name: "CreateToken",
  unsigned: true,
  method: "POST",
  path: "/token",
  rest: {
    status: 200,
  },
  requestFields: {
    payload: Schemas.CreateTokenRequest.mapFields(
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
  input: Schemas.CreateTokenRequest,
  output: Schemas.CreateTokenResponseContent,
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
