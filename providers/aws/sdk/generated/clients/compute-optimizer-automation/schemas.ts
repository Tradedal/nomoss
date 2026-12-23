// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  isGreaterThanOrEqualTo,
  isInt,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMinCodePoints,
  isMinLength,
  isPattern,
  Literal,
  Never,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Struct,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_-]{1,64}$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_-]*$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_\\-\\s@\\.]*$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws:compute-optimizer::[0-9]{12}:automation-rule\\/[a-zA-Z0-9_-]+$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9A-Za-z]{16}$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z0-9-]*:[a-z0-9-]+:[a-z0-9-]*:[0-9]{0,12}:[a-zA-Z0-9/_.-]+$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9+/=]+$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(r-[0-9a-z]{4,32}|ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w\\s\\.\\-:\\/=\\+@]+$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w\\s\\.\\-:\\/=\\+@]*$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\-_\\.\\*\\?\\s]+$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w\\s\\.\\-:\\/=\\+@\\*\\?]+$", "u")),
);

export const InvalidParameterValueException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      message: optionalKey(Schema_String),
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

export const ConflictException = InvalidParameterValueException;

export type ConflictException = typeof ConflictException.Type;

export const GetEnrollmentConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() => Schema_Record(Schema_String, Never));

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
    isMinCodePoints(0),
    isMaxCodePoints(128),
    schemaPattern_3.annotate({ identifier: "RuleName" }),
  ),
);

export type RuleName = typeof RuleName.Type;

export const RuleDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1024),
    schemaPattern_4.annotate({ identifier: "RuleDescription" }),
  ),
);

export type RuleDescription = typeof RuleDescription.Type;

export const RuleType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("OrganizationRule"), Literal("AccountRule")]).annotate({
    identifier: "RuleType",
  }),
);

export type RuleType = typeof RuleType.Type;

export const RecommendedActionType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("SnapshotAndDeleteUnattachedEbsVolume"),
    Literal("UpgradeEbsVolumeType"),
  ]).annotate({ identifier: "RecommendedActionType" }),
);

export type RecommendedActionType = typeof RecommendedActionType.Type;

export const Schedule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    scheduleExpression: optionalKey(Schema_String),
    scheduleExpressionTimezone: optionalKey(Schema_String),
    executionWindowInMinutes: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(60).annotate({
          expected: "a value greater than or equal to 60",
        }),
        isLessThanOrEqualTo(1440).annotate({
          expected: "a value less than or equal to 1440",
        }),
      ),
    ),
  }).annotate({ identifier: "Schedule" }),
);

export type Schedule = typeof Schedule.Type;

export const RuleStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Active"), Literal("Inactive")]).annotate({
    identifier: "RuleStatus",
  }),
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

export const OrganizationEnrollmentConfigurationType =
  /* @__PURE__ */ initializeSchema(() =>
    Literal("OrganizationRuleMode").annotate({
      identifier: "OrganizationEnrollmentConfigurationType",
    }),
  );

export type OrganizationEnrollmentConfigurationType =
  typeof OrganizationEnrollmentConfigurationType.Type;

export const EventId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_6.annotate({ identifier: "EventId" })),
);

export type EventId = typeof EventId.Type;

export const EventType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("SnapshotAndDeleteUnattachedEbsVolume"),
    Literal("UpgradeEbsVolumeType"),
  ]).annotate({ identifier: "EventType" }),
);

export type EventType = typeof EventType.Type;

export const EventStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Ready"),
    Literal("InProgress"),
    Literal("Complete"),
    Literal("Failed"),
    Literal("Cancelled"),
    Literal("RollbackReady"),
    Literal("RollbackInProgress"),
    Literal("RollbackComplete"),
    Literal("RollbackFailed"),
  ]).annotate({ identifier: "EventStatus" }),
);

export type EventStatus = typeof EventStatus.Type;

export const ResourceArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_7.annotate({ identifier: "ResourceArn" })),
);

export type ResourceArn = typeof ResourceArn.Type;

export const ResourceId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(100),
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
  Literal("EbsVolume").annotate({ identifier: "ResourceType" }),
);

export type ResourceType = typeof ResourceType.Type;

export const EnrollmentStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Active"),
    Literal("Inactive"),
    Literal("Pending"),
    Literal("Failed"),
  ]).annotate({ identifier: "EnrollmentStatus" }),
);

export type EnrollmentStatus = typeof EnrollmentStatus.Type;

export const OrganizationRuleMode = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("AnyAllowed"), Literal("NoneAllowed")]).annotate({
    identifier: "OrganizationRuleMode",
  }),
);

export type OrganizationRuleMode = typeof OrganizationRuleMode.Type;

export const OrganizationEnrollmentConfigurationStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("Active"), Literal("Inactive")]).annotate({
      identifier: "OrganizationEnrollmentConfigurationStatus",
    }),
  );

export type OrganizationEnrollmentConfigurationStatus =
  typeof OrganizationEnrollmentConfigurationStatus.Type;

