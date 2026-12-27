import { readAwsEventStream } from "@nomoss/aws-sdk-core/event-stream";
import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import {
  awsJsonEventPayload,
  awsJsonRpcEmptyOutput,
} from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { asJson, StreamUint8Array } from "effect/http-api/HttpApiSchema";
import { Literal, Struct, toTaggedUnion, Union } from "effect/Schema";
import {
  AccessDeniedException,
  AcknowledgeDeadLetterQueueRecordsInput,
  AcknowledgeDeadLetterQueueRecordsOutput,
  AcknowledgeQueueRecordsInput,
  AcknowledgeQueueRecordsOutput,
  AddTagsToStreamInput,
  CreateChannelInput,
  CreateChannelOutput,
  CreateQueueInput,
  CreateQueueOutput,
  CreateStreamInput,
  DecreaseStreamRetentionPeriodInput,
  DeleteChannelInput,
  DeleteQueueInput,
  DeleteResourcePolicyInput,
  DeleteStreamInput,
  DeregisterStreamConsumerInput,
  DescribeAccountSettingsInput,
  DescribeAccountSettingsOutput,
  DescribeChannelInput,
  DescribeChannelOutput,
  DescribeLimitsInput,
  DescribeLimitsOutput,
  DescribeQueueInput,
  DescribeQueueOutput,
  DescribeStreamConsumerInput,
  DescribeStreamConsumerOutput,
  DescribeStreamInput,
  DescribeStreamOutput,
  DescribeStreamSummaryInput,
  DescribeStreamSummaryOutput,
  DisableEnhancedMonitoringInput,
  DryRunOperationException,
  EnableEnhancedMonitoringInput,
  EnhancedMonitoringOutput,
  ExpiredIteratorException,
  ExpiredNextTokenException,
  GetRecordsInput,
  GetRecordsOutput,
  GetResourcePolicyInput,
  GetResourcePolicyOutput,
  GetShardIteratorInput,
  GetShardIteratorOutput,
  IncreaseStreamRetentionPeriodInput,
  InternalFailureException,
  InvalidArgumentException,
  KMSAccessDeniedException,
  KMSDisabledException,
  KMSInvalidStateException,
  KMSNotFoundException,
  KMSOptInRequired,
  KMSThrottlingException,
  LimitExceededException,
  ListChannelsInput,
  ListChannelsOutput,
  ListQueuesInput,
  ListQueuesOutput,
  ListShardsInput,
  ListShardsOutput,
  ListStreamConsumersInput,
  ListStreamConsumersOutput,
  ListStreamsInput,
  ListStreamsOutput,
  ListTagsForResourceInput,
  ListTagsForResourceOutput,
  ListTagsForStreamInput,
  ListTagsForStreamOutput,
  MergeShardsInput,
  ProvisionedThroughputExceededException,
  PutRecordInput,
  PutRecordOutput,
  PutRecordsInput,
  PutRecordsOutput,
  PutResourcePolicyInput,
  ReceiveDeadLetterQueueRecordsInput,
  ReceiveDeadLetterQueueRecordsOutput,
  ReceiveQueueRecordsInput,
  ReceiveQueueRecordsOutput,
  RegisterStreamConsumerInput,
  RegisterStreamConsumerOutput,
  RemoveTagsFromStreamInput,
  ResourceInUseException,
  ResourceNotFoundException,
  RestoreDeadLetterQueueRecordsInput,
  RestoreDeadLetterQueueRecordsOutput,
  SplitShardInput,
  StartStreamEncryptionInput,
  StopStreamEncryptionInput,
  SubscribeToShardEvent,
  SubscribeToShardInput,
  TagResourceInput,
  ThrottlingException,
  UntagResourceInput,
  UpdateAccountSettingsInput,
  UpdateAccountSettingsOutput,
  UpdateChannelInput,
  UpdateChannelOutput,
  UpdateDeadLetterQueueRecordsVisibilityInput,
  UpdateDeadLetterQueueRecordsVisibilityOutput,
  UpdateMaxRecordSizeInput,
  UpdateQueueInput,
  UpdateQueueOutput,
  UpdateQueueRecordsVisibilityInput,
  UpdateQueueRecordsVisibilityOutput,
  UpdateShardCountInput,
  UpdateShardCountOutput,
  UpdateStreamModeInput,
  UpdateStreamRecordDistributionStrategyInput,
  UpdateStreamWarmThroughputInput,
  UpdateStreamWarmThroughputOutput,
  ValidationException,
} from "./schemas.js";

