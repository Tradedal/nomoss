// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^arn[\\/:\\-_\\.a-zA-Z0-9]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[-_a-zA-Z0-9]*$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp(".*", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9a-zA-Z._-]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("\\S", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^([a-z]+-){2,}\\d+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[a-z\\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\\/[a-zA-Z0-9_.-]+\\/[0-9]+$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]+$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Z_, ]+$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z-,]+$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9,-._]+$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^44100|48000$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\s0-9a-zA-Z'-]+$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\d{1,2}\\/\\d{1,2}$", "u")),
);

export const DeleteMediaCapturePipelineRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MediaPipelineId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_5,
      ),
    }),
  );

export type DeleteMediaCapturePipelineRequest =
  typeof DeleteMediaCapturePipelineRequest.Type;

export const DeleteMediaInsightsPipelineConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Identifier: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(1024),
        schemaPattern_6,
      ),
    }),
  );

export type DeleteMediaInsightsPipelineConfigurationRequest =
  typeof DeleteMediaInsightsPipelineConfigurationRequest.Type;

export const DeleteMediaPipelineRequest = DeleteMediaCapturePipelineRequest;

export type DeleteMediaPipelineRequest = typeof DeleteMediaPipelineRequest.Type;

export const DeleteMediaPipelineKinesisVideoStreamPoolRequest =
  DeleteMediaInsightsPipelineConfigurationRequest;

export type DeleteMediaPipelineKinesisVideoStreamPoolRequest =
  typeof DeleteMediaPipelineKinesisVideoStreamPoolRequest.Type;

export const GetMediaCapturePipelineRequest = DeleteMediaCapturePipelineRequest;

export type GetMediaCapturePipelineRequest =
  typeof GetMediaCapturePipelineRequest.Type;

export const GetMediaInsightsPipelineConfigurationRequest =
  DeleteMediaInsightsPipelineConfigurationRequest;

export type GetMediaInsightsPipelineConfigurationRequest =
  typeof GetMediaInsightsPipelineConfigurationRequest.Type;

export const GetMediaPipelineRequest = DeleteMediaCapturePipelineRequest;

export type GetMediaPipelineRequest = typeof GetMediaPipelineRequest.Type;

export const GetMediaPipelineKinesisVideoStreamPoolRequest =
  DeleteMediaInsightsPipelineConfigurationRequest;

export type GetMediaPipelineKinesisVideoStreamPoolRequest =
  typeof GetMediaPipelineKinesisVideoStreamPoolRequest.Type;

export const GetSpeakerSearchTaskRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Identifier: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(1024),
        schemaPattern_6,
      ),
      SpeakerSearchTaskId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_5,
      ),
    }),
);

export type GetSpeakerSearchTaskRequest =
  typeof GetSpeakerSearchTaskRequest.Type;

export const GetVoiceToneAnalysisTaskRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Identifier: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(1024),
        schemaPattern_6,
      ),
      VoiceToneAnalysisTaskId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_5,
      ),
    }),
);

export type GetVoiceToneAnalysisTaskRequest =
  typeof GetVoiceToneAnalysisTaskRequest.Type;

export const ListMediaCapturePipelinesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(4096),
            schemaPattern_3,
          ),
        ),
      ),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
    }),
  );

export type ListMediaCapturePipelinesRequest =
  typeof ListMediaCapturePipelinesRequest.Type;

export const ListMediaInsightsPipelineConfigurationsRequest =
  ListMediaCapturePipelinesRequest;

export type ListMediaInsightsPipelineConfigurationsRequest =
  typeof ListMediaInsightsPipelineConfigurationsRequest.Type;

export const ListMediaPipelineKinesisVideoStreamPoolsRequest =
  ListMediaCapturePipelinesRequest;

export type ListMediaPipelineKinesisVideoStreamPoolsRequest =
  typeof ListMediaPipelineKinesisVideoStreamPoolsRequest.Type;

export const ListMediaPipelinesRequest = ListMediaCapturePipelinesRequest;

export type ListMediaPipelinesRequest = typeof ListMediaPipelinesRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern,
    ),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const StopSpeakerSearchTaskRequest = GetSpeakerSearchTaskRequest;

export type StopSpeakerSearchTaskRequest =
  typeof StopSpeakerSearchTaskRequest.Type;

export const StopVoiceToneAnalysisTaskRequest = GetVoiceToneAnalysisTaskRequest;

export type StopVoiceToneAnalysisTaskRequest =
  typeof StopVoiceToneAnalysisTaskRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern,
    ),
    TagKeys: Schema_Array(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const MediaPipelineSourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MediaPipelineSourceType" }),
);

export type MediaPipelineSourceType = typeof MediaPipelineSourceType.Type;

export const MediaPipelineSinkType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MediaPipelineSinkType" }),
);

export type MediaPipelineSinkType = typeof MediaPipelineSinkType.Type;

export const SseAwsKeyManagementParams = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsKmsKeyId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(4096),
      schemaPattern_3,
    ),
    AwsKmsEncryptionContext: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(4096),
          schemaPattern_3,
        ),
      ),
    ),
  }).annotate({ identifier: "SseAwsKeyManagementParams" }),
);

export type SseAwsKeyManagementParams = typeof SseAwsKeyManagementParams.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
    Value: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
    ),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const ErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ErrorCode" }),
);

export type ErrorCode = typeof ErrorCode.Type;

export const MediaInsightsRuntimeMetadata = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(
      Schema_String,
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(4096),
        schemaPattern_3,
      ),
    )
      .annotate({ format: "password" })
      .check(
        Schema_isPropertyNames(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_6,
          ),
        ).annotate({
          identifier: "MediaInsightsRuntimeMetadata",
          expected: "an object with property names matching the schema",
        }),
      ),
);

export type MediaInsightsRuntimeMetadata =
  typeof MediaInsightsRuntimeMetadata.Type;

export const KinesisVideoStreamConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Region: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(32),
        schemaPattern_7,
      ),
      DataRetentionInHours: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "KinesisVideoStreamConfiguration" }),
);

export type KinesisVideoStreamConfiguration =
  typeof KinesisVideoStreamConfiguration.Type;

export const MediaCapturePipelineSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      MediaPipelineId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_5,
          ),
        ),
      ),
      MediaPipelineArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1011),
            schemaPattern,
          ),
        ),
      ),
    }).annotate({ identifier: "MediaCapturePipelineSummary" }),
);

export type MediaCapturePipelineSummary =
  typeof MediaCapturePipelineSummary.Type;

export const MediaInsightsPipelineConfigurationSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MediaInsightsPipelineConfigurationName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(64),
            schemaPattern_4,
          ),
        ),
      ),
      MediaInsightsPipelineConfigurationId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_5,
          ),
        ),
      ),
      MediaInsightsPipelineConfigurationArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
            schemaPattern,
          ),
        ),
      ),
    }).annotate({ identifier: "MediaInsightsPipelineConfigurationSummary" }),
  );

export type MediaInsightsPipelineConfigurationSummary =
  typeof MediaInsightsPipelineConfigurationSummary.Type;

export const KinesisVideoStreamPoolSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PoolName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_4,
          ),
        ),
      ),
      PoolId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_4,
          ),
        ),
      ),
      PoolArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
            schemaPattern,
          ),
        ),
      ),
    }).annotate({ identifier: "KinesisVideoStreamPoolSummary" }),
);

export type KinesisVideoStreamPoolSummary =
  typeof KinesisVideoStreamPoolSummary.Type;

export const MediaPipelineSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MediaPipelineId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern_5,
        ),
      ),
    ),
    MediaPipelineArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1011),
          schemaPattern,
        ),
      ),
    ),
  }).annotate({ identifier: "MediaPipelineSummary" }),
);

export type MediaPipelineSummary = typeof MediaPipelineSummary.Type;

export const KinesisVideoStreamSourceTaskConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      StreamArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1024),
        schemaPattern_8,
      ),
      ChannelId: Schema_Number.annotate({ default: 0 }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(1).annotate({
          expected: "a value less than or equal to 1",
        }),
      ),
      FragmentNumber: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_9,
          ),
        ),
      ),
    }).annotate({ identifier: "KinesisVideoStreamSourceTaskConfiguration" }),
  );

