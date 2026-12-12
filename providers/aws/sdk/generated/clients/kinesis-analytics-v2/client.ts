import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  AddApplicationCloudWatchLoggingOptionRequest as Schemas_AddApplicationCloudWatchLoggingOptionRequest,
  AddApplicationCloudWatchLoggingOptionResponse as Schemas_AddApplicationCloudWatchLoggingOptionResponse,
  AddApplicationInputProcessingConfigurationRequest as Schemas_AddApplicationInputProcessingConfigurationRequest,
  AddApplicationInputProcessingConfigurationResponse as Schemas_AddApplicationInputProcessingConfigurationResponse,
  AddApplicationInputRequest as Schemas_AddApplicationInputRequest,
  AddApplicationInputResponse as Schemas_AddApplicationInputResponse,
  AddApplicationOutputRequest as Schemas_AddApplicationOutputRequest,
  AddApplicationOutputResponse as Schemas_AddApplicationOutputResponse,
  AddApplicationReferenceDataSourceRequest as Schemas_AddApplicationReferenceDataSourceRequest,
  AddApplicationReferenceDataSourceResponse as Schemas_AddApplicationReferenceDataSourceResponse,
  AddApplicationVpcConfigurationRequest as Schemas_AddApplicationVpcConfigurationRequest,
  AddApplicationVpcConfigurationResponse as Schemas_AddApplicationVpcConfigurationResponse,
  CodeValidationException as Schemas_CodeValidationException,
  ConcurrentModificationException as Schemas_ConcurrentModificationException,
  CreateApplicationPresignedUrlRequest as Schemas_CreateApplicationPresignedUrlRequest,
  CreateApplicationPresignedUrlResponse as Schemas_CreateApplicationPresignedUrlResponse,
  CreateApplicationRequest as Schemas_CreateApplicationRequest,
  CreateApplicationResponse as Schemas_CreateApplicationResponse,
  CreateApplicationSnapshotRequest as Schemas_CreateApplicationSnapshotRequest,
  DeleteApplicationCloudWatchLoggingOptionRequest as Schemas_DeleteApplicationCloudWatchLoggingOptionRequest,
  DeleteApplicationCloudWatchLoggingOptionResponse as Schemas_DeleteApplicationCloudWatchLoggingOptionResponse,
  DeleteApplicationInputProcessingConfigurationRequest as Schemas_DeleteApplicationInputProcessingConfigurationRequest,
  DeleteApplicationInputProcessingConfigurationResponse as Schemas_DeleteApplicationInputProcessingConfigurationResponse,
  DeleteApplicationOutputRequest as Schemas_DeleteApplicationOutputRequest,
  DeleteApplicationOutputResponse as Schemas_DeleteApplicationOutputResponse,
  DeleteApplicationReferenceDataSourceRequest as Schemas_DeleteApplicationReferenceDataSourceRequest,
  DeleteApplicationReferenceDataSourceResponse as Schemas_DeleteApplicationReferenceDataSourceResponse,
  DeleteApplicationRequest as Schemas_DeleteApplicationRequest,
  DeleteApplicationSnapshotRequest as Schemas_DeleteApplicationSnapshotRequest,
  DeleteApplicationVpcConfigurationRequest as Schemas_DeleteApplicationVpcConfigurationRequest,
  DeleteApplicationVpcConfigurationResponse as Schemas_DeleteApplicationVpcConfigurationResponse,
  DescribeApplicationOperationRequest as Schemas_DescribeApplicationOperationRequest,
  DescribeApplicationOperationResponse as Schemas_DescribeApplicationOperationResponse,
  DescribeApplicationRequest as Schemas_DescribeApplicationRequest,
  DescribeApplicationResponse as Schemas_DescribeApplicationResponse,
  DescribeApplicationSnapshotRequest as Schemas_DescribeApplicationSnapshotRequest,
  DescribeApplicationSnapshotResponse as Schemas_DescribeApplicationSnapshotResponse,
  DescribeApplicationVersionRequest as Schemas_DescribeApplicationVersionRequest,
  DescribeApplicationVersionResponse as Schemas_DescribeApplicationVersionResponse,
  DiscoverInputSchemaRequest as Schemas_DiscoverInputSchemaRequest,
  DiscoverInputSchemaResponse as Schemas_DiscoverInputSchemaResponse,
  InvalidApplicationConfigurationException as Schemas_InvalidApplicationConfigurationException,
  InvalidArgumentException as Schemas_InvalidArgumentException,
  InvalidRequestException as Schemas_InvalidRequestException,
  LimitExceededException as Schemas_LimitExceededException,
  ListApplicationOperationsRequest as Schemas_ListApplicationOperationsRequest,
  ListApplicationOperationsResponse as Schemas_ListApplicationOperationsResponse,
  ListApplicationSnapshotsRequest as Schemas_ListApplicationSnapshotsRequest,
  ListApplicationSnapshotsResponse as Schemas_ListApplicationSnapshotsResponse,
  ListApplicationsRequest as Schemas_ListApplicationsRequest,
  ListApplicationsResponse as Schemas_ListApplicationsResponse,
  ListApplicationVersionsRequest as Schemas_ListApplicationVersionsRequest,
  ListApplicationVersionsResponse as Schemas_ListApplicationVersionsResponse,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponse as Schemas_ListTagsForResourceResponse,
  ResourceInUseException as Schemas_ResourceInUseException,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ResourceProvisionedThroughputExceededException as Schemas_ResourceProvisionedThroughputExceededException,
  RollbackApplicationRequest as Schemas_RollbackApplicationRequest,
  RollbackApplicationResponse as Schemas_RollbackApplicationResponse,
  ServiceUnavailableException as Schemas_ServiceUnavailableException,
  StartApplicationRequest as Schemas_StartApplicationRequest,
  StartApplicationResponse as Schemas_StartApplicationResponse,
  StopApplicationRequest as Schemas_StopApplicationRequest,
  StopApplicationResponse as Schemas_StopApplicationResponse,
  TagResourceRequest as Schemas_TagResourceRequest,
  TooManyTagsException as Schemas_TooManyTagsException,
  UnableToDetectSchemaException as Schemas_UnableToDetectSchemaException,
  UnsupportedOperationException as Schemas_UnsupportedOperationException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateApplicationMaintenanceConfigurationRequest as Schemas_UpdateApplicationMaintenanceConfigurationRequest,
  UpdateApplicationMaintenanceConfigurationResponse as Schemas_UpdateApplicationMaintenanceConfigurationResponse,
  UpdateApplicationRequest as Schemas_UpdateApplicationRequest,
  UpdateApplicationResponse as Schemas_UpdateApplicationResponse,
} from "./schemas.js";

