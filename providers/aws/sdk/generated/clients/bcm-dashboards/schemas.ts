// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  type Codec as Schema_Codec,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isInt as Schema_isInt,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Json as Schema_Json,
  Literal as Schema_Literal,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  suspend as Schema_suspend,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(?!.* {2})[a-zA-Z][a-zA-Z0-9 _-]{0,48}[a-zA-Z0-9_-]$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(?!.* {2})[ a-zA-Z0-9.,!?;:@#$%&\\-_/\\\\]*$", "u"),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z0-9]*:bcm-dashboards::[0-9]{12}:dashboard\\/(\\*|[-a-z0-9]+)$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\S\\s]*$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\u0021-\\u007E]+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z0-9]*:bcm-dashboards::[0-9]{12}:scheduled-report\\/(\\*|[-a-z0-9]+)$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z0-9]*:bcm-dashboards::[0-9]{12}:(dashboard|scheduled-report)\\/(\\*|[-a-z0-9]+)$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z0-9]*:iam::[0-9]{12}:role\\/[a-zA-Z0-9+=,.@_/-]+$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9a-f]{32}$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(?!.* {2})[a-zA-Z0-9_-][ a-zA-Z0-9_-]*[a-zA-Z0-9_-]$",
      "u",
    ),
  ),
);

export const DashboardName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(2),
    Schema_isMaxCodePoints(50),
    schemaPattern.annotate({ identifier: "DashboardName" }),
  ),
);

export type DashboardName = typeof Schema_String.Type;

export const Description = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(200),
    schemaPattern_2.annotate({ identifier: "Description" }),
  ),
);

export type Description = typeof Schema_String.Type;

export const DashboardArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(20),
    Schema_isMaxCodePoints(2048),
    schemaPattern_3.annotate({ identifier: "DashboardArn" }),
  ),
);

export type DashboardArn = typeof Schema_String.Type;

export const GenericString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024),
    schemaPattern_4.annotate({ identifier: "GenericString" }),
  ),
);

export type GenericString = typeof Schema_String.Type;

export const ClientToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_5.annotate({ identifier: "ClientToken" }),
  ),
);

export type ClientToken = typeof Schema_String.Type;

export const ScheduledReportArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(20),
    Schema_isMaxCodePoints(2048),
    schemaPattern_6.annotate({ identifier: "ScheduledReportArn" }),
  ),
);

export type ScheduledReportArn = typeof Schema_String.Type;

export const DashboardType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("CUSTOM").annotate({ identifier: "DashboardType" }),
);

export type DashboardType = "CUSTOM";

export const NextPageToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(8192),
    schemaPattern_4.annotate({ identifier: "NextPageToken" }),
  ),
);

export type NextPageToken = typeof Schema_String.Type;

export const ResourceArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(20),
    Schema_isMaxCodePoints(2048),
    schemaPattern_7.annotate({ identifier: "ResourceArn" }),
  ),
);

export type ResourceArn = typeof Schema_String.Type;

export const ResourceTagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_4.annotate({ identifier: "ResourceTagKey" }),
  ),
);

export type ResourceTagKey = typeof Schema_String.Type;

export const ScheduledReportName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(2),
    Schema_isMaxCodePoints(50),
    schemaPattern.annotate({ identifier: "ScheduledReportName" }),
  ),
);

export type ScheduledReportName = typeof Schema_String.Type;

export const ServiceRoleArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(20),
    Schema_isMaxCodePoints(2048),
    schemaPattern_8.annotate({ identifier: "ServiceRoleArn" }),
  ),
);

export type ServiceRoleArn = typeof Schema_String.Type;

export const WidgetId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(32),
    Schema_isMaxCodePoints(32),
    schemaPattern_9.annotate({ identifier: "WidgetId" }),
  ),
);

export type WidgetId = typeof Schema_String.Type;

export const WidgetTitle = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(2),
    Schema_isMaxCodePoints(50),
    schemaPattern_10.annotate({ identifier: "WidgetTitle" }),
  ),
);

export type WidgetTitle = typeof Schema_String.Type;

export const ResourceTagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_4.annotate({ identifier: "ResourceTagValue" }),
  ),
);

export type ResourceTagValue = typeof Schema_String.Type;

export const HealthStatusCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("HEALTHY"),
    Schema_Literal("UNHEALTHY"),
  ]).annotate({ identifier: "HealthStatusCode" }),
);

