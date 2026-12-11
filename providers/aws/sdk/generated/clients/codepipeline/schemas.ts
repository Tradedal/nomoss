// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import * as Schema from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[0-9A-Za-z_-]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[A-Za-z0-9.@\\-_]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9!@ \\(\\)\\.\\*\\?\\-]+$", "u"),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^AWS|ThirdParty$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[\\w]+)*:codepipeline:.+:[0-9]{12}:.+$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[A-Za-z0-9@\\-_]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9-]+$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^arn:aws(-[\\w]+)*:iam::[0-9]{12}:role\\/", "u"),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9_-]+$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp(".*", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\-\\.]+$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[0-9]{12}|\\*$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9_\\-]+$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[A-Za-z0-9_]+$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[\\w]+)*:lambda:.+:[0-9]{12}:function:.+$",
      "u",
    ),
  ),
);

export const WebhookNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ),
);

export type WebhookNotFoundException = typeof WebhookNotFoundException.Type;

export const ConditionNotOverridableException =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      message: Schema.optionalKey(Schema.String),
    }),
  );

export type ConditionNotOverridableException =
  typeof ConditionNotOverridableException.Type;

export const PutApprovalResultOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    approvedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }),
);

export type PutApprovalResultOutput = typeof PutApprovalResultOutput.Type;

export const UnableToRollbackStageException = ConditionNotOverridableException;

export type UnableToRollbackStageException =
  typeof UnableToRollbackStageException.Type;

export const JobId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(schemaPattern.annotate({ identifier: "JobId" })),
);

export type JobId = typeof JobId.Type;

export const Nonce = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(50).annotate({
      identifier: "Nonce",
      expected: "a string with at most 50 code points",
    }),
  ),
);

export type Nonce = typeof Nonce.Type;

export const JobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Created"),
    Schema.Literal("Queued"),
    Schema.Literal("Dispatched"),
    Schema.Literal("InProgress"),
    Schema.Literal("TimedOut"),
    Schema.Literal("Succeeded"),
    Schema.Literal("Failed"),
  ]).annotate({ identifier: "JobStatus" }),
);

export type JobStatus = typeof JobStatus.Type;

export const Message = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(5000).annotate({
      identifier: "Message",
      expected: "a string with at most 5000 code points",
    }),
  ),
);

export type Message = typeof Message.Type;

export const ThirdPartyJobId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(512).annotate({
      identifier: "ThirdPartyJobId",
      expected: "a string with at most 512 code points",
    }),
  ),
);

export type ThirdPartyJobId = typeof ThirdPartyJobId.Type;

export const ClientToken = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "ClientToken",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type ClientToken = typeof ClientToken.Type;

export const ActionCategory = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Source"),
    Schema.Literal("Build"),
    Schema.Literal("Deploy"),
    Schema.Literal("Test"),
    Schema.Literal("Invoke"),
    Schema.Literal("Approval"),
    Schema.Literal("Compute"),
  ]).annotate({ identifier: "ActionCategory" }),
);

export type ActionCategory = typeof ActionCategory.Type;

export const ActionProvider = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(35).annotate({
      expected: "a string with at most 35 code points",
    }),
    schemaPattern_2.annotate({ identifier: "ActionProvider" }),
  ),
);

export type ActionProvider = typeof ActionProvider.Type;

export const Version = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(9).annotate({
      expected: "a string with at most 9 code points",
    }),
    schemaPattern_2.annotate({ identifier: "Version" }),
  ),
);

export type Version = typeof Version.Type;

export const ArtifactDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    minimumCount: Schema.Number.annotate({ format: "int32", default: 0 }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema.isLessThanOrEqualTo(5).annotate({
        expected: "a value less than or equal to 5",
      }),
    ),
    maximumCount: Schema.Number.annotate({ format: "int32", default: 0 }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema.isLessThanOrEqualTo(5).annotate({
        expected: "a value less than or equal to 5",
      }),
    ),
  }).annotate({ identifier: "ArtifactDetails" }),
);

export type ArtifactDetails = typeof ArtifactDetails.Type;

export const PipelineName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(100).annotate({
      expected: "a string with at most 100 code points",
    }),
    schemaPattern_3.annotate({ identifier: "PipelineName" }),
  ),
);

export type PipelineName = typeof PipelineName.Type;

export const WebhookName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(100).annotate({
      expected: "a string with at most 100 code points",
    }),
    schemaPattern_3.annotate({ identifier: "WebhookName" }),
  ),
);

export type WebhookName = typeof WebhookName.Type;

export const StageName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(100).annotate({
      expected: "a string with at most 100 code points",
    }),
    schemaPattern_3.annotate({ identifier: "StageName" }),
  ),
);

export type StageName = typeof StageName.Type;

export const StageTransitionType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Inbound"),
    Schema.Literal("Outbound"),
  ]).annotate({ identifier: "StageTransitionType" }),
);

export type StageTransitionType = typeof StageTransitionType.Type;

export const DisabledReason = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(300).annotate({
      expected: "a string with at most 300 code points",
    }),
    schemaPattern_4.annotate({ identifier: "DisabledReason" }),
  ),
);

export type DisabledReason = typeof DisabledReason.Type;

export const ActionTypeOwner = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    schemaPattern_5.annotate({ identifier: "ActionTypeOwner" }),
  ),
);

export type ActionTypeOwner = typeof ActionTypeOwner.Type;

export const PipelineExecutionId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    schemaPattern.annotate({ identifier: "PipelineExecutionId" }),
  ),
);

export type PipelineExecutionId = typeof PipelineExecutionId.Type;

export const NextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      identifier: "NextToken",
      expected: "a string with at most 2048 code points",
    }),
  ),
);

export type NextToken = typeof NextToken.Type;

export const ActionOwner = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("AWS"),
    Schema.Literal("ThirdParty"),
    Schema.Literal("Custom"),
  ]).annotate({ identifier: "ActionOwner" }),
);

export type ActionOwner = typeof ActionOwner.Type;

export const AWSRegionName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(4).annotate({
      expected: "a string with at least 4 code points",
    }),
    Schema.isMaxCodePoints(30).annotate({
      identifier: "AWSRegionName",
      expected: "a string with at most 30 code points",
    }),
  ),
);

export type AWSRegionName = typeof AWSRegionName.Type;

export const RuleOwner = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("AWS").annotate({ identifier: "RuleOwner" }),
);

export type RuleOwner = typeof RuleOwner.Type;

export const ResourceArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(schemaPattern_6.annotate({ identifier: "ResourceArn" })),
);

export type ResourceArn = typeof ResourceArn.Type;

export const ConditionType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("BEFORE_ENTRY"),
    Schema.Literal("ON_SUCCESS"),
  ]).annotate({ identifier: "ConditionType" }),
);

export type ConditionType = typeof ConditionType.Type;

export const ActionName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(100).annotate({
      expected: "a string with at most 100 code points",
    }),
    schemaPattern_3.annotate({ identifier: "ActionName" }),
  ),
);

export type ActionName = typeof ActionName.Type;

export const ApprovalToken = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(schemaPattern.annotate({ identifier: "ApprovalToken" })),
);

export type ApprovalToken = typeof ApprovalToken.Type;

export const ContinuationToken = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      identifier: "ContinuationToken",
      expected: "a string with at most 2048 code points",
    }),
  ),
);

export type ContinuationToken = typeof ContinuationToken.Type;

export const OutputVariablesMap = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, Schema.String).check(
    Schema.isPropertyNames(Schema.String.check(schemaPattern_7)).annotate({
      identifier: "OutputVariablesMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type OutputVariablesMap = typeof OutputVariablesMap.Type;

export const StageRetryMode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("FAILED_ACTIONS"),
    Schema.Literal("ALL_ACTIONS"),
  ]).annotate({ identifier: "StageRetryMode" }),
);

export type StageRetryMode = typeof StageRetryMode.Type;

export const ClientRequestToken = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_8.annotate({ identifier: "ClientRequestToken" }),
  ),
);

export type ClientRequestToken = typeof ClientRequestToken.Type;

export const StopPipelineExecutionReason = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(200).annotate({
        identifier: "StopPipelineExecutionReason",
        expected: "a string with at most 200 code points",
      }),
    ),
);

export type StopPipelineExecutionReason =
  typeof StopPipelineExecutionReason.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      identifier: "TagKey",
      expected: "a string with at most 128 code points",
    }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const Url = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      identifier: "Url",
      expected: "a string with at most 2048 code points",
    }),
  ),
);

export type Url = typeof Url.Type;

export const UrlTemplate = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      identifier: "UrlTemplate",
      expected: "a string with at most 2048 code points",
    }),
  ),
);

export type UrlTemplate = typeof UrlTemplate.Type;

export const ActionConfigurationKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(50).annotate({
      identifier: "ActionConfigurationKey",
      expected: "a string with at most 50 code points",
    }),
  ),
);

export type ActionConfigurationKey = typeof ActionConfigurationKey.Type;

export const Description = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(160).annotate({
      identifier: "Description",
      expected: "a string with at most 160 code points",
    }),
  ),
);

export type Description = typeof Description.Type;

export const ActionConfigurationPropertyType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("String"),
      Schema.Literal("Number"),
      Schema.Literal("Boolean"),
    ]).annotate({ identifier: "ActionConfigurationPropertyType" }),
);

export type ActionConfigurationPropertyType =
  typeof ActionConfigurationPropertyType.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "TagValue",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const RoleArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
    schemaPattern_9.annotate({ identifier: "RoleArn" }),
  ),
);

export type RoleArn = typeof RoleArn.Type;

export const ExecutionMode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("QUEUED"),
    Schema.Literal("SUPERSEDED"),
    Schema.Literal("PARALLEL"),
  ]).annotate({ identifier: "ExecutionMode" }),
);

export type ExecutionMode = typeof ExecutionMode.Type;

export const PipelineType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("V1"), Schema.Literal("V2")]).annotate({
    identifier: "PipelineType",
  }),
);

export type PipelineType = typeof PipelineType.Type;

export const ActionTypeDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      identifier: "ActionTypeDescription",
      expected: "a string with at most 1024 code points",
    }),
  ),
);

export type ActionTypeDescription = typeof ActionTypeDescription.Type;

export const ActionTypeArtifactDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    minimumCount: Schema.Number.annotate({ format: "int32", default: 0 }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema.isLessThanOrEqualTo(10).annotate({
        expected: "a value less than or equal to 10",
      }),
    ),
    maximumCount: Schema.Number.annotate({ format: "int32", default: 0 }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema.isLessThanOrEqualTo(10).annotate({
        expected: "a value less than or equal to 10",
      }),
    ),
  }).annotate({ identifier: "ActionTypeArtifactDetails" }),
);

export type ActionTypeArtifactDetails = typeof ActionTypeArtifactDetails.Type;

export const AccountId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(schemaPattern_10.annotate({ identifier: "AccountId" })),
);

export type AccountId = typeof AccountId.Type;

export const PipelineArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(schemaPattern_6.annotate({ identifier: "PipelineArn" })),
);

export type PipelineArn = typeof PipelineArn.Type;

export const PipelineExecutionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Cancelled"),
    Schema.Literal("InProgress"),
    Schema.Literal("Stopped"),
    Schema.Literal("Stopping"),
    Schema.Literal("Succeeded"),
    Schema.Literal("Superseded"),
    Schema.Literal("Failed"),
  ]).annotate({ identifier: "PipelineExecutionStatus" }),
);

