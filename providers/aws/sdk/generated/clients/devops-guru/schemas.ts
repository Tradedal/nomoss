// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Never as Schema_Never,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\w-]*$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\w~.-]*$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\d{12}$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^ou-[0-9a-z]{4,32}-[a-z0-9]{8,32}$", "u"),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9]+[a-zA-Z0-9-]*$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^.*$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z*]+[a-zA-Z0-9-]*$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*|\\*)$", "u"),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z]+[a-zA-Z0-9-_:]*$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-z]+[a-z0-9]*\\.amazonaws\\.com|aws\\.events$",
      "u",
    ),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\.\\-_\\/#A-Za-z0-9]+$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z0-9-]*:sns:[a-z0-9-]+:\\d{12}:[^:]+$",
      "u",
    ),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z]*:[a-z0-9-]*:[a-z0-9-]*:\\d{12}:.*$",
      "u",
    ),
  ),
);

export const AddNotificationChannelResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Id: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
    }),
  );

export type AddNotificationChannelResponseContent =
  typeof AddNotificationChannelResponseContent.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_String,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_String,
    ResourceId: Schema_String,
    ResourceType: Schema_String,
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_String,
    RetryAfterSeconds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }),
);

export type InternalServerException = typeof InternalServerException.Type;

export const ResourceNotFoundException = ConflictException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_String,
    QuotaCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ServiceCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    RetryAfterSeconds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }),
);

export type ThrottlingException = typeof ThrottlingException.Type;

export const DeleteInsightRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_2,
    ),
  }),
);

export type DeleteInsightRequest = typeof DeleteInsightRequest.Type;

export const DescribeAccountHealthRequest = /* @__PURE__ */ initializeSchema(
  () => Schema_Record(Schema_String, Schema_Never),
);

export type DescribeAccountHealthRequest =
  typeof DescribeAccountHealthRequest.Type;

export const DescribeAccountHealthResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      OpenReactiveInsights: Schema_Number.annotate({ default: 0 }).check(
        Schema_isFinite(),
      ),
      OpenProactiveInsights: Schema_Number.annotate({ default: 0 }).check(
        Schema_isFinite(),
      ),
      MetricsAnalyzed: Schema_Number.annotate({ default: 0 }).check(
        Schema_isFinite(),
      ),
      ResourceHours: Schema_Number.check(Schema_isFinite()),
      AnalyzedResourceCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type DescribeAccountHealthResponseContent =
  typeof DescribeAccountHealthResponseContent.Type;

export const DescribeAccountOverviewRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      FromTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      ToTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
);

export type DescribeAccountOverviewRequest =
  typeof DescribeAccountOverviewRequest.Type;

export const DescribeAccountOverviewResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ReactiveInsights: Schema_Number.annotate({ default: 0 }).check(
        Schema_isFinite(),
      ),
      ProactiveInsights: Schema_Number.annotate({ default: 0 }).check(
        Schema_isFinite(),
      ),
      MeanTimeToRecoverInMilliseconds: Schema_Number.check(Schema_isFinite()),
    }),
  );

export type DescribeAccountOverviewResponseContent =
  typeof DescribeAccountOverviewResponseContent.Type;

export const DescribeAnomalyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_3,
    ),
    AccountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_4,
        ),
      ),
    ),
  }),
);

export type DescribeAnomalyRequest = typeof DescribeAnomalyRequest.Type;

export const DescribeEventSourcesConfigRequest = DescribeAccountHealthRequest;

export type DescribeEventSourcesConfigRequest =
  typeof DescribeEventSourcesConfigRequest.Type;

export const DescribeFeedbackRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InsightId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type DescribeFeedbackRequest = typeof DescribeFeedbackRequest.Type;

export const DescribeInsightRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_2,
    ),
    AccountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_4,
        ),
      ),
    ),
  }),
);

export type DescribeInsightRequest = typeof DescribeInsightRequest.Type;

export const DescribeOrganizationHealthRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AccountIds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(12),
              Schema_isMaxCodePoints(12),
              schemaPattern_4,
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(5)),
        ),
      ),
      OrganizationalUnitIds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(68),
              schemaPattern_5,
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(5)),
        ),
      ),
    }),
  );

export type DescribeOrganizationHealthRequest =
  typeof DescribeOrganizationHealthRequest.Type;

export const DescribeOrganizationHealthResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      OpenReactiveInsights: Schema_Number.annotate({ default: 0 }).check(
        Schema_isFinite(),
      ),
      OpenProactiveInsights: Schema_Number.annotate({ default: 0 }).check(
        Schema_isFinite(),
      ),
      MetricsAnalyzed: Schema_Number.annotate({ default: 0 }).check(
        Schema_isFinite(),
      ),
      ResourceHours: Schema_Number.check(Schema_isFinite()),
    }),
  );

export type DescribeOrganizationHealthResponseContent =
  typeof DescribeOrganizationHealthResponseContent.Type;

export const DescribeOrganizationOverviewRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      FromTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      ToTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      AccountIds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(12),
              Schema_isMaxCodePoints(12),
              schemaPattern_4,
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(5)),
        ),
      ),
      OrganizationalUnitIds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(68),
              schemaPattern_5,
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(5)),
        ),
      ),
    }),
  );

export type DescribeOrganizationOverviewRequest =
  typeof DescribeOrganizationOverviewRequest.Type;

export const DescribeOrganizationOverviewResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ReactiveInsights: Schema_Number.annotate({ default: 0 }).check(
        Schema_isFinite(),
      ),
      ProactiveInsights: Schema_Number.annotate({ default: 0 }).check(
        Schema_isFinite(),
      ),
    }),
  );

export type DescribeOrganizationOverviewResponseContent =
  typeof DescribeOrganizationOverviewResponseContent.Type;

export const DescribeServiceIntegrationRequest = DescribeAccountHealthRequest;

export type DescribeServiceIntegrationRequest =
  typeof DescribeServiceIntegrationRequest.Type;

export const GetCostEstimationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
  }),
);

export type GetCostEstimationRequest = typeof GetCostEstimationRequest.Type;

export const ListAnomalousLogGroupsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InsightId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_2,
      ),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(200).annotate({
              expected: "a value less than or equal to 200",
            }),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern,
          ),
        ),
      ),
    }),
);

export type ListAnomalousLogGroupsRequest =
  typeof ListAnomalousLogGroupsRequest.Type;

export const ListNotificationChannelsRequest = GetCostEstimationRequest;

export type ListNotificationChannelsRequest =
  typeof ListNotificationChannelsRequest.Type;

export const RemoveNotificationChannelRequest =
  AddNotificationChannelResponseContent;

export type RemoveNotificationChannelRequest =
  typeof RemoveNotificationChannelRequest.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof ValidationExceptionReason.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String,
    Message: Schema_String,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = typeof ValidationExceptionField.Type;

export const OrganizationResourceCollectionType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "OrganizationResourceCollectionType",
    }),
  );

export type OrganizationResourceCollectionType =
  typeof OrganizationResourceCollectionType.Type;

export const ResourceCollectionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceCollectionType" }),
);

export type ResourceCollectionType = typeof ResourceCollectionType.Type;

export const CostEstimationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CostEstimationStatus" }),
);

export type CostEstimationStatus = typeof CostEstimationStatus.Type;

export const CostEstimationTimeRange = /* @__PURE__ */ initializeSchema(() =>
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
  }).annotate({ identifier: "CostEstimationTimeRange" }),
);

export type CostEstimationTimeRange = typeof CostEstimationTimeRange.Type;