export type HealthStatusCode = "HEALTHY" | "UNHEALTHY";

export const StatusReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("DATA_SOURCE_ACCESS_DENIED"),
    Schema_Literal("EXECUTION_ROLE_ASSUME_FAILED"),
    Schema_Literal("EXECUTION_ROLE_INSUFFICIENT_PERMISSIONS"),
    Schema_Literal("DASHBOARD_NOT_FOUND"),
    Schema_Literal("DASHBOARD_ACCESS_DENIED"),
    Schema_Literal("INTERNAL_FAILURE"),
    Schema_Literal("WIDGET_ID_NOT_FOUND"),
  ]).annotate({ identifier: "StatusReason" }),
);

export type StatusReason =
  | "DATA_SOURCE_ACCESS_DENIED"
  | "EXECUTION_ROLE_ASSUME_FAILED"
  | "EXECUTION_ROLE_INSUFFICIENT_PERMISSIONS"
  | "DASHBOARD_NOT_FOUND"
  | "DASHBOARD_ACCESS_DENIED"
  | "INTERNAL_FAILURE"
  | "WIDGET_ID_NOT_FOUND";

export const ScheduleState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ENABLED"),
    Schema_Literal("DISABLED"),
  ]).annotate({ identifier: "ScheduleState" }),
);

export type ScheduleState = "ENABLED" | "DISABLED";

export const SchedulePeriod = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    startTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    endTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "SchedulePeriod" }),
);

export type SchedulePeriod = {
  readonly startTime?: typeof Schema_Number.Type;
  readonly endTime?: typeof Schema_Number.Type;
};

export const DateTimeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ABSOLUTE"),
    Schema_Literal("RELATIVE"),
  ]).annotate({ identifier: "DateTimeType" }),
);

export type DateTimeType = "ABSOLUTE" | "RELATIVE";

export const TableDisplayConfigStruct = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "TableDisplayConfigStruct" }),
);

export type TableDisplayConfigStruct = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Json.Type>
>;

export const MetricName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("AmortizedCost"),
    Schema_Literal("BlendedCost"),
    Schema_Literal("NetAmortizedCost"),
    Schema_Literal("NetUnblendedCost"),
    Schema_Literal("NormalizedUsageAmount"),
    Schema_Literal("UnblendedCost"),
    Schema_Literal("UsageQuantity"),
    Schema_Literal("SpendCoveredBySavingsPlans"),
    Schema_Literal("Hour"),
    Schema_Literal("Unit"),
    Schema_Literal("Cost"),
  ]).annotate({ identifier: "MetricName" }),
);

export type MetricName =
  | "AmortizedCost"
  | "BlendedCost"
  | "NetAmortizedCost"
  | "NetUnblendedCost"
  | "NormalizedUsageAmount"
  | "UnblendedCost"
  | "UsageQuantity"
  | "SpendCoveredBySavingsPlans"
  | "Hour"
  | "Unit"
  | "Cost";

export const Granularity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("HOURLY"),
    Schema_Literal("DAILY"),
    Schema_Literal("MONTHLY"),
  ]).annotate({ identifier: "Granularity" }),
);

export type Granularity = "HOURLY" | "DAILY" | "MONTHLY";

export const GroupDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_4,
    ),
    type: Schema_optionalKey(
      Schema_suspend(
        (): Schema_Codec<GroupDefinitionType> => GroupDefinitionType,
      ).annotate({ default: "DIMENSION" }),
    ),
  }).annotate({ identifier: "GroupDefinition" }),
);

export type GroupDefinition = {
  readonly key: typeof Schema_String.Type;
  readonly type?: GroupDefinitionType;
};

export const GroupDefinitionType: Schema_Codec<GroupDefinitionType> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("DIMENSION"),
      Schema_Literal("TAG"),
      Schema_Literal("COST_CATEGORY"),
    ]).annotate({ identifier: "GroupDefinitionType" }),
  );

export type GroupDefinitionType = "DIMENSION" | "TAG" | "COST_CATEGORY";

export const VisualType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("LINE"),
    Schema_Literal("BAR"),
    Schema_Literal("STACK"),
  ]).annotate({ identifier: "VisualType" }),
);

export type VisualType = "LINE" | "BAR" | "STACK";

