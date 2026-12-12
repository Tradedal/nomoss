import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  AccountChannelLimitExceededException as Schemas_AccountChannelLimitExceededException,
  AccountStreamLimitExceededException as Schemas_AccountStreamLimitExceededException,
  ClientLimitExceededException as Schemas_ClientLimitExceededException,
  CreateSignalingChannelInput as Schemas_CreateSignalingChannelInput,
  CreateSignalingChannelResponseContent as Schemas_CreateSignalingChannelResponseContent,
  CreateStreamInput as Schemas_CreateStreamInput,
  CreateStreamResponseContent as Schemas_CreateStreamResponseContent,
  DeleteEdgeConfigurationInput as Schemas_DeleteEdgeConfigurationInput,
  DeleteSignalingChannelInput as Schemas_DeleteSignalingChannelInput,
  DeleteStreamInput as Schemas_DeleteStreamInput,
  DescribeEdgeConfigurationInput as Schemas_DescribeEdgeConfigurationInput,
  DescribeEdgeConfigurationResponseContent as Schemas_DescribeEdgeConfigurationResponseContent,
  DescribeImageGenerationConfigurationInput as Schemas_DescribeImageGenerationConfigurationInput,
  DescribeImageGenerationConfigurationResponseContent as Schemas_DescribeImageGenerationConfigurationResponseContent,
  DescribeMappedResourceConfigurationInput as Schemas_DescribeMappedResourceConfigurationInput,
  DescribeMappedResourceConfigurationResponseContent as Schemas_DescribeMappedResourceConfigurationResponseContent,
  DescribeMediaStorageConfigurationInput as Schemas_DescribeMediaStorageConfigurationInput,
  DescribeMediaStorageConfigurationResponseContent as Schemas_DescribeMediaStorageConfigurationResponseContent,
  DescribeNotificationConfigurationInput as Schemas_DescribeNotificationConfigurationInput,
  DescribeNotificationConfigurationResponseContent as Schemas_DescribeNotificationConfigurationResponseContent,
  DescribeSignalingChannelInput as Schemas_DescribeSignalingChannelInput,
  DescribeSignalingChannelResponseContent as Schemas_DescribeSignalingChannelResponseContent,
  DescribeStreamInput as Schemas_DescribeStreamInput,
  DescribeStreamResponseContent as Schemas_DescribeStreamResponseContent,
  DescribeStreamStorageConfigurationInput as Schemas_DescribeStreamStorageConfigurationInput,
  DescribeStreamStorageConfigurationResponseContent as Schemas_DescribeStreamStorageConfigurationResponseContent,
  DeviceStreamLimitExceededException as Schemas_DeviceStreamLimitExceededException,
  GetDataEndpointInput as Schemas_GetDataEndpointInput,
  GetDataEndpointResponseContent as Schemas_GetDataEndpointResponseContent,
  GetSignalingChannelEndpointInput as Schemas_GetSignalingChannelEndpointInput,
  GetSignalingChannelEndpointResponseContent as Schemas_GetSignalingChannelEndpointResponseContent,
  InvalidArgumentException as Schemas_InvalidArgumentException,
  InvalidDeviceException as Schemas_InvalidDeviceException,
  InvalidResourceFormatException as Schemas_InvalidResourceFormatException,
  ListEdgeAgentConfigurationsInput as Schemas_ListEdgeAgentConfigurationsInput,
  ListEdgeAgentConfigurationsResponseContent as Schemas_ListEdgeAgentConfigurationsResponseContent,
  ListSignalingChannelsInput as Schemas_ListSignalingChannelsInput,
  ListSignalingChannelsResponseContent as Schemas_ListSignalingChannelsResponseContent,
  ListStreamsInput as Schemas_ListStreamsInput,
  ListStreamsResponseContent as Schemas_ListStreamsResponseContent,
  ListTagsForResourceInput as Schemas_ListTagsForResourceInput,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ListTagsForStreamInput as Schemas_ListTagsForStreamInput,
  ListTagsForStreamResponseContent as Schemas_ListTagsForStreamResponseContent,
  NoDataRetentionException as Schemas_NoDataRetentionException,
  NotAuthorizedException as Schemas_NotAuthorizedException,
  ResourceInUseException as Schemas_ResourceInUseException,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  StartEdgeConfigurationUpdateInput as Schemas_StartEdgeConfigurationUpdateInput,
  StartEdgeConfigurationUpdateResponseContent as Schemas_StartEdgeConfigurationUpdateResponseContent,
  StreamEdgeConfigurationNotFoundException as Schemas_StreamEdgeConfigurationNotFoundException,
  TagResourceInput as Schemas_TagResourceInput,
  TagStreamInput as Schemas_TagStreamInput,
  TagsPerResourceExceededLimitException as Schemas_TagsPerResourceExceededLimitException,
  UntagResourceInput as Schemas_UntagResourceInput,
  UntagStreamInput as Schemas_UntagStreamInput,
  UpdateDataRetentionInput as Schemas_UpdateDataRetentionInput,
  UpdateImageGenerationConfigurationInput as Schemas_UpdateImageGenerationConfigurationInput,
  UpdateMediaStorageConfigurationInput as Schemas_UpdateMediaStorageConfigurationInput,
  UpdateNotificationConfigurationInput as Schemas_UpdateNotificationConfigurationInput,
  UpdateSignalingChannelInput as Schemas_UpdateSignalingChannelInput,
  UpdateStreamInput as Schemas_UpdateStreamInput,
  UpdateStreamStorageConfigurationInput as Schemas_UpdateStreamStorageConfigurationInput,
  VersionMismatchException as Schemas_VersionMismatchException,
} from "./schemas.js";

