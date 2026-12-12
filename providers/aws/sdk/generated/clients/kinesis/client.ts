import { awsHttpApiClient as AwsClient } from "@nomoss/aws-sdk-core";
import { readAwsEventStream } from "@nomoss/aws-sdk-core/event-stream";
import {
  awsJsonEventPayload,
  awsJsonRpcEmptyOutput,
} from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import * as FxEffect from "effect/Effect";
import * as HttpApiSchema from "effect/http-api/HttpApiSchema";
import * as FxSchema from "effect/Schema";
import * as Schemas from "./schemas.js";

export const kinesisService: AwsServiceDefinition = {
  service: "com.amazonaws.kinesis#Kinesis_20131202",
  version: "2013-12-02",
  protocol: "awsJson1_1",
  signingName: "kinesis",
  routes: [
    {
      operations: [
        "AddTagsToStream",
        "DecreaseStreamRetentionPeriod",
        "DeleteChannel",
        "DeleteResourcePolicy",
        "DeleteStream",
        "DeregisterStreamConsumer",
        "DescribeChannel",
        "DescribeStream",
        "DescribeStreamConsumer",
        "DescribeStreamSummary",
        "DisableEnhancedMonitoring",
        "EnableEnhancedMonitoring",
        "GetResourcePolicy",
        "IncreaseStreamRetentionPeriod",
        "ListShards",
        "ListStreamConsumers",
        "ListTagsForResource",
        "ListTagsForStream",
        "MergeShards",
        "PutResourcePolicy",
        "RegisterStreamConsumer",
        "RemoveTagsFromStream",
        "SplitShard",
        "StartStreamEncryption",
        "StopStreamEncryption",
        "TagResource",
        "UntagResource",
        "UpdateChannel",
        "UpdateMaxRecordSize",
        "UpdateShardCount",
        "UpdateStreamMode",
        "UpdateStreamRecordDistributionStrategy",
        "UpdateStreamWarmThroughput",
        "CreateChannel",
        "CreateStream",
        "DescribeAccountSettings",
        "DescribeLimits",
        "ListChannels",
        "ListStreams",
        "UpdateAccountSettings",
        "GetRecords",
        "GetShardIterator",
        "PutRecord",
        "PutRecords",
        "SubscribeToShard",
      ],
      routes: {
        standard: [
          {
            locations: ["aws", "aws-us-gov"],
            url: "https://kinesis.{region}.amazonaws.com",
          },
          {
            locations: ["aws-cn"],
            url: "https://kinesis.{region}.amazonaws.com.cn",
          },
          {
            locations: ["aws-iso"],
            url: "https://kinesis.{region}.c2s.ic.gov",
          },
          {
            locations: ["aws-iso-b"],
            url: "https://kinesis.{region}.sc2s.sgov.gov",
          },
          {
            locations: ["aws-iso-f"],
            url: "https://kinesis.{region}.csp.hci.ic.gov",
          },
          {
            locations: ["aws-eusc"],
            url: "https://kinesis.{region}.amazonaws.eu",
          },
        ],
        fips: [
          {
            locations: ["aws"],
            url: "https://kinesis-fips.{region}.amazonaws.com",
          },
          {
            locations: ["aws-us-gov"],
            url: "https://kinesis.{region}.amazonaws.com",
          },
          {
            locations: ["aws-cn"],
            url: "https://kinesis-fips.{region}.amazonaws.com.cn",
          },
          {
            locations: ["aws-iso"],
            url: "https://kinesis-fips.{region}.c2s.ic.gov",
          },
          {
            locations: ["aws-iso-b"],
            url: "https://kinesis-fips.{region}.sc2s.sgov.gov",
          },
          {
            locations: ["aws-iso-f"],
            url: "https://kinesis-fips.{region}.csp.hci.ic.gov",
          },
          {
            locations: ["aws-eusc"],
            url: "https://kinesis-fips.{region}.amazonaws.eu",
          },
        ],
        dualStack: [
          {
            locations: ["aws", "aws-us-gov"],
            url: "https://kinesis.{region}.api.aws",
          },
          {
            locations: ["aws-cn"],
            url: "https://kinesis.{region}.api.amazonwebservices.com.cn",
          },
          {
            locations: ["aws-iso"],
            url: "https://kinesis.{region}.api.aws.ic.gov",
          },
          {
            locations: ["aws-iso-b"],
            url: "https://kinesis.{region}.api.aws.scloud",
          },
          {
            locations: ["aws-iso-f"],
            url: "https://kinesis.{region}.api.aws.hci.ic.gov",
          },
          {
            locations: ["aws-eusc"],
            url: "https://kinesis.{region}.api.amazonwebservices.eu",
          },
        ],
        fipsDualStack: [
          {
            locations: ["aws", "aws-us-gov"],
            url: "https://kinesis-fips.{region}.api.aws",
          },
          {
            locations: ["aws-cn"],
            url: "https://kinesis-fips.{region}.api.amazonwebservices.com.cn",
          },
          {
            locations: ["aws-iso"],
            url: "https://kinesis-fips.{region}.api.aws.ic.gov",
          },
          {
            locations: ["aws-iso-b"],
            url: "https://kinesis-fips.{region}.api.aws.scloud",
          },
          {
            locations: ["aws-iso-f"],
            url: "https://kinesis-fips.{region}.api.aws.hci.ic.gov",
          },
          {
            locations: ["aws-eusc"],
            url: "https://kinesis-fips.{region}.api.amazonwebservices.eu",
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
    },
  ],
};

const kinesisErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas.AccessDeniedException,
};

const kinesisErrorInvalidArgumentException = {
  name: "InvalidArgumentException",
  retryable: null,
  schema: Schemas.InvalidArgumentException,
};

const kinesisErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: Schemas.LimitExceededException,
};

const kinesisErrorResourceInUseException = {
  name: "ResourceInUseException",
  retryable: null,
  schema: Schemas.ResourceInUseException,
};

const kinesisErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas.ResourceNotFoundException,
};

const kinesisErrorKMSAccessDeniedException = {
  name: "KMSAccessDeniedException",
  retryable: null,
  schema: Schemas.KMSAccessDeniedException,
};

const kinesisErrorKMSDisabledException = {
  name: "KMSDisabledException",
  retryable: null,
  schema: Schemas.KMSDisabledException,
};

const kinesisErrorKMSInvalidStateException = {
  name: "KMSInvalidStateException",
  retryable: null,
  schema: Schemas.KMSInvalidStateException,
};

const kinesisErrorKMSNotFoundException = {
  name: "KMSNotFoundException",
  retryable: null,
  schema: Schemas.KMSNotFoundException,
};

const kinesisErrorKMSOptInRequired = {
  name: "KMSOptInRequired",
  retryable: null,
  schema: Schemas.KMSOptInRequired,
};

const kinesisErrorKMSThrottlingException = {
  name: "KMSThrottlingException",
  retryable: null,
  schema: Schemas.KMSThrottlingException,
};

const kinesisErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas.ValidationException,
};

const kinesisErrorDryRunOperationException = {
  name: "DryRunOperationException",
  retryable: null,
  schema: Schemas.DryRunOperationException,
};

const kinesisErrorExpiredIteratorException = {
  name: "ExpiredIteratorException",
  retryable: null,
  schema: Schemas.ExpiredIteratorException,
};

const kinesisErrorProvisionedThroughputExceededException = {
  name: "ProvisionedThroughputExceededException",
  retryable: null,
  schema: Schemas.ProvisionedThroughputExceededException,
};

