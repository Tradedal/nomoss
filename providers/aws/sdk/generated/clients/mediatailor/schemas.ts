// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  type Codec as Schema_Codec,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  suspend as Schema_suspend,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z0-9-]+$", "u")),
);

export const DeleteChannelRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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
  Schema_Struct({
    FunctionId: Schema_String,
  }),
);

export type DeleteFunctionRequest = {
  readonly FunctionId: typeof Schema_String.Type;
};

export const DeleteLiveSourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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
    Schema_Struct({
      Name: Schema_String,
    }),
  );

export type DeletePlaybackConfigurationRequest = {
  readonly Name: typeof Schema_String.Type;
};

export const DeletePrefetchScheduleRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: Schema_String,
      PlaybackConfigurationName: Schema_String,
    }),
);

export type DeletePrefetchScheduleRequest = {
  readonly Name: typeof Schema_String.Type;
  readonly PlaybackConfigurationName: typeof Schema_String.Type;
};

export const DeleteProgramRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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
    Schema_Struct({
      SourceLocationName: Schema_String,
    }),
);

export type DeleteSourceLocationRequest = {
  readonly SourceLocationName: typeof Schema_String.Type;
};

export const DeleteVodSourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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
    Schema_Struct({
      Policy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type GetChannelPolicyResponseContent = {
  readonly Policy?: typeof Schema_String.Type;
};

export const GetChannelScheduleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ChannelName: Schema_String,
    DurationMinutes: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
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
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Audience: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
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
  Schema_Struct({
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
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ResourceArn: Schema_String,
  }),
);

export type ListAlertsRequest = {
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
  readonly ResourceArn: typeof Schema_String.Type;
};

export const ListChannelsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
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
  Schema_Struct({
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
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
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
  Schema_Struct({
    ResourceArn: Schema_String,
  }),
);

export type ListTagsForResourceRequest = {
  readonly ResourceArn: typeof Schema_String.Type;
};

export const BadRequestException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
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
  Schema_Struct({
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
  Schema_Struct({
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
  Schema_Struct({
    SourceLocationName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    VodSourceName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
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
    Schema_isPropertyNames(Schema_String).annotate({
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
  Schema_Struct({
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
  Schema_Struct({
    EndOffsetMillis: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    StartOffsetMillis: Schema_optionalKey(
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
    Schema_Struct({
      BaseUrl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "DefaultSegmentDeliveryConfiguration" }),
  );

export type DefaultSegmentDeliveryConfiguration = {
  readonly BaseUrl?: typeof Schema_String.Type;
};

export const HttpConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BaseUrl: Schema_String,
  }).annotate({ identifier: "HttpConfiguration" }),
);

export type HttpConfiguration = {
  readonly BaseUrl: typeof Schema_String.Type;
};

export const SegmentDeliveryConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      BaseUrl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "SegmentDeliveryConfiguration" }),
);

export type SegmentDeliveryConfiguration = {
  readonly BaseUrl?: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
};

export const AdBreakOpportunity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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
  Schema_Struct({
    EndUrl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    StartUrl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Bumper" }),
);

export type Bumper = {
  readonly EndUrl?: typeof Schema_String.Type;
  readonly StartUrl?: typeof Schema_String.Type;
};

export const CdnConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AdSegmentUrlPrefix: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    ContentSegmentUrlPrefix: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }).annotate({ identifier: "CdnConfiguration" }),
);

export type CdnConfiguration = {
  readonly AdSegmentUrlPrefix?: typeof Schema_String.Type;
  readonly ContentSegmentUrlPrefix?: typeof Schema_String.Type;
};

export const HlsConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ManifestEndpointPrefix: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    DualStackManifestEndpointPrefix: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }).annotate({ identifier: "HlsConfiguration" }),
);

export type HlsConfiguration = {
  readonly ManifestEndpointPrefix?: typeof Schema_String.Type;
  readonly DualStackManifestEndpointPrefix?: typeof Schema_String.Type;
};

export const InsertionMode: Schema_Codec<InsertionMode> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "InsertionMode" }),
  );

export type InsertionMode = typeof Schema_String.Type;

