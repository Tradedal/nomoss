// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  type Codec,
  isGreaterThanOrEqualTo,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMinLength,
  isPattern,
  isPropertyNames,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Struct,
  suspend,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9-]+$", "u")),
);

export const DeleteChannelRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ChannelName: Schema_String,
  }),
);

export type DeleteChannelRequest = {
  readonly ChannelName: typeof Schema_String.Type;
};

export const DeleteChannelPolicyRequest = DeleteChannelRequest;

export type DeleteChannelPolicyRequest = {
  readonly ChannelName: typeof Schema_String.Type;
};

export const DeleteFunctionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FunctionId: Schema_String,
  }),
);

export type DeleteFunctionRequest = {
  readonly FunctionId: typeof Schema_String.Type;
};

export const DeleteLiveSourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LiveSourceName: Schema_String,
    SourceLocationName: Schema_String,
  }),
);

export type DeleteLiveSourceRequest = {
  readonly LiveSourceName: typeof Schema_String.Type;
  readonly SourceLocationName: typeof Schema_String.Type;
};

export const DeletePlaybackConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Name: Schema_String,
    }),
  );

export type DeletePlaybackConfigurationRequest = {
  readonly Name: typeof Schema_String.Type;
};

export const DeletePrefetchScheduleRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Name: Schema_String,
      PlaybackConfigurationName: Schema_String,
    }),
);

export type DeletePrefetchScheduleRequest = {
  readonly Name: typeof Schema_String.Type;
  readonly PlaybackConfigurationName: typeof Schema_String.Type;
};

export const DeleteProgramRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ChannelName: Schema_String,
    ProgramName: Schema_String,
  }),
);

export type DeleteProgramRequest = {
  readonly ChannelName: typeof Schema_String.Type;
  readonly ProgramName: typeof Schema_String.Type;
};

export const DeleteSourceLocationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SourceLocationName: Schema_String,
    }),
);

export type DeleteSourceLocationRequest = {
  readonly SourceLocationName: typeof Schema_String.Type;
};

export const DeleteVodSourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SourceLocationName: Schema_String,
    VodSourceName: Schema_String,
  }),
);

export type DeleteVodSourceRequest = {
  readonly SourceLocationName: typeof Schema_String.Type;
  readonly VodSourceName: typeof Schema_String.Type;
};

export const DescribeChannelRequest = DeleteChannelRequest;

export type DescribeChannelRequest = {
  readonly ChannelName: typeof Schema_String.Type;
};

export const DescribeLiveSourceRequest = DeleteLiveSourceRequest;

export type DescribeLiveSourceRequest = {
  readonly LiveSourceName: typeof Schema_String.Type;
  readonly SourceLocationName: typeof Schema_String.Type;
};

export const DescribeProgramRequest = DeleteProgramRequest;

export type DescribeProgramRequest = {
  readonly ChannelName: typeof Schema_String.Type;
  readonly ProgramName: typeof Schema_String.Type;
};

export const DescribeSourceLocationRequest = DeleteSourceLocationRequest;

export type DescribeSourceLocationRequest = {
  readonly SourceLocationName: typeof Schema_String.Type;
};

export const DescribeVodSourceRequest = DeleteVodSourceRequest;

export type DescribeVodSourceRequest = {
  readonly SourceLocationName: typeof Schema_String.Type;
  readonly VodSourceName: typeof Schema_String.Type;
};

export const GetChannelPolicyRequest = DeleteChannelRequest;

export type GetChannelPolicyRequest = {
  readonly ChannelName: typeof Schema_String.Type;
};

export const GetChannelPolicyResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Policy: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type GetChannelPolicyResponseContent = {
  readonly Policy?: typeof Schema_String.Type;
};

export const GetChannelScheduleRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ChannelName: Schema_String,
    DurationMinutes: optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    Audience: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type GetChannelScheduleRequest = {
  readonly ChannelName: typeof Schema_String.Type;
  readonly DurationMinutes?: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
  readonly Audience?: typeof Schema_String.Type;
};

export const GetFunctionRequest = DeleteFunctionRequest;

export type GetFunctionRequest = {
  readonly FunctionId: typeof Schema_String.Type;
};

export const GetPlaybackConfigurationRequest =
  DeletePlaybackConfigurationRequest;

export type GetPlaybackConfigurationRequest = {
  readonly Name: typeof Schema_String.Type;
};

export const GetPrefetchScheduleRequest = DeletePrefetchScheduleRequest;

export type GetPrefetchScheduleRequest = {
  readonly Name: typeof Schema_String.Type;
  readonly PlaybackConfigurationName: typeof Schema_String.Type;
};

export const ListAlertsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    ResourceArn: Schema_String,
  }),
);

export type ListAlertsRequest = {
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
  readonly ResourceArn: typeof Schema_String.Type;
};

export const ListChannelsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListChannelsRequest = {
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListFunctionsRequest = ListChannelsRequest;

export type ListFunctionsRequest = {
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListLiveSourcesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    SourceLocationName: Schema_String,
  }),
);

export type ListLiveSourcesRequest = {
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
  readonly SourceLocationName: typeof Schema_String.Type;
};

export const ListPlaybackConfigurationsRequest = ListChannelsRequest;

export type ListPlaybackConfigurationsRequest = {
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListSourceLocationsRequest = ListChannelsRequest;

export type ListSourceLocationsRequest = {
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String,
  }),
);

export type ListTagsForResourceRequest = {
  readonly ResourceArn: typeof Schema_String.Type;
};

export const BadRequestException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type BadRequestException = {
  readonly Message?: typeof Schema_String.Type;
};

export const ListVodSourcesRequest = ListLiveSourcesRequest;

export type ListVodSourcesRequest = {
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
  readonly SourceLocationName: typeof Schema_String.Type;
};

export const PutChannelPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ChannelName: Schema_String,
    Policy: Schema_String,
  }),
);

export type PutChannelPolicyRequest = {
  readonly ChannelName: typeof Schema_String.Type;
  readonly Policy: typeof Schema_String.Type;
};

export const StartChannelRequest = DeleteChannelRequest;

export type StartChannelRequest = {
  readonly ChannelName: typeof Schema_String.Type;
};

export const StopChannelRequest = DeleteChannelRequest;

export type StopChannelRequest = {
  readonly ChannelName: typeof Schema_String.Type;
};

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String,
    TagKeys: Schema_Array(Schema_String),
  }),
);

export type UntagResourceRequest = {
  readonly ResourceArn: typeof Schema_String.Type;
  readonly TagKeys: ReadonlyArray<typeof Schema_String.Type>;
};

export const LogType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LogType" }),
);

export type LogType = typeof Schema_String.Type;

export const LoggingStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LoggingStrategy" }),
);

export type LoggingStrategy = typeof Schema_String.Type;

export const SlateSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SourceLocationName: optionalKey(optionalRestJsonMember(Schema_String)),
    VodSourceName: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "SlateSource" }),
);

export type SlateSource = {
  readonly SourceLocationName?: typeof Schema_String.Type;
  readonly VodSourceName?: typeof Schema_String.Type;
};

export const PlaybackMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PlaybackMode" }),
);

export type PlaybackMode = typeof Schema_String.Type;

export const __mapOf__string = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "__mapOf__string",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type __mapOf__string = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const Tier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Tier" }),
);

export type Tier = typeof Schema_String.Type;

export const TimeShiftConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MaxTimeDelaySeconds: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "TimeShiftConfiguration" }),
);

export type TimeShiftConfiguration = {
  readonly MaxTimeDelaySeconds: typeof Schema_Number.Type;
};

export const ChannelState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ChannelState" }),
);

export type ChannelState = typeof Schema_String.Type;

export const PrefetchScheduleType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PrefetchScheduleType" }),
);

export type PrefetchScheduleType = typeof Schema_String.Type;

export const ClipRange = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EndOffsetMillis: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    StartOffsetMillis: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "ClipRange" }),
);

export type ClipRange = {
  readonly EndOffsetMillis?: typeof Schema_Number.Type;
  readonly StartOffsetMillis?: typeof Schema_Number.Type;
};

export const DefaultSegmentDeliveryConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      BaseUrl: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "DefaultSegmentDeliveryConfiguration" }),
  );

export type DefaultSegmentDeliveryConfiguration = {
  readonly BaseUrl?: typeof Schema_String.Type;
};

export const HttpConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BaseUrl: Schema_String,
  }).annotate({ identifier: "HttpConfiguration" }),
);

export type HttpConfiguration = {
  readonly BaseUrl: typeof Schema_String.Type;
};

export const SegmentDeliveryConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      BaseUrl: optionalKey(optionalRestJsonMember(Schema_String)),
      Name: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "SegmentDeliveryConfiguration" }),
);

export type SegmentDeliveryConfiguration = {
  readonly BaseUrl?: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
};

export const AdBreakOpportunity = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    OffsetMillis: Schema_Number.annotate({ default: 0 }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "AdBreakOpportunity" }),
);

export type AdBreakOpportunity = {
  readonly OffsetMillis: typeof Schema_Number.Type;
};

export const FunctionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FunctionType" }),
);

export type FunctionType = typeof Schema_String.Type;

export const Bumper = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EndUrl: optionalKey(optionalRestJsonMember(Schema_String)),
    StartUrl: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Bumper" }),
);

export type Bumper = {
  readonly EndUrl?: typeof Schema_String.Type;
  readonly StartUrl?: typeof Schema_String.Type;
};

export const CdnConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AdSegmentUrlPrefix: optionalKey(optionalRestJsonMember(Schema_String)),
    ContentSegmentUrlPrefix: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "CdnConfiguration" }),
);

export type CdnConfiguration = {
  readonly AdSegmentUrlPrefix?: typeof Schema_String.Type;
  readonly ContentSegmentUrlPrefix?: typeof Schema_String.Type;
};

export const HlsConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ManifestEndpointPrefix: optionalKey(optionalRestJsonMember(Schema_String)),
    DualStackManifestEndpointPrefix: optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }).annotate({ identifier: "HlsConfiguration" }),
);

export type HlsConfiguration = {
  readonly ManifestEndpointPrefix?: typeof Schema_String.Type;
  readonly DualStackManifestEndpointPrefix?: typeof Schema_String.Type;
};

export const InsertionMode: Codec<InsertionMode> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "InsertionMode" }),
  );

export type InsertionMode = typeof Schema_String.Type;

export const FunctionMapping = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "FunctionMapping",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type FunctionMapping = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const AdsPersonalizationTimeouts = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AdsRequestTimeoutMilliseconds: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    LiveMaximumAdsPersonalizationTimeMilliseconds: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    VodMaximumAdsPersonalizationTimeMilliseconds: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    PrefetchAdsRequestTimeoutMilliseconds: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    PrefetchMaximumAdsPersonalizationTimeMilliseconds: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "AdsPersonalizationTimeouts" }),
);

export type AdsPersonalizationTimeouts = {
  readonly AdsRequestTimeoutMilliseconds?: typeof Schema_Number.Type;
  readonly LiveMaximumAdsPersonalizationTimeMilliseconds?: typeof Schema_Number.Type;
  readonly VodMaximumAdsPersonalizationTimeMilliseconds?: typeof Schema_Number.Type;
  readonly PrefetchAdsRequestTimeoutMilliseconds?: typeof Schema_Number.Type;
  readonly PrefetchMaximumAdsPersonalizationTimeMilliseconds?: typeof Schema_Number.Type;
};

export const AdsPersonalizationConcurrency = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      MaxConcurrentAdsRequests: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      EnableVodVastParallelization: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }).annotate({ identifier: "AdsPersonalizationConcurrency" }),
);

export type AdsPersonalizationConcurrency = {
  readonly MaxConcurrentAdsRequests?: typeof Schema_Number.Type;
  readonly EnableVodVastParallelization?: typeof Schema_Boolean.Type;
};

export const ListPrefetchScheduleType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ListPrefetchScheduleType" }),
);

export type ListPrefetchScheduleType = typeof Schema_String.Type;

export const AdsInteractionPublishOptInEventType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "AdsInteractionPublishOptInEventType",
    }),
  );

export type AdsInteractionPublishOptInEventType = typeof Schema_String.Type;

export const AdsInteractionExcludeEventType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "AdsInteractionExcludeEventType" }),
);

export type AdsInteractionExcludeEventType = typeof Schema_String.Type;

export const ManifestServicePublishOptInEventType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "ManifestServicePublishOptInEventType",
    }),
  );

export type ManifestServicePublishOptInEventType = typeof Schema_String.Type;

export const ManifestServiceExcludeEventType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "ManifestServiceExcludeEventType" }),
);

export type ManifestServiceExcludeEventType = typeof Schema_String.Type;

export const DashPlaylistSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ManifestWindowSeconds: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    MinBufferTimeSeconds: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    MinUpdatePeriodSeconds: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    SuggestedPresentationDelaySeconds: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "DashPlaylistSettings" }),
);

export type DashPlaylistSettings = {
  readonly ManifestWindowSeconds?: typeof Schema_Number.Type;
  readonly MinBufferTimeSeconds?: typeof Schema_Number.Type;
  readonly MinUpdatePeriodSeconds?: typeof Schema_Number.Type;
  readonly SuggestedPresentationDelaySeconds?: typeof Schema_Number.Type;
};

export const Type = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Type" }),
);

export type Type = typeof Schema_String.Type;

export const TrafficShapingType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TrafficShapingType" }),
);

export type TrafficShapingType = typeof Schema_String.Type;

export const TrafficShapingRetrievalWindow = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      RetrievalWindowDurationSeconds: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "TrafficShapingRetrievalWindow" }),
);

export type TrafficShapingRetrievalWindow = {
  readonly RetrievalWindowDurationSeconds?: typeof Schema_Number.Type;
};

export const TrafficShapingTpsConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PeakTps: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      PeakConcurrentUsers: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "TrafficShapingTpsConfiguration" }),
);

export type TrafficShapingTpsConfiguration = {
  readonly PeakTps?: typeof Schema_Number.Type;
  readonly PeakConcurrentUsers?: typeof Schema_Number.Type;
};

export const MessageType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MessageType" }),
);

export type MessageType = typeof Schema_String.Type;

export const SpliceInsertMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AvailNum: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    AvailsExpected: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    SpliceEventId: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    UniqueProgramId: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "SpliceInsertMessage" }),
);

