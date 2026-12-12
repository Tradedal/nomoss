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
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  Literal as Schema_Literal,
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
  Schema_isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_-]{1,64}$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_-]*$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_\\-\\s@\\.]*$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:compute-optimizer::[0-9]{12}:automation-rule\\/[a-zA-Z0-9_-]+$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9A-Za-z]{16}$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z0-9-]*:[a-z0-9-]+:[a-z0-9-]*:[0-9]{0,12}:[a-zA-Z0-9/_.-]+$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9+/=]+$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\w\\s\\.\\-:\\/=\\+@]+$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\w\\s\\.\\-:\\/=\\+@]*$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9\\-_\\.\\*\\?\\s]+$", "u"),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[\\w\\s\\.\\-:\\/=\\+@\\*\\?]+$", "u"),
  ),
);

export const InvalidParameterValueException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      message: Schema_optionalKey(Schema_String),
    }),
);

export type InvalidParameterValueException =
  typeof InvalidParameterValueException.Type;

export const NotManagementAccountException = InvalidParameterValueException;

export type NotManagementAccountException =
  typeof NotManagementAccountException.Type;

export const AccessDeniedException = InvalidParameterValueException;

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ForbiddenException = InvalidParameterValueException;

export type ForbiddenException = typeof ForbiddenException.Type;

export const OptInRequiredException = InvalidParameterValueException;

export type OptInRequiredException = typeof OptInRequiredException.Type;

export const IdempotencyTokenInUseException = InvalidParameterValueException;

export type IdempotencyTokenInUseException =
  typeof IdempotencyTokenInUseException.Type;

export const IdempotentParameterMismatchException =
  InvalidParameterValueException;

export type IdempotentParameterMismatchException =
  typeof IdempotentParameterMismatchException.Type;

export const ThrottlingException = InvalidParameterValueException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const InternalServerException = InvalidParameterValueException;

export type InternalServerException = typeof InternalServerException.Type;

export const ServiceUnavailableException = InvalidParameterValueException;

export type ServiceUnavailableException =
  typeof ServiceUnavailableException.Type;

export const ServiceQuotaExceededException = InvalidParameterValueException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const ResourceNotFoundException = InvalidParameterValueException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const GetEnrollmentConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, Schema_Never),
  );

export type GetEnrollmentConfigurationRequest =
  typeof GetEnrollmentConfigurationRequest.Type;

export const AccountId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern.annotate({ identifier: "AccountId" })),
);

export type AccountId = typeof AccountId.Type;

export const ClientToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_2.annotate({ identifier: "ClientToken" })),
);

export type ClientToken = typeof ClientToken.Type;

export const RuleName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(128),
    schemaPattern_3.annotate({ identifier: "RuleName" }),
  ),
);

export type RuleName = typeof RuleName.Type;

export const RuleDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024),
    schemaPattern_4.annotate({ identifier: "RuleDescription" }),
  ),
);

export type RuleDescription = typeof RuleDescription.Type;

export const RuleType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("OrganizationRule"),
    Schema_Literal("AccountRule"),
  ]).annotate({ identifier: "RuleType" }),
);

export type RuleType = typeof RuleType.Type;

export const RecommendedActionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SnapshotAndDeleteUnattachedEbsVolume"),
    Schema_Literal("UpgradeEbsVolumeType"),
  ]).annotate({ identifier: "RecommendedActionType" }),
);

export type RecommendedActionType = typeof RecommendedActionType.Type;

export const Schedule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    scheduleExpression: Schema_optionalKey(Schema_String),
    scheduleExpressionTimezone: Schema_optionalKey(Schema_String),
    executionWindowInMinutes: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(60).annotate({
          expected: "a value greater than or equal to 60",
        }),
        Schema_isLessThanOrEqualTo(1440).annotate({
          expected: "a value less than or equal to 1440",
        }),
      ),
    ),
  }).annotate({ identifier: "Schedule" }),
);

export type Schedule = typeof Schedule.Type;

export const RuleStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("Active"), Schema_Literal("Inactive")]).annotate(
    { identifier: "RuleStatus" },
  ),
);

export type RuleStatus = typeof RuleStatus.Type;

export const RuleArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_5.annotate({ identifier: "RuleArn" })),
);

export type RuleArn = typeof RuleArn.Type;

export const RuleId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_6.annotate({ identifier: "RuleId" })),
);

export type RuleId = typeof RuleId.Type;

export const EventId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_6.annotate({ identifier: "EventId" })),
);

export type EventId = typeof EventId.Type;

export const EventType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SnapshotAndDeleteUnattachedEbsVolume"),
    Schema_Literal("UpgradeEbsVolumeType"),
  ]).annotate({ identifier: "EventType" }),
);