export const kinesisVideoService: AwsServiceDefinition = {
  service: "com.amazonaws.kinesisvideo#KinesisVideo_20170930",
  version: "2017-09-30",
  protocol: "restJson1",
  signingName: "kinesisvideo",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://kinesisvideo.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://kinesisvideo.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://kinesisvideo.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://kinesisvideo.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://kinesisvideo.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://kinesisvideo.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://kinesisvideo-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://kinesisvideo-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://kinesisvideo-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://kinesisvideo-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://kinesisvideo-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://kinesisvideo-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://kinesisvideo.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://kinesisvideo.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://kinesisvideo.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://kinesisvideo.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://kinesisvideo.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://kinesisvideo.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://kinesisvideo-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://kinesisvideo-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://kinesisvideo-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://kinesisvideo-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://kinesisvideo-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://kinesisvideo-fips.{region}.api.amazonwebservices.eu",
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

const kinesisVideoErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const kinesisVideoErrorAccountChannelLimitExceededException = {
  name: "AccountChannelLimitExceededException",
  retryable: null,
  schema: Schemas_AccountChannelLimitExceededException,
};

const kinesisVideoErrorClientLimitExceededException = {
  name: "ClientLimitExceededException",
  retryable: null,
  schema: Schemas_ClientLimitExceededException,
};

const kinesisVideoErrorInvalidArgumentException = {
  name: "InvalidArgumentException",
  retryable: null,
  schema: Schemas_InvalidArgumentException,
};

const kinesisVideoErrorResourceInUseException = {
  name: "ResourceInUseException",
  retryable: null,
  schema: Schemas_ResourceInUseException,
};

const kinesisVideoErrorTagsPerResourceExceededLimitException = {
  name: "TagsPerResourceExceededLimitException",
  retryable: null,
  schema: Schemas_TagsPerResourceExceededLimitException,
};

const kinesisVideoErrorAccountStreamLimitExceededException = {
  name: "AccountStreamLimitExceededException",
  retryable: null,
  schema: Schemas_AccountStreamLimitExceededException,
};

const kinesisVideoErrorDeviceStreamLimitExceededException = {
  name: "DeviceStreamLimitExceededException",
  retryable: null,
  schema: Schemas_DeviceStreamLimitExceededException,
};

const kinesisVideoErrorInvalidDeviceException = {
  name: "InvalidDeviceException",
  retryable: null,
  schema: Schemas_InvalidDeviceException,
};

const kinesisVideoErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const kinesisVideoErrorStreamEdgeConfigurationNotFoundException = {
  name: "StreamEdgeConfigurationNotFoundException",
  retryable: null,
  schema: Schemas_StreamEdgeConfigurationNotFoundException,
};

const kinesisVideoErrorVersionMismatchException = {
  name: "VersionMismatchException",
  retryable: null,
  schema: Schemas_VersionMismatchException,
};

const kinesisVideoErrorNotAuthorizedException = {
  name: "NotAuthorizedException",
  retryable: null,
  schema: Schemas_NotAuthorizedException,
};

const kinesisVideoErrorInvalidResourceFormatException = {
  name: "InvalidResourceFormatException",
  retryable: null,
  schema: Schemas_InvalidResourceFormatException,
};

const kinesisVideoErrorNoDataRetentionException = {
  name: "NoDataRetentionException",
  retryable: null,
  schema: Schemas_NoDataRetentionException,
};

const createSignalingChannelOperation = () =>
  ({
    name: "CreateSignalingChannel",
    method: "POST",
    path: "/createSignalingChannel",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateSignalingChannelInput.mapFields(
        FxStruct_pick([
          "ChannelName",
          "SingleMasterConfiguration",
          "ChannelType",
          "Tags",
        ]),
      ),
    },
    input: Schemas_CreateSignalingChannelInput,
    output: Schemas_CreateSignalingChannelResponseContent,
    errors: [
      kinesisVideoErrorAccessDeniedException,
      kinesisVideoErrorAccountChannelLimitExceededException,
      kinesisVideoErrorClientLimitExceededException,
      kinesisVideoErrorInvalidArgumentException,
      kinesisVideoErrorResourceInUseException,
      kinesisVideoErrorTagsPerResourceExceededLimitException,
    ],
  }) as const;

const createStreamOperation = () =>
  ({
    name: "CreateStream",
    method: "POST",
    path: "/createStream",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateStreamInput.mapFields(
        FxStruct_pick([
          "StreamStorageConfiguration",
          "StreamName",
          "KmsKeyId",
          "MediaType",
          "DataRetentionInHours",
          "Tags",
          "DeviceName",
        ]),
      ),
    },
    input: Schemas_CreateStreamInput,
    output: Schemas_CreateStreamResponseContent,
    errors: [
      kinesisVideoErrorAccountStreamLimitExceededException,
      kinesisVideoErrorClientLimitExceededException,
      kinesisVideoErrorDeviceStreamLimitExceededException,
      kinesisVideoErrorInvalidArgumentException,
      kinesisVideoErrorInvalidDeviceException,
      kinesisVideoErrorResourceInUseException,
      kinesisVideoErrorTagsPerResourceExceededLimitException,
    ],
  }) as const;

const deleteEdgeConfigurationOperation = () =>
  ({
    name: "DeleteEdgeConfiguration",
    method: "POST",
    path: "/deleteEdgeConfiguration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeleteEdgeConfigurationInput.mapFields(
        FxStruct_pick(["StreamName", "StreamARN"]),
      ),
    },
    input: Schemas_DeleteEdgeConfigurationInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      kinesisVideoErrorAccessDeniedException,
      kinesisVideoErrorClientLimitExceededException,
      kinesisVideoErrorInvalidArgumentException,
      kinesisVideoErrorResourceNotFoundException,
      kinesisVideoErrorStreamEdgeConfigurationNotFoundException,
    ],
  }) as const;

const deleteSignalingChannelOperation = () =>
  ({
    name: "DeleteSignalingChannel",
    method: "POST",
    path: "/deleteSignalingChannel",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeleteSignalingChannelInput.mapFields(
        FxStruct_pick(["ChannelARN", "CurrentVersion"]),
      ),
    },
    input: Schemas_DeleteSignalingChannelInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      kinesisVideoErrorAccessDeniedException,
      kinesisVideoErrorClientLimitExceededException,
      kinesisVideoErrorInvalidArgumentException,
      kinesisVideoErrorResourceInUseException,
      kinesisVideoErrorResourceNotFoundException,
      kinesisVideoErrorVersionMismatchException,
    ],
  }) as const;