export const NextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_9.annotate({ identifier: "NextToken" })),
);

export type NextToken = typeof NextToken.Type;

export const OrganizationalUnitId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(68),
    schemaPattern_10.annotate({ identifier: "OrganizationalUnitId" }),
  ),
);

export type OrganizationalUnitId = typeof OrganizationalUnitId.Type;

export const OrganizationTargetType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Account"), Literal("OrganizationalUnit")]).annotate({
    identifier: "OrganizationTargetType",
  }),
);

export type OrganizationTargetType = typeof OrganizationTargetType.Type;

export const RuleApplyOrder = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("BeforeAccountRules"), Literal("AfterAccountRules")]).annotate(
    { identifier: "RuleApplyOrder" },
  ),
);

export type RuleApplyOrder = typeof RuleApplyOrder.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_11.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMaxCodePoints(256),
    schemaPattern_12.annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const SavingsEstimationMode = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("BeforeDiscount"), Literal("AfterDiscount")]).annotate({
    identifier: "SavingsEstimationMode",
  }),
);

export type SavingsEstimationMode = typeof SavingsEstimationMode.Type;

export const StepId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_6.annotate({ identifier: "StepId" })),
);

export type StepId = typeof StepId.Type;

export const StepType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CreateEbsSnapshot"),
    Literal("DeleteEbsVolume"),
    Literal("ModifyEbsVolume"),
    Literal("CreateEbsVolume"),
  ]).annotate({ identifier: "StepType" }),
);

export type StepType = typeof StepType.Type;

export const StepStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Ready"),
    Literal("InProgress"),
    Literal("Complete"),
    Literal("Failed"),
  ]).annotate({ identifier: "StepStatus" }),
);

export type StepStatus = typeof StepStatus.Type;

export const AutomationEventFilterName = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("AccountId"),
    Literal("ResourceType"),
    Literal("EventType"),
    Literal("EventStatus"),
  ]).annotate({ identifier: "AutomationEventFilterName" }),
);

export type AutomationEventFilterName = typeof AutomationEventFilterName.Type;

export const FilterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_13.annotate({ identifier: "FilterValue" }),
  ),
);

export type FilterValue = typeof FilterValue.Type;

export const TimePeriod = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    startTimeInclusive: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    endTimeExclusive: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "TimePeriod" }),
);

export type TimePeriod = typeof TimePeriod.Type;

export const AutomationRuleFilterName = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Name"),
    Literal("RecommendedActionType"),
    Literal("Status"),
    Literal("RuleType"),
    Literal("OrganizationConfigurationRuleApplyOrder"),
    Literal("AccountId"),
  ]).annotate({ identifier: "AutomationRuleFilterName" }),
);

export type AutomationRuleFilterName = typeof AutomationRuleFilterName.Type;

export const AutoEnrollMemberAccounts = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("All"), Literal("None")]).annotate({
    identifier: "AutoEnrollMemberAccounts",
  }),
);

export type AutoEnrollMemberAccounts = typeof AutoEnrollMemberAccounts.Type;

export const RecommendedActionFilterName = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("ResourceType"),
      Literal("RecommendedActionType"),
      Literal("ResourceId"),
      Literal("LookBackPeriodInDays"),
      Literal("CurrentResourceDetailsEbsVolumeType"),
      Literal("ResourceTagsKey"),
      Literal("ResourceTagsValue"),
      Literal("AccountId"),
      Literal("RestartNeeded"),
    ]).annotate({ identifier: "RecommendedActionFilterName" }),
);

export type RecommendedActionFilterName =
  typeof RecommendedActionFilterName.Type;

export const ComparisonOperator = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("StringEquals"),
    Literal("StringNotEquals"),
    Literal("StringEqualsIgnoreCase"),
    Literal("StringNotEqualsIgnoreCase"),
    Literal("StringLike"),
    Literal("StringNotLike"),
    Literal("NumericEquals"),
    Literal("NumericNotEquals"),
    Literal("NumericLessThan"),
    Literal("NumericLessThanEquals"),
    Literal("NumericGreaterThan"),
    Literal("NumericGreaterThanEquals"),
    Literal("StringEqualsIfExists"),
    Literal("StringNotEqualsIfExists"),
    Literal("StringEqualsIgnoreCaseIfExists"),
    Literal("StringNotEqualsIgnoreCaseIfExists"),
    Literal("StringLikeIfExists"),
    Literal("StringNotLikeIfExists"),
    Literal("NumericEqualsIfExists"),
    Literal("NumericNotEqualsIfExists"),
    Literal("NumericLessThanIfExists"),
    Literal("NumericLessThanEqualsIfExists"),
    Literal("NumericGreaterThanIfExists"),
    Literal("NumericGreaterThanEqualsIfExists"),
  ]).annotate({ identifier: "ComparisonOperator" }),
);

export type ComparisonOperator = typeof ComparisonOperator.Type;