export const StartTimeRange = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FromTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ToTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "StartTimeRange" }),
);

export type StartTimeRange = typeof StartTimeRange.Type;

export const Locale = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Locale" }),
);

export type Locale = typeof Locale.Type;

export const InsightType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InsightType" }),
);

export type InsightType = typeof InsightType.Type;

export const UpdateResourceCollectionAction = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "UpdateResourceCollectionAction" }),
);

export type UpdateResourceCollectionAction =
  typeof UpdateResourceCollectionAction.Type;

export const SnsChannelConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TopicArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(1024),
          schemaPattern_15,
        ),
      ),
    ),
  }).annotate({ identifier: "SnsChannelConfig" }),
);

export type SnsChannelConfig = typeof SnsChannelConfig.Type;

export const AnomalySeverity = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AnomalySeverity" }),
);

export type AnomalySeverity = typeof AnomalySeverity.Type;

export const AnomalyStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AnomalyStatus" }),
);

export type AnomalyStatus = typeof AnomalyStatus.Type;

export const AnomalyTimeRange = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StartTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    EndTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "AnomalyTimeRange" }),
);

export type AnomalyTimeRange = typeof AnomalyTimeRange.Type;

export const AnomalyReportedTimeRange = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OpenTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    CloseTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "AnomalyReportedTimeRange" }),
);

export type AnomalyReportedTimeRange = typeof AnomalyReportedTimeRange.Type;

export const PredictionTimeRange = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StartTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    EndTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "PredictionTimeRange" }),
);

export type PredictionTimeRange = typeof PredictionTimeRange.Type;

export const AnomalySourceMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Source: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    SourceResourceName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    SourceResourceType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_12,
        ),
      ),
    ),
  }).annotate({ identifier: "AnomalySourceMetadata" }),
);

export type AnomalySourceMetadata = typeof AnomalySourceMetadata.Type;

export const AnomalyResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Type: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_12,
        ),
      ),
    ),
  }).annotate({ identifier: "AnomalyResource" }),
);

export type AnomalyResource = typeof AnomalyResource.Type;

export const AnomalyType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AnomalyType" }),
);

export type AnomalyType = typeof AnomalyType.Type;

export const InsightFeedbackOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InsightFeedbackOption" }),
);

export type InsightFeedbackOption = typeof InsightFeedbackOption.Type;

export const InsightSeverity = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InsightSeverity" }),
);

export type InsightSeverity = typeof InsightSeverity.Type;

export const InsightStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InsightStatus" }),
);

export type InsightStatus = typeof InsightStatus.Type;

export const InsightTimeRange = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StartTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    EndTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "InsightTimeRange" }),
);

export type InsightTimeRange = typeof InsightTimeRange.Type;

export const InsightHealth = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OpenProactiveInsights: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    OpenReactiveInsights: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    MeanTimeToRecoverInMilliseconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "InsightHealth" }),
);

export type InsightHealth = typeof InsightHealth.Type;

export const ServiceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ServiceName" }),
);

export type ServiceName = typeof ServiceName.Type;

export const ServiceInsightHealth = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OpenProactiveInsights: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    OpenReactiveInsights: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ServiceInsightHealth" }),
);

export type ServiceInsightHealth = typeof ServiceInsightHealth.Type;

export const AccountInsightHealth = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OpenProactiveInsights: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    OpenReactiveInsights: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "AccountInsightHealth" }),
);

export type AccountInsightHealth = typeof AccountInsightHealth.Type;

export const CloudFormationCostEstimationResourceCollectionFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      StackNames: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(128),
              schemaPattern_9,
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(1)),
        ),
      ),
    }).annotate({
      identifier: "CloudFormationCostEstimationResourceCollectionFilter",
    }),
  );

export type CloudFormationCostEstimationResourceCollectionFilter =
  typeof CloudFormationCostEstimationResourceCollectionFilter.Type;

export const TagCostEstimationResourceCollectionFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AppBoundaryKey: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_10,
      ),
      TagValues: Schema_Array(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_11,
        ),
      ).check(Schema_isMinLength(1), Schema_isMaxLength(1)),
    }).annotate({ identifier: "TagCostEstimationResourceCollectionFilter" }),
  );

export type TagCostEstimationResourceCollectionFilter =
  typeof TagCostEstimationResourceCollectionFilter.Type;

export const CostEstimationServiceResourceState =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "CostEstimationServiceResourceState",
    }),
  );

export type CostEstimationServiceResourceState =
  typeof CostEstimationServiceResourceState.Type;

export const CloudFormationCollectionFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      StackNames: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(128),
              schemaPattern_9,
            ),
          ),
        ),
      ),
    }).annotate({ identifier: "CloudFormationCollectionFilter" }),
);

export type CloudFormationCollectionFilter =
  typeof CloudFormationCollectionFilter.Type;

export const TagCollectionFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AppBoundaryKey: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_10,
    ),
    TagValues: Schema_Array(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
        schemaPattern_11,
      ),
    ),
  }).annotate({ identifier: "TagCollectionFilter" }),
);

export type TagCollectionFilter = typeof TagCollectionFilter.Type;

export const EventTimeRange = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FromTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    ToTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "EventTimeRange" }),
);

export type EventTimeRange = typeof EventTimeRange.Type;

export const EventClass = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EventClass" }),
);

export type EventClass = typeof EventClass.Type;

export const EventDataSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EventDataSource" }),
);

export type EventDataSource = typeof EventDataSource.Type;

export const EventResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_8,
        ),
      ),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_8,
        ),
      ),
    ),
    Arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(2048),
          schemaPattern_16,
        ),
      ),
    ),
  }).annotate({ identifier: "EventResource" }),
);

export type EventResource = typeof EventResource.Type;

export const ResourcePermission = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourcePermission" }),
);

export type ResourcePermission = typeof ResourcePermission.Type;

export const ResourceTypeFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceTypeFilter" }),
);

export type ResourceTypeFilter = typeof ResourceTypeFilter.Type;

export const UpdateCloudFormationCollectionFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      StackNames: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(128),
              schemaPattern_9,
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(100)),
        ),
      ),
    }).annotate({ identifier: "UpdateCloudFormationCollectionFilter" }),
  );

export type UpdateCloudFormationCollectionFilter =
  typeof UpdateCloudFormationCollectionFilter.Type;

export const UpdateTagCollectionFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AppBoundaryKey: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_10,
    ),
    TagValues: Schema_Array(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
        schemaPattern_11,
      ),
    ).check(Schema_isMinLength(0), Schema_isMaxLength(100)),
  }).annotate({ identifier: "UpdateTagCollectionFilter" }),
);

export type UpdateTagCollectionFilter = typeof UpdateTagCollectionFilter.Type;

export const NotificationMessageType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NotificationMessageType" }),
);

export type NotificationMessageType = typeof NotificationMessageType.Type;

export const CloudFormationCollection = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StackNames: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_9,
          ),
        ),
      ),
    ),
  }).annotate({ identifier: "CloudFormationCollection" }),
);

export type CloudFormationCollection = typeof CloudFormationCollection.Type;

export const TagCollection = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AppBoundaryKey: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_10,
    ),
    TagValues: Schema_Array(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
        schemaPattern_11,
      ),
    ),
  }).annotate({ identifier: "TagCollection" }),
);

export type TagCollection = typeof TagCollection.Type;

export const EventSourceOptInStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EventSourceOptInStatus" }),
);

export type EventSourceOptInStatus = typeof EventSourceOptInStatus.Type;

