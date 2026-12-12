// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isInt as Schema_isInt,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMaxProperties as Schema_isMaxProperties,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isMinProperties as Schema_isMinProperties,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Literal as Schema_Literal,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\.\\-_]*$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(?:^[\\d\\w\\-_\\.+]*$)|(?:^arn:aws(-\\w+)*:[\\w\\d-]+:([\\w\\d-]*)?:[\\w\\d_-]*([:/].+)*$)$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^w-[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-\\w+)*:[\\w\\d-]+:([\\w\\d-]*)?:[\\w\\d_-]*([:/].+)*$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\d\\w\\-_\\.+]*$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\S\\s]+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\d{12}$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^o-[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^p-[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^.+$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9a-zA-Z:_]*$", "u")),
);

export const ResourceInUseException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(Schema_String),
  }),
);

export type ResourceInUseException = typeof ResourceInUseException.Type;

export const ValidationException = ResourceInUseException;

export type ValidationException = typeof ValidationException.Type;

export const ResourceNotFoundException = ResourceInUseException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const InternalServerException = ResourceInUseException;

export type InternalServerException = typeof InternalServerException.Type;

export const TagsAlreadyExistException = ResourceInUseException;

export type TagsAlreadyExistException = typeof TagsAlreadyExistException.Type;

export const AccessDeniedException = ResourceInUseException;

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const BadRequestException = ResourceInUseException;

export type BadRequestException = typeof BadRequestException.Type;

export const ResourceGroupName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern.annotate({ identifier: "ResourceGroupName" }),
  ),
);

export type ResourceGroupName = typeof ResourceGroupName.Type;

export const ComponentName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1011),
    schemaPattern_2.annotate({ identifier: "ComponentName" }),
  ),
);

export type ComponentName = typeof ComponentName.Type;

export const WorkloadId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(38),
    Schema_isMaxCodePoints(38),
    schemaPattern_3.annotate({ identifier: "WorkloadId" }),
  ),
);

export type WorkloadId = typeof WorkloadId.Type;

export const OpsItemSNSTopicArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(20),
    Schema_isMaxCodePoints(300),
    schemaPattern_4.annotate({ identifier: "OpsItemSNSTopicArn" }),
  ),
);

export type OpsItemSNSTopicArn = typeof OpsItemSNSTopicArn.Type;

export const SNSNotificationArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(20),
    Schema_isMaxCodePoints(300),
    schemaPattern_4.annotate({ identifier: "SNSNotificationArn" }),
  ),
);

export type SNSNotificationArn = typeof SNSNotificationArn.Type;

export const GroupingType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("ACCOUNT_BASED").annotate({ identifier: "GroupingType" }),
);

export type GroupingType = typeof GroupingType.Type;

export const CustomComponentName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_5.annotate({ identifier: "CustomComponentName" }),
  ),
);

export type CustomComponentName = typeof CustomComponentName.Type;

export const ResourceARN = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1011),
    schemaPattern_4.annotate({ identifier: "ResourceARN" }),
  ),
);

export type ResourceARN = typeof ResourceARN.Type;

export const LogPatternSetName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(30),
    schemaPattern.annotate({ identifier: "LogPatternSetName" }),
  ),
);

export type LogPatternSetName = typeof LogPatternSetName.Type;

export const LogPatternName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(50),
    schemaPattern.annotate({ identifier: "LogPatternName" }),
  ),
);

export type LogPatternName = typeof LogPatternName.Type;

export const LogPatternRegex = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(50),
    schemaPattern_6.annotate({ identifier: "LogPatternRegex" }),
  ),
);

export type LogPatternRegex = typeof LogPatternRegex.Type;

export const AccountId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(12),
    Schema_isMaxCodePoints(12),
    schemaPattern_7.annotate({ identifier: "AccountId" }),
  ),
);

export type AccountId = typeof AccountId.Type;