export type KinesisVideoStreamSourceTaskConfiguration =
  typeof KinesisVideoStreamSourceTaskConfiguration.Type;

export const VoiceAnalyticsLanguageCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VoiceAnalyticsLanguageCode" }),
);

export type VoiceAnalyticsLanguageCode = typeof VoiceAnalyticsLanguageCode.Type;

export const MediaPipelineStatusUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MediaPipelineStatusUpdate" }),
);

export type MediaPipelineStatusUpdate = typeof MediaPipelineStatusUpdate.Type;

export const KinesisVideoStreamConfigurationUpdate =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DataRetentionInHours: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "KinesisVideoStreamConfigurationUpdate" }),
  );

export type KinesisVideoStreamConfigurationUpdate =
  typeof KinesisVideoStreamConfigurationUpdate.Type;

export const MediaPipelineStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MediaPipelineStatus" }),
);

export type MediaPipelineStatus = typeof MediaPipelineStatus.Type;

export const ConcatenationSourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConcatenationSourceType" }),
);

export type ConcatenationSourceType = typeof ConcatenationSourceType.Type;

export const ConcatenationSinkType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConcatenationSinkType" }),
);

export type ConcatenationSinkType = typeof ConcatenationSinkType.Type;

export const S3BucketSinkConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Destination: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern,
    ),
  }).annotate({ identifier: "S3BucketSinkConfiguration" }),
);

export type S3BucketSinkConfiguration = typeof S3BucketSinkConfiguration.Type;

export const MediaEncoding = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MediaEncoding" }),
);

export type MediaEncoding = typeof MediaEncoding.Type;

export const RecordingStreamConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      StreamArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
            schemaPattern_8,
          ),
        ),
      ),
    }).annotate({ identifier: "RecordingStreamConfiguration" }),
);

export type RecordingStreamConfiguration =
  typeof RecordingStreamConfiguration.Type;

export const RecordingFileFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RecordingFileFormat" }),
);

export type RecordingFileFormat = typeof RecordingFileFormat.Type;

export const MediaInsightsPipelineConfigurationElementType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "MediaInsightsPipelineConfigurationElementType",
    }),
  );

export type MediaInsightsPipelineConfigurationElementType =
  typeof MediaInsightsPipelineConfigurationElementType.Type;

export const KinesisDataStreamSinkConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InsightsTarget: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
            schemaPattern,
          ),
        ),
      ),
    }).annotate({ identifier: "KinesisDataStreamSinkConfiguration" }),
  );

export type KinesisDataStreamSinkConfiguration =
  typeof KinesisDataStreamSinkConfiguration.Type;

export const LambdaFunctionSinkConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InsightsTarget: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
            schemaPattern,
          ),
        ),
      ),
    }).annotate({ identifier: "LambdaFunctionSinkConfiguration" }),
);

export type LambdaFunctionSinkConfiguration =
  typeof LambdaFunctionSinkConfiguration.Type;

export const SqsQueueSinkConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InsightsTarget: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern,
        ),
      ),
    ),
  }).annotate({ identifier: "SqsQueueSinkConfiguration" }),
);

export type SqsQueueSinkConfiguration = typeof SqsQueueSinkConfiguration.Type;

export const SnsTopicSinkConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InsightsTarget: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern,
        ),
      ),
    ),
  }).annotate({ identifier: "SnsTopicSinkConfiguration" }),
);

export type SnsTopicSinkConfiguration = typeof SnsTopicSinkConfiguration.Type;

export const VoiceEnhancementSinkConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Disabled: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }).annotate({ identifier: "VoiceEnhancementSinkConfiguration" }),
  );

export type VoiceEnhancementSinkConfiguration =
  typeof VoiceEnhancementSinkConfiguration.Type;

export const LiveConnectorSourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LiveConnectorSourceType" }),
);

export type LiveConnectorSourceType = typeof LiveConnectorSourceType.Type;

export const LiveConnectorSinkType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LiveConnectorSinkType" }),
);

export type LiveConnectorSinkType = typeof LiveConnectorSinkType.Type;

export const KinesisVideoStreamPoolStatus = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "KinesisVideoStreamPoolStatus" }),
);

export type KinesisVideoStreamPoolStatus =
  typeof KinesisVideoStreamPoolStatus.Type;

export const MediaStreamPipelineSinkType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "MediaStreamPipelineSinkType" }),
);

export type MediaStreamPipelineSinkType =
  typeof MediaStreamPipelineSinkType.Type;

export const MediaStreamType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MediaStreamType" }),
);

export type MediaStreamType = typeof MediaStreamType.Type;

export const MediaPipelineTaskStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MediaPipelineTaskStatus" }),
);

export type MediaPipelineTaskStatus = typeof MediaPipelineTaskStatus.Type;

export const SelectedVideoStreams = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AttendeeIds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_5,
          ),
        ).check(Schema_isMinLength(1)),
      ),
    ),
    ExternalUserIds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(64),
          ),
        ).check(Schema_isMinLength(1)),
      ),
    ),
  }).annotate({ identifier: "SelectedVideoStreams" }),
);

export type SelectedVideoStreams = typeof SelectedVideoStreams.Type;

export const FragmentSelectorType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FragmentSelectorType" }),
);

export type FragmentSelectorType = typeof FragmentSelectorType.Type;

export const TimestampRange = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StartTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    EndTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "TimestampRange" }),
);

export type TimestampRange = typeof TimestampRange.Type;

export const MediaPipelineElementStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MediaPipelineElementStatus" }),
);

export type MediaPipelineElementStatus = typeof MediaPipelineElementStatus.Type;

export const RealTimeAlertRuleType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RealTimeAlertRuleType" }),
);

export type RealTimeAlertRuleType = typeof RealTimeAlertRuleType.Type;

export const KeywordMatchConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RuleName: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(64),
      schemaPattern_4,
    ),
    Keywords: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_14,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
    Negate: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "KeywordMatchConfiguration" }),
);

export type KeywordMatchConfiguration = typeof KeywordMatchConfiguration.Type;

export const IssueDetectionConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      RuleName: Schema_String.check(
        Schema_isMinCodePoints(2),
        Schema_isMaxCodePoints(64),
        schemaPattern_4,
      ),
    }).annotate({ identifier: "IssueDetectionConfiguration" }),
);

export type IssueDetectionConfiguration =
  typeof IssueDetectionConfiguration.Type;

export const CallAnalyticsLanguageCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CallAnalyticsLanguageCode" }),
);

export type CallAnalyticsLanguageCode = typeof CallAnalyticsLanguageCode.Type;

export const VocabularyFilterMethod = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VocabularyFilterMethod" }),
);

export type VocabularyFilterMethod = typeof VocabularyFilterMethod.Type;

export const PartialResultsStability = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PartialResultsStability" }),
);

export type PartialResultsStability = typeof PartialResultsStability.Type;

export const ContentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ContentType" }),
);

export type ContentType = typeof ContentType.Type;

export const VoiceAnalyticsConfigurationStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "VoiceAnalyticsConfigurationStatus" }),
  );

export type VoiceAnalyticsConfigurationStatus =
  typeof VoiceAnalyticsConfigurationStatus.Type;

export const LiveConnectorMuxType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LiveConnectorMuxType" }),
);

export type LiveConnectorMuxType = typeof LiveConnectorMuxType.Type;

export const AudioChannelsOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AudioChannelsOption" }),
);

export type AudioChannelsOption = typeof AudioChannelsOption.Type;

export const AudioMuxType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AudioMuxType" }),
);

export type AudioMuxType = typeof AudioMuxType.Type;

export const ArtifactsState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ArtifactsState" }),
);

export type ArtifactsState = typeof ArtifactsState.Type;

export const VideoMuxType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VideoMuxType" }),
);

export type VideoMuxType = typeof VideoMuxType.Type;

export const ContentMuxType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ContentMuxType" }),
);