export const kinesisAnalyticsV2Service: AwsServiceDefinition = {
  service: "com.amazonaws.kinesisanalyticsv2#KinesisAnalytics_20180523",
  version: "2018-05-23",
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

const kinesisAnalyticsV2ErrorInvalidApplicationConfigurationException = {
  name: "InvalidApplicationConfigurationException",
  retryable: null,
  schema: Schemas_InvalidApplicationConfigurationException,
};

const kinesisAnalyticsV2ErrorInvalidArgumentException = {
  name: "InvalidArgumentException",
  retryable: null,
  schema: Schemas_InvalidArgumentException,
};

const kinesisAnalyticsV2ErrorInvalidRequestException = {
  name: "InvalidRequestException",
  retryable: null,
  schema: Schemas_InvalidRequestException,
};

const kinesisAnalyticsV2ErrorResourceInUseException = {
  name: "ResourceInUseException",
  retryable: null,
  schema: Schemas_ResourceInUseException,
};

const kinesisAnalyticsV2ErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const kinesisAnalyticsV2ErrorConcurrentModificationException = {
  name: "ConcurrentModificationException",
  retryable: null,
  schema: Schemas_ConcurrentModificationException,
};

const kinesisAnalyticsV2ErrorCodeValidationException = {
  name: "CodeValidationException",
  retryable: null,
  schema: Schemas_CodeValidationException,
};

const kinesisAnalyticsV2ErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: Schemas_LimitExceededException,
};

const kinesisAnalyticsV2ErrorTooManyTagsException = {
  name: "TooManyTagsException",
  retryable: null,
  schema: Schemas_TooManyTagsException,
};

const kinesisAnalyticsV2ErrorUnsupportedOperationException = {
  name: "UnsupportedOperationException",
  retryable: null,
  schema: Schemas_UnsupportedOperationException,
};

const kinesisAnalyticsV2ErrorResourceProvisionedThroughputExceededException = {
  name: "ResourceProvisionedThroughputExceededException",
  retryable: null,
  schema: Schemas_ResourceProvisionedThroughputExceededException,
};

const kinesisAnalyticsV2ErrorUnableToDetectSchemaException = {
  name: "UnableToDetectSchemaException",
  retryable: null,
  schema: Schemas_UnableToDetectSchemaException,
};

const kinesisAnalyticsV2ErrorServiceUnavailableException = {
  name: "ServiceUnavailableException",
  retryable: null,
  schema: Schemas_ServiceUnavailableException,
};

const addApplicationCloudWatchLoggingOptionOperation = () =>
  ({
    name: "AddApplicationCloudWatchLoggingOption",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "KinesisAnalytics_20180523.AddApplicationCloudWatchLoggingOption",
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
    output: Schemas_AddApplicationCloudWatchLoggingOptionResponse,
    errors: [
      kinesisAnalyticsV2ErrorInvalidApplicationConfigurationException,
      kinesisAnalyticsV2ErrorInvalidArgumentException,
      kinesisAnalyticsV2ErrorInvalidRequestException,
      kinesisAnalyticsV2ErrorResourceInUseException,
      kinesisAnalyticsV2ErrorResourceNotFoundException,
      kinesisAnalyticsV2ErrorConcurrentModificationException,
    ],
  }) as const;

const addApplicationInputOperation = () =>
  ({
    name: "AddApplicationInput",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "KinesisAnalytics_20180523.AddApplicationInput",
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
    output: Schemas_AddApplicationInputResponse,
    errors: [
      kinesisAnalyticsV2ErrorCodeValidationException,
      kinesisAnalyticsV2ErrorInvalidArgumentException,
      kinesisAnalyticsV2ErrorInvalidRequestException,
      kinesisAnalyticsV2ErrorResourceInUseException,
      kinesisAnalyticsV2ErrorResourceNotFoundException,
      kinesisAnalyticsV2ErrorConcurrentModificationException,
    ],
  }) as const;

const addApplicationInputProcessingConfigurationOperation = () =>
  ({
    name: "AddApplicationInputProcessingConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "KinesisAnalytics_20180523.AddApplicationInputProcessingConfiguration",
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
    output: Schemas_AddApplicationInputProcessingConfigurationResponse,
    errors: [
      kinesisAnalyticsV2ErrorInvalidArgumentException,
      kinesisAnalyticsV2ErrorInvalidRequestException,
      kinesisAnalyticsV2ErrorResourceInUseException,
      kinesisAnalyticsV2ErrorResourceNotFoundException,
      kinesisAnalyticsV2ErrorConcurrentModificationException,
    ],
  }) as const;