export type SpliceInsertMessage = {
  readonly AvailNum?: typeof Schema_Number.Type;
  readonly AvailsExpected?: typeof Schema_Number.Type;
  readonly SpliceEventId?: typeof Schema_Number.Type;
  readonly UniqueProgramId?: typeof Schema_Number.Type;
};

export const KeyValuePair = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: Schema_String,
    Value: Schema_String,
  }).annotate({ identifier: "KeyValuePair" }),
);

export type KeyValuePair = {
  readonly Key: typeof Schema_String.Type;
  readonly Value: typeof Schema_String.Type;
};

export const ProgramStartEndMarkers = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SegmentationUpidType: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(17).annotate({
        expected: "a value less than or equal to 17",
      }),
    ),
    SegmentationUpid: Schema_String.check(isMaxCodePoints(255)),
  }).annotate({ identifier: "ProgramStartEndMarkers" }),
);

export type ProgramStartEndMarkers = {
  readonly SegmentationUpidType: typeof Schema_Number.Type;
  readonly SegmentationUpid: typeof Schema_String.Type;
};

export const AccessType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AccessType" }),
);

export type AccessType = typeof Schema_String.Type;

export const SecretsManagerAccessTokenConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      HeaderName: optionalKey(optionalRestJsonMember(Schema_String)),
      SecretArn: optionalKey(optionalRestJsonMember(Schema_String)),
      SecretStringKey: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "SecretsManagerAccessTokenConfiguration" }),
  );

export type SecretsManagerAccessTokenConfiguration = {
  readonly HeaderName?: typeof Schema_String.Type;
  readonly SecretArn?: typeof Schema_String.Type;
  readonly SecretStringKey?: typeof Schema_String.Type;
};

export const ScheduleAdBreak = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ApproximateDurationSeconds: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    ApproximateStartTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    SourceLocationName: optionalKey(optionalRestJsonMember(Schema_String)),
    VodSourceName: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ScheduleAdBreak" }),
);

export type ScheduleAdBreak = {
  readonly ApproximateDurationSeconds?: typeof Schema_Number.Type;
  readonly ApproximateStartTime?: typeof Schema_Number.Type;
  readonly SourceLocationName?: typeof Schema_String.Type;
  readonly VodSourceName?: typeof Schema_String.Type;
};

export const ScheduleEntryType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ScheduleEntryType" }),
);

export type ScheduleEntryType = typeof Schema_String.Type;

export const RuntimeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RuntimeType" }),
);

export type RuntimeType = typeof Schema_String.Type;

export const MethodType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MethodType" }),
);

export type MethodType = typeof Schema_String.Type;

export const HttpRequestCacheConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TtlMinimumSeconds: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
      TtlMaximumSeconds: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
      Key: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "HttpRequestCacheConfiguration" }),
);

export type HttpRequestCacheConfiguration = {
  readonly TtlMinimumSeconds: typeof Schema_Number.Type;
  readonly TtlMaximumSeconds: typeof Schema_Number.Type;
  readonly Key?: typeof Schema_String.Type;
};

export const FunctionRef = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RunCondition: optionalKey(optionalRestJsonMember(Schema_String)),
    FunctionId: optionalKey(optionalRestJsonMember(Schema_String)),
    Alias: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "FunctionRef" }),
);

export type FunctionRef = {
  readonly RunCondition?: typeof Schema_String.Type;
  readonly FunctionId?: typeof Schema_String.Type;
  readonly Alias?: typeof Schema_String.Type;
};

export const HlsTagName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HlsTagName" }),
);

export type HlsTagName = typeof Schema_String.Type;

export const DashNodeFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DashNodeFilter" }),
);

export type DashNodeFilter = typeof Schema_String.Type;

export const Mode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Mode" }),
);

export type Mode = typeof Schema_String.Type;

export const FillPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FillPolicy" }),
);

export type FillPolicy = typeof Schema_String.Type;

export const OriginManifestType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OriginManifestType" }),
);

export type OriginManifestType = typeof Schema_String.Type;

export const AdMarkerPassthrough = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Enabled: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "AdMarkerPassthrough" }),
);

export type AdMarkerPassthrough = {
  readonly Enabled?: typeof Schema_Boolean.Type;
};

export const StreamingMediaFileConditioning = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "StreamingMediaFileConditioning" }),
);

export type StreamingMediaFileConditioning = typeof Schema_String.Type;

export const ApsRegion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ApsRegion" }),
);

export type ApsRegion = typeof Schema_String.Type;

export const AlertCategory = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AlertCategory" }),
);

export type AlertCategory = typeof Schema_String.Type;

export const UpdateProgramTransition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ScheduledStartTimeMillis: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    DurationMillis: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "UpdateProgramTransition" }),
);

export type UpdateProgramTransition = {
  readonly ScheduledStartTimeMillis?: typeof Schema_Number.Type;
  readonly DurationMillis?: typeof Schema_Number.Type;
};

export const AdMarkupType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AdMarkupType" }),
);

export type AdMarkupType = typeof Schema_String.Type;

export const Operator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Operator" }),
);

export type Operator = typeof Schema_String.Type;

export const SegmentationDescriptor = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SegmentationEventId: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    SegmentationUpidType: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    SegmentationUpid: optionalKey(optionalRestJsonMember(Schema_String)),
    SegmentationTypeId: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    SegmentNum: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    SegmentsExpected: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    SubSegmentNum: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    SubSegmentsExpected: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "SegmentationDescriptor" }),
);

export type SegmentationDescriptor = {
  readonly SegmentationEventId?: typeof Schema_Number.Type;
  readonly SegmentationUpidType?: typeof Schema_Number.Type;
  readonly SegmentationUpid?: typeof Schema_String.Type;
  readonly SegmentationTypeId?: typeof Schema_Number.Type;
  readonly SegmentNum?: typeof Schema_Number.Type;
  readonly SegmentsExpected?: typeof Schema_Number.Type;
  readonly SubSegmentNum?: typeof Schema_Number.Type;
  readonly SubSegmentsExpected?: typeof Schema_Number.Type;
};

export const RelativePosition = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RelativePosition" }),
);

export type RelativePosition = typeof Schema_String.Type;

export const Method = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Method" }),
);

export type Method = typeof Schema_String.Type;

export const StringMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "StringMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type StringMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const CompressionMethod = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CompressionMethod" }),
);

export type CompressionMethod = typeof Schema_String.Type;

export const AdSequencingMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AdSequencingMode" }),
);

export type AdSequencingMode = typeof Schema_String.Type;

export const ClientSideBeaconingMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ClientSideBeaconingMode" }),
);

export type ClientSideBeaconingMode = typeof Schema_String.Type;

export const BeaconEventType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BeaconEventType" }),
);

export type BeaconEventType = typeof Schema_String.Type;

export const PreRollAdSequencingMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PreRollAdSequencingMode" }),
);

export type PreRollAdSequencingMode = typeof Schema_String.Type;

export const ConfigureLogsForChannelRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ChannelName: Schema_String,
      LogTypes: Schema_Array(LogType),
    }),
);

export type ConfigureLogsForChannelRequest = {
  readonly ChannelName: typeof Schema_String.Type;
  readonly LogTypes: ReadonlyArray<LogType>;
};

export const ConfigureLogsForChannelResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ChannelName: optionalKey(optionalRestJsonMember(Schema_String)),
      LogTypes: optionalKey(optionalRestJsonMember(Schema_Array(LogType))),
    }),
  );

export type ConfigureLogsForChannelResponseContent = {
  readonly ChannelName?: typeof Schema_String.Type;
  readonly LogTypes?: ReadonlyArray<LogType>;
};

export const LogConfigurationForChannel = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LogTypes: optionalKey(optionalRestJsonMember(Schema_Array(LogType))),
  }).annotate({ identifier: "LogConfigurationForChannel" }),
);

export type LogConfigurationForChannel = {
  readonly LogTypes?: ReadonlyArray<LogType>;
};

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      tags: optionalKey(optionalRestJsonMember(__mapOf__string)),
    }),
  );

export type ListTagsForResourceResponseContent = {
  readonly tags?: __mapOf__string;
};

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String,
    tags: __mapOf__string,
  }),
);

export type TagResourceRequest = {
  readonly ResourceArn: typeof Schema_String.Type;
  readonly tags: __mapOf__string;
};

export const ConfigurationAliasesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, __mapOf__string).check(
      isPropertyNames(Schema_String).annotate({
        identifier: "ConfigurationAliasesResponse",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type ConfigurationAliasesResponse = Readonly<
  Record<typeof Schema_String.Type, __mapOf__string>
>;

export const ConfigurationAliasesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, __mapOf__string).check(
      isPropertyNames(Schema_String).annotate({
        identifier: "ConfigurationAliasesRequest",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type ConfigurationAliasesRequest = Readonly<
  Record<typeof Schema_String.Type, __mapOf__string>
>;

export const ListPrefetchSchedulesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      PlaybackConfigurationName: Schema_String,
      ScheduleType: optionalKey(
        optionalRestJsonMember(ListPrefetchScheduleType),
      ),
      StreamId: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListPrefetchSchedulesRequest = {
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
  readonly PlaybackConfigurationName: typeof Schema_String.Type;
  readonly ScheduleType?: ListPrefetchScheduleType;
  readonly StreamId?: typeof Schema_String.Type;
};

export const AdsInteractionLog = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PublishOptInEventTypes: optionalKey(
      optionalRestJsonMember(Schema_Array(AdsInteractionPublishOptInEventType)),
    ),
    ExcludeEventTypes: optionalKey(
      optionalRestJsonMember(Schema_Array(AdsInteractionExcludeEventType)),
    ),
  }).annotate({ identifier: "AdsInteractionLog" }),
);

export type AdsInteractionLog = {
  readonly PublishOptInEventTypes?: ReadonlyArray<AdsInteractionPublishOptInEventType>;
  readonly ExcludeEventTypes?: ReadonlyArray<AdsInteractionExcludeEventType>;
};

export const ManifestServiceInteractionLog = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PublishOptInEventTypes: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ManifestServicePublishOptInEventType),
        ),
      ),
      ExcludeEventTypes: optionalKey(
        optionalRestJsonMember(Schema_Array(ManifestServiceExcludeEventType)),
      ),
    }).annotate({ identifier: "ManifestServiceInteractionLog" }),
);

export type ManifestServiceInteractionLog = {
  readonly PublishOptInEventTypes?: ReadonlyArray<ManifestServicePublishOptInEventType>;
  readonly ExcludeEventTypes?: ReadonlyArray<ManifestServiceExcludeEventType>;
};

export const HttpPackageConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Path: Schema_String,
    SourceGroup: Schema_String,
    Type: Type,
  }).annotate({ identifier: "HttpPackageConfiguration" }),
);

export type HttpPackageConfiguration = {
  readonly Path: typeof Schema_String.Type;
  readonly SourceGroup: typeof Schema_String.Type;
  readonly Type: Type;
};

export const PrefetchRetrieval = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DynamicVariables: optionalKey(optionalRestJsonMember(__mapOf__string)),
    EndTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    StartTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    TrafficShapingType: optionalKey(optionalRestJsonMember(TrafficShapingType)),
    TrafficShapingRetrievalWindow: optionalKey(
      optionalRestJsonMember(TrafficShapingRetrievalWindow),
    ),
    TrafficShapingTpsConfiguration: optionalKey(
      optionalRestJsonMember(TrafficShapingTpsConfiguration),
    ),
  }).annotate({ identifier: "PrefetchRetrieval" }),
);

export type PrefetchRetrieval = {
  readonly DynamicVariables?: __mapOf__string;
  readonly EndTime: typeof Schema_Number.Type;
  readonly StartTime?: typeof Schema_Number.Type;
  readonly TrafficShapingType?: TrafficShapingType;
  readonly TrafficShapingRetrievalWindow?: TrafficShapingRetrievalWindow;
  readonly TrafficShapingTpsConfiguration?: TrafficShapingTpsConfiguration;
};

export const RecurringRetrieval = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DynamicVariables: optionalKey(optionalRestJsonMember(__mapOf__string)),
    DelayAfterAvailEndSeconds: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    TrafficShapingType: optionalKey(optionalRestJsonMember(TrafficShapingType)),
    TrafficShapingRetrievalWindow: optionalKey(
      optionalRestJsonMember(TrafficShapingRetrievalWindow),
    ),
    TrafficShapingTpsConfiguration: optionalKey(
      optionalRestJsonMember(TrafficShapingTpsConfiguration),
    ),
  }).annotate({ identifier: "RecurringRetrieval" }),
);

export type RecurringRetrieval = {
  readonly DynamicVariables?: __mapOf__string;
  readonly DelayAfterAvailEndSeconds?: typeof Schema_Number.Type;
  readonly TrafficShapingType?: TrafficShapingType;
  readonly TrafficShapingRetrievalWindow?: TrafficShapingRetrievalWindow;
  readonly TrafficShapingTpsConfiguration?: TrafficShapingTpsConfiguration;
};

export const Scte35Markers = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ProgramStartEndMarkers: optionalKey(
      optionalRestJsonMember(ProgramStartEndMarkers),
    ),
  }).annotate({ identifier: "Scte35Markers" }),
);

export type Scte35Markers = {
  readonly ProgramStartEndMarkers?: ProgramStartEndMarkers;
};

export const AccessConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccessType: optionalKey(optionalRestJsonMember(AccessType)),
    SecretsManagerAccessTokenConfiguration: optionalKey(
      optionalRestJsonMember(SecretsManagerAccessTokenConfiguration),
    ),
  }).annotate({ identifier: "AccessConfiguration" }),
);

export type AccessConfiguration = {
  readonly AccessType?: AccessType;
  readonly SecretsManagerAccessTokenConfiguration?: SecretsManagerAccessTokenConfiguration;
};

export const CustomOutputConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Runtime: RuntimeType,
    Output: optionalKey(optionalRestJsonMember(__mapOf__string)),
  }).annotate({ identifier: "CustomOutputConfiguration" }),
);

export type CustomOutputConfiguration = {
  readonly Runtime: RuntimeType;
  readonly Output?: __mapOf__string;
};

