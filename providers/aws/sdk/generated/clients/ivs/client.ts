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
  BatchGetChannelRequest as Schemas_BatchGetChannelRequest,
  BatchGetChannelResponseContent as Schemas_BatchGetChannelResponseContent,
  BatchGetStreamKeyRequest as Schemas_BatchGetStreamKeyRequest,
  BatchGetStreamKeyResponseContent as Schemas_BatchGetStreamKeyResponseContent,
  BatchStartViewerSessionRevocationRequest as Schemas_BatchStartViewerSessionRevocationRequest,
  BatchStartViewerSessionRevocationResponseContent as Schemas_BatchStartViewerSessionRevocationResponseContent,
  ChannelNotBroadcasting as Schemas_ChannelNotBroadcasting,
  ConflictException as Schemas_ConflictException,
  CreateAdConfigurationRequest as Schemas_CreateAdConfigurationRequest,
  CreateAdConfigurationResponseContent as Schemas_CreateAdConfigurationResponseContent,
  CreateChannelRequest as Schemas_CreateChannelRequest,
  CreateChannelResponseContent as Schemas_CreateChannelResponseContent,
  CreateFailoverSlateConfigurationRequest as Schemas_CreateFailoverSlateConfigurationRequest,
  CreateFailoverSlateConfigurationResponseContent as Schemas_CreateFailoverSlateConfigurationResponseContent,
  CreatePlaybackRestrictionPolicyRequest as Schemas_CreatePlaybackRestrictionPolicyRequest,
  CreatePlaybackRestrictionPolicyResponseContent as Schemas_CreatePlaybackRestrictionPolicyResponseContent,
  CreateRecordingConfigurationRequest as Schemas_CreateRecordingConfigurationRequest,
  CreateRecordingConfigurationResponseContent as Schemas_CreateRecordingConfigurationResponseContent,
  CreateStreamKeyRequest as Schemas_CreateStreamKeyRequest,
  CreateStreamKeyResponseContent as Schemas_CreateStreamKeyResponseContent,
  DeleteAdConfigurationRequest as Schemas_DeleteAdConfigurationRequest,
  DeleteChannelRequest as Schemas_DeleteChannelRequest,
  DeleteFailoverSlateConfigurationRequest as Schemas_DeleteFailoverSlateConfigurationRequest,
  DeletePlaybackKeyPairRequest as Schemas_DeletePlaybackKeyPairRequest,
  DeletePlaybackRestrictionPolicyRequest as Schemas_DeletePlaybackRestrictionPolicyRequest,
  DeleteRecordingConfigurationRequest as Schemas_DeleteRecordingConfigurationRequest,
  DeleteStreamKeyRequest as Schemas_DeleteStreamKeyRequest,
  GetAdConfigurationRequest as Schemas_GetAdConfigurationRequest,
  GetAdConfigurationResponseContent as Schemas_GetAdConfigurationResponseContent,
  GetChannelRequest as Schemas_GetChannelRequest,
  GetChannelResponseContent as Schemas_GetChannelResponseContent,
  GetFailoverSlateConfigurationRequest as Schemas_GetFailoverSlateConfigurationRequest,
  GetFailoverSlateConfigurationResponseContent as Schemas_GetFailoverSlateConfigurationResponseContent,
  GetPlaybackKeyPairRequest as Schemas_GetPlaybackKeyPairRequest,
  GetPlaybackKeyPairResponseContent as Schemas_GetPlaybackKeyPairResponseContent,
  GetPlaybackRestrictionPolicyRequest as Schemas_GetPlaybackRestrictionPolicyRequest,
  GetPlaybackRestrictionPolicyResponseContent as Schemas_GetPlaybackRestrictionPolicyResponseContent,
  GetRecordingConfigurationRequest as Schemas_GetRecordingConfigurationRequest,
  GetRecordingConfigurationResponseContent as Schemas_GetRecordingConfigurationResponseContent,
  GetStreamKeyRequest as Schemas_GetStreamKeyRequest,
  GetStreamKeyResponseContent as Schemas_GetStreamKeyResponseContent,
  GetStreamRequest as Schemas_GetStreamRequest,
  GetStreamResponseContent as Schemas_GetStreamResponseContent,
  GetStreamSessionRequest as Schemas_GetStreamSessionRequest,
  GetStreamSessionResponseContent as Schemas_GetStreamSessionResponseContent,
  ImportPlaybackKeyPairRequest as Schemas_ImportPlaybackKeyPairRequest,
  ImportPlaybackKeyPairResponseContent as Schemas_ImportPlaybackKeyPairResponseContent,
  InsertAdBreakRequest as Schemas_InsertAdBreakRequest,
  InsertAdBreakResponseContent as Schemas_InsertAdBreakResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListAdConfigurationsRequest as Schemas_ListAdConfigurationsRequest,
  ListAdConfigurationsResponseContent as Schemas_ListAdConfigurationsResponseContent,
  ListChannelsRequest as Schemas_ListChannelsRequest,
  ListChannelsResponseContent as Schemas_ListChannelsResponseContent,
  ListFailoverSlateConfigurationsRequest as Schemas_ListFailoverSlateConfigurationsRequest,
  ListFailoverSlateConfigurationsResponseContent as Schemas_ListFailoverSlateConfigurationsResponseContent,
  ListPlaybackKeyPairsRequest as Schemas_ListPlaybackKeyPairsRequest,
  ListPlaybackKeyPairsResponseContent as Schemas_ListPlaybackKeyPairsResponseContent,
  ListPlaybackRestrictionPoliciesRequest as Schemas_ListPlaybackRestrictionPoliciesRequest,
  ListPlaybackRestrictionPoliciesResponseContent as Schemas_ListPlaybackRestrictionPoliciesResponseContent,
  ListRecordingConfigurationsRequest as Schemas_ListRecordingConfigurationsRequest,
  ListRecordingConfigurationsResponseContent as Schemas_ListRecordingConfigurationsResponseContent,
  ListStreamKeysRequest as Schemas_ListStreamKeysRequest,
  ListStreamKeysResponseContent as Schemas_ListStreamKeysResponseContent,
  ListStreamSessionsRequest as Schemas_ListStreamSessionsRequest,
  ListStreamSessionsResponseContent as Schemas_ListStreamSessionsResponseContent,
  ListStreamsRequest as Schemas_ListStreamsRequest,
  ListStreamsResponseContent as Schemas_ListStreamsResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  PendingVerification as Schemas_PendingVerification,
  PutMetadataRequest as Schemas_PutMetadataRequest,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  ServiceUnavailable as Schemas_ServiceUnavailable,
  StartViewerSessionRevocationRequest as Schemas_StartViewerSessionRevocationRequest,
  StopStreamRequest as Schemas_StopStreamRequest,
  StreamUnavailable as Schemas_StreamUnavailable,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateAdConfigurationRequest as Schemas_UpdateAdConfigurationRequest,
  UpdateAdConfigurationResponseContent as Schemas_UpdateAdConfigurationResponseContent,
  UpdateChannelRequest as Schemas_UpdateChannelRequest,
  UpdateChannelResponseContent as Schemas_UpdateChannelResponseContent,
  UpdateFailoverSlateConfigurationRequest as Schemas_UpdateFailoverSlateConfigurationRequest,
  UpdateFailoverSlateConfigurationResponseContent as Schemas_UpdateFailoverSlateConfigurationResponseContent,
  UpdatePlaybackRestrictionPolicyRequest as Schemas_UpdatePlaybackRestrictionPolicyRequest,
  UpdatePlaybackRestrictionPolicyResponseContent as Schemas_UpdatePlaybackRestrictionPolicyResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const ivsService: AwsServiceDefinition = {
  service: "com.amazonaws.ivs#AmazonInteractiveVideoService",
  version: "2020-07-14",
  protocol: "restJson1",
  signingName: "ivs",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://ivs.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://ivs.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://ivs.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ivs.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ivs.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ivs.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://ivs-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://ivs-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://ivs-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ivs-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ivs-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ivs-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://ivs.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://ivs.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://ivs.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ivs.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ivs.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ivs.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://ivs-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://ivs-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://ivs-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ivs-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ivs-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ivs-fips.{region}.api.amazonwebservices.eu",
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

const ivsErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const ivsErrorServiceUnavailable = {
  name: "ServiceUnavailable",
  retryable: null,
  schema: Schemas_ServiceUnavailable,
};

const ivsErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const ivsErrorPendingVerification = {
  name: "PendingVerification",
  retryable: null,
  schema: Schemas_PendingVerification,
};

const ivsErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const ivsErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const ivsErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const ivsErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const ivsErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const ivsErrorChannelNotBroadcasting = {
  name: "ChannelNotBroadcasting",
  retryable: null,
  schema: Schemas_ChannelNotBroadcasting,
};

const ivsErrorStreamUnavailable = {
  name: "StreamUnavailable",
  retryable: null,
  schema: Schemas_StreamUnavailable,
};

const batchGetChannelOperation = () =>
  ({
    name: "BatchGetChannel",
    method: "POST",
    path: "/BatchGetChannel",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_BatchGetChannelRequest.mapFields(
        FxStruct_pick(["arns"]),
      ),
    },
    input: Schemas_BatchGetChannelRequest,
    output: Schemas_BatchGetChannelResponseContent,
    errors: [
      ivsErrorAccessDeniedException,
      ivsErrorServiceUnavailable,
      ivsErrorValidationException,
    ],
  }) as const;

