import { awsHttpOperationClient as AwsClient } from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  AddApplicationCloudWatchLoggingOptionRequest as Schemas_AddApplicationCloudWatchLoggingOptionRequest,
  AddApplicationInputProcessingConfigurationRequest as Schemas_AddApplicationInputProcessingConfigurationRequest,
  AddApplicationInputRequest as Schemas_AddApplicationInputRequest,
  AddApplicationOutputRequest as Schemas_AddApplicationOutputRequest,
  AddApplicationReferenceDataSourceRequest as Schemas_AddApplicationReferenceDataSourceRequest,
  CodeValidationException as Schemas_CodeValidationException,
  ConcurrentModificationException as Schemas_ConcurrentModificationException,
  CreateApplicationRequest as Schemas_CreateApplicationRequest,
  CreateApplicationResponse as Schemas_CreateApplicationResponse,
  DeleteApplicationCloudWatchLoggingOptionRequest as Schemas_DeleteApplicationCloudWatchLoggingOptionRequest,
  DeleteApplicationInputProcessingConfigurationRequest as Schemas_DeleteApplicationInputProcessingConfigurationRequest,
  DeleteApplicationOutputRequest as Schemas_DeleteApplicationOutputRequest,
  DeleteApplicationReferenceDataSourceRequest as Schemas_DeleteApplicationReferenceDataSourceRequest,
  DeleteApplicationRequest as Schemas_DeleteApplicationRequest,
  DescribeApplicationRequest as Schemas_DescribeApplicationRequest,
  DescribeApplicationResponse as Schemas_DescribeApplicationResponse,
  DiscoverInputSchemaRequest as Schemas_DiscoverInputSchemaRequest,
  DiscoverInputSchemaResponse as Schemas_DiscoverInputSchemaResponse,
  InvalidApplicationConfigurationException as Schemas_InvalidApplicationConfigurationException,
  InvalidArgumentException as Schemas_InvalidArgumentException,
  LimitExceededException as Schemas_LimitExceededException,
  ListApplicationsRequest as Schemas_ListApplicationsRequest,
  ListApplicationsResponse as Schemas_ListApplicationsResponse,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponse as Schemas_ListTagsForResourceResponse,
  ResourceInUseException as Schemas_ResourceInUseException,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ResourceProvisionedThroughputExceededException as Schemas_ResourceProvisionedThroughputExceededException,
  ServiceUnavailableException as Schemas_ServiceUnavailableException,
  StartApplicationRequest as Schemas_StartApplicationRequest,
  StopApplicationRequest as Schemas_StopApplicationRequest,
  TagResourceRequest as Schemas_TagResourceRequest,
  TooManyTagsException as Schemas_TooManyTagsException,
  UnableToDetectSchemaException as Schemas_UnableToDetectSchemaException,
  UnsupportedOperationException as Schemas_UnsupportedOperationException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateApplicationRequest as Schemas_UpdateApplicationRequest,
} from "./schemas.js";

export const kinesisAnalyticsService: AwsServiceDefinition = {
  service: "com.amazonaws.kinesisanalytics#KinesisAnalytics_20150814",
  version: "2015-08-14",
  protocol: "awsJson1_1",
  signingName: "kinesisanalytics",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://kinesisanalytics.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://kinesisanalytics.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://kinesisanalytics.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://kinesisanalytics.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://kinesisanalytics.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://kinesisanalytics.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://kinesisanalytics-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://kinesisanalytics-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://kinesisanalytics-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://kinesisanalytics-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://kinesisanalytics-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://kinesisanalytics-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://kinesisanalytics.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://kinesisanalytics.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://kinesisanalytics.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://kinesisanalytics.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://kinesisanalytics.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://kinesisanalytics.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://kinesisanalytics-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://kinesisanalytics-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://kinesisanalytics-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://kinesisanalytics-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://kinesisanalytics-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://kinesisanalytics-fips.{region}.api.amazonwebservices.eu",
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

const kinesisAnalyticsErrorInvalidArgumentException = {
  name: "InvalidArgumentException",
  retryable: null,
  schema: Schemas_InvalidArgumentException,
};

const kinesisAnalyticsErrorResourceInUseException = {
  name: "ResourceInUseException",
  retryable: null,
  schema: Schemas_ResourceInUseException,
};

const kinesisAnalyticsErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const kinesisAnalyticsErrorUnsupportedOperationException = {
  name: "UnsupportedOperationException",
  retryable: null,
  schema: Schemas_UnsupportedOperationException,
};

const kinesisAnalyticsErrorConcurrentModificationException = {
  name: "ConcurrentModificationException",
  retryable: null,
  schema: Schemas_ConcurrentModificationException,
};

const kinesisAnalyticsErrorCodeValidationException = {
  name: "CodeValidationException",
  retryable: null,
  schema: Schemas_CodeValidationException,
};

const kinesisAnalyticsErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: Schemas_LimitExceededException,
};

