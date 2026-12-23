// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  isGreaterThanOrEqualTo,
  isInt,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMaxProperties,
  isMinCodePoints,
  isMinLength,
  isMinProperties,
  isPattern,
  isPropertyNames,
  Json,
  Literal,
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
  isPattern(
    new globalThis.RegExp(
      "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9A-Za-z_-]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9.@\\-_]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9!@ \\(\\)\\.\\*\\?\\-]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^AWS|ThirdParty$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[\\w]+)*:codepipeline:.+:[0-9]{12}:.+$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9@\\-_]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9-]+$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^arn:aws(-[\\w]+)*:iam::[0-9]{12}:role\\/", "u"),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_-]+$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp(".*", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\-\\.]+$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]{12}|\\*$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_\\-]+$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9_]+$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[\\w]+)*:lambda:.+:[0-9]{12}:function:.+$",
      "u",
    ),
  ),
);

export const WebhookNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Json.annotate({ expected: "JSON value" })),
);

export type WebhookNotFoundException = typeof WebhookNotFoundException.Type;

export const ConditionNotOverridableException =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      message: optionalKey(Schema_String),
    }),
  );

export type ConditionNotOverridableException =
  typeof ConditionNotOverridableException.Type;

export const PutApprovalResultOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    approvedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type PutApprovalResultOutput = typeof PutApprovalResultOutput.Type;

export const UnableToRollbackStageException = ConditionNotOverridableException;

export type UnableToRollbackStageException =
  typeof UnableToRollbackStageException.Type;

export const JobId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern.annotate({ identifier: "JobId" })),
);

export type JobId = typeof JobId.Type;

export const Nonce = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(50).annotate({ identifier: "Nonce" }),
  ),
);

export type Nonce = typeof Nonce.Type;

export const JobStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Created"),
    Literal("Queued"),
    Literal("Dispatched"),
    Literal("InProgress"),
    Literal("TimedOut"),
    Literal("Succeeded"),
    Literal("Failed"),
  ]).annotate({ identifier: "JobStatus" }),
);

export type JobStatus = typeof JobStatus.Type;

export const Message = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(5000).annotate({ identifier: "Message" }),
  ),
);

export type Message = typeof Message.Type;

export const ThirdPartyJobId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(512).annotate({ identifier: "ThirdPartyJobId" }),
  ),
);

export type ThirdPartyJobId = typeof ThirdPartyJobId.Type;

export const ClientToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256).annotate({ identifier: "ClientToken" }),
  ),
);

export type ClientToken = typeof ClientToken.Type;

export const ActionCategory = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Source"),
    Literal("Build"),
    Literal("Deploy"),
    Literal("Test"),
    Literal("Invoke"),
    Literal("Approval"),
    Literal("Compute"),
  ]).annotate({ identifier: "ActionCategory" }),
);

export type ActionCategory = typeof ActionCategory.Type;

export const ActionProvider = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(35),
    schemaPattern_2.annotate({ identifier: "ActionProvider" }),
  ),
);

export type ActionProvider = typeof ActionProvider.Type;

export const Version = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(9),
    schemaPattern_2.annotate({ identifier: "Version" }),
  ),
);

export type Version = typeof Version.Type;

export const ArtifactDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    minimumCount: Schema_Number.annotate({ format: "int32", default: 0 }).check(
      isInt(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(5).annotate({
        expected: "a value less than or equal to 5",
      }),
    ),
    maximumCount: Schema_Number.annotate({ format: "int32", default: 0 }).check(
      isInt(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(5).annotate({
        expected: "a value less than or equal to 5",
      }),
    ),
  }).annotate({ identifier: "ArtifactDetails" }),
);

export type ArtifactDetails = typeof ArtifactDetails.Type;

export const PipelineName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(100),
    schemaPattern_3.annotate({ identifier: "PipelineName" }),
  ),
);

export type PipelineName = typeof PipelineName.Type;

export const WebhookName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(100),
    schemaPattern_3.annotate({ identifier: "WebhookName" }),
  ),
);

export type WebhookName = typeof WebhookName.Type;

export const StageName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(100),
    schemaPattern_3.annotate({ identifier: "StageName" }),
  ),
);

export type StageName = typeof StageName.Type;

export const StageTransitionType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Inbound"), Literal("Outbound")]).annotate({
    identifier: "StageTransitionType",
  }),
);

export type StageTransitionType = typeof StageTransitionType.Type;

export const DisabledReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(300),
    schemaPattern_4.annotate({ identifier: "DisabledReason" }),
  ),
);

export type DisabledReason = typeof DisabledReason.Type;

export const ActionTypeOwner = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_5.annotate({ identifier: "ActionTypeOwner" }),
  ),
);

export type ActionTypeOwner = typeof ActionTypeOwner.Type;

export const PipelineExecutionId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern.annotate({ identifier: "PipelineExecutionId" }),
  ),
);

export type PipelineExecutionId = typeof PipelineExecutionId.Type;

export const NextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048).annotate({ identifier: "NextToken" }),
  ),
);

export type NextToken = typeof NextToken.Type;

export const ActionOwner = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("AWS"), Literal("ThirdParty"), Literal("Custom")]).annotate({
    identifier: "ActionOwner",
  }),
);

export type ActionOwner = typeof ActionOwner.Type;

export const AWSRegionName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(4),
    isMaxCodePoints(30).annotate({ identifier: "AWSRegionName" }),
  ),
);

export type AWSRegionName = typeof AWSRegionName.Type;

export const RuleOwner = /* @__PURE__ */ initializeSchema(() =>
  Literal("AWS").annotate({ identifier: "RuleOwner" }),
);

export type RuleOwner = typeof RuleOwner.Type;

export const ResourceArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_6.annotate({ identifier: "ResourceArn" })),
);

export type ResourceArn = typeof ResourceArn.Type;

export const ConditionType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("BEFORE_ENTRY"), Literal("ON_SUCCESS")]).annotate({
    identifier: "ConditionType",
  }),
);

export type ConditionType = typeof ConditionType.Type;

export const ActionName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(100),
    schemaPattern_3.annotate({ identifier: "ActionName" }),
  ),
);

export type ActionName = typeof ActionName.Type;

export const ApprovalToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern.annotate({ identifier: "ApprovalToken" })),
);

export type ApprovalToken = typeof ApprovalToken.Type;

export const ContinuationToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048).annotate({ identifier: "ContinuationToken" }),
  ),
);

export type ContinuationToken = typeof ContinuationToken.Type;

export const OutputVariablesMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isPropertyNames(Schema_String.check(schemaPattern_7)).annotate({
      identifier: "OutputVariablesMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type OutputVariablesMap = typeof OutputVariablesMap.Type;

export const StageRetryMode = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("FAILED_ACTIONS"), Literal("ALL_ACTIONS")]).annotate({
    identifier: "StageRetryMode",
  }),
);

export type StageRetryMode = typeof StageRetryMode.Type;

export const ClientRequestToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_8.annotate({ identifier: "ClientRequestToken" }),
  ),
);

export type ClientRequestToken = typeof ClientRequestToken.Type;

export const StopPipelineExecutionReason = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(200).annotate({
        identifier: "StopPipelineExecutionReason",
      }),
    ),
);

export type StopPipelineExecutionReason =
  typeof StopPipelineExecutionReason.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const Url = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048).annotate({ identifier: "Url" }),
  ),
);

export type Url = typeof Url.Type;

export const UrlTemplate = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048).annotate({ identifier: "UrlTemplate" }),
  ),
);

export type UrlTemplate = typeof UrlTemplate.Type;

export const ActionConfigurationKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(50).annotate({ identifier: "ActionConfigurationKey" }),
  ),
);

export type ActionConfigurationKey = typeof ActionConfigurationKey.Type;

export const Description = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(160).annotate({ identifier: "Description" }),
  ),
);

export type Description = typeof Description.Type;

export const ActionConfigurationPropertyType = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("String"), Literal("Number"), Literal("Boolean")]).annotate({
      identifier: "ActionConfigurationPropertyType",
    }),
);

export type ActionConfigurationPropertyType =
  typeof ActionConfigurationPropertyType.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256).annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const RoleArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1024),
    schemaPattern_9.annotate({ identifier: "RoleArn" }),
  ),
);

export type RoleArn = typeof RoleArn.Type;

export const ExecutionMode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("QUEUED"),
    Literal("SUPERSEDED"),
    Literal("PARALLEL"),
  ]).annotate({ identifier: "ExecutionMode" }),
);

export type ExecutionMode = typeof ExecutionMode.Type;

export const PipelineType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("V1"), Literal("V2")]).annotate({
    identifier: "PipelineType",
  }),
);

export type PipelineType = typeof PipelineType.Type;

export const ActionTypeDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024).annotate({ identifier: "ActionTypeDescription" }),
  ),
);

export type ActionTypeDescription = typeof ActionTypeDescription.Type;

export const ActionTypeArtifactDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    minimumCount: Schema_Number.annotate({ format: "int32", default: 0 }).check(
      isInt(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(10).annotate({
        expected: "a value less than or equal to 10",
      }),
    ),
    maximumCount: Schema_Number.annotate({ format: "int32", default: 0 }).check(
      isInt(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(10).annotate({
        expected: "a value less than or equal to 10",
      }),
    ),
  }).annotate({ identifier: "ActionTypeArtifactDetails" }),
);

export type ActionTypeArtifactDetails = typeof ActionTypeArtifactDetails.Type;

export const AccountId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_10.annotate({ identifier: "AccountId" })),
);

export type AccountId = typeof AccountId.Type;

export const PipelineArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_6.annotate({ identifier: "PipelineArn" })),
);

export type PipelineArn = typeof PipelineArn.Type;

export const PipelineExecutionStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Cancelled"),
    Literal("InProgress"),
    Literal("Stopped"),
    Literal("Stopping"),
    Literal("Succeeded"),
    Literal("Superseded"),
    Literal("Failed"),
  ]).annotate({ identifier: "PipelineExecutionStatus" }),
);

export type PipelineExecutionStatus = typeof PipelineExecutionStatus.Type;

export const ResolvedPipelineVariable = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(Schema_String),
    resolvedValue: optionalKey(Schema_String),
  }).annotate({ identifier: "ResolvedPipelineVariable" }),
);

export type ResolvedPipelineVariable = typeof ResolvedPipelineVariable.Type;

export const ExecutionType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("STANDARD"), Literal("ROLLBACK")]).annotate({
    identifier: "ExecutionType",
  }),
);

export type ExecutionType = typeof ExecutionType.Type;

export const ActionExecutionStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("InProgress"),
    Literal("Abandoned"),
    Literal("Succeeded"),
    Literal("Failed"),
  ]).annotate({ identifier: "ActionExecutionStatus" }),
);

export type ActionExecutionStatus = typeof ActionExecutionStatus.Type;

export const TargetFilterName = /* @__PURE__ */ initializeSchema(() =>
  Literal("TARGET_STATUS").annotate({ identifier: "TargetFilterName" }),
);

export type TargetFilterName = typeof TargetFilterName.Type;