export type EventType = typeof EventType.Type;

export const EventStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Ready"),
    Schema_Literal("InProgress"),
    Schema_Literal("Complete"),
    Schema_Literal("Failed"),
    Schema_Literal("Cancelled"),
    Schema_Literal("RollbackReady"),
    Schema_Literal("RollbackInProgress"),
    Schema_Literal("RollbackComplete"),
    Schema_Literal("RollbackFailed"),
  ]).annotate({ identifier: "EventStatus" }),
);

export type EventStatus = typeof EventStatus.Type;

export const ResourceArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_7.annotate({ identifier: "ResourceArn" })),
);

export type ResourceArn = typeof ResourceArn.Type;

export const ResourceId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(100),
    schemaPattern_8.annotate({ identifier: "ResourceId" }),
  ),
);

export type ResourceId = typeof ResourceId.Type;

export const RecommendedActionId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_6.annotate({ identifier: "RecommendedActionId" }),
  ),
);

export type RecommendedActionId = typeof RecommendedActionId.Type;

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("EbsVolume").annotate({ identifier: "ResourceType" }),
);

export type ResourceType = typeof ResourceType.Type;

export const EnrollmentStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Active"),
    Schema_Literal("Inactive"),
    Schema_Literal("Pending"),
    Schema_Literal("Failed"),
  ]).annotate({ identifier: "EnrollmentStatus" }),
);

export type EnrollmentStatus = typeof EnrollmentStatus.Type;

export const OrganizationRuleMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("AnyAllowed"),
    Schema_Literal("NoneAllowed"),
  ]).annotate({ identifier: "OrganizationRuleMode" }),
);

export type OrganizationRuleMode = typeof OrganizationRuleMode.Type;

export const NextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_9.annotate({ identifier: "NextToken" })),
);

export type NextToken = typeof NextToken.Type;

export const RuleApplyOrder = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("BeforeAccountRules"),
    Schema_Literal("AfterAccountRules"),
  ]).annotate({ identifier: "RuleApplyOrder" }),
);

export type RuleApplyOrder = typeof RuleApplyOrder.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_10.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMaxCodePoints(256),
    schemaPattern_11.annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const SavingsEstimationMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("BeforeDiscount"),
    Schema_Literal("AfterDiscount"),
  ]).annotate({ identifier: "SavingsEstimationMode" }),
);

export type SavingsEstimationMode = typeof SavingsEstimationMode.Type;

export const StepId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_6.annotate({ identifier: "StepId" })),
);

export type StepId = typeof StepId.Type;

export const StepType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CreateEbsSnapshot"),
    Schema_Literal("DeleteEbsVolume"),
    Schema_Literal("ModifyEbsVolume"),
    Schema_Literal("CreateEbsVolume"),
  ]).annotate({ identifier: "StepType" }),
);

export type StepType = typeof StepType.Type;

export const StepStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Ready"),
    Schema_Literal("InProgress"),
    Schema_Literal("Complete"),
    Schema_Literal("Failed"),
  ]).annotate({ identifier: "StepStatus" }),
);

export type StepStatus = typeof StepStatus.Type;

export const AutomationEventFilterName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("AccountId"),
    Schema_Literal("ResourceType"),
    Schema_Literal("EventType"),
    Schema_Literal("EventStatus"),
  ]).annotate({ identifier: "AutomationEventFilterName" }),
);

export type AutomationEventFilterName = typeof AutomationEventFilterName.Type;

export const FilterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255),
    schemaPattern_12.annotate({ identifier: "FilterValue" }),
  ),
);

export type FilterValue = typeof FilterValue.Type;

export const TimePeriod = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    startTimeInclusive: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    endTimeExclusive: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "TimePeriod" }),
);

export type TimePeriod = typeof TimePeriod.Type;

export const AutomationRuleFilterName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Name"),
    Schema_Literal("RecommendedActionType"),
    Schema_Literal("Status"),
    Schema_Literal("RuleType"),
    Schema_Literal("OrganizationConfigurationRuleApplyOrder"),
    Schema_Literal("AccountId"),
  ]).annotate({ identifier: "AutomationRuleFilterName" }),
);

export type AutomationRuleFilterName = typeof AutomationRuleFilterName.Type;

export const RecommendedActionFilterName = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("ResourceType"),
      Schema_Literal("RecommendedActionType"),
      Schema_Literal("ResourceId"),
      Schema_Literal("LookBackPeriodInDays"),
      Schema_Literal("CurrentResourceDetailsEbsVolumeType"),
      Schema_Literal("ResourceTagsKey"),
      Schema_Literal("ResourceTagsValue"),
      Schema_Literal("AccountId"),
      Schema_Literal("RestartNeeded"),
    ]).annotate({ identifier: "RecommendedActionFilterName" }),
);