export const OptInStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OptInStatus" }),
);

export type OptInStatus = typeof OptInStatus.Type;

export const ServerSideEncryptionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ServerSideEncryptionType" }),
);

export type ServerSideEncryptionType = typeof ServerSideEncryptionType.Type;

export const EndTimeRange = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FromTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ToTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "EndTimeRange" }),
);

export type EndTimeRange = typeof EndTimeRange.Type;

export const RecommendationRelatedEventResource =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Type: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "RecommendationRelatedEventResource" }),
  );

export type RecommendationRelatedEventResource =
  typeof RecommendationRelatedEventResource.Type;

export const RecommendationRelatedAnomalyResource =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Type: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "RecommendationRelatedAnomalyResource" }),
  );

export type RecommendationRelatedAnomalyResource =
  typeof RecommendationRelatedAnomalyResource.Type;

export const CloudWatchMetricsDimension = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Value: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "CloudWatchMetricsDimension" }),
);

export type CloudWatchMetricsDimension = typeof CloudWatchMetricsDimension.Type;

export const CloudWatchMetricsStat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CloudWatchMetricsStat" }),
);

export type CloudWatchMetricsStat = typeof CloudWatchMetricsStat.Type;

export const PerformanceInsightsStat = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Value: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "PerformanceInsightsStat" }),
);

export type PerformanceInsightsStat = typeof PerformanceInsightsStat.Type;

export const LogAnomalyType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LogAnomalyType" }),
);

export type LogAnomalyType = typeof LogAnomalyType.Type;

export const RecommendationRelatedCloudWatchMetricsSourceDetail =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MetricName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Namespace: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({
      identifier: "RecommendationRelatedCloudWatchMetricsSourceDetail",
    }),
  );

export type RecommendationRelatedCloudWatchMetricsSourceDetail =
  typeof RecommendationRelatedCloudWatchMetricsSourceDetail.Type;

export const TimestampMetricValuePair = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Timestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    MetricValue: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "TimestampMetricValuePair" }),
);

export type TimestampMetricValuePair = typeof TimestampMetricValuePair.Type;

export const CloudWatchMetricDataStatusCode = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "CloudWatchMetricDataStatusCode" }),
);

export type CloudWatchMetricDataStatusCode =
  typeof CloudWatchMetricDataStatusCode.Type;

export const PerformanceInsightsMetricDimensionGroup =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Group: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Dimensions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      Limit: Schema_optionalKey(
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
    }).annotate({ identifier: "PerformanceInsightsMetricDimensionGroup" }),
  );

export type PerformanceInsightsMetricDimensionGroup =
  typeof PerformanceInsightsMetricDimensionGroup.Type;

export const PerformanceInsightsMetricFilterMap =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, Schema_String).check(
      Schema_isPropertyNames(Schema_String).annotate({
        identifier: "PerformanceInsightsMetricFilterMap",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type PerformanceInsightsMetricFilterMap =
  typeof PerformanceInsightsMetricFilterMap.Type;

export const PerformanceInsightsReferenceScalar =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Value: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({ identifier: "PerformanceInsightsReferenceScalar" }),
  );

export type PerformanceInsightsReferenceScalar =
  typeof PerformanceInsightsReferenceScalar.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_String,
    Reason: Schema_optionalKey(
      optionalRestJsonMember(ValidationExceptionReason),
    ),
    Fields: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ValidationExceptionField)),
    ),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const DescribeOrganizationResourceCollectionHealthRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      OrganizationResourceCollectionType: OrganizationResourceCollectionType,
      AccountIds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(12),
              Schema_isMaxCodePoints(12),
              schemaPattern_4,
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(5)),
        ),
      ),
      OrganizationalUnitIds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(68),
              schemaPattern_5,
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(5)),
        ),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern,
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
            Schema_isLessThanOrEqualTo(500).annotate({
              expected: "a value less than or equal to 500",
            }),
          ),
        ),
      ),
    }),
  );

export type DescribeOrganizationResourceCollectionHealthRequest =
  typeof DescribeOrganizationResourceCollectionHealthRequest.Type;

export const DescribeResourceCollectionHealthRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ResourceCollectionType: ResourceCollectionType,
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type DescribeResourceCollectionHealthRequest =
  typeof DescribeResourceCollectionHealthRequest.Type;

export const GetResourceCollectionRequest =
  DescribeResourceCollectionHealthRequest;

export type GetResourceCollectionRequest =
  typeof GetResourceCollectionRequest.Type;

export const ListRecommendationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InsightId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_2,
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    Locale: Schema_optionalKey(optionalRestJsonMember(Locale)),
    AccountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_4,
        ),
      ),
    ),
  }),
);

export type ListRecommendationsRequest = typeof ListRecommendationsRequest.Type;

export const ListInsightsOngoingStatusFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Type: InsightType,
    }).annotate({ identifier: "ListInsightsOngoingStatusFilter" }),
);

export type ListInsightsOngoingStatusFilter =
  typeof ListInsightsOngoingStatusFilter.Type;

export const ListInsightsAnyStatusFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Type: InsightType,
      StartTimeRange: StartTimeRange,
    }).annotate({ identifier: "ListInsightsAnyStatusFilter" }),
);

export type ListInsightsAnyStatusFilter =
  typeof ListInsightsAnyStatusFilter.Type;

export const InsightFeedback = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_2,
        ),
      ),
    ),
    Feedback: Schema_optionalKey(optionalRestJsonMember(InsightFeedbackOption)),
  }).annotate({ identifier: "InsightFeedback" }),
);

export type InsightFeedback = typeof InsightFeedback.Type;

export const CloudFormationHealth = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StackName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_9,
        ),
      ),
    ),
    Insight: Schema_optionalKey(optionalRestJsonMember(InsightHealth)),
    AnalyzedResourceCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "CloudFormationHealth" }),
);

export type CloudFormationHealth = typeof CloudFormationHealth.Type;

export const TagHealth = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AppBoundaryKey: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_10,
        ),
      ),
    ),
    TagValue: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_11,
        ),
      ),
    ),
    Insight: Schema_optionalKey(optionalRestJsonMember(InsightHealth)),
    AnalyzedResourceCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "TagHealth" }),
);

export type TagHealth = typeof TagHealth.Type;

export const ServiceCollection = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ServiceNames: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ServiceName)),
    ),
  }).annotate({ identifier: "ServiceCollection" }),
);

export type ServiceCollection = typeof ServiceCollection.Type;

export const ServiceHealth = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ServiceName: Schema_optionalKey(optionalRestJsonMember(ServiceName)),
    Insight: Schema_optionalKey(optionalRestJsonMember(ServiceInsightHealth)),
    AnalyzedResourceCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "ServiceHealth" }),
);

export type ServiceHealth = typeof ServiceHealth.Type;

export const AccountHealth = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_4,
        ),
      ),
    ),
    Insight: Schema_optionalKey(optionalRestJsonMember(AccountInsightHealth)),
  }).annotate({ identifier: "AccountHealth" }),
);

export type AccountHealth = typeof AccountHealth.Type;

export const CostEstimationResourceCollectionFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CloudFormation: Schema_optionalKey(
        optionalRestJsonMember(
          CloudFormationCostEstimationResourceCollectionFilter,
        ),
      ),
      Tags: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(TagCostEstimationResourceCollectionFilter),
        ),
      ),
    }).annotate({ identifier: "CostEstimationResourceCollectionFilter" }),
  );

export type CostEstimationResourceCollectionFilter =
  typeof CostEstimationResourceCollectionFilter.Type;