export const TargetFilterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1).annotate({ identifier: "TargetFilterValue" }),
  ),
);

export type TargetFilterValue = typeof TargetFilterValue.Type;

export const RuleExecutionId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(200).annotate({ identifier: "RuleExecutionId" }),
  ),
);

export type RuleExecutionId = typeof RuleExecutionId.Type;

export const RuleName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(100),
    schemaPattern_3.annotate({ identifier: "RuleName" }),
  ),
);

export type RuleName = typeof RuleName.Type;

export const RuleExecutionStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("InProgress"),
    Literal("Abandoned"),
    Literal("Succeeded"),
    Literal("Failed"),
  ]).annotate({ identifier: "RuleExecutionStatus" }),
);

export type RuleExecutionStatus = typeof RuleExecutionStatus.Type;

export const WebhookUrl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1000).annotate({ identifier: "WebhookUrl" }),
  ),
);

export type WebhookUrl = typeof WebhookUrl.Type;

export const ActionConfigurationQueryableValue =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(50),
      schemaPattern_11.annotate({
        identifier: "ActionConfigurationQueryableValue",
      }),
    ),
  );

export type ActionConfigurationQueryableValue =
  typeof ActionConfigurationQueryableValue.Type;

export const ClientId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern.annotate({ identifier: "ClientId" })),
);

export type ClientId = typeof ClientId.Type;

export const Revision = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1500).annotate({ identifier: "Revision" }),
  ),
);

export type Revision = typeof Revision.Type;

export const RevisionChangeIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(100).annotate({ identifier: "RevisionChangeIdentifier" }),
  ),
);

export type RevisionChangeIdentifier = typeof RevisionChangeIdentifier.Type;

export const ApprovalSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(512).annotate({ identifier: "ApprovalSummary" }),
  ),
);

export type ApprovalSummary = typeof ApprovalSummary.Type;

export const ApprovalStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Approved"), Literal("Rejected")]).annotate({
    identifier: "ApprovalStatus",
  }),
);

export type ApprovalStatus = typeof ApprovalStatus.Type;

export const FailureType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("JobFailed"),
    Literal("ConfigurationError"),
    Literal("PermissionError"),
    Literal("RevisionOutOfSync"),
    Literal("RevisionUnavailable"),
    Literal("SystemUnavailable"),
  ]).annotate({ identifier: "FailureType" }),
);

export type FailureType = typeof FailureType.Type;

export const ExecutionId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1500).annotate({ identifier: "ExecutionId" }),
  ),
);

export type ExecutionId = typeof ExecutionId.Type;

export const RevisionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048).annotate({ identifier: "RevisionSummary" }),
  ),
);

export type RevisionSummary = typeof RevisionSummary.Type;

export const ExecutionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048).annotate({ identifier: "ExecutionSummary" }),
  ),
);

export type ExecutionSummary = typeof ExecutionSummary.Type;

export const WebhookAuthenticationType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("GITHUB_HMAC"),
    Literal("IP"),
    Literal("UNAUTHENTICATED"),
  ]).annotate({ identifier: "WebhookAuthenticationType" }),
);

export type WebhookAuthenticationType = typeof WebhookAuthenticationType.Type;

export const PipelineVariableName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_7.annotate({ identifier: "PipelineVariableName" }),
  ),
);

export type PipelineVariableName = typeof PipelineVariableName.Type;

export const PipelineVariableValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1000),
    schemaPattern_12.annotate({ identifier: "PipelineVariableValue" }),
  ),
);

export type PipelineVariableValue = typeof PipelineVariableValue.Type;

export const SourceRevisionType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("COMMIT_ID"),
    Literal("IMAGE_DIGEST"),
    Literal("S3_OBJECT_VERSION_ID"),
    Literal("S3_OBJECT_KEY"),
  ]).annotate({ identifier: "SourceRevisionType" }),
);

export type SourceRevisionType = typeof SourceRevisionType.Type;

export const ArtifactStoreType = /* @__PURE__ */ initializeSchema(() =>
  Literal("S3").annotate({ identifier: "ArtifactStoreType" }),
);

export type ArtifactStoreType = typeof ArtifactStoreType.Type;

export const ArtifactStoreLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(3),
    isMaxCodePoints(63),
    schemaPattern_13.annotate({ identifier: "ArtifactStoreLocation" }),
  ),
);

export type ArtifactStoreLocation = typeof ArtifactStoreLocation.Type;

export const PipelineVariableDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(200),
      schemaPattern_12.annotate({ identifier: "PipelineVariableDescription" }),
    ),
);

export type PipelineVariableDescription =
  typeof PipelineVariableDescription.Type;

export const PipelineTriggerProviderType = /* @__PURE__ */ initializeSchema(
  () =>
    Literal("CodeStarSourceConnection").annotate({
      identifier: "PipelineTriggerProviderType",
    }),
);

export type PipelineTriggerProviderType =
  typeof PipelineTriggerProviderType.Type;

export const ExecutorType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("JobWorker"), Literal("Lambda")]).annotate({
    identifier: "ExecutorType",
  }),
);

export type ExecutorType = typeof ExecutorType.Type;

export const PolicyStatementsTemplate = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048).annotate({ identifier: "PolicyStatementsTemplate" }),
  ),
);

export type PolicyStatementsTemplate = typeof PolicyStatementsTemplate.Type;

export const AllowedAccount = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_14.annotate({ identifier: "AllowedAccount" }),
  ),
);

export type AllowedAccount = typeof AllowedAccount.Type;

export const PropertyDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(250).annotate({ identifier: "PropertyDescription" }),
  ),
);

export type PropertyDescription = typeof PropertyDescription.Type;

export const AWSSessionCredentials = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accessKeyId: Schema_String.annotate({ format: "password" }),
    secretAccessKey: Schema_String.annotate({ format: "password" }),
    sessionToken: Schema_String.annotate({ format: "password" }),
  }).annotate({ identifier: "AWSSessionCredentials", format: "password" }),
);

export type AWSSessionCredentials = typeof AWSSessionCredentials.Type;

export const ArtifactName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(100),
    schemaPattern_15.annotate({ identifier: "ArtifactName" }),
  ),
);

export type ArtifactName = typeof ArtifactName.Type;

export const TriggerType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CreatePipeline"),
    Literal("StartPipelineExecution"),
    Literal("PollForSourceChanges"),
    Literal("Webhook"),
    Literal("CloudWatchEvent"),
    Literal("PutActionRevision"),
    Literal("WebhookV2"),
    Literal("ManualRollback"),
    Literal("AutomatedRollback"),
  ]).annotate({ identifier: "TriggerType" }),
);

export type TriggerType = typeof TriggerType.Type;

export const TriggerDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1024).annotate({ identifier: "TriggerDetail" }),
  ),
);

export type TriggerDetail = typeof TriggerDetail.Type;

export const StageExecutionStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Cancelled"),
    Literal("InProgress"),
    Literal("Failed"),
    Literal("Stopped"),
    Literal("Stopping"),
    Literal("Succeeded"),
    Literal("Skipped"),
  ]).annotate({ identifier: "StageExecutionStatus" }),
);

export type StageExecutionStatus = typeof StageExecutionStatus.Type;

export const RetryTrigger = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("AutomatedStageRetry"), Literal("ManualStageRetry")]).annotate(
    { identifier: "RetryTrigger" },
  ),
);

export type RetryTrigger = typeof RetryTrigger.Type;

export const StartTimeRange = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Latest"), Literal("All")]).annotate({
    identifier: "StartTimeRange",
  }),
);

export type StartTimeRange = typeof StartTimeRange.Type;

export const ResolvedActionConfigurationMap = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, Schema_String).check(
      isPropertyNames(Schema_String).annotate({
        identifier: "ResolvedActionConfigurationMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type ResolvedActionConfigurationMap =
  typeof ResolvedActionConfigurationMap.Type;

export const ActionNamespace = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(100),
    schemaPattern_7.annotate({ identifier: "ActionNamespace" }),
  ),
);

export type ActionNamespace = typeof ActionNamespace.Type;

export const DeployTargetEventContext = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ssmCommandId: optionalKey(Schema_String),
    message: optionalKey(Schema_String),
  }).annotate({ identifier: "DeployTargetEventContext" }),
);

export type DeployTargetEventContext = typeof DeployTargetEventContext.Type;

export const ResolvedRuleConfigurationMap = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, Schema_String).check(
      isPropertyNames(Schema_String).annotate({
        identifier: "ResolvedRuleConfigurationMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type ResolvedRuleConfigurationMap =
  typeof ResolvedRuleConfigurationMap.Type;

export const RuleCategory = /* @__PURE__ */ initializeSchema(() =>
  Literal("Rule").annotate({ identifier: "RuleCategory" }),
);

export type RuleCategory = typeof RuleCategory.Type;

export const RuleProvider = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(35),
    schemaPattern_2.annotate({ identifier: "RuleProvider" }),
  ),
);

export type RuleProvider = typeof RuleProvider.Type;

export const RuleConfigurationKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(50).annotate({ identifier: "RuleConfigurationKey" }),
  ),
);

export type RuleConfigurationKey = typeof RuleConfigurationKey.Type;

export const RuleConfigurationPropertyType = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("String"), Literal("Number"), Literal("Boolean")]).annotate({
      identifier: "RuleConfigurationPropertyType",
    }),
);

export type RuleConfigurationPropertyType =
  typeof RuleConfigurationPropertyType.Type;

export const JsonPath = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(150).annotate({ identifier: "JsonPath" }),
  ),
);

export type JsonPath = typeof JsonPath.Type;

export const MatchEquals = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(150).annotate({ identifier: "MatchEquals" }),
  ),
);

export type MatchEquals = typeof MatchEquals.Type;

export const WebhookAuthConfigurationAllowedIPRange =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(100).annotate({
        identifier: "WebhookAuthConfigurationAllowedIPRange",
      }),
    ),
  );

export type WebhookAuthConfigurationAllowedIPRange =
  typeof WebhookAuthConfigurationAllowedIPRange.Type;

export const WebhookAuthConfigurationSecretToken =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(100).annotate({
        identifier: "WebhookAuthConfigurationSecretToken",
      }),
    ),
  );

export type WebhookAuthConfigurationSecretToken =
  typeof WebhookAuthConfigurationSecretToken.Type;

export const EncryptionKeyId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(400).annotate({ identifier: "EncryptionKeyId" }),
  ),
);

export type EncryptionKeyId = typeof EncryptionKeyId.Type;

export const EncryptionKeyType = /* @__PURE__ */ initializeSchema(() =>
  Literal("KMS").annotate({ identifier: "EncryptionKeyType" }),
);

export type EncryptionKeyType = typeof EncryptionKeyType.Type;

export const BlockerName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(100).annotate({ identifier: "BlockerName" }),
  ),
);

export type BlockerName = typeof BlockerName.Type;

export const BlockerType = /* @__PURE__ */ initializeSchema(() =>
  Literal("Schedule").annotate({ identifier: "BlockerType" }),
);

export type BlockerType = typeof BlockerType.Type;

export const Command = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1000).annotate({ identifier: "Command" }),
  ),
);