export type ContentMuxType = typeof ContentMuxType.Type;

export const LayoutOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LayoutOption" }),
);

export type LayoutOption = typeof LayoutOption.Type;

export const ResolutionOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResolutionOption" }),
);

export type ResolutionOption = typeof ResolutionOption.Type;

export const SentimentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SentimentType" }),
);

export type SentimentType = typeof SentimentType.Type;

export const ContentRedactionOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ContentRedactionOutput" }),
);

export type ContentRedactionOutput = typeof ContentRedactionOutput.Type;

export const ContentShareLayoutOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ContentShareLayoutOption" }),
);

export type ContentShareLayoutOption = typeof ContentShareLayoutOption.Type;

export const CanvasOrientation = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CanvasOrientation" }),
);

export type CanvasOrientation = typeof CanvasOrientation.Type;

export const ParticipantRole = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ParticipantRole" }),
);

export type ParticipantRole = typeof ParticipantRole.Type;

export const PresenterPosition = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PresenterPosition" }),
);

export type PresenterPosition = typeof PresenterPosition.Type;

export const ActiveSpeakerPosition = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ActiveSpeakerPosition" }),
);

export type ActiveSpeakerPosition = typeof ActiveSpeakerPosition.Type;

export const TileOrder = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TileOrder" }),
);

export type TileOrder = typeof TileOrder.Type;

export const HorizontalTilePosition = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HorizontalTilePosition" }),
);

export type HorizontalTilePosition = typeof HorizontalTilePosition.Type;

export const VerticalTilePosition = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VerticalTilePosition" }),
);

export type VerticalTilePosition = typeof VerticalTilePosition.Type;

export const BorderColor = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BorderColor" }),
);

export type BorderColor = typeof BorderColor.Type;

export const HighlightColor = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HighlightColor" }),
);

export type HighlightColor = typeof HighlightColor.Type;

export const AudioArtifactsConcatenationState =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "AudioArtifactsConcatenationState" }),
  );

export type AudioArtifactsConcatenationState =
  typeof AudioArtifactsConcatenationState.Type;

export const ArtifactsConcatenationState = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "ArtifactsConcatenationState" }),
);

export type ArtifactsConcatenationState =
  typeof ArtifactsConcatenationState.Type;

export const MediaStreamSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SourceType: MediaPipelineSourceType,
    SourceArn: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern,
    ),
  }).annotate({ identifier: "MediaStreamSource" }),
);

export type MediaStreamSource = typeof MediaStreamSource.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Tags: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(200),
          ),
        ),
      ),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern,
    ),
    Tags: Schema_Array(Tag).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(200),
    ),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const BadRequestException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Code: Schema_optionalKey(optionalRestJsonMember(ErrorCode)),
    Message: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(4096),
          schemaPattern_3,
        ),
      ),
    ),
    RequestId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(4096),
          schemaPattern_3,
        ),
      ),
    ),
  }),
);

export type BadRequestException = typeof BadRequestException.Type;

export const ForbiddenException = BadRequestException;

export type ForbiddenException = typeof ForbiddenException.Type;

export const ResourceLimitExceededException = BadRequestException;

export type ResourceLimitExceededException =
  typeof ResourceLimitExceededException.Type;

export const ServiceFailureException = BadRequestException;

export type ServiceFailureException = typeof ServiceFailureException.Type;

export const ServiceUnavailableException = BadRequestException;

export type ServiceUnavailableException =
  typeof ServiceUnavailableException.Type;

export const ThrottledClientException = BadRequestException;

export type ThrottledClientException = typeof ThrottledClientException.Type;

export const UnauthorizedClientException = BadRequestException;

export type UnauthorizedClientException =
  typeof UnauthorizedClientException.Type;

export const NotFoundException = BadRequestException;

export type NotFoundException = typeof NotFoundException.Type;

export const ConflictException = BadRequestException;

export type ConflictException = typeof ConflictException.Type;

export const CreateMediaPipelineKinesisVideoStreamPoolRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      StreamConfiguration: KinesisVideoStreamConfiguration,
      PoolName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_4,
      ),
      ClientRequestToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
      Tags: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(200),
          ),
        ),
      ),
    }),
  );

export type CreateMediaPipelineKinesisVideoStreamPoolRequest =
  typeof CreateMediaPipelineKinesisVideoStreamPoolRequest.Type;

export const ListMediaCapturePipelinesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MediaCapturePipelines: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(MediaCapturePipelineSummary)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(4096),
            schemaPattern_3,
          ),
        ),
      ),
    }),
  );

export type ListMediaCapturePipelinesResponseContent =
  typeof ListMediaCapturePipelinesResponseContent.Type;

export const ListMediaInsightsPipelineConfigurationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MediaInsightsPipelineConfigurations: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(MediaInsightsPipelineConfigurationSummary),
        ),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(4096),
            schemaPattern_3,
          ),
        ),
      ),
    }),
  );

export type ListMediaInsightsPipelineConfigurationsResponseContent =
  typeof ListMediaInsightsPipelineConfigurationsResponseContent.Type;

export const ListMediaPipelineKinesisVideoStreamPoolsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      KinesisVideoStreamPools: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(KinesisVideoStreamPoolSummary)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(4096),
            schemaPattern_3,
          ),
        ),
      ),
    }),
  );

export type ListMediaPipelineKinesisVideoStreamPoolsResponseContent =
  typeof ListMediaPipelineKinesisVideoStreamPoolsResponseContent.Type;

export const ListMediaPipelinesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MediaPipelines: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(MediaPipelineSummary)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(4096),
            schemaPattern_3,
          ),
        ),
      ),
    }),
  );

export type ListMediaPipelinesResponseContent =
  typeof ListMediaPipelinesResponseContent.Type;

export const StartSpeakerSearchTaskRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Identifier: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(1024),
        schemaPattern_6,
      ),
      VoiceProfileDomainArn: Schema_String.annotate({
        format: "password",
      }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1024),
        schemaPattern,
      ),
      KinesisVideoStreamSourceTaskConfiguration: Schema_optionalKey(
        optionalRestJsonMember(KinesisVideoStreamSourceTaskConfiguration),
      ),
      ClientRequestToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type StartSpeakerSearchTaskRequest =
  typeof StartSpeakerSearchTaskRequest.Type;

export const StartVoiceToneAnalysisTaskRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Identifier: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(1024),
        schemaPattern_6,
      ),
      LanguageCode: VoiceAnalyticsLanguageCode,
      KinesisVideoStreamSourceTaskConfiguration: Schema_optionalKey(
        optionalRestJsonMember(KinesisVideoStreamSourceTaskConfiguration),
      ),
      ClientRequestToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type StartVoiceToneAnalysisTaskRequest =
  typeof StartVoiceToneAnalysisTaskRequest.Type;

export const UpdateMediaInsightsPipelineStatusRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Identifier: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(1024),
        schemaPattern_6,
      ),
      UpdateStatus: MediaPipelineStatusUpdate,
    }),
  );

export type UpdateMediaInsightsPipelineStatusRequest =
  typeof UpdateMediaInsightsPipelineStatusRequest.Type;

export const UpdateMediaPipelineKinesisVideoStreamPoolRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Identifier: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(1024),
        schemaPattern_6,
      ),
      StreamConfiguration: Schema_optionalKey(
        optionalRestJsonMember(KinesisVideoStreamConfigurationUpdate),
      ),
    }),
  );

export type UpdateMediaPipelineKinesisVideoStreamPoolRequest =
  typeof UpdateMediaPipelineKinesisVideoStreamPoolRequest.Type;

export const ConcatenationSink = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: ConcatenationSinkType,
    S3BucketSinkConfiguration: S3BucketSinkConfiguration,
  }).annotate({ identifier: "ConcatenationSink" }),
);

export type ConcatenationSink = typeof ConcatenationSink.Type;

export const S3RecordingSinkRuntimeConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Destination: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1024),
        schemaPattern,
      ),
      RecordingFileFormat: RecordingFileFormat,
    }).annotate({ identifier: "S3RecordingSinkRuntimeConfiguration" }),
  );

