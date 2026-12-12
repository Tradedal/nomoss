import { awsHttpOperationClient as AwsClient } from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  InvalidInputException as Schemas_InvalidInputException,
  InvalidNextTokenException as Schemas_InvalidNextTokenException,
  LimitExceededException as Schemas_LimitExceededException,
  QueryForecastRequest as Schemas_QueryForecastRequest,
  QueryForecastResponse as Schemas_QueryForecastResponse,
  QueryWhatIfForecastRequest as Schemas_QueryWhatIfForecastRequest,
  QueryWhatIfForecastResponse as Schemas_QueryWhatIfForecastResponse,
  ResourceInUseException as Schemas_ResourceInUseException,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
} from "./schemas.js";

export const forecastqueryService: AwsServiceDefinition = {
  service: "com.amazonaws.forecastquery#AmazonForecastRuntime",
  version: "2018-06-26",
  protocol: "awsJson1_1",
  signingName: "forecast",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://forecastquery.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://forecastquery.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://forecastquery.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://forecastquery.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://forecastquery.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://forecastquery.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://forecastquery-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://forecastquery-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://forecastquery-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://forecastquery-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://forecastquery-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://forecastquery-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://forecastquery.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://forecastquery.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://forecastquery.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://forecastquery.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://forecastquery.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://forecastquery.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://forecastquery-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://forecastquery-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://forecastquery-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://forecastquery-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://forecastquery-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://forecastquery-fips.{region}.api.amazonwebservices.eu",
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

const forecastqueryErrorInvalidInputException = {
  name: "InvalidInputException",
  retryable: null,
  schema: Schemas_InvalidInputException,
};

const forecastqueryErrorInvalidNextTokenException = {
  name: "InvalidNextTokenException",
  retryable: null,
  schema: Schemas_InvalidNextTokenException,
};

const forecastqueryErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const forecastqueryErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: Schemas_LimitExceededException,
};

const forecastqueryErrorResourceInUseException = {
  name: "ResourceInUseException",
  retryable: null,
  schema: Schemas_ResourceInUseException,
};

const queryForecastOperation = () =>
  ({
    name: "QueryForecast",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonForecastRuntime.QueryForecast",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_QueryForecastRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_QueryForecastRequest,
    output: Schemas_QueryForecastResponse,
    errors: [
      forecastqueryErrorInvalidInputException,
      forecastqueryErrorInvalidNextTokenException,
      forecastqueryErrorResourceNotFoundException,
      forecastqueryErrorLimitExceededException,
      forecastqueryErrorResourceInUseException,
    ],
  }) as const;

const queryWhatIfForecastOperation = () =>
  ({
    name: "QueryWhatIfForecast",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonForecastRuntime.QueryWhatIfForecast",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_QueryWhatIfForecastRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_QueryWhatIfForecastRequest,
    output: Schemas_QueryWhatIfForecastResponse,
    errors: [
      forecastqueryErrorInvalidInputException,
      forecastqueryErrorInvalidNextTokenException,
      forecastqueryErrorResourceNotFoundException,
      forecastqueryErrorLimitExceededException,
      forecastqueryErrorResourceInUseException,
    ],
  }) as const;

/** Retrieves a forecast for a single item, filtered by the supplied criteria. */
export const makeQueryForecast = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(forecastqueryService)(queryForecastOperation()),
  );

/** Retrieves a what-if forecast. */
export const makeQueryWhatIfForecast = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(forecastqueryService)(queryWhatIfForecastOperation()),
  );

/** The makeforecastqueryClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeforecastqueryClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(forecastqueryService);
    return {
      /** Retrieves a forecast for a single item, filtered by the supplied criteria. */
      queryForecast: bindOperation(queryForecastOperation()),
      /** Retrieves a what-if forecast. */
      queryWhatIfForecast: bindOperation(queryWhatIfForecastOperation()),
    };
  },
);