export type Command = typeof Command.Type;

export const OutputVariable = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "OutputVariable" }),
  ),
);

export type OutputVariable = typeof OutputVariable.Type;

export const Result = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ROLLBACK"),
    Literal("FAIL"),
    Literal("RETRY"),
    Literal("SKIP"),
  ]).annotate({ identifier: "Result" }),
);

export type Result = typeof Result.Type;

export const LogStreamARN = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(250).annotate({ identifier: "LogStreamARN" }),
  ),
);

export type LogStreamARN = typeof LogStreamARN.Type;

export const ConditionExecutionStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("InProgress"),
    Literal("Failed"),
    Literal("Errored"),
    Literal("Succeeded"),
    Literal("Cancelled"),
    Literal("Abandoned"),
    Literal("Overridden"),
  ]).annotate({ identifier: "ConditionExecutionStatus" }),
);

export type ConditionExecutionStatus = typeof ConditionExecutionStatus.Type;

export const ActionConfigurationValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1000).annotate({ identifier: "ActionConfigurationValue" }),
  ),
);

export type ActionConfigurationValue = typeof ActionConfigurationValue.Type;

export const RuleConfigurationValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(10000).annotate({ identifier: "RuleConfigurationValue" }),
  ),
);

export type RuleConfigurationValue = typeof RuleConfigurationValue.Type;

export const FilePath = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "FilePath" }),
  ),
);

export type FilePath = typeof FilePath.Type;

export const EnvironmentVariableName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_16.annotate({ identifier: "EnvironmentVariableName" }),
  ),
);

export type EnvironmentVariableName = typeof EnvironmentVariableName.Type;

export const EnvironmentVariableValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2000),
    schemaPattern_12.annotate({ identifier: "EnvironmentVariableValue" }),
  ),
);

export type EnvironmentVariableValue = typeof EnvironmentVariableValue.Type;

export const EnvironmentVariableType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("PLAINTEXT"), Literal("SECRETS_MANAGER")]).annotate({
    identifier: "EnvironmentVariableType",
  }),
);

export type EnvironmentVariableType = typeof EnvironmentVariableType.Type;

export const GitPullRequestEventType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("OPEN"), Literal("UPDATED"), Literal("CLOSED")]).annotate({
    identifier: "GitPullRequestEventType",
  }),
);

export type GitPullRequestEventType = typeof GitPullRequestEventType.Type;

export const LambdaFunctionArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(140),
    schemaPattern_17.annotate({ identifier: "LambdaFunctionArn" }),
  ),
);

export type LambdaFunctionArn = typeof LambdaFunctionArn.Type;

export const ServicePrincipal = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "ServicePrincipal" }),
  ),
);

export type ServicePrincipal = typeof ServicePrincipal.Type;

export const ArtifactLocationType = /* @__PURE__ */ initializeSchema(() =>
  Literal("S3").annotate({ identifier: "ArtifactLocationType" }),
);

export type ArtifactLocationType = typeof ArtifactLocationType.Type;

export const S3ArtifactLocation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bucketName: Schema_String,
    objectKey: Schema_String,
  }).annotate({ identifier: "S3ArtifactLocation" }),
);

export type S3ArtifactLocation = typeof S3ArtifactLocation.Type;

export const S3Bucket = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(3),
    isMaxCodePoints(63).annotate({ identifier: "S3Bucket" }),
  ),
);

export type S3Bucket = typeof S3Bucket.Type;

export const S3Key = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(100).annotate({ identifier: "S3Key" }),
  ),
);

export type S3Key = typeof S3Key.Type;

export const GitTagNamePattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255).annotate({ identifier: "GitTagNamePattern" }),
  ),
);

export type GitTagNamePattern = typeof GitTagNamePattern.Type;

export const GitBranchNamePattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_12.annotate({ identifier: "GitBranchNamePattern" }),
  ),
);

export type GitBranchNamePattern = typeof GitBranchNamePattern.Type;

export const GitFilePathPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_12.annotate({ identifier: "GitFilePathPattern" }),
  ),
);

export type GitFilePathPattern = typeof GitFilePathPattern.Type;

export const RuleExecutionToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(200),
    schemaPattern_13.annotate({ identifier: "RuleExecutionToken" }),
  ),
);

export type RuleExecutionToken = typeof RuleExecutionToken.Type;

export const GetJobDetailsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    jobId: JobId,
  }),
);

export type GetJobDetailsInput = typeof GetJobDetailsInput.Type;

export const AcknowledgeJobInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    jobId: JobId,
    nonce: Nonce,
  }),
);

export type AcknowledgeJobInput = typeof AcknowledgeJobInput.Type;

export const AcknowledgeJobOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: optionalKey(JobStatus),
  }),
);

export type AcknowledgeJobOutput = typeof AcknowledgeJobOutput.Type;

export const AcknowledgeThirdPartyJobOutput = AcknowledgeJobOutput;

export type AcknowledgeThirdPartyJobOutput =
  typeof AcknowledgeThirdPartyJobOutput.Type;

export const InvalidNonceException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(Message),
  }),
);

export type InvalidNonceException = typeof InvalidNonceException.Type;

export const JobNotFoundException = InvalidNonceException;

export type JobNotFoundException = typeof JobNotFoundException.Type;

export const ValidationException = InvalidNonceException;

export type ValidationException = typeof ValidationException.Type;

export const InvalidClientTokenException = InvalidNonceException;

export type InvalidClientTokenException =
  typeof InvalidClientTokenException.Type;

export const ConcurrentModificationException = InvalidNonceException;

export type ConcurrentModificationException =
  typeof ConcurrentModificationException.Type;

export const InvalidTagsException = InvalidNonceException;

export type InvalidTagsException = typeof InvalidTagsException.Type;

export const LimitExceededException = InvalidNonceException;

export type LimitExceededException = typeof LimitExceededException.Type;

export const TooManyTagsException = InvalidNonceException;

export type TooManyTagsException = typeof TooManyTagsException.Type;

export const InvalidActionDeclarationException = InvalidNonceException;

export type InvalidActionDeclarationException =
  typeof InvalidActionDeclarationException.Type;

export const InvalidBlockerDeclarationException = InvalidNonceException;

export type InvalidBlockerDeclarationException =
  typeof InvalidBlockerDeclarationException.Type;

export const InvalidStageDeclarationException = InvalidNonceException;

export type InvalidStageDeclarationException =
  typeof InvalidStageDeclarationException.Type;

export const InvalidStructureException = InvalidNonceException;

export type InvalidStructureException = typeof InvalidStructureException.Type;

export const PipelineNameInUseException = InvalidNonceException;

export type PipelineNameInUseException = typeof PipelineNameInUseException.Type;

export const PipelineNotFoundException = InvalidNonceException;

export type PipelineNotFoundException = typeof PipelineNotFoundException.Type;

export const StageNotFoundException = InvalidNonceException;

export type StageNotFoundException = typeof StageNotFoundException.Type;

export const ActionTypeNotFoundException = InvalidNonceException;

export type ActionTypeNotFoundException =
  typeof ActionTypeNotFoundException.Type;

export const PipelineVersionNotFoundException = InvalidNonceException;

export type PipelineVersionNotFoundException =
  typeof PipelineVersionNotFoundException.Type;

export const PipelineExecutionNotFoundException = InvalidNonceException;

export type PipelineExecutionNotFoundException =
  typeof PipelineExecutionNotFoundException.Type;

export const InvalidJobException = InvalidNonceException;

export type InvalidJobException = typeof InvalidJobException.Type;

export const InvalidNextTokenException = InvalidNonceException;

export type InvalidNextTokenException = typeof InvalidNextTokenException.Type;

export const ActionExecutionNotFoundException = InvalidNonceException;

export type ActionExecutionNotFoundException =
  typeof ActionExecutionNotFoundException.Type;

export const InvalidArnException = InvalidNonceException;

export type InvalidArnException = typeof InvalidArnException.Type;

export const ResourceNotFoundException = InvalidNonceException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ConcurrentPipelineExecutionsLimitExceededException =
  InvalidNonceException;

export type ConcurrentPipelineExecutionsLimitExceededException =
  typeof ConcurrentPipelineExecutionsLimitExceededException.Type;

export const NotLatestPipelineExecutionException = InvalidNonceException;

export type NotLatestPipelineExecutionException =
  typeof NotLatestPipelineExecutionException.Type;

export const ConflictException = InvalidNonceException;

export type ConflictException = typeof ConflictException.Type;

export const ActionNotFoundException = InvalidNonceException;

export type ActionNotFoundException = typeof ActionNotFoundException.Type;

export const ApprovalAlreadyCompletedException = InvalidNonceException;

export type ApprovalAlreadyCompletedException =
  typeof ApprovalAlreadyCompletedException.Type;

export const InvalidApprovalTokenException = InvalidNonceException;

export type InvalidApprovalTokenException =
  typeof InvalidApprovalTokenException.Type;

export const InvalidJobStateException = InvalidNonceException;

export type InvalidJobStateException = typeof InvalidJobStateException.Type;

export const OutputVariablesSizeExceededException = InvalidNonceException;

export type OutputVariablesSizeExceededException =
  typeof OutputVariablesSizeExceededException.Type;

export const InvalidWebhookAuthenticationParametersException =
  InvalidNonceException;

export type InvalidWebhookAuthenticationParametersException =
  typeof InvalidWebhookAuthenticationParametersException.Type;

export const InvalidWebhookFilterPatternException = InvalidNonceException;

export type InvalidWebhookFilterPatternException =
  typeof InvalidWebhookFilterPatternException.Type;

export const StageNotRetryableException = InvalidNonceException;

export type StageNotRetryableException = typeof StageNotRetryableException.Type;

export const PipelineExecutionOutdatedException = InvalidNonceException;

export type PipelineExecutionOutdatedException =
  typeof PipelineExecutionOutdatedException.Type;

export const DuplicatedStopRequestException = InvalidNonceException;

export type DuplicatedStopRequestException =
  typeof DuplicatedStopRequestException.Type;

export const PipelineExecutionNotStoppableException = InvalidNonceException;

export type PipelineExecutionNotStoppableException =
  typeof PipelineExecutionNotStoppableException.Type;

export const RequestFailedException = InvalidNonceException;

export type RequestFailedException = typeof RequestFailedException.Type;

export const ErrorDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    code: optionalKey(Schema_String),
    message: optionalKey(Message),
  }).annotate({ identifier: "ErrorDetails" }),
);

export type ErrorDetails = typeof ErrorDetails.Type;

export const AcknowledgeThirdPartyJobInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      jobId: ThirdPartyJobId,
      nonce: Nonce,
      clientToken: ClientToken,
    }),
);

export type AcknowledgeThirdPartyJobInput =
  typeof AcknowledgeThirdPartyJobInput.Type;

export const GetThirdPartyJobDetailsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      jobId: ThirdPartyJobId,
      clientToken: ClientToken,
    }),
);

export type GetThirdPartyJobDetailsInput =
  typeof GetThirdPartyJobDetailsInput.Type;

export const DeleteCustomActionTypeInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      category: ActionCategory,
      provider: ActionProvider,
      version: Version,
    }),
);

export type DeleteCustomActionTypeInput =
  typeof DeleteCustomActionTypeInput.Type;

export const DeletePipelineInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: PipelineName,
  }),
);

export type DeletePipelineInput = typeof DeletePipelineInput.Type;

export const GetPipelineInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: PipelineName,
    version: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
  }),
);

export type GetPipelineInput = typeof GetPipelineInput.Type;

export const GetPipelineStateInput = DeletePipelineInput;

export type GetPipelineStateInput = typeof GetPipelineStateInput.Type;

export const DeleteWebhookInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: WebhookName,
  }),
);

export type DeleteWebhookInput = typeof DeleteWebhookInput.Type;

export const DeregisterWebhookWithThirdPartyInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      webhookName: optionalKey(WebhookName),
    }),
  );

export type DeregisterWebhookWithThirdPartyInput =
  typeof DeregisterWebhookWithThirdPartyInput.Type;

export const RegisterWebhookWithThirdPartyInput =
  DeregisterWebhookWithThirdPartyInput;

export type RegisterWebhookWithThirdPartyInput =
  typeof RegisterWebhookWithThirdPartyInput.Type;

export const SucceededInStageFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    stageName: optionalKey(StageName),
  }).annotate({ identifier: "SucceededInStageFilter" }),
);

export type SucceededInStageFilter = typeof SucceededInStageFilter.Type;

export const StageContext = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(StageName),
  }).annotate({ identifier: "StageContext" }),
);

export type StageContext = typeof StageContext.Type;

export const EnableStageTransitionInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    pipelineName: PipelineName,
    stageName: StageName,
    transitionType: StageTransitionType,
  }),
);

export type EnableStageTransitionInput = typeof EnableStageTransitionInput.Type;

export const DisableStageTransitionInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      pipelineName: PipelineName,
      stageName: StageName,
      transitionType: StageTransitionType,
      reason: DisabledReason,
    }),
);

export type DisableStageTransitionInput =
  typeof DisableStageTransitionInput.Type;

export const TransitionState = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    enabled: optionalKey(Schema_Boolean.annotate({ default: false })),
    lastChangedBy: optionalKey(Schema_String),
    lastChangedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    disabledReason: optionalKey(DisabledReason),
  }).annotate({ identifier: "TransitionState" }),
);

export type TransitionState = typeof TransitionState.Type;

export const GetActionTypeInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    category: ActionCategory,
    owner: ActionTypeOwner,
    provider: ActionProvider,
    version: Version,
  }),
);

export type GetActionTypeInput = typeof GetActionTypeInput.Type;

export const ActionTypeIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    category: ActionCategory,
    owner: ActionTypeOwner,
    provider: ActionProvider,
    version: Version,
  }).annotate({ identifier: "ActionTypeIdentifier" }),
);

export type ActionTypeIdentifier = typeof ActionTypeIdentifier.Type;

export const GetPipelineExecutionInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    pipelineName: PipelineName,
    pipelineExecutionId: PipelineExecutionId,
  }),
);

export type GetPipelineExecutionInput = typeof GetPipelineExecutionInput.Type;

export const PutActionRevisionOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    newRevision: optionalKey(Schema_Boolean.annotate({ default: false })),
    pipelineExecutionId: optionalKey(PipelineExecutionId),
  }),
);

export type PutActionRevisionOutput = typeof PutActionRevisionOutput.Type;

export const RetryStageExecutionOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    pipelineExecutionId: optionalKey(PipelineExecutionId),
  }),
);

export type RetryStageExecutionOutput = typeof RetryStageExecutionOutput.Type;

export const RollbackStageInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    pipelineName: PipelineName,
    stageName: StageName,
    targetPipelineExecutionId: PipelineExecutionId,
  }),
);

export type RollbackStageInput = typeof RollbackStageInput.Type;

export const RollbackStageOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    pipelineExecutionId: PipelineExecutionId,
  }),
);

export type RollbackStageOutput = typeof RollbackStageOutput.Type;

export const StartPipelineExecutionOutput = RetryStageExecutionOutput;

export type StartPipelineExecutionOutput =
  typeof StartPipelineExecutionOutput.Type;

export const StopPipelineExecutionOutput = RetryStageExecutionOutput;

export type StopPipelineExecutionOutput =
  typeof StopPipelineExecutionOutput.Type;

export const PipelineRollbackMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    rollbackTargetPipelineExecutionId: optionalKey(PipelineExecutionId),
  }).annotate({ identifier: "PipelineRollbackMetadata" }),
);

export type PipelineRollbackMetadata = typeof PipelineRollbackMetadata.Type;

export const ListPipelinesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nextToken: optionalKey(NextToken),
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
  }),
);

export type ListPipelinesInput = typeof ListPipelinesInput.Type;

export const ListWebhooksInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(NextToken),
    MaxResults: optionalKey(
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
  }),
);

export type ListWebhooksInput = typeof ListWebhooksInput.Type;

export const ActionTypeId = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    category: ActionCategory,
    owner: ActionOwner,
    provider: ActionProvider,
    version: Version,
  }).annotate({ identifier: "ActionTypeId" }),
);

export type ActionTypeId = typeof ActionTypeId.Type;

export const ListActionTypesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    actionOwnerFilter: optionalKey(ActionOwner),
    nextToken: optionalKey(NextToken),
    regionFilter: optionalKey(AWSRegionName),
  }),
);

export type ListActionTypesInput = typeof ListActionTypesInput.Type;

export const ListRuleTypesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ruleOwnerFilter: optionalKey(RuleOwner),
    regionFilter: optionalKey(AWSRegionName),
  }),
);

export type ListRuleTypesInput = typeof ListRuleTypesInput.Type;

export const ListTagsForResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: ResourceArn,
    nextToken: optionalKey(NextToken),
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
  }),
);

export type ListTagsForResourceInput = typeof ListTagsForResourceInput.Type;

export const OverrideStageConditionInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      pipelineName: PipelineName,
      stageName: StageName,
      pipelineExecutionId: PipelineExecutionId,
      conditionType: ConditionType,
    }),
);

export type OverrideStageConditionInput =
  typeof OverrideStageConditionInput.Type;

export const ActionContext = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(ActionName),
    actionExecutionId: optionalKey(Schema_String),
  }).annotate({ identifier: "ActionContext" }),
);

export type ActionContext = typeof ActionContext.Type;

export const RetryStageExecutionInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    pipelineName: PipelineName,
    stageName: StageName,
    pipelineExecutionId: PipelineExecutionId,
    retryMode: StageRetryMode,
  }),
);

export type RetryStageExecutionInput = typeof RetryStageExecutionInput.Type;

export const RetryConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    retryMode: optionalKey(StageRetryMode),
  }).annotate({ identifier: "RetryConfiguration" }),
);

export type RetryConfiguration = typeof RetryConfiguration.Type;

export const StopPipelineExecutionInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    pipelineName: PipelineName,
    pipelineExecutionId: PipelineExecutionId,
    abandon: optionalKey(Schema_Boolean.annotate({ default: false })),
    reason: optionalKey(StopPipelineExecutionReason),
  }),
);

export type StopPipelineExecutionInput = typeof StopPipelineExecutionInput.Type;

export const StopExecutionTrigger = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    reason: optionalKey(StopPipelineExecutionReason),
  }).annotate({ identifier: "StopExecutionTrigger" }),
);

export type StopExecutionTrigger = typeof StopExecutionTrigger.Type;

export const UntagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: ResourceArn,
    tagKeys: Schema_Array(TagKey),
  }),
);

export type UntagResourceInput = typeof UntagResourceInput.Type;

export const ActionTypeSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    thirdPartyConfigurationUrl: optionalKey(Url),
    entityUrlTemplate: optionalKey(UrlTemplate),
    executionUrlTemplate: optionalKey(UrlTemplate),
    revisionUrlTemplate: optionalKey(UrlTemplate),
  }).annotate({ identifier: "ActionTypeSettings" }),
);

export type ActionTypeSettings = typeof ActionTypeSettings.Type;

export const ActionTypeUrls = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    configurationUrl: optionalKey(Url),
    entityUrlTemplate: optionalKey(UrlTemplate),
    executionUrlTemplate: optionalKey(UrlTemplate),
    revisionUrlTemplate: optionalKey(UrlTemplate),
  }).annotate({ identifier: "ActionTypeUrls" }),
);

export type ActionTypeUrls = typeof ActionTypeUrls.Type;

export const RuleTypeSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    thirdPartyConfigurationUrl: optionalKey(Url),
    entityUrlTemplate: optionalKey(UrlTemplate),
    executionUrlTemplate: optionalKey(UrlTemplate),
    revisionUrlTemplate: optionalKey(UrlTemplate),
  }).annotate({ identifier: "RuleTypeSettings" }),
);

export type RuleTypeSettings = typeof RuleTypeSettings.Type;

export const ActionConfigurationProperty = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      name: ActionConfigurationKey,
      required: Schema_Boolean.annotate({ default: false }),
      key: Schema_Boolean.annotate({ default: false }),
      secret: Schema_Boolean.annotate({ default: false }),
      queryable: optionalKey(Schema_Boolean.annotate({ default: false })),
      description: optionalKey(Description),
      type: optionalKey(ActionConfigurationPropertyType),
    }).annotate({ identifier: "ActionConfigurationProperty" }),
);

export type ActionConfigurationProperty =
  typeof ActionConfigurationProperty.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: TagKey,
    value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const PipelineSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(PipelineName),
    version: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    pipelineType: optionalKey(PipelineType),
    executionMode: optionalKey(ExecutionMode),
    created: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    updated: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "PipelineSummary" }),
);

export type PipelineSummary = typeof PipelineSummary.Type;

export const PipelineMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    pipelineArn: optionalKey(PipelineArn),
    created: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    updated: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    pollingDisabledAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "PipelineMetadata" }),
);

export type PipelineMetadata = typeof PipelineMetadata.Type;

export const TargetFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(TargetFilterName),
    values: optionalKey(Schema_Array(TargetFilterValue)),
  }).annotate({ identifier: "TargetFilter" }),
);

export type TargetFilter = typeof TargetFilter.Type;

export const QueryParamMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, ActionConfigurationQueryableValue).check(
    isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    isMaxProperties(1).annotate({ expected: "a value with at most 1 entry" }),
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(50)),
    ).annotate({
      identifier: "QueryParamMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type QueryParamMap = typeof QueryParamMap.Type;

export const ThirdPartyJob = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clientId: optionalKey(ClientId),
    jobId: optionalKey(JobId),
  }).annotate({ identifier: "ThirdPartyJob" }),
);

export type ThirdPartyJob = typeof ThirdPartyJob.Type;

export const ActionRevision = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    revisionId: Revision,
    revisionChangeId: RevisionChangeIdentifier,
    created: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "ActionRevision" }),
);

export type ActionRevision = typeof ActionRevision.Type;

export const RuleRevision = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    revisionId: Revision,
    revisionChangeId: RevisionChangeIdentifier,
    created: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "RuleRevision" }),
);