export const ServiceResourceCost = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_12,
        ),
      ),
    ),
    State: Schema_optionalKey(
      optionalRestJsonMember(CostEstimationServiceResourceState),
    ),
    Count: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    UnitCost: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
    ),
    Cost: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
    ),
  }).annotate({ identifier: "ServiceResourceCost" }),
);

export type ServiceResourceCost = typeof ServiceResourceCost.Type;

export const ResourceCollectionFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CloudFormation: Schema_optionalKey(
      optionalRestJsonMember(CloudFormationCollectionFilter),
    ),
    Tags: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(TagCollectionFilter)),
    ),
  }).annotate({ identifier: "ResourceCollectionFilter" }),
);

export type ResourceCollectionFilter = typeof ResourceCollectionFilter.Type;

export const ListMonitoredResourcesFilters = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ResourcePermission: ResourcePermission,
      ResourceTypeFilters: Schema_Array(ResourceTypeFilter),
    }).annotate({ identifier: "ListMonitoredResourcesFilters" }),
);

export type ListMonitoredResourcesFilters =
  typeof ListMonitoredResourcesFilters.Type;

export const UpdateResourceCollectionFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CloudFormation: Schema_optionalKey(
        optionalRestJsonMember(UpdateCloudFormationCollectionFilter),
      ),
      Tags: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(UpdateTagCollectionFilter)),
      ),
    }).annotate({ identifier: "UpdateResourceCollectionFilter" }),
);

export type UpdateResourceCollectionFilter =
  typeof UpdateResourceCollectionFilter.Type;

export const NotificationFilterConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Severities: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(InsightSeverity).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(3),
        ),
      ),
    ),
    MessageTypes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(NotificationMessageType).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(5),
        ),
      ),
    ),
  }).annotate({ identifier: "NotificationFilterConfig" }),
);

export type NotificationFilterConfig = typeof NotificationFilterConfig.Type;

export const ResourceCollection = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CloudFormation: Schema_optionalKey(
      optionalRestJsonMember(CloudFormationCollection),
    ),
    Tags: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(TagCollection)),
    ),
  }).annotate({ identifier: "ResourceCollection" }),
);

export type ResourceCollection = typeof ResourceCollection.Type;

export const AmazonCodeGuruProfilerIntegration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Status: Schema_optionalKey(
        optionalRestJsonMember(EventSourceOptInStatus),
      ),
    }).annotate({ identifier: "AmazonCodeGuruProfilerIntegration" }),
  );

export type AmazonCodeGuruProfilerIntegration =
  typeof AmazonCodeGuruProfilerIntegration.Type;

export const OpsCenterIntegration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OptInStatus: Schema_optionalKey(optionalRestJsonMember(OptInStatus)),
  }).annotate({ identifier: "OpsCenterIntegration" }),
);

export type OpsCenterIntegration = typeof OpsCenterIntegration.Type;

export const LogsAnomalyDetectionIntegration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      OptInStatus: Schema_optionalKey(optionalRestJsonMember(OptInStatus)),
    }).annotate({ identifier: "LogsAnomalyDetectionIntegration" }),
);

export type LogsAnomalyDetectionIntegration =
  typeof LogsAnomalyDetectionIntegration.Type;

export const OpsCenterIntegrationConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OptInStatus: Schema_optionalKey(optionalRestJsonMember(OptInStatus)),
  }).annotate({ identifier: "OpsCenterIntegrationConfig" }),
);

export type OpsCenterIntegrationConfig = typeof OpsCenterIntegrationConfig.Type;

export const LogsAnomalyDetectionIntegrationConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      OptInStatus: Schema_optionalKey(optionalRestJsonMember(OptInStatus)),
    }).annotate({ identifier: "LogsAnomalyDetectionIntegrationConfig" }),
  );

export type LogsAnomalyDetectionIntegrationConfig =
  typeof LogsAnomalyDetectionIntegrationConfig.Type;

export const KMSServerSideEncryptionIntegration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      KMSKeyId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_8,
          ),
        ),
      ),
      OptInStatus: Schema_optionalKey(optionalRestJsonMember(OptInStatus)),
      Type: Schema_optionalKey(
        optionalRestJsonMember(ServerSideEncryptionType),
      ),
    }).annotate({ identifier: "KMSServerSideEncryptionIntegration" }),
  );

export type KMSServerSideEncryptionIntegration =
  typeof KMSServerSideEncryptionIntegration.Type;

export const KMSServerSideEncryptionIntegrationConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      KMSKeyId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_8,
          ),
        ),
      ),
      OptInStatus: Schema_optionalKey(optionalRestJsonMember(OptInStatus)),
      Type: Schema_optionalKey(
        optionalRestJsonMember(ServerSideEncryptionType),
      ),
    }).annotate({ identifier: "KMSServerSideEncryptionIntegrationConfig" }),
  );

export type KMSServerSideEncryptionIntegrationConfig =
  typeof KMSServerSideEncryptionIntegrationConfig.Type;

export const ListInsightsClosedStatusFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Type: InsightType,
      EndTimeRange: EndTimeRange,
    }).annotate({ identifier: "ListInsightsClosedStatusFilter" }),
);

export type ListInsightsClosedStatusFilter =
  typeof ListInsightsClosedStatusFilter.Type;

export const RecommendationRelatedEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Resources: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(RecommendationRelatedEventResource)),
    ),
  }).annotate({ identifier: "RecommendationRelatedEvent" }),
);

export type RecommendationRelatedEvent = typeof RecommendationRelatedEvent.Type;

export const LogAnomalyClass = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LogStreamName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(512)),
      ),
    ),
    LogAnomalyType: Schema_optionalKey(optionalRestJsonMember(LogAnomalyType)),
    LogAnomalyToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    LogEventId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(512)),
      ),
    ),
    Explanation: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    NumberOfLogLinesOccurrences: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    LogEventTimestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "LogAnomalyClass" }),
);

export type LogAnomalyClass = typeof LogAnomalyClass.Type;

export const RecommendationRelatedAnomalySourceDetail =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CloudWatchMetrics: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(RecommendationRelatedCloudWatchMetricsSourceDetail),
        ),
      ),
    }).annotate({ identifier: "RecommendationRelatedAnomalySourceDetail" }),
  );

export type RecommendationRelatedAnomalySourceDetail =
  typeof RecommendationRelatedAnomalySourceDetail.Type;

export const CloudWatchMetricsDataSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TimestampMetricValuePairList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(TimestampMetricValuePair)),
      ),
      StatusCode: Schema_optionalKey(
        optionalRestJsonMember(CloudWatchMetricDataStatusCode),
      ),
    }).annotate({ identifier: "CloudWatchMetricsDataSummary" }),
);

export type CloudWatchMetricsDataSummary =
  typeof CloudWatchMetricsDataSummary.Type;

export const PerformanceInsightsMetricQuery = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Metric: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      GroupBy: Schema_optionalKey(
        optionalRestJsonMember(PerformanceInsightsMetricDimensionGroup),
      ),
      Filter: Schema_optionalKey(
        optionalRestJsonMember(PerformanceInsightsMetricFilterMap),
      ),
    }).annotate({ identifier: "PerformanceInsightsMetricQuery" }),
);

export type PerformanceInsightsMetricQuery =
  typeof PerformanceInsightsMetricQuery.Type;

export const DescribeFeedbackResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InsightFeedback: Schema_optionalKey(
        optionalRestJsonMember(InsightFeedback),
      ),
    }),
);