export const StringCriteriaValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(512),
    schemaPattern_14.annotate({ identifier: "StringCriteriaValue" }),
  ),
);

export type StringCriteriaValue = typeof StringCriteriaValue.Type;

export const OrganizationRuleModeSourceType = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("Applied"),
      Literal("Inherited"),
      Literal("Direct"),
      Literal("Default"),
    ]).annotate({ identifier: "OrganizationRuleModeSourceType" }),
);

export type OrganizationRuleModeSourceType =
  typeof OrganizationRuleModeSourceType.Type;

export const SummaryDimensionKey = /* @__PURE__ */ initializeSchema(() =>
  Literal("EventStatus").annotate({ identifier: "SummaryDimensionKey" }),
);

export type SummaryDimensionKey = typeof SummaryDimensionKey.Type;

export const EbsVolumeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: optionalKey(Schema_String),
    sizeInGib: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    iops: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    throughput: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
  }).annotate({ identifier: "EbsVolumeConfiguration" }),
);

export type EbsVolumeConfiguration = typeof EbsVolumeConfiguration.Type;

export const AssociateAccountsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountIds: optionalKey(Schema_Array(AccountId)),
    errors: optionalKey(Schema_Array(Schema_String)),
  }),
);

export type AssociateAccountsResponse = typeof AssociateAccountsResponse.Type;

export const DisassociateAccountsResponse = AssociateAccountsResponse;

export type DisassociateAccountsResponse =
  typeof DisassociateAccountsResponse.Type;

export const AssociateAccountsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountIds: Schema_Array(AccountId),
    clientToken: optionalKey(ClientToken),
  }),
);

export type AssociateAccountsRequest = typeof AssociateAccountsRequest.Type;

export const DisassociateAccountsRequest = AssociateAccountsRequest;

export type DisassociateAccountsRequest =
  typeof DisassociateAccountsRequest.Type;

export const DeleteAutomationRuleRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ruleArn: RuleArn,
      ruleRevision: Schema_Number.annotate({ format: "int64" }).check(isInt()),
      clientToken: optionalKey(ClientToken),
    }),
);

export type DeleteAutomationRuleRequest =
  typeof DeleteAutomationRuleRequest.Type;

export const GetAutomationRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ruleArn: RuleArn,
  }),
);

export type GetAutomationRuleRequest = typeof GetAutomationRuleRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: RuleArn,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: RuleArn,
    ruleRevision: Schema_Number.annotate({ format: "int64" }).check(isInt()),
    tagKeys: Schema_Array(Schema_String),
    clientToken: optionalKey(ClientToken),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const GetAutomationEventRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    eventId: EventId,
  }),
);

export type GetAutomationEventRequest = typeof GetAutomationEventRequest.Type;

export const RollbackAutomationEventRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      eventId: EventId,
      clientToken: optionalKey(ClientToken),
    }),
);

export type RollbackAutomationEventRequest =
  typeof RollbackAutomationEventRequest.Type;

export const RollbackAutomationEventResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      eventId: optionalKey(EventId),
      eventStatus: optionalKey(EventStatus),
    }),
);

export type RollbackAutomationEventResponse =
  typeof RollbackAutomationEventResponse.Type;

export const StartAutomationEventRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      recommendedActionId: RecommendedActionId,
      clientToken: optionalKey(ClientToken),
    }),
);

export type StartAutomationEventRequest =
  typeof StartAutomationEventRequest.Type;

export const StartAutomationEventResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      recommendedActionId: optionalKey(RecommendedActionId),
      eventId: optionalKey(EventId),
      eventStatus: optionalKey(EventStatus),
    }),
);

export type StartAutomationEventResponse =
  typeof StartAutomationEventResponse.Type;

export const UpdateEnrollmentConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      status: EnrollmentStatus,
      clientToken: optionalKey(ClientToken),
    }),
  );

export type UpdateEnrollmentConfigurationRequest =
  typeof UpdateEnrollmentConfigurationRequest.Type;

export const UpdateEnrollmentConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      status: EnrollmentStatus,
      statusReason: optionalKey(Schema_String),
      lastUpdatedTimestamp: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
  );

export type UpdateEnrollmentConfigurationResponse =
  typeof UpdateEnrollmentConfigurationResponse.Type;

export const GetEnrollmentConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      status: EnrollmentStatus,
      statusReason: optionalKey(Schema_String),
      organizationRuleMode: optionalKey(OrganizationRuleMode),
      lastUpdatedTimestamp: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      organizationEnrollmentConfigurationStatus: optionalKey(
        OrganizationEnrollmentConfigurationStatus,
      ),
    }),
  );

export type GetEnrollmentConfigurationResponse =
  typeof GetEnrollmentConfigurationResponse.Type;

export const ListAccountsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    maxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    nextToken: optionalKey(NextToken),
  }),
);

export type ListAccountsRequest = typeof ListAccountsRequest.Type;

export const ListAutomationEventStepsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      eventId: EventId,
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      nextToken: optionalKey(NextToken),
    }),
);