export type RuleRevision = typeof RuleRevision.Type;

export const ApprovalResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    summary: ApprovalSummary,
    status: ApprovalStatus,
  }).annotate({ identifier: "ApprovalResult" }),
);

export type ApprovalResult = typeof ApprovalResult.Type;

export const FailureDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: FailureType,
    message: Message,
    externalExecutionId: optionalKey(ExecutionId),
  }).annotate({ identifier: "FailureDetails" }),
);

export type FailureDetails = typeof FailureDetails.Type;

export const CurrentRevision = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    revision: Revision,
    changeIdentifier: RevisionChangeIdentifier,
    created: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    revisionSummary: optionalKey(RevisionSummary),
  }).annotate({ identifier: "CurrentRevision" }),
);

export type CurrentRevision = typeof CurrentRevision.Type;

export const SourceRevision = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    actionName: ActionName,
    revisionId: optionalKey(Revision),
    revisionSummary: optionalKey(RevisionSummary),
    revisionUrl: optionalKey(Url),
  }).annotate({ identifier: "SourceRevision" }),
);

export type SourceRevision = typeof SourceRevision.Type;

export const ExecutionDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    summary: optionalKey(ExecutionSummary),
    externalExecutionId: optionalKey(ExecutionId),
    percentComplete: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }).annotate({ identifier: "ExecutionDetails" }),
);

export type ExecutionDetails = typeof ExecutionDetails.Type;

export const PipelineVariable = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: PipelineVariableName,
    value: PipelineVariableValue,
  }).annotate({ identifier: "PipelineVariable" }),
);

export type PipelineVariable = typeof PipelineVariable.Type;

export const SourceRevisionOverride = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    actionName: ActionName,
    revisionType: SourceRevisionType,
    revisionValue: Revision,
  }).annotate({ identifier: "SourceRevisionOverride" }),
);

export type SourceRevisionOverride = typeof SourceRevisionOverride.Type;

export const PipelineVariableDeclaration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      name: PipelineVariableName,
      defaultValue: optionalKey(PipelineVariableValue),
      description: optionalKey(PipelineVariableDescription),
    }).annotate({ identifier: "PipelineVariableDeclaration" }),
);

export type PipelineVariableDeclaration =
  typeof PipelineVariableDeclaration.Type;

export const ActionTypePermissions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    allowedAccounts: Schema_Array(AllowedAccount).check(
      isMinLength(1),
      isMaxLength(1000),
    ),
  }).annotate({ identifier: "ActionTypePermissions" }),
);

export type ActionTypePermissions = typeof ActionTypePermissions.Type;

export const ActionTypeProperty = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: ActionConfigurationKey,
    optional: Schema_Boolean.annotate({ default: false }),
    key: Schema_Boolean.annotate({ default: false }),
    noEcho: Schema_Boolean.annotate({ default: false }),
    queryable: optionalKey(Schema_Boolean.annotate({ default: false })),
    description: optionalKey(PropertyDescription),
  }).annotate({ identifier: "ActionTypeProperty" }),
);

export type ActionTypeProperty = typeof ActionTypeProperty.Type;

export const ArtifactRevision = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(ArtifactName),
    revisionId: optionalKey(Revision),
    revisionChangeIdentifier: optionalKey(RevisionChangeIdentifier),
    revisionSummary: optionalKey(RevisionSummary),
    created: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    revisionUrl: optionalKey(Url),
  }).annotate({ identifier: "ArtifactRevision" }),
);

export type ArtifactRevision = typeof ArtifactRevision.Type;

export const InputArtifact = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: ArtifactName,
  }).annotate({ identifier: "InputArtifact" }),
);

export type InputArtifact = typeof InputArtifact.Type;

export const ExecutionTrigger = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    triggerType: optionalKey(TriggerType),
    triggerDetail: optionalKey(TriggerDetail),
  }).annotate({ identifier: "ExecutionTrigger" }),
);

export type ExecutionTrigger = typeof ExecutionTrigger.Type;

export const StageExecution = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    pipelineExecutionId: PipelineExecutionId,
    status: StageExecutionStatus,
    type: optionalKey(ExecutionType),
  }).annotate({ identifier: "StageExecution" }),
);

export type StageExecution = typeof StageExecution.Type;

export const RetryStageMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    autoStageRetryAttempt: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    manualStageRetryAttempt: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    latestRetryTrigger: optionalKey(RetryTrigger),
  }).annotate({ identifier: "RetryStageMetadata" }),
);

export type RetryStageMetadata = typeof RetryStageMetadata.Type;

export const LatestInPipelineExecutionFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      pipelineExecutionId: PipelineExecutionId,
      startTimeRange: StartTimeRange,
    }).annotate({ identifier: "LatestInPipelineExecutionFilter" }),
);

export type LatestInPipelineExecutionFilter =
  typeof LatestInPipelineExecutionFilter.Type;

export const DeployTargetEvent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(Schema_String),
    status: optionalKey(Schema_String),
    startTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    endTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    context: optionalKey(DeployTargetEventContext),
  }).annotate({ identifier: "DeployTargetEvent" }),
);

export type DeployTargetEvent = typeof DeployTargetEvent.Type;

export const RuleTypeId = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    category: RuleCategory,
    owner: optionalKey(RuleOwner),
    provider: RuleProvider,
    version: optionalKey(Version),
  }).annotate({ identifier: "RuleTypeId" }),
);

export type RuleTypeId = typeof RuleTypeId.Type;

export const RuleConfigurationProperty = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: RuleConfigurationKey,
    required: Schema_Boolean.annotate({ default: false }),
    key: Schema_Boolean.annotate({ default: false }),
    secret: Schema_Boolean.annotate({ default: false }),
    queryable: optionalKey(Schema_Boolean.annotate({ default: false })),
    description: optionalKey(Description),
    type: optionalKey(RuleConfigurationPropertyType),
  }).annotate({ identifier: "RuleConfigurationProperty" }),
);

export type RuleConfigurationProperty = typeof RuleConfigurationProperty.Type;

export const WebhookFilterRule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    jsonPath: JsonPath,
    matchEquals: optionalKey(MatchEquals),
  }).annotate({ identifier: "WebhookFilterRule" }),
);

export type WebhookFilterRule = typeof WebhookFilterRule.Type;

export const WebhookAuthConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AllowedIPRange: optionalKey(WebhookAuthConfigurationAllowedIPRange),
    SecretToken: optionalKey(WebhookAuthConfigurationSecretToken),
  }).annotate({ identifier: "WebhookAuthConfiguration" }),
);

export type WebhookAuthConfiguration = typeof WebhookAuthConfiguration.Type;

export const EncryptionKey = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: EncryptionKeyId,
    type: EncryptionKeyType,
  }).annotate({ identifier: "EncryptionKey" }),
);

export type EncryptionKey = typeof EncryptionKey.Type;

export const BlockerDeclaration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: BlockerName,
    type: BlockerType,
  }).annotate({ identifier: "BlockerDeclaration" }),
);

export type BlockerDeclaration = typeof BlockerDeclaration.Type;

export const StageConditionsExecution = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: optionalKey(ConditionExecutionStatus),
    summary: optionalKey(ExecutionSummary),
  }).annotate({ identifier: "StageConditionsExecution" }),
);

export type StageConditionsExecution = typeof StageConditionsExecution.Type;

export const ConditionExecution = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: optionalKey(ConditionExecutionStatus),
    summary: optionalKey(ExecutionSummary),
    lastStatusChange: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "ConditionExecution" }),
);

export type ConditionExecution = typeof ConditionExecution.Type;

export const ActionConfigurationMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, ActionConfigurationValue).check(
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(50)),
    ).annotate({
      identifier: "ActionConfigurationMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ActionConfigurationMap = typeof ActionConfigurationMap.Type;

export const RuleConfigurationMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, RuleConfigurationValue).check(
    isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    isMaxProperties(200).annotate({
      expected: "a value with at most 200 entries",
    }),
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(50)),
    ).annotate({
      identifier: "RuleConfigurationMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type RuleConfigurationMap = typeof RuleConfigurationMap.Type;

export const OutputArtifact = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: ArtifactName,
    files: optionalKey(
      Schema_Array(FilePath).check(isMinLength(1), isMaxLength(10)),
    ),
  }).annotate({ identifier: "OutputArtifact" }),
);

export type OutputArtifact = typeof OutputArtifact.Type;

export const EnvironmentVariable = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: EnvironmentVariableName,
    value: EnvironmentVariableValue,
    type: optionalKey(EnvironmentVariableType),
  }).annotate({ identifier: "EnvironmentVariable" }),
);

export type EnvironmentVariable = typeof EnvironmentVariable.Type;

export const LambdaExecutorConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      lambdaFunctionArn: LambdaFunctionArn,
    }).annotate({ identifier: "LambdaExecutorConfiguration" }),
);

export type LambdaExecutorConfiguration =
  typeof LambdaExecutorConfiguration.Type;

export const JobWorkerExecutorConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      pollingAccounts: optionalKey(
        Schema_Array(AccountId).check(isMinLength(1), isMaxLength(1000)),
      ),
      pollingServicePrincipals: optionalKey(
        Schema_Array(ServicePrincipal).check(isMinLength(1), isMaxLength(10)),
      ),
    }).annotate({ identifier: "JobWorkerExecutorConfiguration" }),
);

export type JobWorkerExecutorConfiguration =
  typeof JobWorkerExecutorConfiguration.Type;

export const ArtifactLocation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: optionalKey(ArtifactLocationType),
    s3Location: optionalKey(S3ArtifactLocation),
  }).annotate({ identifier: "ArtifactLocation" }),
);

export type ArtifactLocation = typeof ArtifactLocation.Type;

export const S3Location = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bucket: optionalKey(S3Bucket),
    key: optionalKey(S3Key),
  }).annotate({ identifier: "S3Location" }),
);

export type S3Location = typeof S3Location.Type;

export const GitTagFilterCriteria = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    includes: optionalKey(
      Schema_Array(GitTagNamePattern).check(isMinLength(1), isMaxLength(8)),
    ),
    excludes: optionalKey(
      Schema_Array(GitTagNamePattern).check(isMinLength(1), isMaxLength(8)),
    ),
  }).annotate({ identifier: "GitTagFilterCriteria" }),
);

export type GitTagFilterCriteria = typeof GitTagFilterCriteria.Type;

export const GitBranchFilterCriteria = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    includes: optionalKey(
      Schema_Array(GitBranchNamePattern).check(isMinLength(1), isMaxLength(8)),
    ),
    excludes: optionalKey(
      Schema_Array(GitBranchNamePattern).check(isMinLength(1), isMaxLength(8)),
    ),
  }).annotate({ identifier: "GitBranchFilterCriteria" }),
);

export type GitBranchFilterCriteria = typeof GitBranchFilterCriteria.Type;

export const GitFilePathFilterCriteria = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    includes: optionalKey(
      Schema_Array(GitFilePathPattern).check(isMinLength(1), isMaxLength(8)),
    ),
    excludes: optionalKey(
      Schema_Array(GitFilePathPattern).check(isMinLength(1), isMaxLength(8)),
    ),
  }).annotate({ identifier: "GitFilePathFilterCriteria" }),
);