export type DescribeFeedbackResponseContent =
  typeof DescribeFeedbackResponseContent.Type;

export const PutFeedbackRequest = DescribeFeedbackResponseContent;

export type PutFeedbackRequest = typeof PutFeedbackRequest.Type;

export const ListAnomaliesForInsightFilters = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ServiceCollection: Schema_optionalKey(
        optionalRestJsonMember(ServiceCollection),
      ),
    }).annotate({ identifier: "ListAnomaliesForInsightFilters" }),
);

export type ListAnomaliesForInsightFilters =
  typeof ListAnomaliesForInsightFilters.Type;

export const DescribeResourceCollectionHealthResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CloudFormation: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(CloudFormationHealth)),
      ),
      Service: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ServiceHealth)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern,
          ),
        ),
      ),
      Tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(TagHealth))),
    }),
  );

export type DescribeResourceCollectionHealthResponseContent =
  typeof DescribeResourceCollectionHealthResponseContent.Type;

export const DescribeOrganizationResourceCollectionHealthResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CloudFormation: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(CloudFormationHealth)),
      ),
      Service: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ServiceHealth)),
      ),
      Account: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AccountHealth)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern,
          ),
        ),
      ),
      Tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(TagHealth))),
    }),
  );

export type DescribeOrganizationResourceCollectionHealthResponseContent =
  typeof DescribeOrganizationResourceCollectionHealthResponseContent.Type;

export const StartCostEstimationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceCollection: CostEstimationResourceCollectionFilter,
    ClientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_6,
        ),
      ),
    ),
  }),
);

export type StartCostEstimationRequest = typeof StartCostEstimationRequest.Type;

export const GetCostEstimationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ResourceCollection: Schema_optionalKey(
        optionalRestJsonMember(CostEstimationResourceCollectionFilter),
      ),
      Status: Schema_optionalKey(optionalRestJsonMember(CostEstimationStatus)),
      Costs: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ServiceResourceCost)),
      ),
      TimeRange: Schema_optionalKey(
        optionalRestJsonMember(CostEstimationTimeRange),
      ),
      TotalCost: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double", default: 0 }).check(
            Schema_isFinite(),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type GetCostEstimationResponseContent =
  typeof GetCostEstimationResponseContent.Type;

export const GetResourceCollectionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ResourceCollection: Schema_optionalKey(
        optionalRestJsonMember(ResourceCollectionFilter),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type GetResourceCollectionResponseContent =
  typeof GetResourceCollectionResponseContent.Type;

export const ListMonitoredResourcesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Filters: Schema_optionalKey(
        optionalRestJsonMember(ListMonitoredResourcesFilters),
      ),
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
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern,
          ),
        ),
      ),
    }),
);

export type ListMonitoredResourcesRequest =
  typeof ListMonitoredResourcesRequest.Type;

export const UpdateResourceCollectionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Action: UpdateResourceCollectionAction,
      ResourceCollection: UpdateResourceCollectionFilter,
    }),
);

export type UpdateResourceCollectionRequest =
  typeof UpdateResourceCollectionRequest.Type;

export const NotificationChannelConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Sns: SnsChannelConfig,
    Filters: Schema_optionalKey(
      optionalRestJsonMember(NotificationFilterConfig),
    ),
  }).annotate({ identifier: "NotificationChannelConfig" }),
);

export type NotificationChannelConfig = typeof NotificationChannelConfig.Type;

export const ProactiveInsight = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_2,
        ),
      ),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(530),
          schemaPattern_7,
        ),
      ),
    ),
    Severity: Schema_optionalKey(optionalRestJsonMember(InsightSeverity)),
    Status: Schema_optionalKey(optionalRestJsonMember(InsightStatus)),
    InsightTimeRange: Schema_optionalKey(
      optionalRestJsonMember(InsightTimeRange),
    ),
    PredictionTimeRange: Schema_optionalKey(
      optionalRestJsonMember(PredictionTimeRange),
    ),
    ResourceCollection: Schema_optionalKey(
      optionalRestJsonMember(ResourceCollection),
    ),
    SsmOpsItemId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_8,
        ),
      ),
    ),
    Description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ProactiveInsight" }),
);

export type ProactiveInsight = typeof ProactiveInsight.Type;

export const ReactiveInsight = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_2,
        ),
      ),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(530),
          schemaPattern_7,
        ),
      ),
    ),
    Severity: Schema_optionalKey(optionalRestJsonMember(InsightSeverity)),
    Status: Schema_optionalKey(optionalRestJsonMember(InsightStatus)),
    InsightTimeRange: Schema_optionalKey(
      optionalRestJsonMember(InsightTimeRange),
    ),
    ResourceCollection: Schema_optionalKey(
      optionalRestJsonMember(ResourceCollection),
    ),
    SsmOpsItemId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_8,
        ),
      ),
    ),
    Description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ReactiveInsight" }),
);

export type ReactiveInsight = typeof ReactiveInsight.Type;

export const ListEventsFilters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InsightId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_2,
        ),
      ),
    ),
    EventTimeRange: Schema_optionalKey(optionalRestJsonMember(EventTimeRange)),
    EventClass: Schema_optionalKey(optionalRestJsonMember(EventClass)),
    EventSource: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(50),
          schemaPattern_13,
        ),
      ),
    ),
    DataSource: Schema_optionalKey(optionalRestJsonMember(EventDataSource)),
    ResourceCollection: Schema_optionalKey(
      optionalRestJsonMember(ResourceCollection),
    ),
  }).annotate({ identifier: "ListEventsFilters" }),
);

export type ListEventsFilters = typeof ListEventsFilters.Type;

export const Event = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceCollection: Schema_optionalKey(
      optionalRestJsonMember(ResourceCollection),
    ),
    Id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Time: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    EventSource: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(50),
          schemaPattern_13,
        ),
      ),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
        ),
      ),
    ),
    DataSource: Schema_optionalKey(optionalRestJsonMember(EventDataSource)),
    EventClass: Schema_optionalKey(optionalRestJsonMember(EventClass)),
    Resources: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(EventResource)),
    ),
  }).annotate({ identifier: "Event" }),
);

export type Event = typeof Event.Type;

export const ProactiveInsightSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_2,
        ),
      ),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(530),
          schemaPattern_7,
        ),
      ),
    ),
    Severity: Schema_optionalKey(optionalRestJsonMember(InsightSeverity)),
    Status: Schema_optionalKey(optionalRestJsonMember(InsightStatus)),
    InsightTimeRange: Schema_optionalKey(
      optionalRestJsonMember(InsightTimeRange),
    ),
    PredictionTimeRange: Schema_optionalKey(
      optionalRestJsonMember(PredictionTimeRange),
    ),
    ResourceCollection: Schema_optionalKey(
      optionalRestJsonMember(ResourceCollection),
    ),
    ServiceCollection: Schema_optionalKey(
      optionalRestJsonMember(ServiceCollection),
    ),
    AssociatedResourceArns: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    ),
  }).annotate({ identifier: "ProactiveInsightSummary" }),
);

export type ProactiveInsightSummary = typeof ProactiveInsightSummary.Type;

export const ReactiveInsightSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_2,
        ),
      ),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(530),
          schemaPattern_7,
        ),
      ),
    ),
    Severity: Schema_optionalKey(optionalRestJsonMember(InsightSeverity)),
    Status: Schema_optionalKey(optionalRestJsonMember(InsightStatus)),
    InsightTimeRange: Schema_optionalKey(
      optionalRestJsonMember(InsightTimeRange),
    ),
    ResourceCollection: Schema_optionalKey(
      optionalRestJsonMember(ResourceCollection),
    ),
    ServiceCollection: Schema_optionalKey(
      optionalRestJsonMember(ServiceCollection),
    ),
    AssociatedResourceArns: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    ),
  }).annotate({ identifier: "ReactiveInsightSummary" }),
);