const batchGetStreamKeyOperation = () =>
  ({
    name: "BatchGetStreamKey",
    method: "POST",
    path: "/BatchGetStreamKey",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_BatchGetStreamKeyRequest.mapFields(
        FxStruct_pick(["arns"]),
      ),
    },
    input: Schemas_BatchGetStreamKeyRequest,
    output: Schemas_BatchGetStreamKeyResponseContent,
    errors: [
      ivsErrorAccessDeniedException,
      ivsErrorServiceUnavailable,
      ivsErrorValidationException,
    ],
  }) as const;

const batchStartViewerSessionRevocationOperation = () =>
  ({
    name: "BatchStartViewerSessionRevocation",
    method: "POST",
    path: "/BatchStartViewerSessionRevocation",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_BatchStartViewerSessionRevocationRequest.mapFields(
        FxStruct_pick(["viewerSessions"]),
      ),
    },
    input: Schemas_BatchStartViewerSessionRevocationRequest,
    output: Schemas_BatchStartViewerSessionRevocationResponseContent,
    errors: [
      ivsErrorAccessDeniedException,
      ivsErrorPendingVerification,
      ivsErrorThrottlingException,
      ivsErrorValidationException,
    ],
  }) as const;

const createAdConfigurationOperation = () =>
  ({
    name: "CreateAdConfiguration",
    method: "POST",
    path: "/CreateAdConfiguration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateAdConfigurationRequest.mapFields(
        FxStruct_pick([
          "postRollConfiguration",
          "name",
          "mediaTailorPlaybackConfigurations",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateAdConfigurationRequest,
    output: Schemas_CreateAdConfigurationResponseContent,
    errors: [
      ivsErrorAccessDeniedException,
      ivsErrorConflictException,
      ivsErrorInternalServerException,
      ivsErrorPendingVerification,
      ivsErrorResourceNotFoundException,
      ivsErrorServiceQuotaExceededException,
      ivsErrorThrottlingException,
      ivsErrorValidationException,
    ],
  }) as const;

const createChannelOperation = () =>
  ({
    name: "CreateChannel",
    method: "POST",
    path: "/CreateChannel",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateChannelRequest.mapFields(
        FxStruct_pick([
          "insecureIngest",
          "failoverSlateConfigurationArn",
          "preset",
          "type",
          "playbackRestrictionPolicyArn",
          "tags",
          "latencyMode",
          "multitrackInputConfiguration",
          "adConfigurationArn",
          "authorized",
          "name",
          "containerFormat",
          "recordingConfigurationArn",
        ]),
      ),
    },
    input: Schemas_CreateChannelRequest,
    output: Schemas_CreateChannelResponseContent,
    errors: [
      ivsErrorAccessDeniedException,
      ivsErrorPendingVerification,
      ivsErrorResourceNotFoundException,
      ivsErrorServiceQuotaExceededException,
      ivsErrorValidationException,
    ],
  }) as const;

const createFailoverSlateConfigurationOperation = () =>
  ({
    name: "CreateFailoverSlateConfiguration",
    method: "POST",
    path: "/CreateFailoverSlateConfiguration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateFailoverSlateConfigurationRequest.mapFields(
        FxStruct_pick([
          "maxSlateDisplaySeconds",
          "minSlateDisplaySeconds",
          "activationThresholdSeconds",
          "name",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateFailoverSlateConfigurationRequest,
    output: Schemas_CreateFailoverSlateConfigurationResponseContent,
    errors: [
      ivsErrorAccessDeniedException,
      ivsErrorConflictException,
      ivsErrorInternalServerException,
      ivsErrorServiceQuotaExceededException,
      ivsErrorThrottlingException,
      ivsErrorValidationException,
    ],
  }) as const;

const createPlaybackRestrictionPolicyOperation = () =>
  ({
    name: "CreatePlaybackRestrictionPolicy",
    method: "POST",
    path: "/CreatePlaybackRestrictionPolicy",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreatePlaybackRestrictionPolicyRequest.mapFields(
        FxStruct_pick([
          "allowedOrigins",
          "enableStrictOriginEnforcement",
          "name",
          "allowedCountries",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreatePlaybackRestrictionPolicyRequest,
    output: Schemas_CreatePlaybackRestrictionPolicyResponseContent,
    errors: [
      ivsErrorAccessDeniedException,
      ivsErrorPendingVerification,
      ivsErrorServiceQuotaExceededException,
      ivsErrorThrottlingException,
      ivsErrorValidationException,
    ],
  }) as const;

const createRecordingConfigurationOperation = () =>
  ({
    name: "CreateRecordingConfiguration",
    method: "POST",
    path: "/CreateRecordingConfiguration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateRecordingConfigurationRequest.mapFields(
        FxStruct_pick([
          "renditionConfiguration",
          "destinationConfiguration",
          "recordingReconnectWindowSeconds",
          "thumbnailConfiguration",
          "name",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateRecordingConfigurationRequest,
    output: Schemas_CreateRecordingConfigurationResponseContent,
    errors: [
      ivsErrorAccessDeniedException,
      ivsErrorConflictException,
      ivsErrorInternalServerException,
      ivsErrorPendingVerification,
      ivsErrorServiceQuotaExceededException,
      ivsErrorValidationException,
    ],
  }) as const;

const createStreamKeyOperation = () =>
  ({
    name: "CreateStreamKey",
    method: "POST",
    path: "/CreateStreamKey",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateStreamKeyRequest.mapFields(
        FxStruct_pick(["channelArn", "tags"]),
      ),
    },
    input: Schemas_CreateStreamKeyRequest,
    output: Schemas_CreateStreamKeyResponseContent,
    errors: [
      ivsErrorAccessDeniedException,
      ivsErrorPendingVerification,
      ivsErrorResourceNotFoundException,
      ivsErrorServiceQuotaExceededException,
      ivsErrorValidationException,
    ],
  }) as const;

const deleteAdConfigurationOperation = () =>
  ({
    name: "DeleteAdConfiguration",
    method: "POST",
    path: "/DeleteAdConfiguration",
    rest: {
      status: 204,
    },
    requestFields: {
      payload: Schemas_DeleteAdConfigurationRequest.mapFields(
        FxStruct_pick(["arn"]),
      ),
    },
    input: Schemas_DeleteAdConfigurationRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      ivsErrorAccessDeniedException,
      ivsErrorConflictException,
      ivsErrorInternalServerException,
      ivsErrorResourceNotFoundException,
      ivsErrorValidationException,
    ],
  }) as const;

const deleteChannelOperation = () =>
  ({
    name: "DeleteChannel",
    method: "POST",
    path: "/DeleteChannel",
    rest: {
      status: 204,
    },
    requestFields: {
      payload: Schemas_DeleteChannelRequest.mapFields(FxStruct_pick(["arn"])),
    },
    input: Schemas_DeleteChannelRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      ivsErrorAccessDeniedException,
      ivsErrorConflictException,
      ivsErrorPendingVerification,
      ivsErrorResourceNotFoundException,
      ivsErrorValidationException,
    ],
  }) as const;

const deleteFailoverSlateConfigurationOperation = () =>
  ({
    name: "DeleteFailoverSlateConfiguration",
    method: "POST",
    path: "/DeleteFailoverSlateConfiguration",
    rest: {
      status: 204,
    },
    requestFields: {
      payload: Schemas_DeleteFailoverSlateConfigurationRequest.mapFields(
        FxStruct_pick(["arn"]),
      ),
    },
    input: Schemas_DeleteFailoverSlateConfigurationRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      ivsErrorAccessDeniedException,
      ivsErrorConflictException,
      ivsErrorInternalServerException,
      ivsErrorResourceNotFoundException,
      ivsErrorValidationException,
    ],
  }) as const;

const deletePlaybackKeyPairOperation = () =>
  ({
    name: "DeletePlaybackKeyPair",
    method: "POST",
    path: "/DeletePlaybackKeyPair",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeletePlaybackKeyPairRequest.mapFields(
        FxStruct_pick(["arn"]),
      ),
    },
    input: Schemas_DeletePlaybackKeyPairRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ivsErrorAccessDeniedException,
      ivsErrorPendingVerification,
      ivsErrorResourceNotFoundException,
      ivsErrorValidationException,
    ],
  }) as const;

const deletePlaybackRestrictionPolicyOperation = () =>
  ({
    name: "DeletePlaybackRestrictionPolicy",
    method: "POST",
    path: "/DeletePlaybackRestrictionPolicy",
    rest: {
      status: 204,
    },
    requestFields: {
      payload: Schemas_DeletePlaybackRestrictionPolicyRequest.mapFields(
        FxStruct_pick(["arn"]),
      ),
    },
    input: Schemas_DeletePlaybackRestrictionPolicyRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      ivsErrorAccessDeniedException,
      ivsErrorConflictException,
      ivsErrorPendingVerification,
      ivsErrorResourceNotFoundException,
      ivsErrorValidationException,
    ],
  }) as const;

const deleteRecordingConfigurationOperation = () =>
  ({
    name: "DeleteRecordingConfiguration",
    method: "POST",
    path: "/DeleteRecordingConfiguration",
    rest: {
      status: 204,
    },
    requestFields: {
      payload: Schemas_DeleteRecordingConfigurationRequest.mapFields(
        FxStruct_pick(["arn"]),
      ),
    },
    input: Schemas_DeleteRecordingConfigurationRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      ivsErrorAccessDeniedException,
      ivsErrorConflictException,
      ivsErrorInternalServerException,
      ivsErrorResourceNotFoundException,
      ivsErrorValidationException,
    ],
  }) as const;