const addApplicationOutputOperation = () =>
  ({
    name: "AddApplicationOutput",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "KinesisAnalytics_20180523.AddApplicationOutput",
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
    output: Schemas_AddApplicationOutputResponse,
    errors: [
      kinesisAnalyticsV2ErrorInvalidArgumentException,
      kinesisAnalyticsV2ErrorInvalidRequestException,
      kinesisAnalyticsV2ErrorResourceInUseException,
      kinesisAnalyticsV2ErrorResourceNotFoundException,
      kinesisAnalyticsV2ErrorConcurrentModificationException,
    ],
  }) as const;

const addApplicationReferenceDataSourceOperation = () =>
  ({
    name: "AddApplicationReferenceDataSource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "KinesisAnalytics_20180523.AddApplicationReferenceDataSource",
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
    output: Schemas_AddApplicationReferenceDataSourceResponse,
    errors: [
      kinesisAnalyticsV2ErrorInvalidArgumentException,
      kinesisAnalyticsV2ErrorInvalidRequestException,
      kinesisAnalyticsV2ErrorResourceInUseException,
      kinesisAnalyticsV2ErrorResourceNotFoundException,
      kinesisAnalyticsV2ErrorConcurrentModificationException,
    ],
  }) as const;

const addApplicationVpcConfigurationOperation = () =>
  ({
    name: "AddApplicationVpcConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "KinesisAnalytics_20180523.AddApplicationVpcConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_AddApplicationVpcConfigurationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_AddApplicationVpcConfigurationRequest,
    output: Schemas_AddApplicationVpcConfigurationResponse,
    errors: [
      kinesisAnalyticsV2ErrorInvalidApplicationConfigurationException,
      kinesisAnalyticsV2ErrorInvalidArgumentException,
      kinesisAnalyticsV2ErrorResourceInUseException,
      kinesisAnalyticsV2ErrorResourceNotFoundException,
      kinesisAnalyticsV2ErrorConcurrentModificationException,
    ],
  }) as const;

const createApplicationOperation = () =>
  ({
    name: "CreateApplication",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "KinesisAnalytics_20180523.CreateApplication",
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
      kinesisAnalyticsV2ErrorCodeValidationException,
      kinesisAnalyticsV2ErrorInvalidArgumentException,
      kinesisAnalyticsV2ErrorInvalidRequestException,
      kinesisAnalyticsV2ErrorLimitExceededException,
      kinesisAnalyticsV2ErrorResourceInUseException,
      kinesisAnalyticsV2ErrorTooManyTagsException,
      kinesisAnalyticsV2ErrorUnsupportedOperationException,
      kinesisAnalyticsV2ErrorConcurrentModificationException,
    ],
  }) as const;

const createApplicationPresignedUrlOperation = () =>
  ({
    name: "CreateApplicationPresignedUrl",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "KinesisAnalytics_20180523.CreateApplicationPresignedUrl",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateApplicationPresignedUrlRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateApplicationPresignedUrlRequest,
    output: Schemas_CreateApplicationPresignedUrlResponse,
    errors: [
      kinesisAnalyticsV2ErrorInvalidArgumentException,
      kinesisAnalyticsV2ErrorResourceInUseException,
      kinesisAnalyticsV2ErrorResourceNotFoundException,
    ],
  }) as const;

const createApplicationSnapshotOperation = () =>
  ({
    name: "CreateApplicationSnapshot",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "KinesisAnalytics_20180523.CreateApplicationSnapshot",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateApplicationSnapshotRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateApplicationSnapshotRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      kinesisAnalyticsV2ErrorInvalidApplicationConfigurationException,
      kinesisAnalyticsV2ErrorInvalidArgumentException,
      kinesisAnalyticsV2ErrorInvalidRequestException,
      kinesisAnalyticsV2ErrorLimitExceededException,
      kinesisAnalyticsV2ErrorResourceInUseException,
      kinesisAnalyticsV2ErrorResourceNotFoundException,
      kinesisAnalyticsV2ErrorUnsupportedOperationException,
    ],
  }) as const;

const deleteApplicationOperation = () =>
  ({
    name: "DeleteApplication",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "KinesisAnalytics_20180523.DeleteApplication",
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
      kinesisAnalyticsV2ErrorInvalidApplicationConfigurationException,
      kinesisAnalyticsV2ErrorInvalidArgumentException,
      kinesisAnalyticsV2ErrorInvalidRequestException,
      kinesisAnalyticsV2ErrorResourceInUseException,
      kinesisAnalyticsV2ErrorResourceNotFoundException,
      kinesisAnalyticsV2ErrorConcurrentModificationException,
    ],
  }) as const;

const deleteApplicationCloudWatchLoggingOptionOperation = () =>
  ({
    name: "DeleteApplicationCloudWatchLoggingOption",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "KinesisAnalytics_20180523.DeleteApplicationCloudWatchLoggingOption",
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
    output: Schemas_DeleteApplicationCloudWatchLoggingOptionResponse,
    errors: [
      kinesisAnalyticsV2ErrorInvalidApplicationConfigurationException,
      kinesisAnalyticsV2ErrorInvalidArgumentException,
      kinesisAnalyticsV2ErrorInvalidRequestException,
      kinesisAnalyticsV2ErrorResourceInUseException,
      kinesisAnalyticsV2ErrorResourceNotFoundException,
      kinesisAnalyticsV2ErrorConcurrentModificationException,
    ],
  }) as const;