export type S3RecordingSinkRuntimeConfiguration =
  typeof S3RecordingSinkRuntimeConfiguration.Type;

export const S3RecordingSinkConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Destination: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
            schemaPattern,
          ),
        ),
      ),
      RecordingFileFormat: Schema_optionalKey(
        optionalRestJsonMember(RecordingFileFormat),
      ),
    }).annotate({ identifier: "S3RecordingSinkConfiguration" }),
);

export type S3RecordingSinkConfiguration =
  typeof S3RecordingSinkConfiguration.Type;

export const KinesisVideoStreamPoolConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      PoolArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
            schemaPattern,
          ),
        ),
      ),
      PoolName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_4,
          ),
        ),
      ),
      PoolId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_4,
          ),
        ),
      ),
      PoolStatus: Schema_optionalKey(
        optionalRestJsonMember(KinesisVideoStreamPoolStatus),
      ),
      PoolSize: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      StreamConfiguration: Schema_optionalKey(
        optionalRestJsonMember(KinesisVideoStreamConfiguration),
      ),
      CreatedTimestamp: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      UpdatedTimestamp: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }).annotate({ identifier: "KinesisVideoStreamPoolConfiguration" }),
  );

export type KinesisVideoStreamPoolConfiguration =
  typeof KinesisVideoStreamPoolConfiguration.Type;

export const MediaStreamSink = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SinkArn: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern,
    ),
    SinkType: MediaStreamPipelineSinkType,
    ReservedStreamCapacity: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(10).annotate({
        expected: "a value less than or equal to 10",
      }),
    ),
    MediaStreamType: MediaStreamType,
  }).annotate({ identifier: "MediaStreamSink" }),
);

export type MediaStreamSink = typeof MediaStreamSink.Type;

export const SpeakerSearchTask = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SpeakerSearchTaskId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern_5,
        ),
      ),
    ),
    SpeakerSearchTaskStatus: Schema_optionalKey(
      optionalRestJsonMember(MediaPipelineTaskStatus),
    ),
    CreatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    UpdatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "SpeakerSearchTask" }),
);

export type SpeakerSearchTask = typeof SpeakerSearchTask.Type;

export const VoiceToneAnalysisTask = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    VoiceToneAnalysisTaskId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern_5,
        ),
      ),
    ),
    VoiceToneAnalysisTaskStatus: Schema_optionalKey(
      optionalRestJsonMember(MediaPipelineTaskStatus),
    ),
    CreatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    UpdatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "VoiceToneAnalysisTask" }),
);

export type VoiceToneAnalysisTask = typeof VoiceToneAnalysisTask.Type;

export const SourceConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SelectedVideoStreams: Schema_optionalKey(
      optionalRestJsonMember(SelectedVideoStreams),
    ),
  }).annotate({ identifier: "SourceConfiguration" }),
);

export type SourceConfiguration = typeof SourceConfiguration.Type;

export const FragmentSelector = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FragmentSelectorType: FragmentSelectorType,
    TimestampRange: TimestampRange,
  }).annotate({ identifier: "FragmentSelector" }),
);

export type FragmentSelector = typeof FragmentSelector.Type;

export const MediaInsightsPipelineElementStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Type: Schema_optionalKey(
        optionalRestJsonMember(MediaInsightsPipelineConfigurationElementType),
      ),
      Status: Schema_optionalKey(
        optionalRestJsonMember(MediaPipelineElementStatus),
      ),
    }).annotate({ identifier: "MediaInsightsPipelineElementStatus" }),
  );

export type MediaInsightsPipelineElementStatus =
  typeof MediaInsightsPipelineElementStatus.Type;

export const AmazonTranscribeProcessorConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      LanguageCode: Schema_optionalKey(
        optionalRestJsonMember(CallAnalyticsLanguageCode),
      ),
      VocabularyName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(200),
            schemaPattern_4,
          ),
        ),
      ),
      VocabularyFilterName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(200),
            schemaPattern_4,
          ),
        ),
      ),
      VocabularyFilterMethod: Schema_optionalKey(
        optionalRestJsonMember(VocabularyFilterMethod),
      ),
      ShowSpeakerLabel: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      EnablePartialResultsStabilization: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      PartialResultsStability: Schema_optionalKey(
        optionalRestJsonMember(PartialResultsStability),
      ),
      ContentIdentificationType: Schema_optionalKey(
        optionalRestJsonMember(ContentType),
      ),
      ContentRedactionType: Schema_optionalKey(
        optionalRestJsonMember(ContentType),
      ),
      PiiEntityTypes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(300),
            schemaPattern_10,
          ),
        ),
      ),
      LanguageModelName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(200),
            schemaPattern_4,
          ),
        ),
      ),
      FilterPartialResults: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      IdentifyLanguage: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      IdentifyMultipleLanguages: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      LanguageOptions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(200),
            schemaPattern_11,
          ),
        ),
      ),
      PreferredLanguage: Schema_optionalKey(
        optionalRestJsonMember(CallAnalyticsLanguageCode),
      ),
      VocabularyNames: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(3000),
            schemaPattern_12,
          ),
        ),
      ),
      VocabularyFilterNames: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(3000),
            schemaPattern_12,
          ),
        ),
      ),
    }).annotate({ identifier: "AmazonTranscribeProcessorConfiguration" }),
  );

export type AmazonTranscribeProcessorConfiguration =
  typeof AmazonTranscribeProcessorConfiguration.Type;

export const VoiceAnalyticsProcessorConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SpeakerSearchStatus: Schema_optionalKey(
        optionalRestJsonMember(VoiceAnalyticsConfigurationStatus),
      ),
      VoiceToneAnalysisStatus: Schema_optionalKey(
        optionalRestJsonMember(VoiceAnalyticsConfigurationStatus),
      ),
    }).annotate({ identifier: "VoiceAnalyticsProcessorConfiguration" }),
  );

export type VoiceAnalyticsProcessorConfiguration =
  typeof VoiceAnalyticsProcessorConfiguration.Type;

export const LiveConnectorRTMPConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Url: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1024),
      ),
      AudioChannels: Schema_optionalKey(
        optionalRestJsonMember(AudioChannelsOption),
      ),
      AudioSampleRate: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_13)),
      ),
    }).annotate({ identifier: "LiveConnectorRTMPConfiguration" }),
);

export type LiveConnectorRTMPConfiguration =
  typeof LiveConnectorRTMPConfiguration.Type;

export const AudioArtifactsConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      MuxType: AudioMuxType,
    }).annotate({ identifier: "AudioArtifactsConfiguration" }),
);

export type AudioArtifactsConfiguration =
  typeof AudioArtifactsConfiguration.Type;

export const VideoArtifactsConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      State: ArtifactsState,
      MuxType: Schema_optionalKey(optionalRestJsonMember(VideoMuxType)),
    }).annotate({ identifier: "VideoArtifactsConfiguration" }),
);

export type VideoArtifactsConfiguration =
  typeof VideoArtifactsConfiguration.Type;

export const ContentArtifactsConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      State: ArtifactsState,
      MuxType: Schema_optionalKey(optionalRestJsonMember(ContentMuxType)),
    }).annotate({ identifier: "ContentArtifactsConfiguration" }),
);

export type ContentArtifactsConfiguration =
  typeof ContentArtifactsConfiguration.Type;

export const SentimentConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RuleName: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(64),
      schemaPattern_4,
    ),
    SentimentType: SentimentType,
    TimePeriod: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(60).annotate({
        expected: "a value greater than or equal to 60",
      }),
      Schema_isLessThanOrEqualTo(1800).annotate({
        expected: "a value less than or equal to 1800",
      }),
    ),
  }).annotate({ identifier: "SentimentConfiguration" }),
);

export type SentimentConfiguration = typeof SentimentConfiguration.Type;

