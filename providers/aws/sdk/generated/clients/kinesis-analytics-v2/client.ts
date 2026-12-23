import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { asJson } from "effect/http-api/HttpApiSchema";
import {
  AddApplicationCloudWatchLoggingOptionRequest,
  AddApplicationCloudWatchLoggingOptionResponse,
  AddApplicationInputProcessingConfigurationRequest,
  AddApplicationInputProcessingConfigurationResponse,
  AddApplicationInputRequest,
  AddApplicationInputResponse,
  AddApplicationOutputRequest,
  AddApplicationOutputResponse,
  AddApplicationReferenceDataSourceRequest,
  AddApplicationReferenceDataSourceResponse,
  AddApplicationVpcConfigurationRequest,
  AddApplicationVpcConfigurationResponse,
  CodeValidationException,
  ConcurrentModificationException,
  CreateApplicationPresignedUrlRequest,
  CreateApplicationPresignedUrlResponse,
  CreateApplicationRequest,
  CreateApplicationResponse,
  CreateApplicationSnapshotRequest,
  CreateSnapshotRequest,
  CreateSnapshotResponse,
  DeleteApplicationCloudWatchLoggingOptionRequest,
  DeleteApplicationCloudWatchLoggingOptionResponse,
  DeleteApplicationInputProcessingConfigurationRequest,
  DeleteApplicationInputProcessingConfigurationResponse,
  DeleteApplicationOutputRequest,
  DeleteApplicationOutputResponse,
  DeleteApplicationReferenceDataSourceRequest,
  DeleteApplicationReferenceDataSourceResponse,
  DeleteApplicationRequest,
  DeleteApplicationSnapshotRequest,
  DeleteApplicationVpcConfigurationRequest,
  DeleteApplicationVpcConfigurationResponse,
  DeleteSnapshotRequest,
  DeleteSnapshotResponse,
  DescribeApplicationOperationRequest,
  DescribeApplicationOperationResponse,
  DescribeApplicationRequest,
  DescribeApplicationResponse,
  DescribeApplicationSnapshotRequest,
  DescribeApplicationSnapshotResponse,
  DescribeApplicationVersionRequest,
  DescribeApplicationVersionResponse,
  DescribeSnapshotOperationRequest,
  DescribeSnapshotOperationResponse,
  DescribeSnapshotRequest,
  DescribeSnapshotResponse,
  DiscoverInputSchemaRequest,
  DiscoverInputSchemaResponse,
  ExportSnapshotRequest,
  ExportSnapshotResponse,
  ImportSnapshotRequest,
  ImportSnapshotResponse,
  InvalidApplicationConfigurationException,
  InvalidArgumentException,
  InvalidRequestException,
  LimitExceededException,
  ListApplicationOperationsRequest,
  ListApplicationOperationsResponse,
  ListApplicationSnapshotsRequest,
  ListApplicationSnapshotsResponse,
  ListApplicationsRequest,
  ListApplicationsResponse,
  ListApplicationVersionsRequest,
  ListApplicationVersionsResponse,
  ListSnapshotOperationsRequest,
  ListSnapshotOperationsResponse,
  ListSnapshotsRequest,
  ListSnapshotsResponse,
  ListTagsForResourceRequest,
  ListTagsForResourceResponse,
  ResourceInUseException,
  ResourceNotFoundException,
  ResourceProvisionedThroughputExceededException,
  RollbackApplicationRequest,
  RollbackApplicationResponse,
  ServiceUnavailableException,
  StartApplicationRequest,
  StartApplicationResponse,
  StopApplicationRequest,
  StopApplicationResponse,
  TagResourceRequest,
  TooManyTagsException,
  UnableToDetectSchemaException,
  UnsupportedOperationException,
  UntagResourceRequest,
  UpdateApplicationMaintenanceConfigurationRequest,
  UpdateApplicationMaintenanceConfigurationResponse,
  UpdateApplicationRequest,
  UpdateApplicationResponse,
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
  schema: InvalidApplicationConfigurationException,
};

const kinesisAnalyticsV2ErrorInvalidArgumentException = {
  name: "InvalidArgumentException",
  retryable: null,
  schema: InvalidArgumentException,
};