export const HttpRequestConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Runtime: RuntimeType,
    Output: optionalKey(optionalRestJsonMember(__mapOf__string)),
    MethodType: MethodType,
    RequestTimeoutMilliseconds: Schema_Number.check(Schema_isFinite()),
    Url: Schema_String,
    Body: optionalKey(optionalRestJsonMember(Schema_String)),
    Headers: optionalKey(optionalRestJsonMember(__mapOf__string)),
    Cache: optionalKey(optionalRestJsonMember(HttpRequestCacheConfiguration)),
  }).annotate({ identifier: "HttpRequestConfiguration" }),
);

export type HttpRequestConfiguration = {
  readonly Runtime: RuntimeType;
  readonly Output?: __mapOf__string;
  readonly MethodType: MethodType;
  readonly RequestTimeoutMilliseconds: typeof Schema_Number.Type;
  readonly Url: typeof Schema_String.Type;
  readonly Body?: typeof Schema_String.Type;
  readonly Headers?: __mapOf__string;
  readonly Cache?: HttpRequestCacheConfiguration;
};

export const AwsServiceRequestConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Runtime: RuntimeType,
      Output: optionalKey(optionalRestJsonMember(__mapOf__string)),
      MethodType: MethodType,
      RequestTimeoutMilliseconds: Schema_Number.check(Schema_isFinite()),
      Url: Schema_String,
      Body: optionalKey(optionalRestJsonMember(Schema_String)),
      Headers: optionalKey(optionalRestJsonMember(__mapOf__string)),
      Cache: optionalKey(optionalRestJsonMember(HttpRequestCacheConfiguration)),
      TargetService: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(63),
        schemaPattern,
      ),
      TargetRegion: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    }).annotate({ identifier: "AwsServiceRequestConfiguration" }),
);

export type AwsServiceRequestConfiguration = {
  readonly Runtime: RuntimeType;
  readonly Output?: __mapOf__string;
  readonly MethodType: MethodType;
  readonly RequestTimeoutMilliseconds: typeof Schema_Number.Type;
  readonly Url: typeof Schema_String.Type;
  readonly Body?: typeof Schema_String.Type;
  readonly Headers?: __mapOf__string;
  readonly Cache?: HttpRequestCacheConfiguration;
  readonly TargetService: typeof Schema_String.Type;
  readonly TargetRegion: typeof Schema_String.Type;
};

export const VastRequestConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Runtime: RuntimeType,
    Output: optionalKey(optionalRestJsonMember(__mapOf__string)),
    MethodType: MethodType,
    RequestTimeoutMilliseconds: Schema_Number.check(Schema_isFinite()),
    Url: Schema_String,
    Body: optionalKey(optionalRestJsonMember(Schema_String)),
    Headers: optionalKey(optionalRestJsonMember(__mapOf__string)),
    Cache: optionalKey(optionalRestJsonMember(HttpRequestCacheConfiguration)),
  }).annotate({ identifier: "VastRequestConfiguration" }),
);

export type VastRequestConfiguration = {
  readonly Runtime: RuntimeType;
  readonly Output?: __mapOf__string;
  readonly MethodType: MethodType;
  readonly RequestTimeoutMilliseconds: typeof Schema_Number.Type;
  readonly Url: typeof Schema_String.Type;
  readonly Body?: typeof Schema_String.Type;
  readonly Headers?: __mapOf__string;
  readonly Cache?: HttpRequestCacheConfiguration;
};

export const ConcurrentExecutorConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Runtime: RuntimeType,
      Output: __mapOf__string,
      FunctionList: Schema_Array(FunctionRef),
      TimeoutMilliseconds: Schema_Number.check(Schema_isFinite()),
      MaxConcurrency: Schema_Number.check(Schema_isFinite()),
    }).annotate({ identifier: "ConcurrentExecutorConfiguration" }),
);

export type ConcurrentExecutorConfiguration = {
  readonly Runtime: RuntimeType;
  readonly Output: __mapOf__string;
  readonly FunctionList: ReadonlyArray<FunctionRef>;
  readonly TimeoutMilliseconds: typeof Schema_Number.Type;
  readonly MaxConcurrency: typeof Schema_Number.Type;
};

export const SequentialExecutorConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Runtime: RuntimeType,
      Output: optionalKey(optionalRestJsonMember(__mapOf__string)),
      FunctionList: Schema_Array(FunctionRef),
      TimeoutMilliseconds: Schema_Number.check(Schema_isFinite()),
    }).annotate({ identifier: "SequentialExecutorConfiguration" }),
);

export type SequentialExecutorConfiguration = {
  readonly Runtime: RuntimeType;
  readonly Output?: __mapOf__string;
  readonly FunctionList: ReadonlyArray<FunctionRef>;
  readonly TimeoutMilliseconds: typeof Schema_Number.Type;
};

export const HlsTagProcessorConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Runtime: RuntimeType,
      Output: optionalKey(optionalRestJsonMember(__mapOf__string)),
      TagFilter: Schema_Array(HlsTagName).check(isMinLength(1)),
      RunCondition: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "HlsTagProcessorConfiguration" }),
);

export type HlsTagProcessorConfiguration = {
  readonly Runtime: RuntimeType;
  readonly Output?: __mapOf__string;
  readonly TagFilter: ReadonlyArray<HlsTagName>;
  readonly RunCondition?: typeof Schema_String.Type;
};

export const DashNodeProcessorConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Runtime: RuntimeType,
      Output: optionalKey(optionalRestJsonMember(__mapOf__string)),
      NodeFilter: Schema_Array(DashNodeFilter).check(isMinLength(1)),
      RunCondition: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "DashNodeProcessorConfiguration" }),
);

export type DashNodeProcessorConfiguration = {
  readonly Runtime: RuntimeType;
  readonly Output?: __mapOf__string;
  readonly NodeFilter: ReadonlyArray<DashNodeFilter>;
  readonly RunCondition?: typeof Schema_String.Type;
};

export const AvailSuppression = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Mode: optionalKey(optionalRestJsonMember(Mode)),
    Value: optionalKey(optionalRestJsonMember(Schema_String)),
    FillPolicy: optionalKey(optionalRestJsonMember(FillPolicy)),
  }).annotate({ identifier: "AvailSuppression" }),
);

export type AvailSuppression = {
  readonly Mode?: Mode;
  readonly Value?: typeof Schema_String.Type;
  readonly FillPolicy?: FillPolicy;
};

export const DashConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ManifestEndpointPrefix: optionalKey(optionalRestJsonMember(Schema_String)),
    DualStackManifestEndpointPrefix: optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    MpdLocation: optionalKey(optionalRestJsonMember(Schema_String)),
    OriginManifestType: optionalKey(optionalRestJsonMember(OriginManifestType)),
  }).annotate({ identifier: "DashConfiguration" }),
);

export type DashConfiguration = {
  readonly ManifestEndpointPrefix?: typeof Schema_String.Type;
  readonly DualStackManifestEndpointPrefix?: typeof Schema_String.Type;
  readonly MpdLocation?: typeof Schema_String.Type;
  readonly OriginManifestType?: OriginManifestType;
};

export const DashConfigurationForPut = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MpdLocation: optionalKey(optionalRestJsonMember(Schema_String)),
    OriginManifestType: optionalKey(optionalRestJsonMember(OriginManifestType)),
  }).annotate({ identifier: "DashConfigurationForPut" }),
);

export type DashConfigurationForPut = {
  readonly MpdLocation?: typeof Schema_String.Type;
  readonly OriginManifestType?: OriginManifestType;
};

export const ManifestProcessingRules = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AdMarkerPassthrough: optionalKey(
      optionalRestJsonMember(AdMarkerPassthrough),
    ),
  }).annotate({ identifier: "ManifestProcessingRules" }),
);

export type ManifestProcessingRules = {
  readonly AdMarkerPassthrough?: AdMarkerPassthrough;
};

export const AdConditioningConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      StreamingMediaFileConditioning: StreamingMediaFileConditioning,
    }).annotate({ identifier: "AdConditioningConfiguration" }),
);

export type AdConditioningConfiguration = {
  readonly StreamingMediaFileConditioning: StreamingMediaFileConditioning;
};

export const YieldOptimizationConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      MinimumUnfilledDuration: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(6).annotate({
          expected: "a value greater than or equal to 6",
        }),
        isLessThanOrEqualTo(3600).annotate({
          expected: "a value less than or equal to 3600",
        }),
      ),
      PublisherId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(36),
        schemaPattern,
      ),
      Region: ApsRegion,
      OpenRtbTemplate: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(102400),
      ),
    }).annotate({ identifier: "YieldOptimizationConfiguration" }),
);

export type YieldOptimizationConfiguration = {
  readonly MinimumUnfilledDuration: typeof Schema_Number.Type;
  readonly PublisherId: typeof Schema_String.Type;
  readonly Region: ApsRegion;
  readonly OpenRtbTemplate: typeof Schema_String.Type;
};

export const Alert = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AlertCode: Schema_String,
    AlertMessage: Schema_String,
    LastModifiedTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    RelatedResourceArns: Schema_Array(Schema_String),
    ResourceArn: Schema_String,
    Category: optionalKey(optionalRestJsonMember(AlertCategory)),
  }).annotate({ identifier: "Alert" }),
);

export type Alert = {
  readonly AlertCode: typeof Schema_String.Type;
  readonly AlertMessage: typeof Schema_String.Type;
  readonly LastModifiedTime: typeof Schema_Number.Type;
  readonly RelatedResourceArns: ReadonlyArray<typeof Schema_String.Type>;
  readonly ResourceArn: typeof Schema_String.Type;
  readonly Category?: AlertCategory;
};

export const UpdateProgramScheduleConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Transition: optionalKey(optionalRestJsonMember(UpdateProgramTransition)),
      ClipRange: optionalKey(optionalRestJsonMember(ClipRange)),
    }).annotate({ identifier: "UpdateProgramScheduleConfiguration" }),
  );

export type UpdateProgramScheduleConfiguration = {
  readonly Transition?: UpdateProgramTransition;
  readonly ClipRange?: ClipRange;
};

export const HlsPlaylistSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ManifestWindowSeconds: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    AdMarkupType: optionalKey(
      optionalRestJsonMember(Schema_Array(AdMarkupType)),
    ),
  }).annotate({ identifier: "HlsPlaylistSettings" }),
);

export type HlsPlaylistSettings = {
  readonly ManifestWindowSeconds?: typeof Schema_Number.Type;
  readonly AdMarkupType?: ReadonlyArray<AdMarkupType>;
};

export const AvailMatchingCriteria = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DynamicVariable: Schema_String,
    Operator: Operator,
  }).annotate({ identifier: "AvailMatchingCriteria" }),
);

export type AvailMatchingCriteria = {
  readonly DynamicVariable: typeof Schema_String.Type;
  readonly Operator: Operator;
};

export const TimeSignalMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SegmentationDescriptors: optionalKey(
      optionalRestJsonMember(Schema_Array(SegmentationDescriptor)),
    ),
  }).annotate({ identifier: "TimeSignalMessage" }),
);

export type TimeSignalMessage = {
  readonly SegmentationDescriptors?: ReadonlyArray<SegmentationDescriptor>;
};

export const Transition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DurationMillis: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    RelativePosition: RelativePosition,
    RelativeProgram: optionalKey(optionalRestJsonMember(Schema_String)),
    ScheduledStartTimeMillis: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Type: Schema_String,
  }).annotate({ identifier: "Transition" }),
);

export type Transition = {
  readonly DurationMillis?: typeof Schema_Number.Type;
  readonly RelativePosition: RelativePosition;
  readonly RelativeProgram?: typeof Schema_String.Type;
  readonly ScheduledStartTimeMillis?: typeof Schema_Number.Type;
  readonly Type: typeof Schema_String.Type;
};

export const HttpRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Method: optionalKey(optionalRestJsonMember(Method)),
    Body: optionalKey(optionalRestJsonMember(Schema_String)),
    Headers: optionalKey(optionalRestJsonMember(StringMap)),
    CompressRequest: optionalKey(optionalRestJsonMember(CompressionMethod)),
  }).annotate({ identifier: "HttpRequest" }),
);

export type HttpRequest = {
  readonly Method?: Method;
  readonly Body?: typeof Schema_String.Type;
  readonly Headers?: StringMap;
  readonly CompressRequest?: CompressionMethod;
};

export const VastResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AdSequencingMode: optionalKey(optionalRestJsonMember(AdSequencingMode)),
  }).annotate({ identifier: "VastResponse" }),
);

export type VastResponse = {
  readonly AdSequencingMode?: AdSequencingMode;
};

export const ClientSideBeaconingConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ReportingMode: ClientSideBeaconingMode,
      AdditionalEventTypes: optionalKey(
        optionalRestJsonMember(Schema_Array(BeaconEventType)),
      ),
    }).annotate({ identifier: "ClientSideBeaconingConfiguration" }),
  );

export type ClientSideBeaconingConfiguration = {
  readonly ReportingMode: ClientSideBeaconingMode;
  readonly AdditionalEventTypes?: ReadonlyArray<BeaconEventType>;
};

export const PreRollVastResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AdSequencingMode: optionalKey(
      optionalRestJsonMember(PreRollAdSequencingMode),
    ),
  }).annotate({ identifier: "PreRollVastResponse" }),
);

export type PreRollVastResponse = {
  readonly AdSequencingMode?: PreRollAdSequencingMode;
};

export const ConfigureLogsForPlaybackConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PercentEnabled: Schema_Number.annotate({ default: 0 }).check(
        Schema_isFinite(),
      ),
      PlaybackConfigurationName: Schema_String,
      EnabledLoggingStrategies: optionalKey(
        optionalRestJsonMember(Schema_Array(LoggingStrategy)),
      ),
      AdsInteractionLog: optionalKey(optionalRestJsonMember(AdsInteractionLog)),
      ManifestServiceInteractionLog: optionalKey(
        optionalRestJsonMember(ManifestServiceInteractionLog),
      ),
    }),
  );

export type ConfigureLogsForPlaybackConfigurationRequest = {
  readonly PercentEnabled: typeof Schema_Number.Type;
  readonly PlaybackConfigurationName: typeof Schema_String.Type;
  readonly EnabledLoggingStrategies?: ReadonlyArray<LoggingStrategy>;
  readonly AdsInteractionLog?: AdsInteractionLog;
  readonly ManifestServiceInteractionLog?: ManifestServiceInteractionLog;
};

export const ConfigureLogsForPlaybackConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PercentEnabled: Schema_Number.annotate({ default: 0 }).check(
        Schema_isFinite(),
      ),
      PlaybackConfigurationName: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      EnabledLoggingStrategies: optionalKey(
        optionalRestJsonMember(Schema_Array(LoggingStrategy)),
      ),
      AdsInteractionLog: optionalKey(optionalRestJsonMember(AdsInteractionLog)),
      ManifestServiceInteractionLog: optionalKey(
        optionalRestJsonMember(ManifestServiceInteractionLog),
      ),
    }),
  );

export type ConfigureLogsForPlaybackConfigurationResponseContent = {
  readonly PercentEnabled: typeof Schema_Number.Type;
  readonly PlaybackConfigurationName?: typeof Schema_String.Type;
  readonly EnabledLoggingStrategies?: ReadonlyArray<LoggingStrategy>;
  readonly AdsInteractionLog?: AdsInteractionLog;
  readonly ManifestServiceInteractionLog?: ManifestServiceInteractionLog;
};

export const LogConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PercentEnabled: Schema_Number.annotate({ default: 0 }).check(
      Schema_isFinite(),
    ),
    EnabledLoggingStrategies: Schema_Array(LoggingStrategy),
    AdsInteractionLog: optionalKey(optionalRestJsonMember(AdsInteractionLog)),
    ManifestServiceInteractionLog: optionalKey(
      optionalRestJsonMember(ManifestServiceInteractionLog),
    ),
  }).annotate({ identifier: "LogConfiguration" }),
);

export type LogConfiguration = {
  readonly PercentEnabled: typeof Schema_Number.Type;
  readonly EnabledLoggingStrategies: ReadonlyArray<LoggingStrategy>;
  readonly AdsInteractionLog?: AdsInteractionLog;
  readonly ManifestServiceInteractionLog?: ManifestServiceInteractionLog;
};

export const CreateLiveSourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    HttpPackageConfigurations: Schema_Array(HttpPackageConfiguration),
    LiveSourceName: Schema_String,
    SourceLocationName: Schema_String,
    tags: optionalKey(optionalRestJsonMember(__mapOf__string)),
  }),
);

export type CreateLiveSourceRequest = {
  readonly HttpPackageConfigurations: ReadonlyArray<HttpPackageConfiguration>;
  readonly LiveSourceName: typeof Schema_String.Type;
  readonly SourceLocationName: typeof Schema_String.Type;
  readonly tags?: __mapOf__string;
};

export const CreateLiveSourceResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Arn: optionalKey(optionalRestJsonMember(Schema_String)),
      CreationTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      HttpPackageConfigurations: optionalKey(
        optionalRestJsonMember(Schema_Array(HttpPackageConfiguration)),
      ),
      LastModifiedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LiveSourceName: optionalKey(optionalRestJsonMember(Schema_String)),
      SourceLocationName: optionalKey(optionalRestJsonMember(Schema_String)),
      tags: optionalKey(optionalRestJsonMember(__mapOf__string)),
    }),
);

export type CreateLiveSourceResponseContent = {
  readonly Arn?: typeof Schema_String.Type;
  readonly CreationTime?: typeof Schema_Number.Type;
  readonly HttpPackageConfigurations?: ReadonlyArray<HttpPackageConfiguration>;
  readonly LastModifiedTime?: typeof Schema_Number.Type;
  readonly LiveSourceName?: typeof Schema_String.Type;
  readonly SourceLocationName?: typeof Schema_String.Type;
  readonly tags?: __mapOf__string;
};

export const CreateVodSourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    HttpPackageConfigurations: Schema_Array(HttpPackageConfiguration),
    SourceLocationName: Schema_String,
    tags: optionalKey(optionalRestJsonMember(__mapOf__string)),
    VodSourceName: Schema_String,
  }),
);

export type CreateVodSourceRequest = {
  readonly HttpPackageConfigurations: ReadonlyArray<HttpPackageConfiguration>;
  readonly SourceLocationName: typeof Schema_String.Type;
  readonly tags?: __mapOf__string;
  readonly VodSourceName: typeof Schema_String.Type;
};

export const CreateVodSourceResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Arn: optionalKey(optionalRestJsonMember(Schema_String)),
      CreationTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      HttpPackageConfigurations: optionalKey(
        optionalRestJsonMember(Schema_Array(HttpPackageConfiguration)),
      ),
      LastModifiedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      SourceLocationName: optionalKey(optionalRestJsonMember(Schema_String)),
      tags: optionalKey(optionalRestJsonMember(__mapOf__string)),
      VodSourceName: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type CreateVodSourceResponseContent = {
  readonly Arn?: typeof Schema_String.Type;
  readonly CreationTime?: typeof Schema_Number.Type;
  readonly HttpPackageConfigurations?: ReadonlyArray<HttpPackageConfiguration>;
  readonly LastModifiedTime?: typeof Schema_Number.Type;
  readonly SourceLocationName?: typeof Schema_String.Type;
  readonly tags?: __mapOf__string;
  readonly VodSourceName?: typeof Schema_String.Type;
};

export const DescribeLiveSourceResponseContent =
  CreateLiveSourceResponseContent;

export type DescribeLiveSourceResponseContent = {
  readonly Arn?: typeof Schema_String.Type;
  readonly CreationTime?: typeof Schema_Number.Type;
  readonly HttpPackageConfigurations?: ReadonlyArray<HttpPackageConfiguration>;
  readonly LastModifiedTime?: typeof Schema_Number.Type;
  readonly LiveSourceName?: typeof Schema_String.Type;
  readonly SourceLocationName?: typeof Schema_String.Type;
  readonly tags?: __mapOf__string;
};

export const DescribeVodSourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AdBreakOpportunities: optionalKey(
        optionalRestJsonMember(Schema_Array(AdBreakOpportunity)),
      ),
      Arn: optionalKey(optionalRestJsonMember(Schema_String)),
      CreationTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      HttpPackageConfigurations: optionalKey(
        optionalRestJsonMember(Schema_Array(HttpPackageConfiguration)),
      ),
      LastModifiedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      SourceLocationName: optionalKey(optionalRestJsonMember(Schema_String)),
      tags: optionalKey(optionalRestJsonMember(__mapOf__string)),
      VodSourceName: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeVodSourceResponseContent = {
  readonly AdBreakOpportunities?: ReadonlyArray<AdBreakOpportunity>;
  readonly Arn?: typeof Schema_String.Type;
  readonly CreationTime?: typeof Schema_Number.Type;
  readonly HttpPackageConfigurations?: ReadonlyArray<HttpPackageConfiguration>;
  readonly LastModifiedTime?: typeof Schema_Number.Type;
  readonly SourceLocationName?: typeof Schema_String.Type;
  readonly tags?: __mapOf__string;
  readonly VodSourceName?: typeof Schema_String.Type;
};

export const UpdateLiveSourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    HttpPackageConfigurations: Schema_Array(HttpPackageConfiguration),
    LiveSourceName: Schema_String,
    SourceLocationName: Schema_String,
  }),
);

export type UpdateLiveSourceRequest = {
  readonly HttpPackageConfigurations: ReadonlyArray<HttpPackageConfiguration>;
  readonly LiveSourceName: typeof Schema_String.Type;
  readonly SourceLocationName: typeof Schema_String.Type;
};

export const UpdateLiveSourceResponseContent = CreateLiveSourceResponseContent;

export type UpdateLiveSourceResponseContent = {
  readonly Arn?: typeof Schema_String.Type;
  readonly CreationTime?: typeof Schema_Number.Type;
  readonly HttpPackageConfigurations?: ReadonlyArray<HttpPackageConfiguration>;
  readonly LastModifiedTime?: typeof Schema_Number.Type;
  readonly LiveSourceName?: typeof Schema_String.Type;
  readonly SourceLocationName?: typeof Schema_String.Type;
  readonly tags?: __mapOf__string;
};

export const UpdateVodSourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    HttpPackageConfigurations: Schema_Array(HttpPackageConfiguration),
    SourceLocationName: Schema_String,
    VodSourceName: Schema_String,
  }),
);

export type UpdateVodSourceRequest = {
  readonly HttpPackageConfigurations: ReadonlyArray<HttpPackageConfiguration>;
  readonly SourceLocationName: typeof Schema_String.Type;
  readonly VodSourceName: typeof Schema_String.Type;
};

export const UpdateVodSourceResponseContent = CreateVodSourceResponseContent;

export type UpdateVodSourceResponseContent = {
  readonly Arn?: typeof Schema_String.Type;
  readonly CreationTime?: typeof Schema_Number.Type;
  readonly HttpPackageConfigurations?: ReadonlyArray<HttpPackageConfiguration>;
  readonly LastModifiedTime?: typeof Schema_Number.Type;
  readonly SourceLocationName?: typeof Schema_String.Type;
  readonly tags?: __mapOf__string;
  readonly VodSourceName?: typeof Schema_String.Type;
};

export const LiveSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: Schema_String,
    CreationTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    HttpPackageConfigurations: Schema_Array(HttpPackageConfiguration),
    LastModifiedTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LiveSourceName: Schema_String,
    SourceLocationName: Schema_String,
    tags: optionalKey(optionalRestJsonMember(__mapOf__string)),
  }).annotate({ identifier: "LiveSource" }),
);

export type LiveSource = {
  readonly Arn: typeof Schema_String.Type;
  readonly CreationTime?: typeof Schema_Number.Type;
  readonly HttpPackageConfigurations: ReadonlyArray<HttpPackageConfiguration>;
  readonly LastModifiedTime?: typeof Schema_Number.Type;
  readonly LiveSourceName: typeof Schema_String.Type;
  readonly SourceLocationName: typeof Schema_String.Type;
  readonly tags?: __mapOf__string;
};

export const VodSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: Schema_String,
    CreationTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    HttpPackageConfigurations: Schema_Array(HttpPackageConfiguration),
    LastModifiedTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    SourceLocationName: Schema_String,
    tags: optionalKey(optionalRestJsonMember(__mapOf__string)),
    VodSourceName: Schema_String,
  }).annotate({ identifier: "VodSource" }),
);

export type VodSource = {
  readonly Arn: typeof Schema_String.Type;
  readonly CreationTime?: typeof Schema_Number.Type;
  readonly HttpPackageConfigurations: ReadonlyArray<HttpPackageConfiguration>;
  readonly LastModifiedTime?: typeof Schema_Number.Type;
  readonly SourceLocationName: typeof Schema_String.Type;
  readonly tags?: __mapOf__string;
  readonly VodSourceName: typeof Schema_String.Type;
};

export const ScheduleEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ApproximateDurationSeconds: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    ApproximateStartTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Arn: Schema_String,
    ChannelName: Schema_String,
    LiveSourceName: optionalKey(optionalRestJsonMember(Schema_String)),
    ProgramName: Schema_String,
    ScheduleAdBreaks: optionalKey(
      optionalRestJsonMember(Schema_Array(ScheduleAdBreak)),
    ),
    ScheduleEntryType: optionalKey(optionalRestJsonMember(ScheduleEntryType)),
    SourceLocationName: Schema_String,
    VodSourceName: optionalKey(optionalRestJsonMember(Schema_String)),
    Audiences: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
    Scte35Markers: optionalKey(optionalRestJsonMember(Scte35Markers)),
  }).annotate({ identifier: "ScheduleEntry" }),
);

export type ScheduleEntry = {
  readonly ApproximateDurationSeconds?: typeof Schema_Number.Type;
  readonly ApproximateStartTime?: typeof Schema_Number.Type;
  readonly Arn: typeof Schema_String.Type;
  readonly ChannelName: typeof Schema_String.Type;
  readonly LiveSourceName?: typeof Schema_String.Type;
  readonly ProgramName: typeof Schema_String.Type;
  readonly ScheduleAdBreaks?: ReadonlyArray<ScheduleAdBreak>;
  readonly ScheduleEntryType?: ScheduleEntryType;
  readonly SourceLocationName: typeof Schema_String.Type;
  readonly VodSourceName?: typeof Schema_String.Type;
  readonly Audiences?: ReadonlyArray<typeof Schema_String.Type>;
  readonly Scte35Markers?: Scte35Markers;
};

export const CreateSourceLocationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AccessConfiguration: optionalKey(
        optionalRestJsonMember(AccessConfiguration),
      ),
      DefaultSegmentDeliveryConfiguration: optionalKey(
        optionalRestJsonMember(DefaultSegmentDeliveryConfiguration),
      ),
      HttpConfiguration: HttpConfiguration,
      SegmentDeliveryConfigurations: optionalKey(
        optionalRestJsonMember(Schema_Array(SegmentDeliveryConfiguration)),
      ),
      SourceLocationName: Schema_String,
      tags: optionalKey(optionalRestJsonMember(__mapOf__string)),
    }),
);

export type CreateSourceLocationRequest = {
  readonly AccessConfiguration?: AccessConfiguration;
  readonly DefaultSegmentDeliveryConfiguration?: DefaultSegmentDeliveryConfiguration;
  readonly HttpConfiguration: HttpConfiguration;
  readonly SegmentDeliveryConfigurations?: ReadonlyArray<SegmentDeliveryConfiguration>;
  readonly SourceLocationName: typeof Schema_String.Type;
  readonly tags?: __mapOf__string;
};

export const CreateSourceLocationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AccessConfiguration: optionalKey(
        optionalRestJsonMember(AccessConfiguration),
      ),
      Arn: optionalKey(optionalRestJsonMember(Schema_String)),
      CreationTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      DefaultSegmentDeliveryConfiguration: optionalKey(
        optionalRestJsonMember(DefaultSegmentDeliveryConfiguration),
      ),
      HttpConfiguration: optionalKey(optionalRestJsonMember(HttpConfiguration)),
      LastModifiedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      SegmentDeliveryConfigurations: optionalKey(
        optionalRestJsonMember(Schema_Array(SegmentDeliveryConfiguration)),
      ),
      SourceLocationName: optionalKey(optionalRestJsonMember(Schema_String)),
      tags: optionalKey(optionalRestJsonMember(__mapOf__string)),
    }),
  );

export type CreateSourceLocationResponseContent = {
  readonly AccessConfiguration?: AccessConfiguration;
  readonly Arn?: typeof Schema_String.Type;
  readonly CreationTime?: typeof Schema_Number.Type;
  readonly DefaultSegmentDeliveryConfiguration?: DefaultSegmentDeliveryConfiguration;
  readonly HttpConfiguration?: HttpConfiguration;
  readonly LastModifiedTime?: typeof Schema_Number.Type;
  readonly SegmentDeliveryConfigurations?: ReadonlyArray<SegmentDeliveryConfiguration>;
  readonly SourceLocationName?: typeof Schema_String.Type;
  readonly tags?: __mapOf__string;
};