export const FunctionMapping = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "FunctionMapping",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type FunctionMapping = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const AdsPersonalizationTimeouts = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AdsRequestTimeoutMilliseconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    LiveMaximumAdsPersonalizationTimeMilliseconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    VodMaximumAdsPersonalizationTimeMilliseconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    PrefetchAdsRequestTimeoutMilliseconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    PrefetchMaximumAdsPersonalizationTimeMilliseconds: Schema_optionalKey(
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
    Schema_Struct({
      MaxConcurrentAdsRequests: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      EnableVodVastParallelization: Schema_optionalKey(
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
  Schema_Struct({
    ManifestWindowSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    MinBufferTimeSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    MinUpdatePeriodSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    SuggestedPresentationDelaySeconds: Schema_optionalKey(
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
    Schema_Struct({
      RetrievalWindowDurationSeconds: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "TrafficShapingRetrievalWindow" }),
);

export type TrafficShapingRetrievalWindow = {
  readonly RetrievalWindowDurationSeconds?: typeof Schema_Number.Type;
};

export const TrafficShapingTpsConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PeakTps: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      PeakConcurrentUsers: Schema_optionalKey(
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
  Schema_Struct({
    AvailNum: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    AvailsExpected: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    SpliceEventId: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    UniqueProgramId: Schema_optionalKey(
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
  Schema_Struct({
    Key: Schema_String,
    Value: Schema_String,
  }).annotate({ identifier: "KeyValuePair" }),
);

export type KeyValuePair = {
  readonly Key: typeof Schema_String.Type;
  readonly Value: typeof Schema_String.Type;
};

export const AccessType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AccessType" }),
);

export type AccessType = typeof Schema_String.Type;

export const SecretsManagerAccessTokenConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      HeaderName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      SecretArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      SecretStringKey: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }).annotate({ identifier: "SecretsManagerAccessTokenConfiguration" }),
  );

export type SecretsManagerAccessTokenConfiguration = {
  readonly HeaderName?: typeof Schema_String.Type;
  readonly SecretArn?: typeof Schema_String.Type;
  readonly SecretStringKey?: typeof Schema_String.Type;
};

export const ScheduleAdBreak = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApproximateDurationSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    ApproximateStartTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    SourceLocationName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    VodSourceName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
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
    Schema_Struct({
      TtlMinimumSeconds: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
      TtlMaximumSeconds: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
      Key: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "HttpRequestCacheConfiguration" }),
);

export type HttpRequestCacheConfiguration = {
  readonly TtlMinimumSeconds: typeof Schema_Number.Type;
  readonly TtlMaximumSeconds: typeof Schema_Number.Type;
  readonly Key?: typeof Schema_String.Type;
};

export const FunctionRef = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RunCondition: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    FunctionId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Alias: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "FunctionRef" }),
);

export type FunctionRef = {
  readonly RunCondition?: typeof Schema_String.Type;
  readonly FunctionId?: typeof Schema_String.Type;
  readonly Alias?: typeof Schema_String.Type;
};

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
  Schema_Struct({
    Enabled: Schema_optionalKey(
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
  Schema_Struct({
    ScheduledStartTimeMillis: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    DurationMillis: Schema_optionalKey(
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
  Schema_Struct({
    SegmentationEventId: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    SegmentationUpidType: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    SegmentationUpid: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    SegmentationTypeId: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    SegmentNum: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    SegmentsExpected: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    SubSegmentNum: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    SubSegmentsExpected: Schema_optionalKey(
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
    Schema_isPropertyNames(Schema_String).annotate({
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
    Schema_Struct({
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
    Schema_Struct({
      ChannelName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      LogTypes: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(LogType)),
      ),
    }),
  );

export type ConfigureLogsForChannelResponseContent = {
  readonly ChannelName?: typeof Schema_String.Type;
  readonly LogTypes?: ReadonlyArray<LogType>;
};

export const LogConfigurationForChannel = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LogTypes: Schema_optionalKey(optionalRestJsonMember(Schema_Array(LogType))),
  }).annotate({ identifier: "LogConfigurationForChannel" }),
);

export type LogConfigurationForChannel = {
  readonly LogTypes?: ReadonlyArray<LogType>;
};

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tags: Schema_optionalKey(optionalRestJsonMember(__mapOf__string)),
    }),
  );

export type ListTagsForResourceResponseContent = {
  readonly tags?: __mapOf__string;
};

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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
      Schema_isPropertyNames(Schema_String).annotate({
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
      Schema_isPropertyNames(Schema_String).annotate({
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
    Schema_Struct({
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
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      PlaybackConfigurationName: Schema_String,
      ScheduleType: Schema_optionalKey(
        optionalRestJsonMember(ListPrefetchScheduleType),
      ),
      StreamId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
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
  Schema_Struct({
    PublishOptInEventTypes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AdsInteractionPublishOptInEventType)),
    ),
    ExcludeEventTypes: Schema_optionalKey(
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
    Schema_Struct({
      PublishOptInEventTypes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ManifestServicePublishOptInEventType),
        ),
      ),
      ExcludeEventTypes: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ManifestServiceExcludeEventType)),
      ),
    }).annotate({ identifier: "ManifestServiceInteractionLog" }),
);

export type ManifestServiceInteractionLog = {
  readonly PublishOptInEventTypes?: ReadonlyArray<ManifestServicePublishOptInEventType>;
  readonly ExcludeEventTypes?: ReadonlyArray<ManifestServiceExcludeEventType>;
};

export const HttpPackageConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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
  Schema_Struct({
    DynamicVariables: Schema_optionalKey(
      optionalRestJsonMember(__mapOf__string),
    ),
    EndTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    StartTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    TrafficShapingType: Schema_optionalKey(
      optionalRestJsonMember(TrafficShapingType),
    ),
    TrafficShapingRetrievalWindow: Schema_optionalKey(
      optionalRestJsonMember(TrafficShapingRetrievalWindow),
    ),
    TrafficShapingTpsConfiguration: Schema_optionalKey(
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
  Schema_Struct({
    DynamicVariables: Schema_optionalKey(
      optionalRestJsonMember(__mapOf__string),
    ),
    DelayAfterAvailEndSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    TrafficShapingType: Schema_optionalKey(
      optionalRestJsonMember(TrafficShapingType),
    ),
    TrafficShapingRetrievalWindow: Schema_optionalKey(
      optionalRestJsonMember(TrafficShapingRetrievalWindow),
    ),
    TrafficShapingTpsConfiguration: Schema_optionalKey(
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

export const AccessConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccessType: Schema_optionalKey(optionalRestJsonMember(AccessType)),
    SecretsManagerAccessTokenConfiguration: Schema_optionalKey(
      optionalRestJsonMember(SecretsManagerAccessTokenConfiguration),
    ),
  }).annotate({ identifier: "AccessConfiguration" }),
);

export type AccessConfiguration = {
  readonly AccessType?: AccessType;
  readonly SecretsManagerAccessTokenConfiguration?: SecretsManagerAccessTokenConfiguration;
};

export const ScheduleEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApproximateDurationSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    ApproximateStartTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Arn: Schema_String,
    ChannelName: Schema_String,
    LiveSourceName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ProgramName: Schema_String,
    ScheduleAdBreaks: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ScheduleAdBreak)),
    ),
    ScheduleEntryType: Schema_optionalKey(
      optionalRestJsonMember(ScheduleEntryType),
    ),
    SourceLocationName: Schema_String,
    VodSourceName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Audiences: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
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
};

export const CustomOutputConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Runtime: RuntimeType,
    Output: Schema_optionalKey(optionalRestJsonMember(__mapOf__string)),
  }).annotate({ identifier: "CustomOutputConfiguration" }),
);

export type CustomOutputConfiguration = {
  readonly Runtime: RuntimeType;
  readonly Output?: __mapOf__string;
};