export type GitFilePathFilterCriteria = typeof GitFilePathFilterCriteria.Type;

export const ActionExecution = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    actionExecutionId: optionalKey(Schema_String),
    status: optionalKey(ActionExecutionStatus),
    summary: optionalKey(ExecutionSummary),
    lastStatusChange: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    token: optionalKey(Schema_String),
    lastUpdatedBy: optionalKey(Schema_String),
    externalExecutionId: optionalKey(ExecutionId),
    externalExecutionUrl: optionalKey(Url),
    percentComplete: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    errorDetails: optionalKey(ErrorDetails),
    logStreamARN: optionalKey(LogStreamARN),
  }).annotate({ identifier: "ActionExecution" }),
);

export type ActionExecution = typeof ActionExecution.Type;

export const ActionExecutionResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    externalExecutionId: optionalKey(Schema_String),
    externalExecutionSummary: optionalKey(Schema_String),
    externalExecutionUrl: optionalKey(Url),
    errorDetails: optionalKey(ErrorDetails),
    logStreamARN: optionalKey(LogStreamARN),
  }).annotate({ identifier: "ActionExecutionResult" }),
);

export type ActionExecutionResult = typeof ActionExecutionResult.Type;

export const RuleExecutionResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    externalExecutionId: optionalKey(Schema_String),
    externalExecutionSummary: optionalKey(Schema_String),
    externalExecutionUrl: optionalKey(Url),
    errorDetails: optionalKey(ErrorDetails),
  }).annotate({ identifier: "RuleExecutionResult" }),
);

export type RuleExecutionResult = typeof RuleExecutionResult.Type;

export const RuleExecution = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ruleExecutionId: optionalKey(RuleExecutionId),
    status: optionalKey(RuleExecutionStatus),
    summary: optionalKey(ExecutionSummary),
    lastStatusChange: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    token: optionalKey(RuleExecutionToken),
    lastUpdatedBy: optionalKey(Schema_String),
    externalExecutionId: optionalKey(ExecutionId),
    externalExecutionUrl: optionalKey(Url),
    errorDetails: optionalKey(ErrorDetails),
  }).annotate({ identifier: "RuleExecution" }),
);

export type RuleExecution = typeof RuleExecution.Type;

export const PipelineExecutionFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    succeededInStage: optionalKey(SucceededInStageFilter),
  }).annotate({ identifier: "PipelineExecutionFilter" }),
);

export type PipelineExecutionFilter = typeof PipelineExecutionFilter.Type;

export const PollForThirdPartyJobsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    actionTypeId: ActionTypeId,
    maxBatchSize: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
  }),
);

export type PollForThirdPartyJobsInput = typeof PollForThirdPartyJobsInput.Type;

export const PipelineContext = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    pipelineName: optionalKey(PipelineName),
    stage: optionalKey(StageContext),
    action: optionalKey(ActionContext),
    pipelineArn: optionalKey(PipelineArn),
    pipelineExecutionId: optionalKey(PipelineExecutionId),
  }).annotate({ identifier: "PipelineContext" }),
);

export type PipelineContext = typeof PipelineContext.Type;

export const ActionType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: ActionTypeId,
    settings: optionalKey(ActionTypeSettings),
    actionConfigurationProperties: optionalKey(
      Schema_Array(ActionConfigurationProperty).check(
        isMinLength(0),
        isMaxLength(10),
      ),
    ),
    inputArtifactDetails: ArtifactDetails,
    outputArtifactDetails: ArtifactDetails,
  }).annotate({ identifier: "ActionType" }),
);

export type ActionType = typeof ActionType.Type;

export const CreateCustomActionTypeInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      category: ActionCategory,
      provider: ActionProvider,
      version: Version,
      settings: optionalKey(ActionTypeSettings),
      configurationProperties: optionalKey(
        Schema_Array(ActionConfigurationProperty).check(
          isMinLength(0),
          isMaxLength(10),
        ),
      ),
      inputArtifactDetails: ArtifactDetails,
      outputArtifactDetails: ArtifactDetails,
      tags: optionalKey(Schema_Array(Tag)),
    }),
);

export type CreateCustomActionTypeInput =
  typeof CreateCustomActionTypeInput.Type;

export const ListTagsForResourceOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    tags: optionalKey(Schema_Array(Tag)),
    nextToken: optionalKey(NextToken),
  }),
);

export type ListTagsForResourceOutput = typeof ListTagsForResourceOutput.Type;

export const TagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: ResourceArn,
    tags: Schema_Array(Tag),
  }),
);

export type TagResourceInput = typeof TagResourceInput.Type;

export const ListPipelinesOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    pipelines: optionalKey(Schema_Array(PipelineSummary)),
    nextToken: optionalKey(NextToken),
  }),
);

export type ListPipelinesOutput = typeof ListPipelinesOutput.Type;

export const ListDeployActionExecutionTargetsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      pipelineName: optionalKey(PipelineName),
      actionExecutionId: Schema_String,
      filters: optionalKey(Schema_Array(TargetFilter)),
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

export type ListDeployActionExecutionTargetsInput =
  typeof ListDeployActionExecutionTargetsInput.Type;

export const PollForJobsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    actionTypeId: ActionTypeId,
    maxBatchSize: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    queryParam: optionalKey(QueryParamMap),
  }),
);

export type PollForJobsInput = typeof PollForJobsInput.Type;

export const PollForThirdPartyJobsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      jobs: optionalKey(Schema_Array(ThirdPartyJob)),
    }),
);

export type PollForThirdPartyJobsOutput =
  typeof PollForThirdPartyJobsOutput.Type;

export const PutActionRevisionInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    pipelineName: PipelineName,
    stageName: StageName,
    actionName: ActionName,
    actionRevision: ActionRevision,
  }),
);

export type PutActionRevisionInput = typeof PutActionRevisionInput.Type;

export const PutApprovalResultInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    pipelineName: PipelineName,
    stageName: StageName,
    actionName: ActionName,
    result: ApprovalResult,
    token: ApprovalToken,
  }),
);

export type PutApprovalResultInput = typeof PutApprovalResultInput.Type;

export const PutJobFailureResultInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    jobId: JobId,
    failureDetails: FailureDetails,
  }),
);

export type PutJobFailureResultInput = typeof PutJobFailureResultInput.Type;

export const PutThirdPartyJobFailureResultInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      jobId: ThirdPartyJobId,
      clientToken: ClientToken,
      failureDetails: FailureDetails,
    }),
  );

export type PutThirdPartyJobFailureResultInput =
  typeof PutThirdPartyJobFailureResultInput.Type;

export const PutJobSuccessResultInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    jobId: JobId,
    currentRevision: optionalKey(CurrentRevision),
    continuationToken: optionalKey(ContinuationToken),
    executionDetails: optionalKey(ExecutionDetails),
    outputVariables: optionalKey(OutputVariablesMap),
  }),
);

export type PutJobSuccessResultInput = typeof PutJobSuccessResultInput.Type;

export const PutThirdPartyJobSuccessResultInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      jobId: ThirdPartyJobId,
      clientToken: ClientToken,
      currentRevision: optionalKey(CurrentRevision),
      continuationToken: optionalKey(ContinuationToken),
      executionDetails: optionalKey(ExecutionDetails),
    }),
  );

export type PutThirdPartyJobSuccessResultInput =
  typeof PutThirdPartyJobSuccessResultInput.Type;

export const StartPipelineExecutionInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      name: PipelineName,
      variables: optionalKey(
        Schema_Array(PipelineVariable).check(isMinLength(1), isMaxLength(50)),
      ),
      clientRequestToken: optionalKey(ClientRequestToken),
      sourceRevisions: optionalKey(
        Schema_Array(SourceRevisionOverride).check(
          isMinLength(0),
          isMaxLength(50),
        ),
      ),
    }),
);

export type StartPipelineExecutionInput =
  typeof StartPipelineExecutionInput.Type;

export const PipelineExecution = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    pipelineName: optionalKey(PipelineName),
    pipelineVersion: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    pipelineExecutionId: optionalKey(PipelineExecutionId),
    status: optionalKey(PipelineExecutionStatus),
    statusSummary: optionalKey(Schema_String),
    artifactRevisions: optionalKey(Schema_Array(ArtifactRevision)),
    variables: optionalKey(Schema_Array(ResolvedPipelineVariable)),
    trigger: optionalKey(ExecutionTrigger),
    executionMode: optionalKey(ExecutionMode),
    executionType: optionalKey(ExecutionType),
    rollbackMetadata: optionalKey(PipelineRollbackMetadata),
  }).annotate({ identifier: "PipelineExecution" }),
);

export type PipelineExecution = typeof PipelineExecution.Type;

export const PipelineExecutionSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    pipelineExecutionId: optionalKey(PipelineExecutionId),
    status: optionalKey(PipelineExecutionStatus),
    statusSummary: optionalKey(Schema_String),
    startTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lastUpdateTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    sourceRevisions: optionalKey(Schema_Array(SourceRevision)),
    trigger: optionalKey(ExecutionTrigger),
    stopTrigger: optionalKey(StopExecutionTrigger),
    executionMode: optionalKey(ExecutionMode),
    executionType: optionalKey(ExecutionType),
    rollbackMetadata: optionalKey(PipelineRollbackMetadata),
  }).annotate({ identifier: "PipelineExecutionSummary" }),
);

export type PipelineExecutionSummary = typeof PipelineExecutionSummary.Type;

export const ActionExecutionFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    pipelineExecutionId: optionalKey(PipelineExecutionId),
    latestInPipelineExecution: optionalKey(LatestInPipelineExecutionFilter),
  }).annotate({ identifier: "ActionExecutionFilter" }),
);

export type ActionExecutionFilter = typeof ActionExecutionFilter.Type;

export const RuleExecutionFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    pipelineExecutionId: optionalKey(PipelineExecutionId),
    latestInPipelineExecution: optionalKey(LatestInPipelineExecutionFilter),
  }).annotate({ identifier: "RuleExecutionFilter" }),
);

export type RuleExecutionFilter = typeof RuleExecutionFilter.Type;

export const DeployActionExecutionTarget = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      targetId: optionalKey(Schema_String),
      targetType: optionalKey(Schema_String),
      status: optionalKey(Schema_String),
      startTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      endTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      events: optionalKey(Schema_Array(DeployTargetEvent)),
    }).annotate({ identifier: "DeployActionExecutionTarget" }),
);

export type DeployActionExecutionTarget =
  typeof DeployActionExecutionTarget.Type;

export const RuleType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: RuleTypeId,
    settings: optionalKey(RuleTypeSettings),
    ruleConfigurationProperties: optionalKey(
      Schema_Array(RuleConfigurationProperty).check(
        isMinLength(0),
        isMaxLength(10),
      ),
    ),
    inputArtifactDetails: ArtifactDetails,
  }).annotate({ identifier: "RuleType" }),
);

export type RuleType = typeof RuleType.Type;