const deleteStreamOperation = () =>
  ({
    name: "DeleteStream",
    method: "POST",
    path: "/deleteStream",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeleteStreamInput.mapFields(
        FxStruct_pick(["CurrentVersion", "StreamARN"]),
      ),
    },
    input: Schemas_DeleteStreamInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      kinesisVideoErrorClientLimitExceededException,
      kinesisVideoErrorInvalidArgumentException,
      kinesisVideoErrorNotAuthorizedException,
      kinesisVideoErrorResourceInUseException,
      kinesisVideoErrorResourceNotFoundException,
      kinesisVideoErrorVersionMismatchException,
    ],
  }) as const;

const describeEdgeConfigurationOperation = () =>
  ({
    name: "DescribeEdgeConfiguration",
    method: "POST",
    path: "/describeEdgeConfiguration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DescribeEdgeConfigurationInput.mapFields(
        FxStruct_pick(["StreamName", "StreamARN"]),
      ),
    },
    input: Schemas_DescribeEdgeConfigurationInput,
    output: Schemas_DescribeEdgeConfigurationResponseContent,
    errors: [
      kinesisVideoErrorAccessDeniedException,
      kinesisVideoErrorClientLimitExceededException,
      kinesisVideoErrorInvalidArgumentException,
      kinesisVideoErrorResourceNotFoundException,
      kinesisVideoErrorStreamEdgeConfigurationNotFoundException,
    ],
  }) as const;

const describeImageGenerationConfigurationOperation = () =>
  ({
    name: "DescribeImageGenerationConfiguration",
    method: "POST",
    path: "/describeImageGenerationConfiguration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DescribeImageGenerationConfigurationInput.mapFields(
        FxStruct_pick(["StreamName", "StreamARN"]),
      ),
    },
    input: Schemas_DescribeImageGenerationConfigurationInput,
    output: Schemas_DescribeImageGenerationConfigurationResponseContent,
    errors: [
      kinesisVideoErrorAccessDeniedException,
      kinesisVideoErrorClientLimitExceededException,
      kinesisVideoErrorInvalidArgumentException,
      kinesisVideoErrorResourceNotFoundException,
    ],
  }) as const;

const describeMappedResourceConfigurationOperation = () =>
  ({
    name: "DescribeMappedResourceConfiguration",
    method: "POST",
    path: "/describeMappedResourceConfiguration",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DescribeMappedResourceConfigurationInput.mapFields(
        FxStruct_pick(["StreamName", "NextToken", "MaxResults", "StreamARN"]),
      ),
    },
    input: Schemas_DescribeMappedResourceConfigurationInput,
    output: Schemas_DescribeMappedResourceConfigurationResponseContent,
    errors: [
      kinesisVideoErrorAccessDeniedException,
      kinesisVideoErrorClientLimitExceededException,
      kinesisVideoErrorInvalidArgumentException,
      kinesisVideoErrorResourceNotFoundException,
    ],
  }) as const;

const describeMediaStorageConfigurationOperation = () =>
  ({
    name: "DescribeMediaStorageConfiguration",
    method: "POST",
    path: "/describeMediaStorageConfiguration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DescribeMediaStorageConfigurationInput.mapFields(
        FxStruct_pick(["ChannelARN", "ChannelName"]),
      ),
    },
    input: Schemas_DescribeMediaStorageConfigurationInput,
    output: Schemas_DescribeMediaStorageConfigurationResponseContent,
    errors: [
      kinesisVideoErrorAccessDeniedException,
      kinesisVideoErrorClientLimitExceededException,
      kinesisVideoErrorInvalidArgumentException,
      kinesisVideoErrorResourceNotFoundException,
    ],
  }) as const;

const describeNotificationConfigurationOperation = () =>
  ({
    name: "DescribeNotificationConfiguration",
    method: "POST",
    path: "/describeNotificationConfiguration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DescribeNotificationConfigurationInput.mapFields(
        FxStruct_pick(["StreamName", "StreamARN"]),
      ),
    },
    input: Schemas_DescribeNotificationConfigurationInput,
    output: Schemas_DescribeNotificationConfigurationResponseContent,
    errors: [
      kinesisVideoErrorAccessDeniedException,
      kinesisVideoErrorClientLimitExceededException,
      kinesisVideoErrorInvalidArgumentException,
      kinesisVideoErrorResourceNotFoundException,
    ],
  }) as const;

const describeSignalingChannelOperation = () =>
  ({
    name: "DescribeSignalingChannel",
    method: "POST",
    path: "/describeSignalingChannel",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DescribeSignalingChannelInput.mapFields(
        FxStruct_pick(["ChannelARN", "ChannelName"]),
      ),
    },
    input: Schemas_DescribeSignalingChannelInput,
    output: Schemas_DescribeSignalingChannelResponseContent,
    errors: [
      kinesisVideoErrorAccessDeniedException,
      kinesisVideoErrorClientLimitExceededException,
      kinesisVideoErrorInvalidArgumentException,
      kinesisVideoErrorResourceNotFoundException,
    ],
  }) as const;

const describeStreamOperation = () =>
  ({
    name: "DescribeStream",
    method: "POST",
    path: "/describeStream",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DescribeStreamInput.mapFields(
        FxStruct_pick(["StreamName", "StreamARN"]),
      ),
    },
    input: Schemas_DescribeStreamInput,
    output: Schemas_DescribeStreamResponseContent,
    errors: [
      kinesisVideoErrorClientLimitExceededException,
      kinesisVideoErrorInvalidArgumentException,
      kinesisVideoErrorNotAuthorizedException,
      kinesisVideoErrorResourceNotFoundException,
    ],
  }) as const;

