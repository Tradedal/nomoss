import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import { encodeKeys as FxSchema_encodeKeys } from "effect/Schema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  BadRequestException as Schemas_BadRequestException,
  ConflictException as Schemas_ConflictException,
  CreateMediaCapturePipelineRequest as Schemas_CreateMediaCapturePipelineRequest,
  CreateMediaCapturePipelineResponseContent as Schemas_CreateMediaCapturePipelineResponseContent,
  CreateMediaConcatenationPipelineRequest as Schemas_CreateMediaConcatenationPipelineRequest,
  CreateMediaConcatenationPipelineResponseContent as Schemas_CreateMediaConcatenationPipelineResponseContent,
  CreateMediaInsightsPipelineConfigurationRequest as Schemas_CreateMediaInsightsPipelineConfigurationRequest,
  CreateMediaInsightsPipelineConfigurationResponseContent as Schemas_CreateMediaInsightsPipelineConfigurationResponseContent,
  CreateMediaInsightsPipelineRequest as Schemas_CreateMediaInsightsPipelineRequest,
  CreateMediaInsightsPipelineResponseContent as Schemas_CreateMediaInsightsPipelineResponseContent,
  CreateMediaLiveConnectorPipelineRequest as Schemas_CreateMediaLiveConnectorPipelineRequest,
  CreateMediaLiveConnectorPipelineResponseContent as Schemas_CreateMediaLiveConnectorPipelineResponseContent,
  CreateMediaPipelineKinesisVideoStreamPoolRequest as Schemas_CreateMediaPipelineKinesisVideoStreamPoolRequest,
  CreateMediaPipelineKinesisVideoStreamPoolResponseContent as Schemas_CreateMediaPipelineKinesisVideoStreamPoolResponseContent,
  CreateMediaStreamPipelineRequest as Schemas_CreateMediaStreamPipelineRequest,
  CreateMediaStreamPipelineResponseContent as Schemas_CreateMediaStreamPipelineResponseContent,
  DeleteMediaCapturePipelineRequest as Schemas_DeleteMediaCapturePipelineRequest,
  DeleteMediaInsightsPipelineConfigurationRequest as Schemas_DeleteMediaInsightsPipelineConfigurationRequest,
  DeleteMediaPipelineKinesisVideoStreamPoolRequest as Schemas_DeleteMediaPipelineKinesisVideoStreamPoolRequest,
  DeleteMediaPipelineRequest as Schemas_DeleteMediaPipelineRequest,
  ForbiddenException as Schemas_ForbiddenException,
  GetMediaCapturePipelineRequest as Schemas_GetMediaCapturePipelineRequest,
  GetMediaCapturePipelineResponseContent as Schemas_GetMediaCapturePipelineResponseContent,
  GetMediaInsightsPipelineConfigurationRequest as Schemas_GetMediaInsightsPipelineConfigurationRequest,
  GetMediaInsightsPipelineConfigurationResponseContent as Schemas_GetMediaInsightsPipelineConfigurationResponseContent,
  GetMediaPipelineKinesisVideoStreamPoolRequest as Schemas_GetMediaPipelineKinesisVideoStreamPoolRequest,
  GetMediaPipelineKinesisVideoStreamPoolResponseContent as Schemas_GetMediaPipelineKinesisVideoStreamPoolResponseContent,
  GetMediaPipelineRequest as Schemas_GetMediaPipelineRequest,
  GetMediaPipelineResponseContent as Schemas_GetMediaPipelineResponseContent,
  GetSpeakerSearchTaskRequest as Schemas_GetSpeakerSearchTaskRequest,
  GetSpeakerSearchTaskResponseContent as Schemas_GetSpeakerSearchTaskResponseContent,
  GetVoiceToneAnalysisTaskRequest as Schemas_GetVoiceToneAnalysisTaskRequest,
  GetVoiceToneAnalysisTaskResponseContent as Schemas_GetVoiceToneAnalysisTaskResponseContent,
  ListMediaCapturePipelinesRequest as Schemas_ListMediaCapturePipelinesRequest,
  ListMediaCapturePipelinesResponseContent as Schemas_ListMediaCapturePipelinesResponseContent,
  ListMediaInsightsPipelineConfigurationsRequest as Schemas_ListMediaInsightsPipelineConfigurationsRequest,
  ListMediaInsightsPipelineConfigurationsResponseContent as Schemas_ListMediaInsightsPipelineConfigurationsResponseContent,
  ListMediaPipelineKinesisVideoStreamPoolsRequest as Schemas_ListMediaPipelineKinesisVideoStreamPoolsRequest,
  ListMediaPipelineKinesisVideoStreamPoolsResponseContent as Schemas_ListMediaPipelineKinesisVideoStreamPoolsResponseContent,
  ListMediaPipelinesRequest as Schemas_ListMediaPipelinesRequest,
  ListMediaPipelinesResponseContent as Schemas_ListMediaPipelinesResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  NotFoundException as Schemas_NotFoundException,
  ResourceLimitExceededException as Schemas_ResourceLimitExceededException,
  ServiceFailureException as Schemas_ServiceFailureException,
  ServiceUnavailableException as Schemas_ServiceUnavailableException,
  StartSpeakerSearchTaskRequest as Schemas_StartSpeakerSearchTaskRequest,
  StartSpeakerSearchTaskResponseContent as Schemas_StartSpeakerSearchTaskResponseContent,
  StartVoiceToneAnalysisTaskRequest as Schemas_StartVoiceToneAnalysisTaskRequest,
  StartVoiceToneAnalysisTaskResponseContent as Schemas_StartVoiceToneAnalysisTaskResponseContent,
  StopSpeakerSearchTaskRequest as Schemas_StopSpeakerSearchTaskRequest,
  StopVoiceToneAnalysisTaskRequest as Schemas_StopVoiceToneAnalysisTaskRequest,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottledClientException as Schemas_ThrottledClientException,
  UnauthorizedClientException as Schemas_UnauthorizedClientException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateMediaInsightsPipelineConfigurationRequest as Schemas_UpdateMediaInsightsPipelineConfigurationRequest,
  UpdateMediaInsightsPipelineConfigurationResponseContent as Schemas_UpdateMediaInsightsPipelineConfigurationResponseContent,
  UpdateMediaInsightsPipelineStatusRequest as Schemas_UpdateMediaInsightsPipelineStatusRequest,
  UpdateMediaPipelineKinesisVideoStreamPoolRequest as Schemas_UpdateMediaPipelineKinesisVideoStreamPoolRequest,
  UpdateMediaPipelineKinesisVideoStreamPoolResponseContent as Schemas_UpdateMediaPipelineKinesisVideoStreamPoolResponseContent,
} from "./schemas.js";