const kinesisErrorInternalFailureException = {
  name: "InternalFailureException",
  retryable: null,
  schema: Schemas.InternalFailureException,
};

const kinesisErrorExpiredNextTokenException = {
  name: "ExpiredNextTokenException",
  retryable: null,
  schema: Schemas.ExpiredNextTokenException,
};

const addTagsToStreamOperation = () =>
  ({
    name: "AddTagsToStream",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Kinesis_20131202.AddTagsToStream",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.AddTagsToStreamInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.AddTagsToStreamInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      kinesisErrorAccessDeniedException,
      kinesisErrorInvalidArgumentException,
      kinesisErrorLimitExceededException,
      kinesisErrorResourceInUseException,
      kinesisErrorResourceNotFoundException,
    ],
  }) as const;

const createChannelOperation = () =>
  ({
    name: "CreateChannel",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Kinesis_20131202.CreateChannel",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CreateChannelInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateChannelInput,
    output: Schemas.CreateChannelOutput,
    errors: [
      kinesisErrorAccessDeniedException,
      kinesisErrorInvalidArgumentException,
      kinesisErrorKMSAccessDeniedException,
      kinesisErrorKMSDisabledException,
      kinesisErrorKMSInvalidStateException,
      kinesisErrorKMSNotFoundException,
      kinesisErrorKMSOptInRequired,
      kinesisErrorKMSThrottlingException,
      kinesisErrorLimitExceededException,
      kinesisErrorResourceInUseException,
      kinesisErrorResourceNotFoundException,
      kinesisErrorValidationException,
    ],
  }) as const;

const createStreamOperation = () =>
  ({
    name: "CreateStream",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Kinesis_20131202.CreateStream",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CreateStreamInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateStreamInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      kinesisErrorInvalidArgumentException,
      kinesisErrorLimitExceededException,
      kinesisErrorResourceInUseException,
      kinesisErrorValidationException,
    ],
  }) as const;

const decreaseStreamRetentionPeriodOperation = () =>
  ({
    name: "DecreaseStreamRetentionPeriod",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Kinesis_20131202.DecreaseStreamRetentionPeriod",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DecreaseStreamRetentionPeriodInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DecreaseStreamRetentionPeriodInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      kinesisErrorAccessDeniedException,
      kinesisErrorInvalidArgumentException,
      kinesisErrorLimitExceededException,
      kinesisErrorResourceInUseException,
      kinesisErrorResourceNotFoundException,
    ],
  }) as const;

const deleteChannelOperation = () =>
  ({
    name: "DeleteChannel",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Kinesis_20131202.DeleteChannel",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteChannelInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteChannelInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      kinesisErrorAccessDeniedException,
      kinesisErrorInvalidArgumentException,
      kinesisErrorLimitExceededException,
      kinesisErrorResourceNotFoundException,
      kinesisErrorValidationException,
    ],
  }) as const;

const deleteResourcePolicyOperation = () =>
  ({
    name: "DeleteResourcePolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Kinesis_20131202.DeleteResourcePolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteResourcePolicyInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteResourcePolicyInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      kinesisErrorAccessDeniedException,
      kinesisErrorInvalidArgumentException,
      kinesisErrorLimitExceededException,
      kinesisErrorResourceInUseException,
      kinesisErrorResourceNotFoundException,
    ],
  }) as const;

const deleteStreamOperation = () =>
  ({
    name: "DeleteStream",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Kinesis_20131202.DeleteStream",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteStreamInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteStreamInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      kinesisErrorAccessDeniedException,
      kinesisErrorInvalidArgumentException,
      kinesisErrorLimitExceededException,
      kinesisErrorResourceInUseException,
      kinesisErrorResourceNotFoundException,
    ],
  }) as const;

const deregisterStreamConsumerOperation = () =>
  ({
    name: "DeregisterStreamConsumer",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Kinesis_20131202.DeregisterStreamConsumer",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeregisterStreamConsumerInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeregisterStreamConsumerInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      kinesisErrorInvalidArgumentException,
      kinesisErrorLimitExceededException,
      kinesisErrorResourceNotFoundException,
    ],
  }) as const;

const describeAccountSettingsOperation = () =>
  ({
    name: "DescribeAccountSettings",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Kinesis_20131202.DescribeAccountSettings",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeAccountSettingsInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeAccountSettingsInput,
    output: Schemas.DescribeAccountSettingsOutput,
    errors: [kinesisErrorLimitExceededException],
  }) as const;

const describeChannelOperation = () =>
  ({
    name: "DescribeChannel",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Kinesis_20131202.DescribeChannel",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeChannelInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeChannelInput,
    output: Schemas.DescribeChannelOutput,
    errors: [
      kinesisErrorAccessDeniedException,
      kinesisErrorInvalidArgumentException,
      kinesisErrorLimitExceededException,
      kinesisErrorResourceNotFoundException,
      kinesisErrorValidationException,
    ],
  }) as const;

const describeLimitsOperation = () =>
  ({
    name: "DescribeLimits",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Kinesis_20131202.DescribeLimits",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeLimitsInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeLimitsInput,
    output: Schemas.DescribeLimitsOutput,
    errors: [kinesisErrorLimitExceededException],
  }) as const;

const describeStreamOperation = () =>
  ({
    name: "DescribeStream",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Kinesis_20131202.DescribeStream",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeStreamInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeStreamInput,
    output: Schemas.DescribeStreamOutput,
    errors: [
      kinesisErrorAccessDeniedException,
      kinesisErrorInvalidArgumentException,
      kinesisErrorLimitExceededException,
      kinesisErrorResourceNotFoundException,
    ],
  }) as const;

const describeStreamConsumerOperation = () =>
  ({
    name: "DescribeStreamConsumer",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Kinesis_20131202.DescribeStreamConsumer",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeStreamConsumerInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeStreamConsumerInput,
    output: Schemas.DescribeStreamConsumerOutput,
    errors: [
      kinesisErrorInvalidArgumentException,
      kinesisErrorLimitExceededException,
      kinesisErrorResourceNotFoundException,
    ],
  }) as const;

const describeStreamSummaryOperation = () =>
  ({
    name: "DescribeStreamSummary",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Kinesis_20131202.DescribeStreamSummary",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeStreamSummaryInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeStreamSummaryInput,
    output: Schemas.DescribeStreamSummaryOutput,
    errors: [
      kinesisErrorAccessDeniedException,
      kinesisErrorInvalidArgumentException,
      kinesisErrorLimitExceededException,
      kinesisErrorResourceNotFoundException,
    ],
  }) as const;

const disableEnhancedMonitoringOperation = () =>
  ({
    name: "DisableEnhancedMonitoring",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Kinesis_20131202.DisableEnhancedMonitoring",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DisableEnhancedMonitoringInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DisableEnhancedMonitoringInput,
    output: Schemas.EnhancedMonitoringOutput,
    errors: [
      kinesisErrorAccessDeniedException,
      kinesisErrorInvalidArgumentException,
      kinesisErrorLimitExceededException,
      kinesisErrorResourceInUseException,
      kinesisErrorResourceNotFoundException,
    ],
  }) as const;