const deleteStreamKeyOperation = () =>
  ({
    name: "DeleteStreamKey",
    method: "POST",
    path: "/DeleteStreamKey",
    rest: {
      status: 204,
    },
    requestFields: {
      payload: Schemas_DeleteStreamKeyRequest.mapFields(FxStruct_pick(["arn"])),
    },
    input: Schemas_DeleteStreamKeyRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      ivsErrorAccessDeniedException,
      ivsErrorPendingVerification,
      ivsErrorResourceNotFoundException,
      ivsErrorValidationException,
    ],
  }) as const;

const getAdConfigurationOperation = () =>
  ({
    name: "GetAdConfiguration",
    method: "POST",
    path: "/GetAdConfiguration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetAdConfigurationRequest.mapFields(
        FxStruct_pick(["arn"]),
      ),
    },
    input: Schemas_GetAdConfigurationRequest,
    output: Schemas_GetAdConfigurationResponseContent,
    errors: [
      ivsErrorAccessDeniedException,
      ivsErrorInternalServerException,
      ivsErrorResourceNotFoundException,
      ivsErrorValidationException,
    ],
  }) as const;

const getChannelOperation = () =>
  ({
    name: "GetChannel",
    method: "POST",
    path: "/GetChannel",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetChannelRequest.mapFields(FxStruct_pick(["arn"])),
    },
    input: Schemas_GetChannelRequest,
    output: Schemas_GetChannelResponseContent,
    errors: [
      ivsErrorAccessDeniedException,
      ivsErrorResourceNotFoundException,
      ivsErrorValidationException,
    ],
  }) as const;

const getFailoverSlateConfigurationOperation = () =>
  ({
    name: "GetFailoverSlateConfiguration",
    method: "POST",
    path: "/GetFailoverSlateConfiguration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetFailoverSlateConfigurationRequest.mapFields(
        FxStruct_pick(["arn"]),
      ),
    },
    input: Schemas_GetFailoverSlateConfigurationRequest,
    output: Schemas_GetFailoverSlateConfigurationResponseContent,
    errors: [
      ivsErrorAccessDeniedException,
      ivsErrorInternalServerException,
      ivsErrorResourceNotFoundException,
      ivsErrorValidationException,
    ],
  }) as const;