const deleteApplicationInputProcessingConfigurationOperation = () =>
  ({
    name: "DeleteApplicationInputProcessingConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "KinesisAnalytics_20180523.DeleteApplicationInputProcessingConfiguration",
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
    output: Schemas_DeleteApplicationInputProcessingConfigurationResponse,
    errors: [
      kinesisAnalyticsV2ErrorInvalidArgumentException,
      kinesisAnalyticsV2ErrorInvalidRequestException,
      kinesisAnalyticsV2ErrorResourceInUseException,
      kinesisAnalyticsV2ErrorResourceNotFoundException,
      kinesisAnalyticsV2ErrorConcurrentModificationException,
    ],
  }) as const;

const deleteApplicationOutputOperation = () =>
  ({
    name: "DeleteApplicationOutput",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "KinesisAnalytics_20180523.DeleteApplicationOutput",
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
    output: Schemas_DeleteApplicationOutputResponse,
    errors: [
      kinesisAnalyticsV2ErrorInvalidArgumentException,
      kinesisAnalyticsV2ErrorInvalidRequestException,
      kinesisAnalyticsV2ErrorResourceInUseException,
      kinesisAnalyticsV2ErrorResourceNotFoundException,
      kinesisAnalyticsV2ErrorConcurrentModificationException,
    ],
  }) as const;

const deleteApplicationReferenceDataSourceOperation = () =>
  ({
    name: "DeleteApplicationReferenceDataSource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "KinesisAnalytics_20180523.DeleteApplicationReferenceDataSource",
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
    output: Schemas_DeleteApplicationReferenceDataSourceResponse,
    errors: [
      kinesisAnalyticsV2ErrorInvalidArgumentException,
      kinesisAnalyticsV2ErrorInvalidRequestException,
      kinesisAnalyticsV2ErrorResourceInUseException,
      kinesisAnalyticsV2ErrorResourceNotFoundException,
      kinesisAnalyticsV2ErrorConcurrentModificationException,
    ],
  }) as const;

const deleteApplicationSnapshotOperation = () =>
  ({
    name: "DeleteApplicationSnapshot",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "KinesisAnalytics_20180523.DeleteApplicationSnapshot",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteApplicationSnapshotRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteApplicationSnapshotRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      kinesisAnalyticsV2ErrorInvalidArgumentException,
      kinesisAnalyticsV2ErrorInvalidRequestException,
      kinesisAnalyticsV2ErrorResourceInUseException,
      kinesisAnalyticsV2ErrorResourceNotFoundException,
      kinesisAnalyticsV2ErrorUnsupportedOperationException,
      kinesisAnalyticsV2ErrorConcurrentModificationException,
    ],
  }) as const;

const deleteApplicationVpcConfigurationOperation = () =>
  ({
    name: "DeleteApplicationVpcConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "KinesisAnalytics_20180523.DeleteApplicationVpcConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteApplicationVpcConfigurationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteApplicationVpcConfigurationRequest,
    output: Schemas_DeleteApplicationVpcConfigurationResponse,
    errors: [
      kinesisAnalyticsV2ErrorInvalidApplicationConfigurationException,
      kinesisAnalyticsV2ErrorInvalidArgumentException,
      kinesisAnalyticsV2ErrorResourceInUseException,
      kinesisAnalyticsV2ErrorResourceNotFoundException,
      kinesisAnalyticsV2ErrorConcurrentModificationException,
    ],
  }) as const;

const describeApplicationOperation = () =>
  ({
    name: "DescribeApplication",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "KinesisAnalytics_20180523.DescribeApplication",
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
      kinesisAnalyticsV2ErrorInvalidArgumentException,
      kinesisAnalyticsV2ErrorInvalidRequestException,
      kinesisAnalyticsV2ErrorResourceNotFoundException,
    ],
  }) as const;

const describeApplicationOperationOperation = () =>
  ({
    name: "DescribeApplicationOperation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "KinesisAnalytics_20180523.DescribeApplicationOperation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeApplicationOperationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeApplicationOperationRequest,
    output: Schemas_DescribeApplicationOperationResponse,
    errors: [
      kinesisAnalyticsV2ErrorInvalidArgumentException,
      kinesisAnalyticsV2ErrorResourceNotFoundException,
      kinesisAnalyticsV2ErrorUnsupportedOperationException,
    ],
  }) as const;

const describeApplicationSnapshotOperation = () =>
  ({
    name: "DescribeApplicationSnapshot",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "KinesisAnalytics_20180523.DescribeApplicationSnapshot",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeApplicationSnapshotRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeApplicationSnapshotRequest,
    output: Schemas_DescribeApplicationSnapshotResponse,
    errors: [
      kinesisAnalyticsV2ErrorInvalidArgumentException,
      kinesisAnalyticsV2ErrorResourceNotFoundException,
      kinesisAnalyticsV2ErrorUnsupportedOperationException,
    ],
  }) as const;

const describeApplicationVersionOperation = () =>
  ({
    name: "DescribeApplicationVersion",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "KinesisAnalytics_20180523.DescribeApplicationVersion",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeApplicationVersionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeApplicationVersionRequest,
    output: Schemas_DescribeApplicationVersionResponse,
    errors: [
      kinesisAnalyticsV2ErrorInvalidArgumentException,
      kinesisAnalyticsV2ErrorResourceNotFoundException,
      kinesisAnalyticsV2ErrorUnsupportedOperationException,
    ],
  }) as const;