export const HttpRequestConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Runtime: RuntimeType,
    Output: Schema_optionalKey(optionalRestJsonMember(__mapOf__string)),
    MethodType: MethodType,
    RequestTimeoutMilliseconds: Schema_Number.check(Schema_isFinite()),
    Url: Schema_String,
    Body: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Headers: Schema_optionalKey(optionalRestJsonMember(__mapOf__string)),
    Cache: Schema_optionalKey(
      optionalRestJsonMember(HttpRequestCacheConfiguration),
    ),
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
    Schema_Struct({
      Runtime: RuntimeType,
      Output: Schema_optionalKey(optionalRestJsonMember(__mapOf__string)),
      MethodType: MethodType,
      RequestTimeoutMilliseconds: Schema_Number.check(Schema_isFinite()),
      Url: Schema_String,
      Body: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Headers: Schema_optionalKey(optionalRestJsonMember(__mapOf__string)),
      Cache: Schema_optionalKey(
        optionalRestJsonMember(HttpRequestCacheConfiguration),
      ),
      TargetService: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(63),
        schemaPattern,
      ),
      TargetRegion: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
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
  Schema_Struct({
    Runtime: RuntimeType,
    Output: Schema_optionalKey(optionalRestJsonMember(__mapOf__string)),
    MethodType: MethodType,
    RequestTimeoutMilliseconds: Schema_Number.check(Schema_isFinite()),
    Url: Schema_String,
    Body: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Headers: Schema_optionalKey(optionalRestJsonMember(__mapOf__string)),
    Cache: Schema_optionalKey(
      optionalRestJsonMember(HttpRequestCacheConfiguration),
    ),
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
    Schema_Struct({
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
    Schema_Struct({
      Runtime: RuntimeType,
      Output: Schema_optionalKey(optionalRestJsonMember(__mapOf__string)),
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

export const AvailSuppression = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Mode: Schema_optionalKey(optionalRestJsonMember(Mode)),
    Value: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    FillPolicy: Schema_optionalKey(optionalRestJsonMember(FillPolicy)),
  }).annotate({ identifier: "AvailSuppression" }),
);

export type AvailSuppression = {
  readonly Mode?: Mode;
  readonly Value?: typeof Schema_String.Type;
  readonly FillPolicy?: FillPolicy;
};

export const DashConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ManifestEndpointPrefix: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    DualStackManifestEndpointPrefix: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    MpdLocation: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    OriginManifestType: Schema_optionalKey(
      optionalRestJsonMember(OriginManifestType),
    ),
  }).annotate({ identifier: "DashConfiguration" }),
);

export type DashConfiguration = {
  readonly ManifestEndpointPrefix?: typeof Schema_String.Type;
  readonly DualStackManifestEndpointPrefix?: typeof Schema_String.Type;
  readonly MpdLocation?: typeof Schema_String.Type;
  readonly OriginManifestType?: OriginManifestType;
};

export const DashConfigurationForPut = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MpdLocation: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    OriginManifestType: Schema_optionalKey(
      optionalRestJsonMember(OriginManifestType),
    ),
  }).annotate({ identifier: "DashConfigurationForPut" }),
);

export type DashConfigurationForPut = {
  readonly MpdLocation?: typeof Schema_String.Type;
  readonly OriginManifestType?: OriginManifestType;
};

export const ManifestProcessingRules = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AdMarkerPassthrough: Schema_optionalKey(
      optionalRestJsonMember(AdMarkerPassthrough),
    ),
  }).annotate({ identifier: "ManifestProcessingRules" }),
);

export type ManifestProcessingRules = {
  readonly AdMarkerPassthrough?: AdMarkerPassthrough;
};

export const AdConditioningConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      StreamingMediaFileConditioning: StreamingMediaFileConditioning,
    }).annotate({ identifier: "AdConditioningConfiguration" }),
);

export type AdConditioningConfiguration = {
  readonly StreamingMediaFileConditioning: StreamingMediaFileConditioning;
};

export const YieldOptimizationConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      MinimumUnfilledDuration: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(6).annotate({
          expected: "a value greater than or equal to 6",
        }),
        Schema_isLessThanOrEqualTo(3600).annotate({
          expected: "a value less than or equal to 3600",
        }),
      ),
      PublisherId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      Region: ApsRegion,
      OpenRtbTemplate: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(102400),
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
  Schema_Struct({
    AlertCode: Schema_String,
    AlertMessage: Schema_String,
    LastModifiedTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    RelatedResourceArns: Schema_Array(Schema_String),
    ResourceArn: Schema_String,
    Category: Schema_optionalKey(optionalRestJsonMember(AlertCategory)),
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
    Schema_Struct({
      Transition: Schema_optionalKey(
        optionalRestJsonMember(UpdateProgramTransition),
      ),
      ClipRange: Schema_optionalKey(optionalRestJsonMember(ClipRange)),
    }).annotate({ identifier: "UpdateProgramScheduleConfiguration" }),
  );

export type UpdateProgramScheduleConfiguration = {
  readonly Transition?: UpdateProgramTransition;
  readonly ClipRange?: ClipRange;
};

export const HlsPlaylistSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ManifestWindowSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    AdMarkupType: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AdMarkupType)),
    ),
  }).annotate({ identifier: "HlsPlaylistSettings" }),
);

export type HlsPlaylistSettings = {
  readonly ManifestWindowSeconds?: typeof Schema_Number.Type;
  readonly AdMarkupType?: ReadonlyArray<AdMarkupType>;
};

export const AvailMatchingCriteria = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DynamicVariable: Schema_String,
    Operator: Operator,
  }).annotate({ identifier: "AvailMatchingCriteria" }),
);

export type AvailMatchingCriteria = {
  readonly DynamicVariable: typeof Schema_String.Type;
  readonly Operator: Operator;
};

export const TimeSignalMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SegmentationDescriptors: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(SegmentationDescriptor)),
    ),
  }).annotate({ identifier: "TimeSignalMessage" }),
);

export type TimeSignalMessage = {
  readonly SegmentationDescriptors?: ReadonlyArray<SegmentationDescriptor>;
};

export const Transition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DurationMillis: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    RelativePosition: RelativePosition,
    RelativeProgram: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ScheduledStartTimeMillis: Schema_optionalKey(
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
  Schema_Struct({
    Method: Schema_optionalKey(optionalRestJsonMember(Method)),
    Body: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Headers: Schema_optionalKey(optionalRestJsonMember(StringMap)),
    CompressRequest: Schema_optionalKey(
      optionalRestJsonMember(CompressionMethod),
    ),
  }).annotate({ identifier: "HttpRequest" }),
);