export type PipelineExecutionStatus = typeof PipelineExecutionStatus.Type;

export const ResolvedPipelineVariable = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: Schema.optionalKey(Schema.String),
    resolvedValue: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "ResolvedPipelineVariable" }),
);

export type ResolvedPipelineVariable = typeof ResolvedPipelineVariable.Type;

export const ExecutionType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("STANDARD"),
    Schema.Literal("ROLLBACK"),
  ]).annotate({ identifier: "ExecutionType" }),
);

export type ExecutionType = typeof ExecutionType.Type;

export const ActionExecutionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("InProgress"),
    Schema.Literal("Abandoned"),
    Schema.Literal("Succeeded"),
    Schema.Literal("Failed"),
  ]).annotate({ identifier: "ActionExecutionStatus" }),
);

export type ActionExecutionStatus = typeof ActionExecutionStatus.Type;

export const TargetFilterName = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("TARGET_STATUS").annotate({ identifier: "TargetFilterName" }),
);

export type TargetFilterName = typeof TargetFilterName.Type;

export const TargetFilterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      identifier: "TargetFilterValue",
      expected: "a value with a length of at least 1",
    }),
  ),
);

export type TargetFilterValue = typeof TargetFilterValue.Type;

export const RuleExecutionId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(200).annotate({
      identifier: "RuleExecutionId",
      expected: "a string with at most 200 code points",
    }),
  ),
);

export type RuleExecutionId = typeof RuleExecutionId.Type;

export const RuleName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(100).annotate({
      expected: "a string with at most 100 code points",
    }),
    schemaPattern_3.annotate({ identifier: "RuleName" }),
  ),
);

export type RuleName = typeof RuleName.Type;

export const RuleExecutionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("InProgress"),
    Schema.Literal("Abandoned"),
    Schema.Literal("Succeeded"),
    Schema.Literal("Failed"),
  ]).annotate({ identifier: "RuleExecutionStatus" }),
);

export type RuleExecutionStatus = typeof RuleExecutionStatus.Type;

export const WebhookUrl = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1000).annotate({
      identifier: "WebhookUrl",
      expected: "a string with at most 1000 code points",
    }),
  ),
);

export type WebhookUrl = typeof WebhookUrl.Type;

export const ActionConfigurationQueryableValue =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(50).annotate({
        expected: "a string with at most 50 code points",
      }),
      schemaPattern_11.annotate({
        identifier: "ActionConfigurationQueryableValue",
      }),
    ),
  );

export type ActionConfigurationQueryableValue =
  typeof ActionConfigurationQueryableValue.Type;

export const ClientId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(schemaPattern.annotate({ identifier: "ClientId" })),
);

export type ClientId = typeof ClientId.Type;

export const Revision = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1500).annotate({
      identifier: "Revision",
      expected: "a string with at most 1500 code points",
    }),
  ),
);

export type Revision = typeof Revision.Type;

export const RevisionChangeIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(100).annotate({
      identifier: "RevisionChangeIdentifier",
      expected: "a string with at most 100 code points",
    }),
  ),
);

export type RevisionChangeIdentifier = typeof RevisionChangeIdentifier.Type;

export const ApprovalSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(512).annotate({
      identifier: "ApprovalSummary",
      expected: "a string with at most 512 code points",
    }),
  ),
);

export type ApprovalSummary = typeof ApprovalSummary.Type;

export const ApprovalStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Approved"),
    Schema.Literal("Rejected"),
  ]).annotate({ identifier: "ApprovalStatus" }),
);

export type ApprovalStatus = typeof ApprovalStatus.Type;

export const FailureType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("JobFailed"),
    Schema.Literal("ConfigurationError"),
    Schema.Literal("PermissionError"),
    Schema.Literal("RevisionOutOfSync"),
    Schema.Literal("RevisionUnavailable"),
    Schema.Literal("SystemUnavailable"),
  ]).annotate({ identifier: "FailureType" }),
);

export type FailureType = typeof FailureType.Type;

export const ExecutionId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1500).annotate({
      identifier: "ExecutionId",
      expected: "a string with at most 1500 code points",
    }),
  ),
);

export type ExecutionId = typeof ExecutionId.Type;

export const RevisionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      identifier: "RevisionSummary",
      expected: "a string with at most 2048 code points",
    }),
  ),
);

export type RevisionSummary = typeof RevisionSummary.Type;

export const ExecutionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      identifier: "ExecutionSummary",
      expected: "a string with at most 2048 code points",
    }),
  ),
);

export type ExecutionSummary = typeof ExecutionSummary.Type;

export const WebhookAuthenticationType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("GITHUB_HMAC"),
    Schema.Literal("IP"),
    Schema.Literal("UNAUTHENTICATED"),
  ]).annotate({ identifier: "WebhookAuthenticationType" }),
);

export type WebhookAuthenticationType = typeof WebhookAuthenticationType.Type;

export const PipelineVariableName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_7.annotate({ identifier: "PipelineVariableName" }),
  ),
);

export type PipelineVariableName = typeof PipelineVariableName.Type;

export const PipelineVariableValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1000).annotate({
      expected: "a string with at most 1000 code points",
    }),
    schemaPattern_12.annotate({ identifier: "PipelineVariableValue" }),
  ),
);

export type PipelineVariableValue = typeof PipelineVariableValue.Type;

export const SourceRevisionType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("COMMIT_ID"),
    Schema.Literal("IMAGE_DIGEST"),
    Schema.Literal("S3_OBJECT_VERSION_ID"),
    Schema.Literal("S3_OBJECT_KEY"),
  ]).annotate({ identifier: "SourceRevisionType" }),
);

export type SourceRevisionType = typeof SourceRevisionType.Type;

export const ArtifactStoreType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("S3").annotate({ identifier: "ArtifactStoreType" }),
);

export type ArtifactStoreType = typeof ArtifactStoreType.Type;

export const ArtifactStoreLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
    Schema.isMaxCodePoints(63).annotate({
      expected: "a string with at most 63 code points",
    }),
    schemaPattern_13.annotate({ identifier: "ArtifactStoreLocation" }),
  ),
);

export type ArtifactStoreLocation = typeof ArtifactStoreLocation.Type;

export const PipelineVariableDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(200).annotate({
        expected: "a string with at most 200 code points",
      }),
      schemaPattern_12.annotate({ identifier: "PipelineVariableDescription" }),
    ),
);

export type PipelineVariableDescription =
  typeof PipelineVariableDescription.Type;

export const PipelineTriggerProviderType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Literal("CodeStarSourceConnection").annotate({
      identifier: "PipelineTriggerProviderType",
    }),
);

export type PipelineTriggerProviderType =
  typeof PipelineTriggerProviderType.Type;

export const ExecutorType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("JobWorker"),
    Schema.Literal("Lambda"),
  ]).annotate({ identifier: "ExecutorType" }),
);

export type ExecutorType = typeof ExecutorType.Type;

export const PolicyStatementsTemplate = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      identifier: "PolicyStatementsTemplate",
      expected: "a string with at most 2048 code points",
    }),
  ),
);

export type PolicyStatementsTemplate = typeof PolicyStatementsTemplate.Type;

export const AllowedAccount = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    schemaPattern_14.annotate({ identifier: "AllowedAccount" }),
  ),
);

export type AllowedAccount = typeof AllowedAccount.Type;

export const PropertyDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(250).annotate({
      identifier: "PropertyDescription",
      expected: "a string with at most 250 code points",
    }),
  ),
);

export type PropertyDescription = typeof PropertyDescription.Type;

export const AWSSessionCredentials = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    accessKeyId: Schema.String.annotate({ format: "password" }),
    secretAccessKey: Schema.String.annotate({ format: "password" }),
    sessionToken: Schema.String.annotate({ format: "password" }),
  }).annotate({ identifier: "AWSSessionCredentials", format: "password" }),
);

export type AWSSessionCredentials = typeof AWSSessionCredentials.Type;

export const ArtifactName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(100).annotate({
      expected: "a string with at most 100 code points",
    }),
    schemaPattern_15.annotate({ identifier: "ArtifactName" }),
  ),
);

export type ArtifactName = typeof ArtifactName.Type;

export const TriggerType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("CreatePipeline"),
    Schema.Literal("StartPipelineExecution"),
    Schema.Literal("PollForSourceChanges"),
    Schema.Literal("Webhook"),
    Schema.Literal("CloudWatchEvent"),
    Schema.Literal("PutActionRevision"),
    Schema.Literal("WebhookV2"),
    Schema.Literal("ManualRollback"),
    Schema.Literal("AutomatedRollback"),
  ]).annotate({ identifier: "TriggerType" }),
);

export type TriggerType = typeof TriggerType.Type;

export const TriggerDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      identifier: "TriggerDetail",
      expected: "a string with at most 1024 code points",
    }),
  ),
);

export type TriggerDetail = typeof TriggerDetail.Type;

export const StageExecutionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Cancelled"),
    Schema.Literal("InProgress"),
    Schema.Literal("Failed"),
    Schema.Literal("Stopped"),
    Schema.Literal("Stopping"),
    Schema.Literal("Succeeded"),
    Schema.Literal("Skipped"),
  ]).annotate({ identifier: "StageExecutionStatus" }),
);

export type StageExecutionStatus = typeof StageExecutionStatus.Type;

export const RetryTrigger = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("AutomatedStageRetry"),
    Schema.Literal("ManualStageRetry"),
  ]).annotate({ identifier: "RetryTrigger" }),
);

export type RetryTrigger = typeof RetryTrigger.Type;

export const StartTimeRange = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("Latest"), Schema.Literal("All")]).annotate({
    identifier: "StartTimeRange",
  }),
);

export type StartTimeRange = typeof StartTimeRange.Type;

export const ResolvedActionConfigurationMap = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Record(Schema.String, Schema.String).check(
      Schema.isPropertyNames(Schema.String).annotate({
        identifier: "ResolvedActionConfigurationMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type ResolvedActionConfigurationMap =
  typeof ResolvedActionConfigurationMap.Type;

export const ActionNamespace = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(100).annotate({
      expected: "a string with at most 100 code points",
    }),
    schemaPattern_7.annotate({ identifier: "ActionNamespace" }),
  ),
);

export type ActionNamespace = typeof ActionNamespace.Type;

export const DeployTargetEventContext = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ssmCommandId: Schema.optionalKey(Schema.String),
    message: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "DeployTargetEventContext" }),
);

export type DeployTargetEventContext = typeof DeployTargetEventContext.Type;

export const ResolvedRuleConfigurationMap = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Record(Schema.String, Schema.String).check(
      Schema.isPropertyNames(Schema.String).annotate({
        identifier: "ResolvedRuleConfigurationMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type ResolvedRuleConfigurationMap =
  typeof ResolvedRuleConfigurationMap.Type;

export const RuleCategory = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("Rule").annotate({ identifier: "RuleCategory" }),
);

export type RuleCategory = typeof RuleCategory.Type;

export const RuleProvider = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(35).annotate({
      expected: "a string with at most 35 code points",
    }),
    schemaPattern_2.annotate({ identifier: "RuleProvider" }),
  ),
);

