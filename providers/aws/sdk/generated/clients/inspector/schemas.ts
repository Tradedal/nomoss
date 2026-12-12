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
  Schema_isPattern(
    new globalThis.RegExp(
      "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
      "u",
    ),
  ),
);

export const Unit = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Never),
);

export type Unit = typeof Unit.Type;

export const Arn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(300).annotate({ identifier: "Arn" }),
  ),
);

export type Arn = typeof Arn.Type;

export const ErrorMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1000).annotate({ identifier: "ErrorMessage" }),
  ),
);

export type ErrorMessage = typeof ErrorMessage.Type;

export const InvalidInputErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("INVALID_ASSESSMENT_TARGET_ARN"),
    Schema_Literal("INVALID_ASSESSMENT_TEMPLATE_ARN"),
    Schema_Literal("INVALID_ASSESSMENT_RUN_ARN"),
    Schema_Literal("INVALID_FINDING_ARN"),
    Schema_Literal("INVALID_RESOURCE_GROUP_ARN"),
    Schema_Literal("INVALID_RULES_PACKAGE_ARN"),
    Schema_Literal("INVALID_RESOURCE_ARN"),
    Schema_Literal("INVALID_SNS_TOPIC_ARN"),
    Schema_Literal("INVALID_IAM_ROLE_ARN"),
    Schema_Literal("INVALID_ASSESSMENT_TARGET_NAME"),
    Schema_Literal("INVALID_ASSESSMENT_TARGET_NAME_PATTERN"),
    Schema_Literal("INVALID_ASSESSMENT_TEMPLATE_NAME"),
    Schema_Literal("INVALID_ASSESSMENT_TEMPLATE_NAME_PATTERN"),
    Schema_Literal("INVALID_ASSESSMENT_TEMPLATE_DURATION"),
    Schema_Literal("INVALID_ASSESSMENT_TEMPLATE_DURATION_RANGE"),
    Schema_Literal("INVALID_ASSESSMENT_RUN_DURATION_RANGE"),
    Schema_Literal("INVALID_ASSESSMENT_RUN_START_TIME_RANGE"),
    Schema_Literal("INVALID_ASSESSMENT_RUN_COMPLETION_TIME_RANGE"),
    Schema_Literal("INVALID_ASSESSMENT_RUN_STATE_CHANGE_TIME_RANGE"),
    Schema_Literal("INVALID_ASSESSMENT_RUN_STATE"),
    Schema_Literal("INVALID_TAG"),
    Schema_Literal("INVALID_TAG_KEY"),
    Schema_Literal("INVALID_TAG_VALUE"),
    Schema_Literal("INVALID_RESOURCE_GROUP_TAG_KEY"),
    Schema_Literal("INVALID_RESOURCE_GROUP_TAG_VALUE"),
    Schema_Literal("INVALID_ATTRIBUTE"),
    Schema_Literal("INVALID_USER_ATTRIBUTE"),
    Schema_Literal("INVALID_USER_ATTRIBUTE_KEY"),
    Schema_Literal("INVALID_USER_ATTRIBUTE_VALUE"),
    Schema_Literal("INVALID_PAGINATION_TOKEN"),
    Schema_Literal("INVALID_MAX_RESULTS"),
    Schema_Literal("INVALID_AGENT_ID"),
    Schema_Literal("INVALID_AUTO_SCALING_GROUP"),
    Schema_Literal("INVALID_RULE_NAME"),
    Schema_Literal("INVALID_SEVERITY"),
    Schema_Literal("INVALID_LOCALE"),
    Schema_Literal("INVALID_EVENT"),
    Schema_Literal("ASSESSMENT_TARGET_NAME_ALREADY_TAKEN"),
    Schema_Literal("ASSESSMENT_TEMPLATE_NAME_ALREADY_TAKEN"),
    Schema_Literal("INVALID_NUMBER_OF_ASSESSMENT_TARGET_ARNS"),
    Schema_Literal("INVALID_NUMBER_OF_ASSESSMENT_TEMPLATE_ARNS"),
    Schema_Literal("INVALID_NUMBER_OF_ASSESSMENT_RUN_ARNS"),
    Schema_Literal("INVALID_NUMBER_OF_FINDING_ARNS"),
    Schema_Literal("INVALID_NUMBER_OF_RESOURCE_GROUP_ARNS"),
    Schema_Literal("INVALID_NUMBER_OF_RULES_PACKAGE_ARNS"),
    Schema_Literal("INVALID_NUMBER_OF_ASSESSMENT_RUN_STATES"),
    Schema_Literal("INVALID_NUMBER_OF_TAGS"),
    Schema_Literal("INVALID_NUMBER_OF_RESOURCE_GROUP_TAGS"),
    Schema_Literal("INVALID_NUMBER_OF_ATTRIBUTES"),
    Schema_Literal("INVALID_NUMBER_OF_USER_ATTRIBUTES"),
    Schema_Literal("INVALID_NUMBER_OF_AGENT_IDS"),
    Schema_Literal("INVALID_NUMBER_OF_AUTO_SCALING_GROUPS"),
    Schema_Literal("INVALID_NUMBER_OF_RULE_NAMES"),
    Schema_Literal("INVALID_NUMBER_OF_SEVERITIES"),
  ]).annotate({ identifier: "InvalidInputErrorCode" }),
);

export type InvalidInputErrorCode = typeof InvalidInputErrorCode.Type;

export const NoSuchEntityErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ASSESSMENT_TARGET_DOES_NOT_EXIST"),
    Schema_Literal("ASSESSMENT_TEMPLATE_DOES_NOT_EXIST"),
    Schema_Literal("ASSESSMENT_RUN_DOES_NOT_EXIST"),
    Schema_Literal("FINDING_DOES_NOT_EXIST"),
    Schema_Literal("RESOURCE_GROUP_DOES_NOT_EXIST"),
    Schema_Literal("RULES_PACKAGE_DOES_NOT_EXIST"),
    Schema_Literal("SNS_TOPIC_DOES_NOT_EXIST"),
    Schema_Literal("IAM_ROLE_DOES_NOT_EXIST"),
  ]).annotate({ identifier: "NoSuchEntityErrorCode" }),
);

