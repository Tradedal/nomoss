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
  isMaxProperties as Schema_isMaxProperties,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isMinProperties as Schema_isMinProperties,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Never as Schema_Never,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-5][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}$",
      "u",
    ),
  ),
);

export const BatchGetTracesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TraceIds: Schema_Array(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(35)),
    ),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type BatchGetTracesRequest = typeof BatchGetTracesRequest.Type;

export const InvalidRequestException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type InvalidRequestException = typeof InvalidRequestException.Type;

export const ThrottledException = InvalidRequestException;

export type ThrottledException = typeof ThrottledException.Type;

export const CancelTraceRetrievalRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      RetrievalToken: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(1020),
      ),
    }),
);

export type CancelTraceRetrievalRequest =
  typeof CancelTraceRetrievalRequest.Type;

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ResourceName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1011),
        ),
      ),
    ),
  }),
);

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const RuleLimitExceededException = InvalidRequestException;

export type RuleLimitExceededException = typeof RuleLimitExceededException.Type;

export const DeleteGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GroupName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(32)),
      ),
    ),
    GroupARN: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(400)),
      ),
    ),
  }),
);

export type DeleteGroupRequest = typeof DeleteGroupRequest.Type;

export const DeleteResourcePolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PolicyName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern,
      ),
      PolicyRevisionId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
);

export type DeleteResourcePolicyRequest =
  typeof DeleteResourcePolicyRequest.Type;

export const InvalidPolicyRevisionIdException = InvalidRequestException;

export type InvalidPolicyRevisionIdException =
  typeof InvalidPolicyRevisionIdException.Type;

export const DeleteSamplingRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RuleName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    RuleARN: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type DeleteSamplingRuleRequest = typeof DeleteSamplingRuleRequest.Type;

export const GetEncryptionConfigRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Never),
);

export type GetEncryptionConfigRequest = typeof GetEncryptionConfigRequest.Type;

export const GetGroupRequest = DeleteGroupRequest;

export type GetGroupRequest = typeof GetGroupRequest.Type;

export const GetGroupsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(100)),
      ),
    ),
  }),
);

export type GetGroupsRequest = typeof GetGroupsRequest.Type;

export const GetIndexingRulesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type GetIndexingRulesRequest = typeof GetIndexingRulesRequest.Type;

export const GetInsightRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InsightId: Schema_String.check(schemaPattern_2),
  }),
);

export type GetInsightRequest = typeof GetInsightRequest.Type;

export const GetInsightEventsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InsightId: Schema_String.check(schemaPattern_2),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2000),
        ),
      ),
    ),
  }),
);

export type GetInsightEventsRequest = typeof GetInsightEventsRequest.Type;

export const GetInsightImpactGraphRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InsightId: Schema_String.check(schemaPattern_2),
      StartTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      EndTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2000),
          ),
        ),
      ),
    }),
);

export type GetInsightImpactGraphRequest =
  typeof GetInsightImpactGraphRequest.Type;

export const GetRetrievedTracesGraphRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      RetrievalToken: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(1020),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type GetRetrievedTracesGraphRequest =
  typeof GetRetrievedTracesGraphRequest.Type;

export const GetSamplingRulesRequest = GetIndexingRulesRequest;

export type GetSamplingRulesRequest = typeof GetSamplingRulesRequest.Type;

export const GetSamplingStatisticSummariesRequest = GetIndexingRulesRequest;

export type GetSamplingStatisticSummariesRequest =
  typeof GetSamplingStatisticSummariesRequest.Type;

export const GetServiceGraphRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StartTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    EndTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    GroupName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(32)),
      ),
    ),
    GroupARN: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(400)),
      ),
    ),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type GetServiceGraphRequest = typeof GetServiceGraphRequest.Type;

export const GetTimeSeriesServiceStatisticsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      StartTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      EndTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      GroupName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(32),
          ),
        ),
      ),
      GroupARN: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(400),
          ),
        ),
      ),
      EntitySelectorExpression: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
      Period: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      ForecastStatistics: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetTimeSeriesServiceStatisticsRequest =
  typeof GetTimeSeriesServiceStatisticsRequest.Type;

export const GetTraceGraphRequest = BatchGetTracesRequest;

export type GetTraceGraphRequest = typeof GetTraceGraphRequest.Type;

export const GetTraceSegmentDestinationRequest = GetEncryptionConfigRequest;

export type GetTraceSegmentDestinationRequest =
  typeof GetTraceSegmentDestinationRequest.Type;

export const ListResourcePoliciesRequest = GetGroupsRequest;

export type ListResourcePoliciesRequest =
  typeof ListResourcePoliciesRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
    ),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const PutResourcePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PolicyName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
    PolicyDocument: Schema_String,
    PolicyRevisionId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    BypassPolicyLockoutCheck: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }),
);

export type PutResourcePolicyRequest = typeof PutResourcePolicyRequest.Type;

export const LockoutPreventionException = InvalidRequestException;

export type LockoutPreventionException = typeof LockoutPreventionException.Type;

export const MalformedPolicyDocumentException = InvalidRequestException;

export type MalformedPolicyDocumentException =
  typeof MalformedPolicyDocumentException.Type;