export const chimeSdkMediaPipelinesService: AwsServiceDefinition = {
  service: "com.amazonaws.chimesdkmediapipelines#ChimeSDKMediaPipelinesService",
  version: "2021-07-15",
  protocol: "restJson1",
  signingName: "chime",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://media-pipelines-chime.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://media-pipelines-chime.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://media-pipelines-chime.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://media-pipelines-chime.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://media-pipelines-chime.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://media-pipelines-chime.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://media-pipelines-chime-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://media-pipelines-chime-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://media-pipelines-chime-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://media-pipelines-chime-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://media-pipelines-chime-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://media-pipelines-chime-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://media-pipelines-chime.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://media-pipelines-chime.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://media-pipelines-chime.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://media-pipelines-chime.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://media-pipelines-chime.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://media-pipelines-chime.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://media-pipelines-chime-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://media-pipelines-chime-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://media-pipelines-chime-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://media-pipelines-chime-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://media-pipelines-chime-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://media-pipelines-chime-fips.{region}.api.amazonwebservices.eu",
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

const chimeSdkMediaPipelinesErrorBadRequestException = {
  name: "BadRequestException",
  retryable: null,
  schema: Schemas_BadRequestException,
};

const chimeSdkMediaPipelinesErrorForbiddenException = {
  name: "ForbiddenException",
  retryable: null,
  schema: Schemas_ForbiddenException,
};

const chimeSdkMediaPipelinesErrorResourceLimitExceededException = {
  name: "ResourceLimitExceededException",
  retryable: null,
  schema: Schemas_ResourceLimitExceededException,
};

const chimeSdkMediaPipelinesErrorServiceFailureException = {
  name: "ServiceFailureException",
  retryable: null,
  schema: Schemas_ServiceFailureException,
};

const chimeSdkMediaPipelinesErrorServiceUnavailableException = {
  name: "ServiceUnavailableException",
  retryable: null,
  schema: Schemas_ServiceUnavailableException,
};

const chimeSdkMediaPipelinesErrorThrottledClientException = {
  name: "ThrottledClientException",
  retryable: null,
  schema: Schemas_ThrottledClientException,
};

const chimeSdkMediaPipelinesErrorUnauthorizedClientException = {
  name: "UnauthorizedClientException",
  retryable: null,
  schema: Schemas_UnauthorizedClientException,
};

const chimeSdkMediaPipelinesErrorNotFoundException = {
  name: "NotFoundException",
  retryable: null,
  schema: Schemas_NotFoundException,
};

const chimeSdkMediaPipelinesErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const createMediaCapturePipelineOperation = () =>
  ({
    name: "CreateMediaCapturePipeline",
    method: "POST",
    path: "/sdk-media-capture-pipelines",
    idempotencyTokens: ["ClientRequestToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateMediaCapturePipelineRequest.mapFields(
        FxStruct_pick([
          "ClientRequestToken",
          "SourceArn",
          "SseAwsKeyManagementParams",
          "ChimeSdkMeetingConfiguration",
          "SourceType",
          "SinkArn",
          "SinkType",
          "Tags",
          "SinkIamRoleArn",
        ]),
      ),
    },
    input: Schemas_CreateMediaCapturePipelineRequest,
    output: Schemas_CreateMediaCapturePipelineResponseContent,
    errors: [
      chimeSdkMediaPipelinesErrorBadRequestException,
      chimeSdkMediaPipelinesErrorForbiddenException,
      chimeSdkMediaPipelinesErrorResourceLimitExceededException,
      chimeSdkMediaPipelinesErrorServiceFailureException,
      chimeSdkMediaPipelinesErrorServiceUnavailableException,
      chimeSdkMediaPipelinesErrorThrottledClientException,
      chimeSdkMediaPipelinesErrorUnauthorizedClientException,
    ],
  }) as const;

const createMediaConcatenationPipelineOperation = () =>
  ({
    name: "CreateMediaConcatenationPipeline",
    method: "POST",
    path: "/sdk-media-concatenation-pipelines",
    idempotencyTokens: ["ClientRequestToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateMediaConcatenationPipelineRequest.mapFields(
        FxStruct_pick(["ClientRequestToken", "Sinks", "Sources", "Tags"]),
      ),
    },
    input: Schemas_CreateMediaConcatenationPipelineRequest,
    output: Schemas_CreateMediaConcatenationPipelineResponseContent,
    errors: [
      chimeSdkMediaPipelinesErrorBadRequestException,
      chimeSdkMediaPipelinesErrorForbiddenException,
      chimeSdkMediaPipelinesErrorResourceLimitExceededException,
      chimeSdkMediaPipelinesErrorServiceFailureException,
      chimeSdkMediaPipelinesErrorServiceUnavailableException,
      chimeSdkMediaPipelinesErrorThrottledClientException,
      chimeSdkMediaPipelinesErrorUnauthorizedClientException,
    ],
  }) as const;

const createMediaInsightsPipelineOperation = () =>
  ({
    name: "CreateMediaInsightsPipeline",
    method: "POST",
    path: "/media-insights-pipelines",
    idempotencyTokens: ["ClientRequestToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateMediaInsightsPipelineRequest.mapFields(
        FxStruct_pick([
          "ClientRequestToken",
          "KinesisVideoStreamSourceRuntimeConfiguration",
          "S3RecordingSinkRuntimeConfiguration",
          "MediaInsightsRuntimeMetadata",
          "KinesisVideoStreamRecordingSourceRuntimeConfiguration",
          "Tags",
          "MediaInsightsPipelineConfigurationArn",
        ]),
      ),
    },
    input: Schemas_CreateMediaInsightsPipelineRequest,
    output: Schemas_CreateMediaInsightsPipelineResponseContent,
    errors: [
      chimeSdkMediaPipelinesErrorBadRequestException,
      chimeSdkMediaPipelinesErrorForbiddenException,
      chimeSdkMediaPipelinesErrorNotFoundException,
      chimeSdkMediaPipelinesErrorResourceLimitExceededException,
      chimeSdkMediaPipelinesErrorServiceFailureException,
      chimeSdkMediaPipelinesErrorServiceUnavailableException,
      chimeSdkMediaPipelinesErrorThrottledClientException,
      chimeSdkMediaPipelinesErrorUnauthorizedClientException,
    ],
  }) as const;

const createMediaInsightsPipelineConfigurationOperation = () =>
  ({
    name: "CreateMediaInsightsPipelineConfiguration",
    method: "POST",
    path: "/media-insights-pipeline-configurations",
    idempotencyTokens: ["ClientRequestToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload:
        Schemas_CreateMediaInsightsPipelineConfigurationRequest.mapFields(
          FxStruct_pick([
            "RealTimeAlertConfiguration",
            "ClientRequestToken",
            "ResourceAccessRoleArn",
            "Elements",
            "MediaInsightsPipelineConfigurationName",
            "Tags",
          ]),
        ),
    },
    input: Schemas_CreateMediaInsightsPipelineConfigurationRequest,
    output: Schemas_CreateMediaInsightsPipelineConfigurationResponseContent,
    errors: [
      chimeSdkMediaPipelinesErrorBadRequestException,
      chimeSdkMediaPipelinesErrorForbiddenException,
      chimeSdkMediaPipelinesErrorNotFoundException,
      chimeSdkMediaPipelinesErrorResourceLimitExceededException,
      chimeSdkMediaPipelinesErrorServiceFailureException,
      chimeSdkMediaPipelinesErrorServiceUnavailableException,
      chimeSdkMediaPipelinesErrorThrottledClientException,
      chimeSdkMediaPipelinesErrorUnauthorizedClientException,
    ],
  }) as const;