export const Dimension = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("AZ"),
    Schema_Literal("INSTANCE_TYPE"),
    Schema_Literal("LINKED_ACCOUNT"),
    Schema_Literal("OPERATION"),
    Schema_Literal("PURCHASE_TYPE"),
    Schema_Literal("REGION"),
    Schema_Literal("SERVICE"),
    Schema_Literal("USAGE_TYPE"),
    Schema_Literal("USAGE_TYPE_GROUP"),
    Schema_Literal("RECORD_TYPE"),
    Schema_Literal("RESOURCE_ID"),
    Schema_Literal("SUBSCRIPTION_ID"),
    Schema_Literal("TAG_KEY"),
    Schema_Literal("OPERATING_SYSTEM"),
    Schema_Literal("TENANCY"),
    Schema_Literal("BILLING_ENTITY"),
    Schema_Literal("RESERVATION_ID"),
    Schema_Literal("COST_CATEGORY_NAME"),
    Schema_Literal("DATABASE_ENGINE"),
    Schema_Literal("LEGAL_ENTITY_NAME"),
    Schema_Literal("SAVINGS_PLANS_TYPE"),
    Schema_Literal("INSTANCE_TYPE_FAMILY"),
    Schema_Literal("CACHE_ENGINE"),
    Schema_Literal("DEPLOYMENT_OPTION"),
    Schema_Literal("SCOPE"),
    Schema_Literal("PLATFORM"),
  ]).annotate({ identifier: "Dimension" }),
);

export type Dimension =
  | "AZ"
  | "INSTANCE_TYPE"
  | "LINKED_ACCOUNT"
  | "OPERATION"
  | "PURCHASE_TYPE"
  | "REGION"
  | "SERVICE"
  | "USAGE_TYPE"
  | "USAGE_TYPE_GROUP"
  | "RECORD_TYPE"
  | "RESOURCE_ID"
  | "SUBSCRIPTION_ID"
  | "TAG_KEY"
  | "OPERATING_SYSTEM"
  | "TENANCY"
  | "BILLING_ENTITY"
  | "RESERVATION_ID"
  | "COST_CATEGORY_NAME"
  | "DATABASE_ENGINE"
  | "LEGAL_ENTITY_NAME"
  | "SAVINGS_PLANS_TYPE"
  | "INSTANCE_TYPE_FAMILY"
  | "CACHE_ENGINE"
  | "DEPLOYMENT_OPTION"
  | "SCOPE"
  | "PLATFORM";

export const MatchOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("EQUALS"),
    Schema_Literal("ABSENT"),
    Schema_Literal("STARTS_WITH"),
    Schema_Literal("ENDS_WITH"),
    Schema_Literal("CONTAINS"),
    Schema_Literal("GREATER_THAN_OR_EQUAL"),
    Schema_Literal("CASE_SENSITIVE"),
    Schema_Literal("CASE_INSENSITIVE"),
  ]).annotate({ identifier: "MatchOption" }),
);

export type MatchOption =
  | "EQUALS"
  | "ABSENT"
  | "STARTS_WITH"
  | "ENDS_WITH"
  | "CONTAINS"
  | "GREATER_THAN_OR_EQUAL"
  | "CASE_SENSITIVE"
  | "CASE_INSENSITIVE";

export const CreateDashboardResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: DashboardArn,
  }),
);

export type CreateDashboardResponse = {
  readonly arn: DashboardArn;
};

export const DeleteDashboardRequest = CreateDashboardResponse;

export type DeleteDashboardRequest = {
  readonly arn: DashboardArn;
};

export const DeleteDashboardResponse = CreateDashboardResponse;

export type DeleteDashboardResponse = {
  readonly arn: DashboardArn;
};

export const GetDashboardRequest = CreateDashboardResponse;

export type GetDashboardRequest = {
  readonly arn: DashboardArn;
};

export const GetResourcePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: DashboardArn,
  }),
);

export type GetResourcePolicyRequest = {
  readonly resourceArn: DashboardArn;
};

export const UpdateDashboardResponse = CreateDashboardResponse;

export type UpdateDashboardResponse = {
  readonly arn: DashboardArn;
};

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: GenericString,
  }),
);

export type ValidationException = {
  readonly message: GenericString;
};

export const ServiceQuotaExceededException = ValidationException;

export type ServiceQuotaExceededException = {
  readonly message: GenericString;
};

export const AccessDeniedException = ValidationException;

export type AccessDeniedException = {
  readonly message: GenericString;
};

export const ThrottlingException = ValidationException;

export type ThrottlingException = {
  readonly message: GenericString;
};

export const InternalServerException = ValidationException;

export type InternalServerException = {
  readonly message: GenericString;
};