export const PostCallAnalyticsSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OutputLocation: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(4096),
      schemaPattern_3,
    ),
    DataAccessRoleArn: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(4096),
      schemaPattern_3,
    ),
    ContentRedactionOutput: Schema_optionalKey(
      optionalRestJsonMember(ContentRedactionOutput),
    ),
    OutputEncryptionKMSKeyId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(4096),
          schemaPattern_3,
        ),
      ),
    ),
  }).annotate({ identifier: "PostCallAnalyticsSettings" }),
);

export type PostCallAnalyticsSettings = typeof PostCallAnalyticsSettings.Type;

export const ChannelDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ChannelId: Schema_Number.annotate({ default: 0 }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(1).annotate({
        expected: "a value less than or equal to 1",
      }),
    ),
    ParticipantRole: Schema_optionalKey(
      optionalRestJsonMember(ParticipantRole),
    ),
  }).annotate({ identifier: "ChannelDefinition" }),
);

export type ChannelDefinition = typeof ChannelDefinition.Type;

export const PresenterOnlyConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PresenterPosition: Schema_optionalKey(
      optionalRestJsonMember(PresenterPosition),
    ),
  }).annotate({ identifier: "PresenterOnlyConfiguration" }),
);

export type PresenterOnlyConfiguration = typeof PresenterOnlyConfiguration.Type;

export const ActiveSpeakerOnlyConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ActiveSpeakerPosition: Schema_optionalKey(
        optionalRestJsonMember(ActiveSpeakerPosition),
      ),
    }).annotate({ identifier: "ActiveSpeakerOnlyConfiguration" }),
);

export type ActiveSpeakerOnlyConfiguration =
  typeof ActiveSpeakerOnlyConfiguration.Type;

export const HorizontalLayoutConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TileOrder: Schema_optionalKey(optionalRestJsonMember(TileOrder)),
      TilePosition: Schema_optionalKey(
        optionalRestJsonMember(HorizontalTilePosition),
      ),
      TileCount: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(10).annotate({
              expected: "a value less than or equal to 10",
            }),
          ),
        ),
      ),
      TileAspectRatio: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_15)),
      ),
    }).annotate({ identifier: "HorizontalLayoutConfiguration" }),
);

export type HorizontalLayoutConfiguration =
  typeof HorizontalLayoutConfiguration.Type;

export const VerticalLayoutConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TileOrder: Schema_optionalKey(optionalRestJsonMember(TileOrder)),
      TilePosition: Schema_optionalKey(
        optionalRestJsonMember(VerticalTilePosition),
      ),
      TileCount: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(10).annotate({
              expected: "a value less than or equal to 10",
            }),
          ),
        ),
      ),
      TileAspectRatio: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_15)),
      ),
    }).annotate({ identifier: "VerticalLayoutConfiguration" }),
);

export type VerticalLayoutConfiguration =
  typeof VerticalLayoutConfiguration.Type;

export const VideoAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CornerRadius: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
    ),
    BorderColor: Schema_optionalKey(optionalRestJsonMember(BorderColor)),
    HighlightColor: Schema_optionalKey(optionalRestJsonMember(HighlightColor)),
    BorderThickness: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "VideoAttribute" }),
);

export type VideoAttribute = typeof VideoAttribute.Type;

export const AudioConcatenationConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      State: AudioArtifactsConcatenationState,
    }).annotate({ identifier: "AudioConcatenationConfiguration" }),
);

export type AudioConcatenationConfiguration =
  typeof AudioConcatenationConfiguration.Type;

export const VideoConcatenationConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      State: ArtifactsConcatenationState,
    }).annotate({ identifier: "VideoConcatenationConfiguration" }),
);

export type VideoConcatenationConfiguration =
  typeof VideoConcatenationConfiguration.Type;

export const ContentConcatenationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      State: ArtifactsConcatenationState,
    }).annotate({ identifier: "ContentConcatenationConfiguration" }),
  );

export type ContentConcatenationConfiguration =
  typeof ContentConcatenationConfiguration.Type;

export const DataChannelConcatenationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      State: ArtifactsConcatenationState,
    }).annotate({ identifier: "DataChannelConcatenationConfiguration" }),
  );

export type DataChannelConcatenationConfiguration =
  typeof DataChannelConcatenationConfiguration.Type;

export const TranscriptionMessagesConcatenationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      State: ArtifactsConcatenationState,
    }).annotate({
      identifier: "TranscriptionMessagesConcatenationConfiguration",
    }),
  );

export type TranscriptionMessagesConcatenationConfiguration =
  typeof TranscriptionMessagesConcatenationConfiguration.Type;

export const MeetingEventsConcatenationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      State: ArtifactsConcatenationState,
    }).annotate({ identifier: "MeetingEventsConcatenationConfiguration" }),
  );

export type MeetingEventsConcatenationConfiguration =
  typeof MeetingEventsConcatenationConfiguration.Type;

export const CompositedVideoConcatenationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      State: ArtifactsConcatenationState,
    }).annotate({ identifier: "CompositedVideoConcatenationConfiguration" }),
  );

export type CompositedVideoConcatenationConfiguration =
  typeof CompositedVideoConcatenationConfiguration.Type;

export const CreateMediaPipelineKinesisVideoStreamPoolResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      KinesisVideoStreamPoolConfiguration: Schema_optionalKey(
        optionalRestJsonMember(KinesisVideoStreamPoolConfiguration),
      ),
    }),
  );

export type CreateMediaPipelineKinesisVideoStreamPoolResponseContent =
  typeof CreateMediaPipelineKinesisVideoStreamPoolResponseContent.Type;

export const GetMediaPipelineKinesisVideoStreamPoolResponseContent =
  CreateMediaPipelineKinesisVideoStreamPoolResponseContent;

export type GetMediaPipelineKinesisVideoStreamPoolResponseContent =
  typeof GetMediaPipelineKinesisVideoStreamPoolResponseContent.Type;

export const UpdateMediaPipelineKinesisVideoStreamPoolResponseContent =
  CreateMediaPipelineKinesisVideoStreamPoolResponseContent;

export type UpdateMediaPipelineKinesisVideoStreamPoolResponseContent =
  typeof UpdateMediaPipelineKinesisVideoStreamPoolResponseContent.Type;

export const CreateMediaStreamPipelineRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Sources: Schema_Array(MediaStreamSource).check(Schema_isMinLength(1)),
      Sinks: Schema_Array(MediaStreamSink).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(2),
      ),
      ClientRequestToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
      Tags: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(200),
          ),
        ),
      ),
    }),
  );

export type CreateMediaStreamPipelineRequest =
  typeof CreateMediaStreamPipelineRequest.Type;

export const MediaStreamPipeline = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MediaPipelineId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern_5,
        ),
      ),
    ),
    MediaPipelineArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1011),
          schemaPattern,
        ),
      ),
    ),
    CreatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    UpdatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(MediaPipelineStatus)),
    Sources: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(MediaStreamSource).check(Schema_isMinLength(1)),
      ),
    ),
    Sinks: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(MediaStreamSink).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(2),
        ),
      ),
    ),
  }).annotate({ identifier: "MediaStreamPipeline" }),
);

export type MediaStreamPipeline = typeof MediaStreamPipeline.Type;

export const GetSpeakerSearchTaskResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SpeakerSearchTask: Schema_optionalKey(
        optionalRestJsonMember(SpeakerSearchTask),
      ),
    }),
  );

export type GetSpeakerSearchTaskResponseContent =
  typeof GetSpeakerSearchTaskResponseContent.Type;

export const StartSpeakerSearchTaskResponseContent =
  GetSpeakerSearchTaskResponseContent;

export type StartSpeakerSearchTaskResponseContent =
  typeof StartSpeakerSearchTaskResponseContent.Type;

export const GetVoiceToneAnalysisTaskResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      VoiceToneAnalysisTask: Schema_optionalKey(
        optionalRestJsonMember(VoiceToneAnalysisTask),
      ),
    }),
  );

export type GetVoiceToneAnalysisTaskResponseContent =
  typeof GetVoiceToneAnalysisTaskResponseContent.Type;

export const StartVoiceToneAnalysisTaskResponseContent =
  GetVoiceToneAnalysisTaskResponseContent;