export type ReactiveInsightSummary = typeof ReactiveInsightSummary.Type;

export const MonitoredResourceIdentifier = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      MonitoredResourceName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
            schemaPattern_14,
          ),
        ),
      ),
      Type: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_12,
          ),
        ),
      ),
      ResourcePermission: Schema_optionalKey(
        optionalRestJsonMember(ResourcePermission),
      ),
      LastUpdated: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      ResourceCollection: Schema_optionalKey(
        optionalRestJsonMember(ResourceCollection),
      ),
    }).annotate({ identifier: "MonitoredResourceIdentifier" }),
);

export type MonitoredResourceIdentifier =
  typeof MonitoredResourceIdentifier.Type;

export const ProactiveOrganizationInsightSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern_2,
          ),
        ),
      ),
      AccountId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_4,
          ),
        ),
      ),
      OrganizationalUnitId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(68),
            schemaPattern_5,
          ),
        ),
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(530),
            schemaPattern_7,
          ),
        ),
      ),
      Severity: Schema_optionalKey(optionalRestJsonMember(InsightSeverity)),
      Status: Schema_optionalKey(optionalRestJsonMember(InsightStatus)),
      InsightTimeRange: Schema_optionalKey(
        optionalRestJsonMember(InsightTimeRange),
      ),
      PredictionTimeRange: Schema_optionalKey(
        optionalRestJsonMember(PredictionTimeRange),
      ),
      ResourceCollection: Schema_optionalKey(
        optionalRestJsonMember(ResourceCollection),
      ),
      ServiceCollection: Schema_optionalKey(
        optionalRestJsonMember(ServiceCollection),
      ),
    }).annotate({ identifier: "ProactiveOrganizationInsightSummary" }),
  );

export type ProactiveOrganizationInsightSummary =
  typeof ProactiveOrganizationInsightSummary.Type;

export const ReactiveOrganizationInsightSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern_2,
          ),
        ),
      ),
      AccountId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_4,
          ),
        ),
      ),
      OrganizationalUnitId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(68),
            schemaPattern_5,
          ),
        ),
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(530),
            schemaPattern_7,
          ),
        ),
      ),
      Severity: Schema_optionalKey(optionalRestJsonMember(InsightSeverity)),
      Status: Schema_optionalKey(optionalRestJsonMember(InsightStatus)),
      InsightTimeRange: Schema_optionalKey(
        optionalRestJsonMember(InsightTimeRange),
      ),
      ResourceCollection: Schema_optionalKey(
        optionalRestJsonMember(ResourceCollection),
      ),
      ServiceCollection: Schema_optionalKey(
        optionalRestJsonMember(ServiceCollection),
      ),
    }).annotate({ identifier: "ReactiveOrganizationInsightSummary" }),
  );

export type ReactiveOrganizationInsightSummary =
  typeof ReactiveOrganizationInsightSummary.Type;

export const SearchInsightsFilters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Severities: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(InsightSeverity).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(3),
        ),
      ),
    ),
    Statuses: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(InsightStatus).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(2),
        ),
      ),
    ),
    ResourceCollection: Schema_optionalKey(
      optionalRestJsonMember(ResourceCollection),
    ),
    ServiceCollection: Schema_optionalKey(
      optionalRestJsonMember(ServiceCollection),
    ),
  }).annotate({ identifier: "SearchInsightsFilters" }),
);

export type SearchInsightsFilters = typeof SearchInsightsFilters.Type;

export const SearchOrganizationInsightsFilters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Severities: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(InsightSeverity).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(3),
          ),
        ),
      ),
      Statuses: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(InsightStatus).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(2),
          ),
        ),
      ),
      ResourceCollection: Schema_optionalKey(
        optionalRestJsonMember(ResourceCollection),
      ),
      ServiceCollection: Schema_optionalKey(
        optionalRestJsonMember(ServiceCollection),
      ),
    }).annotate({ identifier: "SearchOrganizationInsightsFilters" }),
  );

export type SearchOrganizationInsightsFilters =
  typeof SearchOrganizationInsightsFilters.Type;

export const EventSourcesConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AmazonCodeGuruProfiler: Schema_optionalKey(
      optionalRestJsonMember(AmazonCodeGuruProfilerIntegration),
    ),
  }).annotate({ identifier: "EventSourcesConfig" }),
);

export type EventSourcesConfig = typeof EventSourcesConfig.Type;

export const ServiceIntegrationConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OpsCenter: Schema_optionalKey(optionalRestJsonMember(OpsCenterIntegration)),
    LogsAnomalyDetection: Schema_optionalKey(
      optionalRestJsonMember(LogsAnomalyDetectionIntegration),
    ),
    KMSServerSideEncryption: Schema_optionalKey(
      optionalRestJsonMember(KMSServerSideEncryptionIntegration),
    ),
  }).annotate({ identifier: "ServiceIntegrationConfig" }),
);

export type ServiceIntegrationConfig = typeof ServiceIntegrationConfig.Type;

export const UpdateServiceIntegrationConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      OpsCenter: Schema_optionalKey(
        optionalRestJsonMember(OpsCenterIntegrationConfig),
      ),
      LogsAnomalyDetection: Schema_optionalKey(
        optionalRestJsonMember(LogsAnomalyDetectionIntegrationConfig),
      ),
      KMSServerSideEncryption: Schema_optionalKey(
        optionalRestJsonMember(KMSServerSideEncryptionIntegrationConfig),
      ),
    }).annotate({ identifier: "UpdateServiceIntegrationConfig" }),
);

export type UpdateServiceIntegrationConfig =
  typeof UpdateServiceIntegrationConfig.Type;

export const ListInsightsStatusFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Ongoing: Schema_optionalKey(
      optionalRestJsonMember(ListInsightsOngoingStatusFilter),
    ),
    Closed: Schema_optionalKey(
      optionalRestJsonMember(ListInsightsClosedStatusFilter),
    ),
    Any: Schema_optionalKey(
      optionalRestJsonMember(ListInsightsAnyStatusFilter),
    ),
  }).annotate({ identifier: "ListInsightsStatusFilter" }),
);

export type ListInsightsStatusFilter = typeof ListInsightsStatusFilter.Type;

export const LogAnomalyShowcase = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LogAnomalyClasses: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(LogAnomalyClass).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
    ),
  }).annotate({ identifier: "LogAnomalyShowcase" }),
);

export type LogAnomalyShowcase = typeof LogAnomalyShowcase.Type;

export const RecommendationRelatedAnomaly = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Resources: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(RecommendationRelatedAnomalyResource),
        ),
      ),
      SourceDetails: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(RecommendationRelatedAnomalySourceDetail),
        ),
      ),
      AnomalyId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern_3,
          ),
        ),
      ),
    }).annotate({ identifier: "RecommendationRelatedAnomaly" }),
);

export type RecommendationRelatedAnomaly =
  typeof RecommendationRelatedAnomaly.Type;

export const CloudWatchMetricsDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MetricName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Namespace: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Dimensions: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(CloudWatchMetricsDimension)),
    ),
    Stat: Schema_optionalKey(optionalRestJsonMember(CloudWatchMetricsStat)),
    Unit: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Period: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    MetricDataSummary: Schema_optionalKey(
      optionalRestJsonMember(CloudWatchMetricsDataSummary),
    ),
  }).annotate({ identifier: "CloudWatchMetricsDetail" }),
);

