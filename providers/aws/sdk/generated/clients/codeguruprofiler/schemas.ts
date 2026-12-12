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
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  isUnique as Schema_isUnique,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  Uint8Array as Schema_Uint8Array,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\w-]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}",
      "u",
    ),
  ),
);

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const InternalServerException = ConflictException;

export type InternalServerException = typeof InternalServerException.Type;

export const ResourceNotFoundException = ConflictException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ServiceQuotaExceededException = ConflictException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const ThrottlingException = ConflictException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const ValidationException = ConflictException;

export type ValidationException = typeof ValidationException.Type;

export const DeleteProfilingGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      profilingGroupName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern,
      ),
    }),
);

export type DeleteProfilingGroupRequest =
  typeof DeleteProfilingGroupRequest.Type;

export const DescribeProfilingGroupRequest = DeleteProfilingGroupRequest;

export type DescribeProfilingGroupRequest =
  typeof DescribeProfilingGroupRequest.Type;

export const GetFindingsReportAccountSummaryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
      dailyReportsOnly: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }),
  );

export type GetFindingsReportAccountSummaryRequest =
  typeof GetFindingsReportAccountSummaryRequest.Type;

export const GetNotificationConfigurationRequest = DeleteProfilingGroupRequest;

export type GetNotificationConfigurationRequest =
  typeof GetNotificationConfigurationRequest.Type;

export const GetPolicyRequest = DeleteProfilingGroupRequest;

export type GetPolicyRequest = typeof GetPolicyRequest.Type;

export const GetPolicyResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    policy: Schema_String,
    revisionId: Schema_String.check(schemaPattern_2),
  }),
);

export type GetPolicyResponseContent = typeof GetPolicyResponseContent.Type;

export const GetProfileRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    profilingGroupName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
    startTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    period: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    endTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    maxDepth: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(10000).annotate({
            expected: "a value less than or equal to 10000",
          }),
        ),
      ),
    ),
    accept: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type GetProfileRequest = typeof GetProfileRequest.Type;

export const GetProfileResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    profile: Schema_Uint8Array.annotate({ expected: "Uint8Array" }),
    contentType: Schema_String,
    contentEncoding: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type GetProfileResponse = typeof GetProfileResponse.Type;

export const GetRecommendationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    profilingGroupName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
    startTime: Schema_String.annotate({ format: "date-time" }),
    endTime: Schema_String.annotate({ format: "date-time" }),
    locale: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type GetRecommendationsRequest = typeof GetRecommendationsRequest.Type;

export const ListFindingsReportsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    profilingGroupName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
    startTime: Schema_String.annotate({ format: "date-time" }),
    endTime: Schema_String.annotate({ format: "date-time" }),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    dailyReportsOnly: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }),
);

export type ListFindingsReportsRequest = typeof ListFindingsReportsRequest.Type;

export const ListProfilingGroupsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    includeDescription: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }),
);

export type ListProfilingGroupsRequest = typeof ListProfilingGroupsRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const PostAgentProfileRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    profilingGroupName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
    agentProfile: Schema_Uint8Array.annotate({ expected: "Uint8Array" }),
    profileToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    contentType: Schema_String,
  }),
);

export type PostAgentProfileRequest = typeof PostAgentProfileRequest.Type;

export const PutPermissionResponseContent = GetPolicyResponseContent;

export type PutPermissionResponseContent =
  typeof PutPermissionResponseContent.Type;

export const RemoveNotificationChannelRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      profilingGroupName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern,
      ),
      channelId: Schema_String.check(schemaPattern_2),
    }),
  );

export type RemoveNotificationChannelRequest =
  typeof RemoveNotificationChannelRequest.Type;

export const RemovePermissionResponseContent = GetPolicyResponseContent;

export type RemovePermissionResponseContent =
  typeof RemovePermissionResponseContent.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String,
    tagKeys: Schema_Array(Schema_String),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const AggregationPeriod = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AggregationPeriod" }),
);