export type ListAutomationEventStepsRequest =
  typeof ListAutomationEventStepsRequest.Type;

export const ListOrganizationalUnitsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      organizationalUnitIds: optionalKey(
        Schema_Array(OrganizationalUnitId).check(
          isMinLength(1),
          isMaxLength(50),
        ),
      ),
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      nextToken: optionalKey(NextToken),
    }),
);

export type ListOrganizationalUnitsRequest =
  typeof ListOrganizationalUnitsRequest.Type;

export const OrganizationTarget = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        accountId: AccountId,
      }).annotate({ title: "accountId" }),
      Struct({
        organizationalUnitId: OrganizationalUnitId,
      }).annotate({ title: "organizationalUnitId" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "OrganizationTarget" }),
);

export type OrganizationTarget = typeof OrganizationTarget.Type;

export const OrganizationScope = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountIds: optionalKey(
      Schema_Array(AccountId).check(isMinLength(1), isMaxLength(50)),
    ),
    organizationalUnitIds: optionalKey(
      Schema_Array(OrganizationalUnitId).check(
        isMinLength(1),
        isMaxLength(150),
      ),
    ),
    excludedOrganizationalUnitIds: optionalKey(
      Schema_Array(OrganizationalUnitId).check(
        isMinLength(1),
        isMaxLength(150),
      ),
    ),
    excludedAccountIds: optionalKey(
      Schema_Array(AccountId).check(isMinLength(1), isMaxLength(50)),
    ),
  }).annotate({ identifier: "OrganizationScope" }),
);

export type OrganizationScope = typeof OrganizationScope.Type;

export const ListOrganizationEnrollmentConfigurationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      targetType: optionalKey(OrganizationTargetType),
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      nextToken: optionalKey(NextToken),
    }),
  );

export type ListOrganizationEnrollmentConfigurationsRequest =
  typeof ListOrganizationEnrollmentConfigurationsRequest.Type;

export const OrganizationEnrollmentConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      targetId: Schema_String,
      targetType: OrganizationTargetType,
      organizationRuleMode: optionalKey(OrganizationRuleMode),
    }).annotate({ identifier: "OrganizationEnrollmentConfiguration" }),
  );

export type OrganizationEnrollmentConfiguration =
  typeof OrganizationEnrollmentConfiguration.Type;

export const OrganizationConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ruleApplyOrder: optionalKey(RuleApplyOrder),
    accountIds: optionalKey(
      Schema_Array(AccountId).check(isMinLength(1), isMaxLength(50)),
    ),
    organizationalUnitIds: optionalKey(
      Schema_Array(OrganizationalUnitId).check(
        isMinLength(1),
        isMaxLength(150),
      ),
    ),
    excludedOrganizationalUnitIds: optionalKey(
      Schema_Array(OrganizationalUnitId).check(
        isMinLength(1),
        isMaxLength(150),
      ),
    ),
    excludedAccountIds: optionalKey(
      Schema_Array(AccountId).check(isMinLength(1), isMaxLength(50)),
    ),
  }).annotate({ identifier: "OrganizationConfiguration" }),
);

export type OrganizationConfiguration = typeof OrganizationConfiguration.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: TagKey,
    value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const EstimatedMonthlySavings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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
  Struct({
    name: AutomationEventFilterName,
    values: Schema_Array(FilterValue),
  }).annotate({ identifier: "AutomationEventFilter" }),
);

export type AutomationEventFilter = typeof AutomationEventFilter.Type;

export const Filter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: AutomationRuleFilterName,
    values: Schema_Array(FilterValue),
  }).annotate({ identifier: "Filter" }),
);

export type Filter = typeof Filter.Type;

export const RecommendedActionFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: RecommendedActionFilterName,
    values: Schema_Array(FilterValue),
  }).annotate({ identifier: "RecommendedActionFilter" }),
);

export type RecommendedActionFilter = typeof RecommendedActionFilter.Type;

export const IntegerCriteriaCondition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    comparison: optionalKey(ComparisonOperator),
    values: optionalKey(
      Schema_Array(Schema_Number.annotate({ format: "int32" }).check(isInt())),
    ),
  }).annotate({ identifier: "IntegerCriteriaCondition" }),
);

export type IntegerCriteriaCondition = typeof IntegerCriteriaCondition.Type;

export const DoubleCriteriaCondition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    comparison: optionalKey(ComparisonOperator),
    values: optionalKey(
      Schema_Array(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "DoubleCriteriaCondition" }),
);

export type DoubleCriteriaCondition = typeof DoubleCriteriaCondition.Type;

export const StringCriteriaCondition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    comparison: optionalKey(ComparisonOperator),
    values: optionalKey(Schema_Array(StringCriteriaValue)),
  }).annotate({ identifier: "StringCriteriaCondition" }),
);

export type StringCriteriaCondition = typeof StringCriteriaCondition.Type;