const createMediaLiveConnectorPipelineOperation = () =>
  ({
    name: "CreateMediaLiveConnectorPipeline",
    method: "POST",
    path: "/sdk-media-live-connector-pipelines",
    idempotencyTokens: ["ClientRequestToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateMediaLiveConnectorPipelineRequest.mapFields(
        FxStruct_pick(["ClientRequestToken", "Sinks", "Sources", "Tags"]),
      ),
    },
    input: Schemas_CreateMediaLiveConnectorPipelineRequest,
    output: Schemas_CreateMediaLiveConnectorPipelineResponseContent,
    errors: [
      chimeSdkMediaPipelinesErrorBadRequestException,
      chimeSdkMediaPipelinesErrorForbiddenException,
      chimeSdkMediaPipelinesErrorResourceLimitExceededException,
      chimeSdkMediaPipelinesErrorServiceFailureException,
      chimeSdkMediaPipelinesErrorServiceUnavailableException,
      chimeSdkMediaPipelinesErrorThrottledClientException,
      chimeSdkMediaPipelinesErrorUnauthorizedClientException,
    ],
  }) as const;

const createMediaPipelineKinesisVideoStreamPoolOperation = () =>
  ({
    name: "CreateMediaPipelineKinesisVideoStreamPool",
    method: "POST",
    path: "/media-pipeline-kinesis-video-stream-pools",
    idempotencyTokens: ["ClientRequestToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload:
        Schemas_CreateMediaPipelineKinesisVideoStreamPoolRequest.mapFields(
          FxStruct_pick([
            "ClientRequestToken",
            "PoolName",
            "StreamConfiguration",
            "Tags",
          ]),
        ),
    },
    input: Schemas_CreateMediaPipelineKinesisVideoStreamPoolRequest,
    output: Schemas_CreateMediaPipelineKinesisVideoStreamPoolResponseContent,
    errors: [
      chimeSdkMediaPipelinesErrorBadRequestException,
      chimeSdkMediaPipelinesErrorConflictException,
      chimeSdkMediaPipelinesErrorForbiddenException,
      chimeSdkMediaPipelinesErrorResourceLimitExceededException,
      chimeSdkMediaPipelinesErrorServiceFailureException,
      chimeSdkMediaPipelinesErrorServiceUnavailableException,
      chimeSdkMediaPipelinesErrorThrottledClientException,
      chimeSdkMediaPipelinesErrorUnauthorizedClientException,
    ],
  }) as const;

const createMediaStreamPipelineOperation = () =>
  ({
    name: "CreateMediaStreamPipeline",
    method: "POST",
    path: "/sdk-media-stream-pipelines",
    idempotencyTokens: ["ClientRequestToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateMediaStreamPipelineRequest.mapFields(
        FxStruct_pick(["ClientRequestToken", "Sinks", "Sources", "Tags"]),
      ),
    },
    input: Schemas_CreateMediaStreamPipelineRequest,
    output: Schemas_CreateMediaStreamPipelineResponseContent,
    errors: [
      chimeSdkMediaPipelinesErrorBadRequestException,
      chimeSdkMediaPipelinesErrorForbiddenException,
      chimeSdkMediaPipelinesErrorNotFoundException,
      chimeSdkMediaPipelinesErrorResourceLimitExceededException,
      chimeSdkMediaPipelinesErrorServiceFailureException,
      chimeSdkMediaPipelinesErrorServiceUnavailableException,
      chimeSdkMediaPipelinesErrorThrottledClientException,
      chimeSdkMediaPipelinesErrorUnauthorizedClientException,
    ],
  }) as const;

const deleteMediaCapturePipelineOperation = () =>
  ({
    name: "DeleteMediaCapturePipeline",
    method: "DELETE",
    path: "/sdk-media-capture-pipelines/:MediaPipelineId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteMediaCapturePipelineRequest.mapFields(
        FxStruct_pick(["MediaPipelineId"]),
      ),
    },
    input: Schemas_DeleteMediaCapturePipelineRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      chimeSdkMediaPipelinesErrorBadRequestException,
      chimeSdkMediaPipelinesErrorForbiddenException,
      chimeSdkMediaPipelinesErrorNotFoundException,
      chimeSdkMediaPipelinesErrorServiceFailureException,
      chimeSdkMediaPipelinesErrorServiceUnavailableException,
      chimeSdkMediaPipelinesErrorThrottledClientException,
      chimeSdkMediaPipelinesErrorUnauthorizedClientException,
    ],
  }) as const;

const deleteMediaInsightsPipelineConfigurationOperation = () =>
  ({
    name: "DeleteMediaInsightsPipelineConfiguration",
    method: "DELETE",
    path: "/media-insights-pipeline-configurations/:Identifier",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteMediaInsightsPipelineConfigurationRequest.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
    },
    input: Schemas_DeleteMediaInsightsPipelineConfigurationRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      chimeSdkMediaPipelinesErrorBadRequestException,
      chimeSdkMediaPipelinesErrorConflictException,
      chimeSdkMediaPipelinesErrorForbiddenException,
      chimeSdkMediaPipelinesErrorNotFoundException,
      chimeSdkMediaPipelinesErrorServiceFailureException,
      chimeSdkMediaPipelinesErrorServiceUnavailableException,
      chimeSdkMediaPipelinesErrorThrottledClientException,
      chimeSdkMediaPipelinesErrorUnauthorizedClientException,
    ],
  }) as const;

const deleteMediaPipelineOperation = () =>
  ({
    name: "DeleteMediaPipeline",
    method: "DELETE",
    path: "/sdk-media-pipelines/:MediaPipelineId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteMediaPipelineRequest.mapFields(
        FxStruct_pick(["MediaPipelineId"]),
      ),
    },
    input: Schemas_DeleteMediaPipelineRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      chimeSdkMediaPipelinesErrorBadRequestException,
      chimeSdkMediaPipelinesErrorConflictException,
      chimeSdkMediaPipelinesErrorForbiddenException,
      chimeSdkMediaPipelinesErrorNotFoundException,
      chimeSdkMediaPipelinesErrorServiceFailureException,
      chimeSdkMediaPipelinesErrorServiceUnavailableException,
      chimeSdkMediaPipelinesErrorThrottledClientException,
      chimeSdkMediaPipelinesErrorUnauthorizedClientException,
    ],
  }) as const;