export const ConflictException = ValidationException;

export type ConflictException = {
  readonly message: GenericString;
};

export const ResourceNotFoundException = ValidationException;

export type ResourceNotFoundException = {
  readonly message: GenericString;
};

export const GetResourcePolicyResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: DashboardArn,
    policyDocument: GenericString,
  }),
);

export type GetResourcePolicyResponse = {
  readonly resourceArn: DashboardArn;
  readonly policyDocument: GenericString;
};

export const CreateScheduledReportResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      arn: ScheduledReportArn,
    }),
);

export type CreateScheduledReportResponse = {
  readonly arn: ScheduledReportArn;
};

export const DeleteScheduledReportRequest = CreateScheduledReportResponse;

export type DeleteScheduledReportRequest = {
  readonly arn: ScheduledReportArn;
};

export const DeleteScheduledReportResponse = CreateScheduledReportResponse;

export type DeleteScheduledReportResponse = {
  readonly arn: ScheduledReportArn;
};

export const ExecuteScheduledReportRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      arn: ScheduledReportArn,
      clientToken: Schema_optionalKey(ClientToken),
      dryRun: Schema_optionalKey(Schema_Boolean),
    }),
);

export type ExecuteScheduledReportRequest = {
  readonly arn: ScheduledReportArn;
  readonly clientToken?: ClientToken;
  readonly dryRun?: typeof Schema_Boolean.Type;
};

export const GetScheduledReportRequest = CreateScheduledReportResponse;

export type GetScheduledReportRequest = {
  readonly arn: ScheduledReportArn;
};

export const UpdateScheduledReportResponse = CreateScheduledReportResponse;

export type UpdateScheduledReportResponse = {
  readonly arn: ScheduledReportArn;
};

export const DashboardReference = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: DashboardArn,
    name: DashboardName,
    description: Schema_optionalKey(Description),
    type: DashboardType,
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "DashboardReference" }),
);

export type DashboardReference = {
  readonly arn: DashboardArn;
  readonly name: DashboardName;
  readonly description?: Description;
  readonly type: DashboardType;
  readonly createdAt: typeof Schema_Number.Type;
  readonly updatedAt: typeof Schema_Number.Type;
};

export const ListDashboardsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 20 }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    nextToken: Schema_optionalKey(NextPageToken),
  }),
);

export type ListDashboardsRequest = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: NextPageToken;
};

export const ListScheduledReportsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      nextToken: Schema_optionalKey(NextPageToken),
      maxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 50 }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }),
);

export type ListScheduledReportsRequest = {
  readonly nextToken?: NextPageToken;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: ResourceArn,
  }),
);

export type ListTagsForResourceRequest = {
  readonly resourceArn: ResourceArn;
};

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: ResourceArn,
    resourceTagKeys: Schema_Array(ResourceTagKey).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(200),
    ),
  }),
);

export type UntagResourceRequest = {
  readonly resourceArn: ResourceArn;
  readonly resourceTagKeys: ReadonlyArray<ResourceTagKey>;
};

export const ResourceTag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: ResourceTagKey,
    value: ResourceTagValue,
  }).annotate({ identifier: "ResourceTag" }),
);

export type ResourceTag = {
  readonly key: ResourceTagKey;
  readonly value: ResourceTagValue;
};

export const HealthStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    statusCode: HealthStatusCode,
    lastRefreshedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    statusReasons: Schema_optionalKey(Schema_Array(StatusReason)),
  }).annotate({ identifier: "HealthStatus" }),
);

export type HealthStatus = {
  readonly statusCode: HealthStatusCode;
  readonly lastRefreshedAt?: typeof Schema_Number.Type;
  readonly statusReasons?: ReadonlyArray<StatusReason>;
};

export const ScheduleConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    scheduleExpression: Schema_optionalKey(GenericString),
    scheduleExpressionTimeZone: Schema_optionalKey(GenericString),
    schedulePeriod: Schema_optionalKey(SchedulePeriod),
    state: Schema_optionalKey(ScheduleState),
  }).annotate({ identifier: "ScheduleConfig" }),
);

export type ScheduleConfig = {
  readonly scheduleExpression?: GenericString;
  readonly scheduleExpressionTimeZone?: GenericString;
  readonly schedulePeriod?: SchedulePeriod;
  readonly state?: ScheduleState;
};

export const DateTimeValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: DateTimeType,
    value: GenericString,
  }).annotate({ identifier: "DateTimeValue" }),
);