export type NoSuchEntityErrorCode = typeof NoSuchEntityErrorCode.Type;

export const AccessDeniedErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ACCESS_DENIED_TO_ASSESSMENT_TARGET"),
    Schema_Literal("ACCESS_DENIED_TO_ASSESSMENT_TEMPLATE"),
    Schema_Literal("ACCESS_DENIED_TO_ASSESSMENT_RUN"),
    Schema_Literal("ACCESS_DENIED_TO_FINDING"),
    Schema_Literal("ACCESS_DENIED_TO_RESOURCE_GROUP"),
    Schema_Literal("ACCESS_DENIED_TO_RULES_PACKAGE"),
    Schema_Literal("ACCESS_DENIED_TO_SNS_TOPIC"),
    Schema_Literal("ACCESS_DENIED_TO_IAM_ROLE"),
  ]).annotate({ identifier: "AccessDeniedErrorCode" }),
);

export type AccessDeniedErrorCode = typeof AccessDeniedErrorCode.Type;

export const AssessmentTargetName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(140).annotate({
      identifier: "AssessmentTargetName",
    }),
  ),
);

export type AssessmentTargetName = typeof AssessmentTargetName.Type;

export const InvalidCrossAccountRoleErrorCode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("ROLE_DOES_NOT_EXIST_OR_INVALID_TRUST_RELATIONSHIP"),
      Schema_Literal("ROLE_DOES_NOT_HAVE_CORRECT_POLICY"),
    ]).annotate({ identifier: "InvalidCrossAccountRoleErrorCode" }),
  );

export type InvalidCrossAccountRoleErrorCode =
  typeof InvalidCrossAccountRoleErrorCode.Type;

export const LimitExceededErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ASSESSMENT_TARGET_LIMIT_EXCEEDED"),
    Schema_Literal("ASSESSMENT_TEMPLATE_LIMIT_EXCEEDED"),
    Schema_Literal("ASSESSMENT_RUN_LIMIT_EXCEEDED"),
    Schema_Literal("RESOURCE_GROUP_LIMIT_EXCEEDED"),
    Schema_Literal("EVENT_SUBSCRIPTION_LIMIT_EXCEEDED"),
  ]).annotate({ identifier: "LimitExceededErrorCode" }),
);

export type LimitExceededErrorCode = typeof LimitExceededErrorCode.Type;

export const AssessmentTemplateName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(140).annotate({
      identifier: "AssessmentTemplateName",
    }),
  ),
);

export type AssessmentTemplateName = typeof AssessmentTemplateName.Type;

export const UUID = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern.annotate({ identifier: "UUID" })),
);

export type UUID = typeof UUID.Type;

export const Locale = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("EN_US").annotate({ identifier: "Locale" }),
);

export type Locale = typeof Locale.Type;

export const ReportFileFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("HTML"), Schema_Literal("PDF")]).annotate({
    identifier: "ReportFileFormat",
  }),
);

export type ReportFileFormat = typeof ReportFileFormat.Type;

export const ReportType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("FINDING"), Schema_Literal("FULL")]).annotate({
    identifier: "ReportType",
  }),
);

export type ReportType = typeof ReportType.Type;

export const ReportStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("WORK_IN_PROGRESS"),
    Schema_Literal("FAILED"),
    Schema_Literal("COMPLETED"),
  ]).annotate({ identifier: "ReportStatus" }),
);

export type ReportStatus = typeof ReportStatus.Type;

export const Url = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(2048).annotate({ identifier: "Url" }),
  ),
);

export type Url = typeof Url.Type;

export const PaginationToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(300).annotate({ identifier: "PaginationToken" }),
  ),
);

export type PaginationToken = typeof PaginationToken.Type;

export const PreviewStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("WORK_IN_PROGRESS"),
    Schema_Literal("COMPLETED"),
  ]).annotate({ identifier: "PreviewStatus" }),
);

export type PreviewStatus = typeof PreviewStatus.Type;

export const AttributeKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128).annotate({ identifier: "AttributeKey" }),
  ),
);

export type AttributeKey = typeof AttributeKey.Type;

export const AssessmentRunName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(140).annotate({ identifier: "AssessmentRunName" }),
  ),
);

export type AssessmentRunName = typeof AssessmentRunName.Type;

export const StopAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("START_EVALUATION"),
    Schema_Literal("SKIP_EVALUATION"),
  ]).annotate({ identifier: "StopAction" }),
);

export type StopAction = typeof StopAction.Type;

export const InspectorEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ASSESSMENT_RUN_STARTED"),
    Schema_Literal("ASSESSMENT_RUN_COMPLETED"),
    Schema_Literal("ASSESSMENT_RUN_STATE_CHANGED"),
    Schema_Literal("FINDING_REPORTED"),
    Schema_Literal("OTHER"),
  ]).annotate({ identifier: "InspectorEvent" }),
);

export type InspectorEvent = typeof InspectorEvent.Type;

export const AttributeValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256).annotate({ identifier: "AttributeValue" }),
  ),
);

export type AttributeValue = typeof AttributeValue.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128).annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256).annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const AssessmentRunState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CREATED"),
    Schema_Literal("START_DATA_COLLECTION_PENDING"),
    Schema_Literal("START_DATA_COLLECTION_IN_PROGRESS"),
    Schema_Literal("COLLECTING_DATA"),
    Schema_Literal("STOP_DATA_COLLECTION_PENDING"),
    Schema_Literal("DATA_COLLECTED"),
    Schema_Literal("START_EVALUATING_RULES_PENDING"),
    Schema_Literal("EVALUATING_RULES"),
    Schema_Literal("FAILED"),
    Schema_Literal("ERROR"),
    Schema_Literal("COMPLETED"),
    Schema_Literal("COMPLETED_WITH_ERRORS"),
    Schema_Literal("CANCELED"),
  ]).annotate({ identifier: "AssessmentRunState" }),
);

export type AssessmentRunState = typeof AssessmentRunState.Type;