export type RuleProvider = typeof RuleProvider.Type;

export const RuleConfigurationKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(50).annotate({
      identifier: "RuleConfigurationKey",
      expected: "a string with at most 50 code points",
    }),
  ),
);

export type RuleConfigurationKey = typeof RuleConfigurationKey.Type;

export const RuleConfigurationPropertyType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("String"),
      Schema.Literal("Number"),
      Schema.Literal("Boolean"),
    ]).annotate({ identifier: "RuleConfigurationPropertyType" }),
);

export type RuleConfigurationPropertyType =
  typeof RuleConfigurationPropertyType.Type;

export const JsonPath = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(150).annotate({
      identifier: "JsonPath",
      expected: "a string with at most 150 code points",
    }),
  ),
);

export type JsonPath = typeof JsonPath.Type;

export const MatchEquals = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(150).annotate({
      identifier: "MatchEquals",
      expected: "a string with at most 150 code points",
    }),
  ),
);

export type MatchEquals = typeof MatchEquals.Type;

export const WebhookAuthConfigurationAllowedIPRange =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(100).annotate({
        identifier: "WebhookAuthConfigurationAllowedIPRange",
        expected: "a string with at most 100 code points",
      }),
    ),
  );

export type WebhookAuthConfigurationAllowedIPRange =
  typeof WebhookAuthConfigurationAllowedIPRange.Type;

export const WebhookAuthConfigurationSecretToken =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(100).annotate({
        identifier: "WebhookAuthConfigurationSecretToken",
        expected: "a string with at most 100 code points",
      }),
    ),
  );

export type WebhookAuthConfigurationSecretToken =
  typeof WebhookAuthConfigurationSecretToken.Type;

export const EncryptionKeyId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(400).annotate({
      identifier: "EncryptionKeyId",
      expected: "a string with at most 400 code points",
    }),
  ),
);

export type EncryptionKeyId = typeof EncryptionKeyId.Type;

export const EncryptionKeyType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("KMS").annotate({ identifier: "EncryptionKeyType" }),
);

export type EncryptionKeyType = typeof EncryptionKeyType.Type;

export const BlockerName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(100).annotate({
      identifier: "BlockerName",
      expected: "a string with at most 100 code points",
    }),
  ),
);

export type BlockerName = typeof BlockerName.Type;

export const BlockerType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("Schedule").annotate({ identifier: "BlockerType" }),
);

export type BlockerType = typeof BlockerType.Type;

export const Command = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1000).annotate({
      identifier: "Command",
      expected: "a string with at most 1000 code points",
    }),
  ),
);

export type Command = typeof Command.Type;

export const OutputVariable = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      identifier: "OutputVariable",
      expected: "a string with at most 128 code points",
    }),
  ),
);

export type OutputVariable = typeof OutputVariable.Type;

export const Result = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ROLLBACK"),
    Schema.Literal("FAIL"),
    Schema.Literal("RETRY"),
    Schema.Literal("SKIP"),
  ]).annotate({ identifier: "Result" }),
);

export type Result = typeof Result.Type;

export const LogStreamARN = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(250).annotate({
      identifier: "LogStreamARN",
      expected: "a string with at most 250 code points",
    }),
  ),
);

export type LogStreamARN = typeof LogStreamARN.Type;

export const ConditionExecutionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("InProgress"),
    Schema.Literal("Failed"),
    Schema.Literal("Errored"),
    Schema.Literal("Succeeded"),
    Schema.Literal("Cancelled"),
    Schema.Literal("Abandoned"),
    Schema.Literal("Overridden"),
  ]).annotate({ identifier: "ConditionExecutionStatus" }),
);

export type ConditionExecutionStatus = typeof ConditionExecutionStatus.Type;

export const ActionConfigurationValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1000).annotate({
      identifier: "ActionConfigurationValue",
      expected: "a string with at most 1000 code points",
    }),
  ),
);

export type ActionConfigurationValue = typeof ActionConfigurationValue.Type;

export const RuleConfigurationValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(10000).annotate({
      identifier: "RuleConfigurationValue",
      expected: "a string with at most 10000 code points",
    }),
  ),
);

export type RuleConfigurationValue = typeof RuleConfigurationValue.Type;

export const FilePath = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      identifier: "FilePath",
      expected: "a string with at most 128 code points",
    }),
  ),
);

export type FilePath = typeof FilePath.Type;

export const EnvironmentVariableName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_16.annotate({ identifier: "EnvironmentVariableName" }),
  ),
);

export type EnvironmentVariableName = typeof EnvironmentVariableName.Type;

export const EnvironmentVariableValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(2000).annotate({
      expected: "a string with at most 2000 code points",
    }),
    schemaPattern_12.annotate({ identifier: "EnvironmentVariableValue" }),
  ),
);

export type EnvironmentVariableValue = typeof EnvironmentVariableValue.Type;

export const EnvironmentVariableType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("PLAINTEXT"),
    Schema.Literal("SECRETS_MANAGER"),
  ]).annotate({ identifier: "EnvironmentVariableType" }),
);

export type EnvironmentVariableType = typeof EnvironmentVariableType.Type;

export const GitPullRequestEventType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("OPEN"),
    Schema.Literal("UPDATED"),
    Schema.Literal("CLOSED"),
  ]).annotate({ identifier: "GitPullRequestEventType" }),
);

export type GitPullRequestEventType = typeof GitPullRequestEventType.Type;

export const LambdaFunctionArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(140).annotate({
      expected: "a string with at most 140 code points",
    }),
    schemaPattern_17.annotate({ identifier: "LambdaFunctionArn" }),
  ),
);

export type LambdaFunctionArn = typeof LambdaFunctionArn.Type;

export const ServicePrincipal = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      identifier: "ServicePrincipal",
      expected: "a string with at most 128 code points",
    }),
  ),
);

export type ServicePrincipal = typeof ServicePrincipal.Type;

export const ArtifactLocationType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("S3").annotate({ identifier: "ArtifactLocationType" }),
);

export type ArtifactLocationType = typeof ArtifactLocationType.Type;

export const S3ArtifactLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    bucketName: Schema.String,
    objectKey: Schema.String,
  }).annotate({ identifier: "S3ArtifactLocation" }),
);

export type S3ArtifactLocation = typeof S3ArtifactLocation.Type;

export const S3Bucket = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
    Schema.isMaxCodePoints(63).annotate({
      identifier: "S3Bucket",
      expected: "a string with at most 63 code points",
    }),
  ),
);

export type S3Bucket = typeof S3Bucket.Type;

export const S3Key = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(100).annotate({
      identifier: "S3Key",
      expected: "a string with at most 100 code points",
    }),
  ),
);

export type S3Key = typeof S3Key.Type;

export const GitTagNamePattern = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(255).annotate({
      identifier: "GitTagNamePattern",
      expected: "a string with at most 255 code points",
    }),
  ),
);

export type GitTagNamePattern = typeof GitTagNamePattern.Type;

export const GitBranchNamePattern = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
    schemaPattern_12.annotate({ identifier: "GitBranchNamePattern" }),
  ),
);

export type GitBranchNamePattern = typeof GitBranchNamePattern.Type;

export const GitFilePathPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
    schemaPattern_12.annotate({ identifier: "GitFilePathPattern" }),
  ),
);

export type GitFilePathPattern = typeof GitFilePathPattern.Type;

export const RuleExecutionToken = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(200).annotate({
      expected: "a string with at most 200 code points",
    }),
    schemaPattern_13.annotate({ identifier: "RuleExecutionToken" }),
  ),
);

export type RuleExecutionToken = typeof RuleExecutionToken.Type;

export const GetJobDetailsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    jobId: JobId,
  }),
);

export type GetJobDetailsInput = typeof GetJobDetailsInput.Type;

export const AcknowledgeJobInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    jobId: JobId,
    nonce: Nonce,
  }),
);

export type AcknowledgeJobInput = typeof AcknowledgeJobInput.Type;

export const AcknowledgeJobOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    status: Schema.optionalKey(JobStatus),
  }),
);

export type AcknowledgeJobOutput = typeof AcknowledgeJobOutput.Type;

export const AcknowledgeThirdPartyJobOutput = AcknowledgeJobOutput;

export type AcknowledgeThirdPartyJobOutput =
  typeof AcknowledgeThirdPartyJobOutput.Type;

export const InvalidNonceException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    message: Schema.optionalKey(Message),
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
  Schema.Struct({
    code: Schema.optionalKey(Schema.String),
    message: Schema.optionalKey(Message),
  }).annotate({ identifier: "ErrorDetails" }),
);

export type ErrorDetails = typeof ErrorDetails.Type;

export const AcknowledgeThirdPartyJobInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      jobId: ThirdPartyJobId,
      nonce: Nonce,
      clientToken: ClientToken,
    }),
);

export type AcknowledgeThirdPartyJobInput =
  typeof AcknowledgeThirdPartyJobInput.Type;

export const GetThirdPartyJobDetailsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      jobId: ThirdPartyJobId,
      clientToken: ClientToken,
    }),
);

export type GetThirdPartyJobDetailsInput =
  typeof GetThirdPartyJobDetailsInput.Type;

export const DeleteCustomActionTypeInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      category: ActionCategory,
      provider: ActionProvider,
      version: Version,
    }),
);

export type DeleteCustomActionTypeInput =
  typeof DeleteCustomActionTypeInput.Type;

export const DeletePipelineInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: PipelineName,
  }),
);

export type DeletePipelineInput = typeof DeletePipelineInput.Type;

export const GetPipelineInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: PipelineName,
    version: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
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
  Schema.Struct({
    name: WebhookName,
  }),
);

export type DeleteWebhookInput = typeof DeleteWebhookInput.Type;

export const DeregisterWebhookWithThirdPartyInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      webhookName: Schema.optionalKey(WebhookName),
    }),
  );

export type DeregisterWebhookWithThirdPartyInput =
  typeof DeregisterWebhookWithThirdPartyInput.Type;

export const RegisterWebhookWithThirdPartyInput =
  DeregisterWebhookWithThirdPartyInput;

export type RegisterWebhookWithThirdPartyInput =
  typeof RegisterWebhookWithThirdPartyInput.Type;

export const SucceededInStageFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    stageName: Schema.optionalKey(StageName),
  }).annotate({ identifier: "SucceededInStageFilter" }),
);

export type SucceededInStageFilter = typeof SucceededInStageFilter.Type;

export const StageContext = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: Schema.optionalKey(StageName),
  }).annotate({ identifier: "StageContext" }),
);

export type StageContext = typeof StageContext.Type;

export const EnableStageTransitionInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    pipelineName: PipelineName,
    stageName: StageName,
    transitionType: StageTransitionType,
  }),
);

export type EnableStageTransitionInput = typeof EnableStageTransitionInput.Type;

export const DisableStageTransitionInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      pipelineName: PipelineName,
      stageName: StageName,
      transitionType: StageTransitionType,
      reason: DisabledReason,
    }),
);

export type DisableStageTransitionInput =
  typeof DisableStageTransitionInput.Type;

export const TransitionState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    enabled: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
    lastChangedBy: Schema.optionalKey(Schema.String),
    lastChangedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    disabledReason: Schema.optionalKey(DisabledReason),
  }).annotate({ identifier: "TransitionState" }),
);