export type DateTimeValue = {
  readonly type: DateTimeType;
  readonly value: GenericString;
};

export const GraphDisplayConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    visualType: VisualType,
  }).annotate({ identifier: "GraphDisplayConfig" }),
);

export type GraphDisplayConfig = {
  readonly visualType: VisualType;
};

export const DimensionValues = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: Dimension,
    values: Schema_Array(Schema_String),
    matchOptions: Schema_optionalKey(Schema_Array(MatchOption)),
  }).annotate({ identifier: "DimensionValues" }),
);

export type DimensionValues = {
  readonly key: Dimension;
  readonly values: ReadonlyArray<typeof Schema_String.Type>;
  readonly matchOptions?: ReadonlyArray<MatchOption>;
};

export const TagValues = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: Schema_optionalKey(Schema_String),
    values: Schema_optionalKey(Schema_Array(Schema_String)),
    matchOptions: Schema_optionalKey(Schema_Array(MatchOption)),
  }).annotate({ identifier: "TagValues" }),
);

export type TagValues = {
  readonly key?: typeof Schema_String.Type;
  readonly values?: ReadonlyArray<typeof Schema_String.Type>;
  readonly matchOptions?: ReadonlyArray<MatchOption>;
};

export const CostCategoryValues = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: Schema_optionalKey(Schema_String),
    values: Schema_optionalKey(Schema_Array(Schema_String)),
    matchOptions: Schema_optionalKey(Schema_Array(MatchOption)),
  }).annotate({ identifier: "CostCategoryValues" }),
);

export type CostCategoryValues = {
  readonly key?: typeof Schema_String.Type;
  readonly values?: ReadonlyArray<typeof Schema_String.Type>;
  readonly matchOptions?: ReadonlyArray<MatchOption>;
};

export const ListDashboardsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dashboards: Schema_Array(DashboardReference),
    nextToken: Schema_optionalKey(NextPageToken),
  }),
);

export type ListDashboardsResponse = {
  readonly dashboards: ReadonlyArray<DashboardReference>;
  readonly nextToken?: NextPageToken;
};

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      resourceTags: Schema_optionalKey(
        Schema_Array(ResourceTag).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(200),
        ),
      ),
    }),
);

export type ListTagsForResourceResponse = {
  readonly resourceTags?: ReadonlyArray<ResourceTag>;
};

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: ResourceArn,
    resourceTags: Schema_Array(ResourceTag).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(200),
    ),
  }),
);

export type TagResourceRequest = {
  readonly resourceArn: ResourceArn;
  readonly resourceTags: ReadonlyArray<ResourceTag>;
};

export const ExecuteScheduledReportResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      healthStatus: Schema_optionalKey(HealthStatus),
      executionTriggered: Schema_optionalKey(Schema_Boolean),
    }),
);

export type ExecuteScheduledReportResponse = {
  readonly healthStatus?: HealthStatus;
  readonly executionTriggered?: typeof Schema_Boolean.Type;
};

export const ScheduledReportSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: ScheduledReportArn,
    name: ScheduledReportName,
    dashboardArn: DashboardArn,
    scheduleExpression: GenericString,
    state: ScheduleState,
    healthStatus: HealthStatus,
    scheduleExpressionTimeZone: Schema_optionalKey(GenericString),
    widgetIds: Schema_optionalKey(
      Schema_Array(Schema_String).check(Schema_isMaxLength(1)),
    ),
  }).annotate({ identifier: "ScheduledReportSummary" }),
);

export type ScheduledReportSummary = {
  readonly arn: ScheduledReportArn;
  readonly name: ScheduledReportName;
  readonly dashboardArn: DashboardArn;
  readonly scheduleExpression: GenericString;
  readonly state: ScheduleState;
  readonly healthStatus: HealthStatus;
  readonly scheduleExpressionTimeZone?: GenericString;
  readonly widgetIds?: ReadonlyArray<typeof Schema_String.Type>;
};

export const DateTimeRange = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    startTime: DateTimeValue,
    endTime: DateTimeValue,
  }).annotate({ identifier: "DateTimeRange" }),
);

export type DateTimeRange = {
  readonly startTime: DateTimeValue;
  readonly endTime: DateTimeValue;
};