const getPlaybackKeyPairOperation = () =>
  ({
    name: "GetPlaybackKeyPair",
    method: "POST",
    path: "/GetPlaybackKeyPair",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetPlaybackKeyPairRequest.mapFields(
        FxStruct_pick(["arn"]),
      ),
    },
    input: Schemas_GetPlaybackKeyPairRequest,
    output: Schemas_GetPlaybackKeyPairResponseContent,
    errors: [
      ivsErrorAccessDeniedException,
      ivsErrorResourceNotFoundException,
      ivsErrorValidationException,
    ],
  }) as const;

const getPlaybackRestrictionPolicyOperation = () =>
  ({
    name: "GetPlaybackRestrictionPolicy",
    method: "POST",
    path: "/GetPlaybackRestrictionPolicy",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetPlaybackRestrictionPolicyRequest.mapFields(
        FxStruct_pick(["arn"]),
      ),
    },
    input: Schemas_GetPlaybackRestrictionPolicyRequest,
    output: Schemas_GetPlaybackRestrictionPolicyResponseContent,
    errors: [
      ivsErrorAccessDeniedException,
      ivsErrorPendingVerification,
      ivsErrorResourceNotFoundException,
      ivsErrorValidationException,
    ],
  }) as const;

const getRecordingConfigurationOperation = () =>
  ({
    name: "GetRecordingConfiguration",
    method: "POST",
    path: "/GetRecordingConfiguration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetRecordingConfigurationRequest.mapFields(
        FxStruct_pick(["arn"]),
      ),
    },
    input: Schemas_GetRecordingConfigurationRequest,
    output: Schemas_GetRecordingConfigurationResponseContent,
    errors: [
      ivsErrorAccessDeniedException,
      ivsErrorInternalServerException,
      ivsErrorResourceNotFoundException,
      ivsErrorValidationException,
    ],
  }) as const;

const getStreamOperation = () =>
  ({
    name: "GetStream",
    method: "POST",
    path: "/GetStream",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetStreamRequest.mapFields(
        FxStruct_pick(["channelArn"]),
      ),
    },
    input: Schemas_GetStreamRequest,
    output: Schemas_GetStreamResponseContent,
    errors: [
      ivsErrorAccessDeniedException,
      ivsErrorChannelNotBroadcasting,
      ivsErrorResourceNotFoundException,
      ivsErrorValidationException,
    ],
  }) as const;

const getStreamKeyOperation = () =>
  ({
    name: "GetStreamKey",
    method: "POST",
    path: "/GetStreamKey",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetStreamKeyRequest.mapFields(FxStruct_pick(["arn"])),
    },
    input: Schemas_GetStreamKeyRequest,
    output: Schemas_GetStreamKeyResponseContent,
    errors: [
      ivsErrorAccessDeniedException,
      ivsErrorResourceNotFoundException,
      ivsErrorValidationException,
    ],
  }) as const;

const getStreamSessionOperation = () =>
  ({
    name: "GetStreamSession",
    method: "POST",
    path: "/GetStreamSession",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetStreamSessionRequest.mapFields(
        FxStruct_pick(["channelArn", "streamId"]),
      ),
    },
    input: Schemas_GetStreamSessionRequest,
    output: Schemas_GetStreamSessionResponseContent,
    errors: [
      ivsErrorAccessDeniedException,
      ivsErrorResourceNotFoundException,
      ivsErrorValidationException,
    ],
  }) as const;

const importPlaybackKeyPairOperation = () =>
  ({
    name: "ImportPlaybackKeyPair",
    method: "POST",
    path: "/ImportPlaybackKeyPair",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ImportPlaybackKeyPairRequest.mapFields(
        FxStruct_pick(["publicKeyMaterial", "name", "tags"]),
      ),
    },
    input: Schemas_ImportPlaybackKeyPairRequest,
    output: Schemas_ImportPlaybackKeyPairResponseContent,
    errors: [
      ivsErrorAccessDeniedException,
      ivsErrorConflictException,
      ivsErrorPendingVerification,
      ivsErrorServiceQuotaExceededException,
      ivsErrorValidationException,
    ],
  }) as const;

const insertAdBreakOperation = () =>
  ({
    name: "InsertAdBreak",
    method: "POST",
    path: "/InsertAdBreak",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_InsertAdBreakRequest.mapFields(
        FxStruct_pick([
          "channelArn",
          "adBreakId",
          "durationSeconds",
          "targetStartAt",
        ]),
      ),
    },
    input: Schemas_InsertAdBreakRequest,
    output: Schemas_InsertAdBreakResponseContent,
    errors: [
      ivsErrorAccessDeniedException,
      ivsErrorChannelNotBroadcasting,
      ivsErrorConflictException,
      ivsErrorInternalServerException,
      ivsErrorResourceNotFoundException,
      ivsErrorThrottlingException,
      ivsErrorValidationException,
    ],
  }) as const;

const listAdConfigurationsOperation = () =>
  ({
    name: "ListAdConfigurations",
    method: "POST",
    path: "/ListAdConfigurations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListAdConfigurationsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListAdConfigurationsRequest,
    output: Schemas_ListAdConfigurationsResponseContent,
    errors: [
      ivsErrorAccessDeniedException,
      ivsErrorInternalServerException,
      ivsErrorValidationException,
    ],
  }) as const;

const listChannelsOperation = () =>
  ({
    name: "ListChannels",
    method: "POST",
    path: "/ListChannels",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListChannelsRequest.mapFields(
        FxStruct_pick([
          "filterByName",
          "filterByAdConfigurationArn",
          "filterByPlaybackRestrictionPolicyArn",
          "nextToken",
          "maxResults",
          "filterByFailoverSlateConfigurationArn",
          "filterByRecordingConfigurationArn",
        ]),
      ),
    },
    input: Schemas_ListChannelsRequest,
    output: Schemas_ListChannelsResponseContent,
    errors: [
      ivsErrorAccessDeniedException,
      ivsErrorConflictException,
      ivsErrorValidationException,
    ],
  }) as const;

const listFailoverSlateConfigurationsOperation = () =>
  ({
    name: "ListFailoverSlateConfigurations",
    method: "POST",
    path: "/ListFailoverSlateConfigurations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListFailoverSlateConfigurationsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListFailoverSlateConfigurationsRequest,
    output: Schemas_ListFailoverSlateConfigurationsResponseContent,
    errors: [
      ivsErrorAccessDeniedException,
      ivsErrorInternalServerException,
      ivsErrorValidationException,
    ],
  }) as const;

const listPlaybackKeyPairsOperation = () =>
  ({
    name: "ListPlaybackKeyPairs",
    method: "POST",
    path: "/ListPlaybackKeyPairs",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListPlaybackKeyPairsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListPlaybackKeyPairsRequest,
    output: Schemas_ListPlaybackKeyPairsResponseContent,
    errors: [ivsErrorAccessDeniedException, ivsErrorValidationException],
  }) as const;