const describeStreamStorageConfigurationOperation = () =>
  ({
    name: "DescribeStreamStorageConfiguration",
    method: "POST",
    path: "/describeStreamStorageConfiguration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DescribeStreamStorageConfigurationInput.mapFields(
        FxStruct_pick(["StreamName", "StreamARN"]),
      ),
    },
    input: Schemas_DescribeStreamStorageConfigurationInput,
    output: Schemas_DescribeStreamStorageConfigurationResponseContent,
    errors: [
      kinesisVideoErrorAccessDeniedException,
      kinesisVideoErrorClientLimitExceededException,
      kinesisVideoErrorInvalidArgumentException,
      kinesisVideoErrorResourceNotFoundException,
    ],
  }) as const;

const getDataEndpointOperation = () =>
  ({
    name: "GetDataEndpoint",
    method: "POST",
    path: "/getDataEndpoint",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetDataEndpointInput.mapFields(
        FxStruct_pick(["StreamName", "APIName", "StreamARN"]),
      ),
    },
    input: Schemas_GetDataEndpointInput,
    output: Schemas_GetDataEndpointResponseContent,
    errors: [
      kinesisVideoErrorClientLimitExceededException,
      kinesisVideoErrorInvalidArgumentException,
      kinesisVideoErrorNotAuthorizedException,
      kinesisVideoErrorResourceNotFoundException,
    ],
  }) as const;

const getSignalingChannelEndpointOperation = () =>
  ({
    name: "GetSignalingChannelEndpoint",
    method: "POST",
    path: "/getSignalingChannelEndpoint",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetSignalingChannelEndpointInput.mapFields(
        FxStruct_pick([
          "ChannelARN",
          "SingleMasterChannelEndpointConfiguration",
        ]),
      ),
    },
    input: Schemas_GetSignalingChannelEndpointInput,
    output: Schemas_GetSignalingChannelEndpointResponseContent,
    errors: [
      kinesisVideoErrorAccessDeniedException,
      kinesisVideoErrorClientLimitExceededException,
      kinesisVideoErrorInvalidArgumentException,
      kinesisVideoErrorResourceInUseException,
      kinesisVideoErrorResourceNotFoundException,
    ],
  }) as const;

const listEdgeAgentConfigurationsOperation = () =>
  ({
    name: "ListEdgeAgentConfigurations",
    method: "POST",
    path: "/listEdgeAgentConfigurations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListEdgeAgentConfigurationsInput.mapFields(
        FxStruct_pick(["NextToken", "MaxResults", "HubDeviceArn"]),
      ),
    },
    input: Schemas_ListEdgeAgentConfigurationsInput,
    output: Schemas_ListEdgeAgentConfigurationsResponseContent,
    errors: [
      kinesisVideoErrorClientLimitExceededException,
      kinesisVideoErrorInvalidArgumentException,
      kinesisVideoErrorNotAuthorizedException,
    ],
  }) as const;

const listSignalingChannelsOperation = () =>
  ({
    name: "ListSignalingChannels",
    method: "POST",
    path: "/listSignalingChannels",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListSignalingChannelsInput.mapFields(
        FxStruct_pick(["NextToken", "MaxResults", "ChannelNameCondition"]),
      ),
    },
    input: Schemas_ListSignalingChannelsInput,
    output: Schemas_ListSignalingChannelsResponseContent,
    errors: [
      kinesisVideoErrorAccessDeniedException,
      kinesisVideoErrorClientLimitExceededException,
      kinesisVideoErrorInvalidArgumentException,
    ],
  }) as const;

const listStreamsOperation = () =>
  ({
    name: "ListStreams",
    method: "POST",
    path: "/listStreams",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListStreamsInput.mapFields(
        FxStruct_pick(["NextToken", "MaxResults", "StreamNameCondition"]),
      ),
    },
    input: Schemas_ListStreamsInput,
    output: Schemas_ListStreamsResponseContent,
    errors: [
      kinesisVideoErrorClientLimitExceededException,
      kinesisVideoErrorInvalidArgumentException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/ListTagsForResource",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListTagsForResourceInput.mapFields(
        FxStruct_pick(["ResourceARN", "NextToken"]),
      ),
    },
    input: Schemas_ListTagsForResourceInput,
    output: Schemas_ListTagsForResourceResponseContent,
    errors: [
      kinesisVideoErrorAccessDeniedException,
      kinesisVideoErrorClientLimitExceededException,
      kinesisVideoErrorInvalidArgumentException,
      kinesisVideoErrorResourceNotFoundException,
    ],
  }) as const;

const listTagsForStreamOperation = () =>
  ({
    name: "ListTagsForStream",
    method: "POST",
    path: "/listTagsForStream",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListTagsForStreamInput.mapFields(
        FxStruct_pick(["StreamName", "NextToken", "StreamARN"]),
      ),
    },
    input: Schemas_ListTagsForStreamInput,
    output: Schemas_ListTagsForStreamResponseContent,
    errors: [
      kinesisVideoErrorClientLimitExceededException,
      kinesisVideoErrorInvalidArgumentException,
      kinesisVideoErrorInvalidResourceFormatException,
      kinesisVideoErrorNotAuthorizedException,
      kinesisVideoErrorResourceNotFoundException,
    ],
  }) as const;

const startEdgeConfigurationUpdateOperation = () =>
  ({
    name: "StartEdgeConfigurationUpdate",
    method: "POST",
    path: "/startEdgeConfigurationUpdate",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_StartEdgeConfigurationUpdateInput.mapFields(
        FxStruct_pick(["StreamName", "EdgeConfig", "StreamARN"]),
      ),
    },
    input: Schemas_StartEdgeConfigurationUpdateInput,
    output: Schemas_StartEdgeConfigurationUpdateResponseContent,
    errors: [
      kinesisVideoErrorAccessDeniedException,
      kinesisVideoErrorClientLimitExceededException,
      kinesisVideoErrorInvalidArgumentException,
      kinesisVideoErrorNoDataRetentionException,
      kinesisVideoErrorResourceInUseException,
      kinesisVideoErrorResourceNotFoundException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/TagResource",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_TagResourceInput.mapFields(
        FxStruct_pick(["ResourceARN", "Tags"]),
      ),
    },
    input: Schemas_TagResourceInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      kinesisVideoErrorAccessDeniedException,
      kinesisVideoErrorClientLimitExceededException,
      kinesisVideoErrorInvalidArgumentException,
      kinesisVideoErrorResourceNotFoundException,
      kinesisVideoErrorTagsPerResourceExceededLimitException,
    ],
  }) as const;