const deleteMediaPipelineKinesisVideoStreamPoolOperation = () =>
  ({
    name: "DeleteMediaPipelineKinesisVideoStreamPool",
    method: "DELETE",
    path: "/media-pipeline-kinesis-video-stream-pools/:Identifier",
    rest: {
      status: 204,
    },
    requestFields: {
      params:
        Schemas_DeleteMediaPipelineKinesisVideoStreamPoolRequest.mapFields(
          FxStruct_pick(["Identifier"]),
        ),
    },
    input: Schemas_DeleteMediaPipelineKinesisVideoStreamPoolRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      chimeSdkMediaPipelinesErrorBadRequestException,
      chimeSdkMediaPipelinesErrorConflictException,
      chimeSdkMediaPipelinesErrorForbiddenException,
      chimeSdkMediaPipelinesErrorNotFoundException,
      chimeSdkMediaPipelinesErrorServiceFailureException,
      chimeSdkMediaPipelinesErrorServiceUnavailableException,
      chimeSdkMediaPipelinesErrorThrottledClientException,
      chimeSdkMediaPipelinesErrorUnauthorizedClientException,
    ],
  }) as const;

const getMediaCapturePipelineOperation = () =>
  ({
    name: "GetMediaCapturePipeline",
    method: "GET",
    path: "/sdk-media-capture-pipelines/:MediaPipelineId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetMediaCapturePipelineRequest.mapFields(
        FxStruct_pick(["MediaPipelineId"]),
      ),
    },
    input: Schemas_GetMediaCapturePipelineRequest,
    output: Schemas_GetMediaCapturePipelineResponseContent,
    errors: [
      chimeSdkMediaPipelinesErrorBadRequestException,
      chimeSdkMediaPipelinesErrorForbiddenException,
      chimeSdkMediaPipelinesErrorNotFoundException,
      chimeSdkMediaPipelinesErrorServiceFailureException,
      chimeSdkMediaPipelinesErrorServiceUnavailableException,
      chimeSdkMediaPipelinesErrorThrottledClientException,
      chimeSdkMediaPipelinesErrorUnauthorizedClientException,
    ],
  }) as const;

const getMediaInsightsPipelineConfigurationOperation = () =>
  ({
    name: "GetMediaInsightsPipelineConfiguration",
    method: "GET",
    path: "/media-insights-pipeline-configurations/:Identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetMediaInsightsPipelineConfigurationRequest.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
    },
    input: Schemas_GetMediaInsightsPipelineConfigurationRequest,
    output: Schemas_GetMediaInsightsPipelineConfigurationResponseContent,
    errors: [
      chimeSdkMediaPipelinesErrorBadRequestException,
      chimeSdkMediaPipelinesErrorForbiddenException,
      chimeSdkMediaPipelinesErrorNotFoundException,
      chimeSdkMediaPipelinesErrorServiceFailureException,
      chimeSdkMediaPipelinesErrorServiceUnavailableException,
      chimeSdkMediaPipelinesErrorThrottledClientException,
      chimeSdkMediaPipelinesErrorUnauthorizedClientException,
    ],
  }) as const;

const getMediaPipelineOperation = () =>
  ({
    name: "GetMediaPipeline",
    method: "GET",
    path: "/sdk-media-pipelines/:MediaPipelineId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetMediaPipelineRequest.mapFields(
        FxStruct_pick(["MediaPipelineId"]),
      ),
    },
    input: Schemas_GetMediaPipelineRequest,
    output: Schemas_GetMediaPipelineResponseContent,
    errors: [
      chimeSdkMediaPipelinesErrorBadRequestException,
      chimeSdkMediaPipelinesErrorForbiddenException,
      chimeSdkMediaPipelinesErrorNotFoundException,
      chimeSdkMediaPipelinesErrorServiceFailureException,
      chimeSdkMediaPipelinesErrorServiceUnavailableException,
      chimeSdkMediaPipelinesErrorThrottledClientException,
      chimeSdkMediaPipelinesErrorUnauthorizedClientException,
    ],
  }) as const;

const getMediaPipelineKinesisVideoStreamPoolOperation = () =>
  ({
    name: "GetMediaPipelineKinesisVideoStreamPool",
    method: "GET",
    path: "/media-pipeline-kinesis-video-stream-pools/:Identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetMediaPipelineKinesisVideoStreamPoolRequest.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
    },
    input: Schemas_GetMediaPipelineKinesisVideoStreamPoolRequest,
    output: Schemas_GetMediaPipelineKinesisVideoStreamPoolResponseContent,
    errors: [
      chimeSdkMediaPipelinesErrorBadRequestException,
      chimeSdkMediaPipelinesErrorForbiddenException,
      chimeSdkMediaPipelinesErrorNotFoundException,
      chimeSdkMediaPipelinesErrorServiceFailureException,
      chimeSdkMediaPipelinesErrorServiceUnavailableException,
      chimeSdkMediaPipelinesErrorThrottledClientException,
      chimeSdkMediaPipelinesErrorUnauthorizedClientException,
    ],
  }) as const;

const getSpeakerSearchTaskOperation = () =>
  ({
    name: "GetSpeakerSearchTask",
    method: "GET",
    path: "/media-insights-pipelines/:Identifier/speaker-search-tasks/:SpeakerSearchTaskId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetSpeakerSearchTaskRequest.mapFields(
        FxStruct_pick(["Identifier", "SpeakerSearchTaskId"]),
      ),
    },
    input: Schemas_GetSpeakerSearchTaskRequest,
    output: Schemas_GetSpeakerSearchTaskResponseContent,
    errors: [
      chimeSdkMediaPipelinesErrorBadRequestException,
      chimeSdkMediaPipelinesErrorForbiddenException,
      chimeSdkMediaPipelinesErrorNotFoundException,
      chimeSdkMediaPipelinesErrorServiceFailureException,
      chimeSdkMediaPipelinesErrorServiceUnavailableException,
      chimeSdkMediaPipelinesErrorThrottledClientException,
      chimeSdkMediaPipelinesErrorUnauthorizedClientException,
    ],
  }) as const;

const getVoiceToneAnalysisTaskOperation = () =>
  ({
    name: "GetVoiceToneAnalysisTask",
    method: "GET",
    path: "/media-insights-pipelines/:Identifier/voice-tone-analysis-tasks/:VoiceToneAnalysisTaskId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetVoiceToneAnalysisTaskRequest.mapFields(
        FxStruct_pick(["Identifier", "VoiceToneAnalysisTaskId"]),
      ),
    },
    input: Schemas_GetVoiceToneAnalysisTaskRequest,
    output: Schemas_GetVoiceToneAnalysisTaskResponseContent,
    errors: [
      chimeSdkMediaPipelinesErrorBadRequestException,
      chimeSdkMediaPipelinesErrorForbiddenException,
      chimeSdkMediaPipelinesErrorNotFoundException,
      chimeSdkMediaPipelinesErrorServiceFailureException,
      chimeSdkMediaPipelinesErrorServiceUnavailableException,
      chimeSdkMediaPipelinesErrorThrottledClientException,
      chimeSdkMediaPipelinesErrorUnauthorizedClientException,
    ],
  }) as const;