export const AssessmentRunFindingCounts = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
  ).check(
    Schema_isPropertyNames(
      Schema_Union([
        Schema_Literal("Low"),
        Schema_Literal("Medium"),
        Schema_Literal("High"),
        Schema_Literal("Informational"),
        Schema_Literal("Undefined"),
      ]),
    ).annotate({
      identifier: "AssessmentRunFindingCounts",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type AssessmentRunFindingCounts = typeof AssessmentRunFindingCounts.Type;

export const ServiceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(128).annotate({ identifier: "ServiceName" }),
  ),
);

export type ServiceName = typeof ServiceName.Type;

export const AssetType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("ec2-instance").annotate({ identifier: "AssetType" }),
);

export type AssetType = typeof AssetType.Type;

export const FindingId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(128).annotate({ identifier: "FindingId" }),
  ),
);

export type FindingId = typeof FindingId.Type;

export const Text = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(20000).annotate({ identifier: "Text" }),
  ),
);

export type Text = typeof Text.Type;

export const Severity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Low"),
    Schema_Literal("Medium"),
    Schema_Literal("High"),
    Schema_Literal("Informational"),
    Schema_Literal("Undefined"),
  ]).annotate({ identifier: "Severity" }),
);

export type Severity = typeof Severity.Type;

export const RulesPackageName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1000).annotate({ identifier: "RulesPackageName" }),
  ),
);

export type RulesPackageName = typeof RulesPackageName.Type;

export const Version = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1000).annotate({ identifier: "Version" }),
  ),
);

export type Version = typeof Version.Type;

export const ProviderName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1000).annotate({ identifier: "ProviderName" }),
  ),
);

export type ProviderName = typeof ProviderName.Type;

export const MessageType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(300).annotate({ identifier: "MessageType" }),
  ),
);

export type MessageType = typeof MessageType.Type;

export const AgentHealth = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("HEALTHY"),
    Schema_Literal("UNHEALTHY"),
    Schema_Literal("UNKNOWN"),
  ]).annotate({ identifier: "AgentHealth" }),
);

export type AgentHealth = typeof AgentHealth.Type;

export const AgentHealthCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("IDLE"),
    Schema_Literal("RUNNING"),
    Schema_Literal("SHUTDOWN"),
    Schema_Literal("UNHEALTHY"),
    Schema_Literal("THROTTLED"),
    Schema_Literal("UNKNOWN"),
  ]).annotate({ identifier: "AgentHealthCode" }),
);

export type AgentHealthCode = typeof AgentHealthCode.Type;

export const AgentId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128).annotate({ identifier: "AgentId" }),
  ),
);

export type AgentId = typeof AgentId.Type;

export const Message = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1000).annotate({ identifier: "Message" }),
  ),
);

export type Message = typeof Message.Type;

export const AutoScalingGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256).annotate({ identifier: "AutoScalingGroup" }),
  ),
);

export type AutoScalingGroup = typeof AutoScalingGroup.Type;

export const NamePattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(140).annotate({ identifier: "NamePattern" }),
  ),
);

export type NamePattern = typeof NamePattern.Type;

export const DurationRange = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    minSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(180).annotate({
          expected: "a value greater than or equal to 180",
        }),
        Schema_isLessThanOrEqualTo(86400).annotate({
          expected: "a value less than or equal to 86400",
        }),
      ),
    ),
    maxSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(180).annotate({
          expected: "a value greater than or equal to 180",
        }),
        Schema_isLessThanOrEqualTo(86400).annotate({
          expected: "a value less than or equal to 86400",
        }),
      ),
    ),
  }).annotate({ identifier: "DurationRange" }),
);

export type DurationRange = typeof DurationRange.Type;

export const TimestampRange = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    beginDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    endDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "TimestampRange" }),
);

export type TimestampRange = typeof TimestampRange.Type;

export const RuleName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1000).annotate({ identifier: "RuleName" }),
  ),
);

export type RuleName = typeof RuleName.Type;

export const Hostname = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "Hostname" }),
  ),
);

export type Hostname = typeof Hostname.Type;

export const AgentVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128).annotate({ identifier: "AgentVersion" }),
  ),
);

export type AgentVersion = typeof AgentVersion.Type;

export const OperatingSystem = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256).annotate({ identifier: "OperatingSystem" }),
  ),
);

export type OperatingSystem = typeof OperatingSystem.Type;

export const KernelVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128).annotate({ identifier: "KernelVersion" }),
  ),
);

export type KernelVersion = typeof KernelVersion.Type;

export const Ipv4Address = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(7),
    Schema_isMaxCodePoints(15).annotate({ identifier: "Ipv4Address" }),
  ),
);

export type Ipv4Address = typeof Ipv4Address.Type;

export const FailedItemErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("INVALID_ARN"),
    Schema_Literal("DUPLICATE_ARN"),
    Schema_Literal("ITEM_DOES_NOT_EXIST"),
    Schema_Literal("ACCESS_DENIED"),
    Schema_Literal("LIMIT_EXCEEDED"),
    Schema_Literal("INTERNAL_ERROR"),
  ]).annotate({ identifier: "FailedItemErrorCode" }),
);

export type FailedItemErrorCode = typeof FailedItemErrorCode.Type;

export const AssessmentRunNotificationSnsStatusCode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("SUCCESS"),
      Schema_Literal("TOPIC_DOES_NOT_EXIST"),
      Schema_Literal("ACCESS_DENIED"),
      Schema_Literal("INTERNAL_ERROR"),
    ]).annotate({ identifier: "AssessmentRunNotificationSnsStatusCode" }),
  );

export type AssessmentRunNotificationSnsStatusCode =
  typeof AssessmentRunNotificationSnsStatusCode.Type;

export const AmiId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "AmiId" }),
  ),
);

export type AmiId = typeof AmiId.Type;

export const ScopeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("INSTANCE_ID"),
    Schema_Literal("RULES_PACKAGE_ARN"),
  ]).annotate({ identifier: "ScopeType" }),
);

export type ScopeType = typeof ScopeType.Type;

export const CreateAssessmentTargetResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      assessmentTargetArn: Arn,
    }),
);

export type CreateAssessmentTargetResponse =
  typeof CreateAssessmentTargetResponse.Type;

export const CreateAssessmentTemplateResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      assessmentTemplateArn: Arn,
    }),
  );

export type CreateAssessmentTemplateResponse =
  typeof CreateAssessmentTemplateResponse.Type;

export const CreateExclusionsPreviewRequest = CreateAssessmentTemplateResponse;