export type AggregationPeriod = typeof AggregationPeriod.Type;

export const TimestampStructure = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    value: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "TimestampStructure" }),
);

export type TimestampStructure = typeof TimestampStructure.Type;

export const Metadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "Metadata",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Metadata = typeof Metadata.Type;

export const AgentParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "AgentParameters",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type AgentParameters = typeof AgentParameters.Type;

export const ComputePlatform = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ComputePlatform" }),
);

export type ComputePlatform = typeof ComputePlatform.Type;

export const AgentOrchestrationConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    profilingEnabled: Schema_Boolean,
  }).annotate({ identifier: "AgentOrchestrationConfig" }),
);

export type AgentOrchestrationConfig = typeof AgentOrchestrationConfig.Type;

export const TagsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "TagsMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagsMap = typeof TagsMap.Type;

export const FindingsReportSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    profilingGroupName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    profileStartTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    profileEndTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    totalNumberOfFindings: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "FindingsReportSummary" }),
);

export type FindingsReportSummary = typeof FindingsReportSummary.Type;

export const OrderBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OrderBy" }),
);

export type OrderBy = typeof OrderBy.Type;

export const ProfileTime = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    start: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "ProfileTime" }),
);

export type ProfileTime = typeof ProfileTime.Type;

export const ActionGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ActionGroup" }),
);

export type ActionGroup = typeof ActionGroup.Type;

export const FeedbackType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FeedbackType" }),
);

export type FeedbackType = typeof FeedbackType.Type;

export const EventPublisher = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EventPublisher" }),
);

export type EventPublisher = typeof EventPublisher.Type;

export const MetricType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MetricType" }),
);

export type MetricType = typeof MetricType.Type;

export const Pattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    resolutionSteps: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    targetFrames: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_Array(Schema_String))),
    ),
    thresholdPercent: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    countersToAggregate: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "Pattern" }),
);

export type Pattern = typeof Pattern.Type;

export const Match = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    targetFramesIndex: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    frameAddress: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    thresholdBreachValue: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "Match" }),
);

export type Match = typeof Match.Type;

export const AggregatedProfileTime = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    start: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    period: Schema_optionalKey(optionalRestJsonMember(AggregationPeriod)),
  }).annotate({ identifier: "AggregatedProfileTime" }),
);

export type AggregatedProfileTime = typeof AggregatedProfileTime.Type;

export const UnprocessedEndTimeMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Array(TimestampStructure)).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "UnprocessedEndTimeMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type UnprocessedEndTimeMap = typeof UnprocessedEndTimeMap.Type;

export const ConfigureAgentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    profilingGroupName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
    fleetInstanceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
    metadata: Schema_optionalKey(optionalRestJsonMember(Metadata)),
  }),
);

export type ConfigureAgentRequest = typeof ConfigureAgentRequest.Type;

export const AgentConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    shouldProfile: Schema_Boolean,
    periodInSeconds: Schema_Number.check(Schema_isFinite()),
    agentParameters: Schema_optionalKey(
      optionalRestJsonMember(AgentParameters),
    ),
  }),
);

export type AgentConfiguration = typeof AgentConfiguration.Type;

export const UpdateProfilingGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      profilingGroupName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern,
      ),
      agentOrchestrationConfig: AgentOrchestrationConfig,
    }),
);

export type UpdateProfilingGroupRequest =
  typeof UpdateProfilingGroupRequest.Type;

export const CreateProfilingGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      profilingGroupName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern,
      ),
      computePlatform: Schema_optionalKey(
        optionalRestJsonMember(ComputePlatform),
      ),
      clientToken: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      agentOrchestrationConfig: Schema_optionalKey(
        optionalRestJsonMember(AgentOrchestrationConfig),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
    }),
);