export const PolicyCountLimitExceededException = InvalidRequestException;

export type PolicyCountLimitExceededException =
  typeof PolicyCountLimitExceededException.Type;

export const PolicySizeLimitExceededException = InvalidRequestException;

export type PolicySizeLimitExceededException =
  typeof PolicySizeLimitExceededException.Type;

export const PutTraceSegmentsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TraceSegmentDocuments: Schema_Array(Schema_String),
  }),
);

export type PutTraceSegmentsRequest = typeof PutTraceSegmentsRequest.Type;

export const StartTraceRetrievalRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TraceIds: Schema_Array(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(35)),
    ).check(Schema_isMinLength(0), Schema_isMaxLength(100)),
    StartTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    EndTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }),
);

export type StartTraceRetrievalRequest = typeof StartTraceRetrievalRequest.Type;

export const StartTraceRetrievalResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RetrievalToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1020),
          ),
        ),
      ),
    }),
  );

export type StartTraceRetrievalResponseContent =
  typeof StartTraceRetrievalResponseContent.Type;

export const TooManyTagsException = ResourceNotFoundException;

export type TooManyTagsException = typeof TooManyTagsException.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
    ),
    TagKeys: Schema_Array(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const InsightsConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InsightsEnabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    NotificationsEnabled: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "InsightsConfiguration" }),
);

export type InsightsConfiguration = typeof InsightsConfiguration.Type;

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

export const InsightState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InsightState" }),
);

export type InsightState = typeof InsightState.Type;

export const RetrievalStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RetrievalStatus" }),
);

export type RetrievalStatus = typeof RetrievalStatus.Type;

export const SamplingStatisticSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RuleName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Timestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    RequestCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    BorrowCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    SampledCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "SamplingStatisticSummary" }),
);

export type SamplingStatisticSummary = typeof SamplingStatisticSummary.Type;

export const SamplingStatisticsDocument = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RuleName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(32),
    ),
    ClientID: Schema_String.check(
      Schema_isMinCodePoints(24),
      Schema_isMaxCodePoints(24),
    ),
    Timestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    RequestCount: Schema_Number.annotate({ default: 0 }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    SampledCount: Schema_Number.annotate({ default: 0 }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    BorrowCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "SamplingStatisticsDocument" }),
);

export type SamplingStatisticsDocument = typeof SamplingStatisticsDocument.Type;

export const SamplingBoostStatisticsDocument = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      RuleName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(32),
      ),
      ServiceName: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(64),
      ),
      Timestamp: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      AnomalyCount: Schema_Number.annotate({ default: 0 }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
      TotalCount: Schema_Number.annotate({ default: 0 }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
      SampledAnomalyCount: Schema_Number.annotate({ default: 0 }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    }).annotate({ identifier: "SamplingBoostStatisticsDocument" }),
);

export type SamplingBoostStatisticsDocument =
  typeof SamplingBoostStatisticsDocument.Type;

export const UnprocessedStatistics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RuleName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ErrorCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "UnprocessedStatistics" }),
);

export type UnprocessedStatistics = typeof UnprocessedStatistics.Type;

export const TraceSegmentDestination = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TraceSegmentDestination" }),
);

export type TraceSegmentDestination = typeof TraceSegmentDestination.Type;

export const TraceSegmentDestinationStatus = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "TraceSegmentDestinationStatus" }),
);

export type TraceSegmentDestinationStatus =
  typeof TraceSegmentDestinationStatus.Type;

export const TimeRangeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TimeRangeType" }),
);

export type TimeRangeType = typeof TimeRangeType.Type;

export const ResourcePolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PolicyName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
    PolicyDocument: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    PolicyRevisionId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    LastUpdatedTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ResourcePolicy" }),
);

export type ResourcePolicy = typeof ResourcePolicy.Type;

export const TraceFormatType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TraceFormatType" }),
);

export type TraceFormatType = typeof TraceFormatType.Type;

export const EncryptionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EncryptionType" }),
);

export type EncryptionType = typeof EncryptionType.Type;

export const UnprocessedTraceSegment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ErrorCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "UnprocessedTraceSegment" }),
);

export type UnprocessedTraceSegment = typeof UnprocessedTraceSegment.Type;

export const CloudWatchLogsConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SpansLogGroupKmsKeyId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
    }).annotate({ identifier: "CloudWatchLogsConfiguration" }),
);

export type CloudWatchLogsConfiguration =
  typeof CloudWatchLogsConfiguration.Type;

export const Segment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Document: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
  }).annotate({ identifier: "Segment" }),
);

export type Segment = typeof Segment.Type;

export const AttributeMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(32)),
  ).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(5).annotate({
      expected: "a value with at most 5 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(32)),
    ).annotate({
      identifier: "AttributeMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type AttributeMap = typeof AttributeMap.Type;

export const SamplingRateBoost = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MaxRate: Schema_Number.annotate({ format: "double", default: 0 }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(1).annotate({
        expected: "a value less than or equal to 1",
      }),
    ),
    CooldownWindowMinutes: Schema_Number.annotate({ default: 0 }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  }).annotate({ identifier: "SamplingRateBoost" }),
);

export type SamplingRateBoost = typeof SamplingRateBoost.Type;

export const EncryptionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EncryptionStatus" }),
);