export type CreateExclusionsPreviewRequest =
  typeof CreateExclusionsPreviewRequest.Type;

export const CreateResourceGroupResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      resourceGroupArn: Arn,
    }),
);

export type CreateResourceGroupResponse =
  typeof CreateResourceGroupResponse.Type;

export const DeleteAssessmentRunRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    assessmentRunArn: Arn,
  }),
);

export type DeleteAssessmentRunRequest = typeof DeleteAssessmentRunRequest.Type;

export const DeleteAssessmentTargetRequest = CreateAssessmentTargetResponse;

export type DeleteAssessmentTargetRequest =
  typeof DeleteAssessmentTargetRequest.Type;

export const DeleteAssessmentTemplateRequest = CreateAssessmentTemplateResponse;

export type DeleteAssessmentTemplateRequest =
  typeof DeleteAssessmentTemplateRequest.Type;

export const DescribeAssessmentRunsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      assessmentRunArns: Schema_Array(Arn).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
    }),
);

export type DescribeAssessmentRunsRequest =
  typeof DescribeAssessmentRunsRequest.Type;

export const DescribeAssessmentTargetsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      assessmentTargetArns: Schema_Array(Arn).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
    }),
  );

export type DescribeAssessmentTargetsRequest =
  typeof DescribeAssessmentTargetsRequest.Type;

export const DescribeAssessmentTemplatesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      assessmentTemplateArns: Schema_Array(Arn).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
    }),
  );

export type DescribeAssessmentTemplatesRequest =
  typeof DescribeAssessmentTemplatesRequest.Type;

export const DescribeCrossAccountAccessRoleResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      roleArn: Arn,
      valid: Schema_Boolean,
      registeredAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
  );

export type DescribeCrossAccountAccessRoleResponse =
  typeof DescribeCrossAccountAccessRoleResponse.Type;

export const DescribeResourceGroupsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      resourceGroupArns: Schema_Array(Arn).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
    }),
);

export type DescribeResourceGroupsRequest =
  typeof DescribeResourceGroupsRequest.Type;

export const GetTelemetryMetadataRequest = DeleteAssessmentRunRequest;

export type GetTelemetryMetadataRequest =
  typeof GetTelemetryMetadataRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Arn,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const RegisterCrossAccountAccessRoleRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      roleArn: Arn,
    }),
  );

export type RegisterCrossAccountAccessRoleRequest =
  typeof RegisterCrossAccountAccessRoleRequest.Type;

export const StartAssessmentRunResponse = DeleteAssessmentRunRequest;

export type StartAssessmentRunResponse = typeof StartAssessmentRunResponse.Type;

export const InspectorServiceAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    schemaVersion: Schema_Number.annotate({
      format: "int32",
      default: 0,
    }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    assessmentRunArn: Schema_optionalKey(Arn),
    rulesPackageArn: Schema_optionalKey(Arn),
  }).annotate({ identifier: "InspectorServiceAttributes" }),
);

export type InspectorServiceAttributes = typeof InspectorServiceAttributes.Type;

export const InternalException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: ErrorMessage,
    canRetry: Schema_Boolean,
  }),
);

export type InternalException = typeof InternalException.Type;

export const ServiceTemporarilyUnavailableException = InternalException;

export type ServiceTemporarilyUnavailableException =
  typeof ServiceTemporarilyUnavailableException.Type;

export const PreviewGenerationInProgressException =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      message: ErrorMessage,
    }),
  );

export type PreviewGenerationInProgressException =
  typeof PreviewGenerationInProgressException.Type;

export const AssessmentRunInProgressException =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      message: ErrorMessage,
      assessmentRunArns: Schema_Array(Arn).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
      assessmentRunArnsTruncated: Schema_Boolean,
      canRetry: Schema_Boolean,
    }),
  );

export type AssessmentRunInProgressException =
  typeof AssessmentRunInProgressException.Type;

export const UnsupportedFeatureException = InternalException;

export type UnsupportedFeatureException =
  typeof UnsupportedFeatureException.Type;

export const InvalidInputException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: ErrorMessage,
    errorCode: InvalidInputErrorCode,
    canRetry: Schema_Boolean,
  }),
);

export type InvalidInputException = typeof InvalidInputException.Type;

export const NoSuchEntityException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: ErrorMessage,
    errorCode: NoSuchEntityErrorCode,
    canRetry: Schema_Boolean,
  }),
);

export type NoSuchEntityException = typeof NoSuchEntityException.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: ErrorMessage,
    errorCode: AccessDeniedErrorCode,
    canRetry: Schema_Boolean,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const CreateAssessmentTargetRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      assessmentTargetName: AssessmentTargetName,
      resourceGroupArn: Schema_optionalKey(Arn),
    }),
);

export type CreateAssessmentTargetRequest =
  typeof CreateAssessmentTargetRequest.Type;

export const UpdateAssessmentTargetRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      assessmentTargetArn: Arn,
      assessmentTargetName: AssessmentTargetName,
      resourceGroupArn: Schema_optionalKey(Arn),
    }),
);

export type UpdateAssessmentTargetRequest =
  typeof UpdateAssessmentTargetRequest.Type;

export const AssessmentTarget = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Arn,
    name: AssessmentTargetName,
    resourceGroupArn: Schema_optionalKey(Arn),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "AssessmentTarget" }),
);

export type AssessmentTarget = typeof AssessmentTarget.Type;

export const InvalidCrossAccountRoleException =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      message: ErrorMessage,
      errorCode: InvalidCrossAccountRoleErrorCode,
      canRetry: Schema_Boolean,
    }),
  );

export type InvalidCrossAccountRoleException =
  typeof InvalidCrossAccountRoleException.Type;

export const LimitExceededException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: ErrorMessage,
    errorCode: LimitExceededErrorCode,
    canRetry: Schema_Boolean,
  }),
);

export type LimitExceededException = typeof LimitExceededException.Type;

export const CreateExclusionsPreviewResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      previewToken: UUID,
    }),
);

export type CreateExclusionsPreviewResponse =
  typeof CreateExclusionsPreviewResponse.Type;

export const DescribeExclusionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    exclusionArns: Schema_Array(Arn).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(100),
    ),
    locale: Schema_optionalKey(Locale),
  }),
);