export const DescribeSourceLocationResponseContent =
  CreateSourceLocationResponseContent;

export type DescribeSourceLocationResponseContent = {
  readonly AccessConfiguration?: AccessConfiguration;
  readonly Arn?: typeof Schema_String.Type;
  readonly CreationTime?: typeof Schema_Number.Type;
  readonly DefaultSegmentDeliveryConfiguration?: DefaultSegmentDeliveryConfiguration;
  readonly HttpConfiguration?: HttpConfiguration;
  readonly LastModifiedTime?: typeof Schema_Number.Type;
  readonly SegmentDeliveryConfigurations?: ReadonlyArray<SegmentDeliveryConfiguration>;
  readonly SourceLocationName?: typeof Schema_String.Type;
  readonly tags?: __mapOf__string;
};

export const UpdateSourceLocationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AccessConfiguration: optionalKey(
        optionalRestJsonMember(AccessConfiguration),
      ),
      DefaultSegmentDeliveryConfiguration: optionalKey(
        optionalRestJsonMember(DefaultSegmentDeliveryConfiguration),
      ),
      HttpConfiguration: HttpConfiguration,
      SegmentDeliveryConfigurations: optionalKey(
        optionalRestJsonMember(Schema_Array(SegmentDeliveryConfiguration)),
      ),
      SourceLocationName: Schema_String,
    }),
);

export type UpdateSourceLocationRequest = {
  readonly AccessConfiguration?: AccessConfiguration;
  readonly DefaultSegmentDeliveryConfiguration?: DefaultSegmentDeliveryConfiguration;
  readonly HttpConfiguration: HttpConfiguration;
  readonly SegmentDeliveryConfigurations?: ReadonlyArray<SegmentDeliveryConfiguration>;
  readonly SourceLocationName: typeof Schema_String.Type;
};

export const UpdateSourceLocationResponseContent =
  CreateSourceLocationResponseContent;

export type UpdateSourceLocationResponseContent = {
  readonly AccessConfiguration?: AccessConfiguration;
  readonly Arn?: typeof Schema_String.Type;
  readonly CreationTime?: typeof Schema_Number.Type;
  readonly DefaultSegmentDeliveryConfiguration?: DefaultSegmentDeliveryConfiguration;
  readonly HttpConfiguration?: HttpConfiguration;
  readonly LastModifiedTime?: typeof Schema_Number.Type;
  readonly SegmentDeliveryConfigurations?: ReadonlyArray<SegmentDeliveryConfiguration>;
  readonly SourceLocationName?: typeof Schema_String.Type;
  readonly tags?: __mapOf__string;
};

export const SourceLocation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccessConfiguration: optionalKey(
      optionalRestJsonMember(AccessConfiguration),
    ),
    Arn: Schema_String,
    CreationTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    DefaultSegmentDeliveryConfiguration: optionalKey(
      optionalRestJsonMember(DefaultSegmentDeliveryConfiguration),
    ),
    HttpConfiguration: HttpConfiguration,
    LastModifiedTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    SegmentDeliveryConfigurations: optionalKey(
      optionalRestJsonMember(Schema_Array(SegmentDeliveryConfiguration)),
    ),
    SourceLocationName: Schema_String,
    tags: optionalKey(optionalRestJsonMember(__mapOf__string)),
  }).annotate({ identifier: "SourceLocation" }),
);

export type SourceLocation = {
  readonly AccessConfiguration?: AccessConfiguration;
  readonly Arn: typeof Schema_String.Type;
  readonly CreationTime?: typeof Schema_Number.Type;
  readonly DefaultSegmentDeliveryConfiguration?: DefaultSegmentDeliveryConfiguration;
  readonly HttpConfiguration: HttpConfiguration;
  readonly LastModifiedTime?: typeof Schema_Number.Type;
  readonly SegmentDeliveryConfigurations?: ReadonlyArray<SegmentDeliveryConfiguration>;
  readonly SourceLocationName: typeof Schema_String.Type;
  readonly tags?: __mapOf__string;
};

export const GetFunctionResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FunctionId: Schema_String,
    FunctionType: FunctionType,
    Description: optionalKey(optionalRestJsonMember(Schema_String)),
    HttpRequestConfiguration: optionalKey(
      optionalRestJsonMember(HttpRequestConfiguration),
    ),
    AwsServiceRequestConfiguration: optionalKey(
      optionalRestJsonMember(AwsServiceRequestConfiguration),
    ),
    CustomOutputConfiguration: optionalKey(
      optionalRestJsonMember(CustomOutputConfiguration),
    ),
    ConcurrentExecutorConfiguration: optionalKey(
      optionalRestJsonMember(ConcurrentExecutorConfiguration),
    ),
    SequentialExecutorConfiguration: optionalKey(
      optionalRestJsonMember(SequentialExecutorConfiguration),
    ),
    VastRequestConfiguration: optionalKey(
      optionalRestJsonMember(VastRequestConfiguration),
    ),
    HlsTagProcessorConfiguration: optionalKey(
      optionalRestJsonMember(HlsTagProcessorConfiguration),
    ),
    DashNodeProcessorConfiguration: optionalKey(
      optionalRestJsonMember(DashNodeProcessorConfiguration),
    ),
    tags: optionalKey(optionalRestJsonMember(__mapOf__string)),
    Arn: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type GetFunctionResponseContent = {
  readonly FunctionId: typeof Schema_String.Type;
  readonly FunctionType: FunctionType;
  readonly Description?: typeof Schema_String.Type;
  readonly HttpRequestConfiguration?: HttpRequestConfiguration;
  readonly AwsServiceRequestConfiguration?: AwsServiceRequestConfiguration;
  readonly CustomOutputConfiguration?: CustomOutputConfiguration;
  readonly ConcurrentExecutorConfiguration?: ConcurrentExecutorConfiguration;
  readonly SequentialExecutorConfiguration?: SequentialExecutorConfiguration;
  readonly VastRequestConfiguration?: VastRequestConfiguration;
  readonly HlsTagProcessorConfiguration?: HlsTagProcessorConfiguration;
  readonly DashNodeProcessorConfiguration?: DashNodeProcessorConfiguration;
  readonly tags?: __mapOf__string;
  readonly Arn?: typeof Schema_String.Type;
};

export const PutFunctionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FunctionId: Schema_String,
    FunctionType: FunctionType,
    Description: optionalKey(optionalRestJsonMember(Schema_String)),
    HttpRequestConfiguration: optionalKey(
      optionalRestJsonMember(HttpRequestConfiguration),
    ),
    AwsServiceRequestConfiguration: optionalKey(
      optionalRestJsonMember(AwsServiceRequestConfiguration),
    ),
    CustomOutputConfiguration: optionalKey(
      optionalRestJsonMember(CustomOutputConfiguration),
    ),
    ConcurrentExecutorConfiguration: optionalKey(
      optionalRestJsonMember(ConcurrentExecutorConfiguration),
    ),
    SequentialExecutorConfiguration: optionalKey(
      optionalRestJsonMember(SequentialExecutorConfiguration),
    ),
    VastRequestConfiguration: optionalKey(
      optionalRestJsonMember(VastRequestConfiguration),
    ),
    HlsTagProcessorConfiguration: optionalKey(
      optionalRestJsonMember(HlsTagProcessorConfiguration),
    ),
    DashNodeProcessorConfiguration: optionalKey(
      optionalRestJsonMember(DashNodeProcessorConfiguration),
    ),
    tags: optionalKey(optionalRestJsonMember(__mapOf__string)),
  }),
);

export type PutFunctionRequest = {
  readonly FunctionId: typeof Schema_String.Type;
  readonly FunctionType: FunctionType;
  readonly Description?: typeof Schema_String.Type;
  readonly HttpRequestConfiguration?: HttpRequestConfiguration;
  readonly AwsServiceRequestConfiguration?: AwsServiceRequestConfiguration;
  readonly CustomOutputConfiguration?: CustomOutputConfiguration;
  readonly ConcurrentExecutorConfiguration?: ConcurrentExecutorConfiguration;
  readonly SequentialExecutorConfiguration?: SequentialExecutorConfiguration;
  readonly VastRequestConfiguration?: VastRequestConfiguration;
  readonly HlsTagProcessorConfiguration?: HlsTagProcessorConfiguration;
  readonly DashNodeProcessorConfiguration?: DashNodeProcessorConfiguration;
  readonly tags?: __mapOf__string;
};

export const PutFunctionResponseContent = GetFunctionResponseContent;

export type PutFunctionResponseContent = {
  readonly FunctionId: typeof Schema_String.Type;
  readonly FunctionType: FunctionType;
  readonly Description?: typeof Schema_String.Type;
  readonly HttpRequestConfiguration?: HttpRequestConfiguration;
  readonly AwsServiceRequestConfiguration?: AwsServiceRequestConfiguration;
  readonly CustomOutputConfiguration?: CustomOutputConfiguration;
  readonly ConcurrentExecutorConfiguration?: ConcurrentExecutorConfiguration;
  readonly SequentialExecutorConfiguration?: SequentialExecutorConfiguration;
  readonly VastRequestConfiguration?: VastRequestConfiguration;
  readonly HlsTagProcessorConfiguration?: HlsTagProcessorConfiguration;
  readonly DashNodeProcessorConfiguration?: DashNodeProcessorConfiguration;
  readonly tags?: __mapOf__string;
  readonly Arn?: typeof Schema_String.Type;
};

export const Function1 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FunctionId: Schema_String,
    FunctionType: FunctionType,
    Description: optionalKey(optionalRestJsonMember(Schema_String)),
    HttpRequestConfiguration: optionalKey(
      optionalRestJsonMember(HttpRequestConfiguration),
    ),
    AwsServiceRequestConfiguration: optionalKey(
      optionalRestJsonMember(AwsServiceRequestConfiguration),
    ),
    CustomOutputConfiguration: optionalKey(
      optionalRestJsonMember(CustomOutputConfiguration),
    ),
    ConcurrentExecutorConfiguration: optionalKey(
      optionalRestJsonMember(ConcurrentExecutorConfiguration),
    ),
    SequentialExecutorConfiguration: optionalKey(
      optionalRestJsonMember(SequentialExecutorConfiguration),
    ),
    VastRequestConfiguration: optionalKey(
      optionalRestJsonMember(VastRequestConfiguration),
    ),
    HlsTagProcessorConfiguration: optionalKey(
      optionalRestJsonMember(HlsTagProcessorConfiguration),
    ),
    DashNodeProcessorConfiguration: optionalKey(
      optionalRestJsonMember(DashNodeProcessorConfiguration),
    ),
    tags: optionalKey(optionalRestJsonMember(__mapOf__string)),
    Arn: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Function" }),
);

export type Function1 = {
  readonly FunctionId: typeof Schema_String.Type;
  readonly FunctionType: FunctionType;
  readonly Description?: typeof Schema_String.Type;
  readonly HttpRequestConfiguration?: HttpRequestConfiguration;
  readonly AwsServiceRequestConfiguration?: AwsServiceRequestConfiguration;
  readonly CustomOutputConfiguration?: CustomOutputConfiguration;
  readonly ConcurrentExecutorConfiguration?: ConcurrentExecutorConfiguration;
  readonly SequentialExecutorConfiguration?: SequentialExecutorConfiguration;
  readonly VastRequestConfiguration?: VastRequestConfiguration;
  readonly HlsTagProcessorConfiguration?: HlsTagProcessorConfiguration;
  readonly DashNodeProcessorConfiguration?: DashNodeProcessorConfiguration;
  readonly tags?: __mapOf__string;
  readonly Arn?: typeof Schema_String.Type;
};

export const ListAlertsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Items: optionalKey(optionalRestJsonMember(Schema_Array(Alert))),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListAlertsResponseContent = {
  readonly Items?: ReadonlyArray<Alert>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const RequestOutputItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DashPlaylistSettings: optionalKey(
      optionalRestJsonMember(DashPlaylistSettings),
    ),
    HlsPlaylistSettings: optionalKey(
      optionalRestJsonMember(HlsPlaylistSettings),
    ),
    ManifestName: Schema_String,
    SourceGroup: Schema_String,
  }).annotate({ identifier: "RequestOutputItem" }),
);

export type RequestOutputItem = {
  readonly DashPlaylistSettings?: DashPlaylistSettings;
  readonly HlsPlaylistSettings?: HlsPlaylistSettings;
  readonly ManifestName: typeof Schema_String.Type;
  readonly SourceGroup: typeof Schema_String.Type;
};

export const ResponseOutputItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DashPlaylistSettings: optionalKey(
      optionalRestJsonMember(DashPlaylistSettings),
    ),
    HlsPlaylistSettings: optionalKey(
      optionalRestJsonMember(HlsPlaylistSettings),
    ),
    ManifestName: Schema_String,
    PlaybackUrl: Schema_String,
    DualStackPlaybackUrl: optionalKey(optionalRestJsonMember(Schema_String)),
    SourceGroup: Schema_String,
  }).annotate({ identifier: "ResponseOutputItem" }),
);

export type ResponseOutputItem = {
  readonly DashPlaylistSettings?: DashPlaylistSettings;
  readonly HlsPlaylistSettings?: HlsPlaylistSettings;
  readonly ManifestName: typeof Schema_String.Type;
  readonly PlaybackUrl: typeof Schema_String.Type;
  readonly DualStackPlaybackUrl?: typeof Schema_String.Type;
  readonly SourceGroup: typeof Schema_String.Type;
};

export const PrefetchConsumption = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AvailMatchingCriteria: optionalKey(
      optionalRestJsonMember(Schema_Array(AvailMatchingCriteria)),
    ),
    EndTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    StartTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "PrefetchConsumption" }),
);

export type PrefetchConsumption = {
  readonly AvailMatchingCriteria?: ReadonlyArray<AvailMatchingCriteria>;
  readonly EndTime: typeof Schema_Number.Type;
  readonly StartTime?: typeof Schema_Number.Type;
};