export const kinesisService: AwsServiceDefinition = {
  service: "com.amazonaws.kinesis#Kinesis_20131202",
  version: "2013-12-02",
  protocol: "awsJson1_1",
  signingName: "kinesis",
  routes: [
    {
      operations: [
        "AcknowledgeDeadLetterQueueRecords",
        "AcknowledgeQueueRecords",
        "ReceiveDeadLetterQueueRecords",
        "ReceiveQueueRecords",
        "RestoreDeadLetterQueueRecords",
        "UpdateDeadLetterQueueRecordsVisibility",
        "UpdateQueueRecordsVisibility",
        "CreateQueue",
        "ListQueues",
        "DeleteQueue",
        "DescribeQueue",
        "UpdateQueue",
      ],
      routes: {
        standard: [
          {
            locations: ["aws", "aws-us-gov"],
            url: "https://kinesis-queues.{region}.amazonaws.com",
          },
          {
            locations: ["aws-cn"],
            url: "https://kinesis-queues.{region}.amazonaws.com.cn",
          },
          {
            locations: ["aws-iso"],
            url: "https://kinesis-queues.{region}.c2s.ic.gov",
          },
          {
            locations: ["aws-iso-b"],
            url: "https://kinesis-queues.{region}.sc2s.sgov.gov",
          },
          {
            locations: ["aws-iso-f"],
            url: "https://kinesis-queues.{region}.csp.hci.ic.gov",
          },
          {
            locations: ["aws-eusc"],
            url: "https://kinesis-queues.{region}.amazonaws.eu",
          },
        ],
        fips: [
          {
            locations: ["aws", "aws-us-gov"],
            url: "https://kinesis-queues-fips.{region}.amazonaws.com",
          },
          {
            locations: ["aws-cn"],
            url: "https://kinesis-queues-fips.{region}.amazonaws.com.cn",
          },
          {
            locations: ["aws-iso"],
            url: "https://kinesis-queues-fips.{region}.c2s.ic.gov",
          },
          {
            locations: ["aws-iso-b"],
            url: "https://kinesis-queues-fips.{region}.sc2s.sgov.gov",
          },
          {
            locations: ["aws-iso-f"],
            url: "https://kinesis-queues-fips.{region}.csp.hci.ic.gov",
          },
          {
            locations: ["aws-eusc"],
            url: "https://kinesis-queues-fips.{region}.amazonaws.eu",
          },
        ],
        dualStack: [
          {
            locations: ["aws", "aws-us-gov"],
            url: "https://kinesis-queues.{region}.api.aws",
          },
          {
            locations: ["aws-cn"],
            url: "https://kinesis-queues.{region}.api.amazonwebservices.com.cn",
          },
          {
            locations: ["aws-iso"],
            url: "https://kinesis-queues.{region}.api.aws.ic.gov",
          },
          {
            locations: ["aws-iso-b"],
            url: "https://kinesis-queues.{region}.api.aws.scloud",
          },
          {
            locations: ["aws-iso-f"],
            url: "https://kinesis-queues.{region}.api.aws.hci.ic.gov",
          },
          {
            locations: ["aws-eusc"],
            url: "https://kinesis-queues.{region}.api.amazonwebservices.eu",
          },
        ],
        fipsDualStack: [
          {
            locations: ["aws", "aws-us-gov"],
            url: "https://kinesis-queues-fips.{region}.api.aws",
          },
          {
            locations: ["aws-cn"],
            url: "https://kinesis-queues-fips.{region}.api.amazonwebservices.com.cn",
          },
          {
            locations: ["aws-iso"],
            url: "https://kinesis-queues-fips.{region}.api.aws.ic.gov",
          },
          {
            locations: ["aws-iso-b"],
            url: "https://kinesis-queues-fips.{region}.api.aws.scloud",
          },
          {
            locations: ["aws-iso-f"],
            url: "https://kinesis-queues-fips.{region}.api.aws.hci.ic.gov",
          },
          {
            locations: ["aws-eusc"],
            url: "https://kinesis-queues-fips.{region}.api.amazonwebservices.eu",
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
    {
      operations: ["SubscribeToShard"],
      routes: {
        _tag: "ArnAccount",
        member: "ConsumerARN",
        service: "kinesis",
        routes: {
          standard: [
            {
              locations: ["aws", "aws-us-gov"],
              url: "https://{account}.data-kinesis.{region}.amazonaws.com",
            },
            {
              locations: ["aws-cn"],
              url: "https://{account}.data-kinesis.{region}.amazonaws.com.cn",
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
              url: "https://{account}.data-kinesis.{region}.csp.hci.ic.gov",
            },
            {
              locations: ["aws-eusc"],
              url: "https://{account}.data-kinesis.{region}.amazonaws.eu",
            },
          ],
          fips: [
            {
              locations: ["aws", "aws-us-gov"],
              url: "https://{account}.data-kinesis-fips.{region}.amazonaws.com",
            },
            {
              locations: ["aws-cn"],
              url: "https://{account}.data-kinesis-fips.{region}.amazonaws.com.cn",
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
              url: "https://{account}.data-kinesis-fips.{region}.csp.hci.ic.gov",
            },
            {
              locations: ["aws-eusc"],
              url: "https://{account}.data-kinesis-fips.{region}.amazonaws.eu",
            },
          ],
          dualStack: [
            {
              locations: ["aws", "aws-us-gov"],
              url: "https://{account}.data-kinesis.{region}.api.aws",
            },
            {
              locations: ["aws-cn"],
              url: "https://{account}.data-kinesis.{region}.api.amazonwebservices.com.cn",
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
              url: "https://{account}.data-kinesis.{region}.api.aws.hci.ic.gov",
            },
            {
              locations: ["aws-eusc"],
              url: "https://{account}.data-kinesis.{region}.api.amazonwebservices.eu",
            },
          ],
          fipsDualStack: [
            {
              locations: ["aws", "aws-us-gov"],
              url: "https://{account}.data-kinesis-fips.{region}.api.aws",
            },
            {
              locations: ["aws-cn"],
              url: "https://{account}.data-kinesis-fips.{region}.api.amazonwebservices.com.cn",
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
              url: "https://{account}.data-kinesis-fips.{region}.api.aws.hci.ic.gov",
            },
            {
              locations: ["aws-eusc"],
              url: "https://{account}.data-kinesis-fips.{region}.api.amazonwebservices.eu",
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
    },
  ],
};

const kinesisErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const kinesisErrorInvalidArgumentException = {
  name: "InvalidArgumentException",
  retryable: null,
  schema: InvalidArgumentException,
};

const kinesisErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const kinesisErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: ThrottlingException,
};

const kinesisErrorInternalFailureException = {
  name: "InternalFailureException",
  retryable: null,
  schema: InternalFailureException,
};

const kinesisErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: LimitExceededException,
};

const kinesisErrorResourceInUseException = {
  name: "ResourceInUseException",
  retryable: null,
  schema: ResourceInUseException,
};

const kinesisErrorKMSAccessDeniedException = {
  name: "KMSAccessDeniedException",
  retryable: null,
  schema: KMSAccessDeniedException,
};

const kinesisErrorKMSDisabledException = {
  name: "KMSDisabledException",
  retryable: null,
  schema: KMSDisabledException,
};

const kinesisErrorKMSInvalidStateException = {
  name: "KMSInvalidStateException",
  retryable: null,
  schema: KMSInvalidStateException,
};

const kinesisErrorKMSNotFoundException = {
  name: "KMSNotFoundException",
  retryable: null,
  schema: KMSNotFoundException,
};

const kinesisErrorKMSOptInRequired = {
  name: "KMSOptInRequired",
  retryable: null,
  schema: KMSOptInRequired,
};

const kinesisErrorKMSThrottlingException = {
  name: "KMSThrottlingException",
  retryable: null,
  schema: KMSThrottlingException,
};

const kinesisErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const kinesisErrorDryRunOperationException = {
  name: "DryRunOperationException",
  retryable: null,
  schema: DryRunOperationException,
};

const kinesisErrorExpiredIteratorException = {
  name: "ExpiredIteratorException",
  retryable: null,
  schema: ExpiredIteratorException,
};

const kinesisErrorProvisionedThroughputExceededException = {
  name: "ProvisionedThroughputExceededException",
  retryable: null,
  schema: ProvisionedThroughputExceededException,
};

const kinesisErrorExpiredNextTokenException = {
  name: "ExpiredNextTokenException",
  retryable: null,
  schema: ExpiredNextTokenException,
};

const acknowledgeDeadLetterQueueRecordsOperation = () =>
  ({
    name: "AcknowledgeDeadLetterQueueRecords",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Kinesis_20131202.AcknowledgeDeadLetterQueueRecords",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: AcknowledgeDeadLetterQueueRecordsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AcknowledgeDeadLetterQueueRecordsInput,
    output: AcknowledgeDeadLetterQueueRecordsOutput,
    errors: [
      kinesisErrorAccessDeniedException,
      kinesisErrorInvalidArgumentException,
      kinesisErrorResourceNotFoundException,
      kinesisErrorThrottlingException,
      kinesisErrorInternalFailureException,
    ],
  }) as const;

const acknowledgeQueueRecordsOperation = () =>
  ({
    name: "AcknowledgeQueueRecords",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Kinesis_20131202.AcknowledgeQueueRecords",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: AcknowledgeQueueRecordsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AcknowledgeQueueRecordsInput,
    output: AcknowledgeQueueRecordsOutput,
    errors: [
      kinesisErrorAccessDeniedException,
      kinesisErrorInvalidArgumentException,
      kinesisErrorResourceNotFoundException,
      kinesisErrorThrottlingException,
      kinesisErrorInternalFailureException,
    ],
  }) as const;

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
      payload: AddTagsToStreamInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AddTagsToStreamInput,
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
      payload: CreateChannelInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateChannelInput,
    output: CreateChannelOutput,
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

const createQueueOperation = () =>
  ({
    name: "CreateQueue",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Kinesis_20131202.CreateQueue",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateQueueInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateQueueInput,
    output: CreateQueueOutput,
    errors: [
      kinesisErrorAccessDeniedException,
      kinesisErrorInvalidArgumentException,
      kinesisErrorLimitExceededException,
      kinesisErrorResourceInUseException,
      kinesisErrorResourceNotFoundException,
      kinesisErrorValidationException,
      kinesisErrorInternalFailureException,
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
      payload: CreateStreamInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateStreamInput,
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
      payload: DecreaseStreamRetentionPeriodInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DecreaseStreamRetentionPeriodInput,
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
      payload: DeleteChannelInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteChannelInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      kinesisErrorAccessDeniedException,
      kinesisErrorInvalidArgumentException,
      kinesisErrorLimitExceededException,
      kinesisErrorResourceNotFoundException,
      kinesisErrorValidationException,
    ],
  }) as const;

const deleteQueueOperation = () =>
  ({
    name: "DeleteQueue",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Kinesis_20131202.DeleteQueue",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteQueueInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteQueueInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      kinesisErrorAccessDeniedException,
      kinesisErrorInvalidArgumentException,
      kinesisErrorLimitExceededException,
      kinesisErrorResourceNotFoundException,
      kinesisErrorValidationException,
      kinesisErrorInternalFailureException,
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
      payload: DeleteResourcePolicyInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteResourcePolicyInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      kinesisErrorAccessDeniedException,
      kinesisErrorInvalidArgumentException,
      kinesisErrorLimitExceededException,
      kinesisErrorResourceInUseException,
      kinesisErrorResourceNotFoundException,
      kinesisErrorValidationException,
      kinesisErrorInternalFailureException,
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
      payload: DeleteStreamInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteStreamInput,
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
      payload: DeregisterStreamConsumerInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeregisterStreamConsumerInput,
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
      payload: DescribeAccountSettingsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeAccountSettingsInput,
    output: DescribeAccountSettingsOutput,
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
      payload: DescribeChannelInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeChannelInput,
    output: DescribeChannelOutput,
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
      payload: DescribeLimitsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeLimitsInput,
    output: DescribeLimitsOutput,
    errors: [kinesisErrorLimitExceededException],
  }) as const;

const describeQueueOperation = () =>
  ({
    name: "DescribeQueue",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Kinesis_20131202.DescribeQueue",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeQueueInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeQueueInput,
    output: DescribeQueueOutput,
    errors: [
      kinesisErrorAccessDeniedException,
      kinesisErrorInvalidArgumentException,
      kinesisErrorLimitExceededException,
      kinesisErrorResourceNotFoundException,
      kinesisErrorValidationException,
      kinesisErrorInternalFailureException,
    ],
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
      payload: DescribeStreamInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeStreamInput,
    output: DescribeStreamOutput,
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
      payload: DescribeStreamConsumerInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeStreamConsumerInput,
    output: DescribeStreamConsumerOutput,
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
      payload: DescribeStreamSummaryInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeStreamSummaryInput,
    output: DescribeStreamSummaryOutput,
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
      payload: DisableEnhancedMonitoringInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DisableEnhancedMonitoringInput,
    output: EnhancedMonitoringOutput,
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
      payload: EnableEnhancedMonitoringInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: EnableEnhancedMonitoringInput,
    output: EnhancedMonitoringOutput,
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
      payload: GetRecordsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetRecordsInput,
    output: GetRecordsOutput,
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
      payload: GetResourcePolicyInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetResourcePolicyInput,
    output: GetResourcePolicyOutput,
    errors: [
      kinesisErrorAccessDeniedException,
      kinesisErrorInvalidArgumentException,
      kinesisErrorLimitExceededException,
      kinesisErrorResourceInUseException,
      kinesisErrorResourceNotFoundException,
      kinesisErrorValidationException,
      kinesisErrorInternalFailureException,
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
      payload: GetShardIteratorInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetShardIteratorInput,
    output: GetShardIteratorOutput,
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
      payload: IncreaseStreamRetentionPeriodInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: IncreaseStreamRetentionPeriodInput,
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
      payload: ListChannelsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListChannelsInput,
    output: ListChannelsOutput,
    errors: [
      kinesisErrorAccessDeniedException,
      kinesisErrorExpiredNextTokenException,
      kinesisErrorInvalidArgumentException,
      kinesisErrorLimitExceededException,
      kinesisErrorValidationException,
    ],
  }) as const;

const listQueuesOperation = () =>
  ({
    name: "ListQueues",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Kinesis_20131202.ListQueues",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListQueuesInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListQueuesInput,
    output: ListQueuesOutput,
    errors: [
      kinesisErrorAccessDeniedException,
      kinesisErrorExpiredNextTokenException,
      kinesisErrorInvalidArgumentException,
      kinesisErrorLimitExceededException,
      kinesisErrorValidationException,
      kinesisErrorInternalFailureException,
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
      payload: ListShardsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListShardsInput,
    output: ListShardsOutput,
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
      payload: ListStreamConsumersInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListStreamConsumersInput,
    output: ListStreamConsumersOutput,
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
      payload: ListStreamsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListStreamsInput,
    output: ListStreamsOutput,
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
      payload: ListTagsForResourceInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListTagsForResourceInput,
    output: ListTagsForResourceOutput,
    errors: [
      kinesisErrorAccessDeniedException,
      kinesisErrorInvalidArgumentException,
      kinesisErrorLimitExceededException,
      kinesisErrorResourceInUseException,
      kinesisErrorResourceNotFoundException,
      kinesisErrorValidationException,
      kinesisErrorInternalFailureException,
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
      payload: ListTagsForStreamInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListTagsForStreamInput,
    output: ListTagsForStreamOutput,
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
      payload: MergeShardsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: MergeShardsInput,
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
      payload: PutRecordInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PutRecordInput,
    output: PutRecordOutput,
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
      payload: PutRecordsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PutRecordsInput,
    output: PutRecordsOutput,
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
      payload: PutResourcePolicyInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PutResourcePolicyInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      kinesisErrorAccessDeniedException,
      kinesisErrorInvalidArgumentException,
      kinesisErrorLimitExceededException,
      kinesisErrorResourceInUseException,
      kinesisErrorResourceNotFoundException,
      kinesisErrorValidationException,
      kinesisErrorInternalFailureException,
    ],
  }) as const;

const receiveDeadLetterQueueRecordsOperation = () =>
  ({
    name: "ReceiveDeadLetterQueueRecords",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Kinesis_20131202.ReceiveDeadLetterQueueRecords",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: ReceiveDeadLetterQueueRecordsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ReceiveDeadLetterQueueRecordsInput,
    output: ReceiveDeadLetterQueueRecordsOutput,
    errors: [
      kinesisErrorAccessDeniedException,
      kinesisErrorInvalidArgumentException,
      kinesisErrorKMSAccessDeniedException,
      kinesisErrorKMSDisabledException,
      kinesisErrorKMSInvalidStateException,
      kinesisErrorKMSNotFoundException,
      kinesisErrorKMSOptInRequired,
      kinesisErrorKMSThrottlingException,
      kinesisErrorResourceNotFoundException,
      kinesisErrorThrottlingException,
      kinesisErrorInternalFailureException,
    ],
  }) as const;

const receiveQueueRecordsOperation = () =>
  ({
    name: "ReceiveQueueRecords",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Kinesis_20131202.ReceiveQueueRecords",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: ReceiveQueueRecordsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ReceiveQueueRecordsInput,
    output: ReceiveQueueRecordsOutput,
    errors: [
      kinesisErrorAccessDeniedException,
      kinesisErrorInvalidArgumentException,
      kinesisErrorKMSAccessDeniedException,
      kinesisErrorKMSDisabledException,
      kinesisErrorKMSInvalidStateException,
      kinesisErrorKMSNotFoundException,
      kinesisErrorKMSOptInRequired,
      kinesisErrorKMSThrottlingException,
      kinesisErrorResourceNotFoundException,
      kinesisErrorThrottlingException,
      kinesisErrorInternalFailureException,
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
      payload: RegisterStreamConsumerInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: RegisterStreamConsumerInput,
    output: RegisterStreamConsumerOutput,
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
      payload: RemoveTagsFromStreamInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: RemoveTagsFromStreamInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      kinesisErrorAccessDeniedException,
      kinesisErrorInvalidArgumentException,
      kinesisErrorLimitExceededException,
      kinesisErrorResourceInUseException,
      kinesisErrorResourceNotFoundException,
    ],
  }) as const;

const restoreDeadLetterQueueRecordsOperation = () =>
  ({
    name: "RestoreDeadLetterQueueRecords",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Kinesis_20131202.RestoreDeadLetterQueueRecords",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: RestoreDeadLetterQueueRecordsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: RestoreDeadLetterQueueRecordsInput,
    output: RestoreDeadLetterQueueRecordsOutput,
    errors: [
      kinesisErrorAccessDeniedException,
      kinesisErrorInvalidArgumentException,
      kinesisErrorResourceNotFoundException,
      kinesisErrorThrottlingException,
      kinesisErrorInternalFailureException,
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
      payload: SplitShardInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: SplitShardInput,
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
      payload: StartStreamEncryptionInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StartStreamEncryptionInput,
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
      payload: StopStreamEncryptionInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StopStreamEncryptionInput,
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
      payload: SubscribeToShardInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: SubscribeToShardInput,
    output: StreamUint8Array({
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
      payload: TagResourceInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: TagResourceInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      kinesisErrorAccessDeniedException,
      kinesisErrorInvalidArgumentException,
      kinesisErrorLimitExceededException,
      kinesisErrorResourceInUseException,
      kinesisErrorResourceNotFoundException,
      kinesisErrorValidationException,
      kinesisErrorInternalFailureException,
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
      payload: UntagResourceInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UntagResourceInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      kinesisErrorAccessDeniedException,
      kinesisErrorInvalidArgumentException,
      kinesisErrorLimitExceededException,
      kinesisErrorResourceInUseException,
      kinesisErrorResourceNotFoundException,
      kinesisErrorValidationException,
      kinesisErrorInternalFailureException,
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
      payload: UpdateAccountSettingsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateAccountSettingsInput,
    output: UpdateAccountSettingsOutput,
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
      payload: UpdateChannelInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateChannelInput,
    output: UpdateChannelOutput,
    errors: [
      kinesisErrorAccessDeniedException,
      kinesisErrorInvalidArgumentException,
      kinesisErrorLimitExceededException,
      kinesisErrorResourceInUseException,
      kinesisErrorResourceNotFoundException,
      kinesisErrorValidationException,
    ],
  }) as const;

const updateDeadLetterQueueRecordsVisibilityOperation = () =>
  ({
    name: "UpdateDeadLetterQueueRecordsVisibility",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Kinesis_20131202.UpdateDeadLetterQueueRecordsVisibility",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateDeadLetterQueueRecordsVisibilityInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateDeadLetterQueueRecordsVisibilityInput,
    output: UpdateDeadLetterQueueRecordsVisibilityOutput,
    errors: [
      kinesisErrorAccessDeniedException,
      kinesisErrorInvalidArgumentException,
      kinesisErrorResourceNotFoundException,
      kinesisErrorThrottlingException,
      kinesisErrorInternalFailureException,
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
      payload: UpdateMaxRecordSizeInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateMaxRecordSizeInput,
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

const updateQueueOperation = () =>
  ({
    name: "UpdateQueue",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Kinesis_20131202.UpdateQueue",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateQueueInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateQueueInput,
    output: UpdateQueueOutput,
    errors: [
      kinesisErrorAccessDeniedException,
      kinesisErrorInvalidArgumentException,
      kinesisErrorLimitExceededException,
      kinesisErrorResourceInUseException,
      kinesisErrorResourceNotFoundException,
      kinesisErrorValidationException,
      kinesisErrorInternalFailureException,
    ],
  }) as const;

const updateQueueRecordsVisibilityOperation = () =>
  ({
    name: "UpdateQueueRecordsVisibility",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Kinesis_20131202.UpdateQueueRecordsVisibility",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateQueueRecordsVisibilityInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateQueueRecordsVisibilityInput,
    output: UpdateQueueRecordsVisibilityOutput,
    errors: [
      kinesisErrorAccessDeniedException,
      kinesisErrorInvalidArgumentException,
      kinesisErrorResourceNotFoundException,
      kinesisErrorThrottlingException,
      kinesisErrorInternalFailureException,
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
      payload: UpdateShardCountInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateShardCountInput,
    output: UpdateShardCountOutput,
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
      payload: UpdateStreamModeInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateStreamModeInput,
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
      payload: UpdateStreamRecordDistributionStrategyInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateStreamRecordDistributionStrategyInput,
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
      payload: UpdateStreamWarmThroughputInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateStreamWarmThroughputInput,
    output: UpdateStreamWarmThroughputOutput,
    errors: [
      kinesisErrorAccessDeniedException,
      kinesisErrorInvalidArgumentException,
      kinesisErrorLimitExceededException,
      kinesisErrorResourceInUseException,
      kinesisErrorResourceNotFoundException,
      kinesisErrorValidationException,
    ],
  }) as const;

/** Acknowledges up to 10 dead-letter records in the specified queue, so the queue doesn't return them again. The result for each entry is reported individually in the response. */
export const makeAcknowledgeDeadLetterQueueRecords = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisService)(
      acknowledgeDeadLetterQueueRecordsOperation(),
    ),
  );

/** Acknowledges up to 10 records from the specified queue. After a record is acknowledged, the queue does not deliver it again. The result for each entry is reported individually in the response. */
export const makeAcknowledgeQueueRecords = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisService)(acknowledgeQueueRecordsOperation()),
  );

/** Adds or updates tags for the specified Kinesis data stream. You can assign up to 50 tags to a data stream. Success means AWS accepted the request. */
export const makeAddTagsToStream = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisService)(addTagsToStreamOperation()),
  );

/** Creates a channel that delivers records from a Kinesis data stream to a destination. A channel reads records from the specified stream and writes them to streaming tables on Apache Iceberg (Amazon S3 Tables) or to a general purpose Amazon S3 bucket. */
export const makeCreateChannel = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisService)(createChannelOperation()),
  );

/** Creates a queue on the specified data stream. A queue delivers records from the stream to a queue consumer, tracks the delivery state of each record, and redelivers any record that is not acknowledged before its visibility timeout expires. */
export const makeCreateQueue = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisService)(createQueueOperation()),
  );

/** Creates a Kinesis data stream. A stream captures and transports data records that are continuously emitted from different data sources or producers. Scale-out within a stream is explicitly supported by means of shards, which are uniquely identified groups of data records in a stream. Success means AWS accepted the request. */
export const makeCreateStream = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisService)(createStreamOperation()),
  );

/** Decreases the Kinesis data stream's retention period, which is the length of time data records are accessible after they are added to the stream. The minimum value of a stream's retention period is 24 hours. Success means AWS accepted the request. */
export const makeDecreaseStreamRetentionPeriod = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisService)(decreaseStreamRetentionPeriodOperation()),
  );

/** Deletes the specified channel. Deleting a channel stops delivery from the source stream to the destination. Data already delivered to the destination is not deleted. Success means AWS accepted the request. */
export const makeDeleteChannel = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisService)(deleteChannelOperation()),
  );