export type DescribeExclusionsRequest = typeof DescribeExclusionsRequest.Type;

export const DescribeFindingsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    findingArns: Schema_Array(Arn).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(10),
    ),
    locale: Schema_optionalKey(Locale),
  }),
);

export type DescribeFindingsRequest = typeof DescribeFindingsRequest.Type;

export const DescribeRulesPackagesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      rulesPackageArns: Schema_Array(Arn).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
      locale: Schema_optionalKey(Locale),
    }),
);

export type DescribeRulesPackagesRequest =
  typeof DescribeRulesPackagesRequest.Type;

export const GetAssessmentReportRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    assessmentRunArn: Arn,
    reportFileFormat: ReportFileFormat,
    reportType: ReportType,
  }),
);

export type GetAssessmentReportRequest = typeof GetAssessmentReportRequest.Type;

export const GetAssessmentReportResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      status: ReportStatus,
      url: Schema_optionalKey(Url),
    }),
);

export type GetAssessmentReportResponse =
  typeof GetAssessmentReportResponse.Type;

export const GetExclusionsPreviewRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      assessmentTemplateArn: Arn,
      previewToken: UUID,
      nextToken: Schema_optionalKey(PaginationToken),
      maxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      locale: Schema_optionalKey(Locale),
    }),
);

export type GetExclusionsPreviewRequest =
  typeof GetExclusionsPreviewRequest.Type;

export const ListAssessmentRunsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    assessmentRunArns: Schema_Array(Arn).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(100),
    ),
    nextToken: Schema_optionalKey(PaginationToken),
  }),
);

export type ListAssessmentRunsResponse = typeof ListAssessmentRunsResponse.Type;

export const ListAssessmentTargetsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      assessmentTargetArns: Schema_Array(Arn).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100),
      ),
      nextToken: Schema_optionalKey(PaginationToken),
    }),
);

export type ListAssessmentTargetsResponse =
  typeof ListAssessmentTargetsResponse.Type;

export const ListAssessmentTemplatesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      assessmentTemplateArns: Schema_Array(Arn).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100),
      ),
      nextToken: Schema_optionalKey(PaginationToken),
    }),
);

export type ListAssessmentTemplatesResponse =
  typeof ListAssessmentTemplatesResponse.Type;

export const ListEventSubscriptionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      resourceArn: Schema_optionalKey(Arn),
      nextToken: Schema_optionalKey(PaginationToken),
      maxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
    }),
);

export type ListEventSubscriptionsRequest =
  typeof ListEventSubscriptionsRequest.Type;

export const ListExclusionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    assessmentRunArn: Arn,
    nextToken: Schema_optionalKey(PaginationToken),
    maxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }),
);

export type ListExclusionsRequest = typeof ListExclusionsRequest.Type;

export const ListExclusionsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    exclusionArns: Schema_Array(Arn).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(100),
    ),
    nextToken: Schema_optionalKey(PaginationToken),
  }),
);

export type ListExclusionsResponse = typeof ListExclusionsResponse.Type;

export const ListFindingsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    findingArns: Schema_Array(Arn).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(100),
    ),
    nextToken: Schema_optionalKey(PaginationToken),
  }),
);

export type ListFindingsResponse = typeof ListFindingsResponse.Type;

export const ListRulesPackagesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(PaginationToken),
    maxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }),
);

export type ListRulesPackagesRequest = typeof ListRulesPackagesRequest.Type;

export const ListRulesPackagesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    rulesPackageArns: Schema_Array(Arn).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(100),
    ),
    nextToken: Schema_optionalKey(PaginationToken),
  }),
);

export type ListRulesPackagesResponse = typeof ListRulesPackagesResponse.Type;

export const PreviewAgentsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    previewAgentsArn: Arn,
    nextToken: Schema_optionalKey(PaginationToken),
    maxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }),
);

export type PreviewAgentsRequest = typeof PreviewAgentsRequest.Type;

export const RemoveAttributesFromFindingsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      findingArns: Schema_Array(Arn).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
      attributeKeys: Schema_Array(AttributeKey).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(10),
      ),
    }),
  );

export type RemoveAttributesFromFindingsRequest =
  typeof RemoveAttributesFromFindingsRequest.Type;

export const StartAssessmentRunRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    assessmentTemplateArn: Arn,
    assessmentRunName: Schema_optionalKey(AssessmentRunName),
  }),
);

export type StartAssessmentRunRequest = typeof StartAssessmentRunRequest.Type;

export const StopAssessmentRunRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    assessmentRunArn: Arn,
    stopAction: Schema_optionalKey(StopAction),
  }),
);

export type StopAssessmentRunRequest = typeof StopAssessmentRunRequest.Type;

export const SubscribeToEventRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Arn,
    event: InspectorEvent,
    topicArn: Arn,
  }),
);

export type SubscribeToEventRequest = typeof SubscribeToEventRequest.Type;

export const UnsubscribeFromEventRequest = SubscribeToEventRequest;

export type UnsubscribeFromEventRequest =
  typeof UnsubscribeFromEventRequest.Type;

export const EventSubscription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    event: InspectorEvent,
    subscribedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "EventSubscription" }),
);

export type EventSubscription = typeof EventSubscription.Type;

export const Attribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: AttributeKey,
    value: Schema_optionalKey(AttributeValue),
  }).annotate({ identifier: "Attribute" }),
);

export type Attribute = typeof Attribute.Type;

export const ResourceGroupTag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: TagKey,
    value: Schema_optionalKey(TagValue),
  }).annotate({ identifier: "ResourceGroupTag" }),
);

export type ResourceGroupTag = typeof ResourceGroupTag.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: TagKey,
    value: Schema_optionalKey(TagValue),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const AssessmentRunStateChange = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    stateChangedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    state: AssessmentRunState,
  }).annotate({ identifier: "AssessmentRunStateChange" }),
);

export type AssessmentRunStateChange = typeof AssessmentRunStateChange.Type;

export const PrivateIp = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    privateDnsName: Schema_optionalKey(Text),
    privateIpAddress: Schema_optionalKey(Text),
  }).annotate({ identifier: "PrivateIp" }),
);

export type PrivateIp = typeof PrivateIp.Type;