export const ResourceTagsCriteriaCondition = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      comparison: optionalKey(ComparisonOperator),
      key: optionalKey(StringCriteriaValue),
      values: optionalKey(Schema_Array(StringCriteriaValue)),
    }).annotate({ identifier: "ResourceTagsCriteriaCondition" }),
);

export type ResourceTagsCriteriaCondition =
  typeof ResourceTagsCriteriaCondition.Type;

export const OrganizationRuleModeSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sourceType: OrganizationRuleModeSourceType,
    sourceTargetId: optionalKey(Schema_String),
  }).annotate({ identifier: "OrganizationRuleModeSource" }),
);

export type OrganizationRuleModeSource = typeof OrganizationRuleModeSource.Type;

export const SummaryDimension = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: SummaryDimensionKey,
    value: Schema_String,
  }).annotate({ identifier: "SummaryDimension" }),
);

export type SummaryDimension = typeof SummaryDimension.Type;

export const EbsVolume = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    configuration: optionalKey(EbsVolumeConfiguration),
  }).annotate({ identifier: "EbsVolume" }),
);

export type EbsVolume = typeof EbsVolume.Type;

export const DeleteOrganizationEnrollmentConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      target: OrganizationTarget,
      configurationTypes: Schema_Array(
        OrganizationEnrollmentConfigurationType,
      ).check(isMinLength(1), isMaxLength(1)),
      clientToken: optionalKey(ClientToken),
    }),
  );

export type DeleteOrganizationEnrollmentConfigurationRequest =
  typeof DeleteOrganizationEnrollmentConfigurationRequest.Type;

export const PutOrganizationEnrollmentConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      target: OrganizationTarget,
      organizationRuleMode: optionalKey(OrganizationRuleMode),
      clientToken: optionalKey(ClientToken),
    }),
  );

export type PutOrganizationEnrollmentConfigurationRequest =
  typeof PutOrganizationEnrollmentConfigurationRequest.Type;

export const ListOrganizationEnrollmentConfigurationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      organizationEnrollmentConfigurations: Schema_Array(
        OrganizationEnrollmentConfiguration,
      ),
      nextToken: optionalKey(NextToken),
    }),
  );

export type ListOrganizationEnrollmentConfigurationsResponse =
  typeof ListOrganizationEnrollmentConfigurationsResponse.Type;

export const AutomationRule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ruleArn: optionalKey(RuleArn),
    ruleId: optionalKey(RuleId),
    name: optionalKey(RuleName),
    description: optionalKey(Schema_String),
    ruleType: optionalKey(RuleType),
    ruleRevision: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    accountId: optionalKey(AccountId),
    organizationConfiguration: optionalKey(OrganizationConfiguration),
    priority: optionalKey(Schema_String),
    recommendedActionTypes: optionalKey(Schema_Array(RecommendedActionType)),
    schedule: optionalKey(Schedule),
    status: optionalKey(RuleStatus),
    createdTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lastUpdatedTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "AutomationRule" }),
);

export type AutomationRule = typeof AutomationRule.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      tags: optionalKey(Schema_Array(Tag).check(isMaxLength(200))),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: RuleArn,
    ruleRevision: Schema_Number.annotate({ format: "int64" }).check(isInt()),
    tags: Schema_Array(Tag).check(isMaxLength(200)),
    clientToken: optionalKey(ClientToken),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const GetAutomationEventResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    eventId: optionalKey(EventId),
    eventDescription: optionalKey(Schema_String),
    eventType: optionalKey(EventType),
    eventStatus: optionalKey(EventStatus),
    eventStatusReason: optionalKey(Schema_String),
    resourceArn: optionalKey(ResourceArn),
    resourceId: optionalKey(ResourceId),
    recommendedActionId: optionalKey(RecommendedActionId),
    accountId: optionalKey(AccountId),
    region: optionalKey(Schema_String),
    ruleId: optionalKey(RuleId),
    resourceType: optionalKey(ResourceType),
    createdTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    completedTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    estimatedMonthlySavings: optionalKey(EstimatedMonthlySavings),
  }),
);

export type GetAutomationEventResponse = typeof GetAutomationEventResponse.Type;

export const AutomationEventStep = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    eventId: optionalKey(EventId),
    stepId: optionalKey(StepId),
    stepType: optionalKey(StepType),
    stepStatus: optionalKey(StepStatus),
    resourceId: optionalKey(ResourceId),
    startTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    completedTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    estimatedMonthlySavings: optionalKey(EstimatedMonthlySavings),
  }).annotate({ identifier: "AutomationEventStep" }),
);

export type AutomationEventStep = typeof AutomationEventStep.Type;