export type TransitionState = typeof TransitionState.Type;

export const GetActionTypeInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    category: ActionCategory,
    owner: ActionTypeOwner,
    provider: ActionProvider,
    version: Version,
  }),
);

export type GetActionTypeInput = typeof GetActionTypeInput.Type;

export const ActionTypeIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    category: ActionCategory,
    owner: ActionTypeOwner,
    provider: ActionProvider,
    version: Version,
  }).annotate({ identifier: "ActionTypeIdentifier" }),
);

export type ActionTypeIdentifier = typeof ActionTypeIdentifier.Type;

export const GetPipelineExecutionInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    pipelineName: PipelineName,
    pipelineExecutionId: PipelineExecutionId,
  }),
);

export type GetPipelineExecutionInput = typeof GetPipelineExecutionInput.Type;

export const PutActionRevisionOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    newRevision: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    pipelineExecutionId: Schema.optionalKey(PipelineExecutionId),
  }),
);

export type PutActionRevisionOutput = typeof PutActionRevisionOutput.Type;

export const RetryStageExecutionOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    pipelineExecutionId: Schema.optionalKey(PipelineExecutionId),
  }),
);

export type RetryStageExecutionOutput = typeof RetryStageExecutionOutput.Type;

export const RollbackStageInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    pipelineName: PipelineName,
    stageName: StageName,
    targetPipelineExecutionId: PipelineExecutionId,
  }),
);

export type RollbackStageInput = typeof RollbackStageInput.Type;

export const RollbackStageOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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
  Schema.Struct({
    rollbackTargetPipelineExecutionId: Schema.optionalKey(PipelineExecutionId),
  }).annotate({ identifier: "PipelineRollbackMetadata" }),
);

export type PipelineRollbackMetadata = typeof PipelineRollbackMetadata.Type;

export const ListPipelinesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    nextToken: Schema.optionalKey(NextToken),
    maxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  }),
);

export type ListPipelinesInput = typeof ListPipelinesInput.Type;

export const ListWebhooksInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    NextToken: Schema.optionalKey(NextToken),
    MaxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type ListWebhooksInput = typeof ListWebhooksInput.Type;

export const ActionTypeId = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    category: ActionCategory,
    owner: ActionOwner,
    provider: ActionProvider,
    version: Version,
  }).annotate({ identifier: "ActionTypeId" }),
);

export type ActionTypeId = typeof ActionTypeId.Type;

export const ListActionTypesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    actionOwnerFilter: Schema.optionalKey(ActionOwner),
    nextToken: Schema.optionalKey(NextToken),
    regionFilter: Schema.optionalKey(AWSRegionName),
  }),
);

export type ListActionTypesInput = typeof ListActionTypesInput.Type;

export const ListRuleTypesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ruleOwnerFilter: Schema.optionalKey(RuleOwner),
    regionFilter: Schema.optionalKey(AWSRegionName),
  }),
);

export type ListRuleTypesInput = typeof ListRuleTypesInput.Type;

export const ListTagsForResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    resourceArn: ResourceArn,
    nextToken: Schema.optionalKey(NextToken),
    maxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type ListTagsForResourceInput = typeof ListTagsForResourceInput.Type;

export const OverrideStageConditionInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      pipelineName: PipelineName,
      stageName: StageName,
      pipelineExecutionId: PipelineExecutionId,
      conditionType: ConditionType,
    }),
);

export type OverrideStageConditionInput =
  typeof OverrideStageConditionInput.Type;

export const ActionContext = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: Schema.optionalKey(ActionName),
    actionExecutionId: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "ActionContext" }),
);

export type ActionContext = typeof ActionContext.Type;

export const RetryStageExecutionInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    pipelineName: PipelineName,
    stageName: StageName,
    pipelineExecutionId: PipelineExecutionId,
    retryMode: StageRetryMode,
  }),
);

export type RetryStageExecutionInput = typeof RetryStageExecutionInput.Type;

export const RetryConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    retryMode: Schema.optionalKey(StageRetryMode),
  }).annotate({ identifier: "RetryConfiguration" }),
);

export type RetryConfiguration = typeof RetryConfiguration.Type;

export const StopPipelineExecutionInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    pipelineName: PipelineName,
    pipelineExecutionId: PipelineExecutionId,
    abandon: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
    reason: Schema.optionalKey(StopPipelineExecutionReason),
  }),
);

export type StopPipelineExecutionInput = typeof StopPipelineExecutionInput.Type;

export const StopExecutionTrigger = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    reason: Schema.optionalKey(StopPipelineExecutionReason),
  }).annotate({ identifier: "StopExecutionTrigger" }),
);

export type StopExecutionTrigger = typeof StopExecutionTrigger.Type;

export const UntagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    resourceArn: ResourceArn,
    tagKeys: Schema.Array(TagKey),
  }),
);

export type UntagResourceInput = typeof UntagResourceInput.Type;

export const ActionTypeSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    thirdPartyConfigurationUrl: Schema.optionalKey(Url),
    entityUrlTemplate: Schema.optionalKey(UrlTemplate),
    executionUrlTemplate: Schema.optionalKey(UrlTemplate),
    revisionUrlTemplate: Schema.optionalKey(UrlTemplate),
  }).annotate({ identifier: "ActionTypeSettings" }),
);

export type ActionTypeSettings = typeof ActionTypeSettings.Type;

export const ActionTypeUrls = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    configurationUrl: Schema.optionalKey(Url),
    entityUrlTemplate: Schema.optionalKey(UrlTemplate),
    executionUrlTemplate: Schema.optionalKey(UrlTemplate),
    revisionUrlTemplate: Schema.optionalKey(UrlTemplate),
  }).annotate({ identifier: "ActionTypeUrls" }),
);

export type ActionTypeUrls = typeof ActionTypeUrls.Type;

export const RuleTypeSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    thirdPartyConfigurationUrl: Schema.optionalKey(Url),
    entityUrlTemplate: Schema.optionalKey(UrlTemplate),
    executionUrlTemplate: Schema.optionalKey(UrlTemplate),
    revisionUrlTemplate: Schema.optionalKey(UrlTemplate),
  }).annotate({ identifier: "RuleTypeSettings" }),
);

export type RuleTypeSettings = typeof RuleTypeSettings.Type;

export const ActionConfigurationProperty = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      name: ActionConfigurationKey,
      required: Schema.Boolean.annotate({ default: false }),
      key: Schema.Boolean.annotate({ default: false }),
      secret: Schema.Boolean.annotate({ default: false }),
      queryable: Schema.optionalKey(
        Schema.Boolean.annotate({ default: false }),
      ),
      description: Schema.optionalKey(Description),
      type: Schema.optionalKey(ActionConfigurationPropertyType),
    }).annotate({ identifier: "ActionConfigurationProperty" }),
);

export type ActionConfigurationProperty =
  typeof ActionConfigurationProperty.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    key: TagKey,
    value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const PipelineSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: Schema.optionalKey(PipelineName),
    version: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    pipelineType: Schema.optionalKey(PipelineType),
    executionMode: Schema.optionalKey(ExecutionMode),
    created: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    updated: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "PipelineSummary" }),
);

export type PipelineSummary = typeof PipelineSummary.Type;

export const PipelineMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    pipelineArn: Schema.optionalKey(PipelineArn),
    created: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    updated: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    pollingDisabledAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "PipelineMetadata" }),
);

export type PipelineMetadata = typeof PipelineMetadata.Type;

export const TargetFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: Schema.optionalKey(TargetFilterName),
    values: Schema.optionalKey(Schema.Array(TargetFilterValue)),
  }).annotate({ identifier: "TargetFilter" }),
);

export type TargetFilter = typeof TargetFilter.Type;

export const QueryParamMap = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, ActionConfigurationQueryableValue).check(
    Schema.isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema.isMaxProperties(1).annotate({
      expected: "a value with at most 1 entry",
    }),
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(50).annotate({
          expected: "a string with at most 50 code points",
        }),
      ),
    ).annotate({
      identifier: "QueryParamMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type QueryParamMap = typeof QueryParamMap.Type;

export const ThirdPartyJob = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    clientId: Schema.optionalKey(ClientId),
    jobId: Schema.optionalKey(JobId),
  }).annotate({ identifier: "ThirdPartyJob" }),
);

export type ThirdPartyJob = typeof ThirdPartyJob.Type;

export const ActionRevision = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    revisionId: Revision,
    revisionChangeId: RevisionChangeIdentifier,
    created: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  }).annotate({ identifier: "ActionRevision" }),
);

export type ActionRevision = typeof ActionRevision.Type;

export const RuleRevision = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    revisionId: Revision,
    revisionChangeId: RevisionChangeIdentifier,
    created: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  }).annotate({ identifier: "RuleRevision" }),
);

export type RuleRevision = typeof RuleRevision.Type;

export const ApprovalResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    summary: ApprovalSummary,
    status: ApprovalStatus,
  }).annotate({ identifier: "ApprovalResult" }),
);

export type ApprovalResult = typeof ApprovalResult.Type;

export const FailureDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    type: FailureType,
    message: Message,
    externalExecutionId: Schema.optionalKey(ExecutionId),
  }).annotate({ identifier: "FailureDetails" }),
);

export type FailureDetails = typeof FailureDetails.Type;

export const CurrentRevision = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    revision: Revision,
    changeIdentifier: RevisionChangeIdentifier,
    created: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    revisionSummary: Schema.optionalKey(RevisionSummary),
  }).annotate({ identifier: "CurrentRevision" }),
);

export type CurrentRevision = typeof CurrentRevision.Type;

export const SourceRevision = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    actionName: ActionName,
    revisionId: Schema.optionalKey(Revision),
    revisionSummary: Schema.optionalKey(RevisionSummary),
    revisionUrl: Schema.optionalKey(Url),
  }).annotate({ identifier: "SourceRevision" }),
);

export type SourceRevision = typeof SourceRevision.Type;

export const ExecutionDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    summary: Schema.optionalKey(ExecutionSummary),
    externalExecutionId: Schema.optionalKey(ExecutionId),
    percentComplete: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }).annotate({ identifier: "ExecutionDetails" }),
);

export type ExecutionDetails = typeof ExecutionDetails.Type;

export const PipelineVariable = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: PipelineVariableName,
    value: PipelineVariableValue,
  }).annotate({ identifier: "PipelineVariable" }),
);

export type PipelineVariable = typeof PipelineVariable.Type;

export const SourceRevisionOverride = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    actionName: ActionName,
    revisionType: SourceRevisionType,
    revisionValue: Revision,
  }).annotate({ identifier: "SourceRevisionOverride" }),
);

export type SourceRevisionOverride = typeof SourceRevisionOverride.Type;

export const PipelineVariableDeclaration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      name: PipelineVariableName,
      defaultValue: Schema.optionalKey(PipelineVariableValue),
      description: Schema.optionalKey(PipelineVariableDescription),
    }).annotate({ identifier: "PipelineVariableDeclaration" }),
);

export type PipelineVariableDeclaration =
  typeof PipelineVariableDeclaration.Type;

export const ActionTypePermissions = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    allowedAccounts: Schema.Array(AllowedAccount).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(1000).annotate({
        expected: "a value with a length of at most 1000",
      }),
    ),
  }).annotate({ identifier: "ActionTypePermissions" }),
);