export const SecurityGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    groupName: Schema_optionalKey(Text),
    groupId: Schema_optionalKey(Text),
  }).annotate({ identifier: "SecurityGroup" }),
);

export type SecurityGroup = typeof SecurityGroup.Type;

export const RulesPackage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Arn,
    name: RulesPackageName,
    version: Version,
    provider: ProviderName,
    description: Schema_optionalKey(Text),
  }).annotate({ identifier: "RulesPackage" }),
);

export type RulesPackage = typeof RulesPackage.Type;

export const TelemetryMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    messageType: MessageType,
    count: Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    dataSize: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "TelemetryMetadata" }),
);

export type TelemetryMetadata = typeof TelemetryMetadata.Type;

export const AgentFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    agentHealths: Schema_Array(AgentHealth).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(10),
    ),
    agentHealthCodes: Schema_Array(AgentHealthCode).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(10),
    ),
  }).annotate({ identifier: "AgentFilter" }),
);

export type AgentFilter = typeof AgentFilter.Type;

export const AgentAlreadyRunningAssessment = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      agentId: AgentId,
      assessmentRunArn: Arn,
    }).annotate({ identifier: "AgentAlreadyRunningAssessment" }),
);

export type AgentAlreadyRunningAssessment =
  typeof AgentAlreadyRunningAssessment.Type;

export const AssessmentTargetFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    assessmentTargetNamePattern: Schema_optionalKey(NamePattern),
  }).annotate({ identifier: "AssessmentTargetFilter" }),
);

export type AssessmentTargetFilter = typeof AssessmentTargetFilter.Type;

export const AssessmentTemplateFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    namePattern: Schema_optionalKey(NamePattern),
    durationRange: Schema_optionalKey(DurationRange),
    rulesPackageArns: Schema_optionalKey(
      Schema_Array(Arn).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    ),
  }).annotate({ identifier: "AssessmentTemplateFilter" }),
);

export type AssessmentTemplateFilter = typeof AssessmentTemplateFilter.Type;

export const AssessmentRunFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    namePattern: Schema_optionalKey(NamePattern),
    states: Schema_optionalKey(
      Schema_Array(AssessmentRunState).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(50),
      ),
    ),
    durationRange: Schema_optionalKey(DurationRange),
    rulesPackageArns: Schema_optionalKey(
      Schema_Array(Arn).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    ),
    startTimeRange: Schema_optionalKey(TimestampRange),
    completionTimeRange: Schema_optionalKey(TimestampRange),
    stateChangeTimeRange: Schema_optionalKey(TimestampRange),
  }).annotate({ identifier: "AssessmentRunFilter" }),
);

export type AssessmentRunFilter = typeof AssessmentRunFilter.Type;

export const AgentPreview = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    hostname: Schema_optionalKey(Hostname),
    agentId: AgentId,
    autoScalingGroup: Schema_optionalKey(AutoScalingGroup),
    agentHealth: Schema_optionalKey(AgentHealth),
    agentVersion: Schema_optionalKey(AgentVersion),
    operatingSystem: Schema_optionalKey(OperatingSystem),
    kernelVersion: Schema_optionalKey(KernelVersion),
    ipv4Address: Schema_optionalKey(Ipv4Address),
  }).annotate({ identifier: "AgentPreview" }),
);

export type AgentPreview = typeof AgentPreview.Type;

export const FailedItemDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    failureCode: FailedItemErrorCode,
    retryable: Schema_Boolean,
  }).annotate({ identifier: "FailedItemDetails" }),
);

export type FailedItemDetails = typeof FailedItemDetails.Type;

export const AssessmentRunNotification = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    date: Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    event: InspectorEvent,
    message: Schema_optionalKey(Message),
    error: Schema_Boolean,
    snsTopicArn: Schema_optionalKey(Arn),
    snsPublishStatusCode: Schema_optionalKey(
      AssessmentRunNotificationSnsStatusCode,
    ),
  }).annotate({ identifier: "AssessmentRunNotification" }),
);

export type AssessmentRunNotification = typeof AssessmentRunNotification.Type;

export const Scope = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: Schema_optionalKey(ScopeType),
    value: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "Scope" }),
);

export type Scope = typeof Scope.Type;

export const Subscription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Arn,
    topicArn: Arn,
    eventSubscriptions: Schema_Array(EventSubscription).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(50),
    ),
  }).annotate({ identifier: "Subscription" }),
);

export type Subscription = typeof Subscription.Type;

export const AddAttributesToFindingsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      findingArns: Schema_Array(Arn).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
      attributes: Schema_Array(Attribute).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(10),
      ),
    }),
);

export type AddAttributesToFindingsRequest =
  typeof AddAttributesToFindingsRequest.Type;

export const CreateAssessmentTemplateRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      assessmentTargetArn: Arn,
      assessmentTemplateName: AssessmentTemplateName,
      durationInSeconds: Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(180).annotate({
          expected: "a value greater than or equal to 180",
        }),
        Schema_isLessThanOrEqualTo(86400).annotate({
          expected: "a value less than or equal to 86400",
        }),
      ),
      rulesPackageArns: Schema_Array(Arn).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(50),
      ),
      userAttributesForFindings: Schema_optionalKey(
        Schema_Array(Attribute).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
    }),
);

export type CreateAssessmentTemplateRequest =
  typeof CreateAssessmentTemplateRequest.Type;

export const AssessmentTemplate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Arn,
    name: AssessmentTemplateName,
    assessmentTargetArn: Arn,
    durationInSeconds: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(180).annotate({
        expected: "a value greater than or equal to 180",
      }),
      Schema_isLessThanOrEqualTo(86400).annotate({
        expected: "a value less than or equal to 86400",
      }),
    ),
    rulesPackageArns: Schema_Array(Arn).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(50),
    ),
    userAttributesForFindings: Schema_Array(Attribute).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(10),
    ),
    lastAssessmentRunArn: Schema_optionalKey(Arn),
    assessmentRunCount: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
    ),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "AssessmentTemplate" }),
);

export type AssessmentTemplate = typeof AssessmentTemplate.Type;