/** Deletes the specified queue. Records that are in flight when you delete the queue are not delivered again, and receipt handles issued by the queue stop being valid. Success means AWS accepted the request. */
export const makeDeleteQueue = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisService)(deleteQueueOperation()),
  );

/** Delete a policy for the specified data stream, consumer, or queue. Request patterns can be one of the following: Success means AWS accepted the request. */
export const makeDeleteResourcePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisService)(deleteResourcePolicyOperation()),
  );

/** Deletes a Kinesis data stream and all its shards and data. You must shut down any applications that are operating on the stream before you delete the stream. If an application attempts to operate on a deleted stream, it receives the exception ResourceNotFoundException. Success means AWS accepted the request. */
export const makeDeleteStream = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisService)(deleteStreamOperation()),
  );

/** To deregister a consumer, provide its ARN. Alternatively, you can provide the ARN of the data stream and the name you gave the consumer when you registered it. You may also provide all three parameters, as long as they don't conflict with each other. If you don't know the name or ARN of the consumer that you want to deregister, you can use the ListStreamConsumers operation to get a list of the descriptions of all the consumers that are currently registered with a given data stream. The description of a consumer contains its name and ARN. Success means AWS accepted the request. */
export const makeDeregisterStreamConsumer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisService)(deregisterStreamConsumerOperation()),
  );