const kinesisAnalyticsErrorTooManyTagsException = {
  name: "TooManyTagsException",
  retryable: null,
  schema: Schemas_TooManyTagsException,
};

const kinesisAnalyticsErrorResourceProvisionedThroughputExceededException = {
  name: "ResourceProvisionedThroughputExceededException",
  retryable: null,
  schema: Schemas_ResourceProvisionedThroughputExceededException,
};

const kinesisAnalyticsErrorUnableToDetectSchemaException = {
  name: "UnableToDetectSchemaException",
  retryable: null,
  schema: Schemas_UnableToDetectSchemaException,
};

const kinesisAnalyticsErrorServiceUnavailableException = {
  name: "ServiceUnavailableException",
  retryable: null,
  schema: Schemas_ServiceUnavailableException,
};

const kinesisAnalyticsErrorInvalidApplicationConfigurationException = {
  name: "InvalidApplicationConfigurationException",
  retryable: null,
  schema: Schemas_InvalidApplicationConfigurationException,
};

const addApplicationCloudWatchLoggingOptionOperation = () =>
  ({
    name: "AddApplicationCloudWatchLoggingOption",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "KinesisAnalytics_20150814.AddApplicationCloudWatchLoggingOption",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_AddApplicationCloudWatchLoggingOptionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_AddApplicationCloudWatchLoggingOptionRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      kinesisAnalyticsErrorInvalidArgumentException,
      kinesisAnalyticsErrorResourceInUseException,
      kinesisAnalyticsErrorResourceNotFoundException,
      kinesisAnalyticsErrorUnsupportedOperationException,
      kinesisAnalyticsErrorConcurrentModificationException,
    ],
  }) as const;

const addApplicationInputOperation = () =>
  ({
    name: "AddApplicationInput",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "KinesisAnalytics_20150814.AddApplicationInput",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_AddApplicationInputRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_AddApplicationInputRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      kinesisAnalyticsErrorCodeValidationException,
      kinesisAnalyticsErrorInvalidArgumentException,
      kinesisAnalyticsErrorResourceInUseException,
      kinesisAnalyticsErrorResourceNotFoundException,
      kinesisAnalyticsErrorUnsupportedOperationException,
      kinesisAnalyticsErrorConcurrentModificationException,
    ],
  }) as const;

const addApplicationInputProcessingConfigurationOperation = () =>
  ({
    name: "AddApplicationInputProcessingConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "KinesisAnalytics_20150814.AddApplicationInputProcessingConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_AddApplicationInputProcessingConfigurationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_AddApplicationInputProcessingConfigurationRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      kinesisAnalyticsErrorInvalidArgumentException,
      kinesisAnalyticsErrorResourceInUseException,
      kinesisAnalyticsErrorResourceNotFoundException,
      kinesisAnalyticsErrorUnsupportedOperationException,
      kinesisAnalyticsErrorConcurrentModificationException,
    ],
  }) as const;

const addApplicationOutputOperation = () =>
  ({
    name: "AddApplicationOutput",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "KinesisAnalytics_20150814.AddApplicationOutput",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_AddApplicationOutputRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_AddApplicationOutputRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      kinesisAnalyticsErrorInvalidArgumentException,
      kinesisAnalyticsErrorResourceInUseException,
      kinesisAnalyticsErrorResourceNotFoundException,
      kinesisAnalyticsErrorUnsupportedOperationException,
      kinesisAnalyticsErrorConcurrentModificationException,
    ],
  }) as const;