export const AutomationEvent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    eventId: optionalKey(EventId),
    eventDescription: optionalKey(Schema_String),
    eventType: optionalKey(EventType),
    eventStatus: optionalKey(EventStatus),
    eventStatusReason: optionalKey(Schema_String),
    resourceArn: optionalKey(ResourceArn),
    resourceId: optionalKey(ResourceId),
    recommendedActionId: optionalKey(RecommendedActionId),
    accountId: optionalKey(AccountId),
    region: optionalKey(Schema_String),
    ruleId: optionalKey(RuleId),
    resourceType: optionalKey(ResourceType),
    createdTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    completedTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    estimatedMonthlySavings: optionalKey(EstimatedMonthlySavings),
  }).annotate({ identifier: "AutomationEvent" }),
);

export type AutomationEvent = typeof AutomationEvent.Type;

export const SummaryTotals = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    automationEventCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    estimatedMonthlySavings: optionalKey(EstimatedMonthlySavings),
  }).annotate({ identifier: "SummaryTotals" }),
);

export type SummaryTotals = typeof SummaryTotals.Type;

export const RulePreviewTotal = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    recommendedActionCount: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
    ),
    estimatedMonthlySavings: EstimatedMonthlySavings,
  }).annotate({ identifier: "RulePreviewTotal" }),
);

export type RulePreviewTotal = typeof RulePreviewTotal.Type;

export const RecommendedActionTotal = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    recommendedActionCount: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
    ),
    estimatedMonthlySavings: EstimatedMonthlySavings,
  }).annotate({ identifier: "RecommendedActionTotal" }),
);

export type RecommendedActionTotal = typeof RecommendedActionTotal.Type;

export const ListAutomationEventSummariesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      filters: optionalKey(Schema_Array(AutomationEventFilter)),
      organizationalUnitIds: optionalKey(
        Schema_Array(OrganizationalUnitId).check(
          isMinLength(1),
          isMaxLength(50),
        ),
      ),
      startDateInclusive: optionalKey(Schema_String),
      endDateExclusive: optionalKey(Schema_String),
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      nextToken: optionalKey(NextToken),
    }),
  );

export type ListAutomationEventSummariesRequest =
  typeof ListAutomationEventSummariesRequest.Type;

export const ListAutomationEventsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      filters: optionalKey(Schema_Array(AutomationEventFilter)),
      organizationalUnitIds: optionalKey(
        Schema_Array(OrganizationalUnitId).check(
          isMinLength(1),
          isMaxLength(50),
        ),
      ),
      startTimeInclusive: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      endTimeExclusive: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      nextToken: optionalKey(NextToken),
    }),
);

export type ListAutomationEventsRequest =
  typeof ListAutomationEventsRequest.Type;

export const ListAutomationRulesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    filters: optionalKey(Schema_Array(Filter)),
    maxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    nextToken: optionalKey(NextToken),
  }),
);

export type ListAutomationRulesRequest = typeof ListAutomationRulesRequest.Type;

export const ListRecommendedActionSummariesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      filters: optionalKey(Schema_Array(RecommendedActionFilter)),
      organizationalUnitIds: optionalKey(
        Schema_Array(OrganizationalUnitId).check(
          isMinLength(1),
          isMaxLength(50),
        ),
      ),
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      nextToken: optionalKey(NextToken),
    }),
  );

export type ListRecommendedActionSummariesRequest =
  typeof ListRecommendedActionSummariesRequest.Type;

export const ListRecommendedActionsRequest =
  ListRecommendedActionSummariesRequest;

export type ListRecommendedActionsRequest =
  typeof ListRecommendedActionsRequest.Type;

export const Criteria = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    region: optionalKey(Schema_Array(StringCriteriaCondition)),
    resourceArn: optionalKey(Schema_Array(StringCriteriaCondition)),
    ebsVolumeType: optionalKey(Schema_Array(StringCriteriaCondition)),
    ebsVolumeSizeInGib: optionalKey(Schema_Array(IntegerCriteriaCondition)),
    estimatedMonthlySavings: optionalKey(Schema_Array(DoubleCriteriaCondition)),
    resourceTag: optionalKey(Schema_Array(ResourceTagsCriteriaCondition)),
    lookBackPeriodInDays: optionalKey(Schema_Array(IntegerCriteriaCondition)),
    restartNeeded: optionalKey(Schema_Array(StringCriteriaCondition)),
  }).annotate({ identifier: "Criteria" }),
);

export type Criteria = typeof Criteria.Type;

export const AccountInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountId: AccountId,
    status: EnrollmentStatus,
    organizationRuleMode: OrganizationRuleMode,
    organizationRuleModeSource: optionalKey(OrganizationRuleModeSource),
    statusReason: optionalKey(Schema_String),
    lastUpdatedTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "AccountInfo" }),
);

export type AccountInfo = typeof AccountInfo.Type;

export const OrganizationalUnitInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    organizationalUnitId: OrganizationalUnitId,
    autoEnrollMemberAccounts: AutoEnrollMemberAccounts,
    organizationRuleMode: OrganizationRuleMode,
    organizationRuleModeSource: OrganizationRuleModeSource,
  }).annotate({ identifier: "OrganizationalUnitInfo" }),
);

export type OrganizationalUnitInfo = typeof OrganizationalUnitInfo.Type;