/** Describes the account-level settings for Amazon Kinesis Data Streams. This operation returns information about the minimum throughput billing commitments and other account-level configurations. */
export const makeDescribeAccountSettings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisService)(describeAccountSettingsOperation()),
  );

/** Describes the specified channel, including its configuration and current status. */
export const makeDescribeChannel = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisService)(describeChannelOperation()),
  );

/** Describes the shard limits and usage for the account. */
export const makeDescribeLimits = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisService)(describeLimitsOperation()),
  );

/** Returns a description of the specified queue, including its status, the data stream it delivers records from, and its configuration attributes. */
export const makeDescribeQueue = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisService)(describeQueueOperation()),
  );

/** Describes the specified Kinesis data stream. */
export const makeDescribeStream = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisService)(describeStreamOperation()),
  );

/** To get the description of a registered consumer, provide the ARN of the consumer. Alternatively, you can provide the ARN of the data stream and the name you gave the consumer when you registered it. You may also provide all three parameters, as long as they don't conflict with each other. If you don't know the name or ARN of the consumer that you want to describe, you can use the ListStreamConsumers operation to get a list of the descriptions of all the consumers that are currently registered with a given data stream. */
export const makeDescribeStreamConsumer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisService)(describeStreamConsumerOperation()),
  );

/** Provides a summarized description of the specified Kinesis data stream without the shard list. */
export const makeDescribeStreamSummary = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisService)(describeStreamSummaryOperation()),
  );