export type ActionTypePermissions = typeof ActionTypePermissions.Type;

export const ActionTypeProperty = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: ActionConfigurationKey,
    optional: Schema.Boolean.annotate({ default: false }),
    key: Schema.Boolean.annotate({ default: false }),
    noEcho: Schema.Boolean.annotate({ default: false }),
    queryable: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
    description: Schema.optionalKey(PropertyDescription),
  }).annotate({ identifier: "ActionTypeProperty" }),
);

export type ActionTypeProperty = typeof ActionTypeProperty.Type;

export const ArtifactRevision = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: Schema.optionalKey(ArtifactName),
    revisionId: Schema.optionalKey(Revision),
    revisionChangeIdentifier: Schema.optionalKey(RevisionChangeIdentifier),
    revisionSummary: Schema.optionalKey(RevisionSummary),
    created: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    revisionUrl: Schema.optionalKey(Url),
  }).annotate({ identifier: "ArtifactRevision" }),
);

export type ArtifactRevision = typeof ArtifactRevision.Type;

export const InputArtifact = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: ArtifactName,
  }).annotate({ identifier: "InputArtifact" }),
);

export type InputArtifact = typeof InputArtifact.Type;

export const ExecutionTrigger = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    triggerType: Schema.optionalKey(TriggerType),
    triggerDetail: Schema.optionalKey(TriggerDetail),
  }).annotate({ identifier: "ExecutionTrigger" }),
);

export type ExecutionTrigger = typeof ExecutionTrigger.Type;

export const StageExecution = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    pipelineExecutionId: PipelineExecutionId,
    status: StageExecutionStatus,
    type: Schema.optionalKey(ExecutionType),
  }).annotate({ identifier: "StageExecution" }),
);

export type StageExecution = typeof StageExecution.Type;

export const RetryStageMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    autoStageRetryAttempt: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    manualStageRetryAttempt: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    latestRetryTrigger: Schema.optionalKey(RetryTrigger),
  }).annotate({ identifier: "RetryStageMetadata" }),
);

export type RetryStageMetadata = typeof RetryStageMetadata.Type;

export const LatestInPipelineExecutionFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      pipelineExecutionId: PipelineExecutionId,
      startTimeRange: StartTimeRange,
    }).annotate({ identifier: "LatestInPipelineExecutionFilter" }),
);

export type LatestInPipelineExecutionFilter =
  typeof LatestInPipelineExecutionFilter.Type;

export const DeployTargetEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: Schema.optionalKey(Schema.String),
    status: Schema.optionalKey(Schema.String),
    startTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    endTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    context: Schema.optionalKey(DeployTargetEventContext),
  }).annotate({ identifier: "DeployTargetEvent" }),
);

export type DeployTargetEvent = typeof DeployTargetEvent.Type;

export const RuleTypeId = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    category: RuleCategory,
    owner: Schema.optionalKey(RuleOwner),
    provider: RuleProvider,
    version: Schema.optionalKey(Version),
  }).annotate({ identifier: "RuleTypeId" }),
);

export type RuleTypeId = typeof RuleTypeId.Type;

export const RuleConfigurationProperty = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: RuleConfigurationKey,
    required: Schema.Boolean.annotate({ default: false }),
    key: Schema.Boolean.annotate({ default: false }),
    secret: Schema.Boolean.annotate({ default: false }),
    queryable: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
    description: Schema.optionalKey(Description),
    type: Schema.optionalKey(RuleConfigurationPropertyType),
  }).annotate({ identifier: "RuleConfigurationProperty" }),
);

export type RuleConfigurationProperty = typeof RuleConfigurationProperty.Type;

export const WebhookFilterRule = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    jsonPath: JsonPath,
    matchEquals: Schema.optionalKey(MatchEquals),
  }).annotate({ identifier: "WebhookFilterRule" }),
);

export type WebhookFilterRule = typeof WebhookFilterRule.Type;

export const WebhookAuthConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AllowedIPRange: Schema.optionalKey(WebhookAuthConfigurationAllowedIPRange),
    SecretToken: Schema.optionalKey(WebhookAuthConfigurationSecretToken),
  }).annotate({ identifier: "WebhookAuthConfiguration" }),
);

export type WebhookAuthConfiguration = typeof WebhookAuthConfiguration.Type;

export const EncryptionKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    id: EncryptionKeyId,
    type: EncryptionKeyType,
  }).annotate({ identifier: "EncryptionKey" }),
);

export type EncryptionKey = typeof EncryptionKey.Type;

export const BlockerDeclaration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: BlockerName,
    type: BlockerType,
  }).annotate({ identifier: "BlockerDeclaration" }),
);

export type BlockerDeclaration = typeof BlockerDeclaration.Type;

export const StageConditionsExecution = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    status: Schema.optionalKey(ConditionExecutionStatus),
    summary: Schema.optionalKey(ExecutionSummary),
  }).annotate({ identifier: "StageConditionsExecution" }),
);

export type StageConditionsExecution = typeof StageConditionsExecution.Type;

export const ConditionExecution = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    status: Schema.optionalKey(ConditionExecutionStatus),
    summary: Schema.optionalKey(ExecutionSummary),
    lastStatusChange: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "ConditionExecution" }),
);

export type ConditionExecution = typeof ConditionExecution.Type;

export const ActionConfigurationMap = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, ActionConfigurationValue).check(
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(50).annotate({
          expected: "a string with at most 50 code points",
        }),
      ),
    ).annotate({
      identifier: "ActionConfigurationMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ActionConfigurationMap = typeof ActionConfigurationMap.Type;

export const RuleConfigurationMap = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, RuleConfigurationValue).check(
    Schema.isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema.isMaxProperties(200).annotate({
      expected: "a value with at most 200 entries",
    }),
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(50).annotate({
          expected: "a string with at most 50 code points",
        }),
      ),
    ).annotate({
      identifier: "RuleConfigurationMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type RuleConfigurationMap = typeof RuleConfigurationMap.Type;

export const OutputArtifact = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: ArtifactName,
    files: Schema.optionalKey(
      Schema.Array(FilePath).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
    ),
  }).annotate({ identifier: "OutputArtifact" }),
);

export type OutputArtifact = typeof OutputArtifact.Type;

export const EnvironmentVariable = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: EnvironmentVariableName,
    value: EnvironmentVariableValue,
    type: Schema.optionalKey(EnvironmentVariableType),
  }).annotate({ identifier: "EnvironmentVariable" }),
);

export type EnvironmentVariable = typeof EnvironmentVariable.Type;

export const LambdaExecutorConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      lambdaFunctionArn: LambdaFunctionArn,
    }).annotate({ identifier: "LambdaExecutorConfiguration" }),
);

export type LambdaExecutorConfiguration =
  typeof LambdaExecutorConfiguration.Type;

export const JobWorkerExecutorConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      pollingAccounts: Schema.optionalKey(
        Schema.Array(AccountId).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(1000).annotate({
            expected: "a value with a length of at most 1000",
          }),
        ),
      ),
      pollingServicePrincipals: Schema.optionalKey(
        Schema.Array(ServicePrincipal).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(10).annotate({
            expected: "a value with a length of at most 10",
          }),
        ),
      ),
    }).annotate({ identifier: "JobWorkerExecutorConfiguration" }),
);

export type JobWorkerExecutorConfiguration =
  typeof JobWorkerExecutorConfiguration.Type;

export const ArtifactLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    type: Schema.optionalKey(ArtifactLocationType),
    s3Location: Schema.optionalKey(S3ArtifactLocation),
  }).annotate({ identifier: "ArtifactLocation" }),
);

export type ArtifactLocation = typeof ArtifactLocation.Type;

export const S3Location = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    bucket: Schema.optionalKey(S3Bucket),
    key: Schema.optionalKey(S3Key),
  }).annotate({ identifier: "S3Location" }),
);

export type S3Location = typeof S3Location.Type;

export const GitTagFilterCriteria = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    includes: Schema.optionalKey(
      Schema.Array(GitTagNamePattern).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(8).annotate({
          expected: "a value with a length of at most 8",
        }),
      ),
    ),
    excludes: Schema.optionalKey(
      Schema.Array(GitTagNamePattern).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(8).annotate({
          expected: "a value with a length of at most 8",
        }),
      ),
    ),
  }).annotate({ identifier: "GitTagFilterCriteria" }),
);

export type GitTagFilterCriteria = typeof GitTagFilterCriteria.Type;

export const GitBranchFilterCriteria = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    includes: Schema.optionalKey(
      Schema.Array(GitBranchNamePattern).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(8).annotate({
          expected: "a value with a length of at most 8",
        }),
      ),
    ),
    excludes: Schema.optionalKey(
      Schema.Array(GitBranchNamePattern).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(8).annotate({
          expected: "a value with a length of at most 8",
        }),
      ),
    ),
  }).annotate({ identifier: "GitBranchFilterCriteria" }),
);

export type GitBranchFilterCriteria = typeof GitBranchFilterCriteria.Type;

export const GitFilePathFilterCriteria = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    includes: Schema.optionalKey(
      Schema.Array(GitFilePathPattern).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(8).annotate({
          expected: "a value with a length of at most 8",
        }),
      ),
    ),
    excludes: Schema.optionalKey(
      Schema.Array(GitFilePathPattern).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(8).annotate({
          expected: "a value with a length of at most 8",
        }),
      ),
    ),
  }).annotate({ identifier: "GitFilePathFilterCriteria" }),
);

export type GitFilePathFilterCriteria = typeof GitFilePathFilterCriteria.Type;

export const ActionExecution = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    actionExecutionId: Schema.optionalKey(Schema.String),
    status: Schema.optionalKey(ActionExecutionStatus),
    summary: Schema.optionalKey(ExecutionSummary),
    lastStatusChange: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    token: Schema.optionalKey(Schema.String),
    lastUpdatedBy: Schema.optionalKey(Schema.String),
    externalExecutionId: Schema.optionalKey(ExecutionId),
    externalExecutionUrl: Schema.optionalKey(Url),
    percentComplete: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    errorDetails: Schema.optionalKey(ErrorDetails),
    logStreamARN: Schema.optionalKey(LogStreamARN),
  }).annotate({ identifier: "ActionExecution" }),
);

export type ActionExecution = typeof ActionExecution.Type;

export const ActionExecutionResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    externalExecutionId: Schema.optionalKey(Schema.String),
    externalExecutionSummary: Schema.optionalKey(Schema.String),
    externalExecutionUrl: Schema.optionalKey(Url),
    errorDetails: Schema.optionalKey(ErrorDetails),
    logStreamARN: Schema.optionalKey(LogStreamARN),
  }).annotate({ identifier: "ActionExecutionResult" }),
);

export type ActionExecutionResult = typeof ActionExecutionResult.Type;

export const RuleExecutionResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    externalExecutionId: Schema.optionalKey(Schema.String),
    externalExecutionSummary: Schema.optionalKey(Schema.String),
    externalExecutionUrl: Schema.optionalKey(Url),
    errorDetails: Schema.optionalKey(ErrorDetails),
  }).annotate({ identifier: "RuleExecutionResult" }),
);

export type RuleExecutionResult = typeof RuleExecutionResult.Type;