export type RecommendedActionFilterName =
  typeof RecommendedActionFilterName.Type;

export const ComparisonOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("StringEquals"),
    Schema_Literal("StringNotEquals"),
    Schema_Literal("StringEqualsIgnoreCase"),
    Schema_Literal("StringNotEqualsIgnoreCase"),
    Schema_Literal("StringLike"),
    Schema_Literal("StringNotLike"),
    Schema_Literal("NumericEquals"),
    Schema_Literal("NumericNotEquals"),
    Schema_Literal("NumericLessThan"),
    Schema_Literal("NumericLessThanEquals"),
    Schema_Literal("NumericGreaterThan"),
    Schema_Literal("NumericGreaterThanEquals"),
    Schema_Literal("StringEqualsIfExists"),
    Schema_Literal("StringNotEqualsIfExists"),
    Schema_Literal("StringEqualsIgnoreCaseIfExists"),
    Schema_Literal("StringNotEqualsIgnoreCaseIfExists"),
    Schema_Literal("StringLikeIfExists"),
    Schema_Literal("StringNotLikeIfExists"),
    Schema_Literal("NumericEqualsIfExists"),
    Schema_Literal("NumericNotEqualsIfExists"),
    Schema_Literal("NumericLessThanIfExists"),
    Schema_Literal("NumericLessThanEqualsIfExists"),
    Schema_Literal("NumericGreaterThanIfExists"),
    Schema_Literal("NumericGreaterThanEqualsIfExists"),
  ]).annotate({ identifier: "ComparisonOperator" }),
);

export type ComparisonOperator = typeof ComparisonOperator.Type;

export const StringCriteriaValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(512),
    schemaPattern_13.annotate({ identifier: "StringCriteriaValue" }),
  ),
);

export type StringCriteriaValue = typeof StringCriteriaValue.Type;

export const SummaryDimensionKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("EventStatus").annotate({ identifier: "SummaryDimensionKey" }),
);

export type SummaryDimensionKey = typeof SummaryDimensionKey.Type;

export const EbsVolumeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: Schema_optionalKey(Schema_String),
    sizeInGib: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    iops: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    throughput: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "EbsVolumeConfiguration" }),
);

export type EbsVolumeConfiguration = typeof EbsVolumeConfiguration.Type;

export const AssociateAccountsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountIds: Schema_optionalKey(Schema_Array(AccountId)),
    errors: Schema_optionalKey(Schema_Array(Schema_String)),
  }),
);

export type AssociateAccountsResponse = typeof AssociateAccountsResponse.Type;

export const DisassociateAccountsResponse = AssociateAccountsResponse;

export type DisassociateAccountsResponse =
  typeof DisassociateAccountsResponse.Type;

export const OrganizationScope = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountIds: Schema_optionalKey(
      Schema_Array(AccountId).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(50),
      ),
    ),
  }).annotate({ identifier: "OrganizationScope" }),
);

export type OrganizationScope = typeof OrganizationScope.Type;

export const AssociateAccountsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountIds: Schema_Array(AccountId),
    clientToken: Schema_optionalKey(ClientToken),
  }),
);

export type AssociateAccountsRequest = typeof AssociateAccountsRequest.Type;

export const DisassociateAccountsRequest = AssociateAccountsRequest;

export type DisassociateAccountsRequest =
  typeof DisassociateAccountsRequest.Type;

export const DeleteAutomationRuleRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ruleArn: RuleArn,
      ruleRevision: Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
      ),
      clientToken: Schema_optionalKey(ClientToken),
    }),
);

export type DeleteAutomationRuleRequest =
  typeof DeleteAutomationRuleRequest.Type;

export const GetAutomationRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ruleArn: RuleArn,
  }),
);

export type GetAutomationRuleRequest = typeof GetAutomationRuleRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: RuleArn,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: RuleArn,
    ruleRevision: Schema_Number.annotate({ format: "int64" }).check(
      Schema_isInt(),
    ),
    tagKeys: Schema_Array(Schema_String),
    clientToken: Schema_optionalKey(ClientToken),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const GetAutomationEventRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    eventId: EventId,
  }),
);

export type GetAutomationEventRequest = typeof GetAutomationEventRequest.Type;

export const RollbackAutomationEventRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      eventId: EventId,
      clientToken: Schema_optionalKey(ClientToken),
    }),
);

export type RollbackAutomationEventRequest =
  typeof RollbackAutomationEventRequest.Type;

export const RollbackAutomationEventResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      eventId: Schema_optionalKey(EventId),
      eventStatus: Schema_optionalKey(EventStatus),
    }),
);