export type StartVoiceToneAnalysisTaskResponseContent =
  typeof StartVoiceToneAnalysisTaskResponseContent.Type;

export const KinesisVideoStreamRecordingSourceRuntimeConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Streams: Schema_Array(RecordingStreamConfiguration).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(2),
      ),
      FragmentSelector: FragmentSelector,
    }).annotate({
      identifier: "KinesisVideoStreamRecordingSourceRuntimeConfiguration",
    }),
  );

export type KinesisVideoStreamRecordingSourceRuntimeConfiguration =
  typeof KinesisVideoStreamRecordingSourceRuntimeConfiguration.Type;

export const LiveConnectorSinkConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SinkType: LiveConnectorSinkType,
      RTMPConfiguration: LiveConnectorRTMPConfiguration,
    }).annotate({ identifier: "LiveConnectorSinkConfiguration" }),
);

export type LiveConnectorSinkConfiguration =
  typeof LiveConnectorSinkConfiguration.Type;

export const RealTimeAlertRule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: RealTimeAlertRuleType,
    KeywordMatchConfiguration: Schema_optionalKey(
      optionalRestJsonMember(KeywordMatchConfiguration),
    ),
    SentimentConfiguration: Schema_optionalKey(
      optionalRestJsonMember(SentimentConfiguration),
    ),
    IssueDetectionConfiguration: Schema_optionalKey(
      optionalRestJsonMember(IssueDetectionConfiguration),
    ),
  }).annotate({ identifier: "RealTimeAlertRule" }),
);

export type RealTimeAlertRule = typeof RealTimeAlertRule.Type;

export const AmazonTranscribeCallAnalyticsProcessorConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      LanguageCode: CallAnalyticsLanguageCode,
      VocabularyName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(200),
            schemaPattern_4,
          ),
        ),
      ),
      VocabularyFilterName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(200),
            schemaPattern_4,
          ),
        ),
      ),
      VocabularyFilterMethod: Schema_optionalKey(
        optionalRestJsonMember(VocabularyFilterMethod),
      ),
      LanguageModelName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(200),
            schemaPattern_4,
          ),
        ),
      ),
      EnablePartialResultsStabilization: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      PartialResultsStability: Schema_optionalKey(
        optionalRestJsonMember(PartialResultsStability),
      ),
      ContentIdentificationType: Schema_optionalKey(
        optionalRestJsonMember(ContentType),
      ),
      ContentRedactionType: Schema_optionalKey(
        optionalRestJsonMember(ContentType),
      ),
      PiiEntityTypes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(300),
            schemaPattern_10,
          ),
        ),
      ),
      FilterPartialResults: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      PostCallAnalyticsSettings: Schema_optionalKey(
        optionalRestJsonMember(PostCallAnalyticsSettings),
      ),
      CallAnalyticsStreamCategories: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(200),
              schemaPattern_4,
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(20)),
        ),
      ),
    }).annotate({
      identifier: "AmazonTranscribeCallAnalyticsProcessorConfiguration",
    }),
  );

export type AmazonTranscribeCallAnalyticsProcessorConfiguration =
  typeof AmazonTranscribeCallAnalyticsProcessorConfiguration.Type;

export const StreamChannelDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NumberOfChannels: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(2).annotate({
        expected: "a value less than or equal to 2",
      }),
    ),
    ChannelDefinitions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ChannelDefinition).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(2),
        ),
      ),
    ),
  }).annotate({ identifier: "StreamChannelDefinition" }),
);

export type StreamChannelDefinition = typeof StreamChannelDefinition.Type;

export const GridViewConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContentShareLayout: ContentShareLayoutOption,
    PresenterOnlyConfiguration: Schema_optionalKey(
      optionalRestJsonMember(PresenterOnlyConfiguration),
    ),
    ActiveSpeakerOnlyConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ActiveSpeakerOnlyConfiguration),
    ),
    HorizontalLayoutConfiguration: Schema_optionalKey(
      optionalRestJsonMember(HorizontalLayoutConfiguration),
    ),
    VerticalLayoutConfiguration: Schema_optionalKey(
      optionalRestJsonMember(VerticalLayoutConfiguration),
    ),
    VideoAttribute: Schema_optionalKey(optionalRestJsonMember(VideoAttribute)),
    CanvasOrientation: Schema_optionalKey(
      optionalRestJsonMember(CanvasOrientation),
    ),
  }).annotate({ identifier: "GridViewConfiguration" }),
);

export type GridViewConfiguration = typeof GridViewConfiguration.Type;

export const ArtifactsConcatenationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Audio: AudioConcatenationConfiguration,
      Video: VideoConcatenationConfiguration,
      Content: ContentConcatenationConfiguration,
      DataChannel: DataChannelConcatenationConfiguration,
      TranscriptionMessages: TranscriptionMessagesConcatenationConfiguration,
      MeetingEvents: MeetingEventsConcatenationConfiguration,
      CompositedVideo: CompositedVideoConcatenationConfiguration,
    }).annotate({ identifier: "ArtifactsConcatenationConfiguration" }),
  );

export type ArtifactsConcatenationConfiguration =
  typeof ArtifactsConcatenationConfiguration.Type;

export const CreateMediaStreamPipelineResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MediaStreamPipeline: Schema_optionalKey(
        optionalRestJsonMember(MediaStreamPipeline),
      ),
    }),
  );

export type CreateMediaStreamPipelineResponseContent =
  typeof CreateMediaStreamPipelineResponseContent.Type;

export const RealTimeAlertConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Disabled: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    Rules: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(RealTimeAlertRule).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(3),
        ),
      ),
    ),
  }).annotate({ identifier: "RealTimeAlertConfiguration" }),
);

export type RealTimeAlertConfiguration = typeof RealTimeAlertConfiguration.Type;

export const MediaInsightsPipelineConfigurationElement =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Type: MediaInsightsPipelineConfigurationElementType,
      AmazonTranscribeCallAnalyticsProcessorConfiguration: Schema_optionalKey(
        optionalRestJsonMember(
          AmazonTranscribeCallAnalyticsProcessorConfiguration,
        ),
      ),
      AmazonTranscribeProcessorConfiguration: Schema_optionalKey(
        optionalRestJsonMember(AmazonTranscribeProcessorConfiguration),
      ),
      KinesisDataStreamSinkConfiguration: Schema_optionalKey(
        optionalRestJsonMember(KinesisDataStreamSinkConfiguration),
      ),
      S3RecordingSinkConfiguration: Schema_optionalKey(
        optionalRestJsonMember(S3RecordingSinkConfiguration),
      ),
      VoiceAnalyticsProcessorConfiguration: Schema_optionalKey(
        optionalRestJsonMember(VoiceAnalyticsProcessorConfiguration),
      ),
      LambdaFunctionSinkConfiguration: Schema_optionalKey(
        optionalRestJsonMember(LambdaFunctionSinkConfiguration),
      ),
      SqsQueueSinkConfiguration: Schema_optionalKey(
        optionalRestJsonMember(SqsQueueSinkConfiguration),
      ),
      SnsTopicSinkConfiguration: Schema_optionalKey(
        optionalRestJsonMember(SnsTopicSinkConfiguration),
      ),
      VoiceEnhancementSinkConfiguration: Schema_optionalKey(
        optionalRestJsonMember(VoiceEnhancementSinkConfiguration),
      ),
    }).annotate({ identifier: "MediaInsightsPipelineConfigurationElement" }),
  );

export type MediaInsightsPipelineConfigurationElement =
  typeof MediaInsightsPipelineConfigurationElement.Type;

export const StreamConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StreamArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_8,
    ),
    FragmentNumber: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_9,
        ),
      ),
    ),
    StreamChannelDefinition: StreamChannelDefinition,
  }).annotate({ identifier: "StreamConfiguration" }),
);

export type StreamConfiguration = typeof StreamConfiguration.Type;

export const CompositedVideoArtifactsConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Layout: Schema_optionalKey(optionalRestJsonMember(LayoutOption)),
      Resolution: Schema_optionalKey(optionalRestJsonMember(ResolutionOption)),
      GridViewConfiguration: GridViewConfiguration,
    }).annotate({ identifier: "CompositedVideoArtifactsConfiguration" }),
  );