export const Tier = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CUSTOM"),
    Schema_Literal("DEFAULT"),
    Schema_Literal("DOT_NET_CORE"),
    Schema_Literal("DOT_NET_WORKER"),
    Schema_Literal("DOT_NET_WEB_TIER"),
    Schema_Literal("DOT_NET_WEB"),
    Schema_Literal("SQL_SERVER"),
    Schema_Literal("SQL_SERVER_ALWAYSON_AVAILABILITY_GROUP"),
    Schema_Literal("MYSQL"),
    Schema_Literal("POSTGRESQL"),
    Schema_Literal("JAVA_JMX"),
    Schema_Literal("ORACLE"),
    Schema_Literal("SAP_HANA_MULTI_NODE"),
    Schema_Literal("SAP_HANA_SINGLE_NODE"),
    Schema_Literal("SAP_HANA_HIGH_AVAILABILITY"),
    Schema_Literal("SAP_ASE_SINGLE_NODE"),
    Schema_Literal("SAP_ASE_HIGH_AVAILABILITY"),
    Schema_Literal("SQL_SERVER_FAILOVER_CLUSTER_INSTANCE"),
    Schema_Literal("SHAREPOINT"),
    Schema_Literal("ACTIVE_DIRECTORY"),
    Schema_Literal("SAP_NETWEAVER_STANDARD"),
    Schema_Literal("SAP_NETWEAVER_DISTRIBUTED"),
    Schema_Literal("SAP_NETWEAVER_HIGH_AVAILABILITY"),
  ]).annotate({ identifier: "Tier" }),
);

export type Tier = typeof Tier.Type;

export const ComponentConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(10000),
    schemaPattern_6.annotate({ identifier: "ComponentConfiguration" }),
  ),
);

export type ComponentConfiguration = typeof ComponentConfiguration.Type;

export const WorkloadName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(12),
    schemaPattern.annotate({ identifier: "WorkloadName" }),
  ),
);

export type WorkloadName = typeof WorkloadName.Type;

export const RecommendationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("INFRA_ONLY"),
    Schema_Literal("WORKLOAD_ONLY"),
    Schema_Literal("ALL"),
  ]).annotate({ identifier: "RecommendationType" }),
);

export type RecommendationType = typeof RecommendationType.Type;

export const ObservationId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(38),
    Schema_isMaxCodePoints(38),
    schemaPattern_8.annotate({ identifier: "ObservationId" }),
  ),
);

export type ObservationId = typeof ObservationId.Type;

export const ProblemId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(38),
    Schema_isMaxCodePoints(38),
    schemaPattern_9.annotate({ identifier: "ProblemId" }),
  ),
);

export type ProblemId = typeof ProblemId.Type;

export const PaginationToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024),
    schemaPattern_10.annotate({ identifier: "PaginationToken" }),
  ),
);

export type PaginationToken = typeof PaginationToken.Type;

export const ConfigurationEventStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("INFO"),
    Schema_Literal("WARN"),
    Schema_Literal("ERROR"),
  ]).annotate({ identifier: "ConfigurationEventStatus" }),
);

export type ConfigurationEventStatus = typeof ConfigurationEventStatus.Type;

export const Visibility = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("IGNORED"), Schema_Literal("VISIBLE")]).annotate(
    { identifier: "Visibility" },
  ),
);

export type Visibility = typeof Visibility.Type;

export const AmazonResourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1011),
    schemaPattern_4.annotate({ identifier: "AmazonResourceName" }),
  ),
);

export type AmazonResourceName = typeof AmazonResourceName.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_11.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const UpdateStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("RESOLVED").annotate({ identifier: "UpdateStatus" }),
);

export type UpdateStatus = typeof UpdateStatus.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_11.annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const DiscoveryType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("RESOURCE_GROUP_BASED"),
    Schema_Literal("ACCOUNT_BASED"),
  ]).annotate({ identifier: "DiscoveryType" }),
);

export type DiscoveryType = typeof DiscoveryType.Type;

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(50),
    schemaPattern_12.annotate({ identifier: "ResourceType" }),
  ),
);

export type ResourceType = typeof ResourceType.Type;

export const OsType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("WINDOWS"), Schema_Literal("LINUX")]).annotate({
    identifier: "OsType",
  }),
);

export type OsType = typeof OsType.Type;

export const LogFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ERROR"),
    Schema_Literal("WARN"),
    Schema_Literal("INFO"),
  ]).annotate({ identifier: "LogFilter" }),
);

export type LogFilter = typeof LogFilter.Type;

export const CloudWatchEventSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("EC2"),
    Schema_Literal("CODE_DEPLOY"),
    Schema_Literal("HEALTH"),
    Schema_Literal("RDS"),
  ]).annotate({ identifier: "CloudWatchEventSource" }),
);

export type CloudWatchEventSource = typeof CloudWatchEventSource.Type;

export const Status = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("IGNORE"),
    Schema_Literal("RESOLVED"),
    Schema_Literal("PENDING"),
    Schema_Literal("RECURRING"),
    Schema_Literal("RECOVERING"),
  ]).annotate({ identifier: "Status" }),
);