export const FindingFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    agentIds: Schema_optionalKey(
      Schema_Array(AgentId).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(99),
      ),
    ),
    autoScalingGroups: Schema_optionalKey(
      Schema_Array(AutoScalingGroup).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(20),
      ),
    ),
    ruleNames: Schema_optionalKey(
      Schema_Array(RuleName).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(50),
      ),
    ),
    severities: Schema_optionalKey(
      Schema_Array(Severity).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(50),
      ),
    ),
    rulesPackageArns: Schema_optionalKey(
      Schema_Array(Arn).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    ),
    attributes: Schema_optionalKey(
      Schema_Array(Attribute).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(50),
      ),
    ),
    userAttributes: Schema_optionalKey(
      Schema_Array(Attribute).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(50),
      ),
    ),
    creationTimeRange: Schema_optionalKey(TimestampRange),
  }).annotate({ identifier: "FindingFilter" }),
);

export type FindingFilter = typeof FindingFilter.Type;

export const CreateResourceGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceGroupTags: Schema_Array(ResourceGroupTag).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(10),
    ),
  }),
);

export type CreateResourceGroupRequest = typeof CreateResourceGroupRequest.Type;

export const ResourceGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Arn,
    tags: Schema_Array(ResourceGroupTag).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(10),
    ),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "ResourceGroup" }),
);

export type ResourceGroup = typeof ResourceGroup.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      tags: Schema_Array(Tag).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(10),
      ),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const SetTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Arn,
    tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(10)),
    ),
  }),
);

export type SetTagsForResourceRequest = typeof SetTagsForResourceRequest.Type;

export const NetworkInterface = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    networkInterfaceId: Schema_optionalKey(Text),
    subnetId: Schema_optionalKey(Text),
    vpcId: Schema_optionalKey(Text),
    privateDnsName: Schema_optionalKey(Text),
    privateIpAddress: Schema_optionalKey(Text),
    privateIpAddresses: Schema_optionalKey(Schema_Array(PrivateIp)),
    publicDnsName: Schema_optionalKey(Text),
    publicIp: Schema_optionalKey(Text),
    ipv6Addresses: Schema_optionalKey(Schema_Array(Text)),
    securityGroups: Schema_optionalKey(Schema_Array(SecurityGroup)),
  }).annotate({ identifier: "NetworkInterface" }),
);

export type NetworkInterface = typeof NetworkInterface.Type;

export const GetTelemetryMetadataResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      telemetryMetadata: Schema_Array(TelemetryMetadata).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(5000),
      ),
    }),
);

export type GetTelemetryMetadataResponse =
  typeof GetTelemetryMetadataResponse.Type;

export const AssessmentRunAgent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    agentId: AgentId,
    assessmentRunArn: Arn,
    agentHealth: AgentHealth,
    agentHealthCode: AgentHealthCode,
    agentHealthDetails: Schema_optionalKey(Message),
    autoScalingGroup: Schema_optionalKey(AutoScalingGroup),
    telemetryMetadata: Schema_Array(TelemetryMetadata).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(5000),
    ),
  }).annotate({ identifier: "AssessmentRunAgent" }),
);

export type AssessmentRunAgent = typeof AssessmentRunAgent.Type;

export const ListAssessmentRunAgentsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      assessmentRunArn: Arn,
      filter: Schema_optionalKey(AgentFilter),
      nextToken: Schema_optionalKey(PaginationToken),
      maxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
    }),
);

export type ListAssessmentRunAgentsRequest =
  typeof ListAssessmentRunAgentsRequest.Type;

export const AgentsAlreadyRunningAssessmentException =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      message: ErrorMessage,
      agents: Schema_Array(AgentAlreadyRunningAssessment).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
      agentsTruncated: Schema_Boolean,
      canRetry: Schema_Boolean,
    }),
  );

export type AgentsAlreadyRunningAssessmentException =
  typeof AgentsAlreadyRunningAssessmentException.Type;

export const ListAssessmentTargetsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      filter: Schema_optionalKey(AssessmentTargetFilter),
      nextToken: Schema_optionalKey(PaginationToken),
      maxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
    }),
);

export type ListAssessmentTargetsRequest =
  typeof ListAssessmentTargetsRequest.Type;

export const ListAssessmentTemplatesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      assessmentTargetArns: Schema_optionalKey(
        Schema_Array(Arn).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
      ),
      filter: Schema_optionalKey(AssessmentTemplateFilter),
      nextToken: Schema_optionalKey(PaginationToken),
      maxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
    }),
);

export type ListAssessmentTemplatesRequest =
  typeof ListAssessmentTemplatesRequest.Type;

export const ListAssessmentRunsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    assessmentTemplateArns: Schema_optionalKey(
      Schema_Array(Arn).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    ),
    filter: Schema_optionalKey(AssessmentRunFilter),
    nextToken: Schema_optionalKey(PaginationToken),
    maxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }),
);

export type ListAssessmentRunsRequest = typeof ListAssessmentRunsRequest.Type;

export const PreviewAgentsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    agentPreviews: Schema_Array(AgentPreview).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(100),
    ),
    nextToken: Schema_optionalKey(PaginationToken),
  }),
);

export type PreviewAgentsResponse = typeof PreviewAgentsResponse.Type;

export const FailedItems = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, FailedItemDetails).check(
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(300)),
    ).annotate({
      identifier: "FailedItems",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type FailedItems = typeof FailedItems.Type;

export const AssessmentRun = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Arn,
    name: AssessmentRunName,
    assessmentTemplateArn: Arn,
    state: AssessmentRunState,
    durationInSeconds: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(180).annotate({
        expected: "a value greater than or equal to 180",
      }),
      Schema_isLessThanOrEqualTo(86400).annotate({
        expected: "a value less than or equal to 86400",
      }),
    ),
    rulesPackageArns: Schema_Array(Arn).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(50),
    ),
    userAttributesForFindings: Schema_Array(Attribute).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(10),
    ),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    startedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    completedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    stateChangedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    dataCollected: Schema_Boolean,
    stateChanges: Schema_Array(AssessmentRunStateChange).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(50),
    ),
    notifications: Schema_Array(AssessmentRunNotification).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(50),
    ),
    findingCounts: AssessmentRunFindingCounts,
  }).annotate({ identifier: "AssessmentRun" }),
);

export type AssessmentRun = typeof AssessmentRun.Type;