const addApplicationReferenceDataSourceOperation = () =>
  ({
    name: "AddApplicationReferenceDataSource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "KinesisAnalytics_20150814.AddApplicationReferenceDataSource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_AddApplicationReferenceDataSourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_AddApplicationReferenceDataSourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      kinesisAnalyticsErrorInvalidArgumentException,
      kinesisAnalyticsErrorResourceInUseException,
      kinesisAnalyticsErrorResourceNotFoundException,
      kinesisAnalyticsErrorUnsupportedOperationException,
      kinesisAnalyticsErrorConcurrentModificationException,
    ],
  }) as const;

const createApplicationOperation = () =>
  ({
    name: "CreateApplication",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "KinesisAnalytics_20150814.CreateApplication",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateApplicationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateApplicationRequest,
    output: Schemas_CreateApplicationResponse,
    errors: [
      kinesisAnalyticsErrorCodeValidationException,
      kinesisAnalyticsErrorInvalidArgumentException,
      kinesisAnalyticsErrorLimitExceededException,
      kinesisAnalyticsErrorResourceInUseException,
      kinesisAnalyticsErrorTooManyTagsException,
      kinesisAnalyticsErrorConcurrentModificationException,
    ],
  }) as const;

const deleteApplicationOperation = () =>
  ({
    name: "DeleteApplication",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "KinesisAnalytics_20150814.DeleteApplication",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteApplicationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteApplicationRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      kinesisAnalyticsErrorResourceInUseException,
      kinesisAnalyticsErrorResourceNotFoundException,
      kinesisAnalyticsErrorUnsupportedOperationException,
      kinesisAnalyticsErrorConcurrentModificationException,
    ],
  }) as const;

const deleteApplicationCloudWatchLoggingOptionOperation = () =>
  ({
    name: "DeleteApplicationCloudWatchLoggingOption",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "KinesisAnalytics_20150814.DeleteApplicationCloudWatchLoggingOption",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteApplicationCloudWatchLoggingOptionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteApplicationCloudWatchLoggingOptionRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      kinesisAnalyticsErrorInvalidArgumentException,
      kinesisAnalyticsErrorResourceInUseException,
      kinesisAnalyticsErrorResourceNotFoundException,
      kinesisAnalyticsErrorUnsupportedOperationException,
      kinesisAnalyticsErrorConcurrentModificationException,
    ],
  }) as const;

const deleteApplicationInputProcessingConfigurationOperation = () =>
  ({
    name: "DeleteApplicationInputProcessingConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "KinesisAnalytics_20150814.DeleteApplicationInputProcessingConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload:
        Schemas_DeleteApplicationInputProcessingConfigurationRequest.pipe(
          HttpApiSchema_asJson({
            contentType: "application/x-amz-json-1.1",
          }),
        ),
    },
    input: Schemas_DeleteApplicationInputProcessingConfigurationRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      kinesisAnalyticsErrorInvalidArgumentException,
      kinesisAnalyticsErrorResourceInUseException,
      kinesisAnalyticsErrorResourceNotFoundException,
      kinesisAnalyticsErrorUnsupportedOperationException,
      kinesisAnalyticsErrorConcurrentModificationException,
    ],
  }) as const;

const deleteApplicationOutputOperation = () =>
  ({
    name: "DeleteApplicationOutput",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "KinesisAnalytics_20150814.DeleteApplicationOutput",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteApplicationOutputRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteApplicationOutputRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      kinesisAnalyticsErrorInvalidArgumentException,
      kinesisAnalyticsErrorResourceInUseException,
      kinesisAnalyticsErrorResourceNotFoundException,
      kinesisAnalyticsErrorUnsupportedOperationException,
      kinesisAnalyticsErrorConcurrentModificationException,
    ],
  }) as const;

const deleteApplicationReferenceDataSourceOperation = () =>
  ({
    name: "DeleteApplicationReferenceDataSource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "KinesisAnalytics_20150814.DeleteApplicationReferenceDataSource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteApplicationReferenceDataSourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteApplicationReferenceDataSourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      kinesisAnalyticsErrorInvalidArgumentException,
      kinesisAnalyticsErrorResourceInUseException,
      kinesisAnalyticsErrorResourceNotFoundException,
      kinesisAnalyticsErrorUnsupportedOperationException,
      kinesisAnalyticsErrorConcurrentModificationException,
    ],
  }) as const;