export type Status = typeof Status.Type;

export const SeverityLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Informative"),
    Schema_Literal("Low"),
    Schema_Literal("Medium"),
    Schema_Literal("High"),
  ]).annotate({ identifier: "SeverityLevel" }),
);

export type SeverityLevel = typeof SeverityLevel.Type;

export const ResolutionMethod = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("MANUAL"),
    Schema_Literal("AUTOMATIC"),
    Schema_Literal("UNRESOLVED"),
  ]).annotate({ identifier: "ResolutionMethod" }),
);

export type ResolutionMethod = typeof ResolutionMethod.Type;

export const ConfigurationEventResourceType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("CLOUDWATCH_ALARM"),
      Schema_Literal("CLOUDWATCH_LOG"),
      Schema_Literal("CLOUDFORMATION"),
      Schema_Literal("SSM_ASSOCIATION"),
    ]).annotate({ identifier: "ConfigurationEventResourceType" }),
);

export type ConfigurationEventResourceType =
  typeof ConfigurationEventResourceType.Type;

export const WorkloadMetaData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "WorkloadMetaData",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type WorkloadMetaData = typeof WorkloadMetaData.Type;

export const FeedbackValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("NOT_SPECIFIED"),
    Schema_Literal("USEFUL"),
    Schema_Literal("NOT_USEFUL"),
  ]).annotate({ identifier: "FeedbackValue" }),
);

export type FeedbackValue = typeof FeedbackValue.Type;

export const DeleteApplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceGroupName: ResourceGroupName,
  }),
);

export type DeleteApplicationRequest = typeof DeleteApplicationRequest.Type;

export const RemoveWorkloadRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceGroupName: ResourceGroupName,
    ComponentName: ComponentName,
    WorkloadId: WorkloadId,
  }),
);

export type RemoveWorkloadRequest = typeof RemoveWorkloadRequest.Type;

export const UpdateApplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceGroupName: ResourceGroupName,
    OpsCenterEnabled: Schema_optionalKey(Schema_Boolean),
    CWEMonitorEnabled: Schema_optionalKey(Schema_Boolean),
    OpsItemSNSTopicArn: Schema_optionalKey(OpsItemSNSTopicArn),
    SNSNotificationArn: Schema_optionalKey(SNSNotificationArn),
    RemoveSNSTopic: Schema_optionalKey(Schema_Boolean),
    AutoConfigEnabled: Schema_optionalKey(Schema_Boolean),
    AttachMissingPermission: Schema_optionalKey(Schema_Boolean),
  }),
);

export type UpdateApplicationRequest = typeof UpdateApplicationRequest.Type;

export const DeleteComponentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceGroupName: ResourceGroupName,
    ComponentName: CustomComponentName,
  }),
);

export type DeleteComponentRequest = typeof DeleteComponentRequest.Type;

export const CreateComponentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceGroupName: ResourceGroupName,
    ComponentName: CustomComponentName,
    ResourceList: Schema_Array(ResourceARN),
  }),
);

export type CreateComponentRequest = typeof CreateComponentRequest.Type;

export const UpdateComponentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceGroupName: ResourceGroupName,
    ComponentName: CustomComponentName,
    NewComponentName: Schema_optionalKey(CustomComponentName),
    ResourceList: Schema_optionalKey(Schema_Array(ResourceARN)),
  }),
);

export type UpdateComponentRequest = typeof UpdateComponentRequest.Type;

export const DeleteLogPatternRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceGroupName: ResourceGroupName,
    PatternSetName: LogPatternSetName,
    PatternName: LogPatternName,
  }),
);

export type DeleteLogPatternRequest = typeof DeleteLogPatternRequest.Type;

export const CreateLogPatternRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceGroupName: ResourceGroupName,
    PatternSetName: LogPatternSetName,
    PatternName: LogPatternName,
    Pattern: LogPatternRegex,
    Rank: Schema_Number.annotate({ format: "int32", default: 0 }).check(
      Schema_isInt(),
    ),
  }),
);

export type CreateLogPatternRequest = typeof CreateLogPatternRequest.Type;

export const UpdateLogPatternRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceGroupName: ResourceGroupName,
    PatternSetName: LogPatternSetName,
    PatternName: LogPatternName,
    Pattern: Schema_optionalKey(LogPatternRegex),
    Rank: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
  }),
);

export type UpdateLogPatternRequest = typeof UpdateLogPatternRequest.Type;