const tagStreamOperation = () =>
  ({
    name: "TagStream",
    method: "POST",
    path: "/tagStream",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_TagStreamInput.mapFields(
        FxStruct_pick(["StreamName", "StreamARN", "Tags"]),
      ),
    },
    input: Schemas_TagStreamInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      kinesisVideoErrorClientLimitExceededException,
      kinesisVideoErrorInvalidArgumentException,
      kinesisVideoErrorInvalidResourceFormatException,
      kinesisVideoErrorNotAuthorizedException,
      kinesisVideoErrorResourceNotFoundException,
      kinesisVideoErrorTagsPerResourceExceededLimitException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/UntagResource",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UntagResourceInput.mapFields(
        FxStruct_pick(["ResourceARN", "TagKeyList"]),
      ),
    },
    input: Schemas_UntagResourceInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      kinesisVideoErrorAccessDeniedException,
      kinesisVideoErrorClientLimitExceededException,
      kinesisVideoErrorInvalidArgumentException,
      kinesisVideoErrorResourceNotFoundException,
    ],
  }) as const;

const untagStreamOperation = () =>
  ({
    name: "UntagStream",
    method: "POST",
    path: "/untagStream",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UntagStreamInput.mapFields(
        FxStruct_pick(["StreamName", "TagKeyList", "StreamARN"]),
      ),
    },
    input: Schemas_UntagStreamInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      kinesisVideoErrorClientLimitExceededException,
      kinesisVideoErrorInvalidArgumentException,
      kinesisVideoErrorInvalidResourceFormatException,
      kinesisVideoErrorNotAuthorizedException,
      kinesisVideoErrorResourceNotFoundException,
    ],
  }) as const;

const updateDataRetentionOperation = () =>
  ({
    name: "UpdateDataRetention",
    method: "POST",
    path: "/updateDataRetention",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateDataRetentionInput.mapFields(
        FxStruct_pick([
          "StreamName",
          "CurrentVersion",
          "DataRetentionChangeInHours",
          "Operation",
          "StreamARN",
        ]),
      ),
    },
    input: Schemas_UpdateDataRetentionInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      kinesisVideoErrorClientLimitExceededException,
      kinesisVideoErrorInvalidArgumentException,
      kinesisVideoErrorNotAuthorizedException,
      kinesisVideoErrorResourceInUseException,
      kinesisVideoErrorResourceNotFoundException,
      kinesisVideoErrorVersionMismatchException,
    ],
  }) as const;

const updateImageGenerationConfigurationOperation = () =>
  ({
    name: "UpdateImageGenerationConfiguration",
    method: "POST",
    path: "/updateImageGenerationConfiguration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateImageGenerationConfigurationInput.mapFields(
        FxStruct_pick([
          "StreamName",
          "ImageGenerationConfiguration",
          "StreamARN",
        ]),
      ),
    },
    input: Schemas_UpdateImageGenerationConfigurationInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      kinesisVideoErrorAccessDeniedException,
      kinesisVideoErrorClientLimitExceededException,
      kinesisVideoErrorInvalidArgumentException,
      kinesisVideoErrorNoDataRetentionException,
      kinesisVideoErrorResourceInUseException,
      kinesisVideoErrorResourceNotFoundException,
    ],
  }) as const;

const updateMediaStorageConfigurationOperation = () =>
  ({
    name: "UpdateMediaStorageConfiguration",
    method: "POST",
    path: "/updateMediaStorageConfiguration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateMediaStorageConfigurationInput.mapFields(
        FxStruct_pick(["ChannelARN", "MediaStorageConfiguration"]),
      ),
    },
    input: Schemas_UpdateMediaStorageConfigurationInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      kinesisVideoErrorAccessDeniedException,
      kinesisVideoErrorClientLimitExceededException,
      kinesisVideoErrorInvalidArgumentException,
      kinesisVideoErrorNoDataRetentionException,
      kinesisVideoErrorResourceInUseException,
      kinesisVideoErrorResourceNotFoundException,
    ],
  }) as const;

const updateNotificationConfigurationOperation = () =>
  ({
    name: "UpdateNotificationConfiguration",
    method: "POST",
    path: "/updateNotificationConfiguration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateNotificationConfigurationInput.mapFields(
        FxStruct_pick(["StreamName", "NotificationConfiguration", "StreamARN"]),
      ),
    },
    input: Schemas_UpdateNotificationConfigurationInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      kinesisVideoErrorAccessDeniedException,
      kinesisVideoErrorClientLimitExceededException,
      kinesisVideoErrorInvalidArgumentException,
      kinesisVideoErrorNoDataRetentionException,
      kinesisVideoErrorResourceInUseException,
      kinesisVideoErrorResourceNotFoundException,
    ],
  }) as const;

const updateSignalingChannelOperation = () =>
  ({
    name: "UpdateSignalingChannel",
    method: "POST",
    path: "/updateSignalingChannel",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateSignalingChannelInput.mapFields(
        FxStruct_pick([
          "ChannelARN",
          "CurrentVersion",
          "SingleMasterConfiguration",
        ]),
      ),
    },
    input: Schemas_UpdateSignalingChannelInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      kinesisVideoErrorAccessDeniedException,
      kinesisVideoErrorClientLimitExceededException,
      kinesisVideoErrorInvalidArgumentException,
      kinesisVideoErrorResourceInUseException,
      kinesisVideoErrorResourceNotFoundException,
      kinesisVideoErrorVersionMismatchException,
    ],
  }) as const;