export const GraphDisplayConfigMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, GraphDisplayConfig).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(1024),
        schemaPattern_4,
      ),
    ).annotate({
      identifier: "GraphDisplayConfigMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type GraphDisplayConfigMap = Readonly<
  Record<typeof Schema_String.Type, GraphDisplayConfig>
>;

export const Expression: Schema_Codec<Expression> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      or: Schema_optionalKey(
        Schema_Array(
          Schema_suspend((): Schema_Codec<Expression> => Expression),
        ),
      ),
      and: Schema_optionalKey(
        Schema_Array(
          Schema_suspend((): Schema_Codec<Expression> => Expression),
        ),
      ),
      not: Schema_optionalKey(
        Schema_suspend((): Schema_Codec<Expression> => Expression),
      ),
      dimensions: Schema_optionalKey(DimensionValues),
      tags: Schema_optionalKey(TagValues),
      costCategories: Schema_optionalKey(CostCategoryValues),
    }).annotate({ identifier: "Expression" }),
  );

export type Expression = {
  readonly or?: ReadonlyArray<Expression>;
  readonly and?: ReadonlyArray<Expression>;
  readonly not?: Expression;
  readonly dimensions?: DimensionValues;
  readonly tags?: TagValues;
  readonly costCategories?: CostCategoryValues;
};

export const ListScheduledReportsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      scheduledReports: Schema_Array(ScheduledReportSummary),
      nextToken: Schema_optionalKey(NextPageToken),
    }),
);

export type ListScheduledReportsResponse = {
  readonly scheduledReports: ReadonlyArray<ScheduledReportSummary>;
  readonly nextToken?: NextPageToken;
};

export const UpdateScheduledReportRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      arn: ScheduledReportArn,
      name: Schema_optionalKey(ScheduledReportName),
      description: Schema_optionalKey(Description),
      dashboardArn: Schema_optionalKey(DashboardArn),
      scheduledReportExecutionRoleArn: Schema_optionalKey(ServiceRoleArn),
      scheduleConfig: Schema_optionalKey(ScheduleConfig),
      widgetIds: Schema_optionalKey(
        Schema_Array(Schema_String).check(Schema_isMaxLength(1)),
      ),
      widgetDateRangeOverride: Schema_optionalKey(DateTimeRange),
      clearWidgetIds: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      clearWidgetDateRangeOverride: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
    }),
);

export type UpdateScheduledReportRequest = {
  readonly arn: ScheduledReportArn;
  readonly name?: ScheduledReportName;
  readonly description?: Description;
  readonly dashboardArn?: DashboardArn;
  readonly scheduledReportExecutionRoleArn?: ServiceRoleArn;
  readonly scheduleConfig?: ScheduleConfig;
  readonly widgetIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly widgetDateRangeOverride?: DateTimeRange;
  readonly clearWidgetIds?: typeof Schema_Boolean.Type;
  readonly clearWidgetDateRangeOverride?: typeof Schema_Boolean.Type;
};

export const ScheduledReportInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: ScheduledReportName,
    dashboardArn: DashboardArn,
    scheduledReportExecutionRoleArn: ServiceRoleArn,
    scheduleConfig: ScheduleConfig,
    description: Schema_optionalKey(Description),
    widgetIds: Schema_optionalKey(
      Schema_Array(Schema_String).check(Schema_isMaxLength(1)),
    ),
    widgetDateRangeOverride: Schema_optionalKey(DateTimeRange),
  }).annotate({ identifier: "ScheduledReportInput" }),
);

export type ScheduledReportInput = {
  readonly name: ScheduledReportName;
  readonly dashboardArn: DashboardArn;
  readonly scheduledReportExecutionRoleArn: ServiceRoleArn;
  readonly scheduleConfig: ScheduleConfig;
  readonly description?: Description;
  readonly widgetIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly widgetDateRangeOverride?: DateTimeRange;
};

export const ScheduledReport = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(ScheduledReportArn),
    name: ScheduledReportName,
    dashboardArn: DashboardArn,
    scheduledReportExecutionRoleArn: ServiceRoleArn,
    scheduleConfig: ScheduleConfig,
    description: Schema_optionalKey(Description),
    widgetIds: Schema_optionalKey(
      Schema_Array(Schema_String).check(Schema_isMaxLength(1)),
    ),
    widgetDateRangeOverride: Schema_optionalKey(DateTimeRange),
    createdAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    updatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lastExecutionAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    healthStatus: Schema_optionalKey(HealthStatus),
  }).annotate({ identifier: "ScheduledReport" }),
);