export const LogPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PatternSetName: Schema_optionalKey(LogPatternSetName),
    PatternName: Schema_optionalKey(LogPatternName),
    Pattern: Schema_optionalKey(LogPatternRegex),
    Rank: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
  }).annotate({ identifier: "LogPattern" }),
);

export type LogPattern = typeof LogPattern.Type;

export const DescribeApplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceGroupName: ResourceGroupName,
    AccountId: Schema_optionalKey(AccountId),
  }),
);

export type DescribeApplicationRequest = typeof DescribeApplicationRequest.Type;

export const DescribeComponentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceGroupName: ResourceGroupName,
    ComponentName: ComponentName,
    AccountId: Schema_optionalKey(AccountId),
  }),
);

export type DescribeComponentRequest = typeof DescribeComponentRequest.Type;

export const DescribeComponentConfigurationRequest = DescribeComponentRequest;

export type DescribeComponentConfigurationRequest =
  typeof DescribeComponentConfigurationRequest.Type;

export const DescribeLogPatternRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceGroupName: ResourceGroupName,
    PatternSetName: LogPatternSetName,
    PatternName: LogPatternName,
    AccountId: Schema_optionalKey(AccountId),
  }),
);

export type DescribeLogPatternRequest = typeof DescribeLogPatternRequest.Type;

export const DescribeWorkloadRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceGroupName: ResourceGroupName,
    ComponentName: ComponentName,
    WorkloadId: WorkloadId,
    AccountId: Schema_optionalKey(AccountId),
  }),
);

export type DescribeWorkloadRequest = typeof DescribeWorkloadRequest.Type;

export const DescribeComponentConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Monitor: Schema_optionalKey(Schema_Boolean),
      Tier: Schema_optionalKey(Tier),
      ComponentConfiguration: Schema_optionalKey(ComponentConfiguration),
    }),
  );

export type DescribeComponentConfigurationResponse =
  typeof DescribeComponentConfigurationResponse.Type;

export const DescribeComponentConfigurationRecommendationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ComponentConfiguration: Schema_optionalKey(ComponentConfiguration),
    }),
  );

export type DescribeComponentConfigurationRecommendationResponse =
  typeof DescribeComponentConfigurationRecommendationResponse.Type;

export const UpdateComponentConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ResourceGroupName: ResourceGroupName,
      ComponentName: ComponentName,
      Monitor: Schema_optionalKey(Schema_Boolean),
      Tier: Schema_optionalKey(Tier),
      ComponentConfiguration: Schema_optionalKey(ComponentConfiguration),
      AutoConfigEnabled: Schema_optionalKey(Schema_Boolean),
    }),
  );

export type UpdateComponentConfigurationRequest =
  typeof UpdateComponentConfigurationRequest.Type;

export const WorkloadConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkloadName: Schema_optionalKey(WorkloadName),
    Tier: Schema_optionalKey(Tier),
    Configuration: Schema_optionalKey(ComponentConfiguration),
  }).annotate({ identifier: "WorkloadConfiguration" }),
);

export type WorkloadConfiguration = typeof WorkloadConfiguration.Type;

export const Workload = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkloadId: Schema_optionalKey(WorkloadId),
    ComponentName: Schema_optionalKey(ComponentName),
    WorkloadName: Schema_optionalKey(WorkloadName),
    Tier: Schema_optionalKey(Tier),
    WorkloadRemarks: Schema_optionalKey(Schema_String),
    MissingWorkloadConfig: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "Workload" }),
);

export type Workload = typeof Workload.Type;

export const DescribeComponentConfigurationRecommendationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ResourceGroupName: ResourceGroupName,
      ComponentName: ComponentName,
      Tier: Tier,
      WorkloadName: Schema_optionalKey(WorkloadName),
      RecommendationType: Schema_optionalKey(RecommendationType),
    }),
  );

export type DescribeComponentConfigurationRecommendationRequest =
  typeof DescribeComponentConfigurationRecommendationRequest.Type;

export const DescribeObservationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ObservationId: ObservationId,
    AccountId: Schema_optionalKey(AccountId),
  }),
);

export type DescribeObservationRequest = typeof DescribeObservationRequest.Type;

export const DescribeProblemRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProblemId: ProblemId,
    AccountId: Schema_optionalKey(AccountId),
  }),
);

export type DescribeProblemRequest = typeof DescribeProblemRequest.Type;

export const DescribeProblemObservationsRequest = DescribeProblemRequest;

export type DescribeProblemObservationsRequest =
  typeof DescribeProblemObservationsRequest.Type;