const discoverInputSchemaOperation = () =>
  ({
    name: "DiscoverInputSchema",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "KinesisAnalytics_20180523.DiscoverInputSchema",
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
      kinesisAnalyticsV2ErrorInvalidArgumentException,
      kinesisAnalyticsV2ErrorInvalidRequestException,
      kinesisAnalyticsV2ErrorResourceProvisionedThroughputExceededException,
      kinesisAnalyticsV2ErrorUnableToDetectSchemaException,
      kinesisAnalyticsV2ErrorUnsupportedOperationException,
      kinesisAnalyticsV2ErrorServiceUnavailableException,
    ],
  }) as const;

const listApplicationOperationsOperation = () =>
  ({
    name: "ListApplicationOperations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "KinesisAnalytics_20180523.ListApplicationOperations",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListApplicationOperationsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListApplicationOperationsRequest,
    output: Schemas_ListApplicationOperationsResponse,
    errors: [
      kinesisAnalyticsV2ErrorInvalidArgumentException,
      kinesisAnalyticsV2ErrorResourceNotFoundException,
      kinesisAnalyticsV2ErrorUnsupportedOperationException,
    ],
  }) as const;

const listApplicationSnapshotsOperation = () =>
  ({
    name: "ListApplicationSnapshots",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "KinesisAnalytics_20180523.ListApplicationSnapshots",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListApplicationSnapshotsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListApplicationSnapshotsRequest,
    output: Schemas_ListApplicationSnapshotsResponse,
    errors: [
      kinesisAnalyticsV2ErrorInvalidArgumentException,
      kinesisAnalyticsV2ErrorUnsupportedOperationException,
    ],
  }) as const;

const listApplicationVersionsOperation = () =>
  ({
    name: "ListApplicationVersions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "KinesisAnalytics_20180523.ListApplicationVersions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListApplicationVersionsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListApplicationVersionsRequest,
    output: Schemas_ListApplicationVersionsResponse,
    errors: [
      kinesisAnalyticsV2ErrorInvalidArgumentException,
      kinesisAnalyticsV2ErrorResourceNotFoundException,
      kinesisAnalyticsV2ErrorUnsupportedOperationException,
    ],
  }) as const;

const listApplicationsOperation = () =>
  ({
    name: "ListApplications",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "KinesisAnalytics_20180523.ListApplications",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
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
    errors: [kinesisAnalyticsV2ErrorInvalidRequestException],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "KinesisAnalytics_20180523.ListTagsForResource",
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
      kinesisAnalyticsV2ErrorInvalidArgumentException,
      kinesisAnalyticsV2ErrorResourceNotFoundException,
      kinesisAnalyticsV2ErrorConcurrentModificationException,
    ],
  }) as const;

const rollbackApplicationOperation = () =>
  ({
    name: "RollbackApplication",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "KinesisAnalytics_20180523.RollbackApplication",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_RollbackApplicationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_RollbackApplicationRequest,
    output: Schemas_RollbackApplicationResponse,
    errors: [
      kinesisAnalyticsV2ErrorInvalidArgumentException,
      kinesisAnalyticsV2ErrorInvalidRequestException,
      kinesisAnalyticsV2ErrorResourceInUseException,
      kinesisAnalyticsV2ErrorResourceNotFoundException,
      kinesisAnalyticsV2ErrorUnsupportedOperationException,
      kinesisAnalyticsV2ErrorConcurrentModificationException,
    ],
  }) as const;

const startApplicationOperation = () =>
  ({
    name: "StartApplication",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "KinesisAnalytics_20180523.StartApplication",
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
    output: Schemas_StartApplicationResponse,
    errors: [
      kinesisAnalyticsV2ErrorInvalidApplicationConfigurationException,
      kinesisAnalyticsV2ErrorInvalidArgumentException,
      kinesisAnalyticsV2ErrorInvalidRequestException,
      kinesisAnalyticsV2ErrorResourceInUseException,
      kinesisAnalyticsV2ErrorResourceNotFoundException,
    ],
  }) as const;

const stopApplicationOperation = () =>
  ({
    name: "StopApplication",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "KinesisAnalytics_20180523.StopApplication",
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
    output: Schemas_StopApplicationResponse,
    errors: [
      kinesisAnalyticsV2ErrorInvalidApplicationConfigurationException,
      kinesisAnalyticsV2ErrorInvalidArgumentException,
      kinesisAnalyticsV2ErrorInvalidRequestException,
      kinesisAnalyticsV2ErrorResourceInUseException,
      kinesisAnalyticsV2ErrorResourceNotFoundException,
      kinesisAnalyticsV2ErrorConcurrentModificationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "KinesisAnalytics_20180523.TagResource",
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
      kinesisAnalyticsV2ErrorInvalidArgumentException,
      kinesisAnalyticsV2ErrorResourceInUseException,
      kinesisAnalyticsV2ErrorResourceNotFoundException,
      kinesisAnalyticsV2ErrorTooManyTagsException,
      kinesisAnalyticsV2ErrorConcurrentModificationException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "KinesisAnalytics_20180523.UntagResource",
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
      kinesisAnalyticsV2ErrorInvalidArgumentException,
      kinesisAnalyticsV2ErrorResourceInUseException,
      kinesisAnalyticsV2ErrorResourceNotFoundException,
      kinesisAnalyticsV2ErrorTooManyTagsException,
      kinesisAnalyticsV2ErrorConcurrentModificationException,
    ],
  }) as const;