export const ResourceDetails = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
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
    Struct({
      automationRules: optionalKey(Schema_Array(AutomationRule)),
      nextToken: optionalKey(NextToken),
    }),
);

export type ListAutomationRulesResponse =
  typeof ListAutomationRulesResponse.Type;

export const ListAutomationEventStepsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      automationEventSteps: optionalKey(Schema_Array(AutomationEventStep)),
      nextToken: optionalKey(NextToken),
    }),
  );

export type ListAutomationEventStepsResponse =
  typeof ListAutomationEventStepsResponse.Type;

export const ListAutomationEventsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      automationEvents: optionalKey(Schema_Array(AutomationEvent)),
      nextToken: optionalKey(NextToken),
    }),
);

export type ListAutomationEventsResponse =
  typeof ListAutomationEventsResponse.Type;

export const AutomationEventSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: optionalKey(Schema_String),
    dimensions: optionalKey(Schema_Array(SummaryDimension)),
    timePeriod: optionalKey(TimePeriod),
    total: optionalKey(SummaryTotals),
  }).annotate({ identifier: "AutomationEventSummary" }),
);

export type AutomationEventSummary = typeof AutomationEventSummary.Type;

export const PreviewResultSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: Schema_String,
    total: RulePreviewTotal,
  }).annotate({ identifier: "PreviewResultSummary" }),
);

export type PreviewResultSummary = typeof PreviewResultSummary.Type;

export const RecommendedActionSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: Schema_String,
    total: RecommendedActionTotal,
  }).annotate({ identifier: "RecommendedActionSummary" }),
);

export type RecommendedActionSummary = typeof RecommendedActionSummary.Type;

export const CreateAutomationRuleRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      name: RuleName,
      description: optionalKey(RuleDescription),
      ruleType: RuleType,
      organizationConfiguration: optionalKey(OrganizationConfiguration),
      priority: optionalKey(Schema_String),
      recommendedActionTypes: Schema_Array(RecommendedActionType),
      criteria: optionalKey(Criteria),
      schedule: Schedule,
      status: RuleStatus,
      tags: optionalKey(Schema_Array(Tag).check(isMaxLength(200))),
      clientToken: optionalKey(ClientToken),
    }),
);

export type CreateAutomationRuleRequest =
  typeof CreateAutomationRuleRequest.Type;

export const CreateAutomationRuleResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ruleArn: optionalKey(RuleArn),
      ruleId: optionalKey(RuleId),
      name: optionalKey(RuleName),
      description: optionalKey(Schema_String),
      ruleType: optionalKey(RuleType),
      ruleRevision: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(isInt()),
      ),
      organizationConfiguration: optionalKey(OrganizationConfiguration),
      priority: optionalKey(Schema_String),
      recommendedActionTypes: optionalKey(Schema_Array(RecommendedActionType)),
      criteria: optionalKey(Criteria),
      schedule: optionalKey(Schedule),
      status: optionalKey(RuleStatus),
      tags: optionalKey(Schema_Array(Tag).check(isMaxLength(200))),
      createdTimestamp: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
);

export type CreateAutomationRuleResponse =
  typeof CreateAutomationRuleResponse.Type;

export const GetAutomationRuleResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ruleArn: optionalKey(RuleArn),
    ruleId: optionalKey(RuleId),
    name: optionalKey(RuleName),
    description: optionalKey(Schema_String),
    ruleType: optionalKey(RuleType),
    ruleRevision: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    accountId: optionalKey(AccountId),
    organizationConfiguration: optionalKey(OrganizationConfiguration),
    priority: optionalKey(Schema_String),
    recommendedActionTypes: optionalKey(Schema_Array(RecommendedActionType)),
    criteria: optionalKey(Criteria),
    schedule: optionalKey(Schedule),
    status: optionalKey(RuleStatus),
    tags: optionalKey(Schema_Array(Tag).check(isMaxLength(200))),
    createdTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lastUpdatedTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type GetAutomationRuleResponse = typeof GetAutomationRuleResponse.Type;

export const ListAutomationRulePreviewRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ruleType: RuleType,
      organizationScope: optionalKey(OrganizationScope),
      recommendedActionTypes: Schema_Array(RecommendedActionType),
      criteria: optionalKey(Criteria),
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      nextToken: optionalKey(NextToken),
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
    Struct({
      ruleArn: RuleArn,
      ruleRevision: Schema_Number.annotate({ format: "int64" }).check(isInt()),
      name: optionalKey(RuleName),
      description: optionalKey(RuleDescription),
      ruleType: optionalKey(RuleType),
      organizationConfiguration: optionalKey(OrganizationConfiguration),
      priority: optionalKey(Schema_String),
      recommendedActionTypes: optionalKey(Schema_Array(RecommendedActionType)),
      criteria: optionalKey(Criteria),
      schedule: optionalKey(Schedule),
      status: optionalKey(RuleStatus),
      clientToken: optionalKey(ClientToken),
    }),
);