const listPlaybackRestrictionPoliciesOperation = () =>
  ({
    name: "ListPlaybackRestrictionPolicies",
    method: "POST",
    path: "/ListPlaybackRestrictionPolicies",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListPlaybackRestrictionPoliciesRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListPlaybackRestrictionPoliciesRequest,
    output: Schemas_ListPlaybackRestrictionPoliciesResponseContent,
    errors: [
      ivsErrorAccessDeniedException,
      ivsErrorConflictException,
      ivsErrorPendingVerification,
      ivsErrorValidationException,
    ],
  }) as const;

const listRecordingConfigurationsOperation = () =>
  ({
    name: "ListRecordingConfigurations",
    method: "POST",
    path: "/ListRecordingConfigurations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListRecordingConfigurationsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListRecordingConfigurationsRequest,
    output: Schemas_ListRecordingConfigurationsResponseContent,
    errors: [
      ivsErrorAccessDeniedException,
      ivsErrorInternalServerException,
      ivsErrorValidationException,
    ],
  }) as const;

const listStreamKeysOperation = () =>
  ({
    name: "ListStreamKeys",
    method: "POST",
    path: "/ListStreamKeys",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListStreamKeysRequest.mapFields(
        FxStruct_pick(["channelArn", "nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListStreamKeysRequest,
    output: Schemas_ListStreamKeysResponseContent,
    errors: [
      ivsErrorAccessDeniedException,
      ivsErrorResourceNotFoundException,
      ivsErrorValidationException,
    ],
  }) as const;

const listStreamSessionsOperation = () =>
  ({
    name: "ListStreamSessions",
    method: "POST",
    path: "/ListStreamSessions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListStreamSessionsRequest.mapFields(
        FxStruct_pick(["channelArn", "nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListStreamSessionsRequest,
    output: Schemas_ListStreamSessionsResponseContent,
    errors: [
      ivsErrorAccessDeniedException,
      ivsErrorResourceNotFoundException,
      ivsErrorValidationException,
    ],
  }) as const;

const listStreamsOperation = () =>
  ({
    name: "ListStreams",
    method: "POST",
    path: "/ListStreams",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListStreamsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "filterBy"]),
      ),
    },
    input: Schemas_ListStreamsRequest,
    output: Schemas_ListStreamsResponseContent,
    errors: [ivsErrorAccessDeniedException, ivsErrorValidationException],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListTagsForResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponseContent,
    errors: [
      ivsErrorInternalServerException,
      ivsErrorResourceNotFoundException,
      ivsErrorValidationException,
    ],
  }) as const;

const putMetadataOperation = () =>
  ({
    name: "PutMetadata",
    method: "POST",
    path: "/PutMetadata",
    rest: {
      status: 204,
    },
    requestFields: {
      payload: Schemas_PutMetadataRequest.mapFields(
        FxStruct_pick(["metadata", "channelArn"]),
      ),
    },
    input: Schemas_PutMetadataRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      ivsErrorAccessDeniedException,
      ivsErrorChannelNotBroadcasting,
      ivsErrorResourceNotFoundException,
      ivsErrorThrottlingException,
      ivsErrorValidationException,
    ],
  }) as const;

const startViewerSessionRevocationOperation = () =>
  ({
    name: "StartViewerSessionRevocation",
    method: "POST",
    path: "/StartViewerSessionRevocation",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_StartViewerSessionRevocationRequest.mapFields(
        FxStruct_pick([
          "viewerSessionVersionsLessThanOrEqualTo",
          "channelArn",
          "viewerId",
        ]),
      ),
    },
    input: Schemas_StartViewerSessionRevocationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ivsErrorAccessDeniedException,
      ivsErrorInternalServerException,
      ivsErrorPendingVerification,
      ivsErrorResourceNotFoundException,
      ivsErrorThrottlingException,
      ivsErrorValidationException,
    ],
  }) as const;

const stopStreamOperation = () =>
  ({
    name: "StopStream",
    method: "POST",
    path: "/StopStream",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_StopStreamRequest.mapFields(
        FxStruct_pick(["channelArn"]),
      ),
    },
    input: Schemas_StopStreamRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ivsErrorAccessDeniedException,
      ivsErrorChannelNotBroadcasting,
      ivsErrorResourceNotFoundException,
      ivsErrorStreamUnavailable,
      ivsErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      payload: Schemas_TagResourceRequest.mapFields(FxStruct_pick(["tags"])),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ivsErrorInternalServerException,
      ivsErrorResourceNotFoundException,
      ivsErrorValidationException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      query: Schemas_UntagResourceRequest.mapFields(FxStruct_pick(["tagKeys"])),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ivsErrorInternalServerException,
      ivsErrorResourceNotFoundException,
      ivsErrorValidationException,
    ],
  }) as const;

const updateAdConfigurationOperation = () =>
  ({
    name: "UpdateAdConfiguration",
    method: "POST",
    path: "/UpdateAdConfiguration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateAdConfigurationRequest.mapFields(
        FxStruct_pick([
          "postRollConfiguration",
          "name",
          "arn",
          "mediaTailorPlaybackConfigurations",
        ]),
      ),
    },
    input: Schemas_UpdateAdConfigurationRequest,
    output: Schemas_UpdateAdConfigurationResponseContent,
    errors: [
      ivsErrorAccessDeniedException,
      ivsErrorConflictException,
      ivsErrorInternalServerException,
      ivsErrorPendingVerification,
      ivsErrorResourceNotFoundException,
      ivsErrorServiceQuotaExceededException,
      ivsErrorThrottlingException,
      ivsErrorValidationException,
    ],
  }) as const;

const updateChannelOperation = () =>
  ({
    name: "UpdateChannel",
    method: "POST",
    path: "/UpdateChannel",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateChannelRequest.mapFields(
        FxStruct_pick([
          "insecureIngest",
          "failoverSlateConfigurationArn",
          "preset",
          "type",
          "playbackRestrictionPolicyArn",
          "latencyMode",
          "multitrackInputConfiguration",
          "adConfigurationArn",
          "authorized",
          "name",
          "containerFormat",
          "arn",
          "recordingConfigurationArn",
        ]),
      ),
    },
    input: Schemas_UpdateChannelRequest,
    output: Schemas_UpdateChannelResponseContent,
    errors: [
      ivsErrorAccessDeniedException,
      ivsErrorConflictException,
      ivsErrorPendingVerification,
      ivsErrorResourceNotFoundException,
      ivsErrorThrottlingException,
      ivsErrorValidationException,
    ],
  }) as const;

const updateFailoverSlateConfigurationOperation = () =>
  ({
    name: "UpdateFailoverSlateConfiguration",
    method: "POST",
    path: "/UpdateFailoverSlateConfiguration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateFailoverSlateConfigurationRequest.mapFields(
        FxStruct_pick([
          "maxSlateDisplaySeconds",
          "minSlateDisplaySeconds",
          "activationThresholdSeconds",
          "name",
          "arn",
        ]),
      ),
    },
    input: Schemas_UpdateFailoverSlateConfigurationRequest,
    output: Schemas_UpdateFailoverSlateConfigurationResponseContent,
    errors: [
      ivsErrorAccessDeniedException,
      ivsErrorConflictException,
      ivsErrorInternalServerException,
      ivsErrorResourceNotFoundException,
      ivsErrorServiceQuotaExceededException,
      ivsErrorThrottlingException,
      ivsErrorValidationException,
    ],
  }) as const;