export const RecurringConsumption = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RetrievedAdExpirationSeconds: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    AvailMatchingCriteria: optionalKey(
      optionalRestJsonMember(Schema_Array(AvailMatchingCriteria)),
    ),
  }).annotate({ identifier: "RecurringConsumption" }),
);

export type RecurringConsumption = {
  readonly RetrievedAdExpirationSeconds?: typeof Schema_Number.Type;
  readonly AvailMatchingCriteria?: ReadonlyArray<AvailMatchingCriteria>;
};

export const AdBreak = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MessageType: optionalKey(optionalRestJsonMember(MessageType)),
    OffsetMillis: Schema_Number.annotate({ default: 0 }).check(
      Schema_isFinite(),
    ),
    Slate: optionalKey(optionalRestJsonMember(SlateSource)),
    SpliceInsertMessage: optionalKey(
      optionalRestJsonMember(SpliceInsertMessage),
    ),
    TimeSignalMessage: optionalKey(optionalRestJsonMember(TimeSignalMessage)),
    AdBreakMetadata: optionalKey(
      optionalRestJsonMember(Schema_Array(KeyValuePair)),
    ),
  }).annotate({ identifier: "AdBreak" }),
);

export type AdBreak = {
  readonly MessageType?: MessageType;
  readonly OffsetMillis: typeof Schema_Number.Type;
  readonly Slate?: SlateSource;
  readonly SpliceInsertMessage?: SpliceInsertMessage;
  readonly TimeSignalMessage?: TimeSignalMessage;
  readonly AdBreakMetadata?: ReadonlyArray<KeyValuePair>;
};

export const ScheduleConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Transition: Transition,
    ClipRange: optionalKey(optionalRestJsonMember(ClipRange)),
  }).annotate({ identifier: "ScheduleConfiguration" }),
);

export type ScheduleConfiguration = {
  readonly Transition: Transition;
  readonly ClipRange?: ClipRange;
};

export const AdDecisionServerConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      HttpRequest: optionalKey(optionalRestJsonMember(HttpRequest)),
      VastResponse: optionalKey(optionalRestJsonMember(VastResponse)),
    }).annotate({ identifier: "AdDecisionServerConfiguration" }),
);

export type AdDecisionServerConfiguration = {
  readonly HttpRequest?: HttpRequest;
  readonly VastResponse?: VastResponse;
};

export const BeaconingConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClientSide: optionalKey(
      optionalRestJsonMember(ClientSideBeaconingConfiguration),
    ),
  }).annotate({ identifier: "BeaconingConfiguration" }),
);

export type BeaconingConfiguration = {
  readonly ClientSide?: ClientSideBeaconingConfiguration;
};

export const PreRollAdDecisionServerConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      VastResponse: optionalKey(optionalRestJsonMember(PreRollVastResponse)),
    }).annotate({ identifier: "PreRollAdDecisionServerConfiguration" }),
  );

export type PreRollAdDecisionServerConfiguration = {
  readonly VastResponse?: PreRollVastResponse;
};

export const ListLiveSourcesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Items: optionalKey(optionalRestJsonMember(Schema_Array(LiveSource))),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListLiveSourcesResponseContent = {
  readonly Items?: ReadonlyArray<LiveSource>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListVodSourcesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Items: optionalKey(optionalRestJsonMember(Schema_Array(VodSource))),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListVodSourcesResponseContent = {
  readonly Items?: ReadonlyArray<VodSource>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const GetChannelScheduleResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Items: optionalKey(optionalRestJsonMember(Schema_Array(ScheduleEntry))),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetChannelScheduleResponseContent = {
  readonly Items?: ReadonlyArray<ScheduleEntry>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListSourceLocationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Items: optionalKey(optionalRestJsonMember(Schema_Array(SourceLocation))),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListSourceLocationsResponseContent = {
  readonly Items?: ReadonlyArray<SourceLocation>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListFunctionsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Items: optionalKey(optionalRestJsonMember(Schema_Array(Function1))),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListFunctionsResponseContent = {
  readonly Items?: ReadonlyArray<Function1>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const CreateChannelRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ChannelName: Schema_String,
    FillerSlate: optionalKey(optionalRestJsonMember(SlateSource)),
    Outputs: Schema_Array(RequestOutputItem),
    PlaybackMode: PlaybackMode,
    tags: optionalKey(optionalRestJsonMember(__mapOf__string)),
    Tier: optionalKey(optionalRestJsonMember(Tier)),
    TimeShiftConfiguration: optionalKey(
      optionalRestJsonMember(TimeShiftConfiguration),
    ),
    Audiences: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
  }),
);

export type CreateChannelRequest = {
  readonly ChannelName: typeof Schema_String.Type;
  readonly FillerSlate?: SlateSource;
  readonly Outputs: ReadonlyArray<RequestOutputItem>;
  readonly PlaybackMode: PlaybackMode;
  readonly tags?: __mapOf__string;
  readonly Tier?: Tier;
  readonly TimeShiftConfiguration?: TimeShiftConfiguration;
  readonly Audiences?: ReadonlyArray<typeof Schema_String.Type>;
};

export const UpdateChannelRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ChannelName: Schema_String,
    FillerSlate: optionalKey(optionalRestJsonMember(SlateSource)),
    Outputs: Schema_Array(RequestOutputItem),
    TimeShiftConfiguration: optionalKey(
      optionalRestJsonMember(TimeShiftConfiguration),
    ),
    Audiences: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
  }),
);

export type UpdateChannelRequest = {
  readonly ChannelName: typeof Schema_String.Type;
  readonly FillerSlate?: SlateSource;
  readonly Outputs: ReadonlyArray<RequestOutputItem>;
  readonly TimeShiftConfiguration?: TimeShiftConfiguration;
  readonly Audiences?: ReadonlyArray<typeof Schema_String.Type>;
};

export const CreateChannelResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Arn: optionalKey(optionalRestJsonMember(Schema_String)),
      ChannelName: optionalKey(optionalRestJsonMember(Schema_String)),
      ChannelState: optionalKey(optionalRestJsonMember(ChannelState)),
      CreationTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      FillerSlate: optionalKey(optionalRestJsonMember(SlateSource)),
      LastModifiedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      Outputs: optionalKey(
        optionalRestJsonMember(Schema_Array(ResponseOutputItem)),
      ),
      PlaybackMode: optionalKey(optionalRestJsonMember(Schema_String)),
      tags: optionalKey(optionalRestJsonMember(__mapOf__string)),
      Tier: optionalKey(optionalRestJsonMember(Schema_String)),
      TimeShiftConfiguration: optionalKey(
        optionalRestJsonMember(TimeShiftConfiguration),
      ),
      Audiences: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }),
);

export type CreateChannelResponseContent = {
  readonly Arn?: typeof Schema_String.Type;
  readonly ChannelName?: typeof Schema_String.Type;
  readonly ChannelState?: ChannelState;
  readonly CreationTime?: typeof Schema_Number.Type;
  readonly FillerSlate?: SlateSource;
  readonly LastModifiedTime?: typeof Schema_Number.Type;
  readonly Outputs?: ReadonlyArray<ResponseOutputItem>;
  readonly PlaybackMode?: typeof Schema_String.Type;
  readonly tags?: __mapOf__string;
  readonly Tier?: typeof Schema_String.Type;
  readonly TimeShiftConfiguration?: TimeShiftConfiguration;
  readonly Audiences?: ReadonlyArray<typeof Schema_String.Type>;
};

export const DescribeChannelResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Arn: optionalKey(optionalRestJsonMember(Schema_String)),
      ChannelName: optionalKey(optionalRestJsonMember(Schema_String)),
      ChannelState: optionalKey(optionalRestJsonMember(ChannelState)),
      CreationTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      FillerSlate: optionalKey(optionalRestJsonMember(SlateSource)),
      LastModifiedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      Outputs: optionalKey(
        optionalRestJsonMember(Schema_Array(ResponseOutputItem)),
      ),
      PlaybackMode: optionalKey(optionalRestJsonMember(Schema_String)),
      tags: optionalKey(optionalRestJsonMember(__mapOf__string)),
      Tier: optionalKey(optionalRestJsonMember(Schema_String)),
      LogConfiguration: LogConfigurationForChannel,
      TimeShiftConfiguration: optionalKey(
        optionalRestJsonMember(TimeShiftConfiguration),
      ),
      Audiences: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }),
);

export type DescribeChannelResponseContent = {
  readonly Arn?: typeof Schema_String.Type;
  readonly ChannelName?: typeof Schema_String.Type;
  readonly ChannelState?: ChannelState;
  readonly CreationTime?: typeof Schema_Number.Type;
  readonly FillerSlate?: SlateSource;
  readonly LastModifiedTime?: typeof Schema_Number.Type;
  readonly Outputs?: ReadonlyArray<ResponseOutputItem>;
  readonly PlaybackMode?: typeof Schema_String.Type;
  readonly tags?: __mapOf__string;
  readonly Tier?: typeof Schema_String.Type;
  readonly LogConfiguration: LogConfigurationForChannel;
  readonly TimeShiftConfiguration?: TimeShiftConfiguration;
  readonly Audiences?: ReadonlyArray<typeof Schema_String.Type>;
};

export const UpdateChannelResponseContent = CreateChannelResponseContent;

export type UpdateChannelResponseContent = {
  readonly Arn?: typeof Schema_String.Type;
  readonly ChannelName?: typeof Schema_String.Type;
  readonly ChannelState?: ChannelState;
  readonly CreationTime?: typeof Schema_Number.Type;
  readonly FillerSlate?: SlateSource;
  readonly LastModifiedTime?: typeof Schema_Number.Type;
  readonly Outputs?: ReadonlyArray<ResponseOutputItem>;
  readonly PlaybackMode?: typeof Schema_String.Type;
  readonly tags?: __mapOf__string;
  readonly Tier?: typeof Schema_String.Type;
  readonly TimeShiftConfiguration?: TimeShiftConfiguration;
  readonly Audiences?: ReadonlyArray<typeof Schema_String.Type>;
};

export const Channel = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: Schema_String,
    ChannelName: Schema_String,
    ChannelState: Schema_String,
    CreationTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    FillerSlate: optionalKey(optionalRestJsonMember(SlateSource)),
    LastModifiedTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Outputs: Schema_Array(ResponseOutputItem),
    PlaybackMode: Schema_String,
    tags: optionalKey(optionalRestJsonMember(__mapOf__string)),
    Tier: Schema_String,
    LogConfiguration: LogConfigurationForChannel,
    Audiences: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
  }).annotate({ identifier: "Channel" }),
);

export type Channel = {
  readonly Arn: typeof Schema_String.Type;
  readonly ChannelName: typeof Schema_String.Type;
  readonly ChannelState: typeof Schema_String.Type;
  readonly CreationTime?: typeof Schema_Number.Type;
  readonly FillerSlate?: SlateSource;
  readonly LastModifiedTime?: typeof Schema_Number.Type;
  readonly Outputs: ReadonlyArray<ResponseOutputItem>;
  readonly PlaybackMode: typeof Schema_String.Type;
  readonly tags?: __mapOf__string;
  readonly Tier: typeof Schema_String.Type;
  readonly LogConfiguration: LogConfigurationForChannel;
  readonly Audiences?: ReadonlyArray<typeof Schema_String.Type>;
};

export const RecurringPrefetchConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      StartTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      EndTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      RecurringConsumption: RecurringConsumption,
      RecurringRetrieval: RecurringRetrieval,
    }).annotate({ identifier: "RecurringPrefetchConfiguration" }),
);

export type RecurringPrefetchConfiguration = {
  readonly StartTime?: typeof Schema_Number.Type;
  readonly EndTime: typeof Schema_Number.Type;
  readonly RecurringConsumption: RecurringConsumption;
  readonly RecurringRetrieval: RecurringRetrieval;
};

export const AlternateMedia = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SourceLocationName: optionalKey(optionalRestJsonMember(Schema_String)),
    LiveSourceName: optionalKey(optionalRestJsonMember(Schema_String)),
    VodSourceName: optionalKey(optionalRestJsonMember(Schema_String)),
    ClipRange: optionalKey(optionalRestJsonMember(ClipRange)),
    ScheduledStartTimeMillis: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    AdBreaks: optionalKey(optionalRestJsonMember(Schema_Array(AdBreak))),
    DurationMillis: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Scte35Markers: optionalKey(optionalRestJsonMember(Scte35Markers)),
  }).annotate({ identifier: "AlternateMedia" }),
);

export type AlternateMedia = {
  readonly SourceLocationName?: typeof Schema_String.Type;
  readonly LiveSourceName?: typeof Schema_String.Type;
  readonly VodSourceName?: typeof Schema_String.Type;
  readonly ClipRange?: ClipRange;
  readonly ScheduledStartTimeMillis?: typeof Schema_Number.Type;
  readonly AdBreaks?: ReadonlyArray<AdBreak>;
  readonly DurationMillis?: typeof Schema_Number.Type;
  readonly Scte35Markers?: Scte35Markers;
};

export const LivePreRollConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AdDecisionServerUrl: optionalKey(optionalRestJsonMember(Schema_String)),
    MaxDurationSeconds: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    AdDecisionServerConfiguration: optionalKey(
      optionalRestJsonMember(PreRollAdDecisionServerConfiguration),
    ),
  }).annotate({ identifier: "LivePreRollConfiguration" }),
);

export type LivePreRollConfiguration = {
  readonly AdDecisionServerUrl?: typeof Schema_String.Type;
  readonly MaxDurationSeconds?: typeof Schema_Number.Type;
  readonly AdDecisionServerConfiguration?: PreRollAdDecisionServerConfiguration;
};

export const ListChannelsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Items: optionalKey(optionalRestJsonMember(Schema_Array(Channel))),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListChannelsResponseContent = {
  readonly Items?: ReadonlyArray<Channel>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const CreatePrefetchScheduleRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Consumption: optionalKey(optionalRestJsonMember(PrefetchConsumption)),
      Name: Schema_String,
      PlaybackConfigurationName: Schema_String,
      Retrieval: optionalKey(optionalRestJsonMember(PrefetchRetrieval)),
      RecurringPrefetchConfiguration: optionalKey(
        optionalRestJsonMember(RecurringPrefetchConfiguration),
      ),
      ScheduleType: optionalKey(optionalRestJsonMember(PrefetchScheduleType)),
      StreamId: optionalKey(optionalRestJsonMember(Schema_String)),
      tags: optionalKey(optionalRestJsonMember(__mapOf__string)),
    }),
);