export type EncryptionStatus = typeof EncryptionStatus.Type;

export const ServiceId = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Names: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    AccountId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Type: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ServiceId" }),
);

export type ServiceId = typeof ServiceId.Type;

export const InsightCategory = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InsightCategory" }),
);

export type InsightCategory = typeof InsightCategory.Type;

export const RequestImpactStatistics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FaultCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    OkCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    TotalCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "RequestImpactStatistics" }),
);

export type RequestImpactStatistics = typeof RequestImpactStatistics.Type;

export const InsightImpactGraphEdge = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ReferenceId: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "InsightImpactGraphEdge" }),
);

export type InsightImpactGraphEdge = typeof InsightImpactGraphEdge.Type;

export const GraphLink = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ReferenceType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    SourceTraceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    DestinationTraceIds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(35),
          ),
        ),
      ),
    ),
  }).annotate({ identifier: "GraphLink" }),
);

export type GraphLink = typeof GraphLink.Type;

export const SamplingBoost = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BoostRate: Schema_Number.annotate({ format: "double", default: 0 }).check(
      Schema_isFinite(),
    ),
    BoostRateTTL: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "SamplingBoost" }),
);

export type SamplingBoost = typeof SamplingBoost.Type;

export const HistogramEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Value: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
    ),
    Count: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "HistogramEntry" }),
);

export type HistogramEntry = typeof HistogramEntry.Type;

export const ForecastStatistics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FaultCountHigh: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    FaultCountLow: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "ForecastStatistics" }),
);

export type ForecastStatistics = typeof ForecastStatistics.Type;

export const SamplingStrategyName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SamplingStrategyName" }),
);

export type SamplingStrategyName = typeof SamplingStrategyName.Type;

export const Http = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HttpURL: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    HttpStatus: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    HttpMethod: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    UserAgent: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ClientIp: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Http" }),
);

export type Http = typeof Http.Type;

export const ResourceARNDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ARN: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ResourceARNDetail" }),
);

export type ResourceARNDetail = typeof ResourceARNDetail.Type;

export const InstanceIdDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "InstanceIdDetail" }),
);

export type InstanceIdDetail = typeof InstanceIdDetail.Type;

export const AvailabilityZoneDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "AvailabilityZoneDetail" }),
);

export type AvailabilityZoneDetail = typeof AvailabilityZoneDetail.Type;

export const Span = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(16)),
      ),
    ),
    Document: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(204800),
        ),
      ),
    ),
  }).annotate({ identifier: "Span" }),
);

export type Span = typeof Span.Type;

export const BackendConnectionErrors = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TimeoutCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    ConnectionRefusedCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    HTTPCode4XXCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    HTTPCode5XXCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    UnknownHostCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    OtherCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "BackendConnectionErrors" }),
);

export type BackendConnectionErrors = typeof BackendConnectionErrors.Type;

export const ProbabilisticRuleValueUpdate = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DesiredSamplingPercentage: Schema_Number.annotate({
        format: "double",
      }).check(Schema_isFinite()),
    }).annotate({ identifier: "ProbabilisticRuleValueUpdate" }),
);

export type ProbabilisticRuleValueUpdate =
  typeof ProbabilisticRuleValueUpdate.Type;

export const ProbabilisticRuleValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DesiredSamplingPercentage: Schema_Number.annotate({
      format: "double",
    }).check(Schema_isFinite()),
    ActualSamplingPercentage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ProbabilisticRuleValue" }),
);

export type ProbabilisticRuleValue = typeof ProbabilisticRuleValue.Type;

export const Alias = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Names: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    Type: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Alias" }),
);

export type Alias = typeof Alias.Type;

export const ErrorStatistics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ThrottleCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    OtherCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    TotalCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "ErrorStatistics" }),
);

export type ErrorStatistics = typeof ErrorStatistics.Type;

export const FaultStatistics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OtherCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    TotalCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "FaultStatistics" }),
);

export type FaultStatistics = typeof FaultStatistics.Type;

export const AnnotationValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        NumberValue: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
      }).annotate({ title: "NumberValue" }),
      Schema_Struct({
        BooleanValue: Schema_Boolean,
      }).annotate({ title: "BooleanValue" }),
      Schema_Struct({
        StringValue: Schema_String,
      }).annotate({ title: "StringValue" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "AnnotationValue" }),
);

export type AnnotationValue = typeof AnnotationValue.Type;

export const ResponseTimeRootCauseEntity = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Coverage: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      Remote: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({ identifier: "ResponseTimeRootCauseEntity" }),
);

export type ResponseTimeRootCauseEntity =
  typeof ResponseTimeRootCauseEntity.Type;

export const RootCauseException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "RootCauseException" }),
);

export type RootCauseException = typeof RootCauseException.Type;

export const UpdateGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GroupName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(32)),
      ),
    ),
    GroupARN: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(400)),
      ),
    ),
    FilterExpression: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    InsightsConfiguration: Schema_optionalKey(
      optionalRestJsonMember(InsightsConfiguration),
    ),
  }),
);