const enableEnhancedMonitoringOperation = () =>
  ({
    name: "EnableEnhancedMonitoring",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Kinesis_20131202.EnableEnhancedMonitoring",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.EnableEnhancedMonitoringInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.EnableEnhancedMonitoringInput,
    output: Schemas.EnhancedMonitoringOutput,
    errors: [
      kinesisErrorAccessDeniedException,
      kinesisErrorInvalidArgumentException,
      kinesisErrorLimitExceededException,
      kinesisErrorResourceInUseException,
      kinesisErrorResourceNotFoundException,
    ],
  }) as const;

const getRecordsOperation = () =>
  ({
    name: "GetRecords",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Kinesis_20131202.GetRecords",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.GetRecordsInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetRecordsInput,
    output: Schemas.GetRecordsOutput,
    errors: [
      kinesisErrorAccessDeniedException,
      kinesisErrorDryRunOperationException,
      kinesisErrorExpiredIteratorException,
      kinesisErrorInvalidArgumentException,
      kinesisErrorKMSAccessDeniedException,
      kinesisErrorKMSDisabledException,
      kinesisErrorKMSInvalidStateException,
      kinesisErrorKMSNotFoundException,
      kinesisErrorKMSOptInRequired,
      kinesisErrorKMSThrottlingException,
      kinesisErrorProvisionedThroughputExceededException,
      kinesisErrorResourceNotFoundException,
      kinesisErrorInternalFailureException,
    ],
  }) as const;

const getResourcePolicyOperation = () =>
  ({
    name: "GetResourcePolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Kinesis_20131202.GetResourcePolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.GetResourcePolicyInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetResourcePolicyInput,
    output: Schemas.GetResourcePolicyOutput,
    errors: [
      kinesisErrorAccessDeniedException,
      kinesisErrorInvalidArgumentException,
      kinesisErrorLimitExceededException,
      kinesisErrorResourceInUseException,
      kinesisErrorResourceNotFoundException,
    ],
  }) as const;

const getShardIteratorOperation = () =>
  ({
    name: "GetShardIterator",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Kinesis_20131202.GetShardIterator",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.GetShardIteratorInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetShardIteratorInput,
    output: Schemas.GetShardIteratorOutput,
    errors: [
      kinesisErrorAccessDeniedException,
      kinesisErrorDryRunOperationException,
      kinesisErrorInvalidArgumentException,
      kinesisErrorProvisionedThroughputExceededException,
      kinesisErrorResourceNotFoundException,
      kinesisErrorInternalFailureException,
    ],
  }) as const;

const increaseStreamRetentionPeriodOperation = () =>
  ({
    name: "IncreaseStreamRetentionPeriod",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Kinesis_20131202.IncreaseStreamRetentionPeriod",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.IncreaseStreamRetentionPeriodInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.IncreaseStreamRetentionPeriodInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      kinesisErrorAccessDeniedException,
      kinesisErrorInvalidArgumentException,
      kinesisErrorLimitExceededException,
      kinesisErrorResourceInUseException,
      kinesisErrorResourceNotFoundException,
    ],
  }) as const;

const listChannelsOperation = () =>
  ({
    name: "ListChannels",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Kinesis_20131202.ListChannels",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.ListChannelsInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListChannelsInput,
    output: Schemas.ListChannelsOutput,
    errors: [
      kinesisErrorAccessDeniedException,
      kinesisErrorExpiredNextTokenException,
      kinesisErrorInvalidArgumentException,
      kinesisErrorLimitExceededException,
      kinesisErrorValidationException,
    ],
  }) as const;

const listShardsOperation = () =>
  ({
    name: "ListShards",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Kinesis_20131202.ListShards",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.ListShardsInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListShardsInput,
    output: Schemas.ListShardsOutput,
    errors: [
      kinesisErrorAccessDeniedException,
      kinesisErrorExpiredNextTokenException,
      kinesisErrorInvalidArgumentException,
      kinesisErrorLimitExceededException,
      kinesisErrorResourceInUseException,
      kinesisErrorResourceNotFoundException,
    ],
  }) as const;

const listStreamConsumersOperation = () =>
  ({
    name: "ListStreamConsumers",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Kinesis_20131202.ListStreamConsumers",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.ListStreamConsumersInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListStreamConsumersInput,
    output: Schemas.ListStreamConsumersOutput,
    errors: [
      kinesisErrorExpiredNextTokenException,
      kinesisErrorInvalidArgumentException,
      kinesisErrorLimitExceededException,
      kinesisErrorResourceInUseException,
      kinesisErrorResourceNotFoundException,
    ],
  }) as const;

const listStreamsOperation = () =>
  ({
    name: "ListStreams",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Kinesis_20131202.ListStreams",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.ListStreamsInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListStreamsInput,
    output: Schemas.ListStreamsOutput,
    errors: [
      kinesisErrorExpiredNextTokenException,
      kinesisErrorInvalidArgumentException,
      kinesisErrorLimitExceededException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Kinesis_20131202.ListTagsForResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.ListTagsForResourceInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListTagsForResourceInput,
    output: Schemas.ListTagsForResourceOutput,
    errors: [
      kinesisErrorAccessDeniedException,
      kinesisErrorInvalidArgumentException,
      kinesisErrorLimitExceededException,
      kinesisErrorResourceInUseException,
      kinesisErrorResourceNotFoundException,
    ],
  }) as const;

const listTagsForStreamOperation = () =>
  ({
    name: "ListTagsForStream",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Kinesis_20131202.ListTagsForStream",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.ListTagsForStreamInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListTagsForStreamInput,
    output: Schemas.ListTagsForStreamOutput,
    errors: [
      kinesisErrorAccessDeniedException,
      kinesisErrorInvalidArgumentException,
      kinesisErrorLimitExceededException,
      kinesisErrorResourceNotFoundException,
    ],
  }) as const;

const mergeShardsOperation = () =>
  ({
    name: "MergeShards",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Kinesis_20131202.MergeShards",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.MergeShardsInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.MergeShardsInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      kinesisErrorAccessDeniedException,
      kinesisErrorInvalidArgumentException,
      kinesisErrorLimitExceededException,
      kinesisErrorResourceInUseException,
      kinesisErrorResourceNotFoundException,
      kinesisErrorValidationException,
    ],
  }) as const;

const putRecordOperation = () =>
  ({
    name: "PutRecord",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Kinesis_20131202.PutRecord",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.PutRecordInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.PutRecordInput,
    output: Schemas.PutRecordOutput,
    errors: [
      kinesisErrorAccessDeniedException,
      kinesisErrorDryRunOperationException,
      kinesisErrorInvalidArgumentException,
      kinesisErrorKMSAccessDeniedException,
      kinesisErrorKMSDisabledException,
      kinesisErrorKMSInvalidStateException,
      kinesisErrorKMSNotFoundException,
      kinesisErrorKMSOptInRequired,
      kinesisErrorKMSThrottlingException,
      kinesisErrorProvisionedThroughputExceededException,
      kinesisErrorResourceNotFoundException,
      kinesisErrorInternalFailureException,
    ],
  }) as const;

const putRecordsOperation = () =>
  ({
    name: "PutRecords",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Kinesis_20131202.PutRecords",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.PutRecordsInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.PutRecordsInput,
    output: Schemas.PutRecordsOutput,
    errors: [
      kinesisErrorAccessDeniedException,
      kinesisErrorDryRunOperationException,
      kinesisErrorInvalidArgumentException,
      kinesisErrorKMSAccessDeniedException,
      kinesisErrorKMSDisabledException,
      kinesisErrorKMSInvalidStateException,
      kinesisErrorKMSNotFoundException,
      kinesisErrorKMSOptInRequired,
      kinesisErrorKMSThrottlingException,
      kinesisErrorProvisionedThroughputExceededException,
      kinesisErrorResourceNotFoundException,
      kinesisErrorInternalFailureException,
    ],
  }) as const;