export type HttpRequest = {
  readonly Method?: Method;
  readonly Body?: typeof Schema_String.Type;
  readonly Headers?: StringMap;
  readonly CompressRequest?: CompressionMethod;
};

export const VastResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AdSequencingMode: Schema_optionalKey(
      optionalRestJsonMember(AdSequencingMode),
    ),
  }).annotate({ identifier: "VastResponse" }),
);

export type VastResponse = {
  readonly AdSequencingMode?: AdSequencingMode;
};

export const ClientSideBeaconingConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ReportingMode: ClientSideBeaconingMode,
      AdditionalEventTypes: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(BeaconEventType)),
      ),
    }).annotate({ identifier: "ClientSideBeaconingConfiguration" }),
  );

export type ClientSideBeaconingConfiguration = {
  readonly ReportingMode: ClientSideBeaconingMode;
  readonly AdditionalEventTypes?: ReadonlyArray<BeaconEventType>;
};

export const PreRollVastResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AdSequencingMode: Schema_optionalKey(
      optionalRestJsonMember(PreRollAdSequencingMode),
    ),
  }).annotate({ identifier: "PreRollVastResponse" }),
);

export type PreRollVastResponse = {
  readonly AdSequencingMode?: PreRollAdSequencingMode;
};

export const ConfigureLogsForPlaybackConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      PercentEnabled: Schema_Number.annotate({ default: 0 }).check(
        Schema_isFinite(),
      ),
      PlaybackConfigurationName: Schema_String,
      EnabledLoggingStrategies: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(LoggingStrategy)),
      ),
      AdsInteractionLog: Schema_optionalKey(
        optionalRestJsonMember(AdsInteractionLog),
      ),
      ManifestServiceInteractionLog: Schema_optionalKey(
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
    Schema_Struct({
      PercentEnabled: Schema_Number.annotate({ default: 0 }).check(
        Schema_isFinite(),
      ),
      PlaybackConfigurationName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      EnabledLoggingStrategies: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(LoggingStrategy)),
      ),
      AdsInteractionLog: Schema_optionalKey(
        optionalRestJsonMember(AdsInteractionLog),
      ),
      ManifestServiceInteractionLog: Schema_optionalKey(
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
  Schema_Struct({
    PercentEnabled: Schema_Number.annotate({ default: 0 }).check(
      Schema_isFinite(),
    ),
    EnabledLoggingStrategies: Schema_Array(LoggingStrategy),
    AdsInteractionLog: Schema_optionalKey(
      optionalRestJsonMember(AdsInteractionLog),
    ),
    ManifestServiceInteractionLog: Schema_optionalKey(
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
  Schema_Struct({
    HttpPackageConfigurations: Schema_Array(HttpPackageConfiguration),
    LiveSourceName: Schema_String,
    SourceLocationName: Schema_String,
    tags: Schema_optionalKey(optionalRestJsonMember(__mapOf__string)),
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
    Schema_Struct({
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      CreationTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      HttpPackageConfigurations: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(HttpPackageConfiguration)),
      ),
      LastModifiedTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LiveSourceName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      SourceLocationName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(__mapOf__string)),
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
  Schema_Struct({
    HttpPackageConfigurations: Schema_Array(HttpPackageConfiguration),
    SourceLocationName: Schema_String,
    tags: Schema_optionalKey(optionalRestJsonMember(__mapOf__string)),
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
    Schema_Struct({
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      CreationTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      HttpPackageConfigurations: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(HttpPackageConfiguration)),
      ),
      LastModifiedTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      SourceLocationName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(__mapOf__string)),
      VodSourceName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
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
    Schema_Struct({
      AdBreakOpportunities: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AdBreakOpportunity)),
      ),
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      CreationTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      HttpPackageConfigurations: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(HttpPackageConfiguration)),
      ),
      LastModifiedTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      SourceLocationName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(__mapOf__string)),
      VodSourceName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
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
  Schema_Struct({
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
  Schema_Struct({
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
  Schema_Struct({
    Arn: Schema_String,
    CreationTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    HttpPackageConfigurations: Schema_Array(HttpPackageConfiguration),
    LastModifiedTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LiveSourceName: Schema_String,
    SourceLocationName: Schema_String,
    tags: Schema_optionalKey(optionalRestJsonMember(__mapOf__string)),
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
  Schema_Struct({
    Arn: Schema_String,
    CreationTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    HttpPackageConfigurations: Schema_Array(HttpPackageConfiguration),
    LastModifiedTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    SourceLocationName: Schema_String,
    tags: Schema_optionalKey(optionalRestJsonMember(__mapOf__string)),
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

export const CreateSourceLocationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AccessConfiguration: Schema_optionalKey(
        optionalRestJsonMember(AccessConfiguration),
      ),
      DefaultSegmentDeliveryConfiguration: Schema_optionalKey(
        optionalRestJsonMember(DefaultSegmentDeliveryConfiguration),
      ),
      HttpConfiguration: HttpConfiguration,
      SegmentDeliveryConfigurations: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SegmentDeliveryConfiguration)),
      ),
      SourceLocationName: Schema_String,
      tags: Schema_optionalKey(optionalRestJsonMember(__mapOf__string)),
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
    Schema_Struct({
      AccessConfiguration: Schema_optionalKey(
        optionalRestJsonMember(AccessConfiguration),
      ),
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      CreationTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      DefaultSegmentDeliveryConfiguration: Schema_optionalKey(
        optionalRestJsonMember(DefaultSegmentDeliveryConfiguration),
      ),
      HttpConfiguration: Schema_optionalKey(
        optionalRestJsonMember(HttpConfiguration),
      ),
      LastModifiedTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      SegmentDeliveryConfigurations: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SegmentDeliveryConfiguration)),
      ),
      SourceLocationName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(__mapOf__string)),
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
    Schema_Struct({
      AccessConfiguration: Schema_optionalKey(
        optionalRestJsonMember(AccessConfiguration),
      ),
      DefaultSegmentDeliveryConfiguration: Schema_optionalKey(
        optionalRestJsonMember(DefaultSegmentDeliveryConfiguration),
      ),
      HttpConfiguration: HttpConfiguration,
      SegmentDeliveryConfigurations: Schema_optionalKey(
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
  Schema_Struct({
    AccessConfiguration: Schema_optionalKey(
      optionalRestJsonMember(AccessConfiguration),
    ),
    Arn: Schema_String,
    CreationTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    DefaultSegmentDeliveryConfiguration: Schema_optionalKey(
      optionalRestJsonMember(DefaultSegmentDeliveryConfiguration),
    ),
    HttpConfiguration: HttpConfiguration,
    LastModifiedTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    SegmentDeliveryConfigurations: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(SegmentDeliveryConfiguration)),
    ),
    SourceLocationName: Schema_String,
    tags: Schema_optionalKey(optionalRestJsonMember(__mapOf__string)),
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

export const GetChannelScheduleResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Items: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ScheduleEntry)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetChannelScheduleResponseContent = {
  readonly Items?: ReadonlyArray<ScheduleEntry>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const GetFunctionResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FunctionId: Schema_String,
    FunctionType: FunctionType,
    Description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    HttpRequestConfiguration: Schema_optionalKey(
      optionalRestJsonMember(HttpRequestConfiguration),
    ),
    AwsServiceRequestConfiguration: Schema_optionalKey(
      optionalRestJsonMember(AwsServiceRequestConfiguration),
    ),
    CustomOutputConfiguration: Schema_optionalKey(
      optionalRestJsonMember(CustomOutputConfiguration),
    ),
    ConcurrentExecutorConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ConcurrentExecutorConfiguration),
    ),
    SequentialExecutorConfiguration: Schema_optionalKey(
      optionalRestJsonMember(SequentialExecutorConfiguration),
    ),
    VastRequestConfiguration: Schema_optionalKey(
      optionalRestJsonMember(VastRequestConfiguration),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(__mapOf__string)),
    Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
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
  readonly tags?: __mapOf__string;
  readonly Arn?: typeof Schema_String.Type;
};

export const PutFunctionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FunctionId: Schema_String,
    FunctionType: FunctionType,
    Description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    HttpRequestConfiguration: Schema_optionalKey(
      optionalRestJsonMember(HttpRequestConfiguration),
    ),
    AwsServiceRequestConfiguration: Schema_optionalKey(
      optionalRestJsonMember(AwsServiceRequestConfiguration),
    ),
    CustomOutputConfiguration: Schema_optionalKey(
      optionalRestJsonMember(CustomOutputConfiguration),
    ),
    ConcurrentExecutorConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ConcurrentExecutorConfiguration),
    ),
    SequentialExecutorConfiguration: Schema_optionalKey(
      optionalRestJsonMember(SequentialExecutorConfiguration),
    ),
    VastRequestConfiguration: Schema_optionalKey(
      optionalRestJsonMember(VastRequestConfiguration),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(__mapOf__string)),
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
  readonly tags?: __mapOf__string;
  readonly Arn?: typeof Schema_String.Type;
};

export const Function1 = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FunctionId: Schema_String,
    FunctionType: FunctionType,
    Description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    HttpRequestConfiguration: Schema_optionalKey(
      optionalRestJsonMember(HttpRequestConfiguration),
    ),
    AwsServiceRequestConfiguration: Schema_optionalKey(
      optionalRestJsonMember(AwsServiceRequestConfiguration),
    ),
    CustomOutputConfiguration: Schema_optionalKey(
      optionalRestJsonMember(CustomOutputConfiguration),
    ),
    ConcurrentExecutorConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ConcurrentExecutorConfiguration),
    ),
    SequentialExecutorConfiguration: Schema_optionalKey(
      optionalRestJsonMember(SequentialExecutorConfiguration),
    ),
    VastRequestConfiguration: Schema_optionalKey(
      optionalRestJsonMember(VastRequestConfiguration),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(__mapOf__string)),
    Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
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
  readonly tags?: __mapOf__string;
  readonly Arn?: typeof Schema_String.Type;
};

