import { awsHttpOperationClient as AwsClient } from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { asJson } from "effect/http-api/HttpApiSchema";
import {
  AccessDeniedException,
  BadGatewayException,
  GetConfigurationRequest,
  GetConfigurationResponse,
  GetFlagRequest,
  GetFlagResponse,
  InternalServerException,
  LoopDetectedException,
  RequestEntityTooLargeException,
  ServiceUnavailableException,
  ThrottlingException,
  UpgradeRequiredException,
  ValidationException,
} from "./schemas.js";

export const appConfigCloudExtensionService: AwsServiceDefinition = {
  service: "com.amazonaws.appconfigcloudextension#AppConfig",
  version: "2024-10-09",
  protocol: "awsJson1_1",
  signingName: "appconfig",
  routes: {
    standard: [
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
        url: "http://localhost:5333/appconfig",
      },
    ],
    fips: [],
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

const appConfigCloudExtensionErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const appConfigCloudExtensionErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const appConfigCloudExtensionErrorRequestEntityTooLargeException = {
  name: "RequestEntityTooLargeException",
  retryable: null,
  schema: RequestEntityTooLargeException,
};

const appConfigCloudExtensionErrorUpgradeRequiredException = {
  name: "UpgradeRequiredException",
  retryable: null,
  schema: UpgradeRequiredException,
};

const appConfigCloudExtensionErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: ThrottlingException,
};

const appConfigCloudExtensionErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: InternalServerException,
};

const appConfigCloudExtensionErrorBadGatewayException = {
  name: "BadGatewayException",
  retryable: null,
  schema: BadGatewayException,
};

const appConfigCloudExtensionErrorServiceUnavailableException = {
  name: "ServiceUnavailableException",
  retryable: {},
  schema: ServiceUnavailableException,
};

const appConfigCloudExtensionErrorLoopDetectedException = {
  name: "LoopDetectedException",
  retryable: null,
  schema: LoopDetectedException,
};

const getConfigurationOperation = () =>
  ({
    name: "GetConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AppConfig.GetConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetConfigurationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetConfigurationRequest,
    output: GetConfigurationResponse,
    errors: [
      appConfigCloudExtensionErrorValidationException,
      appConfigCloudExtensionErrorAccessDeniedException,
      appConfigCloudExtensionErrorRequestEntityTooLargeException,
      appConfigCloudExtensionErrorUpgradeRequiredException,
      appConfigCloudExtensionErrorThrottlingException,
      appConfigCloudExtensionErrorInternalServerException,
      appConfigCloudExtensionErrorBadGatewayException,
      appConfigCloudExtensionErrorServiceUnavailableException,
      appConfigCloudExtensionErrorLoopDetectedException,
    ],
  }) as const;

const getFlagOperation = () =>
  ({
    name: "GetFlag",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AppConfig.GetFlag",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetFlagRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetFlagRequest,
    output: GetFlagResponse,
    errors: [
      appConfigCloudExtensionErrorValidationException,
      appConfigCloudExtensionErrorAccessDeniedException,
      appConfigCloudExtensionErrorRequestEntityTooLargeException,
      appConfigCloudExtensionErrorUpgradeRequiredException,
      appConfigCloudExtensionErrorThrottlingException,
      appConfigCloudExtensionErrorInternalServerException,
      appConfigCloudExtensionErrorBadGatewayException,
      appConfigCloudExtensionErrorServiceUnavailableException,
      appConfigCloudExtensionErrorLoopDetectedException,
    ],
  }) as const;

/** Returns the latest deployed configuration for an application, environment, and configuration profile, served from the Extension's local cache. The Extension keeps the cache current by polling AWS AppConfig in the background, so repeated calls don't call AWS AppConfig. */
export const makeGetConfiguration = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(appConfigCloudExtensionService)(
      getConfigurationOperation(),
    ),
  );

/** Returns one flag of a feature flag configuration profile from the Extension's local cache. For a profile with variants, the flag's rules are evaluated locally against the request context. */
export const makeGetFlag = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(appConfigCloudExtensionService)(getFlagOperation()),
  );

/** The makeAppConfigCloudExtensionClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeAppConfigCloudExtensionClient = /* @__PURE__ */ map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(appConfigCloudExtensionService);
    return {
      /** Returns the latest deployed configuration for an application, environment, and configuration profile, served from the Extension's local cache. The Extension keeps the cache current by polling AWS AppConfig in the background, so repeated calls don't call AWS AppConfig. */
      getConfiguration: bindOperation(getConfigurationOperation()),
      /** Returns one flag of a feature flag configuration profile from the Extension's local cache. For a profile with variants, the flag's rules are evaluated locally against the request context. */
      getFlag: bindOperation(getFlagOperation()),
    };
  },
);