export type CreatePrefetchScheduleRequest = {
  readonly Consumption?: PrefetchConsumption;
  readonly Name: typeof Schema_String.Type;
  readonly PlaybackConfigurationName: typeof Schema_String.Type;
  readonly Retrieval?: PrefetchRetrieval;
  readonly RecurringPrefetchConfiguration?: RecurringPrefetchConfiguration;
  readonly ScheduleType?: PrefetchScheduleType;
  readonly StreamId?: typeof Schema_String.Type;
  readonly tags?: __mapOf__string;
};

export const CreatePrefetchScheduleResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Arn: optionalKey(optionalRestJsonMember(Schema_String)),
      Consumption: optionalKey(optionalRestJsonMember(PrefetchConsumption)),
      Name: optionalKey(optionalRestJsonMember(Schema_String)),
      PlaybackConfigurationName: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      Retrieval: optionalKey(optionalRestJsonMember(PrefetchRetrieval)),
      RecurringPrefetchConfiguration: optionalKey(
        optionalRestJsonMember(RecurringPrefetchConfiguration),
      ),
      ScheduleType: optionalKey(optionalRestJsonMember(PrefetchScheduleType)),
      StreamId: optionalKey(optionalRestJsonMember(Schema_String)),
      tags: optionalKey(optionalRestJsonMember(__mapOf__string)),
    }),
  );

export type CreatePrefetchScheduleResponseContent = {
  readonly Arn?: typeof Schema_String.Type;
  readonly Consumption?: PrefetchConsumption;
  readonly Name?: typeof Schema_String.Type;
  readonly PlaybackConfigurationName?: typeof Schema_String.Type;
  readonly Retrieval?: PrefetchRetrieval;
  readonly RecurringPrefetchConfiguration?: RecurringPrefetchConfiguration;
  readonly ScheduleType?: PrefetchScheduleType;
  readonly StreamId?: typeof Schema_String.Type;
  readonly tags?: __mapOf__string;
};

export const GetPrefetchScheduleResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Arn: optionalKey(optionalRestJsonMember(Schema_String)),
      Consumption: optionalKey(optionalRestJsonMember(PrefetchConsumption)),
      Name: optionalKey(optionalRestJsonMember(Schema_String)),
      PlaybackConfigurationName: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      Retrieval: optionalKey(optionalRestJsonMember(PrefetchRetrieval)),
      ScheduleType: optionalKey(optionalRestJsonMember(PrefetchScheduleType)),
      RecurringPrefetchConfiguration: optionalKey(
        optionalRestJsonMember(RecurringPrefetchConfiguration),
      ),
      StreamId: optionalKey(optionalRestJsonMember(Schema_String)),
      tags: optionalKey(optionalRestJsonMember(__mapOf__string)),
    }),
  );

export type GetPrefetchScheduleResponseContent = {
  readonly Arn?: typeof Schema_String.Type;
  readonly Consumption?: PrefetchConsumption;
  readonly Name?: typeof Schema_String.Type;
  readonly PlaybackConfigurationName?: typeof Schema_String.Type;
  readonly Retrieval?: PrefetchRetrieval;
  readonly ScheduleType?: PrefetchScheduleType;
  readonly RecurringPrefetchConfiguration?: RecurringPrefetchConfiguration;
  readonly StreamId?: typeof Schema_String.Type;
  readonly tags?: __mapOf__string;
};

export const PrefetchSchedule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: Schema_String,
    Consumption: optionalKey(optionalRestJsonMember(PrefetchConsumption)),
    Name: Schema_String,
    PlaybackConfigurationName: Schema_String,
    Retrieval: optionalKey(optionalRestJsonMember(PrefetchRetrieval)),
    ScheduleType: optionalKey(optionalRestJsonMember(PrefetchScheduleType)),
    RecurringPrefetchConfiguration: optionalKey(
      optionalRestJsonMember(RecurringPrefetchConfiguration),
    ),
    StreamId: optionalKey(optionalRestJsonMember(Schema_String)),
    tags: optionalKey(optionalRestJsonMember(__mapOf__string)),
  }).annotate({ identifier: "PrefetchSchedule" }),
);

export type PrefetchSchedule = {
  readonly Arn: typeof Schema_String.Type;
  readonly Consumption?: PrefetchConsumption;
  readonly Name: typeof Schema_String.Type;
  readonly PlaybackConfigurationName: typeof Schema_String.Type;
  readonly Retrieval?: PrefetchRetrieval;
  readonly ScheduleType?: PrefetchScheduleType;
  readonly RecurringPrefetchConfiguration?: RecurringPrefetchConfiguration;
  readonly StreamId?: typeof Schema_String.Type;
  readonly tags?: __mapOf__string;
};

export const AudienceMedia = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Audience: optionalKey(optionalRestJsonMember(Schema_String)),
    AlternateMedia: optionalKey(
      optionalRestJsonMember(Schema_Array(AlternateMedia)),
    ),
  }).annotate({ identifier: "AudienceMedia" }),
);

export type AudienceMedia = {
  readonly Audience?: typeof Schema_String.Type;
  readonly AlternateMedia?: ReadonlyArray<AlternateMedia>;
};

export const GetPlaybackConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AdDecisionServerUrl: optionalKey(optionalRestJsonMember(Schema_String)),
      AvailSuppression: optionalKey(optionalRestJsonMember(AvailSuppression)),
      Bumper: optionalKey(optionalRestJsonMember(Bumper)),
      CdnConfiguration: optionalKey(optionalRestJsonMember(CdnConfiguration)),
      ConfigurationAliases: optionalKey(
        optionalRestJsonMember(ConfigurationAliasesResponse),
      ),
      DashConfiguration: optionalKey(optionalRestJsonMember(DashConfiguration)),
      HlsConfiguration: optionalKey(optionalRestJsonMember(HlsConfiguration)),
      InsertionMode: optionalKey(
        optionalRestJsonMember(
          suspend((): Codec<InsertionMode> => InsertionMode).annotate({
            default: "STITCHED_ONLY",
          }),
        ),
      ),
      LivePreRollConfiguration: optionalKey(
        optionalRestJsonMember(LivePreRollConfiguration),
      ),
      LogConfiguration: optionalKey(optionalRestJsonMember(LogConfiguration)),
      ManifestProcessingRules: optionalKey(
        optionalRestJsonMember(ManifestProcessingRules),
      ),
      Name: optionalKey(optionalRestJsonMember(Schema_String)),
      PersonalizationThresholdSeconds: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      PlaybackConfigurationArn: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      PlaybackEndpointPrefix: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      DualStackPlaybackEndpointPrefix: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      SessionInitializationEndpointPrefix: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      DualStackSessionInitializationEndpointPrefix: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      SlateAdUrl: optionalKey(optionalRestJsonMember(Schema_String)),
      tags: optionalKey(optionalRestJsonMember(__mapOf__string)),
      TranscodeProfileName: optionalKey(optionalRestJsonMember(Schema_String)),
      VideoContentSourceUrl: optionalKey(optionalRestJsonMember(Schema_String)),
      AdConditioningConfiguration: optionalKey(
        optionalRestJsonMember(AdConditioningConfiguration),
      ),
      AdDecisionServerConfiguration: optionalKey(
        optionalRestJsonMember(AdDecisionServerConfiguration),
      ),
      YieldOptimizationConfiguration: optionalKey(
        optionalRestJsonMember(YieldOptimizationConfiguration),
      ),
      FunctionMapping: optionalKey(optionalRestJsonMember(FunctionMapping)),
      AdsPersonalizationTimeouts: optionalKey(
        optionalRestJsonMember(AdsPersonalizationTimeouts),
      ),
      AdsPersonalizationConcurrency: optionalKey(
        optionalRestJsonMember(AdsPersonalizationConcurrency),
      ),
      BeaconingConfiguration: optionalKey(
        optionalRestJsonMember(BeaconingConfiguration),
      ),
    }),
  );

export type GetPlaybackConfigurationResponseContent = {
  readonly AdDecisionServerUrl?: typeof Schema_String.Type;
  readonly AvailSuppression?: AvailSuppression;
  readonly Bumper?: Bumper;
  readonly CdnConfiguration?: CdnConfiguration;
  readonly ConfigurationAliases?: ConfigurationAliasesResponse;
  readonly DashConfiguration?: DashConfiguration;
  readonly HlsConfiguration?: HlsConfiguration;
  readonly InsertionMode?: InsertionMode;
  readonly LivePreRollConfiguration?: LivePreRollConfiguration;
  readonly LogConfiguration?: LogConfiguration;
  readonly ManifestProcessingRules?: ManifestProcessingRules;
  readonly Name?: typeof Schema_String.Type;
  readonly PersonalizationThresholdSeconds?: typeof Schema_Number.Type;
  readonly PlaybackConfigurationArn?: typeof Schema_String.Type;
  readonly PlaybackEndpointPrefix?: typeof Schema_String.Type;
  readonly DualStackPlaybackEndpointPrefix?: typeof Schema_String.Type;
  readonly SessionInitializationEndpointPrefix?: typeof Schema_String.Type;
  readonly DualStackSessionInitializationEndpointPrefix?: typeof Schema_String.Type;
  readonly SlateAdUrl?: typeof Schema_String.Type;
  readonly tags?: __mapOf__string;
  readonly TranscodeProfileName?: typeof Schema_String.Type;
  readonly VideoContentSourceUrl?: typeof Schema_String.Type;
  readonly AdConditioningConfiguration?: AdConditioningConfiguration;
  readonly AdDecisionServerConfiguration?: AdDecisionServerConfiguration;
  readonly YieldOptimizationConfiguration?: YieldOptimizationConfiguration;
  readonly FunctionMapping?: FunctionMapping;
  readonly AdsPersonalizationTimeouts?: AdsPersonalizationTimeouts;
  readonly AdsPersonalizationConcurrency?: AdsPersonalizationConcurrency;
  readonly BeaconingConfiguration?: BeaconingConfiguration;
};

export const PutPlaybackConfigurationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AdDecisionServerUrl: optionalKey(optionalRestJsonMember(Schema_String)),
      AvailSuppression: optionalKey(optionalRestJsonMember(AvailSuppression)),
      Bumper: optionalKey(optionalRestJsonMember(Bumper)),
      CdnConfiguration: optionalKey(optionalRestJsonMember(CdnConfiguration)),
      ConfigurationAliases: optionalKey(
        optionalRestJsonMember(ConfigurationAliasesRequest),
      ),
      DashConfiguration: optionalKey(
        optionalRestJsonMember(DashConfigurationForPut),
      ),
      InsertionMode: optionalKey(
        optionalRestJsonMember(
          suspend((): Codec<InsertionMode> => InsertionMode).annotate({
            default: "STITCHED_ONLY",
          }),
        ),
      ),
      LivePreRollConfiguration: optionalKey(
        optionalRestJsonMember(LivePreRollConfiguration),
      ),
      ManifestProcessingRules: optionalKey(
        optionalRestJsonMember(ManifestProcessingRules),
      ),
      Name: Schema_String,
      PersonalizationThresholdSeconds: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      SlateAdUrl: optionalKey(optionalRestJsonMember(Schema_String)),
      tags: optionalKey(optionalRestJsonMember(__mapOf__string)),
      TranscodeProfileName: optionalKey(optionalRestJsonMember(Schema_String)),
      VideoContentSourceUrl: optionalKey(optionalRestJsonMember(Schema_String)),
      AdConditioningConfiguration: optionalKey(
        optionalRestJsonMember(AdConditioningConfiguration),
      ),
      AdDecisionServerConfiguration: optionalKey(
        optionalRestJsonMember(AdDecisionServerConfiguration),
      ),
      YieldOptimizationConfiguration: optionalKey(
        optionalRestJsonMember(YieldOptimizationConfiguration),
      ),
      FunctionMapping: optionalKey(optionalRestJsonMember(FunctionMapping)),
      AdsPersonalizationTimeouts: optionalKey(
        optionalRestJsonMember(AdsPersonalizationTimeouts),
      ),
      AdsPersonalizationConcurrency: optionalKey(
        optionalRestJsonMember(AdsPersonalizationConcurrency),
      ),
      BeaconingConfiguration: optionalKey(
        optionalRestJsonMember(BeaconingConfiguration),
      ),
    }),
);

export type PutPlaybackConfigurationRequest = {
  readonly AdDecisionServerUrl?: typeof Schema_String.Type;
  readonly AvailSuppression?: AvailSuppression;
  readonly Bumper?: Bumper;
  readonly CdnConfiguration?: CdnConfiguration;
  readonly ConfigurationAliases?: ConfigurationAliasesRequest;
  readonly DashConfiguration?: DashConfigurationForPut;
  readonly InsertionMode?: InsertionMode;
  readonly LivePreRollConfiguration?: LivePreRollConfiguration;
  readonly ManifestProcessingRules?: ManifestProcessingRules;
  readonly Name: typeof Schema_String.Type;
  readonly PersonalizationThresholdSeconds?: typeof Schema_Number.Type;
  readonly SlateAdUrl?: typeof Schema_String.Type;
  readonly tags?: __mapOf__string;
  readonly TranscodeProfileName?: typeof Schema_String.Type;
  readonly VideoContentSourceUrl?: typeof Schema_String.Type;
  readonly AdConditioningConfiguration?: AdConditioningConfiguration;
  readonly AdDecisionServerConfiguration?: AdDecisionServerConfiguration;
  readonly YieldOptimizationConfiguration?: YieldOptimizationConfiguration;
  readonly FunctionMapping?: FunctionMapping;
  readonly AdsPersonalizationTimeouts?: AdsPersonalizationTimeouts;
  readonly AdsPersonalizationConcurrency?: AdsPersonalizationConcurrency;
  readonly BeaconingConfiguration?: BeaconingConfiguration;
};

export const PutPlaybackConfigurationResponseContent =
  GetPlaybackConfigurationResponseContent;