export type RollbackAutomationEventResponse =
  typeof RollbackAutomationEventResponse.Type;

export const StartAutomationEventRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      recommendedActionId: RecommendedActionId,
      clientToken: Schema_optionalKey(ClientToken),
    }),
);

export type StartAutomationEventRequest =
  typeof StartAutomationEventRequest.Type;

export const StartAutomationEventResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      recommendedActionId: Schema_optionalKey(RecommendedActionId),
      eventId: Schema_optionalKey(EventId),
      eventStatus: Schema_optionalKey(EventStatus),
    }),
);

export type StartAutomationEventResponse =
  typeof StartAutomationEventResponse.Type;

export const UpdateEnrollmentConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      status: EnrollmentStatus,
      clientToken: Schema_optionalKey(ClientToken),
    }),
  );

export type UpdateEnrollmentConfigurationRequest =
  typeof UpdateEnrollmentConfigurationRequest.Type;

export const UpdateEnrollmentConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      status: EnrollmentStatus,
      statusReason: Schema_optionalKey(Schema_String),
      lastUpdatedTimestamp: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
  );

export type UpdateEnrollmentConfigurationResponse =
  typeof UpdateEnrollmentConfigurationResponse.Type;

export const GetEnrollmentConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      status: EnrollmentStatus,
      statusReason: Schema_optionalKey(Schema_String),
      organizationRuleMode: Schema_optionalKey(OrganizationRuleMode),
      lastUpdatedTimestamp: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
  );

export type GetEnrollmentConfigurationResponse =
  typeof GetEnrollmentConfigurationResponse.Type;

export const AccountInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountId: AccountId,
    status: EnrollmentStatus,
    organizationRuleMode: OrganizationRuleMode,
    statusReason: Schema_optionalKey(Schema_String),
    lastUpdatedTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "AccountInfo" }),
);

export type AccountInfo = typeof AccountInfo.Type;

export const ListAccountsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    nextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListAccountsRequest = typeof ListAccountsRequest.Type;

export const ListAutomationEventStepsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      eventId: EventId,
      maxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      nextToken: Schema_optionalKey(NextToken),
    }),
);

export type ListAutomationEventStepsRequest =
  typeof ListAutomationEventStepsRequest.Type;

export const OrganizationConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ruleApplyOrder: Schema_optionalKey(RuleApplyOrder),
    accountIds: Schema_optionalKey(
      Schema_Array(AccountId).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(50),
      ),
    ),
  }).annotate({ identifier: "OrganizationConfiguration" }),
);

export type OrganizationConfiguration = typeof OrganizationConfiguration.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: TagKey,
    value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const EstimatedMonthlySavings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    currency: Schema_String,
    beforeDiscountSavings: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    afterDiscountSavings: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    savingsEstimationMode: SavingsEstimationMode,
  }).annotate({ identifier: "EstimatedMonthlySavings" }),
);

export type EstimatedMonthlySavings = typeof EstimatedMonthlySavings.Type;

export const AutomationEventFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: AutomationEventFilterName,
    values: Schema_Array(FilterValue),
  }).annotate({ identifier: "AutomationEventFilter" }),
);

export type AutomationEventFilter = typeof AutomationEventFilter.Type;

export const Filter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: AutomationRuleFilterName,
    values: Schema_Array(FilterValue),
  }).annotate({ identifier: "Filter" }),
);

export type Filter = typeof Filter.Type;

export const RecommendedActionFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: RecommendedActionFilterName,
    values: Schema_Array(FilterValue),
  }).annotate({ identifier: "RecommendedActionFilter" }),
);

export type RecommendedActionFilter = typeof RecommendedActionFilter.Type;

export const IntegerCriteriaCondition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    comparison: Schema_optionalKey(ComparisonOperator),
    values: Schema_optionalKey(
      Schema_Array(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
    ),
  }).annotate({ identifier: "IntegerCriteriaCondition" }),
);

export type IntegerCriteriaCondition = typeof IntegerCriteriaCondition.Type;

export const DoubleCriteriaCondition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    comparison: Schema_optionalKey(ComparisonOperator),
    values: Schema_optionalKey(
      Schema_Array(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "DoubleCriteriaCondition" }),
);

export type DoubleCriteriaCondition = typeof DoubleCriteriaCondition.Type;

export const StringCriteriaCondition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    comparison: Schema_optionalKey(ComparisonOperator),
    values: Schema_optionalKey(Schema_Array(StringCriteriaValue)),
  }).annotate({ identifier: "StringCriteriaCondition" }),
);

export type StringCriteriaCondition = typeof StringCriteriaCondition.Type;