const describeApplicationOperation = () =>
  ({
    name: "DescribeApplication",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "KinesisAnalytics_20150814.DescribeApplication",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeApplicationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeApplicationRequest,
    output: Schemas_DescribeApplicationResponse,
    errors: [
      kinesisAnalyticsErrorResourceNotFoundException,
      kinesisAnalyticsErrorUnsupportedOperationException,
    ],
  }) as const;

const discoverInputSchemaOperation = () =>
  ({
    name: "DiscoverInputSchema",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "KinesisAnalytics_20150814.DiscoverInputSchema",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DiscoverInputSchemaRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DiscoverInputSchemaRequest,
    output: Schemas_DiscoverInputSchemaResponse,
    errors: [
      kinesisAnalyticsErrorInvalidArgumentException,
      kinesisAnalyticsErrorResourceProvisionedThroughputExceededException,
      kinesisAnalyticsErrorUnableToDetectSchemaException,
      kinesisAnalyticsErrorServiceUnavailableException,
    ],
  }) as const;

const listApplicationsOperation = () =>
  ({
    name: "ListApplications",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "KinesisAnalytics_20150814.ListApplications",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListApplicationsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListApplicationsRequest,
    output: Schemas_ListApplicationsResponse,
    errors: [],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "KinesisAnalytics_20150814.ListTagsForResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListTagsForResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponse,
    errors: [
      kinesisAnalyticsErrorInvalidArgumentException,
      kinesisAnalyticsErrorResourceNotFoundException,
      kinesisAnalyticsErrorConcurrentModificationException,
    ],
  }) as const;

const startApplicationOperation = () =>
  ({
    name: "StartApplication",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "KinesisAnalytics_20150814.StartApplication",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StartApplicationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartApplicationRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      kinesisAnalyticsErrorInvalidApplicationConfigurationException,
      kinesisAnalyticsErrorInvalidArgumentException,
      kinesisAnalyticsErrorResourceInUseException,
      kinesisAnalyticsErrorResourceNotFoundException,
      kinesisAnalyticsErrorUnsupportedOperationException,
    ],
  }) as const;

const stopApplicationOperation = () =>
  ({
    name: "StopApplication",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "KinesisAnalytics_20150814.StopApplication",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StopApplicationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StopApplicationRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      kinesisAnalyticsErrorResourceInUseException,
      kinesisAnalyticsErrorResourceNotFoundException,
      kinesisAnalyticsErrorUnsupportedOperationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "KinesisAnalytics_20150814.TagResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_TagResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_TagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      kinesisAnalyticsErrorInvalidArgumentException,
      kinesisAnalyticsErrorResourceInUseException,
      kinesisAnalyticsErrorResourceNotFoundException,
      kinesisAnalyticsErrorTooManyTagsException,
      kinesisAnalyticsErrorConcurrentModificationException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "KinesisAnalytics_20150814.UntagResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UntagResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UntagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      kinesisAnalyticsErrorInvalidArgumentException,
      kinesisAnalyticsErrorResourceInUseException,
      kinesisAnalyticsErrorResourceNotFoundException,
      kinesisAnalyticsErrorTooManyTagsException,
      kinesisAnalyticsErrorConcurrentModificationException,
    ],
  }) as const;

const updateApplicationOperation = () =>
  ({
    name: "UpdateApplication",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "KinesisAnalytics_20150814.UpdateApplication",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateApplicationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateApplicationRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      kinesisAnalyticsErrorCodeValidationException,
      kinesisAnalyticsErrorInvalidArgumentException,
      kinesisAnalyticsErrorResourceInUseException,
      kinesisAnalyticsErrorResourceNotFoundException,
      kinesisAnalyticsErrorUnsupportedOperationException,
      kinesisAnalyticsErrorConcurrentModificationException,
    ],
  }) as const;

/** This documentation is for version 1 of the Amazon Kinesis Data Analytics API, which only supports SQL applications. Version 2 of the API supports SQL and Java applications. For more information about version 2, see Amazon Kinesis Data Analytics API V2 Documentation. Success means AWS accepted the request. */
export const makeAddApplicationCloudWatchLoggingOption = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsService)(
      addApplicationCloudWatchLoggingOptionOperation(),
    ),
  );