export type PutPlaybackConfigurationResponseContent = {
  readonly AdDecisionServerUrl?: typeof Schema_String.Type;
  readonly AvailSuppression?: AvailSuppression;
  readonly Bumper?: Bumper;
  readonly CdnConfiguration?: CdnConfiguration;
  readonly ConfigurationAliases?: ConfigurationAliasesResponse;
  readonly DashConfiguration?: DashConfiguration;
  readonly HlsConfiguration?: HlsConfiguration;
  readonly InsertionMode?: InsertionMode;
  readonly LivePreRollConfiguration?: LivePreRollConfiguration;
  readonly LogConfiguration?: LogConfiguration;
  readonly ManifestProcessingRules?: ManifestProcessingRules;
  readonly Name?: typeof Schema_String.Type;
  readonly PersonalizationThresholdSeconds?: typeof Schema_Number.Type;
  readonly PlaybackConfigurationArn?: typeof Schema_String.Type;
  readonly PlaybackEndpointPrefix?: typeof Schema_String.Type;
  readonly DualStackPlaybackEndpointPrefix?: typeof Schema_String.Type;
  readonly SessionInitializationEndpointPrefix?: typeof Schema_String.Type;
  readonly DualStackSessionInitializationEndpointPrefix?: typeof Schema_String.Type;
  readonly SlateAdUrl?: typeof Schema_String.Type;
  readonly tags?: __mapOf__string;
  readonly TranscodeProfileName?: typeof Schema_String.Type;
  readonly VideoContentSourceUrl?: typeof Schema_String.Type;
  readonly AdConditioningConfiguration?: AdConditioningConfiguration;
  readonly AdDecisionServerConfiguration?: AdDecisionServerConfiguration;
  readonly YieldOptimizationConfiguration?: YieldOptimizationConfiguration;
  readonly FunctionMapping?: FunctionMapping;
  readonly AdsPersonalizationTimeouts?: AdsPersonalizationTimeouts;
  readonly AdsPersonalizationConcurrency?: AdsPersonalizationConcurrency;
  readonly BeaconingConfiguration?: BeaconingConfiguration;
};

export const PlaybackConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AdDecisionServerUrl: optionalKey(optionalRestJsonMember(Schema_String)),
    AvailSuppression: optionalKey(optionalRestJsonMember(AvailSuppression)),
    Bumper: optionalKey(optionalRestJsonMember(Bumper)),
    CdnConfiguration: optionalKey(optionalRestJsonMember(CdnConfiguration)),
    ConfigurationAliases: optionalKey(
      optionalRestJsonMember(ConfigurationAliasesResponse),
    ),
    DashConfiguration: optionalKey(optionalRestJsonMember(DashConfiguration)),
    HlsConfiguration: optionalKey(optionalRestJsonMember(HlsConfiguration)),
    InsertionMode: optionalKey(
      optionalRestJsonMember(
        suspend((): Codec<InsertionMode> => InsertionMode).annotate({
          default: "STITCHED_ONLY",
        }),
      ),
    ),
    LivePreRollConfiguration: optionalKey(
      optionalRestJsonMember(LivePreRollConfiguration),
    ),
    LogConfiguration: optionalKey(optionalRestJsonMember(LogConfiguration)),
    ManifestProcessingRules: optionalKey(
      optionalRestJsonMember(ManifestProcessingRules),
    ),
    Name: optionalKey(optionalRestJsonMember(Schema_String)),
    PersonalizationThresholdSeconds: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    PlaybackConfigurationArn: optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    PlaybackEndpointPrefix: optionalKey(optionalRestJsonMember(Schema_String)),
    DualStackPlaybackEndpointPrefix: optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    SessionInitializationEndpointPrefix: optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    DualStackSessionInitializationEndpointPrefix: optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    SlateAdUrl: optionalKey(optionalRestJsonMember(Schema_String)),
    tags: optionalKey(optionalRestJsonMember(__mapOf__string)),
    TranscodeProfileName: optionalKey(optionalRestJsonMember(Schema_String)),
    VideoContentSourceUrl: optionalKey(optionalRestJsonMember(Schema_String)),
    AdConditioningConfiguration: optionalKey(
      optionalRestJsonMember(AdConditioningConfiguration),
    ),
    AdDecisionServerConfiguration: optionalKey(
      optionalRestJsonMember(AdDecisionServerConfiguration),
    ),
    YieldOptimizationConfiguration: optionalKey(
      optionalRestJsonMember(YieldOptimizationConfiguration),
    ),
    FunctionMapping: optionalKey(optionalRestJsonMember(FunctionMapping)),
    AdsPersonalizationTimeouts: optionalKey(
      optionalRestJsonMember(AdsPersonalizationTimeouts),
    ),
    AdsPersonalizationConcurrency: optionalKey(
      optionalRestJsonMember(AdsPersonalizationConcurrency),
    ),
    BeaconingConfiguration: optionalKey(
      optionalRestJsonMember(BeaconingConfiguration),
    ),
  }).annotate({ identifier: "PlaybackConfiguration" }),
);

export type PlaybackConfiguration = {
  readonly AdDecisionServerUrl?: typeof Schema_String.Type;
  readonly AvailSuppression?: AvailSuppression;
  readonly Bumper?: Bumper;
  readonly CdnConfiguration?: CdnConfiguration;
  readonly ConfigurationAliases?: ConfigurationAliasesResponse;
  readonly DashConfiguration?: DashConfiguration;
  readonly HlsConfiguration?: HlsConfiguration;
  readonly InsertionMode?: InsertionMode;
  readonly LivePreRollConfiguration?: LivePreRollConfiguration;
  readonly LogConfiguration?: LogConfiguration;
  readonly ManifestProcessingRules?: ManifestProcessingRules;
  readonly Name?: typeof Schema_String.Type;
  readonly PersonalizationThresholdSeconds?: typeof Schema_Number.Type;
  readonly PlaybackConfigurationArn?: typeof Schema_String.Type;
  readonly PlaybackEndpointPrefix?: typeof Schema_String.Type;
  readonly DualStackPlaybackEndpointPrefix?: typeof Schema_String.Type;
  readonly SessionInitializationEndpointPrefix?: typeof Schema_String.Type;
  readonly DualStackSessionInitializationEndpointPrefix?: typeof Schema_String.Type;
  readonly SlateAdUrl?: typeof Schema_String.Type;
  readonly tags?: __mapOf__string;
  readonly TranscodeProfileName?: typeof Schema_String.Type;
  readonly VideoContentSourceUrl?: typeof Schema_String.Type;
  readonly AdConditioningConfiguration?: AdConditioningConfiguration;
  readonly AdDecisionServerConfiguration?: AdDecisionServerConfiguration;
  readonly YieldOptimizationConfiguration?: YieldOptimizationConfiguration;
  readonly FunctionMapping?: FunctionMapping;
  readonly AdsPersonalizationTimeouts?: AdsPersonalizationTimeouts;
  readonly AdsPersonalizationConcurrency?: AdsPersonalizationConcurrency;
  readonly BeaconingConfiguration?: BeaconingConfiguration;
};

export const ListPrefetchSchedulesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Items: optionalKey(
        optionalRestJsonMember(Schema_Array(PrefetchSchedule)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListPrefetchSchedulesResponseContent = {
  readonly Items?: ReadonlyArray<PrefetchSchedule>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const CreateProgramRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AdBreaks: optionalKey(optionalRestJsonMember(Schema_Array(AdBreak))),
    ChannelName: Schema_String,
    LiveSourceName: optionalKey(optionalRestJsonMember(Schema_String)),
    ProgramName: Schema_String,
    ScheduleConfiguration: ScheduleConfiguration,
    SourceLocationName: Schema_String,
    VodSourceName: optionalKey(optionalRestJsonMember(Schema_String)),
    AudienceMedia: optionalKey(
      optionalRestJsonMember(Schema_Array(AudienceMedia)),
    ),
    Scte35Markers: optionalKey(optionalRestJsonMember(Scte35Markers)),
    tags: optionalKey(optionalRestJsonMember(__mapOf__string)),
  }),
);

export type CreateProgramRequest = {
  readonly AdBreaks?: ReadonlyArray<AdBreak>;
  readonly ChannelName: typeof Schema_String.Type;
  readonly LiveSourceName?: typeof Schema_String.Type;
  readonly ProgramName: typeof Schema_String.Type;
  readonly ScheduleConfiguration: ScheduleConfiguration;
  readonly SourceLocationName: typeof Schema_String.Type;
  readonly VodSourceName?: typeof Schema_String.Type;
  readonly AudienceMedia?: ReadonlyArray<AudienceMedia>;
  readonly Scte35Markers?: Scte35Markers;
  readonly tags?: __mapOf__string;
};

export const CreateProgramResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AdBreaks: optionalKey(optionalRestJsonMember(Schema_Array(AdBreak))),
      Arn: optionalKey(optionalRestJsonMember(Schema_String)),
      ChannelName: optionalKey(optionalRestJsonMember(Schema_String)),
      CreationTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LiveSourceName: optionalKey(optionalRestJsonMember(Schema_String)),
      ProgramName: optionalKey(optionalRestJsonMember(Schema_String)),
      ScheduledStartTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      SourceLocationName: optionalKey(optionalRestJsonMember(Schema_String)),
      VodSourceName: optionalKey(optionalRestJsonMember(Schema_String)),
      ClipRange: optionalKey(optionalRestJsonMember(ClipRange)),
      DurationMillis: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      AudienceMedia: optionalKey(
        optionalRestJsonMember(Schema_Array(AudienceMedia)),
      ),
      Scte35Markers: optionalKey(optionalRestJsonMember(Scte35Markers)),
      tags: optionalKey(optionalRestJsonMember(__mapOf__string)),
    }),
);

export type CreateProgramResponseContent = {
  readonly AdBreaks?: ReadonlyArray<AdBreak>;
  readonly Arn?: typeof Schema_String.Type;
  readonly ChannelName?: typeof Schema_String.Type;
  readonly CreationTime?: typeof Schema_Number.Type;
  readonly LiveSourceName?: typeof Schema_String.Type;
  readonly ProgramName?: typeof Schema_String.Type;
  readonly ScheduledStartTime?: typeof Schema_Number.Type;
  readonly SourceLocationName?: typeof Schema_String.Type;
  readonly VodSourceName?: typeof Schema_String.Type;
  readonly ClipRange?: ClipRange;
  readonly DurationMillis?: typeof Schema_Number.Type;
  readonly AudienceMedia?: ReadonlyArray<AudienceMedia>;
  readonly Scte35Markers?: Scte35Markers;
  readonly tags?: __mapOf__string;
};

export const DescribeProgramResponseContent = CreateProgramResponseContent;

export type DescribeProgramResponseContent = {
  readonly AdBreaks?: ReadonlyArray<AdBreak>;
  readonly Arn?: typeof Schema_String.Type;
  readonly ChannelName?: typeof Schema_String.Type;
  readonly CreationTime?: typeof Schema_Number.Type;
  readonly LiveSourceName?: typeof Schema_String.Type;
  readonly ProgramName?: typeof Schema_String.Type;
  readonly ScheduledStartTime?: typeof Schema_Number.Type;
  readonly SourceLocationName?: typeof Schema_String.Type;
  readonly VodSourceName?: typeof Schema_String.Type;
  readonly ClipRange?: ClipRange;
  readonly DurationMillis?: typeof Schema_Number.Type;
  readonly AudienceMedia?: ReadonlyArray<AudienceMedia>;
  readonly Scte35Markers?: Scte35Markers;
  readonly tags?: __mapOf__string;
};

export const UpdateProgramRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AdBreaks: optionalKey(optionalRestJsonMember(Schema_Array(AdBreak))),
    ChannelName: Schema_String,
    ProgramName: Schema_String,
    ScheduleConfiguration: UpdateProgramScheduleConfiguration,
    AudienceMedia: optionalKey(
      optionalRestJsonMember(Schema_Array(AudienceMedia)),
    ),
    Scte35Markers: optionalKey(optionalRestJsonMember(Scte35Markers)),
  }),
);

export type UpdateProgramRequest = {
  readonly AdBreaks?: ReadonlyArray<AdBreak>;
  readonly ChannelName: typeof Schema_String.Type;
  readonly ProgramName: typeof Schema_String.Type;
  readonly ScheduleConfiguration: UpdateProgramScheduleConfiguration;
  readonly AudienceMedia?: ReadonlyArray<AudienceMedia>;
  readonly Scte35Markers?: Scte35Markers;
};

export const UpdateProgramResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AdBreaks: optionalKey(optionalRestJsonMember(Schema_Array(AdBreak))),
      Arn: optionalKey(optionalRestJsonMember(Schema_String)),
      ChannelName: optionalKey(optionalRestJsonMember(Schema_String)),
      CreationTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      ProgramName: optionalKey(optionalRestJsonMember(Schema_String)),
      SourceLocationName: optionalKey(optionalRestJsonMember(Schema_String)),
      VodSourceName: optionalKey(optionalRestJsonMember(Schema_String)),
      LiveSourceName: optionalKey(optionalRestJsonMember(Schema_String)),
      ClipRange: optionalKey(optionalRestJsonMember(ClipRange)),
      DurationMillis: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      ScheduledStartTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      AudienceMedia: optionalKey(
        optionalRestJsonMember(Schema_Array(AudienceMedia)),
      ),
      Scte35Markers: optionalKey(optionalRestJsonMember(Scte35Markers)),
      tags: optionalKey(optionalRestJsonMember(__mapOf__string)),
    }),
);

export type UpdateProgramResponseContent = {
  readonly AdBreaks?: ReadonlyArray<AdBreak>;
  readonly Arn?: typeof Schema_String.Type;
  readonly ChannelName?: typeof Schema_String.Type;
  readonly CreationTime?: typeof Schema_Number.Type;
  readonly ProgramName?: typeof Schema_String.Type;
  readonly SourceLocationName?: typeof Schema_String.Type;
  readonly VodSourceName?: typeof Schema_String.Type;
  readonly LiveSourceName?: typeof Schema_String.Type;
  readonly ClipRange?: ClipRange;
  readonly DurationMillis?: typeof Schema_Number.Type;
  readonly ScheduledStartTime?: typeof Schema_Number.Type;
  readonly AudienceMedia?: ReadonlyArray<AudienceMedia>;
  readonly Scte35Markers?: Scte35Markers;
  readonly tags?: __mapOf__string;
};

export const ListPlaybackConfigurationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Items: optionalKey(
        optionalRestJsonMember(Schema_Array(PlaybackConfiguration)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListPlaybackConfigurationsResponseContent = {
  readonly Items?: ReadonlyArray<PlaybackConfiguration>;
  readonly NextToken?: typeof Schema_String.Type;
};