export const ExclusionPreview = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    title: Text,
    description: Text,
    recommendation: Text,
    scopes: Schema_Array(Scope).check(Schema_isMinLength(1)),
    attributes: Schema_optionalKey(
      Schema_Array(Attribute).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(50),
      ),
    ),
  }).annotate({ identifier: "ExclusionPreview" }),
);

export type ExclusionPreview = typeof ExclusionPreview.Type;

export const Exclusion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Arn,
    title: Text,
    description: Text,
    recommendation: Text,
    scopes: Schema_Array(Scope).check(Schema_isMinLength(1)),
    attributes: Schema_optionalKey(
      Schema_Array(Attribute).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(50),
      ),
    ),
  }).annotate({ identifier: "Exclusion" }),
);

export type Exclusion = typeof Exclusion.Type;

export const ListEventSubscriptionsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      subscriptions: Schema_Array(Subscription).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(50),
      ),
      nextToken: Schema_optionalKey(PaginationToken),
    }),
);

export type ListEventSubscriptionsResponse =
  typeof ListEventSubscriptionsResponse.Type;

export const ListFindingsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    assessmentRunArns: Schema_optionalKey(
      Schema_Array(Arn).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    ),
    filter: Schema_optionalKey(FindingFilter),
    nextToken: Schema_optionalKey(PaginationToken),
    maxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }),
);

export type ListFindingsRequest = typeof ListFindingsRequest.Type;

export const AssetAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    schemaVersion: Schema_Number.annotate({
      format: "int32",
      default: 0,
    }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    agentId: Schema_optionalKey(AgentId),
    autoScalingGroup: Schema_optionalKey(AutoScalingGroup),
    amiId: Schema_optionalKey(AmiId),
    hostname: Schema_optionalKey(Hostname),
    ipv4Addresses: Schema_optionalKey(
      Schema_Array(Ipv4Address).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(50),
      ),
    ),
    tags: Schema_optionalKey(Schema_Array(Tag)),
    networkInterfaces: Schema_optionalKey(Schema_Array(NetworkInterface)),
  }).annotate({ identifier: "AssetAttributes" }),
);

export type AssetAttributes = typeof AssetAttributes.Type;

export const ListAssessmentRunAgentsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      assessmentRunAgents: Schema_Array(AssessmentRunAgent).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(500),
      ),
      nextToken: Schema_optionalKey(PaginationToken),
    }),
);

export type ListAssessmentRunAgentsResponse =
  typeof ListAssessmentRunAgentsResponse.Type;

export const AddAttributesToFindingsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      failedItems: FailedItems,
    }),
);

export type AddAttributesToFindingsResponse =
  typeof AddAttributesToFindingsResponse.Type;

export const DescribeAssessmentTargetsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      assessmentTargets: Schema_Array(AssessmentTarget).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(10),
      ),
      failedItems: FailedItems,
    }),
  );

export type DescribeAssessmentTargetsResponse =
  typeof DescribeAssessmentTargetsResponse.Type;

export const DescribeAssessmentTemplatesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      assessmentTemplates: Schema_Array(AssessmentTemplate).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(10),
      ),
      failedItems: FailedItems,
    }),
  );

export type DescribeAssessmentTemplatesResponse =
  typeof DescribeAssessmentTemplatesResponse.Type;

export const DescribeResourceGroupsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      resourceGroups: Schema_Array(ResourceGroup).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(10),
      ),
      failedItems: FailedItems,
    }),
);

export type DescribeResourceGroupsResponse =
  typeof DescribeResourceGroupsResponse.Type;

export const DescribeRulesPackagesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      rulesPackages: Schema_Array(RulesPackage).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(10),
      ),
      failedItems: FailedItems,
    }),
);

export type DescribeRulesPackagesResponse =
  typeof DescribeRulesPackagesResponse.Type;

export const RemoveAttributesFromFindingsResponse =
  AddAttributesToFindingsResponse;

export type RemoveAttributesFromFindingsResponse =
  typeof RemoveAttributesFromFindingsResponse.Type;

export const DescribeAssessmentRunsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      assessmentRuns: Schema_Array(AssessmentRun).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(10),
      ),
      failedItems: FailedItems,
    }),
);

export type DescribeAssessmentRunsResponse =
  typeof DescribeAssessmentRunsResponse.Type;

export const GetExclusionsPreviewResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      previewStatus: PreviewStatus,
      exclusionPreviews: Schema_optionalKey(
        Schema_Array(ExclusionPreview).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
      nextToken: Schema_optionalKey(PaginationToken),
    }),
);

export type GetExclusionsPreviewResponse =
  typeof GetExclusionsPreviewResponse.Type;

export const ExclusionMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Exclusion).check(
    Schema_isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema_isMaxProperties(100).annotate({
      expected: "a value with at most 100 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(300)),
    ).annotate({
      identifier: "ExclusionMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ExclusionMap = typeof ExclusionMap.Type;

export const Finding = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Arn,
    schemaVersion: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    service: Schema_optionalKey(ServiceName),
    serviceAttributes: Schema_optionalKey(InspectorServiceAttributes),
    assetType: Schema_optionalKey(AssetType),
    assetAttributes: Schema_optionalKey(AssetAttributes),
    id: Schema_optionalKey(FindingId),
    title: Schema_optionalKey(Text),
    description: Schema_optionalKey(Text),
    recommendation: Schema_optionalKey(Text),
    severity: Schema_optionalKey(Severity),
    numericSeverity: Schema_optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(10).annotate({
          expected: "a value less than or equal to 10",
        }),
      ),
    ),
    confidence: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(10).annotate({
          expected: "a value less than or equal to 10",
        }),
      ),
    ),
    indicatorOfCompromise: Schema_optionalKey(Schema_Boolean),
    attributes: Schema_Array(Attribute).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(50),
    ),
    userAttributes: Schema_Array(Attribute).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(10),
    ),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "Finding" }),
);

export type Finding = typeof Finding.Type;

export const DescribeExclusionsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    exclusions: ExclusionMap,
    failedItems: FailedItems,
  }),
);

export type DescribeExclusionsResponse = typeof DescribeExclusionsResponse.Type;

export const DescribeFindingsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    findings: Schema_Array(Finding).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(100),
    ),
    failedItems: FailedItems,
  }),
);

export type DescribeFindingsResponse = typeof DescribeFindingsResponse.Type;