const listMediaCapturePipelinesOperation = () =>
  ({
    name: "ListMediaCapturePipelines",
    method: "GET",
    path: "/sdk-media-capture-pipelines",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListMediaCapturePipelinesRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: Schemas_ListMediaCapturePipelinesRequest,
    output: Schemas_ListMediaCapturePipelinesResponseContent,
    errors: [
      chimeSdkMediaPipelinesErrorBadRequestException,
      chimeSdkMediaPipelinesErrorForbiddenException,
      chimeSdkMediaPipelinesErrorResourceLimitExceededException,
      chimeSdkMediaPipelinesErrorServiceFailureException,
      chimeSdkMediaPipelinesErrorServiceUnavailableException,
      chimeSdkMediaPipelinesErrorThrottledClientException,
      chimeSdkMediaPipelinesErrorUnauthorizedClientException,
    ],
  }) as const;

const listMediaInsightsPipelineConfigurationsOperation = () =>
  ({
    name: "ListMediaInsightsPipelineConfigurations",
    method: "GET",
    path: "/media-insights-pipeline-configurations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListMediaInsightsPipelineConfigurationsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: Schemas_ListMediaInsightsPipelineConfigurationsRequest,
    output: Schemas_ListMediaInsightsPipelineConfigurationsResponseContent,
    errors: [
      chimeSdkMediaPipelinesErrorBadRequestException,
      chimeSdkMediaPipelinesErrorForbiddenException,
      chimeSdkMediaPipelinesErrorResourceLimitExceededException,
      chimeSdkMediaPipelinesErrorServiceFailureException,
      chimeSdkMediaPipelinesErrorServiceUnavailableException,
      chimeSdkMediaPipelinesErrorThrottledClientException,
      chimeSdkMediaPipelinesErrorUnauthorizedClientException,
    ],
  }) as const;

const listMediaPipelineKinesisVideoStreamPoolsOperation = () =>
  ({
    name: "ListMediaPipelineKinesisVideoStreamPools",
    method: "GET",
    path: "/media-pipeline-kinesis-video-stream-pools",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListMediaPipelineKinesisVideoStreamPoolsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: Schemas_ListMediaPipelineKinesisVideoStreamPoolsRequest,
    output: Schemas_ListMediaPipelineKinesisVideoStreamPoolsResponseContent,
    errors: [
      chimeSdkMediaPipelinesErrorBadRequestException,
      chimeSdkMediaPipelinesErrorForbiddenException,
      chimeSdkMediaPipelinesErrorResourceLimitExceededException,
      chimeSdkMediaPipelinesErrorServiceFailureException,
      chimeSdkMediaPipelinesErrorServiceUnavailableException,
      chimeSdkMediaPipelinesErrorThrottledClientException,
      chimeSdkMediaPipelinesErrorUnauthorizedClientException,
    ],
  }) as const;

const listMediaPipelinesOperation = () =>
  ({
    name: "ListMediaPipelines",
    method: "GET",
    path: "/sdk-media-pipelines",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListMediaPipelinesRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: Schemas_ListMediaPipelinesRequest,
    output: Schemas_ListMediaPipelinesResponseContent,
    errors: [
      chimeSdkMediaPipelinesErrorBadRequestException,
      chimeSdkMediaPipelinesErrorForbiddenException,
      chimeSdkMediaPipelinesErrorResourceLimitExceededException,
      chimeSdkMediaPipelinesErrorServiceFailureException,
      chimeSdkMediaPipelinesErrorServiceUnavailableException,
      chimeSdkMediaPipelinesErrorThrottledClientException,
      chimeSdkMediaPipelinesErrorUnauthorizedClientException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/tags",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListTagsForResourceRequest.mapFields(
        FxStruct_pick(["ResourceARN"]),
      ).pipe(
        FxSchema_encodeKeys({
          ResourceARN: "arn",
        }),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponseContent,
    errors: [
      chimeSdkMediaPipelinesErrorBadRequestException,
      chimeSdkMediaPipelinesErrorForbiddenException,
      chimeSdkMediaPipelinesErrorNotFoundException,
      chimeSdkMediaPipelinesErrorServiceFailureException,
      chimeSdkMediaPipelinesErrorServiceUnavailableException,
      chimeSdkMediaPipelinesErrorThrottledClientException,
      chimeSdkMediaPipelinesErrorUnauthorizedClientException,
    ],
  }) as const;

const startSpeakerSearchTaskOperation = () =>
  ({
    name: "StartSpeakerSearchTask",
    method: "POST",
    path: "/media-insights-pipelines/:Identifier/speaker-search-tasks?operation=start",
    idempotencyTokens: ["ClientRequestToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_StartSpeakerSearchTaskRequest.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
      payload: Schemas_StartSpeakerSearchTaskRequest.mapFields(
        FxStruct_pick([
          "VoiceProfileDomainArn",
          "ClientRequestToken",
          "KinesisVideoStreamSourceTaskConfiguration",
        ]),
      ),
    },
    input: Schemas_StartSpeakerSearchTaskRequest,
    output: Schemas_StartSpeakerSearchTaskResponseContent,
    errors: [
      chimeSdkMediaPipelinesErrorBadRequestException,
      chimeSdkMediaPipelinesErrorConflictException,
      chimeSdkMediaPipelinesErrorForbiddenException,
      chimeSdkMediaPipelinesErrorNotFoundException,
      chimeSdkMediaPipelinesErrorServiceFailureException,
      chimeSdkMediaPipelinesErrorServiceUnavailableException,
      chimeSdkMediaPipelinesErrorThrottledClientException,
      chimeSdkMediaPipelinesErrorUnauthorizedClientException,
    ],
  }) as const;

const startVoiceToneAnalysisTaskOperation = () =>
  ({
    name: "StartVoiceToneAnalysisTask",
    method: "POST",
    path: "/media-insights-pipelines/:Identifier/voice-tone-analysis-tasks?operation=start",
    idempotencyTokens: ["ClientRequestToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_StartVoiceToneAnalysisTaskRequest.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
      payload: Schemas_StartVoiceToneAnalysisTaskRequest.mapFields(
        FxStruct_pick([
          "LanguageCode",
          "ClientRequestToken",
          "KinesisVideoStreamSourceTaskConfiguration",
        ]),
      ),
    },
    input: Schemas_StartVoiceToneAnalysisTaskRequest,
    output: Schemas_StartVoiceToneAnalysisTaskResponseContent,
    errors: [
      chimeSdkMediaPipelinesErrorBadRequestException,
      chimeSdkMediaPipelinesErrorConflictException,
      chimeSdkMediaPipelinesErrorForbiddenException,
      chimeSdkMediaPipelinesErrorNotFoundException,
      chimeSdkMediaPipelinesErrorServiceFailureException,
      chimeSdkMediaPipelinesErrorServiceUnavailableException,
      chimeSdkMediaPipelinesErrorThrottledClientException,
      chimeSdkMediaPipelinesErrorUnauthorizedClientException,
    ],
  }) as const;

const stopSpeakerSearchTaskOperation = () =>
  ({
    name: "StopSpeakerSearchTask",
    method: "POST",
    path: "/media-insights-pipelines/:Identifier/speaker-search-tasks/:SpeakerSearchTaskId?operation=stop",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_StopSpeakerSearchTaskRequest.mapFields(
        FxStruct_pick(["Identifier", "SpeakerSearchTaskId"]),
      ),
    },
    input: Schemas_StopSpeakerSearchTaskRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      chimeSdkMediaPipelinesErrorBadRequestException,
      chimeSdkMediaPipelinesErrorConflictException,
      chimeSdkMediaPipelinesErrorForbiddenException,
      chimeSdkMediaPipelinesErrorNotFoundException,
      chimeSdkMediaPipelinesErrorServiceFailureException,
      chimeSdkMediaPipelinesErrorServiceUnavailableException,
      chimeSdkMediaPipelinesErrorThrottledClientException,
      chimeSdkMediaPipelinesErrorUnauthorizedClientException,
    ],
  }) as const;