export const WebhookDefinition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: WebhookName,
    targetPipeline: PipelineName,
    targetAction: ActionName,
    filters: Schema_Array(WebhookFilterRule).check(
      isMinLength(0),
      isMaxLength(5),
    ),
    authentication: WebhookAuthenticationType,
    authenticationConfiguration: WebhookAuthConfiguration,
  }).annotate({ identifier: "WebhookDefinition" }),
);

export type WebhookDefinition = typeof WebhookDefinition.Type;

export const ArtifactStore = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: ArtifactStoreType,
    location: ArtifactStoreLocation,
    encryptionKey: optionalKey(EncryptionKey),
  }).annotate({ identifier: "ArtifactStore" }),
);

export type ArtifactStore = typeof ArtifactStore.Type;

export const ActionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    configuration: optionalKey(ActionConfigurationMap),
  }).annotate({ identifier: "ActionConfiguration" }),
);

export type ActionConfiguration = typeof ActionConfiguration.Type;

export const RuleDeclaration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: RuleName,
    ruleTypeId: RuleTypeId,
    configuration: optionalKey(RuleConfigurationMap),
    commands: optionalKey(
      Schema_Array(Command).check(isMinLength(1), isMaxLength(50)),
    ),
    inputArtifacts: optionalKey(Schema_Array(InputArtifact)),
    roleArn: optionalKey(RoleArn),
    region: optionalKey(AWSRegionName),
    timeoutInMinutes: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
        isLessThanOrEqualTo(86400).annotate({
          expected: "a value less than or equal to 86400",
        }),
      ),
    ),
  }).annotate({ identifier: "RuleDeclaration" }),
);

export type RuleDeclaration = typeof RuleDeclaration.Type;

export const ActionDeclaration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: ActionName,
    actionTypeId: ActionTypeId,
    runOrder: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(999).annotate({
          expected: "a value less than or equal to 999",
        }),
      ),
    ),
    configuration: optionalKey(ActionConfigurationMap),
    commands: optionalKey(
      Schema_Array(Command).check(isMinLength(1), isMaxLength(50)),
    ),
    outputArtifacts: optionalKey(Schema_Array(OutputArtifact)),
    inputArtifacts: optionalKey(Schema_Array(InputArtifact)),
    outputVariables: optionalKey(
      Schema_Array(OutputVariable).check(isMinLength(1), isMaxLength(15)),
    ),
    roleArn: optionalKey(RoleArn),
    region: optionalKey(AWSRegionName),
    namespace: optionalKey(ActionNamespace),
    timeoutInMinutes: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
        isLessThanOrEqualTo(86400).annotate({
          expected: "a value less than or equal to 86400",
        }),
      ),
    ),
    environmentVariables: optionalKey(
      Schema_Array(EnvironmentVariable).check(isMinLength(1), isMaxLength(10)),
    ),
  }).annotate({ identifier: "ActionDeclaration" }),
);

export type ActionDeclaration = typeof ActionDeclaration.Type;

export const ExecutorConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    lambdaExecutorConfiguration: optionalKey(LambdaExecutorConfiguration),
    jobWorkerExecutorConfiguration: optionalKey(JobWorkerExecutorConfiguration),
  }).annotate({ identifier: "ExecutorConfiguration" }),
);

export type ExecutorConfiguration = typeof ExecutorConfiguration.Type;

export const Artifact = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(ArtifactName),
    revision: optionalKey(Revision),
    location: optionalKey(ArtifactLocation),
  }).annotate({ identifier: "Artifact" }),
);

export type Artifact = typeof Artifact.Type;

export const ArtifactDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(ArtifactName),
    s3location: optionalKey(S3Location),
  }).annotate({ identifier: "ArtifactDetail" }),
);

export type ArtifactDetail = typeof ArtifactDetail.Type;

export const GitPushFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    tags: optionalKey(GitTagFilterCriteria),
    branches: optionalKey(GitBranchFilterCriteria),
    filePaths: optionalKey(GitFilePathFilterCriteria),
  }).annotate({ identifier: "GitPushFilter" }),
);

export type GitPushFilter = typeof GitPushFilter.Type;

export const GitPullRequestFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    events: optionalKey(
      Schema_Array(GitPullRequestEventType).check(
        isMinLength(1),
        isMaxLength(3),
      ),
    ),
    branches: optionalKey(GitBranchFilterCriteria),
    filePaths: optionalKey(GitFilePathFilterCriteria),
  }).annotate({ identifier: "GitPullRequestFilter" }),
);

export type GitPullRequestFilter = typeof GitPullRequestFilter.Type;

export const ActionState = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    actionName: optionalKey(ActionName),
    currentRevision: optionalKey(ActionRevision),
    latestExecution: optionalKey(ActionExecution),
    entityUrl: optionalKey(Url),
    revisionUrl: optionalKey(Url),
  }).annotate({ identifier: "ActionState" }),
);

export type ActionState = typeof ActionState.Type;

export const RuleExecutionOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    executionResult: optionalKey(RuleExecutionResult),
  }).annotate({ identifier: "RuleExecutionOutput" }),
);

export type RuleExecutionOutput = typeof RuleExecutionOutput.Type;

export const RuleState = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ruleName: optionalKey(RuleName),
    currentRevision: optionalKey(RuleRevision),
    latestExecution: optionalKey(RuleExecution),
    entityUrl: optionalKey(Url),
    revisionUrl: optionalKey(Url),
  }).annotate({ identifier: "RuleState" }),
);

export type RuleState = typeof RuleState.Type;

export const ListPipelineExecutionsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      pipelineName: PipelineName,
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
      filter: optionalKey(PipelineExecutionFilter),
      nextToken: optionalKey(NextToken),
    }),
);

export type ListPipelineExecutionsInput =
  typeof ListPipelineExecutionsInput.Type;

export const CreateCustomActionTypeOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      actionType: ActionType,
      tags: optionalKey(Schema_Array(Tag)),
    }),
);

export type CreateCustomActionTypeOutput =
  typeof CreateCustomActionTypeOutput.Type;

export const ListActionTypesOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    actionTypes: Schema_Array(ActionType),
    nextToken: optionalKey(NextToken),
  }),
);

export type ListActionTypesOutput = typeof ListActionTypesOutput.Type;

export const GetPipelineExecutionOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    pipelineExecution: optionalKey(PipelineExecution),
  }),
);

export type GetPipelineExecutionOutput = typeof GetPipelineExecutionOutput.Type;

export const ListPipelineExecutionsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      pipelineExecutionSummaries: optionalKey(
        Schema_Array(PipelineExecutionSummary),
      ),
      nextToken: optionalKey(NextToken),
    }),
);

export type ListPipelineExecutionsOutput =
  typeof ListPipelineExecutionsOutput.Type;

export const ListActionExecutionsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    pipelineName: PipelineName,
    filter: optionalKey(ActionExecutionFilter),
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

export type ListActionExecutionsInput = typeof ListActionExecutionsInput.Type;

export const ListRuleExecutionsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    pipelineName: PipelineName,
    filter: optionalKey(RuleExecutionFilter),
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

export type ListRuleExecutionsInput = typeof ListRuleExecutionsInput.Type;

export const ListDeployActionExecutionTargetsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      targets: optionalKey(Schema_Array(DeployActionExecutionTarget)),
      nextToken: optionalKey(NextToken),
    }),
  );

export type ListDeployActionExecutionTargetsOutput =
  typeof ListDeployActionExecutionTargetsOutput.Type;

export const ListRuleTypesOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ruleTypes: Schema_Array(RuleType),
  }),
);

export type ListRuleTypesOutput = typeof ListRuleTypesOutput.Type;

export const PutWebhookInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    webhook: WebhookDefinition,
    tags: optionalKey(Schema_Array(Tag)),
  }),
);

export type PutWebhookInput = typeof PutWebhookInput.Type;

export const ListWebhookItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    definition: WebhookDefinition,
    url: WebhookUrl,
    errorMessage: optionalKey(Schema_String),
    errorCode: optionalKey(Schema_String),
    lastTriggered: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    arn: optionalKey(Schema_String),
    tags: optionalKey(Schema_Array(Tag)),
  }).annotate({ identifier: "ListWebhookItem" }),
);

export type ListWebhookItem = typeof ListWebhookItem.Type;

export const ArtifactStoreMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, ArtifactStore).check(
    isPropertyNames(
      Schema_String.check(isMinCodePoints(4), isMaxCodePoints(30)),
    ).annotate({
      identifier: "ArtifactStoreMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ArtifactStoreMap = typeof ArtifactStoreMap.Type;

export const Condition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    result: optionalKey(Result),
    rules: optionalKey(
      Schema_Array(RuleDeclaration).check(isMinLength(1), isMaxLength(5)),
    ),
  }).annotate({ identifier: "Condition" }),
);

export type Condition = typeof Condition.Type;

export const ActionTypeExecutor = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    configuration: ExecutorConfiguration,
    type: ExecutorType,
    policyStatementsTemplate: optionalKey(PolicyStatementsTemplate),
    jobTimeout: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(60).annotate({
          expected: "a value greater than or equal to 60",
        }),
        isLessThanOrEqualTo(43200).annotate({
          expected: "a value less than or equal to 43200",
        }),
      ),
    ),
  }).annotate({ identifier: "ActionTypeExecutor" }),
);

export type ActionTypeExecutor = typeof ActionTypeExecutor.Type;

export const JobData = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    actionTypeId: optionalKey(ActionTypeId),
    actionConfiguration: optionalKey(ActionConfiguration),
    pipelineContext: optionalKey(PipelineContext),
    inputArtifacts: optionalKey(Schema_Array(Artifact)),
    outputArtifacts: optionalKey(Schema_Array(Artifact)),
    artifactCredentials: optionalKey(AWSSessionCredentials),
    continuationToken: optionalKey(ContinuationToken),
    encryptionKey: optionalKey(EncryptionKey),
  }).annotate({ identifier: "JobData" }),
);

export type JobData = typeof JobData.Type;

export const ThirdPartyJobData = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    actionTypeId: optionalKey(ActionTypeId),
    actionConfiguration: optionalKey(ActionConfiguration),
    pipelineContext: optionalKey(PipelineContext),
    inputArtifacts: optionalKey(Schema_Array(Artifact)),
    outputArtifacts: optionalKey(Schema_Array(Artifact)),
    artifactCredentials: optionalKey(AWSSessionCredentials),
    continuationToken: optionalKey(ContinuationToken),
    encryptionKey: optionalKey(EncryptionKey),
  }).annotate({ identifier: "ThirdPartyJobData" }),
);

export type ThirdPartyJobData = typeof ThirdPartyJobData.Type;

export const ActionExecutionInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    actionTypeId: optionalKey(ActionTypeId),
    configuration: optionalKey(ActionConfigurationMap),
    resolvedConfiguration: optionalKey(ResolvedActionConfigurationMap),
    roleArn: optionalKey(RoleArn),
    region: optionalKey(AWSRegionName),
    inputArtifacts: optionalKey(Schema_Array(ArtifactDetail)),
    namespace: optionalKey(ActionNamespace),
  }).annotate({ identifier: "ActionExecutionInput" }),
);