const putResourcePolicyOperation = () =>
  ({
    name: "PutResourcePolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Kinesis_20131202.PutResourcePolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.PutResourcePolicyInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.PutResourcePolicyInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      kinesisErrorAccessDeniedException,
      kinesisErrorInvalidArgumentException,
      kinesisErrorLimitExceededException,
      kinesisErrorResourceInUseException,
      kinesisErrorResourceNotFoundException,
    ],
  }) as const;

const registerStreamConsumerOperation = () =>
  ({
    name: "RegisterStreamConsumer",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Kinesis_20131202.RegisterStreamConsumer",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.RegisterStreamConsumerInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.RegisterStreamConsumerInput,
    output: Schemas.RegisterStreamConsumerOutput,
    errors: [
      kinesisErrorInvalidArgumentException,
      kinesisErrorLimitExceededException,
      kinesisErrorResourceInUseException,
      kinesisErrorResourceNotFoundException,
    ],
  }) as const;

const removeTagsFromStreamOperation = () =>
  ({
    name: "RemoveTagsFromStream",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Kinesis_20131202.RemoveTagsFromStream",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.RemoveTagsFromStreamInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.RemoveTagsFromStreamInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      kinesisErrorAccessDeniedException,
      kinesisErrorInvalidArgumentException,
      kinesisErrorLimitExceededException,
      kinesisErrorResourceInUseException,
      kinesisErrorResourceNotFoundException,
    ],
  }) as const;

const splitShardOperation = () =>
  ({
    name: "SplitShard",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Kinesis_20131202.SplitShard",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.SplitShardInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.SplitShardInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      kinesisErrorAccessDeniedException,
      kinesisErrorInvalidArgumentException,
      kinesisErrorLimitExceededException,
      kinesisErrorResourceInUseException,
      kinesisErrorResourceNotFoundException,
      kinesisErrorValidationException,
    ],
  }) as const;

const startStreamEncryptionOperation = () =>
  ({
    name: "StartStreamEncryption",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Kinesis_20131202.StartStreamEncryption",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.StartStreamEncryptionInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.StartStreamEncryptionInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      kinesisErrorAccessDeniedException,
      kinesisErrorInvalidArgumentException,
      kinesisErrorKMSAccessDeniedException,
      kinesisErrorKMSDisabledException,
      kinesisErrorKMSInvalidStateException,
      kinesisErrorKMSNotFoundException,
      kinesisErrorKMSOptInRequired,
      kinesisErrorKMSThrottlingException,
      kinesisErrorLimitExceededException,
      kinesisErrorResourceInUseException,
      kinesisErrorResourceNotFoundException,
    ],
  }) as const;

const stopStreamEncryptionOperation = () =>
  ({
    name: "StopStreamEncryption",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Kinesis_20131202.StopStreamEncryption",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.StopStreamEncryptionInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.StopStreamEncryptionInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      kinesisErrorAccessDeniedException,
      kinesisErrorInvalidArgumentException,
      kinesisErrorLimitExceededException,
      kinesisErrorResourceInUseException,
      kinesisErrorResourceNotFoundException,
    ],
  }) as const;

const subscribeToShardOperation = () =>
  ({
    name: "SubscribeToShard",
    httpVersion: "h2",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Kinesis_20131202.SubscribeToShard",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.SubscribeToShardInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.SubscribeToShardInput,
    output: HttpApiSchema.StreamUint8Array({
      contentType: "application/vnd.amazon.eventstream",
    }),
    errors: [
      kinesisErrorAccessDeniedException,
      kinesisErrorDryRunOperationException,
      kinesisErrorInvalidArgumentException,
      kinesisErrorLimitExceededException,
      kinesisErrorResourceInUseException,
      kinesisErrorResourceNotFoundException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Kinesis_20131202.TagResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.TagResourceInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.TagResourceInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      kinesisErrorAccessDeniedException,
      kinesisErrorInvalidArgumentException,
      kinesisErrorLimitExceededException,
      kinesisErrorResourceInUseException,
      kinesisErrorResourceNotFoundException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Kinesis_20131202.UntagResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UntagResourceInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UntagResourceInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      kinesisErrorAccessDeniedException,
      kinesisErrorInvalidArgumentException,
      kinesisErrorLimitExceededException,
      kinesisErrorResourceInUseException,
      kinesisErrorResourceNotFoundException,
    ],
  }) as const;

const updateAccountSettingsOperation = () =>
  ({
    name: "UpdateAccountSettings",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Kinesis_20131202.UpdateAccountSettings",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateAccountSettingsInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateAccountSettingsInput,
    output: Schemas.UpdateAccountSettingsOutput,
    errors: [
      kinesisErrorInvalidArgumentException,
      kinesisErrorLimitExceededException,
      kinesisErrorValidationException,
    ],
  }) as const;

const updateChannelOperation = () =>
  ({
    name: "UpdateChannel",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Kinesis_20131202.UpdateChannel",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateChannelInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateChannelInput,
    output: Schemas.UpdateChannelOutput,
    errors: [
      kinesisErrorAccessDeniedException,
      kinesisErrorInvalidArgumentException,
      kinesisErrorLimitExceededException,
      kinesisErrorResourceInUseException,
      kinesisErrorResourceNotFoundException,
      kinesisErrorValidationException,
    ],
  }) as const;

const updateMaxRecordSizeOperation = () =>
  ({
    name: "UpdateMaxRecordSize",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Kinesis_20131202.UpdateMaxRecordSize",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateMaxRecordSizeInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateMaxRecordSizeInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      kinesisErrorAccessDeniedException,
      kinesisErrorInvalidArgumentException,
      kinesisErrorLimitExceededException,
      kinesisErrorResourceInUseException,
      kinesisErrorResourceNotFoundException,
      kinesisErrorValidationException,
    ],
  }) as const;

const updateShardCountOperation = () =>
  ({
    name: "UpdateShardCount",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Kinesis_20131202.UpdateShardCount",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateShardCountInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateShardCountInput,
    output: Schemas.UpdateShardCountOutput,
    errors: [
      kinesisErrorAccessDeniedException,
      kinesisErrorInvalidArgumentException,
      kinesisErrorLimitExceededException,
      kinesisErrorResourceInUseException,
      kinesisErrorResourceNotFoundException,
      kinesisErrorValidationException,
    ],
  }) as const;

const updateStreamModeOperation = () =>
  ({
    name: "UpdateStreamMode",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Kinesis_20131202.UpdateStreamMode",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateStreamModeInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateStreamModeInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      kinesisErrorInvalidArgumentException,
      kinesisErrorLimitExceededException,
      kinesisErrorResourceInUseException,
      kinesisErrorResourceNotFoundException,
      kinesisErrorValidationException,
    ],
  }) as const;

const updateStreamRecordDistributionStrategyOperation = () =>
  ({
    name: "UpdateStreamRecordDistributionStrategy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Kinesis_20131202.UpdateStreamRecordDistributionStrategy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateStreamRecordDistributionStrategyInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateStreamRecordDistributionStrategyInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      kinesisErrorAccessDeniedException,
      kinesisErrorInvalidArgumentException,
      kinesisErrorLimitExceededException,
      kinesisErrorResourceInUseException,
      kinesisErrorResourceNotFoundException,
      kinesisErrorValidationException,
    ],
  }) as const;