export type CompositedVideoArtifactsConfiguration =
  typeof CompositedVideoArtifactsConfiguration.Type;

export const ChimeSdkMeetingConcatenationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ArtifactsConfiguration: ArtifactsConcatenationConfiguration,
    }).annotate({ identifier: "ChimeSdkMeetingConcatenationConfiguration" }),
  );

export type ChimeSdkMeetingConcatenationConfiguration =
  typeof ChimeSdkMeetingConcatenationConfiguration.Type;

export const CreateMediaInsightsPipelineConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MediaInsightsPipelineConfigurationName: Schema_String.check(
        Schema_isMinCodePoints(2),
        Schema_isMaxCodePoints(64),
        schemaPattern_4,
      ),
      ResourceAccessRoleArn: Schema_String.annotate({
        format: "password",
      }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1024),
        schemaPattern,
      ),
      RealTimeAlertConfiguration: Schema_optionalKey(
        optionalRestJsonMember(RealTimeAlertConfiguration),
      ),
      Elements: Schema_Array(MediaInsightsPipelineConfigurationElement),
      Tags: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(200),
          ),
        ),
      ),
      ClientRequestToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type CreateMediaInsightsPipelineConfigurationRequest =
  typeof CreateMediaInsightsPipelineConfigurationRequest.Type;

export const UpdateMediaInsightsPipelineConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Identifier: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(1024),
        schemaPattern_6,
      ),
      ResourceAccessRoleArn: Schema_String.annotate({
        format: "password",
      }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1024),
        schemaPattern,
      ),
      RealTimeAlertConfiguration: Schema_optionalKey(
        optionalRestJsonMember(RealTimeAlertConfiguration),
      ),
      Elements: Schema_Array(MediaInsightsPipelineConfigurationElement),
    }),
  );

export type UpdateMediaInsightsPipelineConfigurationRequest =
  typeof UpdateMediaInsightsPipelineConfigurationRequest.Type;

export const MediaInsightsPipelineConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MediaInsightsPipelineConfigurationName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(64),
            schemaPattern_4,
          ),
        ),
      ),
      MediaInsightsPipelineConfigurationArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
            schemaPattern,
          ),
        ),
      ),
      ResourceAccessRoleArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
            schemaPattern,
          ),
        ),
      ),
      RealTimeAlertConfiguration: Schema_optionalKey(
        optionalRestJsonMember(RealTimeAlertConfiguration),
      ),
      Elements: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(MediaInsightsPipelineConfigurationElement),
        ),
      ),
      MediaInsightsPipelineConfigurationId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_5,
          ),
        ),
      ),
      CreatedTimestamp: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      UpdatedTimestamp: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }).annotate({ identifier: "MediaInsightsPipelineConfiguration" }),
  );

export type MediaInsightsPipelineConfiguration =
  typeof MediaInsightsPipelineConfiguration.Type;

export const KinesisVideoStreamSourceRuntimeConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Streams: Schema_Array(StreamConfiguration).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(2),
      ),
      MediaEncoding: MediaEncoding,
      MediaSampleRate: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(8000).annotate({
          expected: "a value greater than or equal to 8000",
        }),
        Schema_isLessThanOrEqualTo(48000).annotate({
          expected: "a value less than or equal to 48000",
        }),
      ),
    }).annotate({ identifier: "KinesisVideoStreamSourceRuntimeConfiguration" }),
  );

export type KinesisVideoStreamSourceRuntimeConfiguration =
  typeof KinesisVideoStreamSourceRuntimeConfiguration.Type;

export const ArtifactsConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Audio: AudioArtifactsConfiguration,
    Video: VideoArtifactsConfiguration,
    Content: ContentArtifactsConfiguration,
    CompositedVideo: Schema_optionalKey(
      optionalRestJsonMember(CompositedVideoArtifactsConfiguration),
    ),
  }).annotate({ identifier: "ArtifactsConfiguration" }),
);

export type ArtifactsConfiguration = typeof ArtifactsConfiguration.Type;

export const ChimeSdkMeetingLiveConnectorConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1024),
        schemaPattern,
      ),
      MuxType: LiveConnectorMuxType,
      CompositedVideo: Schema_optionalKey(
        optionalRestJsonMember(CompositedVideoArtifactsConfiguration),
      ),
      SourceConfiguration: Schema_optionalKey(
        optionalRestJsonMember(SourceConfiguration),
      ),
    }).annotate({ identifier: "ChimeSdkMeetingLiveConnectorConfiguration" }),
  );

export type ChimeSdkMeetingLiveConnectorConfiguration =
  typeof ChimeSdkMeetingLiveConnectorConfiguration.Type;

export const MediaCapturePipelineSourceConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MediaPipelineArn: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1024),
        schemaPattern,
      ),
      ChimeSdkMeetingConfiguration: ChimeSdkMeetingConcatenationConfiguration,
    }).annotate({ identifier: "MediaCapturePipelineSourceConfiguration" }),
  );

export type MediaCapturePipelineSourceConfiguration =
  typeof MediaCapturePipelineSourceConfiguration.Type;

export const CreateMediaInsightsPipelineConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MediaInsightsPipelineConfiguration: Schema_optionalKey(
        optionalRestJsonMember(MediaInsightsPipelineConfiguration),
      ),
    }),
  );

export type CreateMediaInsightsPipelineConfigurationResponseContent =
  typeof CreateMediaInsightsPipelineConfigurationResponseContent.Type;

export const GetMediaInsightsPipelineConfigurationResponseContent =
  CreateMediaInsightsPipelineConfigurationResponseContent;

export type GetMediaInsightsPipelineConfigurationResponseContent =
  typeof GetMediaInsightsPipelineConfigurationResponseContent.Type;

export const UpdateMediaInsightsPipelineConfigurationResponseContent =
  CreateMediaInsightsPipelineConfigurationResponseContent;

export type UpdateMediaInsightsPipelineConfigurationResponseContent =
  typeof UpdateMediaInsightsPipelineConfigurationResponseContent.Type;

export const CreateMediaInsightsPipelineRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MediaInsightsPipelineConfigurationArn: Schema_String.annotate({
        format: "password",
      }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1024),
        schemaPattern,
      ),
      KinesisVideoStreamSourceRuntimeConfiguration: Schema_optionalKey(
        optionalRestJsonMember(KinesisVideoStreamSourceRuntimeConfiguration),
      ),
      MediaInsightsRuntimeMetadata: Schema_optionalKey(
        optionalRestJsonMember(MediaInsightsRuntimeMetadata),
      ),
      KinesisVideoStreamRecordingSourceRuntimeConfiguration: Schema_optionalKey(
        optionalRestJsonMember(
          KinesisVideoStreamRecordingSourceRuntimeConfiguration,
        ),
      ),
      S3RecordingSinkRuntimeConfiguration: Schema_optionalKey(
        optionalRestJsonMember(S3RecordingSinkRuntimeConfiguration),
      ),
      Tags: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(200),
          ),
        ),
      ),
      ClientRequestToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type CreateMediaInsightsPipelineRequest =
  typeof CreateMediaInsightsPipelineRequest.Type;

export const MediaInsightsPipeline = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MediaPipelineId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern_5,
        ),
      ),
    ),
    MediaPipelineArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern,
        ),
      ),
    ),
    MediaInsightsPipelineConfigurationArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern,
        ),
      ),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(MediaPipelineStatus)),
    KinesisVideoStreamSourceRuntimeConfiguration: Schema_optionalKey(
      optionalRestJsonMember(KinesisVideoStreamSourceRuntimeConfiguration),
    ),
    MediaInsightsRuntimeMetadata: Schema_optionalKey(
      optionalRestJsonMember(MediaInsightsRuntimeMetadata),
    ),
    KinesisVideoStreamRecordingSourceRuntimeConfiguration: Schema_optionalKey(
      optionalRestJsonMember(
        KinesisVideoStreamRecordingSourceRuntimeConfiguration,
      ),
    ),
    S3RecordingSinkRuntimeConfiguration: Schema_optionalKey(
      optionalRestJsonMember(S3RecordingSinkRuntimeConfiguration),
    ),
    CreatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    ElementStatuses: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(MediaInsightsPipelineElementStatus)),
    ),
  }).annotate({ identifier: "MediaInsightsPipeline" }),
);