/** Disables enhanced monitoring. */
export const makeDisableEnhancedMonitoring = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisService)(disableEnhancedMonitoringOperation()),
  );

/** Enables enhanced Kinesis data stream monitoring for shard-level metrics. */
export const makeEnableEnhancedMonitoring = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisService)(enableEnhancedMonitoringOperation()),
  );

/** Gets data records from a Kinesis data stream's shard. */
export const makeGetRecords = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisService)(getRecordsOperation()),
  );

/** Returns a policy attached to the specified data stream, consumer, or queue. Request patterns can be one of the following: */
export const makeGetResourcePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisService)(getResourcePolicyOperation()),
  );

/** Gets an Amazon Kinesis shard iterator. A shard iterator expires 5 minutes after it is returned to the requester. */
export const makeGetShardIterator = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisService)(getShardIteratorOperation()),
  );

/** Increases the Kinesis data stream's retention period, which is the length of time data records are accessible after they are added to the stream. The maximum value of a stream's retention period is 8760 hours (365 days). Success means AWS accepted the request. */
export const makeIncreaseStreamRetentionPeriod = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisService)(increaseStreamRetentionPeriodOperation()),
  );

/** Lists the channels in your account. You can filter the results by source stream. The results are paginated. Use the NextToken value returned in the response to retrieve additional results. This call returns one page. Use listChannelsPages to read subsequent pages. */
export const makeListChannels = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisService)(listChannelsOperation()),
  );

/** Returns a summary of each queue in the Amazon Web Services account and Region used by the request. Use StreamFilter to list only the queues on a particular data stream. This call returns one page. Use listQueuesPages to read subsequent pages. */
export const makeListQueues = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisService)(listQueuesOperation()),
  );

/** Lists the shards in a stream and provides information about each shard. This operation has a limit of 1000 transactions per second per data stream. */
export const makeListShards = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisService)(listShardsOperation()),
  );

/** Lists the consumers registered to receive data from a stream using enhanced fan-out, and provides information about each consumer. This call returns one page. Use listStreamConsumersPages to read subsequent pages. */
export const makeListStreamConsumers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisService)(listStreamConsumersOperation()),
  );

/** Lists your Kinesis data streams. This call returns one page. Use listStreamsPages to read subsequent pages. */
export const makeListStreams = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisService)(listStreamsOperation()),
  );

/** List all tags added to the specified Kinesis resource. Each tag is a label consisting of a user-defined key and value. Tags can help you manage, identify, organize, search for, and filter resources. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisService)(listTagsForResourceOperation()),
  );

/** Lists the tags for the specified Kinesis data stream. This operation has a limit of five transactions per second per account. */
export const makeListTagsForStream = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisService)(listTagsForStreamOperation()),
  );

/** Merges two adjacent shards in a Kinesis data stream and combines them into a single shard to reduce the stream's capacity to ingest and transport data. This API is only supported for the data streams with the provisioned capacity mode. Two shards are considered adjacent if the union of the hash key ranges for the two shards form a contiguous set with no gaps. For example, if you have two shards, one with a hash key range of 276...381 and the other with a hash key range of 382...454, then you could merge these two shards into a single shard that would have a hash key range of 276...454. After the merge, the single child shard receives data for all hash key values covered by the two parent shards. Success means AWS accepted the request. */
export const makeMergeShards = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisService)(mergeShardsOperation()),
  );