const stopVoiceToneAnalysisTaskOperation = () =>
  ({
    name: "StopVoiceToneAnalysisTask",
    method: "POST",
    path: "/media-insights-pipelines/:Identifier/voice-tone-analysis-tasks/:VoiceToneAnalysisTaskId?operation=stop",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_StopVoiceToneAnalysisTaskRequest.mapFields(
        FxStruct_pick(["Identifier", "VoiceToneAnalysisTaskId"]),
      ),
    },
    input: Schemas_StopVoiceToneAnalysisTaskRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      chimeSdkMediaPipelinesErrorBadRequestException,
      chimeSdkMediaPipelinesErrorConflictException,
      chimeSdkMediaPipelinesErrorForbiddenException,
      chimeSdkMediaPipelinesErrorNotFoundException,
      chimeSdkMediaPipelinesErrorServiceFailureException,
      chimeSdkMediaPipelinesErrorServiceUnavailableException,
      chimeSdkMediaPipelinesErrorThrottledClientException,
      chimeSdkMediaPipelinesErrorUnauthorizedClientException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tags?operation=tag-resource",
    rest: {
      status: 204,
    },
    requestFields: {
      payload: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["ResourceARN", "Tags"]),
      ),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      chimeSdkMediaPipelinesErrorBadRequestException,
      chimeSdkMediaPipelinesErrorForbiddenException,
      chimeSdkMediaPipelinesErrorNotFoundException,
      chimeSdkMediaPipelinesErrorServiceFailureException,
      chimeSdkMediaPipelinesErrorServiceUnavailableException,
      chimeSdkMediaPipelinesErrorThrottledClientException,
      chimeSdkMediaPipelinesErrorUnauthorizedClientException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/tags?operation=untag-resource",
    rest: {
      status: 204,
    },
    requestFields: {
      payload: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["ResourceARN", "TagKeys"]),
      ),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      chimeSdkMediaPipelinesErrorBadRequestException,
      chimeSdkMediaPipelinesErrorForbiddenException,
      chimeSdkMediaPipelinesErrorNotFoundException,
      chimeSdkMediaPipelinesErrorServiceFailureException,
      chimeSdkMediaPipelinesErrorServiceUnavailableException,
      chimeSdkMediaPipelinesErrorThrottledClientException,
      chimeSdkMediaPipelinesErrorUnauthorizedClientException,
    ],
  }) as const;

const updateMediaInsightsPipelineConfigurationOperation = () =>
  ({
    name: "UpdateMediaInsightsPipelineConfiguration",
    method: "PUT",
    path: "/media-insights-pipeline-configurations/:Identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateMediaInsightsPipelineConfigurationRequest.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
      payload:
        Schemas_UpdateMediaInsightsPipelineConfigurationRequest.mapFields(
          FxStruct_pick([
            "RealTimeAlertConfiguration",
            "ResourceAccessRoleArn",
            "Elements",
          ]),
        ),
    },
    input: Schemas_UpdateMediaInsightsPipelineConfigurationRequest,
    output: Schemas_UpdateMediaInsightsPipelineConfigurationResponseContent,
    errors: [
      chimeSdkMediaPipelinesErrorBadRequestException,
      chimeSdkMediaPipelinesErrorConflictException,
      chimeSdkMediaPipelinesErrorForbiddenException,
      chimeSdkMediaPipelinesErrorNotFoundException,
      chimeSdkMediaPipelinesErrorServiceFailureException,
      chimeSdkMediaPipelinesErrorServiceUnavailableException,
      chimeSdkMediaPipelinesErrorThrottledClientException,
      chimeSdkMediaPipelinesErrorUnauthorizedClientException,
    ],
  }) as const;

const updateMediaInsightsPipelineStatusOperation = () =>
  ({
    name: "UpdateMediaInsightsPipelineStatus",
    method: "PUT",
    path: "/media-insights-pipeline-status/:Identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateMediaInsightsPipelineStatusRequest.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
      payload: Schemas_UpdateMediaInsightsPipelineStatusRequest.mapFields(
        FxStruct_pick(["UpdateStatus"]),
      ),
    },
    input: Schemas_UpdateMediaInsightsPipelineStatusRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      chimeSdkMediaPipelinesErrorBadRequestException,
      chimeSdkMediaPipelinesErrorConflictException,
      chimeSdkMediaPipelinesErrorForbiddenException,
      chimeSdkMediaPipelinesErrorNotFoundException,
      chimeSdkMediaPipelinesErrorServiceFailureException,
      chimeSdkMediaPipelinesErrorServiceUnavailableException,
      chimeSdkMediaPipelinesErrorThrottledClientException,
      chimeSdkMediaPipelinesErrorUnauthorizedClientException,
    ],
  }) as const;

const updateMediaPipelineKinesisVideoStreamPoolOperation = () =>
  ({
    name: "UpdateMediaPipelineKinesisVideoStreamPool",
    method: "PUT",
    path: "/media-pipeline-kinesis-video-stream-pools/:Identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params:
        Schemas_UpdateMediaPipelineKinesisVideoStreamPoolRequest.mapFields(
          FxStruct_pick(["Identifier"]),
        ),
      payload:
        Schemas_UpdateMediaPipelineKinesisVideoStreamPoolRequest.mapFields(
          FxStruct_pick(["StreamConfiguration"]),
        ),
    },
    input: Schemas_UpdateMediaPipelineKinesisVideoStreamPoolRequest,
    output: Schemas_UpdateMediaPipelineKinesisVideoStreamPoolResponseContent,
    errors: [
      chimeSdkMediaPipelinesErrorBadRequestException,
      chimeSdkMediaPipelinesErrorConflictException,
      chimeSdkMediaPipelinesErrorForbiddenException,
      chimeSdkMediaPipelinesErrorNotFoundException,
      chimeSdkMediaPipelinesErrorServiceFailureException,
      chimeSdkMediaPipelinesErrorServiceUnavailableException,
      chimeSdkMediaPipelinesErrorThrottledClientException,
      chimeSdkMediaPipelinesErrorUnauthorizedClientException,
    ],
  }) as const;