export type CreateProfilingGroupRequest =
  typeof CreateProfilingGroupRequest.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String,
    tags: TagsMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const GetFindingsReportAccountSummaryResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      reportSummaries: Schema_Array(FindingsReportSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type GetFindingsReportAccountSummaryResponseContent =
  typeof GetFindingsReportAccountSummaryResponseContent.Type;

export const ListFindingsReportsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      findingsReportSummaries: Schema_Array(FindingsReportSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type ListFindingsReportsResponseContent =
  typeof ListFindingsReportsResponseContent.Type;

export const ListProfileTimesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    profilingGroupName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
    startTime: Schema_String.annotate({ format: "date-time" }),
    endTime: Schema_String.annotate({ format: "date-time" }),
    period: AggregationPeriod,
    orderBy: Schema_optionalKey(optionalRestJsonMember(OrderBy)),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
  }),
);

export type ListProfileTimesRequest = typeof ListProfileTimesRequest.Type;

export const ListProfileTimesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      profileTimes: Schema_Array(ProfileTime),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
      ),
    }),
);

export type ListProfileTimesResponseContent =
  typeof ListProfileTimesResponseContent.Type;

export const PutPermissionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    profilingGroupName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
    actionGroup: ActionGroup,
    principals: Schema_Array(Schema_String).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(50),
    ),
    revisionId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
  }),
);

export type PutPermissionRequest = typeof PutPermissionRequest.Type;

export const RemovePermissionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    profilingGroupName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
    actionGroup: ActionGroup,
    revisionId: Schema_String.check(schemaPattern_2),
  }),
);

export type RemovePermissionRequest = typeof RemovePermissionRequest.Type;

export const SubmitFeedbackRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    profilingGroupName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
    anomalyInstanceId: Schema_String.check(schemaPattern_2),
    type: FeedbackType,
    comment: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type SubmitFeedbackRequest = typeof SubmitFeedbackRequest.Type;

export const UserFeedback = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: FeedbackType,
  }).annotate({ identifier: "UserFeedback" }),
);

export type UserFeedback = typeof UserFeedback.Type;

export const Channel = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    uri: Schema_String,
    eventPublishers: Schema_Array(EventPublisher).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(1),
      Schema_isUnique().annotate({ expected: "an array with unique items" }),
    ),
  }).annotate({ identifier: "Channel" }),
);

export type Channel = typeof Channel.Type;

export const FrameMetric = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    frameName: Schema_String,
    type: MetricType,
    threadStates: Schema_Array(Schema_String),
  }).annotate({ identifier: "FrameMetric" }),
);

export type FrameMetric = typeof FrameMetric.Type;

export const Metric = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    frameName: Schema_String,
    type: MetricType,
    threadStates: Schema_Array(Schema_String),
  }).annotate({ identifier: "Metric" }),
);

export type Metric = typeof Metric.Type;

export const Recommendation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    allMatchesCount: Schema_Number.check(Schema_isFinite()),
    allMatchesSum: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    pattern: Pattern,
    topMatches: Schema_Array(Match),
    startTime: Schema_String.annotate({ format: "date-time" }),
    endTime: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "Recommendation" }),
);

export type Recommendation = typeof Recommendation.Type;

export const ProfilingStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    latestAgentProfileReportedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    latestAggregatedProfile: Schema_optionalKey(
      optionalRestJsonMember(AggregatedProfileTime),
    ),
    latestAgentOrchestratedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "ProfilingStatus" }),
);

export type ProfilingStatus = typeof ProfilingStatus.Type;

export const AnomalyInstance = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String,
    startTime: Schema_String.annotate({ format: "date-time" }),
    endTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    userFeedback: Schema_optionalKey(optionalRestJsonMember(UserFeedback)),
  }).annotate({ identifier: "AnomalyInstance" }),
);

export type AnomalyInstance = typeof AnomalyInstance.Type;

export const AddNotificationChannelsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      profilingGroupName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern,
      ),
      channels: Schema_Array(Channel).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(2),
        Schema_isUnique().annotate({ expected: "an array with unique items" }),
      ),
    }),
);

export type AddNotificationChannelsRequest =
  typeof AddNotificationChannelsRequest.Type;