export const ListApplicationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(40).annotate({
          expected: "a value less than or equal to 40",
        }),
      ),
    ),
    NextToken: Schema_optionalKey(PaginationToken),
    AccountId: Schema_optionalKey(AccountId),
  }),
);

export type ListApplicationsRequest = typeof ListApplicationsRequest.Type;

export const ListComponentsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceGroupName: ResourceGroupName,
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(40).annotate({
          expected: "a value less than or equal to 40",
        }),
      ),
    ),
    NextToken: Schema_optionalKey(PaginationToken),
    AccountId: Schema_optionalKey(AccountId),
  }),
);

export type ListComponentsRequest = typeof ListComponentsRequest.Type;

export const ListLogPatternSetsRequest = ListComponentsRequest;

export type ListLogPatternSetsRequest = typeof ListLogPatternSetsRequest.Type;

export const ListLogPatternSetsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceGroupName: Schema_optionalKey(ResourceGroupName),
    AccountId: Schema_optionalKey(AccountId),
    LogPatternSets: Schema_optionalKey(Schema_Array(LogPatternSetName)),
    NextToken: Schema_optionalKey(PaginationToken),
  }),
);

export type ListLogPatternSetsResponse = typeof ListLogPatternSetsResponse.Type;

export const ListLogPatternsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceGroupName: ResourceGroupName,
    PatternSetName: Schema_optionalKey(LogPatternSetName),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(40).annotate({
          expected: "a value less than or equal to 40",
        }),
      ),
    ),
    NextToken: Schema_optionalKey(PaginationToken),
    AccountId: Schema_optionalKey(AccountId),
  }),
);

export type ListLogPatternsRequest = typeof ListLogPatternsRequest.Type;

export const ListWorkloadsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceGroupName: ResourceGroupName,
    ComponentName: ComponentName,
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(40).annotate({
          expected: "a value less than or equal to 40",
        }),
      ),
    ),
    NextToken: Schema_optionalKey(PaginationToken),
    AccountId: Schema_optionalKey(AccountId),
  }),
);

export type ListWorkloadsRequest = typeof ListWorkloadsRequest.Type;

export const ListConfigurationHistoryRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ResourceGroupName: Schema_optionalKey(ResourceGroupName),
      StartTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      EndTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      EventStatus: Schema_optionalKey(ConfigurationEventStatus),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(40).annotate({
            expected: "a value less than or equal to 40",
          }),
        ),
      ),
      NextToken: Schema_optionalKey(PaginationToken),
      AccountId: Schema_optionalKey(AccountId),
    }),
);

export type ListConfigurationHistoryRequest =
  typeof ListConfigurationHistoryRequest.Type;

export const ListProblemsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccountId: Schema_optionalKey(AccountId),
    ResourceGroupName: Schema_optionalKey(ResourceGroupName),
    StartTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EndTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(40).annotate({
          expected: "a value less than or equal to 40",
        }),
      ),
    ),
    NextToken: Schema_optionalKey(PaginationToken),
    ComponentName: Schema_optionalKey(ComponentName),
    Visibility: Schema_optionalKey(Visibility),
  }),
);

export type ListProblemsRequest = typeof ListProblemsRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: AmazonResourceName,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const TooManyTagsException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(Schema_String),
    ResourceName: Schema_optionalKey(AmazonResourceName),
  }),
);

export type TooManyTagsException = typeof TooManyTagsException.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: AmazonResourceName,
    TagKeys: Schema_Array(TagKey).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(200),
    ),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateProblemRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProblemId: ProblemId,
    UpdateStatus: Schema_optionalKey(UpdateStatus),
    Visibility: Schema_optionalKey(Visibility),
  }),
);

export type UpdateProblemRequest = typeof UpdateProblemRequest.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: TagKey,
    Value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const ApplicationInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccountId: Schema_optionalKey(AccountId),
    ResourceGroupName: Schema_optionalKey(ResourceGroupName),
    LifeCycle: Schema_optionalKey(Schema_String),
    OpsItemSNSTopicArn: Schema_optionalKey(OpsItemSNSTopicArn),
    SNSNotificationArn: Schema_optionalKey(SNSNotificationArn),
    OpsCenterEnabled: Schema_optionalKey(Schema_Boolean),
    CWEMonitorEnabled: Schema_optionalKey(Schema_Boolean),
    Remarks: Schema_optionalKey(Schema_String),
    AutoConfigEnabled: Schema_optionalKey(Schema_Boolean),
    DiscoveryType: Schema_optionalKey(DiscoveryType),
    AttachMissingPermission: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "ApplicationInfo" }),
);