const updateStreamOperation = () =>
  ({
    name: "UpdateStream",
    method: "POST",
    path: "/updateStream",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateStreamInput.mapFields(
        FxStruct_pick([
          "StreamName",
          "CurrentVersion",
          "MediaType",
          "StreamARN",
          "DeviceName",
        ]),
      ),
    },
    input: Schemas_UpdateStreamInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      kinesisVideoErrorClientLimitExceededException,
      kinesisVideoErrorInvalidArgumentException,
      kinesisVideoErrorNotAuthorizedException,
      kinesisVideoErrorResourceInUseException,
      kinesisVideoErrorResourceNotFoundException,
      kinesisVideoErrorVersionMismatchException,
    ],
  }) as const;

const updateStreamStorageConfigurationOperation = () =>
  ({
    name: "UpdateStreamStorageConfiguration",
    method: "POST",
    path: "/updateStreamStorageConfiguration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateStreamStorageConfigurationInput.mapFields(
        FxStruct_pick([
          "StreamStorageConfiguration",
          "StreamName",
          "CurrentVersion",
          "StreamARN",
        ]),
      ),
    },
    input: Schemas_UpdateStreamStorageConfigurationInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      kinesisVideoErrorAccessDeniedException,
      kinesisVideoErrorClientLimitExceededException,
      kinesisVideoErrorInvalidArgumentException,
      kinesisVideoErrorResourceInUseException,
      kinesisVideoErrorResourceNotFoundException,
      kinesisVideoErrorVersionMismatchException,
    ],
  }) as const;

/** Creates a signaling channel. */
export const makeCreateSignalingChannel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisVideoService)(createSignalingChannelOperation()),
  );

/** Creates a new Kinesis video stream. */
export const makeCreateStream = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisVideoService)(createStreamOperation()),
  );

/** An asynchronous API that deletes a stream’s existing edge configuration, as well as the corresponding media from the Edge Agent. Success means AWS accepted the request. */
export const makeDeleteEdgeConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisVideoService)(deleteEdgeConfigurationOperation()),
  );

/** Deletes a specified signaling channel. DeleteSignalingChannel is an asynchronous operation. If you don't specify the channel's current version, the most recent version is deleted. Success means AWS accepted the request. */
export const makeDeleteSignalingChannel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisVideoService)(deleteSignalingChannelOperation()),
  );

/** Deletes a Kinesis video stream and the data contained in the stream. Success means AWS accepted the request. */
export const makeDeleteStream = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisVideoService)(deleteStreamOperation()),
  );

/** Describes a stream’s edge configuration that was set using the StartEdgeConfigurationUpdate API and the latest status of the edge agent's recorder and uploader jobs. Use this API to get the status of the configuration to determine if the configuration is in sync with the Edge Agent. Use this API to evaluate the health of the Edge Agent. */
export const makeDescribeEdgeConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisVideoService)(
      describeEdgeConfigurationOperation(),
    ),
  );

/** Gets the ImageGenerationConfiguration for a given Kinesis video stream. */
export const makeDescribeImageGenerationConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisVideoService)(
      describeImageGenerationConfigurationOperation(),
    ),
  );

/** Returns the most current information about the stream. The streamName or streamARN should be provided in the input. This call returns one page. Use describeMappedResourceConfigurationPages to read subsequent pages. */
export const makeDescribeMappedResourceConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisVideoService)(
      describeMappedResourceConfigurationOperation(),
    ),
  );

/** Returns the most current information about the channel. Specify the ChannelName or ChannelARN in the input. */
export const makeDescribeMediaStorageConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisVideoService)(
      describeMediaStorageConfigurationOperation(),
    ),
  );

/** Gets the NotificationConfiguration for a given Kinesis video stream. */
export const makeDescribeNotificationConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisVideoService)(
      describeNotificationConfigurationOperation(),
    ),
  );

/** Returns the most current information about the signaling channel. You must specify either the name or the Amazon Resource Name (ARN) of the channel that you want to describe. */
export const makeDescribeSignalingChannel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisVideoService)(describeSignalingChannelOperation()),
  );

/** Returns the most current information about the specified stream. You must specify either the StreamName or the StreamARN. */
export const makeDescribeStream = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisVideoService)(describeStreamOperation()),
  );

/** Retrieves the current storage configuration for the specified Kinesis video stream. */
export const makeDescribeStreamStorageConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisVideoService)(
      describeStreamStorageConfigurationOperation(),
    ),
  );

/** Gets an endpoint for a specified stream for either reading or writing. Use this endpoint in your application to read from the specified stream (using the GetMedia or GetMediaForFragmentList operations) or write to it (using the PutMedia operation). */
export const makeGetDataEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisVideoService)(getDataEndpointOperation()),
  );

/** Provides an endpoint for the specified signaling channel to send and receive messages. This API uses the SingleMasterChannelEndpointConfiguration input parameter, which consists of the Protocols and Role properties. */
export const makeGetSignalingChannelEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisVideoService)(
      getSignalingChannelEndpointOperation(),
    ),
  );

/** Returns an array of edge configurations associated with the specified Edge Agent. This call returns one page. Use listEdgeAgentConfigurationsPages to read subsequent pages. */
export const makeListEdgeAgentConfigurations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisVideoService)(
      listEdgeAgentConfigurationsOperation(),
    ),
  );

/** Returns an array of ChannelInfo objects. Each object describes a signaling channel. To retrieve only those channels that satisfy a specific condition, you can specify a ChannelNameCondition. This call returns one page. Use listSignalingChannelsPages to read subsequent pages. */
export const makeListSignalingChannels = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisVideoService)(listSignalingChannelsOperation()),
  );

/** Returns an array of StreamInfo objects. Each object describes a stream. To retrieve only streams that satisfy a specific condition, you can specify a StreamNameCondition. This call returns one page. Use listStreamsPages to read subsequent pages. */
export const makeListStreams = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisVideoService)(listStreamsOperation()),
  );