const kinesisAnalyticsV2ErrorInvalidRequestException = {
  name: "InvalidRequestException",
  retryable: null,
  schema: InvalidRequestException,
};

const kinesisAnalyticsV2ErrorResourceInUseException = {
  name: "ResourceInUseException",
  retryable: null,
  schema: ResourceInUseException,
};

const kinesisAnalyticsV2ErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const kinesisAnalyticsV2ErrorConcurrentModificationException = {
  name: "ConcurrentModificationException",
  retryable: null,
  schema: ConcurrentModificationException,
};

const kinesisAnalyticsV2ErrorCodeValidationException = {
  name: "CodeValidationException",
  retryable: null,
  schema: CodeValidationException,
};

const kinesisAnalyticsV2ErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: LimitExceededException,
};

const kinesisAnalyticsV2ErrorTooManyTagsException = {
  name: "TooManyTagsException",
  retryable: null,
  schema: TooManyTagsException,
};

const kinesisAnalyticsV2ErrorUnsupportedOperationException = {
  name: "UnsupportedOperationException",
  retryable: null,
  schema: UnsupportedOperationException,
};

const kinesisAnalyticsV2ErrorResourceProvisionedThroughputExceededException = {
  name: "ResourceProvisionedThroughputExceededException",
  retryable: null,
  schema: ResourceProvisionedThroughputExceededException,
};

const kinesisAnalyticsV2ErrorUnableToDetectSchemaException = {
  name: "UnableToDetectSchemaException",
  retryable: null,
  schema: UnableToDetectSchemaException,
};