export const RuleExecution = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ruleExecutionId: Schema.optionalKey(RuleExecutionId),
    status: Schema.optionalKey(RuleExecutionStatus),
    summary: Schema.optionalKey(ExecutionSummary),
    lastStatusChange: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    token: Schema.optionalKey(RuleExecutionToken),
    lastUpdatedBy: Schema.optionalKey(Schema.String),
    externalExecutionId: Schema.optionalKey(ExecutionId),
    externalExecutionUrl: Schema.optionalKey(Url),
    errorDetails: Schema.optionalKey(ErrorDetails),
  }).annotate({ identifier: "RuleExecution" }),
);

export type RuleExecution = typeof RuleExecution.Type;

export const PipelineExecutionFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    succeededInStage: Schema.optionalKey(SucceededInStageFilter),
  }).annotate({ identifier: "PipelineExecutionFilter" }),
);

export type PipelineExecutionFilter = typeof PipelineExecutionFilter.Type;

export const PollForThirdPartyJobsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    actionTypeId: ActionTypeId,
    maxBatchSize: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
  }),
);

export type PollForThirdPartyJobsInput = typeof PollForThirdPartyJobsInput.Type;

export const PipelineContext = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    pipelineName: Schema.optionalKey(PipelineName),
    stage: Schema.optionalKey(StageContext),
    action: Schema.optionalKey(ActionContext),
    pipelineArn: Schema.optionalKey(PipelineArn),
    pipelineExecutionId: Schema.optionalKey(PipelineExecutionId),
  }).annotate({ identifier: "PipelineContext" }),
);

export type PipelineContext = typeof PipelineContext.Type;

export const ActionType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    id: ActionTypeId,
    settings: Schema.optionalKey(ActionTypeSettings),
    actionConfigurationProperties: Schema.optionalKey(
      Schema.Array(ActionConfigurationProperty).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
    ),
    inputArtifactDetails: ArtifactDetails,
    outputArtifactDetails: ArtifactDetails,
  }).annotate({ identifier: "ActionType" }),
);

export type ActionType = typeof ActionType.Type;

export const CreateCustomActionTypeInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      category: ActionCategory,
      provider: ActionProvider,
      version: Version,
      settings: Schema.optionalKey(ActionTypeSettings),
      configurationProperties: Schema.optionalKey(
        Schema.Array(ActionConfigurationProperty).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(10).annotate({
            expected: "a value with a length of at most 10",
          }),
        ),
      ),
      inputArtifactDetails: ArtifactDetails,
      outputArtifactDetails: ArtifactDetails,
      tags: Schema.optionalKey(Schema.Array(Tag)),
    }),
);

export type CreateCustomActionTypeInput =
  typeof CreateCustomActionTypeInput.Type;

export const ListTagsForResourceOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    tags: Schema.optionalKey(Schema.Array(Tag)),
    nextToken: Schema.optionalKey(NextToken),
  }),
);

export type ListTagsForResourceOutput = typeof ListTagsForResourceOutput.Type;

export const TagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    resourceArn: ResourceArn,
    tags: Schema.Array(Tag),
  }),
);

export type TagResourceInput = typeof TagResourceInput.Type;

export const ListPipelinesOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    pipelines: Schema.optionalKey(Schema.Array(PipelineSummary)),
    nextToken: Schema.optionalKey(NextToken),
  }),
);

export type ListPipelinesOutput = typeof ListPipelinesOutput.Type;

export const ListDeployActionExecutionTargetsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      pipelineName: Schema.optionalKey(PipelineName),
      actionExecutionId: Schema.String,
      filters: Schema.optionalKey(Schema.Array(TargetFilter)),
      maxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      nextToken: Schema.optionalKey(NextToken),
    }),
  );

export type ListDeployActionExecutionTargetsInput =
  typeof ListDeployActionExecutionTargetsInput.Type;

export const PollForJobsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    actionTypeId: ActionTypeId,
    maxBatchSize: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    queryParam: Schema.optionalKey(QueryParamMap),
  }),
);

export type PollForJobsInput = typeof PollForJobsInput.Type;

export const PollForThirdPartyJobsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      jobs: Schema.optionalKey(Schema.Array(ThirdPartyJob)),
    }),
);

export type PollForThirdPartyJobsOutput =
  typeof PollForThirdPartyJobsOutput.Type;

export const PutActionRevisionInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    pipelineName: PipelineName,
    stageName: StageName,
    actionName: ActionName,
    actionRevision: ActionRevision,
  }),
);

export type PutActionRevisionInput = typeof PutActionRevisionInput.Type;

export const PutApprovalResultInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    pipelineName: PipelineName,
    stageName: StageName,
    actionName: ActionName,
    result: ApprovalResult,
    token: ApprovalToken,
  }),
);

export type PutApprovalResultInput = typeof PutApprovalResultInput.Type;

export const PutJobFailureResultInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    jobId: JobId,
    failureDetails: FailureDetails,
  }),
);

export type PutJobFailureResultInput = typeof PutJobFailureResultInput.Type;

export const PutThirdPartyJobFailureResultInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      jobId: ThirdPartyJobId,
      clientToken: ClientToken,
      failureDetails: FailureDetails,
    }),
  );

export type PutThirdPartyJobFailureResultInput =
  typeof PutThirdPartyJobFailureResultInput.Type;

export const PutJobSuccessResultInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    jobId: JobId,
    currentRevision: Schema.optionalKey(CurrentRevision),
    continuationToken: Schema.optionalKey(ContinuationToken),
    executionDetails: Schema.optionalKey(ExecutionDetails),
    outputVariables: Schema.optionalKey(OutputVariablesMap),
  }),
);

export type PutJobSuccessResultInput = typeof PutJobSuccessResultInput.Type;

export const PutThirdPartyJobSuccessResultInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      jobId: ThirdPartyJobId,
      clientToken: ClientToken,
      currentRevision: Schema.optionalKey(CurrentRevision),
      continuationToken: Schema.optionalKey(ContinuationToken),
      executionDetails: Schema.optionalKey(ExecutionDetails),
    }),
  );

export type PutThirdPartyJobSuccessResultInput =
  typeof PutThirdPartyJobSuccessResultInput.Type;

export const StartPipelineExecutionInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      name: PipelineName,
      variables: Schema.optionalKey(
        Schema.Array(PipelineVariable).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
      ),
      clientRequestToken: Schema.optionalKey(ClientRequestToken),
      sourceRevisions: Schema.optionalKey(
        Schema.Array(SourceRevisionOverride).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
      ),
    }),
);

export type StartPipelineExecutionInput =
  typeof StartPipelineExecutionInput.Type;

export const PipelineExecution = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    pipelineName: Schema.optionalKey(PipelineName),
    pipelineVersion: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    pipelineExecutionId: Schema.optionalKey(PipelineExecutionId),
    status: Schema.optionalKey(PipelineExecutionStatus),
    statusSummary: Schema.optionalKey(Schema.String),
    artifactRevisions: Schema.optionalKey(Schema.Array(ArtifactRevision)),
    variables: Schema.optionalKey(Schema.Array(ResolvedPipelineVariable)),
    trigger: Schema.optionalKey(ExecutionTrigger),
    executionMode: Schema.optionalKey(ExecutionMode),
    executionType: Schema.optionalKey(ExecutionType),
    rollbackMetadata: Schema.optionalKey(PipelineRollbackMetadata),
  }).annotate({ identifier: "PipelineExecution" }),
);

export type PipelineExecution = typeof PipelineExecution.Type;

export const PipelineExecutionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    pipelineExecutionId: Schema.optionalKey(PipelineExecutionId),
    status: Schema.optionalKey(PipelineExecutionStatus),
    statusSummary: Schema.optionalKey(Schema.String),
    startTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    lastUpdateTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    sourceRevisions: Schema.optionalKey(Schema.Array(SourceRevision)),
    trigger: Schema.optionalKey(ExecutionTrigger),
    stopTrigger: Schema.optionalKey(StopExecutionTrigger),
    executionMode: Schema.optionalKey(ExecutionMode),
    executionType: Schema.optionalKey(ExecutionType),
    rollbackMetadata: Schema.optionalKey(PipelineRollbackMetadata),
  }).annotate({ identifier: "PipelineExecutionSummary" }),
);

export type PipelineExecutionSummary = typeof PipelineExecutionSummary.Type;

export const ActionExecutionFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    pipelineExecutionId: Schema.optionalKey(PipelineExecutionId),
    latestInPipelineExecution: Schema.optionalKey(
      LatestInPipelineExecutionFilter,
    ),
  }).annotate({ identifier: "ActionExecutionFilter" }),
);

export type ActionExecutionFilter = typeof ActionExecutionFilter.Type;

export const RuleExecutionFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    pipelineExecutionId: Schema.optionalKey(PipelineExecutionId),
    latestInPipelineExecution: Schema.optionalKey(
      LatestInPipelineExecutionFilter,
    ),
  }).annotate({ identifier: "RuleExecutionFilter" }),
);

export type RuleExecutionFilter = typeof RuleExecutionFilter.Type;

export const DeployActionExecutionTarget = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      targetId: Schema.optionalKey(Schema.String),
      targetType: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(Schema.String),
      startTime: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      endTime: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      events: Schema.optionalKey(Schema.Array(DeployTargetEvent)),
    }).annotate({ identifier: "DeployActionExecutionTarget" }),
);

export type DeployActionExecutionTarget =
  typeof DeployActionExecutionTarget.Type;

export const RuleType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    id: RuleTypeId,
    settings: Schema.optionalKey(RuleTypeSettings),
    ruleConfigurationProperties: Schema.optionalKey(
      Schema.Array(RuleConfigurationProperty).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
    ),
    inputArtifactDetails: ArtifactDetails,
  }).annotate({ identifier: "RuleType" }),
);

export type RuleType = typeof RuleType.Type;

export const WebhookDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: WebhookName,
    targetPipeline: PipelineName,
    targetAction: ActionName,
    filters: Schema.Array(WebhookFilterRule).check(
      Schema.isMinLength(0).annotate({
        expected: "a value with a length of at least 0",
      }),
      Schema.isMaxLength(5).annotate({
        expected: "a value with a length of at most 5",
      }),
    ),
    authentication: WebhookAuthenticationType,
    authenticationConfiguration: WebhookAuthConfiguration,
  }).annotate({ identifier: "WebhookDefinition" }),
);

export type WebhookDefinition = typeof WebhookDefinition.Type;

export const ArtifactStore = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    type: ArtifactStoreType,
    location: ArtifactStoreLocation,
    encryptionKey: Schema.optionalKey(EncryptionKey),
  }).annotate({ identifier: "ArtifactStore" }),
);

export type ArtifactStore = typeof ArtifactStore.Type;

export const ActionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    configuration: Schema.optionalKey(ActionConfigurationMap),
  }).annotate({ identifier: "ActionConfiguration" }),
);

export type ActionConfiguration = typeof ActionConfiguration.Type;

export const RuleDeclaration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: RuleName,
    ruleTypeId: RuleTypeId,
    configuration: Schema.optionalKey(RuleConfigurationMap),
    commands: Schema.optionalKey(
      Schema.Array(Command).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    inputArtifacts: Schema.optionalKey(Schema.Array(InputArtifact)),
    roleArn: Schema.optionalKey(RoleArn),
    region: Schema.optionalKey(AWSRegionName),
    timeoutInMinutes: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
        Schema.isLessThanOrEqualTo(86400).annotate({
          expected: "a value less than or equal to 86400",
        }),
      ),
    ),
  }).annotate({ identifier: "RuleDeclaration" }),
);