export type ScheduledReport = {
  readonly arn?: ScheduledReportArn;
  readonly name: ScheduledReportName;
  readonly dashboardArn: DashboardArn;
  readonly scheduledReportExecutionRoleArn: ServiceRoleArn;
  readonly scheduleConfig: ScheduleConfig;
  readonly description?: Description;
  readonly widgetIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly widgetDateRangeOverride?: DateTimeRange;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly updatedAt?: typeof Schema_Number.Type;
  readonly lastExecutionAt?: typeof Schema_Number.Type;
  readonly healthStatus?: HealthStatus;
};

export const DisplayConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        graph: GraphDisplayConfigMap,
      }).annotate({ title: "graph" }),
      Schema_Struct({
        table: TableDisplayConfigStruct,
      }).annotate({ title: "table" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "DisplayConfig" }),
);

export type DisplayConfig =
  | {
      readonly graph: GraphDisplayConfigMap;
    }
  | {
      readonly table: TableDisplayConfigStruct;
    };

export const CostAndUsageQuery = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    metrics: Schema_Array(MetricName),
    timeRange: DateTimeRange,
    granularity: Granularity,
    groupBy: Schema_optionalKey(Schema_Array(GroupDefinition)),
    filter: Schema_optionalKey(Expression),
  }).annotate({ identifier: "CostAndUsageQuery" }),
);

export type CostAndUsageQuery = {
  readonly metrics: ReadonlyArray<MetricName>;
  readonly timeRange: DateTimeRange;
  readonly granularity: Granularity;
  readonly groupBy?: ReadonlyArray<GroupDefinition>;
  readonly filter?: Expression;
};

export const SavingsPlansCoverageQuery = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    timeRange: DateTimeRange,
    metrics: Schema_optionalKey(Schema_Array(MetricName)),
    granularity: Schema_optionalKey(Granularity),
    groupBy: Schema_optionalKey(Schema_Array(GroupDefinition)),
    filter: Schema_optionalKey(Expression),
  }).annotate({ identifier: "SavingsPlansCoverageQuery" }),
);

export type SavingsPlansCoverageQuery = {
  readonly timeRange: DateTimeRange;
  readonly metrics?: ReadonlyArray<MetricName>;
  readonly granularity?: Granularity;
  readonly groupBy?: ReadonlyArray<GroupDefinition>;
  readonly filter?: Expression;
};

export const SavingsPlansUtilizationQuery = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      timeRange: DateTimeRange,
      granularity: Schema_optionalKey(Granularity),
      filter: Schema_optionalKey(Expression),
    }).annotate({ identifier: "SavingsPlansUtilizationQuery" }),
);

export type SavingsPlansUtilizationQuery = {
  readonly timeRange: DateTimeRange;
  readonly granularity?: Granularity;
  readonly filter?: Expression;
};

export const ReservationCoverageQuery = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    timeRange: DateTimeRange,
    groupBy: Schema_optionalKey(Schema_Array(GroupDefinition)),
    granularity: Schema_optionalKey(Granularity),
    filter: Schema_optionalKey(Expression),
    metrics: Schema_optionalKey(Schema_Array(MetricName)),
  }).annotate({ identifier: "ReservationCoverageQuery" }),
);

export type ReservationCoverageQuery = {
  readonly timeRange: DateTimeRange;
  readonly groupBy?: ReadonlyArray<GroupDefinition>;
  readonly granularity?: Granularity;
  readonly filter?: Expression;
  readonly metrics?: ReadonlyArray<MetricName>;
};

export const ReservationUtilizationQuery = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      timeRange: DateTimeRange,
      groupBy: Schema_optionalKey(Schema_Array(GroupDefinition)),
      granularity: Schema_optionalKey(Granularity),
      filter: Schema_optionalKey(Expression),
    }).annotate({ identifier: "ReservationUtilizationQuery" }),
);

export type ReservationUtilizationQuery = {
  readonly timeRange: DateTimeRange;
  readonly groupBy?: ReadonlyArray<GroupDefinition>;
  readonly granularity?: Granularity;
  readonly filter?: Expression;
};

export const CreateScheduledReportRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      scheduledReport: ScheduledReportInput,
      resourceTags: Schema_optionalKey(
        Schema_Array(ResourceTag).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(200),
        ),
      ),
      clientToken: Schema_optionalKey(ClientToken),
    }),
);

export type CreateScheduledReportRequest = {
  readonly scheduledReport: ScheduledReportInput;
  readonly resourceTags?: ReadonlyArray<ResourceTag>;
  readonly clientToken?: ClientToken;
};