/** Returns a list of tags associated with the specified signaling channel. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisVideoService)(listTagsForResourceOperation()),
  );

/** Returns a list of tags associated with the specified stream. */
export const makeListTagsForStream = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisVideoService)(listTagsForStreamOperation()),
  );

/** An asynchronous API that updates a stream’s existing edge configuration. The Kinesis Video Stream will sync the stream’s edge configuration with the Edge Agent IoT Greengrass component that runs on an IoT Hub Device, setup at your premise. The time to sync can vary and depends on the connectivity of the Hub Device. The SyncStatus will be updated as the edge configuration is acknowledged, and synced with the Edge Agent. */
export const makeStartEdgeConfigurationUpdate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisVideoService)(
      startEdgeConfigurationUpdateOperation(),
    ),
  );

/** Adds one or more tags to a signaling channel. A tag is a key-value pair (the value is optional) that you can define and assign to Amazon Web Services resources. If you specify a tag that already exists, the tag value is replaced with the value that you specify in the request. For more information, see Using Cost Allocation Tags in the Billing and Cost Management and Cost Management User Guide. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisVideoService)(tagResourceOperation()),
  );

/** Adds one or more tags to a stream. A tag is a key-value pair (the value is optional) that you can define and assign to Amazon Web Services resources. If you specify a tag that already exists, the tag value is replaced with the value that you specify in the request. For more information, see Using Cost Allocation Tags in the Billing and Cost Management and Cost Management User Guide. Success means AWS accepted the request. */
export const makeTagStream = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisVideoService)(tagStreamOperation()),
  );

/** Removes one or more tags from a signaling channel. In the request, specify only a tag key or keys; don't specify the value. If you specify a tag key that does not exist, it's ignored. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisVideoService)(untagResourceOperation()),
  );

/** Removes one or more tags from a stream. In the request, specify only a tag key or keys; don't specify the value. If you specify a tag key that does not exist, it's ignored. Success means AWS accepted the request. */
export const makeUntagStream = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisVideoService)(untagStreamOperation()),
  );

/** Increases or decreases the stream's data retention period by the value that you specify. To indicate whether you want to increase or decrease the data retention period, specify the Operation parameter in the request body. In the request, you must specify either the StreamName or the StreamARN. Success means AWS accepted the request. */
export const makeUpdateDataRetention = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisVideoService)(updateDataRetentionOperation()),
  );

/** Updates the StreamInfo and ImageProcessingConfiguration fields. Success means AWS accepted the request. */
export const makeUpdateImageGenerationConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisVideoService)(
      updateImageGenerationConfigurationOperation(),
    ),
  );

/** Associates a SignalingChannel to a stream to store the media. There are two signaling modes that you can specify : Success means AWS accepted the request. */
export const makeUpdateMediaStorageConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisVideoService)(
      updateMediaStorageConfigurationOperation(),
    ),
  );

/** Updates the notification information for a stream. Success means AWS accepted the request. */
export const makeUpdateNotificationConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisVideoService)(
      updateNotificationConfigurationOperation(),
    ),
  );

/** Updates the existing signaling channel. This is an asynchronous operation and takes time to complete. Success means AWS accepted the request. */
export const makeUpdateSignalingChannel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisVideoService)(updateSignalingChannelOperation()),
  );

/** Updates stream metadata, such as the device name and media type. Success means AWS accepted the request. */
export const makeUpdateStream = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisVideoService)(updateStreamOperation()),
  );

/** Updates the storage configuration for an existing Kinesis video stream. Success means AWS accepted the request. */
export const makeUpdateStreamStorageConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisVideoService)(
      updateStreamStorageConfigurationOperation(),
    ),
  );