const kinesisAnalyticsV2ErrorServiceUnavailableException = {
  name: "ServiceUnavailableException",
  retryable: null,
  schema: ServiceUnavailableException,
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
      payload: AddApplicationCloudWatchLoggingOptionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AddApplicationCloudWatchLoggingOptionRequest,
    output: AddApplicationCloudWatchLoggingOptionResponse,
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
      payload: AddApplicationInputRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AddApplicationInputRequest,
    output: AddApplicationInputResponse,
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
      payload: AddApplicationInputProcessingConfigurationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AddApplicationInputProcessingConfigurationRequest,
    output: AddApplicationInputProcessingConfigurationResponse,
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
      payload: AddApplicationOutputRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AddApplicationOutputRequest,
    output: AddApplicationOutputResponse,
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
      payload: AddApplicationReferenceDataSourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AddApplicationReferenceDataSourceRequest,
    output: AddApplicationReferenceDataSourceResponse,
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
      payload: AddApplicationVpcConfigurationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AddApplicationVpcConfigurationRequest,
    output: AddApplicationVpcConfigurationResponse,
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
      payload: CreateApplicationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateApplicationRequest,
    output: CreateApplicationResponse,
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
      payload: CreateApplicationPresignedUrlRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateApplicationPresignedUrlRequest,
    output: CreateApplicationPresignedUrlResponse,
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
      payload: CreateApplicationSnapshotRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateApplicationSnapshotRequest,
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

const createSnapshotOperation = () =>
  ({
    name: "CreateSnapshot",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "KinesisAnalytics_20180523.CreateSnapshot",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateSnapshotRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateSnapshotRequest,
    output: CreateSnapshotResponse,
    errors: [
      kinesisAnalyticsV2ErrorInvalidApplicationConfigurationException,
      kinesisAnalyticsV2ErrorInvalidArgumentException,
      kinesisAnalyticsV2ErrorLimitExceededException,
      kinesisAnalyticsV2ErrorResourceInUseException,
      kinesisAnalyticsV2ErrorTooManyTagsException,
      kinesisAnalyticsV2ErrorUnsupportedOperationException,
      kinesisAnalyticsV2ErrorConcurrentModificationException,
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
      payload: DeleteApplicationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteApplicationRequest,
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
      payload: DeleteApplicationCloudWatchLoggingOptionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteApplicationCloudWatchLoggingOptionRequest,
    output: DeleteApplicationCloudWatchLoggingOptionResponse,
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
      payload: DeleteApplicationInputProcessingConfigurationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteApplicationInputProcessingConfigurationRequest,
    output: DeleteApplicationInputProcessingConfigurationResponse,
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
      payload: DeleteApplicationOutputRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteApplicationOutputRequest,
    output: DeleteApplicationOutputResponse,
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
      payload: DeleteApplicationReferenceDataSourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteApplicationReferenceDataSourceRequest,
    output: DeleteApplicationReferenceDataSourceResponse,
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
      payload: DeleteApplicationSnapshotRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteApplicationSnapshotRequest,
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
      payload: DeleteApplicationVpcConfigurationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteApplicationVpcConfigurationRequest,
    output: DeleteApplicationVpcConfigurationResponse,
    errors: [
      kinesisAnalyticsV2ErrorInvalidApplicationConfigurationException,
      kinesisAnalyticsV2ErrorInvalidArgumentException,
      kinesisAnalyticsV2ErrorResourceInUseException,
      kinesisAnalyticsV2ErrorResourceNotFoundException,
      kinesisAnalyticsV2ErrorConcurrentModificationException,
    ],
  }) as const;

const deleteSnapshotOperation = () =>
  ({
    name: "DeleteSnapshot",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "KinesisAnalytics_20180523.DeleteSnapshot",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteSnapshotRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteSnapshotRequest,
    output: DeleteSnapshotResponse,
    errors: [
      kinesisAnalyticsV2ErrorInvalidArgumentException,
      kinesisAnalyticsV2ErrorResourceInUseException,
      kinesisAnalyticsV2ErrorResourceNotFoundException,
      kinesisAnalyticsV2ErrorUnsupportedOperationException,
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
      payload: DescribeApplicationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeApplicationRequest,
    output: DescribeApplicationResponse,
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
      payload: DescribeApplicationOperationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeApplicationOperationRequest,
    output: DescribeApplicationOperationResponse,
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
      payload: DescribeApplicationSnapshotRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeApplicationSnapshotRequest,
    output: DescribeApplicationSnapshotResponse,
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
      payload: DescribeApplicationVersionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeApplicationVersionRequest,
    output: DescribeApplicationVersionResponse,
    errors: [
      kinesisAnalyticsV2ErrorInvalidArgumentException,
      kinesisAnalyticsV2ErrorResourceNotFoundException,
      kinesisAnalyticsV2ErrorUnsupportedOperationException,
    ],
  }) as const;

const describeSnapshotOperation = () =>
  ({
    name: "DescribeSnapshot",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "KinesisAnalytics_20180523.DescribeSnapshot",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeSnapshotRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeSnapshotRequest,
    output: DescribeSnapshotResponse,
    errors: [
      kinesisAnalyticsV2ErrorInvalidArgumentException,
      kinesisAnalyticsV2ErrorResourceNotFoundException,
      kinesisAnalyticsV2ErrorUnsupportedOperationException,
    ],
  }) as const;

const describeSnapshotOperationOperation = () =>
  ({
    name: "DescribeSnapshotOperation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "KinesisAnalytics_20180523.DescribeSnapshotOperation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeSnapshotOperationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeSnapshotOperationRequest,
    output: DescribeSnapshotOperationResponse,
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
      payload: DiscoverInputSchemaRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DiscoverInputSchemaRequest,
    output: DiscoverInputSchemaResponse,
    errors: [
      kinesisAnalyticsV2ErrorInvalidArgumentException,
      kinesisAnalyticsV2ErrorInvalidRequestException,
      kinesisAnalyticsV2ErrorResourceProvisionedThroughputExceededException,
      kinesisAnalyticsV2ErrorUnableToDetectSchemaException,
      kinesisAnalyticsV2ErrorUnsupportedOperationException,
      kinesisAnalyticsV2ErrorServiceUnavailableException,
    ],
  }) as const;

const exportSnapshotOperation = () =>
  ({
    name: "ExportSnapshot",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "KinesisAnalytics_20180523.ExportSnapshot",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: ExportSnapshotRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ExportSnapshotRequest,
    output: ExportSnapshotResponse,
    errors: [
      kinesisAnalyticsV2ErrorInvalidArgumentException,
      kinesisAnalyticsV2ErrorLimitExceededException,
      kinesisAnalyticsV2ErrorResourceInUseException,
      kinesisAnalyticsV2ErrorResourceNotFoundException,
      kinesisAnalyticsV2ErrorUnsupportedOperationException,
      kinesisAnalyticsV2ErrorConcurrentModificationException,
    ],
  }) as const;

const importSnapshotOperation = () =>
  ({
    name: "ImportSnapshot",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "KinesisAnalytics_20180523.ImportSnapshot",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: ImportSnapshotRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ImportSnapshotRequest,
    output: ImportSnapshotResponse,
    errors: [
      kinesisAnalyticsV2ErrorInvalidArgumentException,
      kinesisAnalyticsV2ErrorLimitExceededException,
      kinesisAnalyticsV2ErrorResourceInUseException,
      kinesisAnalyticsV2ErrorTooManyTagsException,
      kinesisAnalyticsV2ErrorUnsupportedOperationException,
      kinesisAnalyticsV2ErrorConcurrentModificationException,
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
      payload: ListApplicationOperationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListApplicationOperationsRequest,
    output: ListApplicationOperationsResponse,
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
      payload: ListApplicationSnapshotsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListApplicationSnapshotsRequest,
    output: ListApplicationSnapshotsResponse,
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
      payload: ListApplicationVersionsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListApplicationVersionsRequest,
    output: ListApplicationVersionsResponse,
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
      payload: ListApplicationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListApplicationsRequest,
    output: ListApplicationsResponse,
    errors: [kinesisAnalyticsV2ErrorInvalidRequestException],
  }) as const;

const listSnapshotOperationsOperation = () =>
  ({
    name: "ListSnapshotOperations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "KinesisAnalytics_20180523.ListSnapshotOperations",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListSnapshotOperationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListSnapshotOperationsRequest,
    output: ListSnapshotOperationsResponse,
    errors: [
      kinesisAnalyticsV2ErrorInvalidArgumentException,
      kinesisAnalyticsV2ErrorResourceNotFoundException,
      kinesisAnalyticsV2ErrorUnsupportedOperationException,
    ],
  }) as const;

const listSnapshotsOperation = () =>
  ({
    name: "ListSnapshots",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "KinesisAnalytics_20180523.ListSnapshots",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListSnapshotsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListSnapshotsRequest,
    output: ListSnapshotsResponse,
    errors: [
      kinesisAnalyticsV2ErrorInvalidArgumentException,
      kinesisAnalyticsV2ErrorUnsupportedOperationException,
    ],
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
      payload: ListTagsForResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponse,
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
      payload: RollbackApplicationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: RollbackApplicationRequest,
    output: RollbackApplicationResponse,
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
      payload: StartApplicationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StartApplicationRequest,
    output: StartApplicationResponse,
    errors: [
      kinesisAnalyticsV2ErrorInvalidApplicationConfigurationException,
      kinesisAnalyticsV2ErrorInvalidArgumentException,
      kinesisAnalyticsV2ErrorInvalidRequestException,
      kinesisAnalyticsV2ErrorResourceInUseException,
      kinesisAnalyticsV2ErrorResourceNotFoundException,
      kinesisAnalyticsV2ErrorUnsupportedOperationException,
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
      payload: StopApplicationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StopApplicationRequest,
    output: StopApplicationResponse,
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
      payload: TagResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: TagResourceRequest,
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
      payload: UntagResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UntagResourceRequest,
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
      payload: UpdateApplicationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateApplicationRequest,
    output: UpdateApplicationResponse,
    errors: [
      kinesisAnalyticsV2ErrorCodeValidationException,
      kinesisAnalyticsV2ErrorInvalidApplicationConfigurationException,
      kinesisAnalyticsV2ErrorInvalidArgumentException,
      kinesisAnalyticsV2ErrorInvalidRequestException,
      kinesisAnalyticsV2ErrorLimitExceededException,
      kinesisAnalyticsV2ErrorResourceInUseException,
      kinesisAnalyticsV2ErrorResourceNotFoundException,
      kinesisAnalyticsV2ErrorUnsupportedOperationException,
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
      payload: UpdateApplicationMaintenanceConfigurationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateApplicationMaintenanceConfigurationRequest,
    output: UpdateApplicationMaintenanceConfigurationResponse,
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
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsV2Service)(
      addApplicationCloudWatchLoggingOptionOperation(),
    ),
  );

/** Adds a streaming source to your SQL-based Kinesis Data Analytics application. */
export const makeAddApplicationInput = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsV2Service)(
      addApplicationInputOperation(),
    ),
  );

/** Adds an InputProcessingConfiguration to a SQL-based Kinesis Data Analytics application. An input processor pre-processes records on the input stream before the application's SQL code executes. Currently, the only input processor available is Amazon Lambda. */
export const makeAddApplicationInputProcessingConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsV2Service)(
      addApplicationInputProcessingConfigurationOperation(),
    ),
  );

/** Adds an external destination to your SQL-based Kinesis Data Analytics application. */
export const makeAddApplicationOutput = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsV2Service)(
      addApplicationOutputOperation(),
    ),
  );