export type UpdateGroupRequest = typeof UpdateGroupRequest.Type;

export const Group = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GroupName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    GroupARN: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    FilterExpression: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    InsightsConfiguration: Schema_optionalKey(
      optionalRestJsonMember(InsightsConfiguration),
    ),
  }).annotate({ identifier: "Group" }),
);

export type Group = typeof Group.Type;

export const GroupSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GroupName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    GroupARN: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    FilterExpression: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    InsightsConfiguration: Schema_optionalKey(
      optionalRestJsonMember(InsightsConfiguration),
    ),
  }).annotate({ identifier: "GroupSummary" }),
);

export type GroupSummary = typeof GroupSummary.Type;

export const CreateGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GroupName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(32),
    ),
    FilterExpression: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    InsightsConfiguration: Schema_optionalKey(
      optionalRestJsonMember(InsightsConfiguration),
    ),
    Tags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
    ),
  }),
);

export type CreateGroupRequest = typeof CreateGroupRequest.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Tags: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(200),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
    ),
    Tags: Schema_Array(Tag).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(200),
    ),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const GetInsightSummariesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    States: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(InsightState).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(1),
        ),
      ),
    ),
    GroupARN: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(400)),
      ),
    ),
    GroupName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(32)),
      ),
    ),
    StartTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    EndTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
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
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2000),
        ),
      ),
    ),
  }),
);

export type GetInsightSummariesRequest = typeof GetInsightSummariesRequest.Type;

export const GetSamplingStatisticSummariesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SamplingStatisticSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SamplingStatisticSummary)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetSamplingStatisticSummariesResponseContent =
  typeof GetSamplingStatisticSummariesResponseContent.Type;

export const GetSamplingTargetsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SamplingStatisticsDocuments: Schema_Array(SamplingStatisticsDocument).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(25),
    ),
    SamplingBoostStatisticsDocuments: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(SamplingBoostStatisticsDocument).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(25),
        ),
      ),
    ),
  }),
);

export type GetSamplingTargetsRequest = typeof GetSamplingTargetsRequest.Type;

export const GetTraceSegmentDestinationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Destination: Schema_optionalKey(
        optionalRestJsonMember(TraceSegmentDestination),
      ),
      Status: Schema_optionalKey(
        optionalRestJsonMember(TraceSegmentDestinationStatus),
      ),
    }),
  );

export type GetTraceSegmentDestinationResponseContent =
  typeof GetTraceSegmentDestinationResponseContent.Type;

export const UpdateTraceSegmentDestinationResponseContent =
  GetTraceSegmentDestinationResponseContent;

export type UpdateTraceSegmentDestinationResponseContent =
  typeof UpdateTraceSegmentDestinationResponseContent.Type;

export const ListResourcePoliciesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ResourcePolicies: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ResourcePolicy)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
          ),
        ),
      ),
    }),
  );

export type ListResourcePoliciesResponseContent =
  typeof ListResourcePoliciesResponseContent.Type;

export const PutResourcePolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ResourcePolicy: Schema_optionalKey(
        optionalRestJsonMember(ResourcePolicy),
      ),
    }),
  );

export type PutResourcePolicyResponseContent =
  typeof PutResourcePolicyResponseContent.Type;

export const ListRetrievedTracesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RetrievalToken: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1020),
    ),
    TraceFormat: Schema_optionalKey(optionalRestJsonMember(TraceFormatType)),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListRetrievedTracesRequest = typeof ListRetrievedTracesRequest.Type;

export const PutEncryptionConfigRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    KeyId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(3000),
        ),
      ),
    ),
    Type: EncryptionType,
  }),
);

export type PutEncryptionConfigRequest = typeof PutEncryptionConfigRequest.Type;

export const PutTraceSegmentsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      UnprocessedTraceSegments: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(UnprocessedTraceSegment)),
      ),
    }),
);

export type PutTraceSegmentsResponseContent =
  typeof PutTraceSegmentsResponseContent.Type;

export const UpdateTraceSegmentDestinationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Destination: Schema_optionalKey(
        optionalRestJsonMember(TraceSegmentDestination),
      ),
      CloudWatchLogsConfiguration: Schema_optionalKey(
        optionalRestJsonMember(CloudWatchLogsConfiguration),
      ),
    }),
  );

export type UpdateTraceSegmentDestinationRequest =
  typeof UpdateTraceSegmentDestinationRequest.Type;

export const Trace = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(35)),
      ),
    ),
    Duration: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LimitExceeded: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    Segments: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Segment))),
  }).annotate({ identifier: "Trace" }),
);

export type Trace = typeof Trace.Type;