export type ApplicationInfo = typeof ApplicationInfo.Type;

export const Observation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(ObservationId),
    StartTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EndTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    SourceType: Schema_optionalKey(Schema_String),
    SourceARN: Schema_optionalKey(Schema_String),
    LogGroup: Schema_optionalKey(Schema_String),
    LineTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LogText: Schema_optionalKey(Schema_String),
    LogFilter: Schema_optionalKey(LogFilter),
    MetricNamespace: Schema_optionalKey(Schema_String),
    MetricName: Schema_optionalKey(Schema_String),
    Unit: Schema_optionalKey(Schema_String),
    Value: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CloudWatchEventId: Schema_optionalKey(Schema_String),
    CloudWatchEventSource: Schema_optionalKey(CloudWatchEventSource),
    CloudWatchEventDetailType: Schema_optionalKey(Schema_String),
    HealthEventArn: Schema_optionalKey(Schema_String),
    HealthService: Schema_optionalKey(Schema_String),
    HealthEventTypeCode: Schema_optionalKey(Schema_String),
    HealthEventTypeCategory: Schema_optionalKey(Schema_String),
    HealthEventDescription: Schema_optionalKey(Schema_String),
    CodeDeployDeploymentId: Schema_optionalKey(Schema_String),
    CodeDeployDeploymentGroup: Schema_optionalKey(Schema_String),
    CodeDeployState: Schema_optionalKey(Schema_String),
    CodeDeployApplication: Schema_optionalKey(Schema_String),
    CodeDeployInstanceGroupId: Schema_optionalKey(Schema_String),
    Ec2State: Schema_optionalKey(Schema_String),
    RdsEventCategories: Schema_optionalKey(Schema_String),
    RdsEventMessage: Schema_optionalKey(Schema_String),
    S3EventName: Schema_optionalKey(Schema_String),
    StatesExecutionArn: Schema_optionalKey(Schema_String),
    StatesArn: Schema_optionalKey(Schema_String),
    StatesStatus: Schema_optionalKey(Schema_String),
    StatesInput: Schema_optionalKey(Schema_String),
    EbsEvent: Schema_optionalKey(Schema_String),
    EbsResult: Schema_optionalKey(Schema_String),
    EbsCause: Schema_optionalKey(Schema_String),
    EbsRequestId: Schema_optionalKey(Schema_String),
    XRayFaultPercent: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    XRayThrottlePercent: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    XRayErrorPercent: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    XRayRequestCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    XRayRequestAverageLatency: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    XRayNodeName: Schema_optionalKey(Schema_String),
    XRayNodeType: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "Observation" }),
);

export type Observation = typeof Observation.Type;

export const ConfigurationEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceGroupName: Schema_optionalKey(ResourceGroupName),
    AccountId: Schema_optionalKey(AccountId),
    MonitoredResourceARN: Schema_optionalKey(Schema_String),
    EventStatus: Schema_optionalKey(ConfigurationEventStatus),
    EventResourceType: Schema_optionalKey(ConfigurationEventResourceType),
    EventTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EventDetail: Schema_optionalKey(Schema_String),
    EventResourceName: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "ConfigurationEvent" }),
);

export type ConfigurationEvent = typeof ConfigurationEvent.Type;