/** Writes a single data record into an Amazon Kinesis data stream. Call PutRecord to send data into the stream for real-time ingestion and subsequent processing, one record at a time. Each shard can support writes up to 1,000 records per second, up to a maximum data write total of 10 MiB per second. */
export const makePutRecord = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisService)(putRecordOperation()),
  );

/** Writes multiple data records into a Kinesis data stream in a single call (also referred to as a PutRecords request). Use this operation to send data into the stream for data ingestion and processing. */
export const makePutRecords = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisService)(putRecordsOperation()),
  );

/** Attaches a resource-based policy to a data stream, a queue, or an enhanced fan-out consumer. If you are using an identity other than the root user of the Amazon Web Services account that owns the resource, the calling identity must have the PutResourcePolicy permissions on the specified Kinesis Data Streams resource and belong to the owner's account in order to use this operation. If you don't have PutResourcePolicy permissions, Amazon Kinesis Data Streams returns a 403 Access Denied error. If you receive a ResourceNotFoundException, check to see if you passed a valid stream or consumer resource. Success means AWS accepted the request. */
export const makePutResourcePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisService)(putResourcePolicyOperation()),
  );

/** Receives up to 10 dead-letter records from the specified queue. Each queue has built-in dead-letter handling: when a record has been received MaxReceiveCount times without being acknowledged, it becomes a dead-letter record, which usually means your queue consumer could not process it. The dead-letter record stays in the same queue, and ReceiveQueueRecords no longer returns it. */
export const makeReceiveDeadLetterQueueRecords = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisService)(receiveDeadLetterQueueRecordsOperation()),
  );

/** Receives up to 10 records from the specified queue. Each record is returned with a receipt handle, which is the identifier you use to acknowledge the record or change its visibility. */
export const makeReceiveQueueRecords = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisService)(receiveQueueRecordsOperation()),
  );

/** Registers a consumer with a Kinesis data stream. When you use this operation, the consumer you register can then call SubscribeToShard to receive data from the stream using enhanced fan-out, at a rate of up to 2 MiB per second for every shard you subscribe to. This rate is unaffected by the total number of consumers that read from the same stream. */
export const makeRegisterStreamConsumer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisService)(registerStreamConsumerOperation()),
  );

/** Removes tags from the specified Kinesis data stream. Removed tags are deleted and cannot be recovered after this operation successfully completes. Success means AWS accepted the request. */
export const makeRemoveTagsFromStream = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisService)(removeTagsFromStreamOperation()),
  );

/** Restores up to 10 dead-letter records in the specified queue. Restoring a record clears its dead-letter state and resets its receive count, so ReceiveQueueRecords can return it again, up to MaxReceiveCount times before it becomes a dead-letter record again. The result for each entry is reported individually in the response. */
export const makeRestoreDeadLetterQueueRecords = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisService)(restoreDeadLetterQueueRecordsOperation()),
  );

/** Splits a shard into two new shards in the Kinesis data stream, to increase the stream's capacity to ingest and transport data. SplitShard is called when there is a need to increase the overall capacity of a stream because of an expected increase in the volume of data records being ingested. This API is only supported for the data streams with the provisioned capacity mode. Success means AWS accepted the request. */
export const makeSplitShard = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisService)(splitShardOperation()),
  );

/** Enables or updates server-side encryption using an Amazon Web Services KMS key for a specified stream. Success means AWS accepted the request. */
export const makeStartStreamEncryption = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisService)(startStreamEncryptionOperation()),
  );

/** Disables server-side encryption for a specified stream. Success means AWS accepted the request. */
export const makeStopStreamEncryption = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisService)(stopStreamEncryptionOperation()),
  );

/** This operation establishes an HTTP/2 connection between the consumer you specify in the ConsumerARN parameter and the shard you specify in the ShardId parameter. After the connection is successfully established, Kinesis Data Streams pushes records from the shard to the consumer over this connection. Before you call this operation, call RegisterStreamConsumer to register the consumer with Kinesis Data Streams. Reading the stream starts the request. Stop reading to release the response. */
export const makeSubscribeToShard = () =>
  map(AwsClient, (aws) =>
    aws.bindEventStreamOperation(kinesisService)(
      subscribeToShardOperation(),
      Union([
        Struct({
          eventType: Literal("InternalFailureException"),
          payload: awsJsonEventPayload(InternalFailureException),
        }),
        Struct({
          eventType: Literal("KMSAccessDeniedException"),
          payload: awsJsonEventPayload(KMSAccessDeniedException),
        }),
        Struct({
          eventType: Literal("KMSDisabledException"),
          payload: awsJsonEventPayload(KMSDisabledException),
        }),
        Struct({
          eventType: Literal("KMSInvalidStateException"),
          payload: awsJsonEventPayload(KMSInvalidStateException),
        }),
        Struct({
          eventType: Literal("KMSNotFoundException"),
          payload: awsJsonEventPayload(KMSNotFoundException),
        }),
        Struct({
          eventType: Literal("KMSOptInRequired"),
          payload: awsJsonEventPayload(KMSOptInRequired),
        }),
        Struct({
          eventType: Literal("KMSThrottlingException"),
          payload: awsJsonEventPayload(KMSThrottlingException),
        }),
        Struct({
          eventType: Literal("ResourceInUseException"),
          payload: awsJsonEventPayload(ResourceInUseException),
        }),
        Struct({
          eventType: Literal("ResourceNotFoundException"),
          payload: awsJsonEventPayload(ResourceNotFoundException),
        }),
        Struct({
          eventType: Literal("SubscribeToShardEvent"),
          payload: awsJsonEventPayload(SubscribeToShardEvent),
        }),
      ]).pipe(toTaggedUnion("eventType")),
      readAwsEventStream,
    ),
  );

/** Adds or updates tags for the specified Kinesis resource. Each tag is a label consisting of a user-defined key and value. Tags can help you manage, identify, organize, search for, and filter resources. You can assign up to 50 tags to a Kinesis resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisService)(tagResourceOperation()),
  );

/** Removes tags from the specified Kinesis resource. Removed tags are deleted and can't be recovered after this operation completes successfully. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisService)(untagResourceOperation()),
  );

/** Updates the account-level settings for Amazon Kinesis Data Streams. */
export const makeUpdateAccountSettings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisService)(updateAccountSettingsOperation()),
  );

/** Updates the data freshness interval or the Amazon CloudWatch Logs configuration of an existing channel. You cannot change the destination, source stream, record format, schema, encryption configuration, or service execution role of an existing channel. To change any other setting, delete the channel and create a new one. */
export const makeUpdateChannel = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisService)(updateChannelOperation()),
  );

/** Changes the visibility timeout of up to 10 dead-letter records that you have received from the specified queue but not yet acknowledged. The result for each entry is reported individually in the response. */
export const makeUpdateDeadLetterQueueRecordsVisibility = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisService)(
      updateDeadLetterQueueRecordsVisibilityOperation(),
    ),
  );