export const GetScheduledReportResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    scheduledReport: ScheduledReport,
  }),
);

export type GetScheduledReportResponse = {
  readonly scheduledReport: ScheduledReport;
};

export const QueryParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        costAndUsage: CostAndUsageQuery,
      }).annotate({ title: "costAndUsage" }),
      Schema_Struct({
        savingsPlansCoverage: SavingsPlansCoverageQuery,
      }).annotate({ title: "savingsPlansCoverage" }),
      Schema_Struct({
        savingsPlansUtilization: SavingsPlansUtilizationQuery,
      }).annotate({ title: "savingsPlansUtilization" }),
      Schema_Struct({
        reservationCoverage: ReservationCoverageQuery,
      }).annotate({ title: "reservationCoverage" }),
      Schema_Struct({
        reservationUtilization: ReservationUtilizationQuery,
      }).annotate({ title: "reservationUtilization" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "QueryParameters" }),
);

export type QueryParameters =
  | {
      readonly costAndUsage: CostAndUsageQuery;
    }
  | {
      readonly savingsPlansCoverage: SavingsPlansCoverageQuery;
    }
  | {
      readonly savingsPlansUtilization: SavingsPlansUtilizationQuery;
    }
  | {
      readonly reservationCoverage: ReservationCoverageQuery;
    }
  | {
      readonly reservationUtilization: ReservationUtilizationQuery;
    };

export const WidgetConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    queryParameters: QueryParameters,
    displayConfig: DisplayConfig,
  }).annotate({ identifier: "WidgetConfig" }),
);

export type WidgetConfig = {
  readonly queryParameters: QueryParameters;
  readonly displayConfig: DisplayConfig;
};

export const Widget = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(WidgetId),
    title: WidgetTitle,
    description: Schema_optionalKey(Description),
    width: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 4 }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(2).annotate({
          expected: "a value greater than or equal to 2",
        }),
        Schema_isLessThanOrEqualTo(6).annotate({
          expected: "a value less than or equal to 6",
        }),
      ),
    ),
    height: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 7 }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(4).annotate({
          expected: "a value greater than or equal to 4",
        }),
        Schema_isLessThanOrEqualTo(10).annotate({
          expected: "a value less than or equal to 10",
        }),
      ),
    ),
    horizontalOffset: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    configs: Schema_Array(WidgetConfig).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(2),
    ),
  }).annotate({ identifier: "Widget" }),
);

export type Widget = {
  readonly id?: WidgetId;
  readonly title: WidgetTitle;
  readonly description?: Description;
  readonly width?: typeof Schema_Number.Type;
  readonly height?: typeof Schema_Number.Type;
  readonly horizontalOffset?: typeof Schema_Number.Type;
  readonly configs: ReadonlyArray<WidgetConfig>;
};

export const CreateDashboardRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: DashboardName,
    description: Schema_optionalKey(Description),
    widgets: Schema_Array(Widget).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(20),
    ),
    resourceTags: Schema_optionalKey(
      Schema_Array(ResourceTag).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(200),
      ),
    ),
  }),
);

export type CreateDashboardRequest = {
  readonly name: DashboardName;
  readonly description?: Description;
  readonly widgets: ReadonlyArray<Widget>;
  readonly resourceTags?: ReadonlyArray<ResourceTag>;
};

export const GetDashboardResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: DashboardArn,
    name: DashboardName,
    description: Schema_optionalKey(Description),
    type: DashboardType,
    widgets: Schema_Array(Widget).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(20),
    ),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }),
);

export type GetDashboardResponse = {
  readonly arn: DashboardArn;
  readonly name: DashboardName;
  readonly description?: Description;
  readonly type: DashboardType;
  readonly widgets: ReadonlyArray<Widget>;
  readonly createdAt: typeof Schema_Number.Type;
  readonly updatedAt: typeof Schema_Number.Type;
};

export const UpdateDashboardRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: DashboardArn,
    name: DashboardName,
    description: Schema_optionalKey(Description),
    widgets: Schema_optionalKey(
      Schema_Array(Widget).check(Schema_isMinLength(0), Schema_isMaxLength(20)),
    ),
  }),
);

export type UpdateDashboardRequest = {
  readonly arn: DashboardArn;
  readonly name: DashboardName;
  readonly description?: Description;
  readonly widgets?: ReadonlyArray<Widget>;
};