export const DetectedWorkload = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, WorkloadMetaData).check(
    Schema_isPropertyNames(
      Schema_Union([
        Schema_Literal("CUSTOM"),
        Schema_Literal("DEFAULT"),
        Schema_Literal("DOT_NET_CORE"),
        Schema_Literal("DOT_NET_WORKER"),
        Schema_Literal("DOT_NET_WEB_TIER"),
        Schema_Literal("DOT_NET_WEB"),
        Schema_Literal("SQL_SERVER"),
        Schema_Literal("SQL_SERVER_ALWAYSON_AVAILABILITY_GROUP"),
        Schema_Literal("MYSQL"),
        Schema_Literal("POSTGRESQL"),
        Schema_Literal("JAVA_JMX"),
        Schema_Literal("ORACLE"),
        Schema_Literal("SAP_HANA_MULTI_NODE"),
        Schema_Literal("SAP_HANA_SINGLE_NODE"),
        Schema_Literal("SAP_HANA_HIGH_AVAILABILITY"),
        Schema_Literal("SAP_ASE_SINGLE_NODE"),
        Schema_Literal("SAP_ASE_HIGH_AVAILABILITY"),
        Schema_Literal("SQL_SERVER_FAILOVER_CLUSTER_INSTANCE"),
        Schema_Literal("SHAREPOINT"),
        Schema_Literal("ACTIVE_DIRECTORY"),
        Schema_Literal("SAP_NETWEAVER_STANDARD"),
        Schema_Literal("SAP_NETWEAVER_DISTRIBUTED"),
        Schema_Literal("SAP_NETWEAVER_HIGH_AVAILABILITY"),
      ]),
    ).annotate({
      identifier: "DetectedWorkload",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type DetectedWorkload = typeof DetectedWorkload.Type;

export const Feedback = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, FeedbackValue).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(10).annotate({
      expected: "a value with at most 10 entries",
    }),
    Schema_isPropertyNames(Schema_Literal("INSIGHTS_FEEDBACK")).annotate({
      identifier: "Feedback",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Feedback = typeof Feedback.Type;

export const CreateLogPatternResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LogPattern: Schema_optionalKey(LogPattern),
    ResourceGroupName: Schema_optionalKey(ResourceGroupName),
  }),
);

export type CreateLogPatternResponse = typeof CreateLogPatternResponse.Type;

export const DescribeLogPatternResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceGroupName: Schema_optionalKey(ResourceGroupName),
    AccountId: Schema_optionalKey(AccountId),
    LogPattern: Schema_optionalKey(LogPattern),
  }),
);

export type DescribeLogPatternResponse = typeof DescribeLogPatternResponse.Type;

export const ListLogPatternsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceGroupName: Schema_optionalKey(ResourceGroupName),
    AccountId: Schema_optionalKey(AccountId),
    LogPatterns: Schema_optionalKey(Schema_Array(LogPattern)),
    NextToken: Schema_optionalKey(PaginationToken),
  }),
);

export type ListLogPatternsResponse = typeof ListLogPatternsResponse.Type;

export const UpdateLogPatternResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceGroupName: Schema_optionalKey(ResourceGroupName),
    LogPattern: Schema_optionalKey(LogPattern),
  }),
);

export type UpdateLogPatternResponse = typeof UpdateLogPatternResponse.Type;

export const AddWorkloadRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceGroupName: ResourceGroupName,
    ComponentName: ComponentName,
    WorkloadConfiguration: WorkloadConfiguration,
  }),
);

export type AddWorkloadRequest = typeof AddWorkloadRequest.Type;

export const AddWorkloadResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkloadId: Schema_optionalKey(WorkloadId),
    WorkloadConfiguration: Schema_optionalKey(WorkloadConfiguration),
  }),
);

export type AddWorkloadResponse = typeof AddWorkloadResponse.Type;

export const DescribeWorkloadResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkloadId: Schema_optionalKey(WorkloadId),
    WorkloadRemarks: Schema_optionalKey(Schema_String),
    WorkloadConfiguration: Schema_optionalKey(WorkloadConfiguration),
  }),
);

export type DescribeWorkloadResponse = typeof DescribeWorkloadResponse.Type;

export const UpdateWorkloadRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceGroupName: ResourceGroupName,
    ComponentName: ComponentName,
    WorkloadId: Schema_optionalKey(WorkloadId),
    WorkloadConfiguration: WorkloadConfiguration,
  }),
);

export type UpdateWorkloadRequest = typeof UpdateWorkloadRequest.Type;

export const UpdateWorkloadResponse = AddWorkloadResponse;

export type UpdateWorkloadResponse = typeof UpdateWorkloadResponse.Type;

export const ListWorkloadsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkloadList: Schema_optionalKey(Schema_Array(Workload)),
    NextToken: Schema_optionalKey(PaginationToken),
  }),
);

export type ListWorkloadsResponse = typeof ListWorkloadsResponse.Type;

export const CreateApplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceGroupName: Schema_optionalKey(ResourceGroupName),
    OpsCenterEnabled: Schema_optionalKey(Schema_Boolean),
    CWEMonitorEnabled: Schema_optionalKey(Schema_Boolean),
    OpsItemSNSTopicArn: Schema_optionalKey(OpsItemSNSTopicArn),
    SNSNotificationArn: Schema_optionalKey(SNSNotificationArn),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
    ),
    AutoConfigEnabled: Schema_optionalKey(Schema_Boolean),
    AutoCreate: Schema_optionalKey(Schema_Boolean),
    GroupingType: Schema_optionalKey(GroupingType),
    AttachMissingPermission: Schema_optionalKey(Schema_Boolean),
  }),
);