export type RuleDeclaration = typeof RuleDeclaration.Type;

export const ActionDeclaration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: ActionName,
    actionTypeId: ActionTypeId,
    runOrder: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(999).annotate({
          expected: "a value less than or equal to 999",
        }),
      ),
    ),
    configuration: Schema.optionalKey(ActionConfigurationMap),
    commands: Schema.optionalKey(
      Schema.Array(Command).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    outputArtifacts: Schema.optionalKey(Schema.Array(OutputArtifact)),
    inputArtifacts: Schema.optionalKey(Schema.Array(InputArtifact)),
    outputVariables: Schema.optionalKey(
      Schema.Array(OutputVariable).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(15).annotate({
          expected: "a value with a length of at most 15",
        }),
      ),
    ),
    roleArn: Schema.optionalKey(RoleArn),
    region: Schema.optionalKey(AWSRegionName),
    namespace: Schema.optionalKey(ActionNamespace),
    timeoutInMinutes: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
        Schema.isLessThanOrEqualTo(86400).annotate({
          expected: "a value less than or equal to 86400",
        }),
      ),
    ),
    environmentVariables: Schema.optionalKey(
      Schema.Array(EnvironmentVariable).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
    ),
  }).annotate({ identifier: "ActionDeclaration" }),
);

export type ActionDeclaration = typeof ActionDeclaration.Type;

export const ExecutorConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    lambdaExecutorConfiguration: Schema.optionalKey(
      LambdaExecutorConfiguration,
    ),
    jobWorkerExecutorConfiguration: Schema.optionalKey(
      JobWorkerExecutorConfiguration,
    ),
  }).annotate({ identifier: "ExecutorConfiguration" }),
);

export type ExecutorConfiguration = typeof ExecutorConfiguration.Type;

export const Artifact = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: Schema.optionalKey(ArtifactName),
    revision: Schema.optionalKey(Revision),
    location: Schema.optionalKey(ArtifactLocation),
  }).annotate({ identifier: "Artifact" }),
);

export type Artifact = typeof Artifact.Type;

export const ArtifactDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: Schema.optionalKey(ArtifactName),
    s3location: Schema.optionalKey(S3Location),
  }).annotate({ identifier: "ArtifactDetail" }),
);

export type ArtifactDetail = typeof ArtifactDetail.Type;

export const GitPushFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    tags: Schema.optionalKey(GitTagFilterCriteria),
    branches: Schema.optionalKey(GitBranchFilterCriteria),
    filePaths: Schema.optionalKey(GitFilePathFilterCriteria),
  }).annotate({ identifier: "GitPushFilter" }),
);

export type GitPushFilter = typeof GitPushFilter.Type;

export const GitPullRequestFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    events: Schema.optionalKey(
      Schema.Array(GitPullRequestEventType).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(3).annotate({
          expected: "a value with a length of at most 3",
        }),
      ),
    ),
    branches: Schema.optionalKey(GitBranchFilterCriteria),
    filePaths: Schema.optionalKey(GitFilePathFilterCriteria),
  }).annotate({ identifier: "GitPullRequestFilter" }),
);

export type GitPullRequestFilter = typeof GitPullRequestFilter.Type;

export const ActionState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    actionName: Schema.optionalKey(ActionName),
    currentRevision: Schema.optionalKey(ActionRevision),
    latestExecution: Schema.optionalKey(ActionExecution),
    entityUrl: Schema.optionalKey(Url),
    revisionUrl: Schema.optionalKey(Url),
  }).annotate({ identifier: "ActionState" }),
);

export type ActionState = typeof ActionState.Type;

export const RuleExecutionOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    executionResult: Schema.optionalKey(RuleExecutionResult),
  }).annotate({ identifier: "RuleExecutionOutput" }),
);

export type RuleExecutionOutput = typeof RuleExecutionOutput.Type;

export const RuleState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ruleName: Schema.optionalKey(RuleName),
    currentRevision: Schema.optionalKey(RuleRevision),
    latestExecution: Schema.optionalKey(RuleExecution),
    entityUrl: Schema.optionalKey(Url),
    revisionUrl: Schema.optionalKey(Url),
  }).annotate({ identifier: "RuleState" }),
);

export type RuleState = typeof RuleState.Type;

export const ListPipelineExecutionsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      pipelineName: PipelineName,
      maxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      filter: Schema.optionalKey(PipelineExecutionFilter),
      nextToken: Schema.optionalKey(NextToken),
    }),
);

export type ListPipelineExecutionsInput =
  typeof ListPipelineExecutionsInput.Type;

export const CreateCustomActionTypeOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      actionType: ActionType,
      tags: Schema.optionalKey(Schema.Array(Tag)),
    }),
);

export type CreateCustomActionTypeOutput =
  typeof CreateCustomActionTypeOutput.Type;

export const ListActionTypesOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    actionTypes: Schema.Array(ActionType),
    nextToken: Schema.optionalKey(NextToken),
  }),
);

export type ListActionTypesOutput = typeof ListActionTypesOutput.Type;

export const GetPipelineExecutionOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    pipelineExecution: Schema.optionalKey(PipelineExecution),
  }),
);

export type GetPipelineExecutionOutput = typeof GetPipelineExecutionOutput.Type;

export const ListPipelineExecutionsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      pipelineExecutionSummaries: Schema.optionalKey(
        Schema.Array(PipelineExecutionSummary),
      ),
      nextToken: Schema.optionalKey(NextToken),
    }),
);

export type ListPipelineExecutionsOutput =
  typeof ListPipelineExecutionsOutput.Type;

export const ListActionExecutionsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    pipelineName: PipelineName,
    filter: Schema.optionalKey(ActionExecutionFilter),
    maxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    nextToken: Schema.optionalKey(NextToken),
  }),
);

export type ListActionExecutionsInput = typeof ListActionExecutionsInput.Type;

export const ListRuleExecutionsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    pipelineName: PipelineName,
    filter: Schema.optionalKey(RuleExecutionFilter),
    maxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    nextToken: Schema.optionalKey(NextToken),
  }),
);

export type ListRuleExecutionsInput = typeof ListRuleExecutionsInput.Type;

export const ListDeployActionExecutionTargetsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      targets: Schema.optionalKey(Schema.Array(DeployActionExecutionTarget)),
      nextToken: Schema.optionalKey(NextToken),
    }),
  );

export type ListDeployActionExecutionTargetsOutput =
  typeof ListDeployActionExecutionTargetsOutput.Type;

export const ListRuleTypesOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ruleTypes: Schema.Array(RuleType),
  }),
);

export type ListRuleTypesOutput = typeof ListRuleTypesOutput.Type;

export const PutWebhookInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    webhook: WebhookDefinition,
    tags: Schema.optionalKey(Schema.Array(Tag)),
  }),
);

export type PutWebhookInput = typeof PutWebhookInput.Type;

export const ListWebhookItem = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    definition: WebhookDefinition,
    url: WebhookUrl,
    errorMessage: Schema.optionalKey(Schema.String),
    errorCode: Schema.optionalKey(Schema.String),
    lastTriggered: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    arn: Schema.optionalKey(Schema.String),
    tags: Schema.optionalKey(Schema.Array(Tag)),
  }).annotate({ identifier: "ListWebhookItem" }),
);

export type ListWebhookItem = typeof ListWebhookItem.Type;

export const ArtifactStoreMap = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, ArtifactStore).check(
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinCodePoints(4).annotate({
          expected: "a string with at least 4 code points",
        }),
        Schema.isMaxCodePoints(30).annotate({
          expected: "a string with at most 30 code points",
        }),
      ),
    ).annotate({
      identifier: "ArtifactStoreMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ArtifactStoreMap = typeof ArtifactStoreMap.Type;

export const Condition = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    result: Schema.optionalKey(Result),
    rules: Schema.optionalKey(
      Schema.Array(RuleDeclaration).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
    ),
  }).annotate({ identifier: "Condition" }),
);

export type Condition = typeof Condition.Type;

export const ActionTypeExecutor = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    configuration: ExecutorConfiguration,
    type: ExecutorType,
    policyStatementsTemplate: Schema.optionalKey(PolicyStatementsTemplate),
    jobTimeout: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(60).annotate({
          expected: "a value greater than or equal to 60",
        }),
        Schema.isLessThanOrEqualTo(43200).annotate({
          expected: "a value less than or equal to 43200",
        }),
      ),
    ),
  }).annotate({ identifier: "ActionTypeExecutor" }),
);

export type ActionTypeExecutor = typeof ActionTypeExecutor.Type;

export const JobData = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    actionTypeId: Schema.optionalKey(ActionTypeId),
    actionConfiguration: Schema.optionalKey(ActionConfiguration),
    pipelineContext: Schema.optionalKey(PipelineContext),
    inputArtifacts: Schema.optionalKey(Schema.Array(Artifact)),
    outputArtifacts: Schema.optionalKey(Schema.Array(Artifact)),
    artifactCredentials: Schema.optionalKey(AWSSessionCredentials),
    continuationToken: Schema.optionalKey(ContinuationToken),
    encryptionKey: Schema.optionalKey(EncryptionKey),
  }).annotate({ identifier: "JobData" }),
);

export type JobData = typeof JobData.Type;

export const ThirdPartyJobData = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    actionTypeId: Schema.optionalKey(ActionTypeId),
    actionConfiguration: Schema.optionalKey(ActionConfiguration),
    pipelineContext: Schema.optionalKey(PipelineContext),
    inputArtifacts: Schema.optionalKey(Schema.Array(Artifact)),
    outputArtifacts: Schema.optionalKey(Schema.Array(Artifact)),
    artifactCredentials: Schema.optionalKey(AWSSessionCredentials),
    continuationToken: Schema.optionalKey(ContinuationToken),
    encryptionKey: Schema.optionalKey(EncryptionKey),
  }).annotate({ identifier: "ThirdPartyJobData" }),
);

export type ThirdPartyJobData = typeof ThirdPartyJobData.Type;

export const ActionExecutionInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    actionTypeId: Schema.optionalKey(ActionTypeId),
    configuration: Schema.optionalKey(ActionConfigurationMap),
    resolvedConfiguration: Schema.optionalKey(ResolvedActionConfigurationMap),
    roleArn: Schema.optionalKey(RoleArn),
    region: Schema.optionalKey(AWSRegionName),
    inputArtifacts: Schema.optionalKey(Schema.Array(ArtifactDetail)),
    namespace: Schema.optionalKey(ActionNamespace),
  }).annotate({ identifier: "ActionExecutionInput" }),
);

export type ActionExecutionInput = typeof ActionExecutionInput.Type;

export const ActionExecutionOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    outputArtifacts: Schema.optionalKey(Schema.Array(ArtifactDetail)),
    executionResult: Schema.optionalKey(ActionExecutionResult),
    outputVariables: Schema.optionalKey(OutputVariablesMap),
  }).annotate({ identifier: "ActionExecutionOutput" }),
);

export type ActionExecutionOutput = typeof ActionExecutionOutput.Type;