export const ResourceTagsCriteriaCondition = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      comparison: Schema_optionalKey(ComparisonOperator),
      key: Schema_optionalKey(StringCriteriaValue),
      values: Schema_optionalKey(Schema_Array(StringCriteriaValue)),
    }).annotate({ identifier: "ResourceTagsCriteriaCondition" }),
);

export type ResourceTagsCriteriaCondition =
  typeof ResourceTagsCriteriaCondition.Type;

export const SummaryDimension = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: SummaryDimensionKey,
    value: Schema_String,
  }).annotate({ identifier: "SummaryDimension" }),
);

export type SummaryDimension = typeof SummaryDimension.Type;

export const EbsVolume = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    configuration: Schema_optionalKey(EbsVolumeConfiguration),
  }).annotate({ identifier: "EbsVolume" }),
);

export type EbsVolume = typeof EbsVolume.Type;

export const ListAccountsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accounts: Schema_Array(AccountInfo),
    nextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListAccountsResponse = typeof ListAccountsResponse.Type;

export const AutomationRule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ruleArn: Schema_optionalKey(RuleArn),
    ruleId: Schema_optionalKey(RuleId),
    name: Schema_optionalKey(RuleName),
    description: Schema_optionalKey(Schema_String),
    ruleType: Schema_optionalKey(RuleType),
    ruleRevision: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    accountId: Schema_optionalKey(AccountId),
    organizationConfiguration: Schema_optionalKey(OrganizationConfiguration),
    priority: Schema_optionalKey(Schema_String),
    recommendedActionTypes: Schema_optionalKey(
      Schema_Array(RecommendedActionType),
    ),
    schedule: Schema_optionalKey(Schedule),
    status: Schema_optionalKey(RuleStatus),
    createdTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lastUpdatedTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "AutomationRule" }),
);

export type AutomationRule = typeof AutomationRule.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMaxLength(200)),
      ),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: RuleArn,
    ruleRevision: Schema_Number.annotate({ format: "int64" }).check(
      Schema_isInt(),
    ),
    tags: Schema_Array(Tag).check(Schema_isMaxLength(200)),
    clientToken: Schema_optionalKey(ClientToken),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const GetAutomationEventResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    eventId: Schema_optionalKey(EventId),
    eventDescription: Schema_optionalKey(Schema_String),
    eventType: Schema_optionalKey(EventType),
    eventStatus: Schema_optionalKey(EventStatus),
    eventStatusReason: Schema_optionalKey(Schema_String),
    resourceArn: Schema_optionalKey(ResourceArn),
    resourceId: Schema_optionalKey(ResourceId),
    recommendedActionId: Schema_optionalKey(RecommendedActionId),
    accountId: Schema_optionalKey(AccountId),
    region: Schema_optionalKey(Schema_String),
    ruleId: Schema_optionalKey(RuleId),
    resourceType: Schema_optionalKey(ResourceType),
    createdTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    completedTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    estimatedMonthlySavings: Schema_optionalKey(EstimatedMonthlySavings),
  }),
);

export type GetAutomationEventResponse = typeof GetAutomationEventResponse.Type;

export const AutomationEventStep = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    eventId: Schema_optionalKey(EventId),
    stepId: Schema_optionalKey(StepId),
    stepType: Schema_optionalKey(StepType),
    stepStatus: Schema_optionalKey(StepStatus),
    resourceId: Schema_optionalKey(ResourceId),
    startTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    completedTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    estimatedMonthlySavings: Schema_optionalKey(EstimatedMonthlySavings),
  }).annotate({ identifier: "AutomationEventStep" }),
);

export type AutomationEventStep = typeof AutomationEventStep.Type;

export const AutomationEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    eventId: Schema_optionalKey(EventId),
    eventDescription: Schema_optionalKey(Schema_String),
    eventType: Schema_optionalKey(EventType),
    eventStatus: Schema_optionalKey(EventStatus),
    eventStatusReason: Schema_optionalKey(Schema_String),
    resourceArn: Schema_optionalKey(ResourceArn),
    resourceId: Schema_optionalKey(ResourceId),
    recommendedActionId: Schema_optionalKey(RecommendedActionId),
    accountId: Schema_optionalKey(AccountId),
    region: Schema_optionalKey(Schema_String),
    ruleId: Schema_optionalKey(RuleId),
    resourceType: Schema_optionalKey(ResourceType),
    createdTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    completedTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    estimatedMonthlySavings: Schema_optionalKey(EstimatedMonthlySavings),
  }).annotate({ identifier: "AutomationEvent" }),
);

export type AutomationEvent = typeof AutomationEvent.Type;