/** This allows you to update the MaxRecordSize of a single record that you can write to, and read from a stream. You can ingest and digest single records up to 10240 KiB. Success means AWS accepted the request. */
export const makeUpdateMaxRecordSize = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisService)(updateMaxRecordSizeOperation()),
  );

/** Updates the configuration attributes of the specified queue. You can change the queue's visibility timeout, its dead-letter handling configuration, or both. */
export const makeUpdateQueue = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisService)(updateQueueOperation()),
  );

/** Changes the visibility timeout of up to 10 records that you have received from the specified queue but not yet acknowledged. The result for each entry is reported individually in the response. */
export const makeUpdateQueueRecordsVisibility = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisService)(updateQueueRecordsVisibilityOperation()),
  );

/** Updates the shard count of the specified stream to the specified number of shards. This API is only supported for the data streams with the provisioned capacity mode. */
export const makeUpdateShardCount = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisService)(updateShardCountOperation()),
  );

/** Updates the capacity mode of the data stream. Currently, in Kinesis Data Streams, you can choose between an on-demand capacity mode and a provisioned capacity mode for your data stream. Success means AWS accepted the request. */
export const makeUpdateStreamMode = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisService)(updateStreamModeOperation()),
  );

/** Updates the record distribution strategy for the specified Amazon Kinesis Data Streams on-demand data stream. The record distribution strategy determines how Amazon Kinesis Data Streams distributes records across the shards in a stream. Success means AWS accepted the request. */
export const makeUpdateStreamRecordDistributionStrategy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisService)(
      updateStreamRecordDistributionStrategyOperation(),
    ),
  );

/** Updates the warm throughput configuration for the specified Amazon Kinesis Data Streams on-demand data stream. Updates the warm throughput configuration for the specified on-demand data stream. Use this operation to scale your stream to a specified throughput level before anticipated traffic spikes, or to release excess capacity after traffic has decreased. */
export const makeUpdateStreamWarmThroughput = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisService)(updateStreamWarmThroughputOperation()),
  );