/** Adds a reference data source to an existing SQL-based Kinesis Data Analytics application. */
export const makeAddApplicationReferenceDataSource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsV2Service)(
      addApplicationReferenceDataSourceOperation(),
    ),
  );

/** Adds a Virtual Private Cloud (VPC) configuration to the application. Applications can use VPCs to store and access resources securely. */
export const makeAddApplicationVpcConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsV2Service)(
      addApplicationVpcConfigurationOperation(),
    ),
  );

/** Creates a Managed Service for Apache Flink application. For information about creating a Managed Service for Apache Flink application, see Creating an Application. */
export const makeCreateApplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsV2Service)(createApplicationOperation()),
  );

/** Creates and returns a URL that you can use to connect to an application's extension. */
export const makeCreateApplicationPresignedUrl = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsV2Service)(
      createApplicationPresignedUrlOperation(),
    ),
  );

/** Creates a snapshot of the application's state data. Success means AWS accepted the request. */
export const makeCreateApplicationSnapshot = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsV2Service)(
      createApplicationSnapshotOperation(),
    ),
  );

/** Creates an enhanced snapshot of the state data of a running Managed Service for Apache Flink application. The application must be in the RUNNING status, use Apache Flink version 1.20 or later, and use the ENHANCED_SNAPSHOTS snapshot mode. */
export const makeCreateSnapshot = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsV2Service)(createSnapshotOperation()),
  );