export const SummaryTotals = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    automationEventCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    estimatedMonthlySavings: Schema_optionalKey(EstimatedMonthlySavings),
  }).annotate({ identifier: "SummaryTotals" }),
);

export type SummaryTotals = typeof SummaryTotals.Type;

export const RulePreviewTotal = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    recommendedActionCount: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
    ),
    estimatedMonthlySavings: EstimatedMonthlySavings,
  }).annotate({ identifier: "RulePreviewTotal" }),
);

export type RulePreviewTotal = typeof RulePreviewTotal.Type;

export const RecommendedActionTotal = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    recommendedActionCount: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
    ),
    estimatedMonthlySavings: EstimatedMonthlySavings,
  }).annotate({ identifier: "RecommendedActionTotal" }),
);

export type RecommendedActionTotal = typeof RecommendedActionTotal.Type;

export const ListAutomationEventSummariesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      filters: Schema_optionalKey(Schema_Array(AutomationEventFilter)),
      startDateInclusive: Schema_optionalKey(Schema_String),
      endDateExclusive: Schema_optionalKey(Schema_String),
      maxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      nextToken: Schema_optionalKey(NextToken),
    }),
  );

export type ListAutomationEventSummariesRequest =
  typeof ListAutomationEventSummariesRequest.Type;

export const ListAutomationEventsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      filters: Schema_optionalKey(Schema_Array(AutomationEventFilter)),
      startTimeInclusive: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      endTimeExclusive: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      maxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      nextToken: Schema_optionalKey(NextToken),
    }),
);

export type ListAutomationEventsRequest =
  typeof ListAutomationEventsRequest.Type;

export const ListAutomationRulesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    filters: Schema_optionalKey(Schema_Array(Filter)),
    maxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    nextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListAutomationRulesRequest = typeof ListAutomationRulesRequest.Type;

export const ListRecommendedActionSummariesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      filters: Schema_optionalKey(Schema_Array(RecommendedActionFilter)),
      maxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      nextToken: Schema_optionalKey(NextToken),
    }),
  );

export type ListRecommendedActionSummariesRequest =
  typeof ListRecommendedActionSummariesRequest.Type;

export const ListRecommendedActionsRequest =
  ListRecommendedActionSummariesRequest;

export type ListRecommendedActionsRequest =
  typeof ListRecommendedActionsRequest.Type;

export const Criteria = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    region: Schema_optionalKey(Schema_Array(StringCriteriaCondition)),
    resourceArn: Schema_optionalKey(Schema_Array(StringCriteriaCondition)),
    ebsVolumeType: Schema_optionalKey(Schema_Array(StringCriteriaCondition)),
    ebsVolumeSizeInGib: Schema_optionalKey(
      Schema_Array(IntegerCriteriaCondition),
    ),
    estimatedMonthlySavings: Schema_optionalKey(
      Schema_Array(DoubleCriteriaCondition),
    ),
    resourceTag: Schema_optionalKey(
      Schema_Array(ResourceTagsCriteriaCondition),
    ),
    lookBackPeriodInDays: Schema_optionalKey(
      Schema_Array(IntegerCriteriaCondition),
    ),
    restartNeeded: Schema_optionalKey(Schema_Array(StringCriteriaCondition)),
  }).annotate({ identifier: "Criteria" }),
);

export type Criteria = typeof Criteria.Type;

export const ResourceDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        ebsVolume: EbsVolume,
      }).annotate({ title: "ebsVolume" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ResourceDetails" }),
);

export type ResourceDetails = typeof ResourceDetails.Type;

export const ListAutomationRulesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      automationRules: Schema_optionalKey(Schema_Array(AutomationRule)),
      nextToken: Schema_optionalKey(NextToken),
    }),
);

export type ListAutomationRulesResponse =
  typeof ListAutomationRulesResponse.Type;

export const ListAutomationEventStepsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      automationEventSteps: Schema_optionalKey(
        Schema_Array(AutomationEventStep),
      ),
      nextToken: Schema_optionalKey(NextToken),
    }),
  );

export type ListAutomationEventStepsResponse =
  typeof ListAutomationEventStepsResponse.Type;

export const ListAutomationEventsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      automationEvents: Schema_optionalKey(Schema_Array(AutomationEvent)),
      nextToken: Schema_optionalKey(NextToken),
    }),
);

export type ListAutomationEventsResponse =
  typeof ListAutomationEventsResponse.Type;

export const AutomationEventSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: Schema_optionalKey(Schema_String),
    dimensions: Schema_optionalKey(Schema_Array(SummaryDimension)),
    timePeriod: Schema_optionalKey(TimePeriod),
    total: Schema_optionalKey(SummaryTotals),
  }).annotate({ identifier: "AutomationEventSummary" }),
);