export type ActionExecutionInput = typeof ActionExecutionInput.Type;

export const ActionExecutionOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    outputArtifacts: optionalKey(Schema_Array(ArtifactDetail)),
    executionResult: optionalKey(ActionExecutionResult),
    outputVariables: optionalKey(OutputVariablesMap),
  }).annotate({ identifier: "ActionExecutionOutput" }),
);

export type ActionExecutionOutput = typeof ActionExecutionOutput.Type;

export const RuleExecutionInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ruleTypeId: optionalKey(RuleTypeId),
    configuration: optionalKey(RuleConfigurationMap),
    resolvedConfiguration: optionalKey(ResolvedRuleConfigurationMap),
    roleArn: optionalKey(RoleArn),
    region: optionalKey(AWSRegionName),
    inputArtifacts: optionalKey(Schema_Array(ArtifactDetail)),
  }).annotate({ identifier: "RuleExecutionInput" }),
);

export type RuleExecutionInput = typeof RuleExecutionInput.Type;

export const GitConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sourceActionName: ActionName,
    push: optionalKey(
      Schema_Array(GitPushFilter).check(isMinLength(1), isMaxLength(3)),
    ),
    pullRequest: optionalKey(
      Schema_Array(GitPullRequestFilter).check(isMinLength(1), isMaxLength(3)),
    ),
  }).annotate({ identifier: "GitConfiguration" }),
);

export type GitConfiguration = typeof GitConfiguration.Type;

export const ConditionState = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    latestExecution: optionalKey(ConditionExecution),
    ruleStates: optionalKey(Schema_Array(RuleState)),
  }).annotate({ identifier: "ConditionState" }),
);

export type ConditionState = typeof ConditionState.Type;

export const ListWebhooksOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    webhooks: optionalKey(Schema_Array(ListWebhookItem)),
    NextToken: optionalKey(NextToken),
  }),
);

export type ListWebhooksOutput = typeof ListWebhooksOutput.Type;

export const PutWebhookOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    webhook: optionalKey(ListWebhookItem),
  }),
);

export type PutWebhookOutput = typeof PutWebhookOutput.Type;

export const FailureConditions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    result: optionalKey(Result),
    retryConfiguration: optionalKey(RetryConfiguration),
    conditions: optionalKey(
      Schema_Array(Condition).check(isMinLength(1), isMaxLength(1)),
    ),
  }).annotate({ identifier: "FailureConditions" }),
);

export type FailureConditions = typeof FailureConditions.Type;

export const SuccessConditions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    conditions: Schema_Array(Condition).check(isMinLength(1), isMaxLength(1)),
  }).annotate({ identifier: "SuccessConditions" }),
);

export type SuccessConditions = typeof SuccessConditions.Type;

export const BeforeEntryConditions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    conditions: Schema_Array(Condition).check(isMinLength(1), isMaxLength(1)),
  }).annotate({ identifier: "BeforeEntryConditions" }),
);

export type BeforeEntryConditions = typeof BeforeEntryConditions.Type;

export const ActionTypeDeclaration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    description: optionalKey(ActionTypeDescription),
    executor: ActionTypeExecutor,
    id: ActionTypeIdentifier,
    inputArtifactDetails: ActionTypeArtifactDetails,
    outputArtifactDetails: ActionTypeArtifactDetails,
    permissions: optionalKey(ActionTypePermissions),
    properties: optionalKey(
      Schema_Array(ActionTypeProperty).check(isMinLength(0), isMaxLength(10)),
    ),
    urls: optionalKey(ActionTypeUrls),
  }).annotate({ identifier: "ActionTypeDeclaration" }),
);

export type ActionTypeDeclaration = typeof ActionTypeDeclaration.Type;

export const JobDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(JobId),
    data: optionalKey(JobData),
    accountId: optionalKey(AccountId),
  }).annotate({ identifier: "JobDetails" }),
);

export type JobDetails = typeof JobDetails.Type;

export const Job = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(JobId),
    data: optionalKey(JobData),
    nonce: optionalKey(Nonce),
    accountId: optionalKey(AccountId),
  }).annotate({ identifier: "Job" }),
);

export type Job = typeof Job.Type;

export const ThirdPartyJobDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(ThirdPartyJobId),
    data: optionalKey(ThirdPartyJobData),
    nonce: optionalKey(Nonce),
  }).annotate({ identifier: "ThirdPartyJobDetails" }),
);

export type ThirdPartyJobDetails = typeof ThirdPartyJobDetails.Type;

export const ActionExecutionDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    pipelineExecutionId: optionalKey(PipelineExecutionId),
    actionExecutionId: optionalKey(Schema_String),
    pipelineVersion: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    stageName: optionalKey(StageName),
    actionName: optionalKey(ActionName),
    startTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lastUpdateTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    updatedBy: optionalKey(Schema_String),
    status: optionalKey(ActionExecutionStatus),
    input: optionalKey(ActionExecutionInput),
    output: optionalKey(ActionExecutionOutput),
  }).annotate({ identifier: "ActionExecutionDetail" }),
);

export type ActionExecutionDetail = typeof ActionExecutionDetail.Type;

export const RuleExecutionDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    pipelineExecutionId: optionalKey(PipelineExecutionId),
    ruleExecutionId: optionalKey(RuleExecutionId),
    pipelineVersion: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    stageName: optionalKey(StageName),
    ruleName: optionalKey(RuleName),
    startTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lastUpdateTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    updatedBy: optionalKey(Schema_String),
    status: optionalKey(RuleExecutionStatus),
    input: optionalKey(RuleExecutionInput),
    output: optionalKey(RuleExecutionOutput),
  }).annotate({ identifier: "RuleExecutionDetail" }),
);

export type RuleExecutionDetail = typeof RuleExecutionDetail.Type;

export const PipelineTriggerDeclaration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    providerType: PipelineTriggerProviderType,
    gitConfiguration: GitConfiguration,
  }).annotate({ identifier: "PipelineTriggerDeclaration" }),
);

export type PipelineTriggerDeclaration = typeof PipelineTriggerDeclaration.Type;

export const StageConditionState = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    latestExecution: optionalKey(StageConditionsExecution),
    conditionStates: optionalKey(Schema_Array(ConditionState)),
  }).annotate({ identifier: "StageConditionState" }),
);

export type StageConditionState = typeof StageConditionState.Type;

export const StageDeclaration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: StageName,
    blockers: optionalKey(Schema_Array(BlockerDeclaration)),
    actions: Schema_Array(ActionDeclaration),
    onFailure: optionalKey(FailureConditions),
    onSuccess: optionalKey(SuccessConditions),
    beforeEntry: optionalKey(BeforeEntryConditions),
  }).annotate({ identifier: "StageDeclaration" }),
);

export type StageDeclaration = typeof StageDeclaration.Type;

export const GetActionTypeOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    actionType: optionalKey(ActionTypeDeclaration),
  }),
);

export type GetActionTypeOutput = typeof GetActionTypeOutput.Type;

export const UpdateActionTypeInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    actionType: ActionTypeDeclaration,
  }),
);

export type UpdateActionTypeInput = typeof UpdateActionTypeInput.Type;

export const GetJobDetailsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    jobDetails: optionalKey(JobDetails),
  }),
);

export type GetJobDetailsOutput = typeof GetJobDetailsOutput.Type;

export const PollForJobsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    jobs: optionalKey(Schema_Array(Job)),
  }),
);

export type PollForJobsOutput = typeof PollForJobsOutput.Type;

export const GetThirdPartyJobDetailsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      jobDetails: optionalKey(ThirdPartyJobDetails),
    }),
);

export type GetThirdPartyJobDetailsOutput =
  typeof GetThirdPartyJobDetailsOutput.Type;

export const ListActionExecutionsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    actionExecutionDetails: optionalKey(Schema_Array(ActionExecutionDetail)),
    nextToken: optionalKey(NextToken),
  }),
);

export type ListActionExecutionsOutput = typeof ListActionExecutionsOutput.Type;

export const ListRuleExecutionsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ruleExecutionDetails: optionalKey(Schema_Array(RuleExecutionDetail)),
    nextToken: optionalKey(NextToken),
  }),
);

export type ListRuleExecutionsOutput = typeof ListRuleExecutionsOutput.Type;

export const StageState = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    stageName: optionalKey(StageName),
    inboundExecution: optionalKey(StageExecution),
    inboundExecutions: optionalKey(Schema_Array(StageExecution)),
    inboundTransitionState: optionalKey(TransitionState),
    actionStates: optionalKey(Schema_Array(ActionState)),
    latestExecution: optionalKey(StageExecution),
    beforeEntryConditionState: optionalKey(StageConditionState),
    onSuccessConditionState: optionalKey(StageConditionState),
    onFailureConditionState: optionalKey(StageConditionState),
    retryStageMetadata: optionalKey(RetryStageMetadata),
  }).annotate({ identifier: "StageState" }),
);

export type StageState = typeof StageState.Type;

export const PipelineDeclaration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: PipelineName,
    roleArn: RoleArn,
    artifactStore: optionalKey(ArtifactStore),
    artifactStores: optionalKey(ArtifactStoreMap),
    stages: Schema_Array(StageDeclaration),
    version: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    executionMode: optionalKey(ExecutionMode),
    pipelineType: optionalKey(PipelineType),
    variables: optionalKey(
      Schema_Array(PipelineVariableDeclaration).check(
        isMinLength(0),
        isMaxLength(50),
      ),
    ),
    triggers: optionalKey(
      Schema_Array(PipelineTriggerDeclaration).check(
        isMinLength(0),
        isMaxLength(50),
      ),
    ),
  }).annotate({ identifier: "PipelineDeclaration" }),
);

export type PipelineDeclaration = typeof PipelineDeclaration.Type;

export const GetPipelineStateOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    pipelineName: optionalKey(PipelineName),
    pipelineVersion: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    stageStates: optionalKey(Schema_Array(StageState)),
    created: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    updated: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type GetPipelineStateOutput = typeof GetPipelineStateOutput.Type;

export const CreatePipelineInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    pipeline: PipelineDeclaration,
    tags: optionalKey(Schema_Array(Tag)),
  }),
);

export type CreatePipelineInput = typeof CreatePipelineInput.Type;

export const CreatePipelineOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    pipeline: optionalKey(PipelineDeclaration),
    tags: optionalKey(Schema_Array(Tag)),
  }),
);

export type CreatePipelineOutput = typeof CreatePipelineOutput.Type;

export const GetPipelineOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    pipeline: optionalKey(PipelineDeclaration),
    metadata: optionalKey(PipelineMetadata),
  }),
);

export type GetPipelineOutput = typeof GetPipelineOutput.Type;

export const UpdatePipelineInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    pipeline: PipelineDeclaration,
  }),
);

export type UpdatePipelineInput = typeof UpdatePipelineInput.Type;

export const UpdatePipelineOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    pipeline: optionalKey(PipelineDeclaration),
  }),
);

export type UpdatePipelineOutput = typeof UpdatePipelineOutput.Type;