export const RuleExecutionInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ruleTypeId: Schema.optionalKey(RuleTypeId),
    configuration: Schema.optionalKey(RuleConfigurationMap),
    resolvedConfiguration: Schema.optionalKey(ResolvedRuleConfigurationMap),
    roleArn: Schema.optionalKey(RoleArn),
    region: Schema.optionalKey(AWSRegionName),
    inputArtifacts: Schema.optionalKey(Schema.Array(ArtifactDetail)),
  }).annotate({ identifier: "RuleExecutionInput" }),
);

export type RuleExecutionInput = typeof RuleExecutionInput.Type;

export const GitConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    sourceActionName: ActionName,
    push: Schema.optionalKey(
      Schema.Array(GitPushFilter).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(3).annotate({
          expected: "a value with a length of at most 3",
        }),
      ),
    ),
    pullRequest: Schema.optionalKey(
      Schema.Array(GitPullRequestFilter).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(3).annotate({
          expected: "a value with a length of at most 3",
        }),
      ),
    ),
  }).annotate({ identifier: "GitConfiguration" }),
);

export type GitConfiguration = typeof GitConfiguration.Type;

export const ConditionState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    latestExecution: Schema.optionalKey(ConditionExecution),
    ruleStates: Schema.optionalKey(Schema.Array(RuleState)),
  }).annotate({ identifier: "ConditionState" }),
);

export type ConditionState = typeof ConditionState.Type;

export const ListWebhooksOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    webhooks: Schema.optionalKey(Schema.Array(ListWebhookItem)),
    NextToken: Schema.optionalKey(NextToken),
  }),
);

export type ListWebhooksOutput = typeof ListWebhooksOutput.Type;

export const PutWebhookOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    webhook: Schema.optionalKey(ListWebhookItem),
  }),
);

export type PutWebhookOutput = typeof PutWebhookOutput.Type;

export const FailureConditions = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    result: Schema.optionalKey(Result),
    retryConfiguration: Schema.optionalKey(RetryConfiguration),
    conditions: Schema.optionalKey(
      Schema.Array(Condition).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
    ),
  }).annotate({ identifier: "FailureConditions" }),
);

export type FailureConditions = typeof FailureConditions.Type;

export const SuccessConditions = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    conditions: Schema.Array(Condition).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(1).annotate({
        expected: "a value with a length of at most 1",
      }),
    ),
  }).annotate({ identifier: "SuccessConditions" }),
);

export type SuccessConditions = typeof SuccessConditions.Type;

export const BeforeEntryConditions = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    conditions: Schema.Array(Condition).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(1).annotate({
        expected: "a value with a length of at most 1",
      }),
    ),
  }).annotate({ identifier: "BeforeEntryConditions" }),
);

export type BeforeEntryConditions = typeof BeforeEntryConditions.Type;

export const ActionTypeDeclaration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    description: Schema.optionalKey(ActionTypeDescription),
    executor: ActionTypeExecutor,
    id: ActionTypeIdentifier,
    inputArtifactDetails: ActionTypeArtifactDetails,
    outputArtifactDetails: ActionTypeArtifactDetails,
    permissions: Schema.optionalKey(ActionTypePermissions),
    properties: Schema.optionalKey(
      Schema.Array(ActionTypeProperty).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
    ),
    urls: Schema.optionalKey(ActionTypeUrls),
  }).annotate({ identifier: "ActionTypeDeclaration" }),
);

export type ActionTypeDeclaration = typeof ActionTypeDeclaration.Type;

export const JobDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    id: Schema.optionalKey(JobId),
    data: Schema.optionalKey(JobData),
    accountId: Schema.optionalKey(AccountId),
  }).annotate({ identifier: "JobDetails" }),
);

export type JobDetails = typeof JobDetails.Type;

export const Job = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    id: Schema.optionalKey(JobId),
    data: Schema.optionalKey(JobData),
    nonce: Schema.optionalKey(Nonce),
    accountId: Schema.optionalKey(AccountId),
  }).annotate({ identifier: "Job" }),
);

export type Job = typeof Job.Type;

export const ThirdPartyJobDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    id: Schema.optionalKey(ThirdPartyJobId),
    data: Schema.optionalKey(ThirdPartyJobData),
    nonce: Schema.optionalKey(Nonce),
  }).annotate({ identifier: "ThirdPartyJobDetails" }),
);

export type ThirdPartyJobDetails = typeof ThirdPartyJobDetails.Type;

export const ActionExecutionDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    pipelineExecutionId: Schema.optionalKey(PipelineExecutionId),
    actionExecutionId: Schema.optionalKey(Schema.String),
    pipelineVersion: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    stageName: Schema.optionalKey(StageName),
    actionName: Schema.optionalKey(ActionName),
    startTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    lastUpdateTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    updatedBy: Schema.optionalKey(Schema.String),
    status: Schema.optionalKey(ActionExecutionStatus),
    input: Schema.optionalKey(ActionExecutionInput),
    output: Schema.optionalKey(ActionExecutionOutput),
  }).annotate({ identifier: "ActionExecutionDetail" }),
);

export type ActionExecutionDetail = typeof ActionExecutionDetail.Type;

export const RuleExecutionDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    pipelineExecutionId: Schema.optionalKey(PipelineExecutionId),
    ruleExecutionId: Schema.optionalKey(RuleExecutionId),
    pipelineVersion: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    stageName: Schema.optionalKey(StageName),
    ruleName: Schema.optionalKey(RuleName),
    startTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    lastUpdateTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    updatedBy: Schema.optionalKey(Schema.String),
    status: Schema.optionalKey(RuleExecutionStatus),
    input: Schema.optionalKey(RuleExecutionInput),
    output: Schema.optionalKey(RuleExecutionOutput),
  }).annotate({ identifier: "RuleExecutionDetail" }),
);

export type RuleExecutionDetail = typeof RuleExecutionDetail.Type;

export const PipelineTriggerDeclaration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    providerType: PipelineTriggerProviderType,
    gitConfiguration: GitConfiguration,
  }).annotate({ identifier: "PipelineTriggerDeclaration" }),
);

export type PipelineTriggerDeclaration = typeof PipelineTriggerDeclaration.Type;

export const StageConditionState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    latestExecution: Schema.optionalKey(StageConditionsExecution),
    conditionStates: Schema.optionalKey(Schema.Array(ConditionState)),
  }).annotate({ identifier: "StageConditionState" }),
);

export type StageConditionState = typeof StageConditionState.Type;

export const StageDeclaration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: StageName,
    blockers: Schema.optionalKey(Schema.Array(BlockerDeclaration)),
    actions: Schema.Array(ActionDeclaration),
    onFailure: Schema.optionalKey(FailureConditions),
    onSuccess: Schema.optionalKey(SuccessConditions),
    beforeEntry: Schema.optionalKey(BeforeEntryConditions),
  }).annotate({ identifier: "StageDeclaration" }),
);

export type StageDeclaration = typeof StageDeclaration.Type;

export const GetActionTypeOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    actionType: Schema.optionalKey(ActionTypeDeclaration),
  }),
);

export type GetActionTypeOutput = typeof GetActionTypeOutput.Type;

export const UpdateActionTypeInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    actionType: ActionTypeDeclaration,
  }),
);

export type UpdateActionTypeInput = typeof UpdateActionTypeInput.Type;

export const GetJobDetailsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    jobDetails: Schema.optionalKey(JobDetails),
  }),
);

export type GetJobDetailsOutput = typeof GetJobDetailsOutput.Type;

export const PollForJobsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    jobs: Schema.optionalKey(Schema.Array(Job)),
  }),
);

export type PollForJobsOutput = typeof PollForJobsOutput.Type;

export const GetThirdPartyJobDetailsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      jobDetails: Schema.optionalKey(ThirdPartyJobDetails),
    }),
);

export type GetThirdPartyJobDetailsOutput =
  typeof GetThirdPartyJobDetailsOutput.Type;

export const ListActionExecutionsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    actionExecutionDetails: Schema.optionalKey(
      Schema.Array(ActionExecutionDetail),
    ),
    nextToken: Schema.optionalKey(NextToken),
  }),
);

export type ListActionExecutionsOutput = typeof ListActionExecutionsOutput.Type;

export const ListRuleExecutionsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ruleExecutionDetails: Schema.optionalKey(Schema.Array(RuleExecutionDetail)),
    nextToken: Schema.optionalKey(NextToken),
  }),
);

export type ListRuleExecutionsOutput = typeof ListRuleExecutionsOutput.Type;

export const StageState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    stageName: Schema.optionalKey(StageName),
    inboundExecution: Schema.optionalKey(StageExecution),
    inboundExecutions: Schema.optionalKey(Schema.Array(StageExecution)),
    inboundTransitionState: Schema.optionalKey(TransitionState),
    actionStates: Schema.optionalKey(Schema.Array(ActionState)),
    latestExecution: Schema.optionalKey(StageExecution),
    beforeEntryConditionState: Schema.optionalKey(StageConditionState),
    onSuccessConditionState: Schema.optionalKey(StageConditionState),
    onFailureConditionState: Schema.optionalKey(StageConditionState),
    retryStageMetadata: Schema.optionalKey(RetryStageMetadata),
  }).annotate({ identifier: "StageState" }),
);

export type StageState = typeof StageState.Type;

export const PipelineDeclaration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: PipelineName,
    roleArn: RoleArn,
    artifactStore: Schema.optionalKey(ArtifactStore),
    artifactStores: Schema.optionalKey(ArtifactStoreMap),
    stages: Schema.Array(StageDeclaration),
    version: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    executionMode: Schema.optionalKey(ExecutionMode),
    pipelineType: Schema.optionalKey(PipelineType),
    variables: Schema.optionalKey(
      Schema.Array(PipelineVariableDeclaration).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    triggers: Schema.optionalKey(
      Schema.Array(PipelineTriggerDeclaration).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
  }).annotate({ identifier: "PipelineDeclaration" }),
);

export type PipelineDeclaration = typeof PipelineDeclaration.Type;

export const GetPipelineStateOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    pipelineName: Schema.optionalKey(PipelineName),
    pipelineVersion: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    stageStates: Schema.optionalKey(Schema.Array(StageState)),
    created: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    updated: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }),
);

export type GetPipelineStateOutput = typeof GetPipelineStateOutput.Type;

export const CreatePipelineInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    pipeline: PipelineDeclaration,
    tags: Schema.optionalKey(Schema.Array(Tag)),
  }),
);

export type CreatePipelineInput = typeof CreatePipelineInput.Type;

export const CreatePipelineOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    pipeline: Schema.optionalKey(PipelineDeclaration),
    tags: Schema.optionalKey(Schema.Array(Tag)),
  }),
);

export type CreatePipelineOutput = typeof CreatePipelineOutput.Type;

export const GetPipelineOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    pipeline: Schema.optionalKey(PipelineDeclaration),
    metadata: Schema.optionalKey(PipelineMetadata),
  }),
);

export type GetPipelineOutput = typeof GetPipelineOutput.Type;

export const UpdatePipelineInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    pipeline: PipelineDeclaration,
  }),
);

export type UpdatePipelineInput = typeof UpdatePipelineInput.Type;

export const UpdatePipelineOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    pipeline: Schema.optionalKey(PipelineDeclaration),
  }),
);

export type UpdatePipelineOutput = typeof UpdatePipelineOutput.Type;
