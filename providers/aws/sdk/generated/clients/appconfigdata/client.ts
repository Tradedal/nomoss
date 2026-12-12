import { awsHttpOperationClient as AwsClient } from "@nomoss/aws-sdk-core/http-client";
import { awsHttpBlobBody } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { encodeToWithHeaders as HttpApiSchema_encodeToWithHeaders } from "effect/http-api/HttpApiSchema";
import {
  encodeKeys as FxSchema_encodeKeys,
  toCodecStringTree as FxSchema_toCodecStringTree,
} from "effect/Schema";
import {
  assign as FxStruct_assign,
  pick as FxStruct_pick,
  renameKeys as FxStruct_renameKeys,
} from "effect/Struct";
import {
  BadRequestException as Schemas_BadRequestException,
  GetLatestConfigurationRequest as Schemas_GetLatestConfigurationRequest,
  GetLatestConfigurationResponse as Schemas_GetLatestConfigurationResponse,
  InternalServerException as Schemas_InternalServerException,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  StartConfigurationSessionRequest as Schemas_StartConfigurationSessionRequest,
  StartConfigurationSessionResponseContent as Schemas_StartConfigurationSessionResponseContent,
  ThrottlingException as Schemas_ThrottlingException,
} from "./schemas.js";

export const appConfigDataService: AwsServiceDefinition = {
  service: "com.amazonaws.appconfigdata#AppConfigData",
  version: "2021-11-11",
  protocol: "restJson1",
  signingName: "appconfig",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://appconfigdata.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://appconfigdata.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://appconfigdata.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://appconfigdata.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://appconfigdata.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://appconfigdata.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://appconfigdata-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://appconfigdata.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://appconfigdata-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://appconfigdata-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://appconfigdata-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://appconfigdata-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://appconfigdata-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://appconfigdata.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://appconfigdata.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://appconfigdata.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://appconfigdata.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://appconfigdata.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://appconfigdata.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://appconfigdata-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://appconfigdata-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://appconfigdata-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://appconfigdata-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://appconfigdata-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://appconfigdata-fips.{region}.api.amazonwebservices.eu",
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

const appConfigDataErrorBadRequestException = {
  name: "BadRequestException",
  retryable: null,
  schema: Schemas_BadRequestException,
};

const appConfigDataErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const appConfigDataErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const appConfigDataErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const getLatestConfigurationOperation = () =>
  ({
    name: "GetLatestConfiguration",
    method: "GET",
    path: "/configuration",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_GetLatestConfigurationRequest.mapFields(
        FxStruct_pick(["ConfigurationToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          ConfigurationToken: "configuration_token",
        }),
      ),
    },
    input: Schemas_GetLatestConfigurationRequest,
    output: Schemas_GetLatestConfigurationResponse.pipe(
      HttpApiSchema_encodeToWithHeaders(
        {
          body: awsHttpBlobBody("Configuration", "application/octet-stream"),
          headers: {
            "next-poll-configuration-token": FxSchema_toCodecStringTree(
              Schemas_GetLatestConfigurationResponse.fields
                .NextPollConfigurationToken,
            ),
            "next-poll-interval-in-seconds": FxSchema_toCodecStringTree(
              Schemas_GetLatestConfigurationResponse.fields
                .NextPollIntervalInSeconds,
            ),
            "content-type": FxSchema_toCodecStringTree(
              Schemas_GetLatestConfigurationResponse.fields.ContentType,
            ),
            "version-label": FxSchema_toCodecStringTree(
              Schemas_GetLatestConfigurationResponse.fields.VersionLabel,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct_assign(
              response.body,
              FxStruct_renameKeys(response.headers, {
                "next-poll-configuration-token": "NextPollConfigurationToken",
                "next-poll-interval-in-seconds": "NextPollIntervalInSeconds",
                "content-type": "ContentType",
                "version-label": "VersionLabel",
              }),
            ),
          encode: (value) => ({
            body: FxStruct_pick(value, ["Configuration"]),
            headers: FxStruct_renameKeys(value, {
              NextPollConfigurationToken: "next-poll-configuration-token",
              NextPollIntervalInSeconds: "next-poll-interval-in-seconds",
              ContentType: "content-type",
              VersionLabel: "version-label",
            }),
          }),
        },
      ),
    ),
    errors: [
      appConfigDataErrorBadRequestException,
      appConfigDataErrorInternalServerException,
      appConfigDataErrorResourceNotFoundException,
      appConfigDataErrorThrottlingException,
    ],
  }) as const;

const startConfigurationSessionOperation = () =>
  ({
    name: "StartConfigurationSession",
    method: "POST",
    path: "/configurationsessions",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_StartConfigurationSessionRequest.mapFields(
        FxStruct_pick([
          "ConfigurationProfileIdentifier",
          "EnvironmentIdentifier",
          "ApplicationIdentifier",
          "RequiredMinimumPollIntervalInSeconds",
        ]),
      ),
    },
    input: Schemas_StartConfigurationSessionRequest,
    output: Schemas_StartConfigurationSessionResponseContent,
    errors: [
      appConfigDataErrorBadRequestException,
      appConfigDataErrorInternalServerException,
      appConfigDataErrorResourceNotFoundException,
      appConfigDataErrorThrottlingException,
    ],
  }) as const;

/** Retrieves the latest deployed configuration. This API may return empty configuration data if the client already has the latest version. For more information about this API action and to view example CLI commands that show how to use it with the StartConfigurationSession API action, see Retrieving the configuration in the AppConfig User Guide. */
export const makeGetLatestConfiguration = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(appConfigDataService)(getLatestConfigurationOperation()),
  );

/** Starts a configuration session used to retrieve a deployed configuration. For more information about this API action and to view example CLI commands that show how to use it with the GetLatestConfiguration API action, see Retrieving the configuration in the AppConfig User Guide. */
export const makeStartConfigurationSession = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(appConfigDataService)(
      startConfigurationSessionOperation(),
    ),
  );

/** The makeAppConfigDataClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeAppConfigDataClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(appConfigDataService);
    return {
      /** Retrieves the latest deployed configuration. This API may return empty configuration data if the client already has the latest version. For more information about this API action and to view example CLI commands that show how to use it with the StartConfigurationSession API action, see Retrieving the configuration in the AppConfig User Guide. */
      getLatestConfiguration: bindOperation(getLatestConfigurationOperation()),
      /** Starts a configuration session used to retrieve a deployed configuration. For more information about this API action and to view example CLI commands that show how to use it with the GetLatestConfiguration API action, see Retrieving the configuration in the AppConfig User Guide. */
      startConfigurationSession: bindOperation(
        startConfigurationSessionOperation(),
      ),
    };
  },
);