const updateStreamWarmThroughputOperation = () =>
  ({
    name: "UpdateStreamWarmThroughput",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Kinesis_20131202.UpdateStreamWarmThroughput",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateStreamWarmThroughputInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateStreamWarmThroughputInput,
    output: Schemas.UpdateStreamWarmThroughputOutput,
    errors: [
      kinesisErrorAccessDeniedException,
      kinesisErrorInvalidArgumentException,
      kinesisErrorLimitExceededException,
      kinesisErrorResourceInUseException,
      kinesisErrorResourceNotFoundException,
      kinesisErrorValidationException,
    ],
  }) as const;

/** Adds or updates tags for the specified Kinesis data stream. You can assign up to 50 tags to a data stream. Success means AWS accepted the request. */
export const makeAddTagsToStream = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(kinesisService)(addTagsToStreamOperation()),
  );

/** Creates a channel that delivers records from a Kinesis data stream to a destination. A channel reads records from the specified stream and writes them to streaming tables on Apache Iceberg (Amazon S3 Tables) or to a general purpose Amazon S3 bucket. */
export const makeCreateChannel = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(kinesisService)(createChannelOperation()),
  );

/** Creates a Kinesis data stream. A stream captures and transports data records that are continuously emitted from different data sources or producers. Scale-out within a stream is explicitly supported by means of shards, which are uniquely identified groups of data records in a stream. Success means AWS accepted the request. */
export const makeCreateStream = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(kinesisService)(createStreamOperation()),
  );

/** Decreases the Kinesis data stream's retention period, which is the length of time data records are accessible after they are added to the stream. The minimum value of a stream's retention period is 24 hours. Success means AWS accepted the request. */
export const makeDecreaseStreamRetentionPeriod = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(kinesisService)(decreaseStreamRetentionPeriodOperation()),
  );

/** Deletes the specified channel. Deleting a channel stops delivery from the source stream to the destination. Data already delivered to the destination is not deleted. Success means AWS accepted the request. */
export const makeDeleteChannel = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(kinesisService)(deleteChannelOperation()),
  );

/** Delete a policy for the specified data stream or consumer. Request patterns can be one of the following: Success means AWS accepted the request. */
export const makeDeleteResourcePolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(kinesisService)(deleteResourcePolicyOperation()),
  );

/** Deletes a Kinesis data stream and all its shards and data. You must shut down any applications that are operating on the stream before you delete the stream. If an application attempts to operate on a deleted stream, it receives the exception ResourceNotFoundException. Success means AWS accepted the request. */
export const makeDeleteStream = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(kinesisService)(deleteStreamOperation()),
  );

/** To deregister a consumer, provide its ARN. Alternatively, you can provide the ARN of the data stream and the name you gave the consumer when you registered it. You may also provide all three parameters, as long as they don't conflict with each other. If you don't know the name or ARN of the consumer that you want to deregister, you can use the ListStreamConsumers operation to get a list of the descriptions of all the consumers that are currently registered with a given data stream. The description of a consumer contains its name and ARN. Success means AWS accepted the request. */
export const makeDeregisterStreamConsumer = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(kinesisService)(deregisterStreamConsumerOperation()),
  );

/** Describes the account-level settings for Amazon Kinesis Data Streams. This operation returns information about the minimum throughput billing commitments and other account-level configurations. */
export const makeDescribeAccountSettings = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(kinesisService)(describeAccountSettingsOperation()),
  );

/** Describes the specified channel, including its configuration and current status. */
export const makeDescribeChannel = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(kinesisService)(describeChannelOperation()),
  );

/** Describes the shard limits and usage for the account. */
export const makeDescribeLimits = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(kinesisService)(describeLimitsOperation()),
  );

/** Describes the specified Kinesis data stream. */
export const makeDescribeStream = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(kinesisService)(describeStreamOperation()),
  );

/** To get the description of a registered consumer, provide the ARN of the consumer. Alternatively, you can provide the ARN of the data stream and the name you gave the consumer when you registered it. You may also provide all three parameters, as long as they don't conflict with each other. If you don't know the name or ARN of the consumer that you want to describe, you can use the ListStreamConsumers operation to get a list of the descriptions of all the consumers that are currently registered with a given data stream. */
export const makeDescribeStreamConsumer = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(kinesisService)(describeStreamConsumerOperation()),
  );

/** Provides a summarized description of the specified Kinesis data stream without the shard list. */
export const makeDescribeStreamSummary = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(kinesisService)(describeStreamSummaryOperation()),
  );

/** Disables enhanced monitoring. */
export const makeDisableEnhancedMonitoring = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(kinesisService)(disableEnhancedMonitoringOperation()),
  );

/** Enables enhanced Kinesis data stream monitoring for shard-level metrics. */
export const makeEnableEnhancedMonitoring = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(kinesisService)(enableEnhancedMonitoringOperation()),
  );

/** Gets data records from a Kinesis data stream's shard. */
export const makeGetRecords = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(kinesisService)(getRecordsOperation()),
  );

/** Returns a policy attached to the specified data stream or consumer. Request patterns can be one of the following: */
export const makeGetResourcePolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(kinesisService)(getResourcePolicyOperation()),
  );

/** Gets an Amazon Kinesis shard iterator. A shard iterator expires 5 minutes after it is returned to the requester. */
export const makeGetShardIterator = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(kinesisService)(getShardIteratorOperation()),
  );

/** Increases the Kinesis data stream's retention period, which is the length of time data records are accessible after they are added to the stream. The maximum value of a stream's retention period is 8760 hours (365 days). Success means AWS accepted the request. */
export const makeIncreaseStreamRetentionPeriod = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(kinesisService)(increaseStreamRetentionPeriodOperation()),
  );

/** Lists the channels in your account. You can filter the results by source stream. The results are paginated. Use the NextToken value returned in the response to retrieve additional results. This call returns one page. Use listChannelsPages to read subsequent pages. */
export const makeListChannels = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(kinesisService)(listChannelsOperation()),
  );

/** Lists the shards in a stream and provides information about each shard. This operation has a limit of 1000 transactions per second per data stream. */
export const makeListShards = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(kinesisService)(listShardsOperation()),
  );

/** Lists the consumers registered to receive data from a stream using enhanced fan-out, and provides information about each consumer. This call returns one page. Use listStreamConsumersPages to read subsequent pages. */
export const makeListStreamConsumers = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(kinesisService)(listStreamConsumersOperation()),
  );

/** Lists your Kinesis data streams. This call returns one page. Use listStreamsPages to read subsequent pages. */
export const makeListStreams = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(kinesisService)(listStreamsOperation()),
  );

/** List all tags added to the specified Kinesis resource. Each tag is a label consisting of a user-defined key and value. Tags can help you manage, identify, organize, search for, and filter resources. */
export const makeListTagsForResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(kinesisService)(listTagsForResourceOperation()),
  );

/** Lists the tags for the specified Kinesis data stream. This operation has a limit of five transactions per second per account. */
export const makeListTagsForStream = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(kinesisService)(listTagsForStreamOperation()),
  );