/** This documentation is for version 1 of the Amazon Kinesis Data Analytics API, which only supports SQL applications. Version 2 of the API supports SQL and Java applications. For more information about version 2, see Amazon Kinesis Data Analytics API V2 Documentation. Success means AWS accepted the request. */
export const makeAddApplicationInput = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsService)(addApplicationInputOperation()),
  );

/** This documentation is for version 1 of the Amazon Kinesis Data Analytics API, which only supports SQL applications. Version 2 of the API supports SQL and Java applications. For more information about version 2, see Amazon Kinesis Data Analytics API V2 Documentation. Success means AWS accepted the request. */
export const makeAddApplicationInputProcessingConfiguration = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsService)(
      addApplicationInputProcessingConfigurationOperation(),
    ),
  );

/** This documentation is for version 1 of the Amazon Kinesis Data Analytics API, which only supports SQL applications. Version 2 of the API supports SQL and Java applications. For more information about version 2, see Amazon Kinesis Data Analytics API V2 Documentation. Success means AWS accepted the request. */
export const makeAddApplicationOutput = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsService)(addApplicationOutputOperation()),
  );

/** This documentation is for version 1 of the Amazon Kinesis Data Analytics API, which only supports SQL applications. Version 2 of the API supports SQL and Java applications. For more information about version 2, see Amazon Kinesis Data Analytics API V2 Documentation. Success means AWS accepted the request. */
export const makeAddApplicationReferenceDataSource = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsService)(
      addApplicationReferenceDataSourceOperation(),
    ),
  );

/** This documentation is for version 1 of the Amazon Kinesis Data Analytics API, which only supports SQL applications. Version 2 of the API supports SQL and Java applications. For more information about version 2, see Amazon Kinesis Data Analytics API V2 Documentation. */
export const makeCreateApplication = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsService)(createApplicationOperation()),
  );

/** This documentation is for version 1 of the Amazon Kinesis Data Analytics API, which only supports SQL applications. Version 2 of the API supports SQL and Java applications. For more information about version 2, see Amazon Kinesis Data Analytics API V2 Documentation. Success means AWS accepted the request. */
export const makeDeleteApplication = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsService)(deleteApplicationOperation()),
  );

/** This documentation is for version 1 of the Amazon Kinesis Data Analytics API, which only supports SQL applications. Version 2 of the API supports SQL and Java applications. For more information about version 2, see Amazon Kinesis Data Analytics API V2 Documentation. Success means AWS accepted the request. */
export const makeDeleteApplicationCloudWatchLoggingOption = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsService)(
      deleteApplicationCloudWatchLoggingOptionOperation(),
    ),
  );

/** This documentation is for version 1 of the Amazon Kinesis Data Analytics API, which only supports SQL applications. Version 2 of the API supports SQL and Java applications. For more information about version 2, see Amazon Kinesis Data Analytics API V2 Documentation. Success means AWS accepted the request. */
export const makeDeleteApplicationInputProcessingConfiguration = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsService)(
      deleteApplicationInputProcessingConfigurationOperation(),
    ),
  );

/** This documentation is for version 1 of the Amazon Kinesis Data Analytics API, which only supports SQL applications. Version 2 of the API supports SQL and Java applications. For more information about version 2, see Amazon Kinesis Data Analytics API V2 Documentation. Success means AWS accepted the request. */
export const makeDeleteApplicationOutput = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsService)(
      deleteApplicationOutputOperation(),
    ),
  );

/** This documentation is for version 1 of the Amazon Kinesis Data Analytics API, which only supports SQL applications. Version 2 of the API supports SQL and Java applications. For more information about version 2, see Amazon Kinesis Data Analytics API V2 Documentation. Success means AWS accepted the request. */
export const makeDeleteApplicationReferenceDataSource = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsService)(
      deleteApplicationReferenceDataSourceOperation(),
    ),
  );

/** This documentation is for version 1 of the Amazon Kinesis Data Analytics API, which only supports SQL applications. Version 2 of the API supports SQL and Java applications. For more information about version 2, see Amazon Kinesis Data Analytics API V2 Documentation. */
export const makeDescribeApplication = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsService)(describeApplicationOperation()),
  );

/** This documentation is for version 1 of the Amazon Kinesis Data Analytics API, which only supports SQL applications. Version 2 of the API supports SQL and Java applications. For more information about version 2, see Amazon Kinesis Data Analytics API V2 Documentation. */
export const makeDiscoverInputSchema = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsService)(discoverInputSchemaOperation()),
  );