/** Creates a media pipeline. */
export const makeCreateMediaCapturePipeline = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMediaPipelinesService)(
      createMediaCapturePipelineOperation(),
    ),
  );

/** Creates a media concatenation pipeline. */
export const makeCreateMediaConcatenationPipeline = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMediaPipelinesService)(
      createMediaConcatenationPipelineOperation(),
    ),
  );

/** Creates a media insights pipeline. */
export const makeCreateMediaInsightsPipeline = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMediaPipelinesService)(
      createMediaInsightsPipelineOperation(),
    ),
  );

/** A structure that contains the static configurations for a media insights pipeline. */
export const makeCreateMediaInsightsPipelineConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMediaPipelinesService)(
      createMediaInsightsPipelineConfigurationOperation(),
    ),
  );

/** Creates a media live connector pipeline in an Amazon Chime SDK meeting. */
export const makeCreateMediaLiveConnectorPipeline = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMediaPipelinesService)(
      createMediaLiveConnectorPipelineOperation(),
    ),
  );

/** Creates an Amazon Kinesis Video Stream pool for use with media stream pipelines. */
export const makeCreateMediaPipelineKinesisVideoStreamPool = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMediaPipelinesService)(
      createMediaPipelineKinesisVideoStreamPoolOperation(),
    ),
  );

/** Creates a streaming media pipeline. */
export const makeCreateMediaStreamPipeline = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMediaPipelinesService)(
      createMediaStreamPipelineOperation(),
    ),
  );

/** Deletes the media pipeline. Success means AWS accepted the request. */
export const makeDeleteMediaCapturePipeline = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMediaPipelinesService)(
      deleteMediaCapturePipelineOperation(),
    ),
  );

/** Deletes the specified configuration settings. Success means AWS accepted the request. */
export const makeDeleteMediaInsightsPipelineConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMediaPipelinesService)(
      deleteMediaInsightsPipelineConfigurationOperation(),
    ),
  );

/** Deletes the media pipeline. Success means AWS accepted the request. */
export const makeDeleteMediaPipeline = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMediaPipelinesService)(
      deleteMediaPipelineOperation(),
    ),
  );

/** Deletes an Amazon Kinesis Video Stream pool. Success means AWS accepted the request. */
export const makeDeleteMediaPipelineKinesisVideoStreamPool = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMediaPipelinesService)(
      deleteMediaPipelineKinesisVideoStreamPoolOperation(),
    ),
  );

/** Gets an existing media pipeline. */
export const makeGetMediaCapturePipeline = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMediaPipelinesService)(
      getMediaCapturePipelineOperation(),
    ),
  );

/** Gets the configuration settings for a media insights pipeline. */
export const makeGetMediaInsightsPipelineConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMediaPipelinesService)(
      getMediaInsightsPipelineConfigurationOperation(),
    ),
  );

/** Gets an existing media pipeline. */
export const makeGetMediaPipeline = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMediaPipelinesService)(
      getMediaPipelineOperation(),
    ),
  );

/** Gets an Kinesis video stream pool. */
export const makeGetMediaPipelineKinesisVideoStreamPool = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMediaPipelinesService)(
      getMediaPipelineKinesisVideoStreamPoolOperation(),
    ),
  );

/** Retrieves the details of the specified speaker search task. */
export const makeGetSpeakerSearchTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMediaPipelinesService)(
      getSpeakerSearchTaskOperation(),
    ),
  );

/** Retrieves the details of a voice tone analysis task. */
export const makeGetVoiceToneAnalysisTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMediaPipelinesService)(
      getVoiceToneAnalysisTaskOperation(),
    ),
  );

/** Returns a list of media pipelines. This call returns one page. Use listMediaCapturePipelinesPages to read subsequent pages. */
export const makeListMediaCapturePipelines = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMediaPipelinesService)(
      listMediaCapturePipelinesOperation(),
    ),
  );

/** Lists the available media insights pipeline configurations. This call returns one page. Use listMediaInsightsPipelineConfigurationsPages to read subsequent pages. */
export const makeListMediaInsightsPipelineConfigurations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMediaPipelinesService)(
      listMediaInsightsPipelineConfigurationsOperation(),
    ),
  );

/** Lists the video stream pools in the media pipeline. This call returns one page. Use listMediaPipelineKinesisVideoStreamPoolsPages to read subsequent pages. */
export const makeListMediaPipelineKinesisVideoStreamPools = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMediaPipelinesService)(
      listMediaPipelineKinesisVideoStreamPoolsOperation(),
    ),
  );

/** Returns a list of media pipelines. This call returns one page. Use listMediaPipelinesPages to read subsequent pages. */
export const makeListMediaPipelines = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMediaPipelinesService)(
      listMediaPipelinesOperation(),
    ),
  );

/** Lists the tags available for a media pipeline. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMediaPipelinesService)(
      listTagsForResourceOperation(),
    ),
  );

/** Starts a speaker search task. */
export const makeStartSpeakerSearchTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMediaPipelinesService)(
      startSpeakerSearchTaskOperation(),
    ),
  );

/** Starts a voice tone analysis task. For more information about voice tone analysis, see Using Amazon Chime SDK voice analytics in the Amazon Chime SDK Developer Guide. */
export const makeStartVoiceToneAnalysisTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMediaPipelinesService)(
      startVoiceToneAnalysisTaskOperation(),
    ),
  );

/** Stops a speaker search task. Success means AWS accepted the request. */
export const makeStopSpeakerSearchTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMediaPipelinesService)(
      stopSpeakerSearchTaskOperation(),
    ),
  );

/** Stops a voice tone analysis task. Success means AWS accepted the request. */
export const makeStopVoiceToneAnalysisTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMediaPipelinesService)(
      stopVoiceToneAnalysisTaskOperation(),
    ),
  );

/** The ARN of the media pipeline that you want to tag. Consists of the pipeline's endpoint region, resource ID, and pipeline ID. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMediaPipelinesService)(tagResourceOperation()),
  );

/** Removes any tags from a media pipeline. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMediaPipelinesService)(untagResourceOperation()),
  );

/** Updates the media insights pipeline's configuration settings. */
export const makeUpdateMediaInsightsPipelineConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMediaPipelinesService)(
      updateMediaInsightsPipelineConfigurationOperation(),
    ),
  );

/** Updates the status of a media insights pipeline. Success means AWS accepted the request. */
export const makeUpdateMediaInsightsPipelineStatus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMediaPipelinesService)(
      updateMediaInsightsPipelineStatusOperation(),
    ),
  );

/** Updates an Amazon Kinesis Video Stream pool in a media pipeline. */
export const makeUpdateMediaPipelineKinesisVideoStreamPool = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMediaPipelinesService)(
      updateMediaPipelineKinesisVideoStreamPoolOperation(),
    ),
  );

/** The makeChimeSDKMediaPipelinesClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeChimeSDKMediaPipelinesClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(chimeSdkMediaPipelinesService);
    const bindOperationPages = aws.bindOperationPages(
      chimeSdkMediaPipelinesService,
    );
    const listMediaCapturePipelinesOperationDefinition =
      listMediaCapturePipelinesOperation();
    const listMediaInsightsPipelineConfigurationsOperationDefinition =
      listMediaInsightsPipelineConfigurationsOperation();
    const listMediaPipelineKinesisVideoStreamPoolsOperationDefinition =
      listMediaPipelineKinesisVideoStreamPoolsOperation();
    const listMediaPipelinesOperationDefinition = listMediaPipelinesOperation();
    return {
      /** Creates a media pipeline. */
      createMediaCapturePipeline: bindOperation(
        createMediaCapturePipelineOperation(),
      ),
      /** Creates a media concatenation pipeline. */
      createMediaConcatenationPipeline: bindOperation(
        createMediaConcatenationPipelineOperation(),
      ),
      /** Creates a media insights pipeline. */
      createMediaInsightsPipeline: bindOperation(
        createMediaInsightsPipelineOperation(),
      ),
      /** A structure that contains the static configurations for a media insights pipeline. */
      createMediaInsightsPipelineConfiguration: bindOperation(
        createMediaInsightsPipelineConfigurationOperation(),
      ),
      /** Creates a media live connector pipeline in an Amazon Chime SDK meeting. */
      createMediaLiveConnectorPipeline: bindOperation(
        createMediaLiveConnectorPipelineOperation(),
      ),
      /** Creates an Amazon Kinesis Video Stream pool for use with media stream pipelines. */
      createMediaPipelineKinesisVideoStreamPool: bindOperation(
        createMediaPipelineKinesisVideoStreamPoolOperation(),
      ),
      /** Creates a streaming media pipeline. */
      createMediaStreamPipeline: bindOperation(
        createMediaStreamPipelineOperation(),
      ),
      /** Deletes the media pipeline. Success means AWS accepted the request. */
      deleteMediaCapturePipeline: bindOperation(
        deleteMediaCapturePipelineOperation(),
      ),
      /** Deletes the specified configuration settings. Success means AWS accepted the request. */
      deleteMediaInsightsPipelineConfiguration: bindOperation(
        deleteMediaInsightsPipelineConfigurationOperation(),
      ),
      /** Deletes the media pipeline. Success means AWS accepted the request. */
      deleteMediaPipeline: bindOperation(deleteMediaPipelineOperation()),
      /** Deletes an Amazon Kinesis Video Stream pool. Success means AWS accepted the request. */
      deleteMediaPipelineKinesisVideoStreamPool: bindOperation(
        deleteMediaPipelineKinesisVideoStreamPoolOperation(),
      ),
      /** Gets an existing media pipeline. */
      getMediaCapturePipeline: bindOperation(
        getMediaCapturePipelineOperation(),
      ),
      /** Gets the configuration settings for a media insights pipeline. */
      getMediaInsightsPipelineConfiguration: bindOperation(
        getMediaInsightsPipelineConfigurationOperation(),
      ),
      /** Gets an existing media pipeline. */
      getMediaPipeline: bindOperation(getMediaPipelineOperation()),
      /** Gets an Kinesis video stream pool. */
      getMediaPipelineKinesisVideoStreamPool: bindOperation(
        getMediaPipelineKinesisVideoStreamPoolOperation(),
      ),
      /** Retrieves the details of the specified speaker search task. */
      getSpeakerSearchTask: bindOperation(getSpeakerSearchTaskOperation()),
      /** Retrieves the details of a voice tone analysis task. */
      getVoiceToneAnalysisTask: bindOperation(
        getVoiceToneAnalysisTaskOperation(),
      ),
      /** Returns a list of media pipelines. This call returns one page. Use listMediaCapturePipelinesPages to read subsequent pages. */
      listMediaCapturePipelines: bindOperation(
        listMediaCapturePipelinesOperationDefinition,
      ),
      /** Lists the available media insights pipeline configurations. This call returns one page. Use listMediaInsightsPipelineConfigurationsPages to read subsequent pages. */
      listMediaInsightsPipelineConfigurations: bindOperation(
        listMediaInsightsPipelineConfigurationsOperationDefinition,
      ),
      /** Lists the video stream pools in the media pipeline. This call returns one page. Use listMediaPipelineKinesisVideoStreamPoolsPages to read subsequent pages. */
      listMediaPipelineKinesisVideoStreamPools: bindOperation(
        listMediaPipelineKinesisVideoStreamPoolsOperationDefinition,
      ),
      /** Returns a list of media pipelines. This call returns one page. Use listMediaPipelinesPages to read subsequent pages. */
      listMediaPipelines: bindOperation(listMediaPipelinesOperationDefinition),
      /** Lists the tags available for a media pipeline. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Starts a speaker search task. */
      startSpeakerSearchTask: bindOperation(startSpeakerSearchTaskOperation()),
      /** Starts a voice tone analysis task. For more information about voice tone analysis, see Using Amazon Chime SDK voice analytics in the Amazon Chime SDK Developer Guide. */
      startVoiceToneAnalysisTask: bindOperation(
        startVoiceToneAnalysisTaskOperation(),
      ),
      /** Stops a speaker search task. Success means AWS accepted the request. */
      stopSpeakerSearchTask: bindOperation(stopSpeakerSearchTaskOperation()),
      /** Stops a voice tone analysis task. Success means AWS accepted the request. */
      stopVoiceToneAnalysisTask: bindOperation(
        stopVoiceToneAnalysisTaskOperation(),
      ),
      /** The ARN of the media pipeline that you want to tag. Consists of the pipeline's endpoint region, resource ID, and pipeline ID. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes any tags from a media pipeline. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates the media insights pipeline's configuration settings. */
      updateMediaInsightsPipelineConfiguration: bindOperation(
        updateMediaInsightsPipelineConfigurationOperation(),
      ),
      /** Updates the status of a media insights pipeline. Success means AWS accepted the request. */
      updateMediaInsightsPipelineStatus: bindOperation(
        updateMediaInsightsPipelineStatusOperation(),
      ),
      /** Updates an Amazon Kinesis Video Stream pool in a media pipeline. */
      updateMediaPipelineKinesisVideoStreamPool: bindOperation(
        updateMediaPipelineKinesisVideoStreamPoolOperation(),
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listMediaCapturePipelinesPages: bindOperationPages(
        listMediaCapturePipelinesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listMediaInsightsPipelineConfigurationsPages: bindOperationPages(
        listMediaInsightsPipelineConfigurationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listMediaPipelineKinesisVideoStreamPoolsPages: bindOperationPages(
        listMediaPipelineKinesisVideoStreamPoolsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listMediaPipelinesPages: bindOperationPages(
        listMediaPipelinesOperationDefinition,
      ),
    };
  },
);