const updatePlaybackRestrictionPolicyOperation = () =>
  ({
    name: "UpdatePlaybackRestrictionPolicy",
    method: "POST",
    path: "/UpdatePlaybackRestrictionPolicy",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdatePlaybackRestrictionPolicyRequest.mapFields(
        FxStruct_pick([
          "allowedOrigins",
          "enableStrictOriginEnforcement",
          "name",
          "allowedCountries",
          "arn",
        ]),
      ),
    },
    input: Schemas_UpdatePlaybackRestrictionPolicyRequest,
    output: Schemas_UpdatePlaybackRestrictionPolicyResponseContent,
    errors: [
      ivsErrorAccessDeniedException,
      ivsErrorConflictException,
      ivsErrorPendingVerification,
      ivsErrorResourceNotFoundException,
      ivsErrorValidationException,
    ],
  }) as const;

/** Performs GetChannel on multiple ARNs simultaneously. */
export const makeBatchGetChannel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsService)(batchGetChannelOperation()),
  );

/** Performs GetStreamKey on multiple ARNs simultaneously. */
export const makeBatchGetStreamKey = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsService)(batchGetStreamKeyOperation()),
  );

/** Performs StartViewerSessionRevocation on multiple channel ARN and viewer ID pairs simultaneously. */
export const makeBatchStartViewerSessionRevocation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsService)(batchStartViewerSessionRevocationOperation()),
  );

/** Creates a new ad configuration to be used for server-side ad insertion. */
export const makeCreateAdConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsService)(createAdConfigurationOperation()),
  );

/** Creates a new channel and an associated stream key to start streaming. */
export const makeCreateChannel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsService)(createChannelOperation()),
  );

/** Creates a new failover slate configuration. */
export const makeCreateFailoverSlateConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsService)(createFailoverSlateConfigurationOperation()),
  );

/** Creates a new playback restriction policy, for constraining playback by countries and/or origins. */
export const makeCreatePlaybackRestrictionPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsService)(createPlaybackRestrictionPolicyOperation()),
  );

/** Creates a new recording configuration, used to enable recording to Amazon S3. */
export const makeCreateRecordingConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsService)(createRecordingConfigurationOperation()),
  );

/** Creates a stream key, used to initiate a stream, for the specified channel ARN. */
export const makeCreateStreamKey = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsService)(createStreamKeyOperation()),
  );

/** Deletes the specified ad configuration. Success means AWS accepted the request. */
export const makeDeleteAdConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsService)(deleteAdConfigurationOperation()),
  );

/** Deletes the specified channel and its associated stream keys. Success means AWS accepted the request. */
export const makeDeleteChannel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsService)(deleteChannelOperation()),
  );

/** Deletes the specified failover slate configuration. Success means AWS accepted the request. */
export const makeDeleteFailoverSlateConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsService)(deleteFailoverSlateConfigurationOperation()),
  );

/** Deletes a specified authorization key pair. This invalidates future viewer tokens generated using the key pair’s privateKey. For more information, see Setting Up Private Channels in the Amazon IVS User Guide. Success means AWS accepted the request. */
export const makeDeletePlaybackKeyPair = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsService)(deletePlaybackKeyPairOperation()),
  );

/** Deletes the specified playback restriction policy. Success means AWS accepted the request. */
export const makeDeletePlaybackRestrictionPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsService)(deletePlaybackRestrictionPolicyOperation()),
  );

/** Deletes the recording configuration for the specified ARN. Success means AWS accepted the request. */
export const makeDeleteRecordingConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsService)(deleteRecordingConfigurationOperation()),
  );

/** Deletes the stream key for the specified ARN, so it can no longer be used to stream. Success means AWS accepted the request. */
export const makeDeleteStreamKey = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsService)(deleteStreamKeyOperation()),
  );

/** Gets the ad configuration represented by the specified ARN. */
export const makeGetAdConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsService)(getAdConfigurationOperation()),
  );

/** Gets the channel configuration for the specified channel ARN. See also BatchGetChannel. */
export const makeGetChannel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsService)(getChannelOperation()),
  );

/** Gets the failover slate configuration for the specified ARN. */
export const makeGetFailoverSlateConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsService)(getFailoverSlateConfigurationOperation()),
  );

/** Gets a specified playback authorization key pair and returns the arn and fingerprint. The privateKey held by the caller can be used to generate viewer authorization tokens, to grant viewers access to private channels. For more information, see Setting Up Private Channels in the Amazon IVS User Guide. */
export const makeGetPlaybackKeyPair = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsService)(getPlaybackKeyPairOperation()),
  );

/** Gets the specified playback restriction policy. */
export const makeGetPlaybackRestrictionPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsService)(getPlaybackRestrictionPolicyOperation()),
  );

/** Gets the recording configuration for the specified ARN. */
export const makeGetRecordingConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsService)(getRecordingConfigurationOperation()),
  );

/** Gets information about the active (live) stream on a specified channel. */
export const makeGetStream = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsService)(getStreamOperation()),
  );

/** Gets stream-key information for a specified ARN. */
export const makeGetStreamKey = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsService)(getStreamKeyOperation()),
  );

/** Gets metadata on a specified stream. */
export const makeGetStreamSession = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsService)(getStreamSessionOperation()),
  );

/** Imports the public portion of a new key pair and returns its arn and fingerprint. The privateKey can then be used to generate viewer authorization tokens, to grant viewers access to private channels. For more information, see Setting Up Private Channels in the Amazon IVS User Guide. */
export const makeImportPlaybackKeyPair = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsService)(importPlaybackKeyPairOperation()),
  );

/** Inserts an ad marker in the playlist for the specified channel and duration using the ad configuration associated with the channel. */
export const makeInsertAdBreak = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsService)(insertAdBreakOperation()),
  );

/** Gets summary information about all ad configurations in your account, in the AWS region where the API request is processed. This call returns one page. Use listAdConfigurationsPages to read subsequent pages. */
export const makeListAdConfigurations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsService)(listAdConfigurationsOperation()),
  );

/** Gets summary information about all channels in your account, in the Amazon Web Services region where the API request is processed. This list can be filtered to match a specified name or recording-configuration ARN. Filters are mutually exclusive and cannot be used together. If you try to use both filters, you will get an error (409 ConflictException). This call returns one page. Use listChannelsPages to read subsequent pages. */
export const makeListChannels = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsService)(listChannelsOperation()),
  );

/** Gets summary information about all failover slate configurations in your account, in the Amazon Web Services region where the API request is processed. This call returns one page. Use listFailoverSlateConfigurationsPages to read subsequent pages. */
export const makeListFailoverSlateConfigurations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsService)(listFailoverSlateConfigurationsOperation()),
  );

/** Gets summary information about playback key pairs. For more information, see Setting Up Private Channels in the Amazon IVS User Guide. This call returns one page. Use listPlaybackKeyPairsPages to read subsequent pages. */
export const makeListPlaybackKeyPairs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsService)(listPlaybackKeyPairsOperation()),
  );