export type CreateApplicationRequest = typeof CreateApplicationRequest.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: AmazonResourceName,
    Tags: Schema_Array(Tag).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(200),
    ),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateApplicationResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationInfo: Schema_optionalKey(ApplicationInfo),
  }),
);

export type CreateApplicationResponse = typeof CreateApplicationResponse.Type;

export const DescribeApplicationResponse = CreateApplicationResponse;

export type DescribeApplicationResponse =
  typeof DescribeApplicationResponse.Type;

export const ListApplicationsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationInfoList: Schema_optionalKey(Schema_Array(ApplicationInfo)),
    NextToken: Schema_optionalKey(PaginationToken),
  }),
);

export type ListApplicationsResponse = typeof ListApplicationsResponse.Type;

export const UpdateApplicationResponse = CreateApplicationResponse;

export type UpdateApplicationResponse = typeof UpdateApplicationResponse.Type;

export const DescribeObservationResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Observation: Schema_optionalKey(Observation),
    }),
);

export type DescribeObservationResponse =
  typeof DescribeObservationResponse.Type;

export const RelatedObservations = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ObservationList: Schema_optionalKey(Schema_Array(Observation)),
  }).annotate({ identifier: "RelatedObservations" }),
);

export type RelatedObservations = typeof RelatedObservations.Type;

export const ListConfigurationHistoryResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EventList: Schema_optionalKey(Schema_Array(ConfigurationEvent)),
      NextToken: Schema_optionalKey(PaginationToken),
    }),
  );

export type ListConfigurationHistoryResponse =
  typeof ListConfigurationHistoryResponse.Type;

export const ApplicationComponent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ComponentName: Schema_optionalKey(ComponentName),
    ComponentRemarks: Schema_optionalKey(Schema_String),
    ResourceType: Schema_optionalKey(ResourceType),
    OsType: Schema_optionalKey(OsType),
    Tier: Schema_optionalKey(Tier),
    Monitor: Schema_optionalKey(Schema_Boolean),
    DetectedWorkload: Schema_optionalKey(DetectedWorkload),
  }).annotate({ identifier: "ApplicationComponent" }),
);

export type ApplicationComponent = typeof ApplicationComponent.Type;

export const Problem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(ProblemId),
    Title: Schema_optionalKey(Schema_String),
    ShortName: Schema_optionalKey(Schema_String),
    Insights: Schema_optionalKey(Schema_String),
    Status: Schema_optionalKey(Status),
    AffectedResource: Schema_optionalKey(Schema_String),
    StartTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EndTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    SeverityLevel: Schema_optionalKey(SeverityLevel),
    AccountId: Schema_optionalKey(AccountId),
    ResourceGroupName: Schema_optionalKey(ResourceGroupName),
    Feedback: Schema_optionalKey(Feedback),
    RecurringCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    LastRecurrenceTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Visibility: Schema_optionalKey(Visibility),
    ResolutionMethod: Schema_optionalKey(ResolutionMethod),
  }).annotate({ identifier: "Problem" }),
);

export type Problem = typeof Problem.Type;

export const DescribeProblemObservationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RelatedObservations: Schema_optionalKey(RelatedObservations),
    }),
  );

export type DescribeProblemObservationsResponse =
  typeof DescribeProblemObservationsResponse.Type;

export const DescribeComponentResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationComponent: Schema_optionalKey(ApplicationComponent),
    ResourceList: Schema_optionalKey(Schema_Array(ResourceARN)),
  }),
);

export type DescribeComponentResponse = typeof DescribeComponentResponse.Type;

export const ListComponentsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationComponentList: Schema_optionalKey(
      Schema_Array(ApplicationComponent),
    ),
    NextToken: Schema_optionalKey(PaginationToken),
  }),
);

export type ListComponentsResponse = typeof ListComponentsResponse.Type;

export const DescribeProblemResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Problem: Schema_optionalKey(Problem),
    SNSNotificationArn: Schema_optionalKey(SNSNotificationArn),
  }),
);

export type DescribeProblemResponse = typeof DescribeProblemResponse.Type;

export const ListProblemsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProblemList: Schema_optionalKey(Schema_Array(Problem)),
    NextToken: Schema_optionalKey(PaginationToken),
    ResourceGroupName: Schema_optionalKey(ResourceGroupName),
    AccountId: Schema_optionalKey(AccountId),
  }),
);

export type ListProblemsResponse = typeof ListProblemsResponse.Type;