export const ListAlertsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Items: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Alert))),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListAlertsResponseContent = {
  readonly Items?: ReadonlyArray<Alert>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const RequestOutputItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DashPlaylistSettings: Schema_optionalKey(
      optionalRestJsonMember(DashPlaylistSettings),
    ),
    HlsPlaylistSettings: Schema_optionalKey(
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
  Schema_Struct({
    DashPlaylistSettings: Schema_optionalKey(
      optionalRestJsonMember(DashPlaylistSettings),
    ),
    HlsPlaylistSettings: Schema_optionalKey(
      optionalRestJsonMember(HlsPlaylistSettings),
    ),
    ManifestName: Schema_String,
    PlaybackUrl: Schema_String,
    DualStackPlaybackUrl: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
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
  Schema_Struct({
    AvailMatchingCriteria: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AvailMatchingCriteria)),
    ),
    EndTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    StartTime: Schema_optionalKey(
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
  Schema_Struct({
    RetrievedAdExpirationSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    AvailMatchingCriteria: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AvailMatchingCriteria)),
    ),
  }).annotate({ identifier: "RecurringConsumption" }),
);

export type RecurringConsumption = {
  readonly RetrievedAdExpirationSeconds?: typeof Schema_Number.Type;
  readonly AvailMatchingCriteria?: ReadonlyArray<AvailMatchingCriteria>;
};

export const AdBreak = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MessageType: Schema_optionalKey(optionalRestJsonMember(MessageType)),
    OffsetMillis: Schema_Number.annotate({ default: 0 }).check(
      Schema_isFinite(),
    ),
    Slate: Schema_optionalKey(optionalRestJsonMember(SlateSource)),
    SpliceInsertMessage: Schema_optionalKey(
      optionalRestJsonMember(SpliceInsertMessage),
    ),
    TimeSignalMessage: Schema_optionalKey(
      optionalRestJsonMember(TimeSignalMessage),
    ),
    AdBreakMetadata: Schema_optionalKey(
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
  Schema_Struct({
    Transition: Transition,
    ClipRange: Schema_optionalKey(optionalRestJsonMember(ClipRange)),
  }).annotate({ identifier: "ScheduleConfiguration" }),
);