/** Merges two adjacent shards in a Kinesis data stream and combines them into a single shard to reduce the stream's capacity to ingest and transport data. This API is only supported for the data streams with the provisioned capacity mode. Two shards are considered adjacent if the union of the hash key ranges for the two shards form a contiguous set with no gaps. For example, if you have two shards, one with a hash key range of 276...381 and the other with a hash key range of 382...454, then you could merge these two shards into a single shard that would have a hash key range of 276...454. After the merge, the single child shard receives data for all hash key values covered by the two parent shards. Success means AWS accepted the request. */
export const makeMergeShards = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(kinesisService)(mergeShardsOperation()),
  );

/** Writes a single data record into an Amazon Kinesis data stream. Call PutRecord to send data into the stream for real-time ingestion and subsequent processing, one record at a time. Each shard can support writes up to 1,000 records per second, up to a maximum data write total of 10 MiB per second. */
export const makePutRecord = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(kinesisService)(putRecordOperation()),
  );

/** Writes multiple data records into a Kinesis data stream in a single call (also referred to as a PutRecords request). Use this operation to send data into the stream for data ingestion and processing. */
export const makePutRecords = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(kinesisService)(putRecordsOperation()),
  );

/** Attaches a resource-based policy to a data stream or registered consumer. If you are using an identity other than the root user of the Amazon Web Services account that owns the resource, the calling identity must have the PutResourcePolicy permissions on the specified Kinesis Data Streams resource and belong to the owner's account in order to use this operation. If you don't have PutResourcePolicy permissions, Amazon Kinesis Data Streams returns a 403 Access Denied error. If you receive a ResourceNotFoundException, check to see if you passed a valid stream or consumer resource. Success means AWS accepted the request. */
export const makePutResourcePolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(kinesisService)(putResourcePolicyOperation()),
  );

/** Registers a consumer with a Kinesis data stream. When you use this operation, the consumer you register can then call SubscribeToShard to receive data from the stream using enhanced fan-out, at a rate of up to 2 MiB per second for every shard you subscribe to. This rate is unaffected by the total number of consumers that read from the same stream. */
export const makeRegisterStreamConsumer = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(kinesisService)(registerStreamConsumerOperation()),
  );

/** Removes tags from the specified Kinesis data stream. Removed tags are deleted and cannot be recovered after this operation successfully completes. Success means AWS accepted the request. */
export const makeRemoveTagsFromStream = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(kinesisService)(removeTagsFromStreamOperation()),
  );

/** Splits a shard into two new shards in the Kinesis data stream, to increase the stream's capacity to ingest and transport data. SplitShard is called when there is a need to increase the overall capacity of a stream because of an expected increase in the volume of data records being ingested. This API is only supported for the data streams with the provisioned capacity mode. Success means AWS accepted the request. */
export const makeSplitShard = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(kinesisService)(splitShardOperation()),
  );

/** Enables or updates server-side encryption using an Amazon Web Services KMS key for a specified stream. Success means AWS accepted the request. */
export const makeStartStreamEncryption = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(kinesisService)(startStreamEncryptionOperation()),
  );

/** Disables server-side encryption for a specified stream. Success means AWS accepted the request. */
export const makeStopStreamEncryption = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(kinesisService)(stopStreamEncryptionOperation()),
  );

/** This operation establishes an HTTP/2 connection between the consumer you specify in the ConsumerARN parameter and the shard you specify in the ShardId parameter. After the connection is successfully established, Kinesis Data Streams pushes records from the shard to the consumer over this connection. Before you call this operation, call RegisterStreamConsumer to register the consumer with Kinesis Data Streams. Reading the stream starts the request. Stop reading to release the response. */
export const makeSubscribeToShard = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindEventStreamOperation(kinesisService)(
      subscribeToShardOperation(),
      FxSchema.Union([
        FxSchema.Struct({
          eventType: FxSchema.Literal("InternalFailureException"),
          payload: awsJsonEventPayload(Schemas.InternalFailureException),
        }),
        FxSchema.Struct({
          eventType: FxSchema.Literal("KMSAccessDeniedException"),
          payload: awsJsonEventPayload(Schemas.KMSAccessDeniedException),
        }),
        FxSchema.Struct({
          eventType: FxSchema.Literal("KMSDisabledException"),
          payload: awsJsonEventPayload(Schemas.KMSDisabledException),
        }),
        FxSchema.Struct({
          eventType: FxSchema.Literal("KMSInvalidStateException"),
          payload: awsJsonEventPayload(Schemas.KMSInvalidStateException),
        }),
        FxSchema.Struct({
          eventType: FxSchema.Literal("KMSNotFoundException"),
          payload: awsJsonEventPayload(Schemas.KMSNotFoundException),
        }),
        FxSchema.Struct({
          eventType: FxSchema.Literal("KMSOptInRequired"),
          payload: awsJsonEventPayload(Schemas.KMSOptInRequired),
        }),
        FxSchema.Struct({
          eventType: FxSchema.Literal("KMSThrottlingException"),
          payload: awsJsonEventPayload(Schemas.KMSThrottlingException),
        }),
        FxSchema.Struct({
          eventType: FxSchema.Literal("ResourceInUseException"),
          payload: awsJsonEventPayload(Schemas.ResourceInUseException),
        }),
        FxSchema.Struct({
          eventType: FxSchema.Literal("ResourceNotFoundException"),
          payload: awsJsonEventPayload(Schemas.ResourceNotFoundException),
        }),
        FxSchema.Struct({
          eventType: FxSchema.Literal("SubscribeToShardEvent"),
          payload: awsJsonEventPayload(Schemas.SubscribeToShardEvent),
        }),
      ]).pipe(FxSchema.toTaggedUnion("eventType")),
      readAwsEventStream,
    ),
  );

/** Adds or updates tags for the specified Kinesis resource. Each tag is a label consisting of a user-defined key and value. Tags can help you manage, identify, organize, search for, and filter resources. You can assign up to 50 tags to a Kinesis resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(kinesisService)(tagResourceOperation()),
  );

/** Removes tags from the specified Kinesis resource. Removed tags are deleted and can't be recovered after this operation completes successfully. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(kinesisService)(untagResourceOperation()),
  );

/** Updates the account-level settings for Amazon Kinesis Data Streams. */
export const makeUpdateAccountSettings = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(kinesisService)(updateAccountSettingsOperation()),
  );

/** Updates the data freshness interval or the Amazon CloudWatch Logs configuration of an existing channel. You cannot change the destination, source stream, record format, schema, encryption configuration, or service execution role of an existing channel. To change any other setting, delete the channel and create a new one. */
export const makeUpdateChannel = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(kinesisService)(updateChannelOperation()),
  );

/** This allows you to update the MaxRecordSize of a single record that you can write to, and read from a stream. You can ingest and digest single records up to 10240 KiB. Success means AWS accepted the request. */
export const makeUpdateMaxRecordSize = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(kinesisService)(updateMaxRecordSizeOperation()),
  );

/** Updates the shard count of the specified stream to the specified number of shards. This API is only supported for the data streams with the provisioned capacity mode. */
export const makeUpdateShardCount = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(kinesisService)(updateShardCountOperation()),
  );

/** Updates the capacity mode of the data stream. Currently, in Kinesis Data Streams, you can choose between an on-demand capacity mode and a provisioned capacity mode for your data stream. Success means AWS accepted the request. */
export const makeUpdateStreamMode = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(kinesisService)(updateStreamModeOperation()),
  );

/** Updates the record distribution strategy for the specified Amazon Kinesis Data Streams on-demand data stream. The record distribution strategy determines how Amazon Kinesis Data Streams distributes records across the shards in a stream. Success means AWS accepted the request. */
export const makeUpdateStreamRecordDistributionStrategy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(kinesisService)(
      updateStreamRecordDistributionStrategyOperation(),
    ),
  );