/** This documentation is for version 1 of the Amazon Kinesis Data Analytics API, which only supports SQL applications. Version 2 of the API supports SQL and Java applications. For more information about version 2, see Amazon Kinesis Data Analytics API V2 Documentation. */
export const makeListApplications = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsService)(listApplicationsOperation()),
  );

/** Retrieves the list of key-value tags assigned to the application. For more information, see Using Tagging. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsService)(listTagsForResourceOperation()),
  );

/** This documentation is for version 1 of the Amazon Kinesis Data Analytics API, which only supports SQL applications. Version 2 of the API supports SQL and Java applications. For more information about version 2, see Amazon Kinesis Data Analytics API V2 Documentation. Success means AWS accepted the request. */
export const makeStartApplication = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsService)(startApplicationOperation()),
  );

/** This documentation is for version 1 of the Amazon Kinesis Data Analytics API, which only supports SQL applications. Version 2 of the API supports SQL and Java applications. For more information about version 2, see Amazon Kinesis Data Analytics API V2 Documentation. Success means AWS accepted the request. */
export const makeStopApplication = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsService)(stopApplicationOperation()),
  );

/** Adds one or more key-value tags to a Kinesis Analytics application. Note that the maximum number of application tags includes system tags. The maximum number of user-defined application tags is 50. For more information, see Using Tagging. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsService)(tagResourceOperation()),
  );

/** Removes one or more tags from a Kinesis Analytics application. For more information, see Using Tagging. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsService)(untagResourceOperation()),
  );

/** This documentation is for version 1 of the Amazon Kinesis Data Analytics API, which only supports SQL applications. Version 2 of the API supports SQL and Java applications. For more information about version 2, see Amazon Kinesis Data Analytics API V2 Documentation. Success means AWS accepted the request. */
export const makeUpdateApplication = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsService)(updateApplicationOperation()),
  );

/** The makeKinesisAnalyticsClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeKinesisAnalyticsClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(kinesisAnalyticsService);
    return {
      /** This documentation is for version 1 of the Amazon Kinesis Data Analytics API, which only supports SQL applications. Version 2 of the API supports SQL and Java applications. For more information about version 2, see Amazon Kinesis Data Analytics API V2 Documentation. Success means AWS accepted the request. */
      addApplicationCloudWatchLoggingOption: bindOperation(
        addApplicationCloudWatchLoggingOptionOperation(),
      ),
      /** This documentation is for version 1 of the Amazon Kinesis Data Analytics API, which only supports SQL applications. Version 2 of the API supports SQL and Java applications. For more information about version 2, see Amazon Kinesis Data Analytics API V2 Documentation. Success means AWS accepted the request. */
      addApplicationInput: bindOperation(addApplicationInputOperation()),
      /** This documentation is for version 1 of the Amazon Kinesis Data Analytics API, which only supports SQL applications. Version 2 of the API supports SQL and Java applications. For more information about version 2, see Amazon Kinesis Data Analytics API V2 Documentation. Success means AWS accepted the request. */
      addApplicationInputProcessingConfiguration: bindOperation(
        addApplicationInputProcessingConfigurationOperation(),
      ),
      /** This documentation is for version 1 of the Amazon Kinesis Data Analytics API, which only supports SQL applications. Version 2 of the API supports SQL and Java applications. For more information about version 2, see Amazon Kinesis Data Analytics API V2 Documentation. Success means AWS accepted the request. */
      addApplicationOutput: bindOperation(addApplicationOutputOperation()),
      /** This documentation is for version 1 of the Amazon Kinesis Data Analytics API, which only supports SQL applications. Version 2 of the API supports SQL and Java applications. For more information about version 2, see Amazon Kinesis Data Analytics API V2 Documentation. Success means AWS accepted the request. */
      addApplicationReferenceDataSource: bindOperation(
        addApplicationReferenceDataSourceOperation(),
      ),
      /** This documentation is for version 1 of the Amazon Kinesis Data Analytics API, which only supports SQL applications. Version 2 of the API supports SQL and Java applications. For more information about version 2, see Amazon Kinesis Data Analytics API V2 Documentation. */
      createApplication: bindOperation(createApplicationOperation()),
      /** This documentation is for version 1 of the Amazon Kinesis Data Analytics API, which only supports SQL applications. Version 2 of the API supports SQL and Java applications. For more information about version 2, see Amazon Kinesis Data Analytics API V2 Documentation. Success means AWS accepted the request. */
      deleteApplication: bindOperation(deleteApplicationOperation()),
      /** This documentation is for version 1 of the Amazon Kinesis Data Analytics API, which only supports SQL applications. Version 2 of the API supports SQL and Java applications. For more information about version 2, see Amazon Kinesis Data Analytics API V2 Documentation. Success means AWS accepted the request. */
      deleteApplicationCloudWatchLoggingOption: bindOperation(
        deleteApplicationCloudWatchLoggingOptionOperation(),
      ),
      /** This documentation is for version 1 of the Amazon Kinesis Data Analytics API, which only supports SQL applications. Version 2 of the API supports SQL and Java applications. For more information about version 2, see Amazon Kinesis Data Analytics API V2 Documentation. Success means AWS accepted the request. */
      deleteApplicationInputProcessingConfiguration: bindOperation(
        deleteApplicationInputProcessingConfigurationOperation(),
      ),
      /** This documentation is for version 1 of the Amazon Kinesis Data Analytics API, which only supports SQL applications. Version 2 of the API supports SQL and Java applications. For more information about version 2, see Amazon Kinesis Data Analytics API V2 Documentation. Success means AWS accepted the request. */
      deleteApplicationOutput: bindOperation(
        deleteApplicationOutputOperation(),
      ),
      /** This documentation is for version 1 of the Amazon Kinesis Data Analytics API, which only supports SQL applications. Version 2 of the API supports SQL and Java applications. For more information about version 2, see Amazon Kinesis Data Analytics API V2 Documentation. Success means AWS accepted the request. */
      deleteApplicationReferenceDataSource: bindOperation(
        deleteApplicationReferenceDataSourceOperation(),
      ),
      /** This documentation is for version 1 of the Amazon Kinesis Data Analytics API, which only supports SQL applications. Version 2 of the API supports SQL and Java applications. For more information about version 2, see Amazon Kinesis Data Analytics API V2 Documentation. */
      describeApplication: bindOperation(describeApplicationOperation()),
      /** This documentation is for version 1 of the Amazon Kinesis Data Analytics API, which only supports SQL applications. Version 2 of the API supports SQL and Java applications. For more information about version 2, see Amazon Kinesis Data Analytics API V2 Documentation. */
      discoverInputSchema: bindOperation(discoverInputSchemaOperation()),
      /** This documentation is for version 1 of the Amazon Kinesis Data Analytics API, which only supports SQL applications. Version 2 of the API supports SQL and Java applications. For more information about version 2, see Amazon Kinesis Data Analytics API V2 Documentation. */
      listApplications: bindOperation(listApplicationsOperation()),
      /** Retrieves the list of key-value tags assigned to the application. For more information, see Using Tagging. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** This documentation is for version 1 of the Amazon Kinesis Data Analytics API, which only supports SQL applications. Version 2 of the API supports SQL and Java applications. For more information about version 2, see Amazon Kinesis Data Analytics API V2 Documentation. Success means AWS accepted the request. */
      startApplication: bindOperation(startApplicationOperation()),
      /** This documentation is for version 1 of the Amazon Kinesis Data Analytics API, which only supports SQL applications. Version 2 of the API supports SQL and Java applications. For more information about version 2, see Amazon Kinesis Data Analytics API V2 Documentation. Success means AWS accepted the request. */
      stopApplication: bindOperation(stopApplicationOperation()),
      /** Adds one or more key-value tags to a Kinesis Analytics application. Note that the maximum number of application tags includes system tags. The maximum number of user-defined application tags is 50. For more information, see Using Tagging. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes one or more tags from a Kinesis Analytics application. For more information, see Using Tagging. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** This documentation is for version 1 of the Amazon Kinesis Data Analytics API, which only supports SQL applications. Version 2 of the API supports SQL and Java applications. For more information about version 2, see Amazon Kinesis Data Analytics API V2 Documentation. Success means AWS accepted the request. */
      updateApplication: bindOperation(updateApplicationOperation()),
    };
  },
);
