import { awsHttpOperationClient as AwsClient } from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { pick } from "effect/Struct";
import {
  AccessDeniedException,
  CompleteOAuthSessionBindingRequest,
  CompleteOAuthSessionBindingResponseContent,
  ConflictException,
  GetApiKeyRequest,
  GetApiKeyResponseContent,
  GetOAuthTokenRequest,
  GetOAuthTokenResponseContent,
  InternalServerException,
  ResourceNotFoundException,
  ServiceQuotaExceededException,
  ServiceUnavailableException,
  StartOAuthSessionRequest,
  StartOAuthSessionResponseContent,
  ThrottlingException,
  ValidationException,
} from "./schemas.js";

export const credentialBrokerService: AwsServiceDefinition = {
  service: "com.amazonaws.credentialbroker#AWSTesseraDataPlane",
  version: "2026-07-01",
  protocol: "restJson1",
  signingName: "credentialbroker",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://credentialbroker.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://credentialbroker.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://credentialbroker.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://credentialbroker.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://credentialbroker.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://credentialbroker.{region}.api.amazonwebservices.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://credentialbroker-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://credentialbroker-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://credentialbroker-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://credentialbroker-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://credentialbroker-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://credentialbroker-fips.{region}.api.amazonwebservices.eu",
      },
    ],
    dualStack: [],
    fipsDualStack: [],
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

const credentialBrokerErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const credentialBrokerErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const credentialBrokerErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: InternalServerException,
};

const credentialBrokerErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const credentialBrokerErrorServiceUnavailableException = {
  name: "ServiceUnavailableException",
  retryable: {},
  schema: ServiceUnavailableException,
};

const credentialBrokerErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: ThrottlingException,
};

const credentialBrokerErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const credentialBrokerErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const completeOAuthSessionBindingOperation = () =>
  ({
    name: "CompleteOAuthSessionBinding",
    method: "POST",
    path: "/CompleteOAuthSessionBinding",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CompleteOAuthSessionBindingRequest.mapFields(
        pick(["sessionUri"]),
      ),
    },
    input: CompleteOAuthSessionBindingRequest,
    output: CompleteOAuthSessionBindingResponseContent,
    errors: [
      credentialBrokerErrorAccessDeniedException,
      credentialBrokerErrorConflictException,
      credentialBrokerErrorInternalServerException,
      credentialBrokerErrorResourceNotFoundException,
      credentialBrokerErrorServiceUnavailableException,
      credentialBrokerErrorThrottlingException,
      credentialBrokerErrorValidationException,
    ],
  }) as const;

const getApiKeyOperation = () =>
  ({
    name: "GetApiKey",
    method: "POST",
    path: "/GetApiKey",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: GetApiKeyRequest.mapFields(pick(["credentialProviderArn"])),
    },
    input: GetApiKeyRequest,
    output: GetApiKeyResponseContent,
    errors: [
      credentialBrokerErrorAccessDeniedException,
      credentialBrokerErrorInternalServerException,
      credentialBrokerErrorResourceNotFoundException,
      credentialBrokerErrorThrottlingException,
      credentialBrokerErrorValidationException,
    ],
  }) as const;

const getOAuthTokenOperation = () =>
  ({
    name: "GetOAuthToken",
    method: "POST",
    path: "/oauth2/token",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: GetOAuthTokenRequest.mapFields(
        pick([
          "credentialProviderArn",
          "forceAuthentication",
          "resources",
          "audiences",
          "customParameters",
          "scopes",
          "sessionUri",
          "grantType",
        ]),
      ),
    },
    input: GetOAuthTokenRequest,
    output: GetOAuthTokenResponseContent,
    errors: [
      credentialBrokerErrorAccessDeniedException,
      credentialBrokerErrorInternalServerException,
      credentialBrokerErrorResourceNotFoundException,
      credentialBrokerErrorServiceQuotaExceededException,
      credentialBrokerErrorServiceUnavailableException,
      credentialBrokerErrorThrottlingException,
      credentialBrokerErrorValidationException,
    ],
  }) as const;

const startOAuthSessionOperation = () =>
  ({
    name: "StartOAuthSession",
    method: "POST",
    path: "/StartOAuthSession",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: StartOAuthSessionRequest.mapFields(
        pick([
          "credentialProviderArn",
          "sessionBindingUrl",
          "customState",
          "resources",
          "audiences",
          "customParameters",
          "scopes",
        ]),
      ),
    },
    input: StartOAuthSessionRequest,
    output: StartOAuthSessionResponseContent,
    errors: [
      credentialBrokerErrorAccessDeniedException,
      credentialBrokerErrorInternalServerException,
      credentialBrokerErrorResourceNotFoundException,
      credentialBrokerErrorServiceUnavailableException,
      credentialBrokerErrorThrottlingException,
      credentialBrokerErrorValidationException,
    ],
  }) as const;

/** Completes a consent session. Call this from the handler at your session-binding URL, over a session carrying the same end-user identity that started the flow. On a match the broker obtains the token and holds it for later retrieval. On a mismatch it fails with AccessDeniedException and reason SESSION_BINDING_IDENTITY_MISMATCH, and no token is kept. */
export const makeCompleteOAuthSessionBinding = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(credentialBrokerService)(
      completeOAuthSessionBindingOperation(),
    ),
  );

/** Retrieves the API key held by an API key credential provider. The broker reads the key from the AWS Secrets Manager secret the provider was configured with and returns it, so your workload does not need its own access to that secret. */
export const makeGetApiKey = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(credentialBrokerService)(getApiKeyOperation()),
  );

/** Retrieves an OAuth access token from a credential provider. The broker authenticates to the provider's authorization server with the client credentials configured on the provider, obtains a token, and returns it — so your workload never handles the provider's client secret. */
export const makeGetOAuthToken = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(credentialBrokerService)(getOAuthTokenOperation()),
  );

/** Starts a consent session so an end user can authorize the broker to obtain tokens on their behalf. Returns a URL to send the user's browser to, and a handle identifying the session. */
export const makeStartOAuthSession = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(credentialBrokerService)(startOAuthSessionOperation()),
  );

/** The makeCredentialBrokerClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeCredentialBrokerClient = /* @__PURE__ */ map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(credentialBrokerService);
    return {
      /** Completes a consent session. Call this from the handler at your session-binding URL, over a session carrying the same end-user identity that started the flow. On a match the broker obtains the token and holds it for later retrieval. On a mismatch it fails with AccessDeniedException and reason SESSION_BINDING_IDENTITY_MISMATCH, and no token is kept. */
      completeOAuthSessionBinding: bindOperation(
        completeOAuthSessionBindingOperation(),
      ),
      /** Retrieves the API key held by an API key credential provider. The broker reads the key from the AWS Secrets Manager secret the provider was configured with and returns it, so your workload does not need its own access to that secret. */
      getApiKey: bindOperation(getApiKeyOperation()),
      /** Retrieves an OAuth access token from a credential provider. The broker authenticates to the provider's authorization server with the client credentials configured on the provider, obtains a token, and returns it — so your workload never handles the provider's client secret. */
      getOAuthToken: bindOperation(getOAuthTokenOperation()),
      /** Starts a consent session so an end user can authorize the broker to obtain tokens on their behalf. Returns a URL to send the user's browser to, and a handle identifying the session. */
      startOAuthSession: bindOperation(startOAuthSessionOperation()),
    };
  },
);