export type ScheduleConfiguration = {
  readonly Transition: Transition;
  readonly ClipRange?: ClipRange;
};

export const AdDecisionServerConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      HttpRequest: Schema_optionalKey(optionalRestJsonMember(HttpRequest)),
      VastResponse: Schema_optionalKey(optionalRestJsonMember(VastResponse)),
    }).annotate({ identifier: "AdDecisionServerConfiguration" }),
);

export type AdDecisionServerConfiguration = {
  readonly HttpRequest?: HttpRequest;
  readonly VastResponse?: VastResponse;
};

export const BeaconingConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClientSide: Schema_optionalKey(
      optionalRestJsonMember(ClientSideBeaconingConfiguration),
    ),
  }).annotate({ identifier: "BeaconingConfiguration" }),
);

export type BeaconingConfiguration = {
  readonly ClientSide?: ClientSideBeaconingConfiguration;
};

export const PreRollAdDecisionServerConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      VastResponse: Schema_optionalKey(
        optionalRestJsonMember(PreRollVastResponse),
      ),
    }).annotate({ identifier: "PreRollAdDecisionServerConfiguration" }),
  );

export type PreRollAdDecisionServerConfiguration = {
  readonly VastResponse?: PreRollVastResponse;
};

export const ListLiveSourcesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Items: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(LiveSource)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListLiveSourcesResponseContent = {
  readonly Items?: ReadonlyArray<LiveSource>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListVodSourcesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Items: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(VodSource)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListVodSourcesResponseContent = {
  readonly Items?: ReadonlyArray<VodSource>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListSourceLocationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Items: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SourceLocation)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListSourceLocationsResponseContent = {
  readonly Items?: ReadonlyArray<SourceLocation>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListFunctionsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Items: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Function1)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListFunctionsResponseContent = {
  readonly Items?: ReadonlyArray<Function1>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const CreateChannelRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ChannelName: Schema_String,
    FillerSlate: Schema_optionalKey(optionalRestJsonMember(SlateSource)),
    Outputs: Schema_Array(RequestOutputItem),
    PlaybackMode: PlaybackMode,
    tags: Schema_optionalKey(optionalRestJsonMember(__mapOf__string)),
    Tier: Schema_optionalKey(optionalRestJsonMember(Tier)),
    TimeShiftConfiguration: Schema_optionalKey(
      optionalRestJsonMember(TimeShiftConfiguration),
    ),
    Audiences: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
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
  Schema_Struct({
    ChannelName: Schema_String,
    FillerSlate: Schema_optionalKey(optionalRestJsonMember(SlateSource)),
    Outputs: Schema_Array(RequestOutputItem),
    TimeShiftConfiguration: Schema_optionalKey(
      optionalRestJsonMember(TimeShiftConfiguration),
    ),
    Audiences: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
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
    Schema_Struct({
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ChannelName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ChannelState: Schema_optionalKey(optionalRestJsonMember(ChannelState)),
      CreationTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      FillerSlate: Schema_optionalKey(optionalRestJsonMember(SlateSource)),
      LastModifiedTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      Outputs: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ResponseOutputItem)),
      ),
      PlaybackMode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      tags: Schema_optionalKey(optionalRestJsonMember(__mapOf__string)),
      Tier: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      TimeShiftConfiguration: Schema_optionalKey(
        optionalRestJsonMember(TimeShiftConfiguration),
      ),
      Audiences: Schema_optionalKey(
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
    Schema_Struct({
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ChannelName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ChannelState: Schema_optionalKey(optionalRestJsonMember(ChannelState)),
      CreationTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      FillerSlate: Schema_optionalKey(optionalRestJsonMember(SlateSource)),
      LastModifiedTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      Outputs: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ResponseOutputItem)),
      ),
      PlaybackMode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      tags: Schema_optionalKey(optionalRestJsonMember(__mapOf__string)),
      Tier: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      LogConfiguration: LogConfigurationForChannel,
      TimeShiftConfiguration: Schema_optionalKey(
        optionalRestJsonMember(TimeShiftConfiguration),
      ),
      Audiences: Schema_optionalKey(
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
  Schema_Struct({
    Arn: Schema_String,
    ChannelName: Schema_String,
    ChannelState: Schema_String,
    CreationTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    FillerSlate: Schema_optionalKey(optionalRestJsonMember(SlateSource)),
    LastModifiedTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Outputs: Schema_Array(ResponseOutputItem),
    PlaybackMode: Schema_String,
    tags: Schema_optionalKey(optionalRestJsonMember(__mapOf__string)),
    Tier: Schema_String,
    LogConfiguration: LogConfigurationForChannel,
    Audiences: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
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
    Schema_Struct({
      StartTime: Schema_optionalKey(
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
  Schema_Struct({
    SourceLocationName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    LiveSourceName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    VodSourceName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ClipRange: Schema_optionalKey(optionalRestJsonMember(ClipRange)),
    ScheduledStartTimeMillis: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    AdBreaks: Schema_optionalKey(optionalRestJsonMember(Schema_Array(AdBreak))),
    DurationMillis: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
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
};

export const LivePreRollConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AdDecisionServerUrl: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    MaxDurationSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    AdDecisionServerConfiguration: Schema_optionalKey(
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
    Schema_Struct({
      Items: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Channel))),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListChannelsResponseContent = {
  readonly Items?: ReadonlyArray<Channel>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const CreatePrefetchScheduleRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Consumption: Schema_optionalKey(
        optionalRestJsonMember(PrefetchConsumption),
      ),
      Name: Schema_String,
      PlaybackConfigurationName: Schema_String,
      Retrieval: Schema_optionalKey(optionalRestJsonMember(PrefetchRetrieval)),
      RecurringPrefetchConfiguration: Schema_optionalKey(
        optionalRestJsonMember(RecurringPrefetchConfiguration),
      ),
      ScheduleType: Schema_optionalKey(
        optionalRestJsonMember(PrefetchScheduleType),
      ),
      StreamId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      tags: Schema_optionalKey(optionalRestJsonMember(__mapOf__string)),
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
    Schema_Struct({
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Consumption: Schema_optionalKey(
        optionalRestJsonMember(PrefetchConsumption),
      ),
      Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      PlaybackConfigurationName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      Retrieval: Schema_optionalKey(optionalRestJsonMember(PrefetchRetrieval)),
      RecurringPrefetchConfiguration: Schema_optionalKey(
        optionalRestJsonMember(RecurringPrefetchConfiguration),
      ),
      ScheduleType: Schema_optionalKey(
        optionalRestJsonMember(PrefetchScheduleType),
      ),
      StreamId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      tags: Schema_optionalKey(optionalRestJsonMember(__mapOf__string)),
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
    Schema_Struct({
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Consumption: Schema_optionalKey(
        optionalRestJsonMember(PrefetchConsumption),
      ),
      Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      PlaybackConfigurationName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      Retrieval: Schema_optionalKey(optionalRestJsonMember(PrefetchRetrieval)),
      ScheduleType: Schema_optionalKey(
        optionalRestJsonMember(PrefetchScheduleType),
      ),
      RecurringPrefetchConfiguration: Schema_optionalKey(
        optionalRestJsonMember(RecurringPrefetchConfiguration),
      ),
      StreamId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      tags: Schema_optionalKey(optionalRestJsonMember(__mapOf__string)),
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
  Schema_Struct({
    Arn: Schema_String,
    Consumption: Schema_optionalKey(
      optionalRestJsonMember(PrefetchConsumption),
    ),
    Name: Schema_String,
    PlaybackConfigurationName: Schema_String,
    Retrieval: Schema_optionalKey(optionalRestJsonMember(PrefetchRetrieval)),
    ScheduleType: Schema_optionalKey(
      optionalRestJsonMember(PrefetchScheduleType),
    ),
    RecurringPrefetchConfiguration: Schema_optionalKey(
      optionalRestJsonMember(RecurringPrefetchConfiguration),
    ),
    StreamId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    tags: Schema_optionalKey(optionalRestJsonMember(__mapOf__string)),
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
  Schema_Struct({
    Audience: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    AlternateMedia: Schema_optionalKey(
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
    Schema_Struct({
      AdDecisionServerUrl: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      AvailSuppression: Schema_optionalKey(
        optionalRestJsonMember(AvailSuppression),
      ),
      Bumper: Schema_optionalKey(optionalRestJsonMember(Bumper)),
      CdnConfiguration: Schema_optionalKey(
        optionalRestJsonMember(CdnConfiguration),
      ),
      ConfigurationAliases: Schema_optionalKey(
        optionalRestJsonMember(ConfigurationAliasesResponse),
      ),
      DashConfiguration: Schema_optionalKey(
        optionalRestJsonMember(DashConfiguration),
      ),
      HlsConfiguration: Schema_optionalKey(
        optionalRestJsonMember(HlsConfiguration),
      ),
      InsertionMode: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_suspend(
            (): Schema_Codec<InsertionMode> => InsertionMode,
          ).annotate({ default: "STITCHED_ONLY" }),
        ),
      ),
      LivePreRollConfiguration: Schema_optionalKey(
        optionalRestJsonMember(LivePreRollConfiguration),
      ),
      LogConfiguration: Schema_optionalKey(
        optionalRestJsonMember(LogConfiguration),
      ),
      ManifestProcessingRules: Schema_optionalKey(
        optionalRestJsonMember(ManifestProcessingRules),
      ),
      Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      PersonalizationThresholdSeconds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      PlaybackConfigurationArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      PlaybackEndpointPrefix: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      DualStackPlaybackEndpointPrefix: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      SessionInitializationEndpointPrefix: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      DualStackSessionInitializationEndpointPrefix: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      SlateAdUrl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      tags: Schema_optionalKey(optionalRestJsonMember(__mapOf__string)),
      TranscodeProfileName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      VideoContentSourceUrl: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      AdConditioningConfiguration: Schema_optionalKey(
        optionalRestJsonMember(AdConditioningConfiguration),
      ),
      AdDecisionServerConfiguration: Schema_optionalKey(
        optionalRestJsonMember(AdDecisionServerConfiguration),
      ),
      YieldOptimizationConfiguration: Schema_optionalKey(
        optionalRestJsonMember(YieldOptimizationConfiguration),
      ),
      FunctionMapping: Schema_optionalKey(
        optionalRestJsonMember(FunctionMapping),
      ),
      AdsPersonalizationTimeouts: Schema_optionalKey(
        optionalRestJsonMember(AdsPersonalizationTimeouts),
      ),
      AdsPersonalizationConcurrency: Schema_optionalKey(
        optionalRestJsonMember(AdsPersonalizationConcurrency),
      ),
      BeaconingConfiguration: Schema_optionalKey(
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
    Schema_Struct({
      AdDecisionServerUrl: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      AvailSuppression: Schema_optionalKey(
        optionalRestJsonMember(AvailSuppression),
      ),
      Bumper: Schema_optionalKey(optionalRestJsonMember(Bumper)),
      CdnConfiguration: Schema_optionalKey(
        optionalRestJsonMember(CdnConfiguration),
      ),
      ConfigurationAliases: Schema_optionalKey(
        optionalRestJsonMember(ConfigurationAliasesRequest),
      ),
      DashConfiguration: Schema_optionalKey(
        optionalRestJsonMember(DashConfigurationForPut),
      ),
      InsertionMode: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_suspend(
            (): Schema_Codec<InsertionMode> => InsertionMode,
          ).annotate({ default: "STITCHED_ONLY" }),
        ),
      ),
      LivePreRollConfiguration: Schema_optionalKey(
        optionalRestJsonMember(LivePreRollConfiguration),
      ),
      ManifestProcessingRules: Schema_optionalKey(
        optionalRestJsonMember(ManifestProcessingRules),
      ),
      Name: Schema_String,
      PersonalizationThresholdSeconds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      SlateAdUrl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      tags: Schema_optionalKey(optionalRestJsonMember(__mapOf__string)),
      TranscodeProfileName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      VideoContentSourceUrl: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      AdConditioningConfiguration: Schema_optionalKey(
        optionalRestJsonMember(AdConditioningConfiguration),
      ),
      AdDecisionServerConfiguration: Schema_optionalKey(
        optionalRestJsonMember(AdDecisionServerConfiguration),
      ),
      YieldOptimizationConfiguration: Schema_optionalKey(
        optionalRestJsonMember(YieldOptimizationConfiguration),
      ),
      FunctionMapping: Schema_optionalKey(
        optionalRestJsonMember(FunctionMapping),
      ),
      AdsPersonalizationTimeouts: Schema_optionalKey(
        optionalRestJsonMember(AdsPersonalizationTimeouts),
      ),
      AdsPersonalizationConcurrency: Schema_optionalKey(
        optionalRestJsonMember(AdsPersonalizationConcurrency),
      ),
      BeaconingConfiguration: Schema_optionalKey(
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
  Schema_Struct({
    AdDecisionServerUrl: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    AvailSuppression: Schema_optionalKey(
      optionalRestJsonMember(AvailSuppression),
    ),
    Bumper: Schema_optionalKey(optionalRestJsonMember(Bumper)),
    CdnConfiguration: Schema_optionalKey(
      optionalRestJsonMember(CdnConfiguration),
    ),
    ConfigurationAliases: Schema_optionalKey(
      optionalRestJsonMember(ConfigurationAliasesResponse),
    ),
    DashConfiguration: Schema_optionalKey(
      optionalRestJsonMember(DashConfiguration),
    ),
    HlsConfiguration: Schema_optionalKey(
      optionalRestJsonMember(HlsConfiguration),
    ),
    InsertionMode: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_suspend(
          (): Schema_Codec<InsertionMode> => InsertionMode,
        ).annotate({ default: "STITCHED_ONLY" }),
      ),
    ),
    LivePreRollConfiguration: Schema_optionalKey(
      optionalRestJsonMember(LivePreRollConfiguration),
    ),
    LogConfiguration: Schema_optionalKey(
      optionalRestJsonMember(LogConfiguration),
    ),
    ManifestProcessingRules: Schema_optionalKey(
      optionalRestJsonMember(ManifestProcessingRules),
    ),
    Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    PersonalizationThresholdSeconds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    PlaybackConfigurationArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    PlaybackEndpointPrefix: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    DualStackPlaybackEndpointPrefix: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    SessionInitializationEndpointPrefix: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    DualStackSessionInitializationEndpointPrefix: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    SlateAdUrl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    tags: Schema_optionalKey(optionalRestJsonMember(__mapOf__string)),
    TranscodeProfileName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    VideoContentSourceUrl: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    AdConditioningConfiguration: Schema_optionalKey(
      optionalRestJsonMember(AdConditioningConfiguration),
    ),
    AdDecisionServerConfiguration: Schema_optionalKey(
      optionalRestJsonMember(AdDecisionServerConfiguration),
    ),
    YieldOptimizationConfiguration: Schema_optionalKey(
      optionalRestJsonMember(YieldOptimizationConfiguration),
    ),
    FunctionMapping: Schema_optionalKey(
      optionalRestJsonMember(FunctionMapping),
    ),
    AdsPersonalizationTimeouts: Schema_optionalKey(
      optionalRestJsonMember(AdsPersonalizationTimeouts),
    ),
    AdsPersonalizationConcurrency: Schema_optionalKey(
      optionalRestJsonMember(AdsPersonalizationConcurrency),
    ),
    BeaconingConfiguration: Schema_optionalKey(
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
    Schema_Struct({
      Items: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(PrefetchSchedule)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListPrefetchSchedulesResponseContent = {
  readonly Items?: ReadonlyArray<PrefetchSchedule>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const CreateProgramRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AdBreaks: Schema_optionalKey(optionalRestJsonMember(Schema_Array(AdBreak))),
    ChannelName: Schema_String,
    LiveSourceName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ProgramName: Schema_String,
    ScheduleConfiguration: ScheduleConfiguration,
    SourceLocationName: Schema_String,
    VodSourceName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    AudienceMedia: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AudienceMedia)),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(__mapOf__string)),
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
  readonly tags?: __mapOf__string;
};

export const CreateProgramResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AdBreaks: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AdBreak)),
      ),
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ChannelName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      CreationTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LiveSourceName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ProgramName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ScheduledStartTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      SourceLocationName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      VodSourceName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ClipRange: Schema_optionalKey(optionalRestJsonMember(ClipRange)),
      DurationMillis: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      AudienceMedia: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AudienceMedia)),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(__mapOf__string)),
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
  readonly tags?: __mapOf__string;
};

export const UpdateProgramRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AdBreaks: Schema_optionalKey(optionalRestJsonMember(Schema_Array(AdBreak))),
    ChannelName: Schema_String,
    ProgramName: Schema_String,
    ScheduleConfiguration: UpdateProgramScheduleConfiguration,
    AudienceMedia: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AudienceMedia)),
    ),
  }),
);

export type UpdateProgramRequest = {
  readonly AdBreaks?: ReadonlyArray<AdBreak>;
  readonly ChannelName: typeof Schema_String.Type;
  readonly ProgramName: typeof Schema_String.Type;
  readonly ScheduleConfiguration: UpdateProgramScheduleConfiguration;
  readonly AudienceMedia?: ReadonlyArray<AudienceMedia>;
};

export const UpdateProgramResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AdBreaks: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AdBreak)),
      ),
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ChannelName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      CreationTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      ProgramName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      SourceLocationName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      VodSourceName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      LiveSourceName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ClipRange: Schema_optionalKey(optionalRestJsonMember(ClipRange)),
      DurationMillis: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      ScheduledStartTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      AudienceMedia: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AudienceMedia)),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(__mapOf__string)),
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
  readonly tags?: __mapOf__string;
};

export const ListPlaybackConfigurationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Items: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(PlaybackConfiguration)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListPlaybackConfigurationsResponseContent = {
  readonly Items?: ReadonlyArray<PlaybackConfiguration>;
  readonly NextToken?: typeof Schema_String.Type;
};