/** The makeKinesisClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeKinesisClient = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(kinesisService);
  const bindEventStreamOperation = aws.bindEventStreamOperation(kinesisService);
  const bindOperationPages = aws.bindOperationPages(kinesisService);
  const listChannelsOperationDefinition = listChannelsOperation();
  const listQueuesOperationDefinition = listQueuesOperation();
  const listStreamConsumersOperationDefinition = listStreamConsumersOperation();
  const listStreamsOperationDefinition = listStreamsOperation();
  return {
    /** Acknowledges up to 10 dead-letter records in the specified queue, so the queue doesn't return them again. The result for each entry is reported individually in the response. */
    acknowledgeDeadLetterQueueRecords: bindOperation(
      acknowledgeDeadLetterQueueRecordsOperation(),
    ),
    /** Acknowledges up to 10 records from the specified queue. After a record is acknowledged, the queue does not deliver it again. The result for each entry is reported individually in the response. */
    acknowledgeQueueRecords: bindOperation(acknowledgeQueueRecordsOperation()),
    /** Adds or updates tags for the specified Kinesis data stream. You can assign up to 50 tags to a data stream. Success means AWS accepted the request. */
    addTagsToStream: bindOperation(addTagsToStreamOperation()),
    /** Creates a channel that delivers records from a Kinesis data stream to a destination. A channel reads records from the specified stream and writes them to streaming tables on Apache Iceberg (Amazon S3 Tables) or to a general purpose Amazon S3 bucket. */
    createChannel: bindOperation(createChannelOperation()),
    /** Creates a queue on the specified data stream. A queue delivers records from the stream to a queue consumer, tracks the delivery state of each record, and redelivers any record that is not acknowledged before its visibility timeout expires. */
    createQueue: bindOperation(createQueueOperation()),
    /** Creates a Kinesis data stream. A stream captures and transports data records that are continuously emitted from different data sources or producers. Scale-out within a stream is explicitly supported by means of shards, which are uniquely identified groups of data records in a stream. Success means AWS accepted the request. */
    createStream: bindOperation(createStreamOperation()),
    /** Decreases the Kinesis data stream's retention period, which is the length of time data records are accessible after they are added to the stream. The minimum value of a stream's retention period is 24 hours. Success means AWS accepted the request. */
    decreaseStreamRetentionPeriod: bindOperation(
      decreaseStreamRetentionPeriodOperation(),
    ),
    /** Deletes the specified channel. Deleting a channel stops delivery from the source stream to the destination. Data already delivered to the destination is not deleted. Success means AWS accepted the request. */
    deleteChannel: bindOperation(deleteChannelOperation()),
    /** Deletes the specified queue. Records that are in flight when you delete the queue are not delivered again, and receipt handles issued by the queue stop being valid. Success means AWS accepted the request. */
    deleteQueue: bindOperation(deleteQueueOperation()),
    /** Delete a policy for the specified data stream, consumer, or queue. Request patterns can be one of the following: Success means AWS accepted the request. */
    deleteResourcePolicy: bindOperation(deleteResourcePolicyOperation()),
    /** Deletes a Kinesis data stream and all its shards and data. You must shut down any applications that are operating on the stream before you delete the stream. If an application attempts to operate on a deleted stream, it receives the exception ResourceNotFoundException. Success means AWS accepted the request. */
    deleteStream: bindOperation(deleteStreamOperation()),
    /** To deregister a consumer, provide its ARN. Alternatively, you can provide the ARN of the data stream and the name you gave the consumer when you registered it. You may also provide all three parameters, as long as they don't conflict with each other. If you don't know the name or ARN of the consumer that you want to deregister, you can use the ListStreamConsumers operation to get a list of the descriptions of all the consumers that are currently registered with a given data stream. The description of a consumer contains its name and ARN. Success means AWS accepted the request. */
    deregisterStreamConsumer: bindOperation(
      deregisterStreamConsumerOperation(),
    ),
    /** Describes the account-level settings for Amazon Kinesis Data Streams. This operation returns information about the minimum throughput billing commitments and other account-level configurations. */
    describeAccountSettings: bindOperation(describeAccountSettingsOperation()),
    /** Describes the specified channel, including its configuration and current status. */
    describeChannel: bindOperation(describeChannelOperation()),
    /** Describes the shard limits and usage for the account. */
    describeLimits: bindOperation(describeLimitsOperation()),
    /** Returns a description of the specified queue, including its status, the data stream it delivers records from, and its configuration attributes. */
    describeQueue: bindOperation(describeQueueOperation()),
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
    /** Returns a policy attached to the specified data stream, consumer, or queue. Request patterns can be one of the following: */
    getResourcePolicy: bindOperation(getResourcePolicyOperation()),
    /** Gets an Amazon Kinesis shard iterator. A shard iterator expires 5 minutes after it is returned to the requester. */
    getShardIterator: bindOperation(getShardIteratorOperation()),
    /** Increases the Kinesis data stream's retention period, which is the length of time data records are accessible after they are added to the stream. The maximum value of a stream's retention period is 8760 hours (365 days). Success means AWS accepted the request. */
    increaseStreamRetentionPeriod: bindOperation(
      increaseStreamRetentionPeriodOperation(),
    ),
    /** Lists the channels in your account. You can filter the results by source stream. The results are paginated. Use the NextToken value returned in the response to retrieve additional results. This call returns one page. Use listChannelsPages to read subsequent pages. */
    listChannels: bindOperation(listChannelsOperationDefinition),
    /** Returns a summary of each queue in the Amazon Web Services account and Region used by the request. Use StreamFilter to list only the queues on a particular data stream. This call returns one page. Use listQueuesPages to read subsequent pages. */
    listQueues: bindOperation(listQueuesOperationDefinition),
    /** Lists the shards in a stream and provides information about each shard. This operation has a limit of 1000 transactions per second per data stream. */
    listShards: bindOperation(listShardsOperation()),
    /** Lists the consumers registered to receive data from a stream using enhanced fan-out, and provides information about each consumer. This call returns one page. Use listStreamConsumersPages to read subsequent pages. */
    listStreamConsumers: bindOperation(listStreamConsumersOperationDefinition),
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
    /** Attaches a resource-based policy to a data stream, a queue, or an enhanced fan-out consumer. If you are using an identity other than the root user of the Amazon Web Services account that owns the resource, the calling identity must have the PutResourcePolicy permissions on the specified Kinesis Data Streams resource and belong to the owner's account in order to use this operation. If you don't have PutResourcePolicy permissions, Amazon Kinesis Data Streams returns a 403 Access Denied error. If you receive a ResourceNotFoundException, check to see if you passed a valid stream or consumer resource. Success means AWS accepted the request. */
    putResourcePolicy: bindOperation(putResourcePolicyOperation()),
    /** Receives up to 10 dead-letter records from the specified queue. Each queue has built-in dead-letter handling: when a record has been received MaxReceiveCount times without being acknowledged, it becomes a dead-letter record, which usually means your queue consumer could not process it. The dead-letter record stays in the same queue, and ReceiveQueueRecords no longer returns it. */
    receiveDeadLetterQueueRecords: bindOperation(
      receiveDeadLetterQueueRecordsOperation(),
    ),
    /** Receives up to 10 records from the specified queue. Each record is returned with a receipt handle, which is the identifier you use to acknowledge the record or change its visibility. */
    receiveQueueRecords: bindOperation(receiveQueueRecordsOperation()),
    /** Registers a consumer with a Kinesis data stream. When you use this operation, the consumer you register can then call SubscribeToShard to receive data from the stream using enhanced fan-out, at a rate of up to 2 MiB per second for every shard you subscribe to. This rate is unaffected by the total number of consumers that read from the same stream. */
    registerStreamConsumer: bindOperation(registerStreamConsumerOperation()),
    /** Removes tags from the specified Kinesis data stream. Removed tags are deleted and cannot be recovered after this operation successfully completes. Success means AWS accepted the request. */
    removeTagsFromStream: bindOperation(removeTagsFromStreamOperation()),
    /** Restores up to 10 dead-letter records in the specified queue. Restoring a record clears its dead-letter state and resets its receive count, so ReceiveQueueRecords can return it again, up to MaxReceiveCount times before it becomes a dead-letter record again. The result for each entry is reported individually in the response. */
    restoreDeadLetterQueueRecords: bindOperation(
      restoreDeadLetterQueueRecordsOperation(),
    ),
    /** Splits a shard into two new shards in the Kinesis data stream, to increase the stream's capacity to ingest and transport data. SplitShard is called when there is a need to increase the overall capacity of a stream because of an expected increase in the volume of data records being ingested. This API is only supported for the data streams with the provisioned capacity mode. Success means AWS accepted the request. */
    splitShard: bindOperation(splitShardOperation()),
    /** Enables or updates server-side encryption using an Amazon Web Services KMS key for a specified stream. Success means AWS accepted the request. */
    startStreamEncryption: bindOperation(startStreamEncryptionOperation()),
    /** Disables server-side encryption for a specified stream. Success means AWS accepted the request. */
    stopStreamEncryption: bindOperation(stopStreamEncryptionOperation()),
    /** This operation establishes an HTTP/2 connection between the consumer you specify in the ConsumerARN parameter and the shard you specify in the ShardId parameter. After the connection is successfully established, Kinesis Data Streams pushes records from the shard to the consumer over this connection. Before you call this operation, call RegisterStreamConsumer to register the consumer with Kinesis Data Streams. Reading the stream starts the request. Stop reading to release the response. */
    subscribeToShard: bindEventStreamOperation(
      subscribeToShardOperation(),
      Union([
        Struct({
          eventType: Literal("InternalFailureException"),
          payload: awsJsonEventPayload(InternalFailureException),
        }),
        Struct({
          eventType: Literal("KMSAccessDeniedException"),
          payload: awsJsonEventPayload(KMSAccessDeniedException),
        }),
        Struct({
          eventType: Literal("KMSDisabledException"),
          payload: awsJsonEventPayload(KMSDisabledException),
        }),
        Struct({
          eventType: Literal("KMSInvalidStateException"),
          payload: awsJsonEventPayload(KMSInvalidStateException),
        }),
        Struct({
          eventType: Literal("KMSNotFoundException"),
          payload: awsJsonEventPayload(KMSNotFoundException),
        }),
        Struct({
          eventType: Literal("KMSOptInRequired"),
          payload: awsJsonEventPayload(KMSOptInRequired),
        }),
        Struct({
          eventType: Literal("KMSThrottlingException"),
          payload: awsJsonEventPayload(KMSThrottlingException),
        }),
        Struct({
          eventType: Literal("ResourceInUseException"),
          payload: awsJsonEventPayload(ResourceInUseException),
        }),
        Struct({
          eventType: Literal("ResourceNotFoundException"),
          payload: awsJsonEventPayload(ResourceNotFoundException),
        }),
        Struct({
          eventType: Literal("SubscribeToShardEvent"),
          payload: awsJsonEventPayload(SubscribeToShardEvent),
        }),
      ]).pipe(toTaggedUnion("eventType")),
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
    /** Changes the visibility timeout of up to 10 dead-letter records that you have received from the specified queue but not yet acknowledged. The result for each entry is reported individually in the response. */
    updateDeadLetterQueueRecordsVisibility: bindOperation(
      updateDeadLetterQueueRecordsVisibilityOperation(),
    ),
    /** This allows you to update the MaxRecordSize of a single record that you can write to, and read from a stream. You can ingest and digest single records up to 10240 KiB. Success means AWS accepted the request. */
    updateMaxRecordSize: bindOperation(updateMaxRecordSizeOperation()),
    /** Updates the configuration attributes of the specified queue. You can change the queue's visibility timeout, its dead-letter handling configuration, or both. */
    updateQueue: bindOperation(updateQueueOperation()),
    /** Changes the visibility timeout of up to 10 records that you have received from the specified queue but not yet acknowledged. The result for each entry is reported individually in the response. */
    updateQueueRecordsVisibility: bindOperation(
      updateQueueRecordsVisibilityOperation(),
    ),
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
    listQueuesPages: bindOperationPages(listQueuesOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listStreamConsumersPages: bindOperationPages(
      listStreamConsumersOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listStreamsPages: bindOperationPages(listStreamsOperationDefinition),
  };
});