export type CloudWatchMetricsDetail = typeof CloudWatchMetricsDetail.Type;

export const PerformanceInsightsReferenceMetric =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MetricQuery: Schema_optionalKey(
        optionalRestJsonMember(PerformanceInsightsMetricQuery),
      ),
    }).annotate({ identifier: "PerformanceInsightsReferenceMetric" }),
  );

export type PerformanceInsightsReferenceMetric =
  typeof PerformanceInsightsReferenceMetric.Type;

export const ListAnomaliesForInsightRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InsightId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_2,
      ),
      StartTimeRange: Schema_optionalKey(
        optionalRestJsonMember(StartTimeRange),
      ),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(500).annotate({
              expected: "a value less than or equal to 500",
            }),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern,
          ),
        ),
      ),
      AccountId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_4,
          ),
        ),
      ),
      Filters: Schema_optionalKey(
        optionalRestJsonMember(ListAnomaliesForInsightFilters),
      ),
    }),
);

export type ListAnomaliesForInsightRequest =
  typeof ListAnomaliesForInsightRequest.Type;

export const AddNotificationChannelRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Config: NotificationChannelConfig,
    }),
);

export type AddNotificationChannelRequest =
  typeof AddNotificationChannelRequest.Type;

export const NotificationChannel = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    Config: Schema_optionalKey(
      optionalRestJsonMember(NotificationChannelConfig),
    ),
  }).annotate({ identifier: "NotificationChannel" }),
);

export type NotificationChannel = typeof NotificationChannel.Type;

export const DescribeInsightResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ProactiveInsight: Schema_optionalKey(
        optionalRestJsonMember(ProactiveInsight),
      ),
      ReactiveInsight: Schema_optionalKey(
        optionalRestJsonMember(ReactiveInsight),
      ),
    }),
);

export type DescribeInsightResponseContent =
  typeof DescribeInsightResponseContent.Type;

export const ListEventsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Filters: ListEventsFilters,
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(200).annotate({
            expected: "a value less than or equal to 200",
          }),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    AccountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_4,
        ),
      ),
    ),
  }),
);

export type ListEventsRequest = typeof ListEventsRequest.Type;

export const ListEventsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Events: Schema_Array(Event),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
  }),
);

export type ListEventsResponseContent = typeof ListEventsResponseContent.Type;

export const ListInsightsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ProactiveInsights: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ProactiveInsightSummary)),
      ),
      ReactiveInsights: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ReactiveInsightSummary)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern,
          ),
        ),
      ),
    }),
);

export type ListInsightsResponseContent =
  typeof ListInsightsResponseContent.Type;

export const SearchInsightsResponseContent = ListInsightsResponseContent;

export type SearchInsightsResponseContent =
  typeof SearchInsightsResponseContent.Type;

export const SearchOrganizationInsightsResponseContent =
  ListInsightsResponseContent;

export type SearchOrganizationInsightsResponseContent =
  typeof SearchOrganizationInsightsResponseContent.Type;

export const ListMonitoredResourcesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MonitoredResourceIdentifiers: Schema_Array(MonitoredResourceIdentifier),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type ListMonitoredResourcesResponseContent =
  typeof ListMonitoredResourcesResponseContent.Type;

export const ListOrganizationInsightsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ProactiveInsights: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ProactiveOrganizationInsightSummary),
        ),
      ),
      ReactiveInsights: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ReactiveOrganizationInsightSummary),
        ),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type ListOrganizationInsightsResponseContent =
  typeof ListOrganizationInsightsResponseContent.Type;

export const SearchInsightsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StartTimeRange: StartTimeRange,
    Filters: Schema_optionalKey(optionalRestJsonMember(SearchInsightsFilters)),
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
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    Type: InsightType,
  }),
);

export type SearchInsightsRequest = typeof SearchInsightsRequest.Type;

export const SearchOrganizationInsightsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AccountIds: Schema_Array(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_4,
        ),
      ).check(Schema_isMinLength(1), Schema_isMaxLength(1)),
      StartTimeRange: StartTimeRange,
      Filters: Schema_optionalKey(
        optionalRestJsonMember(SearchOrganizationInsightsFilters),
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
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern,
          ),
        ),
      ),
      Type: InsightType,
    }),
  );

export type SearchOrganizationInsightsRequest =
  typeof SearchOrganizationInsightsRequest.Type;

export const DescribeEventSourcesConfigResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EventSources: Schema_optionalKey(
        optionalRestJsonMember(EventSourcesConfig),
      ),
    }),
  );

export type DescribeEventSourcesConfigResponseContent =
  typeof DescribeEventSourcesConfigResponseContent.Type;

export const UpdateEventSourcesConfigRequest =
  DescribeEventSourcesConfigResponseContent;

export type UpdateEventSourcesConfigRequest =
  typeof UpdateEventSourcesConfigRequest.Type;

export const DescribeServiceIntegrationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ServiceIntegration: Schema_optionalKey(
        optionalRestJsonMember(ServiceIntegrationConfig),
      ),
    }),
  );

export type DescribeServiceIntegrationResponseContent =
  typeof DescribeServiceIntegrationResponseContent.Type;

export const UpdateServiceIntegrationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ServiceIntegration: UpdateServiceIntegrationConfig,
    }),
);

export type UpdateServiceIntegrationRequest =
  typeof UpdateServiceIntegrationRequest.Type;

export const ListInsightsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StatusFilter: ListInsightsStatusFilter,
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
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
  }),
);

export type ListInsightsRequest = typeof ListInsightsRequest.Type;

export const ListOrganizationInsightsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      StatusFilter: ListInsightsStatusFilter,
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
      AccountIds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(12),
              Schema_isMaxCodePoints(12),
              schemaPattern_4,
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(1)),
        ),
      ),
      OrganizationalUnitIds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(68),
              schemaPattern_5,
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(1)),
        ),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern,
          ),
        ),
      ),
    }),
);

export type ListOrganizationInsightsRequest =
  typeof ListOrganizationInsightsRequest.Type;

export const AnomalousLogGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LogGroupName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(512)),
      ),
    ),
    ImpactStartTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ImpactEndTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    NumberOfLogLinesScanned: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    LogAnomalyShowcases: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(LogAnomalyShowcase).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(20),
        ),
      ),
    ),
  }).annotate({ identifier: "AnomalousLogGroup" }),
);

export type AnomalousLogGroup = typeof AnomalousLogGroup.Type;

export const Recommendation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Link: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Reason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    RelatedEvents: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(RecommendationRelatedEvent)),
    ),
    RelatedAnomalies: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(RecommendationRelatedAnomaly)),
    ),
    Category: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Recommendation" }),
);

export type Recommendation = typeof Recommendation.Type;

export const PerformanceInsightsReferenceComparisonValues =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ReferenceScalar: Schema_optionalKey(
        optionalRestJsonMember(PerformanceInsightsReferenceScalar),
      ),
      ReferenceMetric: Schema_optionalKey(
        optionalRestJsonMember(PerformanceInsightsReferenceMetric),
      ),
    }).annotate({ identifier: "PerformanceInsightsReferenceComparisonValues" }),
  );

export type PerformanceInsightsReferenceComparisonValues =
  typeof PerformanceInsightsReferenceComparisonValues.Type;

export const ListNotificationChannelsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Channels: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(NotificationChannel)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type ListNotificationChannelsResponseContent =
  typeof ListNotificationChannelsResponseContent.Type;

export const ListAnomalousLogGroupsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InsightId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_2,
      ),
      AnomalousLogGroups: Schema_Array(AnomalousLogGroup),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type ListAnomalousLogGroupsResponseContent =
  typeof ListAnomalousLogGroupsResponseContent.Type;

export const ListRecommendationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Recommendations: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Recommendation).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(10),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type ListRecommendationsResponseContent =
  typeof ListRecommendationsResponseContent.Type;

export const PerformanceInsightsReferenceData =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ComparisonValues: Schema_optionalKey(
        optionalRestJsonMember(PerformanceInsightsReferenceComparisonValues),
      ),
    }).annotate({ identifier: "PerformanceInsightsReferenceData" }),
  );

export type PerformanceInsightsReferenceData =
  typeof PerformanceInsightsReferenceData.Type;

export const PerformanceInsightsMetricsDetail =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MetricDisplayName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      Unit: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      MetricQuery: Schema_optionalKey(
        optionalRestJsonMember(PerformanceInsightsMetricQuery),
      ),
      ReferenceData: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(PerformanceInsightsReferenceData)),
      ),
      StatsAtAnomaly: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(PerformanceInsightsStat)),
      ),
      StatsAtBaseline: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(PerformanceInsightsStat)),
      ),
    }).annotate({ identifier: "PerformanceInsightsMetricsDetail" }),
  );

export type PerformanceInsightsMetricsDetail =
  typeof PerformanceInsightsMetricsDetail.Type;

export const AnomalySourceDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CloudWatchMetrics: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(CloudWatchMetricsDetail)),
    ),
    PerformanceInsightsMetrics: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(PerformanceInsightsMetricsDetail)),
    ),
  }).annotate({ identifier: "AnomalySourceDetails" }),
);

export type AnomalySourceDetails = typeof AnomalySourceDetails.Type;

export const ProactiveAnomaly = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_3,
        ),
      ),
    ),
    Severity: Schema_optionalKey(optionalRestJsonMember(AnomalySeverity)),
    Status: Schema_optionalKey(optionalRestJsonMember(AnomalyStatus)),
    UpdateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    AnomalyTimeRange: Schema_optionalKey(
      optionalRestJsonMember(AnomalyTimeRange),
    ),
    AnomalyReportedTimeRange: Schema_optionalKey(
      optionalRestJsonMember(AnomalyReportedTimeRange),
    ),
    PredictionTimeRange: Schema_optionalKey(
      optionalRestJsonMember(PredictionTimeRange),
    ),
    SourceDetails: Schema_optionalKey(
      optionalRestJsonMember(AnomalySourceDetails),
    ),
    AssociatedInsightId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_2,
        ),
      ),
    ),
    ResourceCollection: Schema_optionalKey(
      optionalRestJsonMember(ResourceCollection),
    ),
    Limit: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    SourceMetadata: Schema_optionalKey(
      optionalRestJsonMember(AnomalySourceMetadata),
    ),
    AnomalyResources: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AnomalyResource)),
    ),
    Description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ProactiveAnomaly" }),
);

export type ProactiveAnomaly = typeof ProactiveAnomaly.Type;

export const ReactiveAnomaly = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_3,
        ),
      ),
    ),
    Severity: Schema_optionalKey(optionalRestJsonMember(AnomalySeverity)),
    Status: Schema_optionalKey(optionalRestJsonMember(AnomalyStatus)),
    AnomalyTimeRange: Schema_optionalKey(
      optionalRestJsonMember(AnomalyTimeRange),
    ),
    AnomalyReportedTimeRange: Schema_optionalKey(
      optionalRestJsonMember(AnomalyReportedTimeRange),
    ),
    SourceDetails: Schema_optionalKey(
      optionalRestJsonMember(AnomalySourceDetails),
    ),
    AssociatedInsightId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_2,
        ),
      ),
    ),
    ResourceCollection: Schema_optionalKey(
      optionalRestJsonMember(ResourceCollection),
    ),
    Type: Schema_optionalKey(optionalRestJsonMember(AnomalyType)),
    Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    CausalAnomalyId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_3,
        ),
      ),
    ),
    AnomalyResources: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AnomalyResource)),
    ),
  }).annotate({ identifier: "ReactiveAnomaly" }),
);

export type ReactiveAnomaly = typeof ReactiveAnomaly.Type;

export const ProactiveAnomalySummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_3,
        ),
      ),
    ),
    Severity: Schema_optionalKey(optionalRestJsonMember(AnomalySeverity)),
    Status: Schema_optionalKey(optionalRestJsonMember(AnomalyStatus)),
    UpdateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    AnomalyTimeRange: Schema_optionalKey(
      optionalRestJsonMember(AnomalyTimeRange),
    ),
    AnomalyReportedTimeRange: Schema_optionalKey(
      optionalRestJsonMember(AnomalyReportedTimeRange),
    ),
    PredictionTimeRange: Schema_optionalKey(
      optionalRestJsonMember(PredictionTimeRange),
    ),
    SourceDetails: Schema_optionalKey(
      optionalRestJsonMember(AnomalySourceDetails),
    ),
    AssociatedInsightId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_2,
        ),
      ),
    ),
    ResourceCollection: Schema_optionalKey(
      optionalRestJsonMember(ResourceCollection),
    ),
    Limit: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    SourceMetadata: Schema_optionalKey(
      optionalRestJsonMember(AnomalySourceMetadata),
    ),
    AnomalyResources: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AnomalyResource)),
    ),
    Description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ProactiveAnomalySummary" }),
);

export type ProactiveAnomalySummary = typeof ProactiveAnomalySummary.Type;

export const ReactiveAnomalySummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_3,
        ),
      ),
    ),
    Severity: Schema_optionalKey(optionalRestJsonMember(AnomalySeverity)),
    Status: Schema_optionalKey(optionalRestJsonMember(AnomalyStatus)),
    AnomalyTimeRange: Schema_optionalKey(
      optionalRestJsonMember(AnomalyTimeRange),
    ),
    AnomalyReportedTimeRange: Schema_optionalKey(
      optionalRestJsonMember(AnomalyReportedTimeRange),
    ),
    SourceDetails: Schema_optionalKey(
      optionalRestJsonMember(AnomalySourceDetails),
    ),
    AssociatedInsightId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_2,
        ),
      ),
    ),
    ResourceCollection: Schema_optionalKey(
      optionalRestJsonMember(ResourceCollection),
    ),
    Type: Schema_optionalKey(optionalRestJsonMember(AnomalyType)),
    Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    CausalAnomalyId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_3,
        ),
      ),
    ),
    AnomalyResources: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AnomalyResource)),
    ),
  }).annotate({ identifier: "ReactiveAnomalySummary" }),
);

export type ReactiveAnomalySummary = typeof ReactiveAnomalySummary.Type;

export const DescribeAnomalyResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ProactiveAnomaly: Schema_optionalKey(
        optionalRestJsonMember(ProactiveAnomaly),
      ),
      ReactiveAnomaly: Schema_optionalKey(
        optionalRestJsonMember(ReactiveAnomaly),
      ),
    }),
);

export type DescribeAnomalyResponseContent =
  typeof DescribeAnomalyResponseContent.Type;

export const ListAnomaliesForInsightResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ProactiveAnomalies: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ProactiveAnomalySummary)),
      ),
      ReactiveAnomalies: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ReactiveAnomalySummary)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type ListAnomaliesForInsightResponseContent =
  typeof ListAnomaliesForInsightResponseContent.Type;