/** Updates the warm throughput configuration for the specified Amazon Kinesis Data Streams on-demand data stream. Updates the warm throughput configuration for the specified on-demand data stream. Use this operation to scale your stream to a specified throughput level before anticipated traffic spikes, or to release excess capacity after traffic has decreased. */
export const makeUpdateStreamWarmThroughput = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(kinesisService)(updateStreamWarmThroughputOperation()),
  );

/** The makeKinesisClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeKinesisClient = /* @__PURE__ */ FxEffect.map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(kinesisService);
    const bindEventStreamOperation =
      aws.bindEventStreamOperation(kinesisService);
    const bindOperationPages = aws.bindOperationPages(kinesisService);
    const listChannelsOperationDefinition = listChannelsOperation();
    const listStreamConsumersOperationDefinition =
      listStreamConsumersOperation();
    const listStreamsOperationDefinition = listStreamsOperation();
    return {
      /** Adds or updates tags for the specified Kinesis data stream. You can assign up to 50 tags to a data stream. Success means AWS accepted the request. */
      addTagsToStream: bindOperation(addTagsToStreamOperation()),
      /** Creates a channel that delivers records from a Kinesis data stream to a destination. A channel reads records from the specified stream and writes them to streaming tables on Apache Iceberg (Amazon S3 Tables) or to a general purpose Amazon S3 bucket. */
      createChannel: bindOperation(createChannelOperation()),
      /** Creates a Kinesis data stream. A stream captures and transports data records that are continuously emitted from different data sources or producers. Scale-out within a stream is explicitly supported by means of shards, which are uniquely identified groups of data records in a stream. Success means AWS accepted the request. */
      createStream: bindOperation(createStreamOperation()),
      /** Decreases the Kinesis data stream's retention period, which is the length of time data records are accessible after they are added to the stream. The minimum value of a stream's retention period is 24 hours. Success means AWS accepted the request. */
      decreaseStreamRetentionPeriod: bindOperation(
        decreaseStreamRetentionPeriodOperation(),
      ),
      /** Deletes the specified channel. Deleting a channel stops delivery from the source stream to the destination. Data already delivered to the destination is not deleted. Success means AWS accepted the request. */
      deleteChannel: bindOperation(deleteChannelOperation()),
      /** Delete a policy for the specified data stream or consumer. Request patterns can be one of the following: Success means AWS accepted the request. */
      deleteResourcePolicy: bindOperation(deleteResourcePolicyOperation()),
      /** Deletes a Kinesis data stream and all its shards and data. You must shut down any applications that are operating on the stream before you delete the stream. If an application attempts to operate on a deleted stream, it receives the exception ResourceNotFoundException. Success means AWS accepted the request. */
      deleteStream: bindOperation(deleteStreamOperation()),
      /** To deregister a consumer, provide its ARN. Alternatively, you can provide the ARN of the data stream and the name you gave the consumer when you registered it. You may also provide all three parameters, as long as they don't conflict with each other. If you don't know the name or ARN of the consumer that you want to deregister, you can use the ListStreamConsumers operation to get a list of the descriptions of all the consumers that are currently registered with a given data stream. The description of a consumer contains its name and ARN. Success means AWS accepted the request. */
      deregisterStreamConsumer: bindOperation(
        deregisterStreamConsumerOperation(),
      ),
      /** Describes the account-level settings for Amazon Kinesis Data Streams. This operation returns information about the minimum throughput billing commitments and other account-level configurations. */
      describeAccountSettings: bindOperation(
        describeAccountSettingsOperation(),
      ),
      /** Describes the specified channel, including its configuration and current status. */
      describeChannel: bindOperation(describeChannelOperation()),
      /** Describes the shard limits and usage for the account. */
      describeLimits: bindOperation(describeLimitsOperation()),
      /** Describes the specified Kinesis data stream. */
      describeStream: bindOperation(describeStreamOperation()),
      /** To get the description of a registered consumer, provide the ARN of the consumer. Alternatively, you can provide the ARN of the data stream and the name you gave the consumer when you registered it. You may also provide all three parameters, as long as they don't conflict with each other. If you don't know the name or ARN of the consumer that you want to describe, you can use the ListStreamConsumers operation to get a list of the descriptions of all the consumers that are currently registered with a given data stream. */
      describeStreamConsumer: bindOperation(describeStreamConsumerOperation()),
      /** Provides a summarized description of the specified Kinesis data stream without the shard list. */
      describeStreamSummary: bindOperation(describeStreamSummaryOperation()),
      /** Disables enhanced monitoring. */
      disableEnhancedMonitoring: bindOperation(
        disableEnhancedMonitoringOperation(),
      ),
      /** Enables enhanced Kinesis data stream monitoring for shard-level metrics. */
      enableEnhancedMonitoring: bindOperation(
        enableEnhancedMonitoringOperation(),
      ),
      /** Gets data records from a Kinesis data stream's shard. */
      getRecords: bindOperation(getRecordsOperation()),
      /** Returns a policy attached to the specified data stream or consumer. Request patterns can be one of the following: */
      getResourcePolicy: bindOperation(getResourcePolicyOperation()),
      /** Gets an Amazon Kinesis shard iterator. A shard iterator expires 5 minutes after it is returned to the requester. */
      getShardIterator: bindOperation(getShardIteratorOperation()),
      /** Increases the Kinesis data stream's retention period, which is the length of time data records are accessible after they are added to the stream. The maximum value of a stream's retention period is 8760 hours (365 days). Success means AWS accepted the request. */
      increaseStreamRetentionPeriod: bindOperation(
        increaseStreamRetentionPeriodOperation(),
      ),
      /** Lists the channels in your account. You can filter the results by source stream. The results are paginated. Use the NextToken value returned in the response to retrieve additional results. This call returns one page. Use listChannelsPages to read subsequent pages. */
      listChannels: bindOperation(listChannelsOperationDefinition),
      /** Lists the shards in a stream and provides information about each shard. This operation has a limit of 1000 transactions per second per data stream. */
      listShards: bindOperation(listShardsOperation()),
      /** Lists the consumers registered to receive data from a stream using enhanced fan-out, and provides information about each consumer. This call returns one page. Use listStreamConsumersPages to read subsequent pages. */
      listStreamConsumers: bindOperation(
        listStreamConsumersOperationDefinition,
      ),
      /** Lists your Kinesis data streams. This call returns one page. Use listStreamsPages to read subsequent pages. */
      listStreams: bindOperation(listStreamsOperationDefinition),
      /** List all tags added to the specified Kinesis resource. Each tag is a label consisting of a user-defined key and value. Tags can help you manage, identify, organize, search for, and filter resources. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Lists the tags for the specified Kinesis data stream. This operation has a limit of five transactions per second per account. */
      listTagsForStream: bindOperation(listTagsForStreamOperation()),
      /** Merges two adjacent shards in a Kinesis data stream and combines them into a single shard to reduce the stream's capacity to ingest and transport data. This API is only supported for the data streams with the provisioned capacity mode. Two shards are considered adjacent if the union of the hash key ranges for the two shards form a contiguous set with no gaps. For example, if you have two shards, one with a hash key range of 276...381 and the other with a hash key range of 382...454, then you could merge these two shards into a single shard that would have a hash key range of 276...454. After the merge, the single child shard receives data for all hash key values covered by the two parent shards. Success means AWS accepted the request. */
      mergeShards: bindOperation(mergeShardsOperation()),
      /** Writes a single data record into an Amazon Kinesis data stream. Call PutRecord to send data into the stream for real-time ingestion and subsequent processing, one record at a time. Each shard can support writes up to 1,000 records per second, up to a maximum data write total of 10 MiB per second. */
      putRecord: bindOperation(putRecordOperation()),
      /** Writes multiple data records into a Kinesis data stream in a single call (also referred to as a PutRecords request). Use this operation to send data into the stream for data ingestion and processing. */
      putRecords: bindOperation(putRecordsOperation()),
      /** Attaches a resource-based policy to a data stream or registered consumer. If you are using an identity other than the root user of the Amazon Web Services account that owns the resource, the calling identity must have the PutResourcePolicy permissions on the specified Kinesis Data Streams resource and belong to the owner's account in order to use this operation. If you don't have PutResourcePolicy permissions, Amazon Kinesis Data Streams returns a 403 Access Denied error. If you receive a ResourceNotFoundException, check to see if you passed a valid stream or consumer resource. Success means AWS accepted the request. */
      putResourcePolicy: bindOperation(putResourcePolicyOperation()),
      /** Registers a consumer with a Kinesis data stream. When you use this operation, the consumer you register can then call SubscribeToShard to receive data from the stream using enhanced fan-out, at a rate of up to 2 MiB per second for every shard you subscribe to. This rate is unaffected by the total number of consumers that read from the same stream. */
      registerStreamConsumer: bindOperation(registerStreamConsumerOperation()),
      /** Removes tags from the specified Kinesis data stream. Removed tags are deleted and cannot be recovered after this operation successfully completes. Success means AWS accepted the request. */
      removeTagsFromStream: bindOperation(removeTagsFromStreamOperation()),
      /** Splits a shard into two new shards in the Kinesis data stream, to increase the stream's capacity to ingest and transport data. SplitShard is called when there is a need to increase the overall capacity of a stream because of an expected increase in the volume of data records being ingested. This API is only supported for the data streams with the provisioned capacity mode. Success means AWS accepted the request. */
      splitShard: bindOperation(splitShardOperation()),
      /** Enables or updates server-side encryption using an Amazon Web Services KMS key for a specified stream. Success means AWS accepted the request. */
      startStreamEncryption: bindOperation(startStreamEncryptionOperation()),
      /** Disables server-side encryption for a specified stream. Success means AWS accepted the request. */
      stopStreamEncryption: bindOperation(stopStreamEncryptionOperation()),
      /** This operation establishes an HTTP/2 connection between the consumer you specify in the ConsumerARN parameter and the shard you specify in the ShardId parameter. After the connection is successfully established, Kinesis Data Streams pushes records from the shard to the consumer over this connection. Before you call this operation, call RegisterStreamConsumer to register the consumer with Kinesis Data Streams. Reading the stream starts the request. Stop reading to release the response. */
      subscribeToShard: bindEventStreamOperation(
        subscribeToShardOperation(),
        FxSchema.Union([
          FxSchema.Struct({
            eventType: FxSchema.Literal("InternalFailureException"),
            payload: awsJsonEventPayload(Schemas.InternalFailureException),
          }),
          FxSchema.Struct({
            eventType: FxSchema.Literal("KMSAccessDeniedException"),
            payload: awsJsonEventPayload(Schemas.KMSAccessDeniedException),
          }),
          FxSchema.Struct({
            eventType: FxSchema.Literal("KMSDisabledException"),
            payload: awsJsonEventPayload(Schemas.KMSDisabledException),
          }),
          FxSchema.Struct({
            eventType: FxSchema.Literal("KMSInvalidStateException"),
            payload: awsJsonEventPayload(Schemas.KMSInvalidStateException),
          }),
          FxSchema.Struct({
            eventType: FxSchema.Literal("KMSNotFoundException"),
            payload: awsJsonEventPayload(Schemas.KMSNotFoundException),
          }),
          FxSchema.Struct({
            eventType: FxSchema.Literal("KMSOptInRequired"),
            payload: awsJsonEventPayload(Schemas.KMSOptInRequired),
          }),
          FxSchema.Struct({
            eventType: FxSchema.Literal("KMSThrottlingException"),
            payload: awsJsonEventPayload(Schemas.KMSThrottlingException),
          }),
          FxSchema.Struct({
            eventType: FxSchema.Literal("ResourceInUseException"),
            payload: awsJsonEventPayload(Schemas.ResourceInUseException),
          }),
          FxSchema.Struct({
            eventType: FxSchema.Literal("ResourceNotFoundException"),
            payload: awsJsonEventPayload(Schemas.ResourceNotFoundException),
          }),
          FxSchema.Struct({
            eventType: FxSchema.Literal("SubscribeToShardEvent"),
            payload: awsJsonEventPayload(Schemas.SubscribeToShardEvent),
          }),
        ]).pipe(FxSchema.toTaggedUnion("eventType")),
        readAwsEventStream,
      ),
      /** Adds or updates tags for the specified Kinesis resource. Each tag is a label consisting of a user-defined key and value. Tags can help you manage, identify, organize, search for, and filter resources. You can assign up to 50 tags to a Kinesis resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes tags from the specified Kinesis resource. Removed tags are deleted and can't be recovered after this operation completes successfully. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates the account-level settings for Amazon Kinesis Data Streams. */
      updateAccountSettings: bindOperation(updateAccountSettingsOperation()),
      /** Updates the data freshness interval or the Amazon CloudWatch Logs configuration of an existing channel. You cannot change the destination, source stream, record format, schema, encryption configuration, or service execution role of an existing channel. To change any other setting, delete the channel and create a new one. */
      updateChannel: bindOperation(updateChannelOperation()),
      /** This allows you to update the MaxRecordSize of a single record that you can write to, and read from a stream. You can ingest and digest single records up to 10240 KiB. Success means AWS accepted the request. */
      updateMaxRecordSize: bindOperation(updateMaxRecordSizeOperation()),
      /** Updates the shard count of the specified stream to the specified number of shards. This API is only supported for the data streams with the provisioned capacity mode. */
      updateShardCount: bindOperation(updateShardCountOperation()),
      /** Updates the capacity mode of the data stream. Currently, in Kinesis Data Streams, you can choose between an on-demand capacity mode and a provisioned capacity mode for your data stream. Success means AWS accepted the request. */
      updateStreamMode: bindOperation(updateStreamModeOperation()),
      /** Updates the record distribution strategy for the specified Amazon Kinesis Data Streams on-demand data stream. The record distribution strategy determines how Amazon Kinesis Data Streams distributes records across the shards in a stream. Success means AWS accepted the request. */
      updateStreamRecordDistributionStrategy: bindOperation(
        updateStreamRecordDistributionStrategyOperation(),
      ),
      /** Updates the warm throughput configuration for the specified Amazon Kinesis Data Streams on-demand data stream. Updates the warm throughput configuration for the specified on-demand data stream. Use this operation to scale your stream to a specified throughput level before anticipated traffic spikes, or to release excess capacity after traffic has decreased. */
      updateStreamWarmThroughput: bindOperation(
        updateStreamWarmThroughputOperation(),
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listChannelsPages: bindOperationPages(listChannelsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listStreamConsumersPages: bindOperationPages(
        listStreamConsumersOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listStreamsPages: bindOperationPages(listStreamsOperationDefinition),
    };
  },
);
