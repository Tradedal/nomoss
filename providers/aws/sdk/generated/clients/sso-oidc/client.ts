import { awsHttpOperationClient as AwsClient } from "@nomoss/aws/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws/model";
import * as FxEffect from "effect/Effect";
import * as FxStruct from "effect/Struct";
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

const ssooidcErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas.AccessDeniedException,
};

const ssooidcErrorAuthorizationPendingException = {
  name: "AuthorizationPendingException",
  retryable: null,
  schema: Schemas.AuthorizationPendingException,
};

const ssooidcErrorExpiredTokenException = {
  name: "ExpiredTokenException",
  retryable: null,
  schema: Schemas.ExpiredTokenException,
};

const ssooidcErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas.InternalServerException,
};

const ssooidcErrorInvalidClientException = {
  name: "InvalidClientException",
  retryable: null,
  schema: Schemas.InvalidClientException,
};

const ssooidcErrorInvalidGrantException = {
  name: "InvalidGrantException",
  retryable: null,
  schema: Schemas.InvalidGrantException,
};

const ssooidcErrorInvalidRequestException = {
  name: "InvalidRequestException",
  retryable: null,
  schema: Schemas.InvalidRequestException,
};

const ssooidcErrorInvalidScopeException = {
  name: "InvalidScopeException",
  retryable: null,
  schema: Schemas.InvalidScopeException,
};

const ssooidcErrorSlowDownException = {
  name: "SlowDownException",
  retryable: null,
  schema: Schemas.SlowDownException,
};

const ssooidcErrorUnauthorizedClientException = {
  name: "UnauthorizedClientException",
  retryable: null,
  schema: Schemas.UnauthorizedClientException,
};

const ssooidcErrorUnsupportedGrantTypeException = {
  name: "UnsupportedGrantTypeException",
  retryable: null,
  schema: Schemas.UnsupportedGrantTypeException,
};

const createTokenOperation = () =>
  ({
    name: "CreateToken",
    unsigned: true,
    method: "POST",
    path: "/token",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas.CreateTokenRequest.mapFields(
        FxStruct.pick([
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
      ssooidcErrorAccessDeniedException,
      ssooidcErrorAuthorizationPendingException,
      ssooidcErrorExpiredTokenException,
      ssooidcErrorInternalServerException,
      ssooidcErrorInvalidClientException,
      ssooidcErrorInvalidGrantException,
      ssooidcErrorInvalidRequestException,
      ssooidcErrorInvalidScopeException,
      ssooidcErrorSlowDownException,
      ssooidcErrorUnauthorizedClientException,
      ssooidcErrorUnsupportedGrantTypeException,
    ],
  }) as const;

/** Creates and returns access and refresh tokens for clients that are authenticated using client secrets. The access token can be used to fetch short-lived credentials for the assigned AWS accounts or to access application APIs using bearer authentication. */
export const makeCreateToken = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssooidcService)(createTokenOperation()),
  );

/** The makeSSOOIDCClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeSSOOIDCClient = /* @__PURE__ */ FxEffect.map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(ssooidcService);
    return {
      /** Creates and returns access and refresh tokens for clients that are authenticated using client secrets. The access token can be used to fetch short-lived credentials for the assigned AWS accounts or to access application APIs using bearer authentication. */
      createToken: bindOperation(createTokenOperation()),
    };
  },
);