export type MediaInsightsPipeline = typeof MediaInsightsPipeline.Type;

export const ChimeSdkMeetingConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SourceConfiguration: Schema_optionalKey(
        optionalRestJsonMember(SourceConfiguration),
      ),
      ArtifactsConfiguration: Schema_optionalKey(
        optionalRestJsonMember(ArtifactsConfiguration),
      ),
    }).annotate({ identifier: "ChimeSdkMeetingConfiguration" }),
);

export type ChimeSdkMeetingConfiguration =
  typeof ChimeSdkMeetingConfiguration.Type;

export const LiveConnectorSourceConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SourceType: LiveConnectorSourceType,
      ChimeSdkMeetingLiveConnectorConfiguration:
        ChimeSdkMeetingLiveConnectorConfiguration,
    }).annotate({ identifier: "LiveConnectorSourceConfiguration" }),
  );

export type LiveConnectorSourceConfiguration =
  typeof LiveConnectorSourceConfiguration.Type;

export const ConcatenationSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: ConcatenationSourceType,
    MediaCapturePipelineSourceConfiguration:
      MediaCapturePipelineSourceConfiguration,
  }).annotate({ identifier: "ConcatenationSource" }),
);

export type ConcatenationSource = typeof ConcatenationSource.Type;

export const CreateMediaInsightsPipelineResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MediaInsightsPipeline: MediaInsightsPipeline,
    }),
  );

export type CreateMediaInsightsPipelineResponseContent =
  typeof CreateMediaInsightsPipelineResponseContent.Type;

export const CreateMediaCapturePipelineRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SourceType: MediaPipelineSourceType,
      SourceArn: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1024),
        schemaPattern,
      ),
      SinkType: MediaPipelineSinkType,
      SinkArn: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1024),
        schemaPattern,
      ),
      ClientRequestToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
      ChimeSdkMeetingConfiguration: Schema_optionalKey(
        optionalRestJsonMember(ChimeSdkMeetingConfiguration),
      ),
      SseAwsKeyManagementParams: Schema_optionalKey(
        optionalRestJsonMember(SseAwsKeyManagementParams),
      ),
      SinkIamRoleArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
            schemaPattern,
          ),
        ),
      ),
      Tags: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(200),
          ),
        ),
      ),
    }),
  );

export type CreateMediaCapturePipelineRequest =
  typeof CreateMediaCapturePipelineRequest.Type;

export const MediaCapturePipeline = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MediaPipelineId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern_5,
        ),
      ),
    ),
    MediaPipelineArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1011),
          schemaPattern,
        ),
      ),
    ),
    SourceType: Schema_optionalKey(
      optionalRestJsonMember(MediaPipelineSourceType),
    ),
    SourceArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern,
        ),
      ),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(MediaPipelineStatus)),
    SinkType: Schema_optionalKey(optionalRestJsonMember(MediaPipelineSinkType)),
    SinkArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern,
        ),
      ),
    ),
    CreatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    UpdatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    ChimeSdkMeetingConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ChimeSdkMeetingConfiguration),
    ),
    SseAwsKeyManagementParams: Schema_optionalKey(
      optionalRestJsonMember(SseAwsKeyManagementParams),
    ),
    SinkIamRoleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern,
        ),
      ),
    ),
  }).annotate({ identifier: "MediaCapturePipeline" }),
);

export type MediaCapturePipeline = typeof MediaCapturePipeline.Type;

export const CreateMediaLiveConnectorPipelineRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Sources: Schema_Array(LiveConnectorSourceConfiguration).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1),
      ),
      Sinks: Schema_Array(LiveConnectorSinkConfiguration).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1),
      ),
      ClientRequestToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
      Tags: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(200),
          ),
        ),
      ),
    }),
  );

export type CreateMediaLiveConnectorPipelineRequest =
  typeof CreateMediaLiveConnectorPipelineRequest.Type;

export const MediaLiveConnectorPipeline = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Sources: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(LiveConnectorSourceConfiguration).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
      ),
    ),
    Sinks: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(LiveConnectorSinkConfiguration).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
      ),
    ),
    MediaPipelineId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern_5,
        ),
      ),
    ),
    MediaPipelineArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1011),
          schemaPattern,
        ),
      ),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(MediaPipelineStatus)),
    CreatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    UpdatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "MediaLiveConnectorPipeline" }),
);

export type MediaLiveConnectorPipeline = typeof MediaLiveConnectorPipeline.Type;

export const CreateMediaConcatenationPipelineRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Sources: Schema_Array(ConcatenationSource).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1),
      ),
      Sinks: Schema_Array(ConcatenationSink).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1),
      ),
      ClientRequestToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
      Tags: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(200),
          ),
        ),
      ),
    }),
  );

export type CreateMediaConcatenationPipelineRequest =
  typeof CreateMediaConcatenationPipelineRequest.Type;

export const MediaConcatenationPipeline = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MediaPipelineId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern_5,
        ),
      ),
    ),
    MediaPipelineArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1011),
          schemaPattern,
        ),
      ),
    ),
    Sources: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ConcatenationSource).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
      ),
    ),
    Sinks: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ConcatenationSink).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
      ),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(MediaPipelineStatus)),
    CreatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    UpdatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "MediaConcatenationPipeline" }),
);

export type MediaConcatenationPipeline = typeof MediaConcatenationPipeline.Type;

export const CreateMediaCapturePipelineResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MediaCapturePipeline: Schema_optionalKey(
        optionalRestJsonMember(MediaCapturePipeline),
      ),
    }),
  );

export type CreateMediaCapturePipelineResponseContent =
  typeof CreateMediaCapturePipelineResponseContent.Type;

export const GetMediaCapturePipelineResponseContent =
  CreateMediaCapturePipelineResponseContent;

export type GetMediaCapturePipelineResponseContent =
  typeof GetMediaCapturePipelineResponseContent.Type;

export const CreateMediaLiveConnectorPipelineResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MediaLiveConnectorPipeline: Schema_optionalKey(
        optionalRestJsonMember(MediaLiveConnectorPipeline),
      ),
    }),
  );

export type CreateMediaLiveConnectorPipelineResponseContent =
  typeof CreateMediaLiveConnectorPipelineResponseContent.Type;

export const CreateMediaConcatenationPipelineResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MediaConcatenationPipeline: Schema_optionalKey(
        optionalRestJsonMember(MediaConcatenationPipeline),
      ),
    }),
  );

export type CreateMediaConcatenationPipelineResponseContent =
  typeof CreateMediaConcatenationPipelineResponseContent.Type;

export const MediaPipeline = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MediaCapturePipeline: Schema_optionalKey(
      optionalRestJsonMember(MediaCapturePipeline),
    ),
    MediaLiveConnectorPipeline: Schema_optionalKey(
      optionalRestJsonMember(MediaLiveConnectorPipeline),
    ),
    MediaConcatenationPipeline: Schema_optionalKey(
      optionalRestJsonMember(MediaConcatenationPipeline),
    ),
    MediaInsightsPipeline: Schema_optionalKey(
      optionalRestJsonMember(MediaInsightsPipeline),
    ),
    MediaStreamPipeline: Schema_optionalKey(
      optionalRestJsonMember(MediaStreamPipeline),
    ),
  }).annotate({ identifier: "MediaPipeline" }),
);

export type MediaPipeline = typeof MediaPipeline.Type;

export const GetMediaPipelineResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      MediaPipeline: Schema_optionalKey(optionalRestJsonMember(MediaPipeline)),
    }),
);

export type GetMediaPipelineResponseContent =
  typeof GetMediaPipelineResponseContent.Type;