const updateApplicationOperation = () =>
  ({
    name: "UpdateApplication",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "KinesisAnalytics_20180523.UpdateApplication",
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
    output: Schemas_UpdateApplicationResponse,
    errors: [
      kinesisAnalyticsV2ErrorCodeValidationException,
      kinesisAnalyticsV2ErrorInvalidApplicationConfigurationException,
      kinesisAnalyticsV2ErrorInvalidArgumentException,
      kinesisAnalyticsV2ErrorInvalidRequestException,
      kinesisAnalyticsV2ErrorLimitExceededException,
      kinesisAnalyticsV2ErrorResourceInUseException,
      kinesisAnalyticsV2ErrorResourceNotFoundException,
      kinesisAnalyticsV2ErrorConcurrentModificationException,
    ],
  }) as const;

const updateApplicationMaintenanceConfigurationOperation = () =>
  ({
    name: "UpdateApplicationMaintenanceConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "KinesisAnalytics_20180523.UpdateApplicationMaintenanceConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateApplicationMaintenanceConfigurationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateApplicationMaintenanceConfigurationRequest,
    output: Schemas_UpdateApplicationMaintenanceConfigurationResponse,
    errors: [
      kinesisAnalyticsV2ErrorInvalidArgumentException,
      kinesisAnalyticsV2ErrorResourceInUseException,
      kinesisAnalyticsV2ErrorResourceNotFoundException,
      kinesisAnalyticsV2ErrorUnsupportedOperationException,
      kinesisAnalyticsV2ErrorConcurrentModificationException,
    ],
  }) as const;

/** Adds an Amazon CloudWatch log stream to monitor application configuration errors. */
export const makeAddApplicationCloudWatchLoggingOption = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsV2Service)(
      addApplicationCloudWatchLoggingOptionOperation(),
    ),
  );

/** Adds a streaming source to your SQL-based Kinesis Data Analytics application. */
export const makeAddApplicationInput = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsV2Service)(
      addApplicationInputOperation(),
    ),
  );

/** Adds an InputProcessingConfiguration to a SQL-based Kinesis Data Analytics application. An input processor pre-processes records on the input stream before the application's SQL code executes. Currently, the only input processor available is Amazon Lambda. */
export const makeAddApplicationInputProcessingConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsV2Service)(
      addApplicationInputProcessingConfigurationOperation(),
    ),
  );

/** Adds an external destination to your SQL-based Kinesis Data Analytics application. */
export const makeAddApplicationOutput = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsV2Service)(
      addApplicationOutputOperation(),
    ),
  );

/** Adds a reference data source to an existing SQL-based Kinesis Data Analytics application. */
export const makeAddApplicationReferenceDataSource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsV2Service)(
      addApplicationReferenceDataSourceOperation(),
    ),
  );

/** Adds a Virtual Private Cloud (VPC) configuration to the application. Applications can use VPCs to store and access resources securely. */
export const makeAddApplicationVpcConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsV2Service)(
      addApplicationVpcConfigurationOperation(),
    ),
  );

/** Creates a Managed Service for Apache Flink application. For information about creating a Managed Service for Apache Flink application, see Creating an Application. */
export const makeCreateApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsV2Service)(createApplicationOperation()),
  );

/** Creates and returns a URL that you can use to connect to an application's extension. */
export const makeCreateApplicationPresignedUrl = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsV2Service)(
      createApplicationPresignedUrlOperation(),
    ),
  );

/** Creates a snapshot of the application's state data. Success means AWS accepted the request. */
export const makeCreateApplicationSnapshot = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsV2Service)(
      createApplicationSnapshotOperation(),
    ),
  );

/** Deletes the specified application. Managed Service for Apache Flink halts application execution and deletes the application. Success means AWS accepted the request. */
export const makeDeleteApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsV2Service)(deleteApplicationOperation()),
  );

/** Deletes an Amazon CloudWatch log stream from an SQL-based Kinesis Data Analytics application. */
export const makeDeleteApplicationCloudWatchLoggingOption = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsV2Service)(
      deleteApplicationCloudWatchLoggingOptionOperation(),
    ),
  );

/** Deletes an InputProcessingConfiguration from an input. */
export const makeDeleteApplicationInputProcessingConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsV2Service)(
      deleteApplicationInputProcessingConfigurationOperation(),
    ),
  );

/** Deletes the output destination configuration from your SQL-based Kinesis Data Analytics application's configuration. Kinesis Data Analytics will no longer write data from the corresponding in-application stream to the external output destination. */
export const makeDeleteApplicationOutput = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsV2Service)(
      deleteApplicationOutputOperation(),
    ),
  );

/** Deletes a reference data source configuration from the specified SQL-based Kinesis Data Analytics application's configuration. */
export const makeDeleteApplicationReferenceDataSource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsV2Service)(
      deleteApplicationReferenceDataSourceOperation(),
    ),
  );

/** Deletes a snapshot of application state. Success means AWS accepted the request. */
export const makeDeleteApplicationSnapshot = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsV2Service)(
      deleteApplicationSnapshotOperation(),
    ),
  );

/** Removes a VPC configuration from a Managed Service for Apache Flink application. */
export const makeDeleteApplicationVpcConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsV2Service)(
      deleteApplicationVpcConfigurationOperation(),
    ),
  );

/** Returns information about a specific Managed Service for Apache Flink application. */
export const makeDescribeApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsV2Service)(
      describeApplicationOperation(),
    ),
  );

/** Provides a detailed description of a specified application operation. To see a list of all the operations of an application, invoke the ListApplicationOperations operation. */
export const makeDescribeApplicationOperation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsV2Service)(
      describeApplicationOperationOperation(),
    ),
  );

/** Returns information about a snapshot of application state data. */
export const makeDescribeApplicationSnapshot = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsV2Service)(
      describeApplicationSnapshotOperation(),
    ),
  );