export const SamplingRule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RuleName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(32)),
      ),
    ),
    RuleARN: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ResourceARN: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(500),
    ),
    Priority: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(9999).annotate({
        expected: "a value less than or equal to 9999",
      }),
    ),
    FixedRate: Schema_Number.annotate({ format: "double", default: 0 }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(1).annotate({
        expected: "a value less than or equal to 1",
      }),
    ),
    ReservoirSize: Schema_Number.annotate({ default: 0 }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    ServiceName: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(64),
    ),
    ServiceType: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(64),
    ),
    Host: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(64),
    ),
    HTTPMethod: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(10),
    ),
    URLPath: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(128),
    ),
    Version: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    Attributes: Schema_optionalKey(optionalRestJsonMember(AttributeMap)),
    SamplingRateBoost: Schema_optionalKey(
      optionalRestJsonMember(SamplingRateBoost),
    ),
  }).annotate({ identifier: "SamplingRule" }),
);

export type SamplingRule = typeof SamplingRule.Type;

export const SamplingRuleUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RuleName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(32)),
      ),
    ),
    RuleARN: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ResourceARN: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
        ),
      ),
    ),
    Priority: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    FixedRate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ReservoirSize: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Host: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(64),
        ),
      ),
    ),
    ServiceName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(64),
        ),
      ),
    ),
    ServiceType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(64),
        ),
      ),
    ),
    HTTPMethod: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(10),
        ),
      ),
    ),
    URLPath: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
        ),
      ),
    ),
    Attributes: Schema_optionalKey(optionalRestJsonMember(AttributeMap)),
    SamplingRateBoost: Schema_optionalKey(
      optionalRestJsonMember(SamplingRateBoost),
    ),
  }).annotate({ identifier: "SamplingRuleUpdate" }),
);

export type SamplingRuleUpdate = typeof SamplingRuleUpdate.Type;

export const EncryptionConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    KeyId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Status: Schema_optionalKey(optionalRestJsonMember(EncryptionStatus)),
    Type: Schema_optionalKey(optionalRestJsonMember(EncryptionType)),
  }).annotate({ identifier: "EncryptionConfig" }),
);

export type EncryptionConfig = typeof EncryptionConfig.Type;

export const AnomalousService = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ServiceId: Schema_optionalKey(optionalRestJsonMember(ServiceId)),
  }).annotate({ identifier: "AnomalousService" }),
);

export type AnomalousService = typeof AnomalousService.Type;

export const TraceUser = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    UserName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ServiceIds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ServiceId)),
    ),
  }).annotate({ identifier: "TraceUser" }),
);

export type TraceUser = typeof TraceUser.Type;

export const InsightImpactGraphService = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ReferenceId: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Type: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Names: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    AccountId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Edges: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(InsightImpactGraphEdge)),
    ),
  }).annotate({ identifier: "InsightImpactGraphService" }),
);

export type InsightImpactGraphService = typeof InsightImpactGraphService.Type;

export const SamplingTargetDocument = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RuleName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    FixedRate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
    ),
    ReservoirQuota: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    ReservoirQuotaTTL: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Interval: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    SamplingBoost: Schema_optionalKey(optionalRestJsonMember(SamplingBoost)),
  }).annotate({ identifier: "SamplingTargetDocument" }),
);

export type SamplingTargetDocument = typeof SamplingTargetDocument.Type;

export const SamplingStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(optionalRestJsonMember(SamplingStrategyName)),
    Value: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "SamplingStrategy" }),
);

export type SamplingStrategy = typeof SamplingStrategy.Type;

export const RetrievedTrace = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(35)),
      ),
    ),
    Duration: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Spans: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Span).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
    ),
  }).annotate({ identifier: "RetrievedTrace" }),
);

export type RetrievedTrace = typeof RetrievedTrace.Type;

export const TelemetryRecord = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Timestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    SegmentsReceivedCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    SegmentsSentCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    SegmentsSpilloverCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    SegmentsRejectedCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    BackendConnectionErrors: Schema_optionalKey(
      optionalRestJsonMember(BackendConnectionErrors),
    ),
  }).annotate({ identifier: "TelemetryRecord" }),
);

export type TelemetryRecord = typeof TelemetryRecord.Type;

export const IndexingRuleValueUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        Probabilistic: ProbabilisticRuleValueUpdate,
      }).annotate({ title: "Probabilistic" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "IndexingRuleValueUpdate" }),
);

export type IndexingRuleValueUpdate = typeof IndexingRuleValueUpdate.Type;

export const IndexingRuleValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        Probabilistic: ProbabilisticRuleValue,
      }).annotate({ title: "Probabilistic" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "IndexingRuleValue" }),
);

export type IndexingRuleValue = typeof IndexingRuleValue.Type;

export const ServiceStatistics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OkCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    ErrorStatistics: Schema_optionalKey(
      optionalRestJsonMember(ErrorStatistics),
    ),
    FaultStatistics: Schema_optionalKey(
      optionalRestJsonMember(FaultStatistics),
    ),
    TotalCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    TotalResponseTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ServiceStatistics" }),
);

export type ServiceStatistics = typeof ServiceStatistics.Type;

export const EdgeStatistics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OkCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    ErrorStatistics: Schema_optionalKey(
      optionalRestJsonMember(ErrorStatistics),
    ),
    FaultStatistics: Schema_optionalKey(
      optionalRestJsonMember(FaultStatistics),
    ),
    TotalCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    TotalResponseTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "EdgeStatistics" }),
);

export type EdgeStatistics = typeof EdgeStatistics.Type;