/** Gets summary information about playback restriction policies. This call returns one page. Use listPlaybackRestrictionPoliciesPages to read subsequent pages. */
export const makeListPlaybackRestrictionPolicies = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsService)(listPlaybackRestrictionPoliciesOperation()),
  );

/** Gets summary information about all recording configurations in your account, in the Amazon Web Services region where the API request is processed. This call returns one page. Use listRecordingConfigurationsPages to read subsequent pages. */
export const makeListRecordingConfigurations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsService)(listRecordingConfigurationsOperation()),
  );

/** Gets summary information about stream keys for the specified channel. This call returns one page. Use listStreamKeysPages to read subsequent pages. */
export const makeListStreamKeys = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsService)(listStreamKeysOperation()),
  );

/** Gets a summary of current and previous streams for a specified channel in your account, in the AWS region where the API request is processed. This call returns one page. Use listStreamSessionsPages to read subsequent pages. */
export const makeListStreamSessions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsService)(listStreamSessionsOperation()),
  );

/** Gets summary information about live streams in your account, in the Amazon Web Services region where the API request is processed. This call returns one page. Use listStreamsPages to read subsequent pages. */
export const makeListStreams = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsService)(listStreamsOperation()),
  );

/** Gets information about Amazon Web Services tags for the specified ARN. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsService)(listTagsForResourceOperation()),
  );

/** Inserts metadata into the active stream of the specified channel. At most 5 requests per second per channel are allowed, each with a maximum 1 KB payload. (If 5 TPS is not sufficient for your needs, we recommend batching your data into a single PutMetadata call.) At most 155 requests per second per account are allowed. Also see Embedding Metadata within a Video Stream in the Amazon IVS User Guide. Success means AWS accepted the request. */
export const makePutMetadata = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsService)(putMetadataOperation()),
  );

/** Starts the process of revoking the viewer session associated with a specified channel ARN and viewer ID. Optionally, you can provide a version to revoke viewer sessions less than and including that version. For instructions on associating a viewer ID with a viewer session, see Setting Up Private Channels. Success means AWS accepted the request. */
export const makeStartViewerSessionRevocation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsService)(startViewerSessionRevocationOperation()),
  );

/** Disconnects the incoming RTMPS stream for the specified channel. Can be used in conjunction with DeleteStreamKey to prevent further streaming to a channel. Success means AWS accepted the request. */
export const makeStopStream = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsService)(stopStreamOperation()),
  );

/** Adds or updates tags for the Amazon Web Services resource with the specified ARN. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsService)(tagResourceOperation()),
  );

/** Removes tags from the resource with the specified ARN. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsService)(untagResourceOperation()),
  );

/** Updates a specified ad configuration. */
export const makeUpdateAdConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsService)(updateAdConfigurationOperation()),
  );

/** Updates a channel's configuration. Live channels cannot be updated. You must stop the ongoing stream, update the channel, and restart the stream for the changes to take effect. */
export const makeUpdateChannel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsService)(updateChannelOperation()),
  );

/** Updates a specified failover slate configuration. */
export const makeUpdateFailoverSlateConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsService)(updateFailoverSlateConfigurationOperation()),
  );

/** Updates a specified playback restriction policy. */
export const makeUpdatePlaybackRestrictionPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsService)(updatePlaybackRestrictionPolicyOperation()),
  );