/** Provides a detailed description of a specified version of the application. To see a list of all the versions of an application, invoke the ListApplicationVersions operation. */
export const makeDescribeApplicationVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsV2Service)(
      describeApplicationVersionOperation(),
    ),
  );

/** Infers a schema for a SQL-based Kinesis Data Analytics application by evaluating sample records on the specified streaming source (Kinesis data stream or Kinesis Data Firehose delivery stream) or Amazon S3 object. In the response, the operation returns the inferred schema and also the sample records that the operation used to infer the schema. */
export const makeDiscoverInputSchema = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsV2Service)(
      discoverInputSchemaOperation(),
    ),
  );

/** Lists all the operations performed for the specified application such as UpdateApplication, StartApplication etc. The response also includes a summary of the operation. This call returns one page. Use listApplicationOperationsPages to read subsequent pages. */
export const makeListApplicationOperations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsV2Service)(
      listApplicationOperationsOperation(),
    ),
  );

/** Lists information about the current application snapshots. This call returns one page. Use listApplicationSnapshotsPages to read subsequent pages. */
export const makeListApplicationSnapshots = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsV2Service)(
      listApplicationSnapshotsOperation(),
    ),
  );

/** Lists all the versions for the specified application, including versions that were rolled back. The response also includes a summary of the configuration associated with each version. This call returns one page. Use listApplicationVersionsPages to read subsequent pages. */
export const makeListApplicationVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsV2Service)(
      listApplicationVersionsOperation(),
    ),
  );

/** Returns a list of Managed Service for Apache Flink applications in your account. For each application, the response includes the application name, Amazon Resource Name (ARN), and status. This call returns one page. Use listApplicationsPages to read subsequent pages. */
export const makeListApplications = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsV2Service)(listApplicationsOperation()),
  );

/** Retrieves the list of key-value tags assigned to the application. For more information, see Using Tagging. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsV2Service)(
      listTagsForResourceOperation(),
    ),
  );

/** Reverts the application to the previous running version. You can roll back an application if you suspect it is stuck in a transient status or in the running status. */
export const makeRollbackApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsV2Service)(
      rollbackApplicationOperation(),
    ),
  );

/** Starts the specified Managed Service for Apache Flink application. After creating an application, you must exclusively call this operation to start your application. */
export const makeStartApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsV2Service)(startApplicationOperation()),
  );

/** Stops the application from processing data. You can stop an application only if it is in the running status, unless you set the Force parameter to true. */
export const makeStopApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsV2Service)(stopApplicationOperation()),
  );

/** Adds one or more key-value tags to a Managed Service for Apache Flink application. Note that the maximum number of application tags includes system tags. The maximum number of user-defined application tags is 50. For more information, see Using Tagging. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsV2Service)(tagResourceOperation()),
  );

/** Removes one or more tags from a Managed Service for Apache Flink application. For more information, see Using Tagging. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsV2Service)(untagResourceOperation()),
  );

/** Updates an existing Managed Service for Apache Flink application. Using this operation, you can update application code, input configuration, and output configuration. */
export const makeUpdateApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsV2Service)(updateApplicationOperation()),
  );

/** Updates the maintenance configuration of the Managed Service for Apache Flink application. */
export const makeUpdateApplicationMaintenanceConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsV2Service)(
      updateApplicationMaintenanceConfigurationOperation(),
    ),
  );