/** Deletes the specified application. Managed Service for Apache Flink halts application execution and deletes the application. Success means AWS accepted the request. */
export const makeDeleteApplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsV2Service)(deleteApplicationOperation()),
  );

/** Deletes an Amazon CloudWatch log stream from an SQL-based Kinesis Data Analytics application. */
export const makeDeleteApplicationCloudWatchLoggingOption = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsV2Service)(
      deleteApplicationCloudWatchLoggingOptionOperation(),
    ),
  );

/** Deletes an InputProcessingConfiguration from an input. */
export const makeDeleteApplicationInputProcessingConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsV2Service)(
      deleteApplicationInputProcessingConfigurationOperation(),
    ),
  );

/** Deletes the output destination configuration from your SQL-based Kinesis Data Analytics application's configuration. Kinesis Data Analytics will no longer write data from the corresponding in-application stream to the external output destination. */
export const makeDeleteApplicationOutput = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsV2Service)(
      deleteApplicationOutputOperation(),
    ),
  );

/** Deletes a reference data source configuration from the specified SQL-based Kinesis Data Analytics application's configuration. */
export const makeDeleteApplicationReferenceDataSource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsV2Service)(
      deleteApplicationReferenceDataSourceOperation(),
    ),
  );

/** Deletes a snapshot of application state. Success means AWS accepted the request. */
export const makeDeleteApplicationSnapshot = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsV2Service)(
      deleteApplicationSnapshotOperation(),
    ),
  );

/** Removes a VPC configuration from a Managed Service for Apache Flink application. */
export const makeDeleteApplicationVpcConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsV2Service)(
      deleteApplicationVpcConfigurationOperation(),
    ),
  );

/** Deletes an enhanced snapshot. Snapshots are not scoped to an application, so you can delete a snapshot independently of the application that it was created from. */
export const makeDeleteSnapshot = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsV2Service)(deleteSnapshotOperation()),
  );

/** Returns information about a specific Managed Service for Apache Flink application. */
export const makeDescribeApplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsV2Service)(
      describeApplicationOperation(),
    ),
  );

/** Provides a detailed description of a specified application operation. To see a list of all the operations of an application, invoke the ListApplicationOperations operation. */
export const makeDescribeApplicationOperation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsV2Service)(
      describeApplicationOperationOperation(),
    ),
  );

