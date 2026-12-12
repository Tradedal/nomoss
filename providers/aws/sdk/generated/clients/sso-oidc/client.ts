import { awsHttpOperationClient as AwsClient } from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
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

const ssooidcErrorInvalidRequestRegionException = {
  name: "InvalidRequestRegionException",
  retryable: null,
  schema: Schemas.InvalidRequestRegionException,
};

const ssooidcErrorInvalidClientMetadataException = {
  name: "InvalidClientMetadataException",
  retryable: null,
  schema: Schemas.InvalidClientMetadataException,
};

const ssooidcErrorInvalidRedirectUriException = {
  name: "InvalidRedirectUriException",
  retryable: null,
  schema: Schemas.InvalidRedirectUriException,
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

const createTokenWithIAMOperation = () =>
  ({
    name: "CreateTokenWithIAM",
    method: "POST",
    path: "/token?aws_iam=t",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas.CreateTokenWithIAMRequest.mapFields(
        FxStruct.pick([
          "redirectUri",
          "subjectTokenType",
          "clientId",
          "code",
          "codeVerifier",
          "subjectToken",
          "scope",
          "requestedTokenType",
          "assertion",
          "grantType",
          "refreshToken",
        ]),
      ),
    },
    input: Schemas.CreateTokenWithIAMRequest,
    output: Schemas.CreateTokenWithIAMResponseContent,
    errors: [
      ssooidcErrorAccessDeniedException,
      ssooidcErrorAuthorizationPendingException,
      ssooidcErrorExpiredTokenException,
      ssooidcErrorInternalServerException,
      ssooidcErrorInvalidClientException,
      ssooidcErrorInvalidGrantException,
      ssooidcErrorInvalidRequestException,
      ssooidcErrorInvalidRequestRegionException,
      ssooidcErrorInvalidScopeException,
      ssooidcErrorSlowDownException,
      ssooidcErrorUnauthorizedClientException,
      ssooidcErrorUnsupportedGrantTypeException,
    ],
  }) as const;

const registerClientOperation = () =>
  ({
    name: "RegisterClient",
    unsigned: true,
    method: "POST",
    path: "/client/register",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas.RegisterClientRequest.mapFields(
        FxStruct.pick([
          "grantTypes",
          "clientType",
          "clientName",
          "entitledApplicationArn",
          "issuerUrl",
          "scopes",
          "redirectUris",
        ]),
      ),
    },
    input: Schemas.RegisterClientRequest,
    output: Schemas.RegisterClientResponseContent,
    errors: [
      ssooidcErrorInternalServerException,
      ssooidcErrorInvalidClientMetadataException,
      ssooidcErrorInvalidRedirectUriException,
      ssooidcErrorInvalidRequestException,
      ssooidcErrorInvalidScopeException,
      ssooidcErrorSlowDownException,
      ssooidcErrorUnsupportedGrantTypeException,
    ],
  }) as const;

const startDeviceAuthorizationOperation = () =>
  ({
    name: "StartDeviceAuthorization",
    unsigned: true,
    method: "POST",
    path: "/device_authorization",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas.StartDeviceAuthorizationRequest.mapFields(
        FxStruct.pick(["startUrl", "clientId", "clientSecret"]),
      ),
    },
    input: Schemas.StartDeviceAuthorizationRequest,
    output: Schemas.StartDeviceAuthorizationResponseContent,
    errors: [
      ssooidcErrorInternalServerException,
      ssooidcErrorInvalidClientException,
      ssooidcErrorInvalidRequestException,
      ssooidcErrorSlowDownException,
      ssooidcErrorUnauthorizedClientException,
    ],
  }) as const;

/** Creates and returns access and refresh tokens for clients that are authenticated using client secrets. The access token can be used to fetch short-lived credentials for the assigned AWS accounts or to access application APIs using bearer authentication. */
export const makeCreateToken = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssooidcService)(createTokenOperation()),
  );

/** Creates and returns access and refresh tokens for authorized client applications that are authenticated using any IAM entity, such as a service role or user. These tokens might contain defined scopes that specify permissions such as read:profile or write:data. Through downscoping, you can use the scopes parameter to request tokens with reduced permissions compared to the original client application's permissions or, if applicable, the refresh token's scopes. The access token can be used to fetch short-lived credentials for the assigned Amazon Web Services accounts or to access application APIs using bearer authentication. */
export const makeCreateTokenWithIAM = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssooidcService)(createTokenWithIAMOperation()),
  );

/** Registers a public client with IAM Identity Center. This allows clients to perform authorization using the authorization code grant with Proof Key for Code Exchange (PKCE) or the device code grant. */
export const makeRegisterClient = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssooidcService)(registerClientOperation()),
  );

/** Initiates device authorization by requesting a pair of verification codes from the authorization service. */
export const makeStartDeviceAuthorization = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssooidcService)(startDeviceAuthorizationOperation()),
  );

/** The makeSSOOIDCClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeSSOOIDCClient = /* @__PURE__ */ FxEffect.map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(ssooidcService);
    return {
      /** Creates and returns access and refresh tokens for clients that are authenticated using client secrets. The access token can be used to fetch short-lived credentials for the assigned AWS accounts or to access application APIs using bearer authentication. */
      createToken: bindOperation(createTokenOperation()),
      /** Creates and returns access and refresh tokens for authorized client applications that are authenticated using any IAM entity, such as a service role or user. These tokens might contain defined scopes that specify permissions such as read:profile or write:data. Through downscoping, you can use the scopes parameter to request tokens with reduced permissions compared to the original client application's permissions or, if applicable, the refresh token's scopes. The access token can be used to fetch short-lived credentials for the assigned Amazon Web Services accounts or to access application APIs using bearer authentication. */
      createTokenWithIAM: bindOperation(createTokenWithIAMOperation()),
      /** Registers a public client with IAM Identity Center. This allows clients to perform authorization using the authorization code grant with Proof Key for Code Exchange (PKCE) or the device code grant. */
      registerClient: bindOperation(registerClientOperation()),
      /** Initiates device authorization by requesting a pair of verification codes from the authorization service. */
      startDeviceAuthorization: bindOperation(
        startDeviceAuthorizationOperation(),
      ),
    };
  },
);