/** The makeIVSClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeIVSClient = /* @__PURE__ */ FxEffect_map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(ivsService);
  const bindOperationPages = aws.bindOperationPages(ivsService);
  const listAdConfigurationsOperationDefinition =
    listAdConfigurationsOperation();
  const listChannelsOperationDefinition = listChannelsOperation();
  const listFailoverSlateConfigurationsOperationDefinition =
    listFailoverSlateConfigurationsOperation();
  const listPlaybackKeyPairsOperationDefinition =
    listPlaybackKeyPairsOperation();
  const listPlaybackRestrictionPoliciesOperationDefinition =
    listPlaybackRestrictionPoliciesOperation();
  const listRecordingConfigurationsOperationDefinition =
    listRecordingConfigurationsOperation();
  const listStreamKeysOperationDefinition = listStreamKeysOperation();
  const listStreamSessionsOperationDefinition = listStreamSessionsOperation();
  const listStreamsOperationDefinition = listStreamsOperation();
  return {
    /** Performs GetChannel on multiple ARNs simultaneously. */
    batchGetChannel: bindOperation(batchGetChannelOperation()),
    /** Performs GetStreamKey on multiple ARNs simultaneously. */
    batchGetStreamKey: bindOperation(batchGetStreamKeyOperation()),
    /** Performs StartViewerSessionRevocation on multiple channel ARN and viewer ID pairs simultaneously. */
    batchStartViewerSessionRevocation: bindOperation(
      batchStartViewerSessionRevocationOperation(),
    ),
    /** Creates a new ad configuration to be used for server-side ad insertion. */
    createAdConfiguration: bindOperation(createAdConfigurationOperation()),
    /** Creates a new channel and an associated stream key to start streaming. */
    createChannel: bindOperation(createChannelOperation()),
    /** Creates a new failover slate configuration. */
    createFailoverSlateConfiguration: bindOperation(
      createFailoverSlateConfigurationOperation(),
    ),
    /** Creates a new playback restriction policy, for constraining playback by countries and/or origins. */
    createPlaybackRestrictionPolicy: bindOperation(
      createPlaybackRestrictionPolicyOperation(),
    ),
    /** Creates a new recording configuration, used to enable recording to Amazon S3. */
    createRecordingConfiguration: bindOperation(
      createRecordingConfigurationOperation(),
    ),
    /** Creates a stream key, used to initiate a stream, for the specified channel ARN. */
    createStreamKey: bindOperation(createStreamKeyOperation()),
    /** Deletes the specified ad configuration. Success means AWS accepted the request. */
    deleteAdConfiguration: bindOperation(deleteAdConfigurationOperation()),
    /** Deletes the specified channel and its associated stream keys. Success means AWS accepted the request. */
    deleteChannel: bindOperation(deleteChannelOperation()),
    /** Deletes the specified failover slate configuration. Success means AWS accepted the request. */
    deleteFailoverSlateConfiguration: bindOperation(
      deleteFailoverSlateConfigurationOperation(),
    ),
    /** Deletes a specified authorization key pair. This invalidates future viewer tokens generated using the key pair’s privateKey. For more information, see Setting Up Private Channels in the Amazon IVS User Guide. Success means AWS accepted the request. */
    deletePlaybackKeyPair: bindOperation(deletePlaybackKeyPairOperation()),
    /** Deletes the specified playback restriction policy. Success means AWS accepted the request. */
    deletePlaybackRestrictionPolicy: bindOperation(
      deletePlaybackRestrictionPolicyOperation(),
    ),
    /** Deletes the recording configuration for the specified ARN. Success means AWS accepted the request. */
    deleteRecordingConfiguration: bindOperation(
      deleteRecordingConfigurationOperation(),
    ),
    /** Deletes the stream key for the specified ARN, so it can no longer be used to stream. Success means AWS accepted the request. */
    deleteStreamKey: bindOperation(deleteStreamKeyOperation()),
    /** Gets the ad configuration represented by the specified ARN. */
    getAdConfiguration: bindOperation(getAdConfigurationOperation()),
    /** Gets the channel configuration for the specified channel ARN. See also BatchGetChannel. */
    getChannel: bindOperation(getChannelOperation()),
    /** Gets the failover slate configuration for the specified ARN. */
    getFailoverSlateConfiguration: bindOperation(
      getFailoverSlateConfigurationOperation(),
    ),
    /** Gets a specified playback authorization key pair and returns the arn and fingerprint. The privateKey held by the caller can be used to generate viewer authorization tokens, to grant viewers access to private channels. For more information, see Setting Up Private Channels in the Amazon IVS User Guide. */
    getPlaybackKeyPair: bindOperation(getPlaybackKeyPairOperation()),
    /** Gets the specified playback restriction policy. */
    getPlaybackRestrictionPolicy: bindOperation(
      getPlaybackRestrictionPolicyOperation(),
    ),
    /** Gets the recording configuration for the specified ARN. */
    getRecordingConfiguration: bindOperation(
      getRecordingConfigurationOperation(),
    ),
    /** Gets information about the active (live) stream on a specified channel. */
    getStream: bindOperation(getStreamOperation()),
    /** Gets stream-key information for a specified ARN. */
    getStreamKey: bindOperation(getStreamKeyOperation()),
    /** Gets metadata on a specified stream. */
    getStreamSession: bindOperation(getStreamSessionOperation()),
    /** Imports the public portion of a new key pair and returns its arn and fingerprint. The privateKey can then be used to generate viewer authorization tokens, to grant viewers access to private channels. For more information, see Setting Up Private Channels in the Amazon IVS User Guide. */
    importPlaybackKeyPair: bindOperation(importPlaybackKeyPairOperation()),
    /** Inserts an ad marker in the playlist for the specified channel and duration using the ad configuration associated with the channel. */
    insertAdBreak: bindOperation(insertAdBreakOperation()),
    /** Gets summary information about all ad configurations in your account, in the AWS region where the API request is processed. This call returns one page. Use listAdConfigurationsPages to read subsequent pages. */
    listAdConfigurations: bindOperation(
      listAdConfigurationsOperationDefinition,
    ),
    /** Gets summary information about all channels in your account, in the Amazon Web Services region where the API request is processed. This list can be filtered to match a specified name or recording-configuration ARN. Filters are mutually exclusive and cannot be used together. If you try to use both filters, you will get an error (409 ConflictException). This call returns one page. Use listChannelsPages to read subsequent pages. */
    listChannels: bindOperation(listChannelsOperationDefinition),
    /** Gets summary information about all failover slate configurations in your account, in the Amazon Web Services region where the API request is processed. This call returns one page. Use listFailoverSlateConfigurationsPages to read subsequent pages. */
    listFailoverSlateConfigurations: bindOperation(
      listFailoverSlateConfigurationsOperationDefinition,
    ),
    /** Gets summary information about playback key pairs. For more information, see Setting Up Private Channels in the Amazon IVS User Guide. This call returns one page. Use listPlaybackKeyPairsPages to read subsequent pages. */
    listPlaybackKeyPairs: bindOperation(
      listPlaybackKeyPairsOperationDefinition,
    ),
    /** Gets summary information about playback restriction policies. This call returns one page. Use listPlaybackRestrictionPoliciesPages to read subsequent pages. */
    listPlaybackRestrictionPolicies: bindOperation(
      listPlaybackRestrictionPoliciesOperationDefinition,
    ),
    /** Gets summary information about all recording configurations in your account, in the Amazon Web Services region where the API request is processed. This call returns one page. Use listRecordingConfigurationsPages to read subsequent pages. */
    listRecordingConfigurations: bindOperation(
      listRecordingConfigurationsOperationDefinition,
    ),
    /** Gets summary information about stream keys for the specified channel. This call returns one page. Use listStreamKeysPages to read subsequent pages. */
    listStreamKeys: bindOperation(listStreamKeysOperationDefinition),
    /** Gets a summary of current and previous streams for a specified channel in your account, in the AWS region where the API request is processed. This call returns one page. Use listStreamSessionsPages to read subsequent pages. */
    listStreamSessions: bindOperation(listStreamSessionsOperationDefinition),
    /** Gets summary information about live streams in your account, in the Amazon Web Services region where the API request is processed. This call returns one page. Use listStreamsPages to read subsequent pages. */
    listStreams: bindOperation(listStreamsOperationDefinition),
    /** Gets information about Amazon Web Services tags for the specified ARN. */
    listTagsForResource: bindOperation(listTagsForResourceOperation()),
    /** Inserts metadata into the active stream of the specified channel. At most 5 requests per second per channel are allowed, each with a maximum 1 KB payload. (If 5 TPS is not sufficient for your needs, we recommend batching your data into a single PutMetadata call.) At most 155 requests per second per account are allowed. Also see Embedding Metadata within a Video Stream in the Amazon IVS User Guide. Success means AWS accepted the request. */
    putMetadata: bindOperation(putMetadataOperation()),
    /** Starts the process of revoking the viewer session associated with a specified channel ARN and viewer ID. Optionally, you can provide a version to revoke viewer sessions less than and including that version. For instructions on associating a viewer ID with a viewer session, see Setting Up Private Channels. Success means AWS accepted the request. */
    startViewerSessionRevocation: bindOperation(
      startViewerSessionRevocationOperation(),
    ),
    /** Disconnects the incoming RTMPS stream for the specified channel. Can be used in conjunction with DeleteStreamKey to prevent further streaming to a channel. Success means AWS accepted the request. */
    stopStream: bindOperation(stopStreamOperation()),
    /** Adds or updates tags for the Amazon Web Services resource with the specified ARN. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation()),
    /** Removes tags from the resource with the specified ARN. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation()),
    /** Updates a specified ad configuration. */
    updateAdConfiguration: bindOperation(updateAdConfigurationOperation()),
    /** Updates a channel's configuration. Live channels cannot be updated. You must stop the ongoing stream, update the channel, and restart the stream for the changes to take effect. */
    updateChannel: bindOperation(updateChannelOperation()),
    /** Updates a specified failover slate configuration. */
    updateFailoverSlateConfiguration: bindOperation(
      updateFailoverSlateConfigurationOperation(),
    ),
    /** Updates a specified playback restriction policy. */
    updatePlaybackRestrictionPolicy: bindOperation(
      updatePlaybackRestrictionPolicyOperation(),
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAdConfigurationsPages: bindOperationPages(
      listAdConfigurationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listChannelsPages: bindOperationPages(listChannelsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listFailoverSlateConfigurationsPages: bindOperationPages(
      listFailoverSlateConfigurationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPlaybackKeyPairsPages: bindOperationPages(
      listPlaybackKeyPairsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPlaybackRestrictionPoliciesPages: bindOperationPages(
      listPlaybackRestrictionPoliciesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listRecordingConfigurationsPages: bindOperationPages(
      listRecordingConfigurationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listStreamKeysPages: bindOperationPages(listStreamKeysOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listStreamSessionsPages: bindOperationPages(
      listStreamSessionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listStreamsPages: bindOperationPages(listStreamsOperationDefinition),
  };
});