/** Returns information about a snapshot of application state data. */
export const makeDescribeApplicationSnapshot = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsV2Service)(
      describeApplicationSnapshotOperation(),
    ),
  );

/** Provides a detailed description of a specified version of the application. To see a list of all the versions of an application, invoke the ListApplicationVersions operation. */
export const makeDescribeApplicationVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsV2Service)(
      describeApplicationVersionOperation(),
    ),
  );

/** Returns information about an enhanced snapshot. To see a list of the snapshots in your account, use ListSnapshots. */
export const makeDescribeSnapshot = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsV2Service)(describeSnapshotOperation()),
  );

/** Provides a detailed description of a specified operation that was performed on an enhanced snapshot. To see a list of the operations of a snapshot, use ListSnapshotOperations. */
export const makeDescribeSnapshotOperation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsV2Service)(
      describeSnapshotOperationOperation(),
    ),
  );

/** Infers a schema for a SQL-based Kinesis Data Analytics application by evaluating sample records on the specified streaming source (Kinesis data stream or Kinesis Data Firehose delivery stream) or Amazon S3 object. In the response, the operation returns the inferred schema and also the sample records that the operation used to infer the schema. */
export const makeDiscoverInputSchema = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsV2Service)(
      discoverInputSchemaOperation(),
    ),
  );

/** Exports the data of an enhanced snapshot to an Amazon S3 location. Managed Service for Apache Flink assumes the IAM role that you specify in ExportDestinationConfiguration to write the snapshot data. The snapshot must be in the READY status. */
export const makeExportSnapshot = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsV2Service)(exportSnapshotOperation()),
  );

/** Imports an Apache Flink savepoint from an Amazon S3 location as an enhanced snapshot. Managed Service for Apache Flink assumes the IAM role that you specify in ImportSourceConfiguration to read the savepoint data. */
export const makeImportSnapshot = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsV2Service)(importSnapshotOperation()),
  );

/** Lists all the operations performed for the specified application such as UpdateApplication, StartApplication etc. The response also includes a summary of the operation. This call returns one page. Use listApplicationOperationsPages to read subsequent pages. */
export const makeListApplicationOperations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsV2Service)(
      listApplicationOperationsOperation(),
    ),
  );

/** Lists information about the current application snapshots. This call returns one page. Use listApplicationSnapshotsPages to read subsequent pages. */
export const makeListApplicationSnapshots = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsV2Service)(
      listApplicationSnapshotsOperation(),
    ),
  );

/** Lists all the versions for the specified application, including versions that were rolled back. The response also includes a summary of the configuration associated with each version. This call returns one page. Use listApplicationVersionsPages to read subsequent pages. */
export const makeListApplicationVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsV2Service)(
      listApplicationVersionsOperation(),
    ),
  );

/** Returns a list of Managed Service for Apache Flink applications in your account. For each application, the response includes the application name, Amazon Resource Name (ARN), and status. This call returns one page. Use listApplicationsPages to read subsequent pages. */
export const makeListApplications = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsV2Service)(listApplicationsOperation()),
  );

/** Lists the operations that were performed on the specified enhanced snapshot, such as CreateSnapshot, ImportSnapshot, and ExportSnapshot. The response includes a summary of each operation. This call returns one page. Use listSnapshotOperationsPages to read subsequent pages. */
export const makeListSnapshotOperations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsV2Service)(
      listSnapshotOperationsOperation(),
    ),
  );

/** Lists the enhanced snapshots in your account. Snapshots are not scoped to an application. To list the snapshots that were created from a specific application, use the SourceApplicationName parameter. This call returns one page. Use listSnapshotsPages to read subsequent pages. */
export const makeListSnapshots = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsV2Service)(listSnapshotsOperation()),
  );

/** Retrieves the list of key-value tags assigned to the application. For more information, see Using Tagging. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsV2Service)(
      listTagsForResourceOperation(),
    ),
  );

/** Reverts the application to the previous running version. You can roll back an application if you suspect it is stuck in a transient status or in the running status. */
export const makeRollbackApplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsV2Service)(
      rollbackApplicationOperation(),
    ),
  );