/** The makeKinesisAnalyticsV2Client Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeKinesisAnalyticsV2Client = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(kinesisAnalyticsV2Service);
    const bindOperationPages = aws.bindOperationPages(
      kinesisAnalyticsV2Service,
    );
    const listApplicationOperationsOperationDefinition =
      listApplicationOperationsOperation();
    const listApplicationSnapshotsOperationDefinition =
      listApplicationSnapshotsOperation();
    const listApplicationVersionsOperationDefinition =
      listApplicationVersionsOperation();
    const listApplicationsOperationDefinition = listApplicationsOperation();
    return {
      /** Adds an Amazon CloudWatch log stream to monitor application configuration errors. */
      addApplicationCloudWatchLoggingOption: bindOperation(
        addApplicationCloudWatchLoggingOptionOperation(),
      ),
      /** Adds a streaming source to your SQL-based Kinesis Data Analytics application. */
      addApplicationInput: bindOperation(addApplicationInputOperation()),
      /** Adds an InputProcessingConfiguration to a SQL-based Kinesis Data Analytics application. An input processor pre-processes records on the input stream before the application's SQL code executes. Currently, the only input processor available is Amazon Lambda. */
      addApplicationInputProcessingConfiguration: bindOperation(
        addApplicationInputProcessingConfigurationOperation(),
      ),
      /** Adds an external destination to your SQL-based Kinesis Data Analytics application. */
      addApplicationOutput: bindOperation(addApplicationOutputOperation()),
      /** Adds a reference data source to an existing SQL-based Kinesis Data Analytics application. */
      addApplicationReferenceDataSource: bindOperation(
        addApplicationReferenceDataSourceOperation(),
      ),
      /** Adds a Virtual Private Cloud (VPC) configuration to the application. Applications can use VPCs to store and access resources securely. */
      addApplicationVpcConfiguration: bindOperation(
        addApplicationVpcConfigurationOperation(),
      ),
      /** Creates a Managed Service for Apache Flink application. For information about creating a Managed Service for Apache Flink application, see Creating an Application. */
      createApplication: bindOperation(createApplicationOperation()),
      /** Creates and returns a URL that you can use to connect to an application's extension. */
      createApplicationPresignedUrl: bindOperation(
        createApplicationPresignedUrlOperation(),
      ),
      /** Creates a snapshot of the application's state data. Success means AWS accepted the request. */
      createApplicationSnapshot: bindOperation(
        createApplicationSnapshotOperation(),
      ),
      /** Deletes the specified application. Managed Service for Apache Flink halts application execution and deletes the application. Success means AWS accepted the request. */
      deleteApplication: bindOperation(deleteApplicationOperation()),
      /** Deletes an Amazon CloudWatch log stream from an SQL-based Kinesis Data Analytics application. */
      deleteApplicationCloudWatchLoggingOption: bindOperation(
        deleteApplicationCloudWatchLoggingOptionOperation(),
      ),
      /** Deletes an InputProcessingConfiguration from an input. */
      deleteApplicationInputProcessingConfiguration: bindOperation(
        deleteApplicationInputProcessingConfigurationOperation(),
      ),
      /** Deletes the output destination configuration from your SQL-based Kinesis Data Analytics application's configuration. Kinesis Data Analytics will no longer write data from the corresponding in-application stream to the external output destination. */
      deleteApplicationOutput: bindOperation(
        deleteApplicationOutputOperation(),
      ),
      /** Deletes a reference data source configuration from the specified SQL-based Kinesis Data Analytics application's configuration. */
      deleteApplicationReferenceDataSource: bindOperation(
        deleteApplicationReferenceDataSourceOperation(),
      ),
      /** Deletes a snapshot of application state. Success means AWS accepted the request. */
      deleteApplicationSnapshot: bindOperation(
        deleteApplicationSnapshotOperation(),
      ),
      /** Removes a VPC configuration from a Managed Service for Apache Flink application. */
      deleteApplicationVpcConfiguration: bindOperation(
        deleteApplicationVpcConfigurationOperation(),
      ),
      /** Returns information about a specific Managed Service for Apache Flink application. */
      describeApplication: bindOperation(describeApplicationOperation()),
      /** Provides a detailed description of a specified application operation. To see a list of all the operations of an application, invoke the ListApplicationOperations operation. */
      describeApplicationOperation: bindOperation(
        describeApplicationOperationOperation(),
      ),
      /** Returns information about a snapshot of application state data. */
      describeApplicationSnapshot: bindOperation(
        describeApplicationSnapshotOperation(),
      ),
      /** Provides a detailed description of a specified version of the application. To see a list of all the versions of an application, invoke the ListApplicationVersions operation. */
      describeApplicationVersion: bindOperation(
        describeApplicationVersionOperation(),
      ),
      /** Infers a schema for a SQL-based Kinesis Data Analytics application by evaluating sample records on the specified streaming source (Kinesis data stream or Kinesis Data Firehose delivery stream) or Amazon S3 object. In the response, the operation returns the inferred schema and also the sample records that the operation used to infer the schema. */
      discoverInputSchema: bindOperation(discoverInputSchemaOperation()),
      /** Lists all the operations performed for the specified application such as UpdateApplication, StartApplication etc. The response also includes a summary of the operation. This call returns one page. Use listApplicationOperationsPages to read subsequent pages. */
      listApplicationOperations: bindOperation(
        listApplicationOperationsOperationDefinition,
      ),
      /** Lists information about the current application snapshots. This call returns one page. Use listApplicationSnapshotsPages to read subsequent pages. */
      listApplicationSnapshots: bindOperation(
        listApplicationSnapshotsOperationDefinition,
      ),
      /** Lists all the versions for the specified application, including versions that were rolled back. The response also includes a summary of the configuration associated with each version. This call returns one page. Use listApplicationVersionsPages to read subsequent pages. */
      listApplicationVersions: bindOperation(
        listApplicationVersionsOperationDefinition,
      ),
      /** Returns a list of Managed Service for Apache Flink applications in your account. For each application, the response includes the application name, Amazon Resource Name (ARN), and status. This call returns one page. Use listApplicationsPages to read subsequent pages. */
      listApplications: bindOperation(listApplicationsOperationDefinition),
      /** Retrieves the list of key-value tags assigned to the application. For more information, see Using Tagging. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Reverts the application to the previous running version. You can roll back an application if you suspect it is stuck in a transient status or in the running status. */
      rollbackApplication: bindOperation(rollbackApplicationOperation()),
      /** Starts the specified Managed Service for Apache Flink application. After creating an application, you must exclusively call this operation to start your application. */
      startApplication: bindOperation(startApplicationOperation()),
      /** Stops the application from processing data. You can stop an application only if it is in the running status, unless you set the Force parameter to true. */
      stopApplication: bindOperation(stopApplicationOperation()),
      /** Adds one or more key-value tags to a Managed Service for Apache Flink application. Note that the maximum number of application tags includes system tags. The maximum number of user-defined application tags is 50. For more information, see Using Tagging. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes one or more tags from a Managed Service for Apache Flink application. For more information, see Using Tagging. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates an existing Managed Service for Apache Flink application. Using this operation, you can update application code, input configuration, and output configuration. */
      updateApplication: bindOperation(updateApplicationOperation()),
      /** Updates the maintenance configuration of the Managed Service for Apache Flink application. */
      updateApplicationMaintenanceConfiguration: bindOperation(
        updateApplicationMaintenanceConfigurationOperation(),
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listApplicationOperationsPages: bindOperationPages(
        listApplicationOperationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listApplicationSnapshotsPages: bindOperationPages(
        listApplicationSnapshotsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listApplicationVersionsPages: bindOperationPages(
        listApplicationVersionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listApplicationsPages: bindOperationPages(
        listApplicationsOperationDefinition,
      ),
    };
  },
);