export type AutomationEventSummary = typeof AutomationEventSummary.Type;

export const PreviewResultSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: Schema_String,
    total: RulePreviewTotal,
  }).annotate({ identifier: "PreviewResultSummary" }),
);

export type PreviewResultSummary = typeof PreviewResultSummary.Type;

export const RecommendedActionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: Schema_String,
    total: RecommendedActionTotal,
  }).annotate({ identifier: "RecommendedActionSummary" }),
);

export type RecommendedActionSummary = typeof RecommendedActionSummary.Type;

export const CreateAutomationRuleRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: RuleName,
      description: Schema_optionalKey(RuleDescription),
      ruleType: RuleType,
      organizationConfiguration: Schema_optionalKey(OrganizationConfiguration),
      priority: Schema_optionalKey(Schema_String),
      recommendedActionTypes: Schema_Array(RecommendedActionType),
      criteria: Schema_optionalKey(Criteria),
      schedule: Schedule,
      status: RuleStatus,
      tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMaxLength(200)),
      ),
      clientToken: Schema_optionalKey(ClientToken),
    }),
);

export type CreateAutomationRuleRequest =
  typeof CreateAutomationRuleRequest.Type;

export const CreateAutomationRuleResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ruleArn: Schema_optionalKey(RuleArn),
      ruleId: Schema_optionalKey(RuleId),
      name: Schema_optionalKey(RuleName),
      description: Schema_optionalKey(Schema_String),
      ruleType: Schema_optionalKey(RuleType),
      ruleRevision: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
      ),
      organizationConfiguration: Schema_optionalKey(OrganizationConfiguration),
      priority: Schema_optionalKey(Schema_String),
      recommendedActionTypes: Schema_optionalKey(
        Schema_Array(RecommendedActionType),
      ),
      criteria: Schema_optionalKey(Criteria),
      schedule: Schema_optionalKey(Schedule),
      status: Schema_optionalKey(RuleStatus),
      tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMaxLength(200)),
      ),
      createdTimestamp: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
);

export type CreateAutomationRuleResponse =
  typeof CreateAutomationRuleResponse.Type;

export const GetAutomationRuleResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ruleArn: Schema_optionalKey(RuleArn),
    ruleId: Schema_optionalKey(RuleId),
    name: Schema_optionalKey(RuleName),
    description: Schema_optionalKey(Schema_String),
    ruleType: Schema_optionalKey(RuleType),
    ruleRevision: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    accountId: Schema_optionalKey(AccountId),
    organizationConfiguration: Schema_optionalKey(OrganizationConfiguration),
    priority: Schema_optionalKey(Schema_String),
    recommendedActionTypes: Schema_optionalKey(
      Schema_Array(RecommendedActionType),
    ),
    criteria: Schema_optionalKey(Criteria),
    schedule: Schema_optionalKey(Schedule),
    status: Schema_optionalKey(RuleStatus),
    tags: Schema_optionalKey(Schema_Array(Tag).check(Schema_isMaxLength(200))),
    createdTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lastUpdatedTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type GetAutomationRuleResponse = typeof GetAutomationRuleResponse.Type;

export const ListAutomationRulePreviewRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ruleType: RuleType,
      organizationScope: Schema_optionalKey(OrganizationScope),
      recommendedActionTypes: Schema_Array(RecommendedActionType),
      criteria: Schema_optionalKey(Criteria),
      maxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      nextToken: Schema_optionalKey(NextToken),
    }),
  );

export type ListAutomationRulePreviewRequest =
  typeof ListAutomationRulePreviewRequest.Type;

export const ListAutomationRulePreviewSummariesRequest =
  ListAutomationRulePreviewRequest;

export type ListAutomationRulePreviewSummariesRequest =
  typeof ListAutomationRulePreviewSummariesRequest.Type;

export const UpdateAutomationRuleRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ruleArn: RuleArn,
      ruleRevision: Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
      ),
      name: Schema_optionalKey(RuleName),
      description: Schema_optionalKey(RuleDescription),
      ruleType: Schema_optionalKey(RuleType),
      organizationConfiguration: Schema_optionalKey(OrganizationConfiguration),
      priority: Schema_optionalKey(Schema_String),
      recommendedActionTypes: Schema_optionalKey(
        Schema_Array(RecommendedActionType),
      ),
      criteria: Schema_optionalKey(Criteria),
      schedule: Schema_optionalKey(Schedule),
      status: Schema_optionalKey(RuleStatus),
      clientToken: Schema_optionalKey(ClientToken),
    }),
);

export type UpdateAutomationRuleRequest =
  typeof UpdateAutomationRuleRequest.Type;