/** Starts the specified Managed Service for Apache Flink application. After creating an application, you must exclusively call this operation to start your application. */
export const makeStartApplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsV2Service)(startApplicationOperation()),
  );

/** Stops the application from processing data. You can stop an application only if it is in the running status, unless you set the Force parameter to true. */
export const makeStopApplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsV2Service)(stopApplicationOperation()),
  );

/** Adds one or more key-value tags to a Managed Service for Apache Flink application. Note that the maximum number of application tags includes system tags. The maximum number of user-defined application tags is 50. For more information, see Using Tagging. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsV2Service)(tagResourceOperation()),
  );

/** Removes one or more tags from a Managed Service for Apache Flink application. For more information, see Using Tagging. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsV2Service)(untagResourceOperation()),
  );

/** Updates an existing Managed Service for Apache Flink application. Using this operation, you can update application code, input configuration, and output configuration. */
export const makeUpdateApplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsV2Service)(updateApplicationOperation()),
  );

/** Updates the maintenance configuration of the Managed Service for Apache Flink application. */
export const makeUpdateApplicationMaintenanceConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisAnalyticsV2Service)(
      updateApplicationMaintenanceConfigurationOperation(),
    ),
  );

/** The makeKinesisAnalyticsV2Client Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeKinesisAnalyticsV2Client = /* @__PURE__ */ map(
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
    const listSnapshotOperationsOperationDefinition =
      listSnapshotOperationsOperation();
    const listSnapshotsOperationDefinition = listSnapshotsOperation();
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
      /** Creates an enhanced snapshot of the state data of a running Managed Service for Apache Flink application. The application must be in the RUNNING status, use Apache Flink version 1.20 or later, and use the ENHANCED_SNAPSHOTS snapshot mode. */
      createSnapshot: bindOperation(createSnapshotOperation()),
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
      /** Deletes an enhanced snapshot. Snapshots are not scoped to an application, so you can delete a snapshot independently of the application that it was created from. */
      deleteSnapshot: bindOperation(deleteSnapshotOperation()),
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
      /** Returns information about an enhanced snapshot. To see a list of the snapshots in your account, use ListSnapshots. */
      describeSnapshot: bindOperation(describeSnapshotOperation()),
      /** Provides a detailed description of a specified operation that was performed on an enhanced snapshot. To see a list of the operations of a snapshot, use ListSnapshotOperations. */
      describeSnapshotOperation: bindOperation(
        describeSnapshotOperationOperation(),
      ),
      /** Infers a schema for a SQL-based Kinesis Data Analytics application by evaluating sample records on the specified streaming source (Kinesis data stream or Kinesis Data Firehose delivery stream) or Amazon S3 object. In the response, the operation returns the inferred schema and also the sample records that the operation used to infer the schema. */
      discoverInputSchema: bindOperation(discoverInputSchemaOperation()),
      /** Exports the data of an enhanced snapshot to an Amazon S3 location. Managed Service for Apache Flink assumes the IAM role that you specify in ExportDestinationConfiguration to write the snapshot data. The snapshot must be in the READY status. */
      exportSnapshot: bindOperation(exportSnapshotOperation()),
      /** Imports an Apache Flink savepoint from an Amazon S3 location as an enhanced snapshot. Managed Service for Apache Flink assumes the IAM role that you specify in ImportSourceConfiguration to read the savepoint data. */
      importSnapshot: bindOperation(importSnapshotOperation()),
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
      /** Lists the operations that were performed on the specified enhanced snapshot, such as CreateSnapshot, ImportSnapshot, and ExportSnapshot. The response includes a summary of each operation. This call returns one page. Use listSnapshotOperationsPages to read subsequent pages. */
      listSnapshotOperations: bindOperation(
        listSnapshotOperationsOperationDefinition,
      ),
      /** Lists the enhanced snapshots in your account. Snapshots are not scoped to an application. To list the snapshots that were created from a specific application, use the SourceApplicationName parameter. This call returns one page. Use listSnapshotsPages to read subsequent pages. */
      listSnapshots: bindOperation(listSnapshotsOperationDefinition),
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
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSnapshotOperationsPages: bindOperationPages(
        listSnapshotOperationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSnapshotsPages: bindOperationPages(listSnapshotsOperationDefinition),
    };
  },
);