export const ValueWithServiceIds = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AnnotationValue: Schema_optionalKey(
      optionalRestJsonMember(AnnotationValue),
    ),
    ServiceIds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ServiceId)),
    ),
  }).annotate({ identifier: "ValueWithServiceIds" }),
);

export type ValueWithServiceIds = typeof ValueWithServiceIds.Type;

export const ResponseTimeRootCauseService = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Names: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      Type: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      AccountId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      EntityPath: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ResponseTimeRootCauseEntity)),
      ),
      Inferred: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({ identifier: "ResponseTimeRootCauseService" }),
);

export type ResponseTimeRootCauseService =
  typeof ResponseTimeRootCauseService.Type;

export const FaultRootCauseEntity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Exceptions: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(RootCauseException)),
    ),
    Remote: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "FaultRootCauseEntity" }),
);

export type FaultRootCauseEntity = typeof FaultRootCauseEntity.Type;

export const ErrorRootCauseEntity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Exceptions: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(RootCauseException)),
    ),
    Remote: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "ErrorRootCauseEntity" }),
);

export type ErrorRootCauseEntity = typeof ErrorRootCauseEntity.Type;

export const CreateGroupResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Group: Schema_optionalKey(optionalRestJsonMember(Group)),
  }),
);

export type CreateGroupResponseContent = typeof CreateGroupResponseContent.Type;

export const GetGroupResponseContent = CreateGroupResponseContent;

export type GetGroupResponseContent = typeof GetGroupResponseContent.Type;

export const UpdateGroupResponseContent = CreateGroupResponseContent;

export type UpdateGroupResponseContent = typeof UpdateGroupResponseContent.Type;

export const GetGroupsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Groups: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(GroupSummary)),
    ),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type GetGroupsResponseContent = typeof GetGroupsResponseContent.Type;

export const BatchGetTracesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Traces: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Trace))),
      UnprocessedTraceIds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(35),
            ),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type BatchGetTracesResponseContent =
  typeof BatchGetTracesResponseContent.Type;

export const CreateSamplingRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SamplingRule: SamplingRule,
    Tags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
    ),
  }),
);

export type CreateSamplingRuleRequest = typeof CreateSamplingRuleRequest.Type;

export const SamplingRuleRecord = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SamplingRule: Schema_optionalKey(optionalRestJsonMember(SamplingRule)),
    CreatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ModifiedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "SamplingRuleRecord" }),
);

export type SamplingRuleRecord = typeof SamplingRuleRecord.Type;

export const UpdateSamplingRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SamplingRuleUpdate: SamplingRuleUpdate,
  }),
);

export type UpdateSamplingRuleRequest = typeof UpdateSamplingRuleRequest.Type;

export const GetEncryptionConfigResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EncryptionConfig: Schema_optionalKey(
        optionalRestJsonMember(EncryptionConfig),
      ),
    }),
  );

export type GetEncryptionConfigResponseContent =
  typeof GetEncryptionConfigResponseContent.Type;

export const PutEncryptionConfigResponseContent =
  GetEncryptionConfigResponseContent;

export type PutEncryptionConfigResponseContent =
  typeof PutEncryptionConfigResponseContent.Type;

export const Insight = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InsightId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    GroupARN: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(400)),
      ),
    ),
    GroupName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(32)),
      ),
    ),
    RootCauseServiceId: Schema_optionalKey(optionalRestJsonMember(ServiceId)),
    Categories: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(InsightCategory)),
    ),
    State: Schema_optionalKey(optionalRestJsonMember(InsightState)),
    StartTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    EndTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Summary: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ClientRequestImpactStatistics: Schema_optionalKey(
      optionalRestJsonMember(RequestImpactStatistics),
    ),
    RootCauseServiceRequestImpactStatistics: Schema_optionalKey(
      optionalRestJsonMember(RequestImpactStatistics),
    ),
    TopAnomalousServices: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AnomalousService)),
    ),
  }).annotate({ identifier: "Insight" }),
);

export type Insight = typeof Insight.Type;

export const InsightEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Summary: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    EventTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ClientRequestImpactStatistics: Schema_optionalKey(
      optionalRestJsonMember(RequestImpactStatistics),
    ),
    RootCauseServiceRequestImpactStatistics: Schema_optionalKey(
      optionalRestJsonMember(RequestImpactStatistics),
    ),
    TopAnomalousServices: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AnomalousService)),
    ),
  }).annotate({ identifier: "InsightEvent" }),
);

export type InsightEvent = typeof InsightEvent.Type;

export const InsightSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InsightId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    GroupARN: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(400)),
      ),
    ),
    GroupName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(32)),
      ),
    ),
    RootCauseServiceId: Schema_optionalKey(optionalRestJsonMember(ServiceId)),
    Categories: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(InsightCategory)),
    ),
    State: Schema_optionalKey(optionalRestJsonMember(InsightState)),
    StartTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    EndTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Summary: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ClientRequestImpactStatistics: Schema_optionalKey(
      optionalRestJsonMember(RequestImpactStatistics),
    ),
    RootCauseServiceRequestImpactStatistics: Schema_optionalKey(
      optionalRestJsonMember(RequestImpactStatistics),
    ),
    TopAnomalousServices: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AnomalousService)),
    ),
    LastUpdateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "InsightSummary" }),
);