/** The makeKinesisVideoClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeKinesisVideoClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(kinesisVideoService);
    const bindOperationPages = aws.bindOperationPages(kinesisVideoService);
    const describeMappedResourceConfigurationOperationDefinition =
      describeMappedResourceConfigurationOperation();
    const listEdgeAgentConfigurationsOperationDefinition =
      listEdgeAgentConfigurationsOperation();
    const listSignalingChannelsOperationDefinition =
      listSignalingChannelsOperation();
    const listStreamsOperationDefinition = listStreamsOperation();
    return {
      /** Creates a signaling channel. */
      createSignalingChannel: bindOperation(createSignalingChannelOperation()),
      /** Creates a new Kinesis video stream. */
      createStream: bindOperation(createStreamOperation()),
      /** An asynchronous API that deletes a stream’s existing edge configuration, as well as the corresponding media from the Edge Agent. Success means AWS accepted the request. */
      deleteEdgeConfiguration: bindOperation(
        deleteEdgeConfigurationOperation(),
      ),
      /** Deletes a specified signaling channel. DeleteSignalingChannel is an asynchronous operation. If you don't specify the channel's current version, the most recent version is deleted. Success means AWS accepted the request. */
      deleteSignalingChannel: bindOperation(deleteSignalingChannelOperation()),
      /** Deletes a Kinesis video stream and the data contained in the stream. Success means AWS accepted the request. */
      deleteStream: bindOperation(deleteStreamOperation()),
      /** Describes a stream’s edge configuration that was set using the StartEdgeConfigurationUpdate API and the latest status of the edge agent's recorder and uploader jobs. Use this API to get the status of the configuration to determine if the configuration is in sync with the Edge Agent. Use this API to evaluate the health of the Edge Agent. */
      describeEdgeConfiguration: bindOperation(
        describeEdgeConfigurationOperation(),
      ),
      /** Gets the ImageGenerationConfiguration for a given Kinesis video stream. */
      describeImageGenerationConfiguration: bindOperation(
        describeImageGenerationConfigurationOperation(),
      ),
      /** Returns the most current information about the stream. The streamName or streamARN should be provided in the input. This call returns one page. Use describeMappedResourceConfigurationPages to read subsequent pages. */
      describeMappedResourceConfiguration: bindOperation(
        describeMappedResourceConfigurationOperationDefinition,
      ),
      /** Returns the most current information about the channel. Specify the ChannelName or ChannelARN in the input. */
      describeMediaStorageConfiguration: bindOperation(
        describeMediaStorageConfigurationOperation(),
      ),
      /** Gets the NotificationConfiguration for a given Kinesis video stream. */
      describeNotificationConfiguration: bindOperation(
        describeNotificationConfigurationOperation(),
      ),
      /** Returns the most current information about the signaling channel. You must specify either the name or the Amazon Resource Name (ARN) of the channel that you want to describe. */
      describeSignalingChannel: bindOperation(
        describeSignalingChannelOperation(),
      ),
      /** Returns the most current information about the specified stream. You must specify either the StreamName or the StreamARN. */
      describeStream: bindOperation(describeStreamOperation()),
      /** Retrieves the current storage configuration for the specified Kinesis video stream. */
      describeStreamStorageConfiguration: bindOperation(
        describeStreamStorageConfigurationOperation(),
      ),
      /** Gets an endpoint for a specified stream for either reading or writing. Use this endpoint in your application to read from the specified stream (using the GetMedia or GetMediaForFragmentList operations) or write to it (using the PutMedia operation). */
      getDataEndpoint: bindOperation(getDataEndpointOperation()),
      /** Provides an endpoint for the specified signaling channel to send and receive messages. This API uses the SingleMasterChannelEndpointConfiguration input parameter, which consists of the Protocols and Role properties. */
      getSignalingChannelEndpoint: bindOperation(
        getSignalingChannelEndpointOperation(),
      ),
      /** Returns an array of edge configurations associated with the specified Edge Agent. This call returns one page. Use listEdgeAgentConfigurationsPages to read subsequent pages. */
      listEdgeAgentConfigurations: bindOperation(
        listEdgeAgentConfigurationsOperationDefinition,
      ),
      /** Returns an array of ChannelInfo objects. Each object describes a signaling channel. To retrieve only those channels that satisfy a specific condition, you can specify a ChannelNameCondition. This call returns one page. Use listSignalingChannelsPages to read subsequent pages. */
      listSignalingChannels: bindOperation(
        listSignalingChannelsOperationDefinition,
      ),
      /** Returns an array of StreamInfo objects. Each object describes a stream. To retrieve only streams that satisfy a specific condition, you can specify a StreamNameCondition. This call returns one page. Use listStreamsPages to read subsequent pages. */
      listStreams: bindOperation(listStreamsOperationDefinition),
      /** Returns a list of tags associated with the specified signaling channel. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Returns a list of tags associated with the specified stream. */
      listTagsForStream: bindOperation(listTagsForStreamOperation()),
      /** An asynchronous API that updates a stream’s existing edge configuration. The Kinesis Video Stream will sync the stream’s edge configuration with the Edge Agent IoT Greengrass component that runs on an IoT Hub Device, setup at your premise. The time to sync can vary and depends on the connectivity of the Hub Device. The SyncStatus will be updated as the edge configuration is acknowledged, and synced with the Edge Agent. */
      startEdgeConfigurationUpdate: bindOperation(
        startEdgeConfigurationUpdateOperation(),
      ),
      /** Adds one or more tags to a signaling channel. A tag is a key-value pair (the value is optional) that you can define and assign to Amazon Web Services resources. If you specify a tag that already exists, the tag value is replaced with the value that you specify in the request. For more information, see Using Cost Allocation Tags in the Billing and Cost Management and Cost Management User Guide. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Adds one or more tags to a stream. A tag is a key-value pair (the value is optional) that you can define and assign to Amazon Web Services resources. If you specify a tag that already exists, the tag value is replaced with the value that you specify in the request. For more information, see Using Cost Allocation Tags in the Billing and Cost Management and Cost Management User Guide. Success means AWS accepted the request. */
      tagStream: bindOperation(tagStreamOperation()),
      /** Removes one or more tags from a signaling channel. In the request, specify only a tag key or keys; don't specify the value. If you specify a tag key that does not exist, it's ignored. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Removes one or more tags from a stream. In the request, specify only a tag key or keys; don't specify the value. If you specify a tag key that does not exist, it's ignored. Success means AWS accepted the request. */
      untagStream: bindOperation(untagStreamOperation()),
      /** Increases or decreases the stream's data retention period by the value that you specify. To indicate whether you want to increase or decrease the data retention period, specify the Operation parameter in the request body. In the request, you must specify either the StreamName or the StreamARN. Success means AWS accepted the request. */
      updateDataRetention: bindOperation(updateDataRetentionOperation()),
      /** Updates the StreamInfo and ImageProcessingConfiguration fields. Success means AWS accepted the request. */
      updateImageGenerationConfiguration: bindOperation(
        updateImageGenerationConfigurationOperation(),
      ),
      /** Associates a SignalingChannel to a stream to store the media. There are two signaling modes that you can specify : Success means AWS accepted the request. */
      updateMediaStorageConfiguration: bindOperation(
        updateMediaStorageConfigurationOperation(),
      ),
      /** Updates the notification information for a stream. Success means AWS accepted the request. */
      updateNotificationConfiguration: bindOperation(
        updateNotificationConfigurationOperation(),
      ),
      /** Updates the existing signaling channel. This is an asynchronous operation and takes time to complete. Success means AWS accepted the request. */
      updateSignalingChannel: bindOperation(updateSignalingChannelOperation()),
      /** Updates stream metadata, such as the device name and media type. Success means AWS accepted the request. */
      updateStream: bindOperation(updateStreamOperation()),
      /** Updates the storage configuration for an existing Kinesis video stream. Success means AWS accepted the request. */
      updateStreamStorageConfiguration: bindOperation(
        updateStreamStorageConfigurationOperation(),
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeMappedResourceConfigurationPages: bindOperationPages(
        describeMappedResourceConfigurationOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listEdgeAgentConfigurationsPages: bindOperationPages(
        listEdgeAgentConfigurationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSignalingChannelsPages: bindOperationPages(
        listSignalingChannelsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listStreamsPages: bindOperationPages(listStreamsOperationDefinition),
    };
  },
);