export const NotificationConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    channels: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Channel).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(2),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "NotificationConfiguration" }),
);

export type NotificationConfiguration = typeof NotificationConfiguration.Type;

export const BatchGetFrameMetricDataRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      profilingGroupName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern,
      ),
      startTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      endTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      period: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
      targetResolution: Schema_optionalKey(
        optionalRestJsonMember(AggregationPeriod),
      ),
      frameMetrics: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(FrameMetric)),
      ),
    }),
);

export type BatchGetFrameMetricDataRequest =
  typeof BatchGetFrameMetricDataRequest.Type;

export const FrameMetricDatum = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    frameMetric: FrameMetric,
    values: Schema_Array(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "FrameMetricDatum" }),
);

export type FrameMetricDatum = typeof FrameMetricDatum.Type;

export const ProfilingGroupDescription1 = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    agentOrchestrationConfig: Schema_optionalKey(
      optionalRestJsonMember(AgentOrchestrationConfig),
    ),
    arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    profilingStatus: Schema_optionalKey(
      optionalRestJsonMember(ProfilingStatus),
    ),
    computePlatform: Schema_optionalKey(
      optionalRestJsonMember(ComputePlatform),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
  }),
);

export type ProfilingGroupDescription1 = typeof ProfilingGroupDescription1.Type;

export const ProfilingGroupDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    agentOrchestrationConfig: Schema_optionalKey(
      optionalRestJsonMember(AgentOrchestrationConfig),
    ),
    arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    profilingStatus: Schema_optionalKey(
      optionalRestJsonMember(ProfilingStatus),
    ),
    computePlatform: Schema_optionalKey(
      optionalRestJsonMember(ComputePlatform),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
  }).annotate({ identifier: "ProfilingGroupDescription" }),
);

export type ProfilingGroupDescription = typeof ProfilingGroupDescription.Type;

export const Anomaly = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    metric: Metric,
    reason: Schema_String,
    instances: Schema_Array(AnomalyInstance),
  }).annotate({ identifier: "Anomaly" }),
);

export type Anomaly = typeof Anomaly.Type;

export const AddNotificationChannelsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      notificationConfiguration: Schema_optionalKey(
        optionalRestJsonMember(NotificationConfiguration),
      ),
    }),
  );

export type AddNotificationChannelsResponseContent =
  typeof AddNotificationChannelsResponseContent.Type;

export const GetNotificationConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      notificationConfiguration: NotificationConfiguration,
    }),
  );

export type GetNotificationConfigurationResponseContent =
  typeof GetNotificationConfigurationResponseContent.Type;

export const RemoveNotificationChannelResponseContent =
  AddNotificationChannelsResponseContent;

export type RemoveNotificationChannelResponseContent =
  typeof RemoveNotificationChannelResponseContent.Type;

export const BatchGetFrameMetricDataResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      startTime: Schema_String.annotate({ format: "date-time" }),
      endTime: Schema_String.annotate({ format: "date-time" }),
      resolution: AggregationPeriod,
      endTimes: Schema_Array(TimestampStructure),
      unprocessedEndTimes: UnprocessedEndTimeMap,
      frameMetricData: Schema_Array(FrameMetricDatum),
    }),
  );

export type BatchGetFrameMetricDataResponseContent =
  typeof BatchGetFrameMetricDataResponseContent.Type;

export const ListProfilingGroupsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      profilingGroupNames: Schema_Array(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
      profilingGroups: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ProfilingGroupDescription)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type ListProfilingGroupsResponseContent =
  typeof ListProfilingGroupsResponseContent.Type;

export const GetRecommendationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      profilingGroupName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern,
      ),
      profileStartTime: Schema_String.annotate({ format: "date-time" }),
      profileEndTime: Schema_String.annotate({ format: "date-time" }),
      recommendations: Schema_Array(Recommendation),
      anomalies: Schema_Array(Anomaly),
    }),
  );

export type GetRecommendationsResponseContent =
  typeof GetRecommendationsResponseContent.Type;