export type InsightSummary = typeof InsightSummary.Type;

export const GetInsightImpactGraphResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InsightId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
      StartTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      EndTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      ServiceGraphStartTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      ServiceGraphEndTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      Services: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(InsightImpactGraphService)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2000),
          ),
        ),
      ),
    }),
  );

export type GetInsightImpactGraphResponseContent =
  typeof GetInsightImpactGraphResponseContent.Type;

export const GetSamplingTargetsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SamplingTargetDocuments: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SamplingTargetDocument)),
      ),
      LastRuleModification: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      UnprocessedStatistics: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(UnprocessedStatistics)),
      ),
      UnprocessedBoostStatistics: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(UnprocessedStatistics)),
      ),
    }),
  );

export type GetSamplingTargetsResponseContent =
  typeof GetSamplingTargetsResponseContent.Type;

export const GetTraceSummariesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StartTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    EndTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    TimeRangeType: Schema_optionalKey(optionalRestJsonMember(TimeRangeType)),
    Sampling: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    SamplingStrategy: Schema_optionalKey(
      optionalRestJsonMember(SamplingStrategy),
    ),
    FilterExpression: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type GetTraceSummariesRequest = typeof GetTraceSummariesRequest.Type;

export const ListRetrievedTracesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RetrievalStatus: Schema_optionalKey(
        optionalRestJsonMember(RetrievalStatus),
      ),
      TraceFormat: Schema_optionalKey(optionalRestJsonMember(TraceFormatType)),
      Traces: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(RetrievedTrace).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(5),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListRetrievedTracesResponseContent =
  typeof ListRetrievedTracesResponseContent.Type;

export const PutTelemetryRecordsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TelemetryRecords: Schema_Array(TelemetryRecord),
    EC2InstanceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(20),
        ),
      ),
    ),
    Hostname: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(255),
        ),
      ),
    ),
    ResourceARN: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
        ),
      ),
    ),
  }),
);

export type PutTelemetryRecordsRequest = typeof PutTelemetryRecordsRequest.Type;

export const UpdateIndexingRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String,
    Rule: IndexingRuleValueUpdate,
  }),
);

export type UpdateIndexingRuleRequest = typeof UpdateIndexingRuleRequest.Type;

export const IndexingRule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(32)),
      ),
    ),
    ModifiedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Rule: Schema_optionalKey(optionalRestJsonMember(IndexingRuleValue)),
  }).annotate({ identifier: "IndexingRule" }),
);

export type IndexingRule = typeof IndexingRule.Type;

export const TimeSeriesServiceStatistics = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Timestamp: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      EdgeSummaryStatistics: Schema_optionalKey(
        optionalRestJsonMember(EdgeStatistics),
      ),
      ServiceSummaryStatistics: Schema_optionalKey(
        optionalRestJsonMember(ServiceStatistics),
      ),
      ServiceForecastStatistics: Schema_optionalKey(
        optionalRestJsonMember(ForecastStatistics),
      ),
      ResponseTimeHistogram: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(HistogramEntry)),
      ),
    }).annotate({ identifier: "TimeSeriesServiceStatistics" }),
);

export type TimeSeriesServiceStatistics =
  typeof TimeSeriesServiceStatistics.Type;

export const Edge = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ReferenceId: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    StartTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    EndTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    SummaryStatistics: Schema_optionalKey(
      optionalRestJsonMember(EdgeStatistics),
    ),
    ResponseTimeHistogram: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(HistogramEntry)),
    ),
    Aliases: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Alias))),
    EdgeType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ReceivedEventAgeHistogram: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(HistogramEntry)),
    ),
  }).annotate({ identifier: "Edge" }),
);

export type Edge = typeof Edge.Type;

export const Annotations = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Array(ValueWithServiceIds)).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "Annotations",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Annotations = typeof Annotations.Type;

export const ResponseTimeRootCause = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Services: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ResponseTimeRootCauseService)),
    ),
    ClientImpacting: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "ResponseTimeRootCause" }),
);

export type ResponseTimeRootCause = typeof ResponseTimeRootCause.Type;

export const FaultRootCauseService = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Names: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    Type: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    AccountId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    EntityPath: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(FaultRootCauseEntity)),
    ),
    Inferred: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "FaultRootCauseService" }),
);

export type FaultRootCauseService = typeof FaultRootCauseService.Type;

export const ErrorRootCauseService = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Names: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    Type: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    AccountId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    EntityPath: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ErrorRootCauseEntity)),
    ),
    Inferred: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "ErrorRootCauseService" }),
);

export type ErrorRootCauseService = typeof ErrorRootCauseService.Type;

export const CreateSamplingRuleResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SamplingRuleRecord: Schema_optionalKey(
        optionalRestJsonMember(SamplingRuleRecord),
      ),
    }),
  );

export type CreateSamplingRuleResponseContent =
  typeof CreateSamplingRuleResponseContent.Type;

export const DeleteSamplingRuleResponseContent =
  CreateSamplingRuleResponseContent;