export type UpdateAutomationRuleRequest =
  typeof UpdateAutomationRuleRequest.Type;

export const UpdateAutomationRuleResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ruleArn: optionalKey(RuleArn),
      ruleRevision: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(isInt()),
      ),
      name: optionalKey(RuleName),
      description: optionalKey(Schema_String),
      ruleType: optionalKey(RuleType),
      organizationConfiguration: optionalKey(OrganizationConfiguration),
      priority: optionalKey(Schema_String),
      recommendedActionTypes: optionalKey(Schema_Array(RecommendedActionType)),
      criteria: optionalKey(Criteria),
      schedule: optionalKey(Schedule),
      status: optionalKey(RuleStatus),
      createdTimestamp: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      lastUpdatedTimestamp: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
);

export type UpdateAutomationRuleResponse =
  typeof UpdateAutomationRuleResponse.Type;

export const ListAccountsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accounts: Schema_Array(AccountInfo),
    nextToken: optionalKey(NextToken),
  }),
);

export type ListAccountsResponse = typeof ListAccountsResponse.Type;

export const ListOrganizationalUnitsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      organizationalUnits: Schema_Array(OrganizationalUnitInfo),
      nextToken: optionalKey(NextToken),
    }),
);

export type ListOrganizationalUnitsResponse =
  typeof ListOrganizationalUnitsResponse.Type;

export const PreviewResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    recommendedActionId: optionalKey(RecommendedActionId),
    resourceArn: optionalKey(ResourceArn),
    resourceId: optionalKey(ResourceId),
    accountId: optionalKey(AccountId),
    region: optionalKey(Schema_String),
    resourceType: optionalKey(ResourceType),
    lookBackPeriodInDays: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    recommendedActionType: optionalKey(RecommendedActionType),
    currentResourceSummary: optionalKey(Schema_String),
    currentResourceDetails: optionalKey(ResourceDetails),
    recommendedResourceSummary: optionalKey(Schema_String),
    recommendedResourceDetails: optionalKey(ResourceDetails),
    restartNeeded: optionalKey(Schema_Boolean),
    estimatedMonthlySavings: optionalKey(EstimatedMonthlySavings),
    resourceTags: optionalKey(Schema_Array(Tag).check(isMaxLength(200))),
  }).annotate({ identifier: "PreviewResult" }),
);

export type PreviewResult = typeof PreviewResult.Type;

export const RecommendedAction = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    recommendedActionId: optionalKey(RecommendedActionId),
    resourceArn: optionalKey(ResourceArn),
    resourceId: optionalKey(ResourceId),
    accountId: optionalKey(AccountId),
    region: optionalKey(Schema_String),
    resourceType: optionalKey(ResourceType),
    lookBackPeriodInDays: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    recommendedActionType: optionalKey(RecommendedActionType),
    currentResourceSummary: optionalKey(Schema_String),
    currentResourceDetails: optionalKey(ResourceDetails),
    recommendedResourceSummary: optionalKey(Schema_String),
    recommendedResourceDetails: optionalKey(ResourceDetails),
    restartNeeded: optionalKey(Schema_Boolean),
    estimatedMonthlySavings: optionalKey(EstimatedMonthlySavings),
    resourceTags: optionalKey(Schema_Array(Tag).check(isMaxLength(200))),
  }).annotate({ identifier: "RecommendedAction" }),
);

export type RecommendedAction = typeof RecommendedAction.Type;

export const ListAutomationEventSummariesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      automationEventSummaries: optionalKey(
        Schema_Array(AutomationEventSummary),
      ),
      nextToken: optionalKey(NextToken),
    }),
  );

export type ListAutomationEventSummariesResponse =
  typeof ListAutomationEventSummariesResponse.Type;

export const ListAutomationRulePreviewSummariesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      previewResultSummaries: optionalKey(Schema_Array(PreviewResultSummary)),
      nextToken: optionalKey(NextToken),
    }),
  );

export type ListAutomationRulePreviewSummariesResponse =
  typeof ListAutomationRulePreviewSummariesResponse.Type;

export const ListRecommendedActionSummariesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      recommendedActionSummaries: optionalKey(
        Schema_Array(RecommendedActionSummary),
      ),
      nextToken: optionalKey(NextToken),
    }),
  );

export type ListRecommendedActionSummariesResponse =
  typeof ListRecommendedActionSummariesResponse.Type;

export const ListAutomationRulePreviewResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      previewResults: optionalKey(Schema_Array(PreviewResult)),
      nextToken: optionalKey(NextToken),
    }),
  );

export type ListAutomationRulePreviewResponse =
  typeof ListAutomationRulePreviewResponse.Type;

export const ListRecommendedActionsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      recommendedActions: optionalKey(Schema_Array(RecommendedAction)),
      nextToken: optionalKey(NextToken),
    }),
);

export type ListRecommendedActionsResponse =
  typeof ListRecommendedActionsResponse.Type;