export const UpdateAutomationRuleResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ruleArn: Schema_optionalKey(RuleArn),
      ruleRevision: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
      ),
      name: Schema_optionalKey(RuleName),
      description: Schema_optionalKey(Schema_String),
      ruleType: Schema_optionalKey(RuleType),
      organizationConfiguration: Schema_optionalKey(OrganizationConfiguration),
      priority: Schema_optionalKey(Schema_String),
      recommendedActionTypes: Schema_optionalKey(
        Schema_Array(RecommendedActionType),
      ),
      criteria: Schema_optionalKey(Criteria),
      schedule: Schema_optionalKey(Schedule),
      status: Schema_optionalKey(RuleStatus),
      createdTimestamp: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      lastUpdatedTimestamp: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
);

export type UpdateAutomationRuleResponse =
  typeof UpdateAutomationRuleResponse.Type;

export const PreviewResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    recommendedActionId: Schema_optionalKey(RecommendedActionId),
    resourceArn: Schema_optionalKey(ResourceArn),
    resourceId: Schema_optionalKey(ResourceId),
    accountId: Schema_optionalKey(AccountId),
    region: Schema_optionalKey(Schema_String),
    resourceType: Schema_optionalKey(ResourceType),
    lookBackPeriodInDays: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    recommendedActionType: Schema_optionalKey(RecommendedActionType),
    currentResourceSummary: Schema_optionalKey(Schema_String),
    currentResourceDetails: Schema_optionalKey(ResourceDetails),
    recommendedResourceSummary: Schema_optionalKey(Schema_String),
    recommendedResourceDetails: Schema_optionalKey(ResourceDetails),
    restartNeeded: Schema_optionalKey(Schema_Boolean),
    estimatedMonthlySavings: Schema_optionalKey(EstimatedMonthlySavings),
    resourceTags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMaxLength(200)),
    ),
  }).annotate({ identifier: "PreviewResult" }),
);

export type PreviewResult = typeof PreviewResult.Type;

export const RecommendedAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    recommendedActionId: Schema_optionalKey(RecommendedActionId),
    resourceArn: Schema_optionalKey(ResourceArn),
    resourceId: Schema_optionalKey(ResourceId),
    accountId: Schema_optionalKey(AccountId),
    region: Schema_optionalKey(Schema_String),
    resourceType: Schema_optionalKey(ResourceType),
    lookBackPeriodInDays: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    recommendedActionType: Schema_optionalKey(RecommendedActionType),
    currentResourceSummary: Schema_optionalKey(Schema_String),
    currentResourceDetails: Schema_optionalKey(ResourceDetails),
    recommendedResourceSummary: Schema_optionalKey(Schema_String),
    recommendedResourceDetails: Schema_optionalKey(ResourceDetails),
    restartNeeded: Schema_optionalKey(Schema_Boolean),
    estimatedMonthlySavings: Schema_optionalKey(EstimatedMonthlySavings),
    resourceTags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMaxLength(200)),
    ),
  }).annotate({ identifier: "RecommendedAction" }),
);

export type RecommendedAction = typeof RecommendedAction.Type;

export const ListAutomationEventSummariesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      automationEventSummaries: Schema_optionalKey(
        Schema_Array(AutomationEventSummary),
      ),
      nextToken: Schema_optionalKey(NextToken),
    }),
  );

export type ListAutomationEventSummariesResponse =
  typeof ListAutomationEventSummariesResponse.Type;

export const ListAutomationRulePreviewSummariesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      previewResultSummaries: Schema_optionalKey(
        Schema_Array(PreviewResultSummary),
      ),
      nextToken: Schema_optionalKey(NextToken),
    }),
  );

export type ListAutomationRulePreviewSummariesResponse =
  typeof ListAutomationRulePreviewSummariesResponse.Type;

export const ListRecommendedActionSummariesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      recommendedActionSummaries: Schema_optionalKey(
        Schema_Array(RecommendedActionSummary),
      ),
      nextToken: Schema_optionalKey(NextToken),
    }),
  );

export type ListRecommendedActionSummariesResponse =
  typeof ListRecommendedActionSummariesResponse.Type;

export const ListAutomationRulePreviewResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      previewResults: Schema_optionalKey(Schema_Array(PreviewResult)),
      nextToken: Schema_optionalKey(NextToken),
    }),
  );

export type ListAutomationRulePreviewResponse =
  typeof ListAutomationRulePreviewResponse.Type;

export const ListRecommendedActionsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      recommendedActions: Schema_optionalKey(Schema_Array(RecommendedAction)),
      nextToken: Schema_optionalKey(NextToken),
    }),
);

export type ListRecommendedActionsResponse =
  typeof ListRecommendedActionsResponse.Type;