export type DeleteSamplingRuleResponseContent =
  typeof DeleteSamplingRuleResponseContent.Type;

export const GetSamplingRulesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SamplingRuleRecords: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SamplingRuleRecord)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type GetSamplingRulesResponseContent =
  typeof GetSamplingRulesResponseContent.Type;

export const UpdateSamplingRuleResponseContent =
  CreateSamplingRuleResponseContent;

export type UpdateSamplingRuleResponseContent =
  typeof UpdateSamplingRuleResponseContent.Type;

export const GetInsightResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Insight: Schema_optionalKey(optionalRestJsonMember(Insight)),
  }),
);

export type GetInsightResponseContent = typeof GetInsightResponseContent.Type;

export const GetInsightEventsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InsightEvents: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(InsightEvent)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2000),
          ),
        ),
      ),
    }),
);

export type GetInsightEventsResponseContent =
  typeof GetInsightEventsResponseContent.Type;

export const GetInsightSummariesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InsightSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(InsightSummary)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2000),
          ),
        ),
      ),
    }),
  );

export type GetInsightSummariesResponseContent =
  typeof GetInsightSummariesResponseContent.Type;

export const GetIndexingRulesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      IndexingRules: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(IndexingRule).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(10),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type GetIndexingRulesResponseContent =
  typeof GetIndexingRulesResponseContent.Type;

export const UpdateIndexingRuleResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      IndexingRule: Schema_optionalKey(optionalRestJsonMember(IndexingRule)),
    }),
  );

export type UpdateIndexingRuleResponseContent =
  typeof UpdateIndexingRuleResponseContent.Type;

export const GetTimeSeriesServiceStatisticsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TimeSeriesServiceStatistics: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(TimeSeriesServiceStatistics)),
      ),
      ContainsOldGroupVersions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetTimeSeriesServiceStatisticsResponseContent =
  typeof GetTimeSeriesServiceStatisticsResponseContent.Type;

export const Service = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ReferenceId: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Names: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    Root: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    AccountId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Type: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    State: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    StartTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    EndTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Edges: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Edge))),
    SummaryStatistics: Schema_optionalKey(
      optionalRestJsonMember(ServiceStatistics),
    ),
    DurationHistogram: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(HistogramEntry)),
    ),
    ResponseTimeHistogram: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(HistogramEntry)),
    ),
  }).annotate({ identifier: "Service" }),
);

export type Service = typeof Service.Type;

export const FaultRootCause = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Services: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(FaultRootCauseService)),
    ),
    ClientImpacting: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "FaultRootCause" }),
);

export type FaultRootCause = typeof FaultRootCause.Type;

export const ErrorRootCause = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Services: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ErrorRootCauseService)),
    ),
    ClientImpacting: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "ErrorRootCause" }),
);

export type ErrorRootCause = typeof ErrorRootCause.Type;

export const GetServiceGraphResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      StartTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      EndTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      Services: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Service)),
      ),
      ContainsOldGroupVersions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type GetServiceGraphResponseContent =
  typeof GetServiceGraphResponseContent.Type;

export const GetTraceGraphResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Services: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Service)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type GetTraceGraphResponseContent =
  typeof GetTraceGraphResponseContent.Type;

export const RetrievedService = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Service: Schema_optionalKey(optionalRestJsonMember(Service)),
    Links: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(GraphLink).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
    ),
  }).annotate({ identifier: "RetrievedService" }),
);

export type RetrievedService = typeof RetrievedService.Type;

export const TraceSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(35)),
      ),
    ),
    StartTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Duration: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ResponseTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    HasFault: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    HasError: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    HasThrottle: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    IsPartial: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    Http: Schema_optionalKey(optionalRestJsonMember(Http)),
    Annotations: Schema_optionalKey(optionalRestJsonMember(Annotations)),
    Users: Schema_optionalKey(optionalRestJsonMember(Schema_Array(TraceUser))),
    ServiceIds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ServiceId)),
    ),
    ResourceARNs: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ResourceARNDetail)),
    ),
    InstanceIds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(InstanceIdDetail)),
    ),
    AvailabilityZones: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AvailabilityZoneDetail)),
    ),
    EntryPoint: Schema_optionalKey(optionalRestJsonMember(ServiceId)),
    FaultRootCauses: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(FaultRootCause)),
    ),
    ErrorRootCauses: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ErrorRootCause)),
    ),
    ResponseTimeRootCauses: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ResponseTimeRootCause)),
    ),
    Revision: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    MatchedEventTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "TraceSummary" }),
);

export type TraceSummary = typeof TraceSummary.Type;

export const GetRetrievedTracesGraphResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RetrievalStatus: Schema_optionalKey(
        optionalRestJsonMember(RetrievalStatus),
      ),
      Services: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(RetrievedService).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(1000),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetRetrievedTracesGraphResponseContent =
  typeof GetRetrievedTracesGraphResponseContent.Type;

export const GetTraceSummariesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TraceSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(TraceSummary)),
      ),
      ApproximateTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      TracesProcessedCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetTraceSummariesResponseContent =
  typeof GetTraceSummariesResponseContent.Type;
