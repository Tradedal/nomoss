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
  suspend as Schema_suspend,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\x21-\\x7E]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-zA-Z-]*:arc-region-switch::[0-9]{12}:plan\\/([a-zA-Z0-9](?:[a-zA-Z0-9-]{0,30}[a-zA-Z0-9])?):([a-z0-9]{6})$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-zA-Z0-9-]*:iam::[0-9]{12}:role\\/.+$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,30}[a-zA-Z0-9])?$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z]{2}-[a-z-]+-\\d+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^P(?!$)(\\d+Y)?(\\d+M)?(\\d+D)?(T(?=\\d)(\\d+H)?(\\d+M)?(\\d+S)?)?$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-z]{2}(-[a-z]+)+-[0-9]+\\/[0-9a-fA-F]{16}$", "u"),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\d{12}$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(?:s3:\\/\\/)?[a-z0-9][a-z0-9-]{1,61}[a-z0-9](?:\\/[^/ ][^/]*)*\\/?$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z][0-9A-Za-z-:._]*$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-zA-Z-]*:rds:[a-z0-9-]+:\\d{12}:cluster:[A-Za-z][0-9A-Za-z-:._]*$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-zA-Z-]*:rds:[a-z0-9-]+:\\d{12}:cluster:[a-zA-Z0-9][a-zA-Z0-9-_]{0,99}$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z][0-9A-Za-z-]*$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-zA-Z-]*:autoscaling:[a-z0-9-]+:\\d{12}:autoScalingGroup:[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}:autoScalingGroupName\\/[\\S\\s]{1,255}$",
      "u",
    ),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-zA-Z-]*:ecs:[a-z0-9-]+:\\d{12}:cluster\\/[a-zA-Z0-9_-]{1,255}$",
      "u",
    ),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-zA-Z-]*:ecs:[a-z0-9-]+:\\d{12}:service\\/[a-zA-Z0-9_-]+\\/[a-zA-Z0-9_-]{1,255}$",
      "u",
    ),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-zA-Z-]*:eks:[a-z0-9-]+:\\d{12}:cluster\\/[a-zA-Z0-9][a-zA-Z0-9-_]{0,99}$",
      "u",
    ),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-zA-Z-]*:rds:[a-z0-9-]+:\\d{12}:db:[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*$",
      "u",
    ),
  ),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-zA-Z-]*:rds:[a-z0-9-]+:\\d{12}:db:[A-Za-z][0-9A-Za-z-]{0,62}$",
      "u",
    ),
  ),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-zA-Z-]*:rds:[a-z0-9-]+:\\d{12}:cluster:[A-Za-z][0-9A-Za-z-]{0,62}$",
      "u",
    ),
  ),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-zA-Z-]*:lambda:[a-z0-9-]+:\\d{12}:event-source-mapping:[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9\\-]+:ssm:[a-z0-9\\-]+:([0-9]{12})?:document\\/[a-zA-Z0-9_.\\-]+$",
      "u",
    ),
  ),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([$]LATEST|[$]DEFAULT|[1-9][0-9]*)$", "u"),
  ),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-z0-9][a-z0-9-]{0,61}[a-z0-9]$", "u"),
  ),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[\\p{L}\\p{Z}\\p{N}_.:/=\\-@]*$", "u"),
  ),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^.{1,65535}$", "u")),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
  }),
);

export type AccessDeniedException = {
  readonly message: typeof Schema_String.Type;
};

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = {
  readonly message: typeof Schema_String.Type;
};

export const IllegalStateException = AccessDeniedException;

export type IllegalStateException = {
  readonly message: typeof Schema_String.Type;
};

export const IllegalArgumentException = AccessDeniedException;

export type IllegalArgumentException = {
  readonly message: typeof Schema_String.Type;
};

export const InternalServerException = AccessDeniedException;

export type InternalServerException = {
  readonly message: typeof Schema_String.Type;
};

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    resourceId: Schema_optionalKey(Schema_String),
    resourceType: Schema_optionalKey(Schema_String),
  }),
);

export type ConflictException = {
  readonly message: typeof Schema_String.Type;
  readonly resourceId?: typeof Schema_String.Type;
  readonly resourceType?: typeof Schema_String.Type;
};

export const PlanArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_2.annotate({ identifier: "PlanArn" })),
);

export type PlanArn = typeof Schema_String.Type;

export const Approval = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("approve"), Schema_Literal("decline")]).annotate(
    { identifier: "Approval" },
  ),
);

export type Approval = "approve" | "decline";

export const ExecutionComment = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMaxCodePoints(1024).annotate({ identifier: "ExecutionComment" }),
  ),
);

export type ExecutionComment = typeof Schema_String.Type;

export const IamRoleArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_3.annotate({ identifier: "IamRoleArn" })),
);

export type IamRoleArn = typeof Schema_String.Type;

export const PlanName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(32),
    schemaPattern_4.annotate({ identifier: "PlanName" }),
  ),
);

export type PlanName = typeof Schema_String.Type;

export const Region = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_5.annotate({ identifier: "Region" })),
);

export type Region = typeof Schema_String.Type;

export const RecoveryApproach = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("activeActive"),
    Schema_Literal("activePassive"),
  ]).annotate({ identifier: "RecoveryApproach" }),
);

export type RecoveryApproach = "activeActive" | "activePassive";

export const NextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048).annotate({ identifier: "NextToken" }),
  ),
);

export type NextToken = typeof Schema_String.Type;

export const EvaluationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("passed"),
    Schema_Literal("actionRequired"),
    Schema_Literal("pendingEvaluation"),
    Schema_Literal("unknown"),
  ]).annotate({ identifier: "EvaluationStatus" }),
);

export type EvaluationStatus =
  | "passed"
  | "actionRequired"
  | "pendingEvaluation"
  | "unknown";

export const ExecutionMode: Schema_Codec<ExecutionMode> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("graceful"),
      Schema_Literal("ungraceful"),
    ]).annotate({ identifier: "ExecutionMode" }),
  );

export type ExecutionMode = "graceful" | "ungraceful";

export const ExecutionState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("inProgress"),
    Schema_Literal("pausedByFailedStep"),
    Schema_Literal("pausedByOperator"),
    Schema_Literal("completed"),
    Schema_Literal("completedWithExceptions"),
    Schema_Literal("canceled"),
    Schema_Literal("planExecutionTimedOut"),
    Schema_Literal("pendingManualApproval"),
    Schema_Literal("failed"),
    Schema_Literal("pending"),
    Schema_Literal("completedMonitoringApplicationHealth"),
  ]).annotate({ identifier: "ExecutionState" }),
);

export type ExecutionState =
  | "inProgress"
  | "pausedByFailedStep"
  | "pausedByOperator"
  | "completed"
  | "completedWithExceptions"
  | "canceled"
  | "planExecutionTimedOut"
  | "pendingManualApproval"
  | "failed"
  | "pending"
  | "completedMonitoringApplicationHealth";

export const ExecutionAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("activate"),
    Schema_Literal("deactivate"),
    Schema_Literal("postRecovery"),
  ]).annotate({ identifier: "ExecutionAction" }),
);

export type ExecutionAction = "activate" | "deactivate" | "postRecovery";

export const Duration = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_6.annotate({ identifier: "Duration" })),
);

export type Duration = typeof Schema_String.Type;

export const Route53HostedZoneId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(32).annotate({ identifier: "Route53HostedZoneId" }),
  ),
);

export type Route53HostedZoneId = typeof Schema_String.Type;

export const Route53RecordName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024).annotate({ identifier: "Route53RecordName" }),
  ),
);

export type Route53RecordName = typeof Schema_String.Type;

export const RecoveryExecutionId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_7.annotate({ identifier: "RecoveryExecutionId" }),
  ),
);

export type RecoveryExecutionId = typeof Schema_String.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128).annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof Schema_String.Type;

export const UpdatePlanExecutionAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("switchToGraceful"),
    Schema_Literal("switchToUngraceful"),
    Schema_Literal("pause"),
    Schema_Literal("resume"),
  ]).annotate({ identifier: "UpdatePlanExecutionAction" }),
);

export type UpdatePlanExecutionAction =
  | "switchToGraceful"
  | "switchToUngraceful"
  | "pause"
  | "resume";

export const UpdatePlanExecutionStepAction = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("switchToUngraceful"),
      Schema_Literal("skip"),
    ]).annotate({ identifier: "UpdatePlanExecutionStepAction" }),
);

export type UpdatePlanExecutionStepAction = "switchToUngraceful" | "skip";

export const WorkflowTargetAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("activate"),
    Schema_Literal("deactivate"),
    Schema_Literal("postRecovery"),
  ]).annotate({ identifier: "WorkflowTargetAction" }),
);

export type WorkflowTargetAction = "activate" | "deactivate" | "postRecovery";

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof Schema_String.Type;

export const AccountId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_8.annotate({ identifier: "AccountId" })),
);

export type AccountId = typeof Schema_String.Type;

export const ResourceWarningStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("active"), Schema_Literal("resolved")]).annotate(
    { identifier: "ResourceWarningStatus" },
  ),
);

export type ResourceWarningStatus = "active" | "resolved";

export const StepStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("notStarted"),
    Schema_Literal("running"),
    Schema_Literal("failed"),
    Schema_Literal("completed"),
    Schema_Literal("canceled"),
    Schema_Literal("skipped"),
    Schema_Literal("pendingApproval"),
  ]).annotate({ identifier: "StepStatus" }),
);

export type StepStatus =
  | "notStarted"
  | "running"
  | "failed"
  | "completed"
  | "canceled"
  | "skipped"
  | "pendingApproval";

export const ExecutionEventType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("unknown"),
    Schema_Literal("executionPending"),
    Schema_Literal("executionStarted"),
    Schema_Literal("executionSucceeded"),
    Schema_Literal("executionFailed"),
    Schema_Literal("executionPausing"),
    Schema_Literal("executionPaused"),
    Schema_Literal("executionCanceling"),
    Schema_Literal("executionCanceled"),
    Schema_Literal("executionPendingApproval"),
    Schema_Literal("executionBehaviorChangedToUngraceful"),
    Schema_Literal("executionBehaviorChangedToGraceful"),
    Schema_Literal("executionPendingChildPlanManualApproval"),
    Schema_Literal("executionSuccessMonitoringApplicationHealth"),
    Schema_Literal("stepStarted"),
    Schema_Literal("stepUpdate"),
    Schema_Literal("stepSucceeded"),
    Schema_Literal("stepFailed"),
    Schema_Literal("stepSkipped"),
    Schema_Literal("stepPausedByError"),
    Schema_Literal("stepPausedByOperator"),
    Schema_Literal("stepCanceled"),
    Schema_Literal("stepPendingApproval"),
    Schema_Literal("stepExecutionBehaviorChangedToUngraceful"),
    Schema_Literal("stepPendingApplicationHealthMonitor"),
    Schema_Literal("planEvaluationWarning"),
  ]).annotate({ identifier: "ExecutionEventType" }),
);

export type ExecutionEventType =
  | "unknown"
  | "executionPending"
  | "executionStarted"
  | "executionSucceeded"
  | "executionFailed"
  | "executionPausing"
  | "executionPaused"
  | "executionCanceling"
  | "executionCanceled"
  | "executionPendingApproval"
  | "executionBehaviorChangedToUngraceful"
  | "executionBehaviorChangedToGraceful"
  | "executionPendingChildPlanManualApproval"
  | "executionSuccessMonitoringApplicationHealth"
  | "stepStarted"
  | "stepUpdate"
  | "stepSucceeded"
  | "stepFailed"
  | "stepSkipped"
  | "stepPausedByError"
  | "stepPausedByOperator"
  | "stepCanceled"
  | "stepPendingApproval"
  | "stepExecutionBehaviorChangedToUngraceful"
  | "stepPendingApplicationHealthMonitor"
  | "planEvaluationWarning";

export const ExecutionBlockType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CustomActionLambda"),
    Schema_Literal("ManualApproval"),
    Schema_Literal("AuroraGlobalDatabase"),
    Schema_Literal("EC2AutoScaling"),
    Schema_Literal("ARCRoutingControl"),
    Schema_Literal("ARCRegionSwitchPlan"),
    Schema_Literal("Parallel"),
    Schema_Literal("ECSServiceScaling"),
    Schema_Literal("EKSResourceScaling"),
    Schema_Literal("Route53HealthCheck"),
    Schema_Literal("DocumentDb"),
    Schema_Literal("RdsPromoteReadReplica"),
    Schema_Literal("RdsCreateCrossRegionReplica"),
    Schema_Literal("LambdaEventSourceMapping"),
    Schema_Literal("AuroraServerlessScaling"),
    Schema_Literal("AuroraProvisionedScaling"),
    Schema_Literal("NeptuneGlobalDatabase"),
    Schema_Literal("RdsSwitchoverReadReplica"),
    Schema_Literal("SSMSendCommand"),
  ]).annotate({ identifier: "ExecutionBlockType" }),
);

export type ExecutionBlockType =
  | "CustomActionLambda"
  | "ManualApproval"
  | "AuroraGlobalDatabase"
  | "EC2AutoScaling"
  | "ARCRoutingControl"
  | "ARCRegionSwitchPlan"
  | "Parallel"
  | "ECSServiceScaling"
  | "EKSResourceScaling"
  | "Route53HealthCheck"
  | "DocumentDb"
  | "RdsPromoteReadReplica"
  | "RdsCreateCrossRegionReplica"
  | "LambdaEventSourceMapping"
  | "AuroraServerlessScaling"
  | "AuroraProvisionedScaling"
  | "NeptuneGlobalDatabase"
  | "RdsSwitchoverReadReplica"
  | "SSMSendCommand";

export const Route53HealthCheckId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64).annotate({ identifier: "Route53HealthCheckId" }),
  ),
);

export type Route53HealthCheckId = typeof Schema_String.Type;

export const Route53HealthCheckStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("healthy"),
    Schema_Literal("unhealthy"),
    Schema_Literal("unknown"),
  ]).annotate({ identifier: "Route53HealthCheckStatus" }),
);

export type Route53HealthCheckStatus = "healthy" | "unhealthy" | "unknown";

export const ServiceQuotaWarningStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("pending"),
    Schema_Literal("denied"),
    Schema_Literal("insufficientPermissions"),
    Schema_Literal("maxRegionSwitchRequestsExceeded"),
    Schema_Literal("maxAccountRequestsExceeded"),
  ]).annotate({ identifier: "ServiceQuotaWarningStatus" }),
);

export type ServiceQuotaWarningStatus =
  | "pending"
  | "denied"
  | "insufficientPermissions"
  | "maxRegionSwitchRequestsExceeded"
  | "maxAccountRequestsExceeded";

export const AlarmType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("applicationHealth"),
    Schema_Literal("trigger"),
  ]).annotate({ identifier: "AlarmType" }),
);

export type AlarmType = "applicationHealth" | "trigger";

export const AlarmCondition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("red"), Schema_Literal("green")]).annotate({
    identifier: "AlarmCondition",
  }),
);

export type AlarmCondition = "red" | "green";

export const S3ReportOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    s3ObjectKey: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "S3ReportOutput" }),
);

export type S3ReportOutput = {
  readonly s3ObjectKey?: typeof Schema_String.Type;
};

export const ExecutionApprovalConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      timeoutMinutes: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 60 }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      approvalRole: Schema_String,
    }).annotate({ identifier: "ExecutionApprovalConfiguration" }),
);

export type ExecutionApprovalConfiguration = {
  readonly timeoutMinutes?: typeof Schema_Number.Type;
  readonly approvalRole: typeof Schema_String.Type;
};

export const ParallelExecutionBlockConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      steps: Schema_Array(Schema_suspend((): Schema_Codec<Step> => Step)),
    }).annotate({ identifier: "ParallelExecutionBlockConfiguration" }),
  );

export type ParallelExecutionBlockConfiguration = {
  readonly steps: ReadonlyArray<Step>;
};

export const FailedReportErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("insufficientPermissions"),
    Schema_Literal("invalidResource"),
    Schema_Literal("configurationError"),
  ]).annotate({ identifier: "FailedReportErrorCode" }),
);

export type FailedReportErrorCode =
  | "insufficientPermissions"
  | "invalidResource"
  | "configurationError";

export const RegionToRunIn = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("activatingRegion"),
    Schema_Literal("deactivatingRegion"),
    Schema_Literal("activeRegion"),
    Schema_Literal("inactiveRegion"),
  ]).annotate({ identifier: "RegionToRunIn" }),
);

export type RegionToRunIn =
  | "activatingRegion"
  | "deactivatingRegion"
  | "activeRegion"
  | "inactiveRegion";

export const LambdaUngraceful = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    behavior: Schema_optionalKey(
      Schema_suspend(
        (): Schema_Codec<LambdaUngracefulBehavior> => LambdaUngracefulBehavior,
      ).annotate({ default: "skip" }),
    ),
  }).annotate({ identifier: "LambdaUngraceful" }),
);

export type LambdaUngraceful = {
  readonly behavior?: LambdaUngracefulBehavior;
};

export const Ec2Ungraceful = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    minimumSuccessPercentage: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(99).annotate({
        expected: "a value less than or equal to 99",
      }),
    ),
  }).annotate({ identifier: "Ec2Ungraceful" }),
);

export type Ec2Ungraceful = {
  readonly minimumSuccessPercentage: typeof Schema_Number.Type;
};

export const Ec2AsgCapacityMonitoringApproach: Schema_Codec<Ec2AsgCapacityMonitoringApproach> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("sampledMaxInLast24Hours"),
      Schema_Literal("autoscalingMaxInLast24Hours"),
    ]).annotate({ identifier: "Ec2AsgCapacityMonitoringApproach" }),
  );

export type Ec2AsgCapacityMonitoringApproach =
  | "sampledMaxInLast24Hours"
  | "autoscalingMaxInLast24Hours";

export const WaitELBTargetGroupHealthy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("enabled"),
    Schema_Literal("disabled"),
  ]).annotate({ identifier: "WaitELBTargetGroupHealthy" }),
);

export type WaitELBTargetGroupHealthy = "enabled" | "disabled";

export const GlobalAuroraDefaultBehavior: Schema_Codec<GlobalAuroraDefaultBehavior> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("switchoverOnly"),
      Schema_Literal("failover"),
    ]).annotate({ identifier: "GlobalAuroraDefaultBehavior" }),
  );

export type GlobalAuroraDefaultBehavior = "switchoverOnly" | "failover";

export const GlobalClusterIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255),
    schemaPattern_10.annotate({ identifier: "GlobalClusterIdentifier" }),
  ),
);

export type GlobalClusterIdentifier = typeof Schema_String.Type;

export const AuroraClusterArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_11.annotate({ identifier: "AuroraClusterArn" }),
  ),
);

export type AuroraClusterArn = typeof Schema_String.Type;

export const EcsUngraceful = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    minimumSuccessPercentage: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(99).annotate({
        expected: "a value less than or equal to 99",
      }),
    ),
  }).annotate({ identifier: "EcsUngraceful" }),
);

export type EcsUngraceful = {
  readonly minimumSuccessPercentage: typeof Schema_Number.Type;
};

export const EcsCapacityMonitoringApproach: Schema_Codec<EcsCapacityMonitoringApproach> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("sampledMaxInLast24Hours"),
      Schema_Literal("containerInsightsMaxInLast24Hours"),
    ]).annotate({ identifier: "EcsCapacityMonitoringApproach" }),
  );

export type EcsCapacityMonitoringApproach =
  | "sampledMaxInLast24Hours"
  | "containerInsightsMaxInLast24Hours";

export const KubernetesResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    apiVersion: Schema_String,
    kind: Schema_String,
  }).annotate({ identifier: "KubernetesResourceType" }),
);

export type KubernetesResourceType = {
  readonly apiVersion: typeof Schema_String.Type;
  readonly kind: typeof Schema_String.Type;
};

export const EksResourceScalingUngraceful = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      minimumSuccessPercentage: Schema_Number.annotate({
        format: "int32",
      }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(99).annotate({
          expected: "a value less than or equal to 99",
        }),
      ),
    }).annotate({ identifier: "EksResourceScalingUngraceful" }),
);

export type EksResourceScalingUngraceful = {
  readonly minimumSuccessPercentage: typeof Schema_Number.Type;
};

export const EksCapacityMonitoringApproach: Schema_Codec<EksCapacityMonitoringApproach> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Literal("sampledMaxInLast24Hours").annotate({
      identifier: "EksCapacityMonitoringApproach",
    }),
  );

export type EksCapacityMonitoringApproach = "sampledMaxInLast24Hours";

export const DocumentDbDefaultBehavior: Schema_Codec<DocumentDbDefaultBehavior> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("switchoverOnly"),
      Schema_Literal("failover"),
    ]).annotate({ identifier: "DocumentDbDefaultBehavior" }),
  );

export type DocumentDbDefaultBehavior = "switchoverOnly" | "failover";

export const DocumentDbGlobalClusterIdentifier =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      schemaPattern_10.annotate({
        identifier: "DocumentDbGlobalClusterIdentifier",
      }),
    ),
  );

export type DocumentDbGlobalClusterIdentifier = typeof Schema_String.Type;

export const DocumentDbClusterArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_12.annotate({ identifier: "DocumentDbClusterArn" }),
  ),
);

export type DocumentDbClusterArn = typeof Schema_String.Type;

export const EventSourceMappingAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("enable"), Schema_Literal("disable")]).annotate({
    identifier: "EventSourceMappingAction",
  }),
);

export type EventSourceMappingAction = "enable" | "disable";

export const LambdaEventSourceMappingUngraceful =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      behavior: Schema_optionalKey(
        Schema_suspend(
          (): Schema_Codec<LambdaEventSourceMappingUngracefulBehavior> =>
            LambdaEventSourceMappingUngracefulBehavior,
        ).annotate({ default: "skip" }),
      ),
    }).annotate({ identifier: "LambdaEventSourceMappingUngraceful" }),
  );

export type LambdaEventSourceMappingUngraceful = {
  readonly behavior?: LambdaEventSourceMappingUngracefulBehavior;
};

export const NeptuneDefaultBehavior: Schema_Codec<NeptuneDefaultBehavior> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("switchoverOnly"),
      Schema_Literal("failover"),
    ]).annotate({ identifier: "NeptuneDefaultBehavior" }),
  );

export type NeptuneDefaultBehavior = "switchoverOnly" | "failover";

export const NeptuneGlobalClusterIdentifier = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(63),
      schemaPattern_13.annotate({
        identifier: "NeptuneGlobalClusterIdentifier",
      }),
    ),
);

export type NeptuneGlobalClusterIdentifier = typeof Schema_String.Type;

export const LambdaPayload = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(786432).annotate({ identifier: "LambdaPayload" }),
  ),
);

export type LambdaPayload = typeof Schema_String.Type;

export const LambdaUngracefulBehavior: Schema_Codec<LambdaUngracefulBehavior> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Literal("skip").annotate({ identifier: "LambdaUngracefulBehavior" }),
  );

export type LambdaUngracefulBehavior = "skip";

export const AsgArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_14.annotate({ identifier: "AsgArn" })),
);

export type AsgArn = typeof Schema_String.Type;

export const GlobalAuroraUngracefulBehavior = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Literal("failover").annotate({
      identifier: "GlobalAuroraUngracefulBehavior",
    }),
);

export type GlobalAuroraUngracefulBehavior = "failover";

export const EcsClusterArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_15.annotate({ identifier: "EcsClusterArn" }),
  ),
);

export type EcsClusterArn = typeof Schema_String.Type;

export const EcsServiceArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_16.annotate({ identifier: "EcsServiceArn" }),
  ),
);

export type EcsServiceArn = typeof Schema_String.Type;

export const EksClusterArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_17.annotate({ identifier: "EksClusterArn" }),
  ),
);

export type EksClusterArn = typeof Schema_String.Type;

export const Route53ResourceRecordSetIdentifier =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024).annotate({
        identifier: "Route53ResourceRecordSetIdentifier",
      }),
    ),
  );

export type Route53ResourceRecordSetIdentifier = typeof Schema_String.Type;

export const DocumentDbUngracefulBehavior = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Literal("failover").annotate({
      identifier: "DocumentDbUngracefulBehavior",
    }),
);

export type DocumentDbUngracefulBehavior = "failover";

export const RdsDbInstanceArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_18.annotate({ identifier: "RdsDbInstanceArn" }),
  ),
);

export type RdsDbInstanceArn = typeof Schema_String.Type;

export const LambdaEventSourceMappingUngracefulBehavior: Schema_Codec<LambdaEventSourceMappingUngracefulBehavior> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Literal("skip").annotate({
      identifier: "LambdaEventSourceMappingUngracefulBehavior",
    }),
  );

export type LambdaEventSourceMappingUngracefulBehavior = "skip";

export const AuroraInstanceArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_19.annotate({ identifier: "AuroraInstanceArn" }),
  ),
);

export type AuroraInstanceArn = typeof Schema_String.Type;

export const NeptuneUngracefulBehavior = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("failover").annotate({
    identifier: "NeptuneUngracefulBehavior",
  }),
);

export type NeptuneUngracefulBehavior = "failover";

export const NeptuneClusterArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_20.annotate({ identifier: "NeptuneClusterArn" }),
  ),
);

export type NeptuneClusterArn = typeof Schema_String.Type;

export const RdsUngracefulBehavior = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("promoteReadReplica").annotate({
    identifier: "RdsUngracefulBehavior",
  }),
);

export type RdsUngracefulBehavior = "promoteReadReplica";

export const SsmSendCommandUngracefulBehavior =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Literal("skip").annotate({
      identifier: "SsmSendCommandUngracefulBehavior",
    }),
  );

export type SsmSendCommandUngracefulBehavior = "skip";

export const RoutingControlStateChange = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("On"), Schema_Literal("Off")]).annotate({
    identifier: "RoutingControlStateChange",
  }),
);

export type RoutingControlStateChange = "On" | "Off";

export const EventSourceMappingArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_21.annotate({ identifier: "EventSourceMappingArn" }),
  ),
);

export type EventSourceMappingArn = typeof Schema_String.Type;

export const SsmDocumentArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(20),
    Schema_isMaxCodePoints(256),
    schemaPattern_22.annotate({ identifier: "SsmDocumentArn" }),
  ),
);

export type SsmDocumentArn = typeof Schema_String.Type;

export const SsmDocumentVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(8),
    schemaPattern_23.annotate({ identifier: "SsmDocumentVersion" }),
  ),
);

export type SsmDocumentVersion = typeof Schema_String.Type;

export const KubernetesNamespace = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_24.annotate({ identifier: "KubernetesNamespace" }),
  ),
);

export type KubernetesNamespace = typeof Schema_String.Type;

export const SsmTargetKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(163),
    schemaPattern_25.annotate({ identifier: "SsmTargetKey" }),
  ),
);

export type SsmTargetKey = typeof Schema_String.Type;

export const SsmTargetValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256).annotate({ identifier: "SsmTargetValue" }),
  ),
);

export type SsmTargetValue = typeof Schema_String.Type;

export const SsmParameterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(65535),
    schemaPattern_26.annotate({ identifier: "SsmParameterValue" }),
  ),
);

export type SsmParameterValue = typeof Schema_String.Type;

export const DeletePlanRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: PlanArn,
  }),
);

export type DeletePlanRequest = {
  readonly arn: PlanArn;
};

export const GetPlanRequest = DeletePlanRequest;

export type GetPlanRequest = {
  readonly arn: PlanArn;
};

export const GetPlanExecutionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    planArn: PlanArn,
    executionId: Schema_String,
    maxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 100 }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    nextToken: Schema_optionalKey(Schema_String),
  }),
);

export type GetPlanExecutionRequest = {
  readonly planArn: PlanArn;
  readonly executionId: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const GetPlanInRegionRequest = DeletePlanRequest;

export type GetPlanInRegionRequest = {
  readonly arn: PlanArn;
};

export const ListPlanExecutionEventsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      planArn: PlanArn,
      executionId: Schema_String,
      maxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 100 }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      nextToken: Schema_optionalKey(Schema_String),
      name: Schema_optionalKey(Schema_String),
    }),
);

export type ListPlanExecutionEventsRequest = {
  readonly planArn: PlanArn;
  readonly executionId: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
};

export const ListTagsForResourceRequest = DeletePlanRequest;

export type ListTagsForResourceRequest = {
  readonly arn: PlanArn;
};

export const StartPlanExecutionResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    executionId: Schema_optionalKey(Schema_String),
    plan: Schema_optionalKey(PlanArn),
    planVersion: Schema_optionalKey(Schema_String),
    activateRegion: Schema_optionalKey(Schema_String),
    deactivateRegion: Schema_optionalKey(Schema_String),
  }),
);

export type StartPlanExecutionResponse = {
  readonly executionId?: typeof Schema_String.Type;
  readonly plan?: PlanArn;
  readonly planVersion?: typeof Schema_String.Type;
  readonly activateRegion?: typeof Schema_String.Type;
  readonly deactivateRegion?: typeof Schema_String.Type;
};

export const ApprovePlanExecutionStepRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      planArn: PlanArn,
      executionId: Schema_String,
      stepName: Schema_String,
      approval: Approval,
      comment: Schema_optionalKey(ExecutionComment),
    }),
);

export type ApprovePlanExecutionStepRequest = {
  readonly planArn: PlanArn;
  readonly executionId: typeof Schema_String.Type;
  readonly stepName: typeof Schema_String.Type;
  readonly approval: Approval;
  readonly comment?: ExecutionComment;
};

export const CancelPlanExecutionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    planArn: PlanArn,
    executionId: Schema_String,
    comment: Schema_optionalKey(ExecutionComment),
  }),
);

export type CancelPlanExecutionRequest = {
  readonly planArn: PlanArn;
  readonly executionId: typeof Schema_String.Type;
  readonly comment?: ExecutionComment;
};

export const RegionSwitchPlanConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      crossAccountRole: Schema_optionalKey(IamRoleArn),
      externalId: Schema_optionalKey(Schema_String),
      arn: PlanArn,
    }).annotate({ identifier: "RegionSwitchPlanConfiguration" }),
);

export type RegionSwitchPlanConfiguration = {
  readonly crossAccountRole?: IamRoleArn;
  readonly externalId?: typeof Schema_String.Type;
  readonly arn: PlanArn;
};

export const GetPlanEvaluationStatusRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      planArn: PlanArn,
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

export type GetPlanEvaluationStatusRequest = {
  readonly planArn: PlanArn;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: NextToken;
};

export const ListPlansRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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

export type ListPlansRequest = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: NextToken;
};

export const ListPlansInRegionRequest = ListPlansRequest;

export type ListPlansInRegionRequest = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: NextToken;
};

export const ListServiceQuotaWarningsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      planArns: Schema_optionalKey(
        Schema_Array(PlanArn).check(Schema_isMaxLength(100)),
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

export type ListServiceQuotaWarningsRequest = {
  readonly planArns?: ReadonlyArray<PlanArn>;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: NextToken;
};

export const ListPlanExecutionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    planArn: PlanArn,
    maxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 100 }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    nextToken: Schema_optionalKey(Schema_String),
    state: Schema_optionalKey(ExecutionState),
  }),
);

export type ListPlanExecutionsRequest = {
  readonly planArn: PlanArn;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly state?: ExecutionState;
};

export const MinimalWorkflow = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    action: Schema_optionalKey(ExecutionAction),
    name: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "MinimalWorkflow" }),
);

export type MinimalWorkflow = {
  readonly action?: ExecutionAction;
  readonly name?: typeof Schema_String.Type;
};

export const AbbreviatedExecution = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    planArn: PlanArn,
    executionId: Schema_String,
    version: Schema_optionalKey(Schema_String),
    updatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    comment: Schema_optionalKey(Schema_String),
    startTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    endTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    mode: ExecutionMode,
    executionState: ExecutionState,
    executionAction: ExecutionAction,
    executionRegion: Schema_String,
    recoveryExecutionId: Schema_optionalKey(Schema_String),
    actualRecoveryTime: Schema_optionalKey(Duration),
  }).annotate({ identifier: "AbbreviatedExecution" }),
);

export type AbbreviatedExecution = {
  readonly planArn: PlanArn;
  readonly executionId: typeof Schema_String.Type;
  readonly version?: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_Number.Type;
  readonly comment?: typeof Schema_String.Type;
  readonly startTime: typeof Schema_Number.Type;
  readonly endTime?: typeof Schema_Number.Type;
  readonly mode: ExecutionMode;
  readonly executionState: ExecutionState;
  readonly executionAction: ExecutionAction;
  readonly executionRegion: typeof Schema_String.Type;
  readonly recoveryExecutionId?: typeof Schema_String.Type;
  readonly actualRecoveryTime?: Duration;
};

export const ListRoute53HealthChecksRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      arn: PlanArn,
      hostedZoneId: Schema_optionalKey(Route53HostedZoneId),
      recordName: Schema_optionalKey(Route53RecordName),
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

export type ListRoute53HealthChecksRequest = {
  readonly arn: PlanArn;
  readonly hostedZoneId?: Route53HostedZoneId;
  readonly recordName?: Route53RecordName;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: NextToken;
};

export const ListRoute53HealthChecksInRegionRequest =
  ListRoute53HealthChecksRequest;

export type ListRoute53HealthChecksInRegionRequest = {
  readonly arn: PlanArn;
  readonly hostedZoneId?: Route53HostedZoneId;
  readonly recordName?: Route53RecordName;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: NextToken;
};

export const StartPlanExecutionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    planArn: PlanArn,
    targetRegion: Schema_String,
    action: ExecutionAction,
    mode: Schema_optionalKey(
      Schema_suspend((): Schema_Codec<ExecutionMode> => ExecutionMode).annotate(
        { default: "graceful" },
      ),
    ),
    comment: Schema_optionalKey(ExecutionComment),
    latestVersion: Schema_optionalKey(Schema_String),
    recoveryExecutionId: Schema_optionalKey(RecoveryExecutionId),
    clientToken: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern,
      ),
    ),
  }),
);

export type StartPlanExecutionRequest = {
  readonly planArn: PlanArn;
  readonly targetRegion: typeof Schema_String.Type;
  readonly action: ExecutionAction;
  readonly mode?: ExecutionMode;
  readonly comment?: ExecutionComment;
  readonly latestVersion?: typeof Schema_String.Type;
  readonly recoveryExecutionId?: RecoveryExecutionId;
  readonly clientToken?: typeof Schema_String.Type;
};

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: PlanArn,
    resourceTagKeys: Schema_Array(TagKey).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(200),
    ),
  }),
);

export type UntagResourceRequest = {
  readonly arn: PlanArn;
  readonly resourceTagKeys: ReadonlyArray<TagKey>;
};

export const UpdatePlanExecutionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    planArn: PlanArn,
    executionId: Schema_String,
    action: UpdatePlanExecutionAction,
    comment: Schema_optionalKey(ExecutionComment),
  }),
);

export type UpdatePlanExecutionRequest = {
  readonly planArn: PlanArn;
  readonly executionId: typeof Schema_String.Type;
  readonly action: UpdatePlanExecutionAction;
  readonly comment?: ExecutionComment;
};

export const UpdatePlanExecutionStepRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      planArn: PlanArn,
      executionId: Schema_String,
      comment: ExecutionComment,
      stepName: Schema_String,
      actionToTake: UpdatePlanExecutionStepAction,
    }),
);

export type UpdatePlanExecutionStepRequest = {
  readonly planArn: PlanArn;
  readonly executionId: typeof Schema_String.Type;
  readonly comment: ExecutionComment;
  readonly stepName: typeof Schema_String.Type;
  readonly actionToTake: UpdatePlanExecutionStepAction;
};

export const Tags = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, TagValue).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(200).annotate({
      expected: "a value with at most 200 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ).annotate({
      identifier: "Tags",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Tags = Readonly<Record<typeof Schema_String.Type, TagValue>>;

export const AbbreviatedPlan = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: PlanArn,
    owner: AccountId,
    name: PlanName,
    regions: Schema_Array(Region).check(
      Schema_isMinLength(2),
      Schema_isMaxLength(2),
    ),
    recoveryApproach: RecoveryApproach,
    primaryRegion: Schema_optionalKey(Region),
    version: Schema_optionalKey(Schema_String),
    updatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    description: Schema_optionalKey(Schema_String),
    executionRole: Schema_optionalKey(Schema_String),
    activePlanExecution: Schema_optionalKey(Schema_String),
    recoveryTimeObjectiveMinutes: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(10080).annotate({
          expected: "a value less than or equal to 10080",
        }),
      ),
    ),
  }).annotate({ identifier: "AbbreviatedPlan" }),
);

export type AbbreviatedPlan = {
  readonly arn: PlanArn;
  readonly owner: AccountId;
  readonly name: PlanName;
  readonly regions: ReadonlyArray<Region>;
  readonly recoveryApproach: RecoveryApproach;
  readonly primaryRegion?: Region;
  readonly version?: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_Number.Type;
  readonly description?: typeof Schema_String.Type;
  readonly executionRole?: typeof Schema_String.Type;
  readonly activePlanExecution?: typeof Schema_String.Type;
  readonly recoveryTimeObjectiveMinutes?: typeof Schema_Number.Type;
};

export const S3ReportOutputConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      bucketPath: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(512),
          schemaPattern_9,
        ),
      ),
      bucketOwner: Schema_optionalKey(AccountId),
    }).annotate({ identifier: "S3ReportOutputConfiguration" }),
);

export type S3ReportOutputConfiguration = {
  readonly bucketPath?: typeof Schema_String.Type;
  readonly bucketOwner?: AccountId;
};

export const StepState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(Schema_String),
    status: Schema_optionalKey(StepStatus),
    startTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    endTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    stepMode: Schema_optionalKey(ExecutionMode),
  }).annotate({ identifier: "StepState" }),
);

export type StepState = {
  readonly name?: typeof Schema_String.Type;
  readonly status?: StepStatus;
  readonly startTime?: typeof Schema_Number.Type;
  readonly endTime?: typeof Schema_Number.Type;
  readonly stepMode?: ExecutionMode;
};

export const ExecutionEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    timestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    type: Schema_optionalKey(ExecutionEventType),
    stepName: Schema_optionalKey(Schema_String),
    executionBlockType: Schema_optionalKey(ExecutionBlockType),
    resources: Schema_optionalKey(Schema_Array(Schema_String)),
    error: Schema_optionalKey(Schema_String),
    description: Schema_optionalKey(Schema_String),
    eventId: Schema_String,
    previousEventId: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "ExecutionEvent" }),
);

export type ExecutionEvent = {
  readonly timestamp?: typeof Schema_Number.Type;
  readonly type?: ExecutionEventType;
  readonly stepName?: typeof Schema_String.Type;
  readonly executionBlockType?: ExecutionBlockType;
  readonly resources?: ReadonlyArray<typeof Schema_String.Type>;
  readonly error?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly eventId: typeof Schema_String.Type;
  readonly previousEventId?: typeof Schema_String.Type;
};

export const Route53HealthCheck = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    hostedZoneId: Route53HostedZoneId,
    recordName: Route53RecordName,
    healthCheckId: Schema_optionalKey(Route53HealthCheckId),
    status: Schema_optionalKey(Route53HealthCheckStatus),
    region: Region,
  }).annotate({ identifier: "Route53HealthCheck" }),
);

export type Route53HealthCheck = {
  readonly hostedZoneId: Route53HostedZoneId;
  readonly recordName: Route53RecordName;
  readonly healthCheckId?: Route53HealthCheckId;
  readonly status?: Route53HealthCheckStatus;
  readonly region: Region;
};

export const ServiceQuotaWarningSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountId: AccountId,
    quotaRegion: Region,
    serviceCode: Schema_optionalKey(Schema_String),
    quotaCode: Schema_optionalKey(Schema_String),
    quotaName: Schema_optionalKey(Schema_String),
    status: ServiceQuotaWarningStatus,
    planArn: PlanArn,
    requestId: Schema_optionalKey(Schema_String),
    caseId: Schema_optionalKey(Schema_String),
    warningMessage: Schema_optionalKey(Schema_String),
    lastCheckedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    warningCreatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "ServiceQuotaWarningSummary" }),
);

export type ServiceQuotaWarningSummary = {
  readonly accountId: AccountId;
  readonly quotaRegion: Region;
  readonly serviceCode?: typeof Schema_String.Type;
  readonly quotaCode?: typeof Schema_String.Type;
  readonly quotaName?: typeof Schema_String.Type;
  readonly status: ServiceQuotaWarningStatus;
  readonly planArn: PlanArn;
  readonly requestId?: typeof Schema_String.Type;
  readonly caseId?: typeof Schema_String.Type;
  readonly warningMessage?: typeof Schema_String.Type;
  readonly lastCheckedAt?: typeof Schema_Number.Type;
  readonly warningCreatedAt?: typeof Schema_Number.Type;
};

export const AssociatedAlarm = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    crossAccountRole: Schema_optionalKey(IamRoleArn),
    externalId: Schema_optionalKey(Schema_String),
    resourceIdentifier: Schema_String,
    alarmType: AlarmType,
  }).annotate({ identifier: "AssociatedAlarm" }),
);

export type AssociatedAlarm = {
  readonly crossAccountRole?: IamRoleArn;
  readonly externalId?: typeof Schema_String.Type;
  readonly resourceIdentifier: typeof Schema_String.Type;
  readonly alarmType: AlarmType;
};

export const TriggerCondition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    associatedAlarmName: Schema_String,
    condition: AlarmCondition,
  }).annotate({ identifier: "TriggerCondition" }),
);

export type TriggerCondition = {
  readonly associatedAlarmName: typeof Schema_String.Type;
  readonly condition: AlarmCondition;
};

export const FailedReportOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    errorCode: Schema_optionalKey(FailedReportErrorCode),
    errorMessage: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "FailedReportOutput" }),
);

export type FailedReportOutput = {
  readonly errorCode?: FailedReportErrorCode;
  readonly errorMessage?: typeof Schema_String.Type;
};

export const RegionAuroraClusterMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, AuroraClusterArn).check(
    Schema_isMinProperties(2).annotate({
      expected: "a value with at least 2 entries",
    }),
    Schema_isMaxProperties(2).annotate({
      expected: "a value with at most 2 entries",
    }),
    Schema_isPropertyNames(Schema_String.check(schemaPattern_5)).annotate({
      identifier: "RegionAuroraClusterMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type RegionAuroraClusterMap = Readonly<
  Record<typeof Schema_String.Type, AuroraClusterArn>
>;

export const Lambdas = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    crossAccountRole: Schema_optionalKey(IamRoleArn),
    externalId: Schema_optionalKey(Schema_String),
    arn: Schema_optionalKey(Schema_String),
    payload: Schema_optionalKey(LambdaPayload),
  }).annotate({ identifier: "Lambdas" }),
);

export type Lambdas = {
  readonly crossAccountRole?: IamRoleArn;
  readonly externalId?: typeof Schema_String.Type;
  readonly arn?: typeof Schema_String.Type;
  readonly payload?: LambdaPayload;
};

export const Asg = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    crossAccountRole: Schema_optionalKey(IamRoleArn),
    externalId: Schema_optionalKey(Schema_String),
    arn: Schema_optionalKey(AsgArn),
  }).annotate({ identifier: "Asg" }),
);

export type Asg = {
  readonly crossAccountRole?: IamRoleArn;
  readonly externalId?: typeof Schema_String.Type;
  readonly arn?: AsgArn;
};

export const GlobalAuroraUngraceful = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ungraceful: Schema_optionalKey(GlobalAuroraUngracefulBehavior),
  }).annotate({ identifier: "GlobalAuroraUngraceful" }),
);

export type GlobalAuroraUngraceful = {
  readonly ungraceful?: GlobalAuroraUngracefulBehavior;
};

export const Service = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    crossAccountRole: Schema_optionalKey(IamRoleArn),
    externalId: Schema_optionalKey(Schema_String),
    clusterArn: Schema_optionalKey(EcsClusterArn),
    serviceArn: Schema_optionalKey(EcsServiceArn),
  }).annotate({ identifier: "Service" }),
);

export type Service = {
  readonly crossAccountRole?: IamRoleArn;
  readonly externalId?: typeof Schema_String.Type;
  readonly clusterArn?: EcsClusterArn;
  readonly serviceArn?: EcsServiceArn;
};

export const EksCluster = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    crossAccountRole: Schema_optionalKey(IamRoleArn),
    externalId: Schema_optionalKey(Schema_String),
    clusterArn: EksClusterArn,
  }).annotate({ identifier: "EksCluster" }),
);

export type EksCluster = {
  readonly crossAccountRole?: IamRoleArn;
  readonly externalId?: typeof Schema_String.Type;
  readonly clusterArn: EksClusterArn;
};

export const Route53ResourceRecordSet = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    recordSetIdentifier: Schema_optionalKey(Route53ResourceRecordSetIdentifier),
    region: Schema_optionalKey(Region),
  }).annotate({ identifier: "Route53ResourceRecordSet" }),
);

export type Route53ResourceRecordSet = {
  readonly recordSetIdentifier?: Route53ResourceRecordSetIdentifier;
  readonly region?: Region;
};

export const DocumentDbUngraceful = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ungraceful: Schema_optionalKey(DocumentDbUngracefulBehavior),
  }).annotate({ identifier: "DocumentDbUngraceful" }),
);

export type DocumentDbUngraceful = {
  readonly ungraceful?: DocumentDbUngracefulBehavior;
};

export const RdsDbInstanceArnMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, RdsDbInstanceArn).check(
    Schema_isPropertyNames(Schema_String.check(schemaPattern_5)).annotate({
      identifier: "RdsDbInstanceArnMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type RdsDbInstanceArnMap = Readonly<
  Record<typeof Schema_String.Type, RdsDbInstanceArn>
>;

export const RegionAuroraInstanceArnMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, AuroraInstanceArn).check(
    Schema_isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema_isMaxProperties(2).annotate({
      expected: "a value with at most 2 entries",
    }),
    Schema_isPropertyNames(Schema_String.check(schemaPattern_5)).annotate({
      identifier: "RegionAuroraInstanceArnMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type RegionAuroraInstanceArnMap = Readonly<
  Record<typeof Schema_String.Type, AuroraInstanceArn>
>;

export const NeptuneUngraceful = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ungraceful: Schema_optionalKey(NeptuneUngracefulBehavior),
  }).annotate({ identifier: "NeptuneUngraceful" }),
);

export type NeptuneUngraceful = {
  readonly ungraceful?: NeptuneUngracefulBehavior;
};

export const RegionNeptuneClusterArnMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, NeptuneClusterArn).check(
    Schema_isMinProperties(2).annotate({
      expected: "a value with at least 2 entries",
    }),
    Schema_isMaxProperties(2).annotate({
      expected: "a value with at most 2 entries",
    }),
    Schema_isPropertyNames(Schema_String.check(schemaPattern_5)).annotate({
      identifier: "RegionNeptuneClusterArnMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type RegionNeptuneClusterArnMap = Readonly<
  Record<typeof Schema_String.Type, NeptuneClusterArn>
>;

export const RdsUngraceful = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ungraceful: Schema_optionalKey(RdsUngracefulBehavior),
  }).annotate({ identifier: "RdsUngraceful" }),
);

export type RdsUngraceful = {
  readonly ungraceful?: RdsUngracefulBehavior;
};

export const SsmSendCommandUngraceful = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    behavior: Schema_optionalKey(SsmSendCommandUngracefulBehavior),
  }).annotate({ identifier: "SsmSendCommandUngraceful" }),
);

export type SsmSendCommandUngraceful = {
  readonly behavior?: SsmSendCommandUngracefulBehavior;
};

export const ArcRoutingControlState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    routingControlArn: Schema_String,
    state: RoutingControlStateChange,
  }).annotate({ identifier: "ArcRoutingControlState" }),
);

export type ArcRoutingControlState = {
  readonly routingControlArn: typeof Schema_String.Type;
  readonly state: RoutingControlStateChange;
};

export const EventSourceMapping = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    crossAccountRole: Schema_optionalKey(IamRoleArn),
    externalId: Schema_optionalKey(Schema_String),
    arn: EventSourceMappingArn,
  }).annotate({ identifier: "EventSourceMapping" }),
);

export type EventSourceMapping = {
  readonly crossAccountRole?: IamRoleArn;
  readonly externalId?: typeof Schema_String.Type;
  readonly arn: EventSourceMappingArn;
};

export const KubernetesScalingResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    namespace: KubernetesNamespace,
    name: Schema_String,
    hpaName: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "KubernetesScalingResource" }),
);

export type KubernetesScalingResource = {
  readonly namespace: KubernetesNamespace;
  readonly name: typeof Schema_String.Type;
  readonly hpaName?: typeof Schema_String.Type;
};

export const SsmTarget = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: SsmTargetKey,
    values: Schema_Array(SsmTargetValue).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(50),
    ),
  }).annotate({ identifier: "SsmTarget" }),
);

export type SsmTarget = {
  readonly key: SsmTargetKey;
  readonly values: ReadonlyArray<SsmTargetValue>;
};

export const SsmDocumentParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Array(SsmParameterValue).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(50),
    ),
  ).check(
    Schema_isMaxProperties(30).annotate({
      expected: "a value with at most 30 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
    ).annotate({
      identifier: "SsmDocumentParameters",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type SsmDocumentParameters = Readonly<
  Record<typeof Schema_String.Type, ReadonlyArray<SsmParameterValue>>
>;

export const ResourceWarning = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workflow: Schema_optionalKey(MinimalWorkflow),
    version: Schema_String,
    stepName: Schema_optionalKey(Schema_String),
    resourceArn: Schema_optionalKey(Schema_String),
    warningStatus: ResourceWarningStatus,
    warningUpdatedTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    warningMessage: Schema_String,
  }).annotate({ identifier: "ResourceWarning" }),
);

export type ResourceWarning = {
  readonly workflow?: MinimalWorkflow;
  readonly version: typeof Schema_String.Type;
  readonly stepName?: typeof Schema_String.Type;
  readonly resourceArn?: typeof Schema_String.Type;
  readonly warningStatus: ResourceWarningStatus;
  readonly warningUpdatedTime: typeof Schema_Number.Type;
  readonly warningMessage: typeof Schema_String.Type;
};

export const ListPlanExecutionsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    items: Schema_optionalKey(Schema_Array(AbbreviatedExecution)),
    nextToken: Schema_optionalKey(Schema_String),
  }),
);

export type ListPlanExecutionsResponse = {
  readonly items?: ReadonlyArray<AbbreviatedExecution>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      resourceTags: Schema_optionalKey(Tags),
    }),
);

export type ListTagsForResourceResponse = {
  readonly resourceTags?: Tags;
};

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: PlanArn,
    tags: Tags,
  }),
);

export type TagResourceRequest = {
  readonly arn: PlanArn;
  readonly tags: Tags;
};

export const ListPlansResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    plans: Schema_optionalKey(Schema_Array(AbbreviatedPlan)),
    nextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListPlansResponse = {
  readonly plans?: ReadonlyArray<AbbreviatedPlan>;
  readonly nextToken?: NextToken;
};

export const ListPlansInRegionResponse = ListPlansResponse;

export type ListPlansInRegionResponse = {
  readonly plans?: ReadonlyArray<AbbreviatedPlan>;
  readonly nextToken?: NextToken;
};

export const ReportOutputConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        s3Configuration: S3ReportOutputConfiguration,
      }).annotate({ title: "s3Configuration" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ReportOutputConfiguration" }),
);

export type ReportOutputConfiguration = {
  readonly s3Configuration: S3ReportOutputConfiguration;
};

export const ListPlanExecutionEventsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      items: Schema_optionalKey(Schema_Array(ExecutionEvent)),
      nextToken: Schema_optionalKey(Schema_String),
    }),
);

export type ListPlanExecutionEventsResponse = {
  readonly items?: ReadonlyArray<ExecutionEvent>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListRoute53HealthChecksResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      healthChecks: Schema_optionalKey(Schema_Array(Route53HealthCheck)),
      nextToken: Schema_optionalKey(NextToken),
    }),
);

export type ListRoute53HealthChecksResponse = {
  readonly healthChecks?: ReadonlyArray<Route53HealthCheck>;
  readonly nextToken?: NextToken;
};

export const ListRoute53HealthChecksInRegionResponse =
  ListRoute53HealthChecksResponse;

export type ListRoute53HealthChecksInRegionResponse = {
  readonly healthChecks?: ReadonlyArray<Route53HealthCheck>;
  readonly nextToken?: NextToken;
};

export const ListServiceQuotaWarningsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      serviceQuotaWarningSummaries: Schema_Array(ServiceQuotaWarningSummary),
      nextToken: Schema_optionalKey(NextToken),
    }),
  );

export type ListServiceQuotaWarningsResponse = {
  readonly serviceQuotaWarningSummaries: ReadonlyArray<ServiceQuotaWarningSummary>;
  readonly nextToken?: NextToken;
};

export const AssociatedAlarmMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, AssociatedAlarm).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "AssociatedAlarmMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type AssociatedAlarmMap = Readonly<
  Record<typeof Schema_String.Type, AssociatedAlarm>
>;

export const Trigger = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    description: Schema_optionalKey(Schema_String),
    targetRegion: Region,
    action: WorkflowTargetAction,
    conditions: Schema_Array(TriggerCondition).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(10),
    ),
    minDelayMinutesBetweenExecutions: Schema_Number.annotate({
      format: "int32",
    }).check(Schema_isInt()),
  }).annotate({ identifier: "Trigger" }),
);

export type Trigger = {
  readonly description?: typeof Schema_String.Type;
  readonly targetRegion: Region;
  readonly action: WorkflowTargetAction;
  readonly conditions: ReadonlyArray<TriggerCondition>;
  readonly minDelayMinutesBetweenExecutions: typeof Schema_Number.Type;
};

export const ReportOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        s3ReportOutput: S3ReportOutput,
      }).annotate({ title: "s3ReportOutput" }),
      Schema_Struct({
        failedReportOutput: FailedReportOutput,
      }).annotate({ title: "failedReportOutput" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ReportOutput" }),
);

export type ReportOutput =
  | {
      readonly s3ReportOutput: S3ReportOutput;
    }
  | {
      readonly failedReportOutput: FailedReportOutput;
    };

export const AuroraServerlessScalingConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      timeoutMinutes: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 60 }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      crossAccountRole: Schema_optionalKey(IamRoleArn),
      externalId: Schema_optionalKey(Schema_String),
      globalClusterIdentifier: GlobalClusterIdentifier,
      regionDatabaseClusterArns: RegionAuroraClusterMap,
      targetPercent: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 100 }).check(
          Schema_isInt(),
        ),
      ),
    }).annotate({ identifier: "AuroraServerlessScalingConfiguration" }),
  );

export type AuroraServerlessScalingConfiguration = {
  readonly timeoutMinutes?: typeof Schema_Number.Type;
  readonly crossAccountRole?: IamRoleArn;
  readonly externalId?: typeof Schema_String.Type;
  readonly globalClusterIdentifier: GlobalClusterIdentifier;
  readonly regionDatabaseClusterArns: RegionAuroraClusterMap;
  readonly targetPercent?: typeof Schema_Number.Type;
};

export const CustomActionLambdaConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      timeoutMinutes: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 60 }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      lambdas: Schema_Array(Lambdas).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(2),
      ),
      retryIntervalMinutes: Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
      ),
      regionToRun: RegionToRunIn,
      ungraceful: Schema_optionalKey(LambdaUngraceful),
    }).annotate({ identifier: "CustomActionLambdaConfiguration" }),
);

export type CustomActionLambdaConfiguration = {
  readonly timeoutMinutes?: typeof Schema_Number.Type;
  readonly lambdas: ReadonlyArray<Lambdas>;
  readonly retryIntervalMinutes: typeof Schema_Number.Type;
  readonly regionToRun: RegionToRunIn;
  readonly ungraceful?: LambdaUngraceful;
};

export const Ec2AsgCapacityIncreaseConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      timeoutMinutes: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 60 }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      asgs: Schema_Array(Asg).check(
        Schema_isMinLength(2),
        Schema_isMaxLength(2),
      ),
      ungraceful: Schema_optionalKey(Ec2Ungraceful),
      targetPercent: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 100 }).check(
          Schema_isInt(),
        ),
      ),
      capacityMonitoringApproach: Schema_optionalKey(
        Schema_suspend(
          (): Schema_Codec<Ec2AsgCapacityMonitoringApproach> =>
            Ec2AsgCapacityMonitoringApproach,
        ).annotate({ default: "sampledMaxInLast24Hours" }),
      ),
      waitELBTargetGroupHealthy: Schema_optionalKey(WaitELBTargetGroupHealthy),
    }).annotate({ identifier: "Ec2AsgCapacityIncreaseConfiguration" }),
  );

export type Ec2AsgCapacityIncreaseConfiguration = {
  readonly timeoutMinutes?: typeof Schema_Number.Type;
  readonly asgs: ReadonlyArray<Asg>;
  readonly ungraceful?: Ec2Ungraceful;
  readonly targetPercent?: typeof Schema_Number.Type;
  readonly capacityMonitoringApproach?: Ec2AsgCapacityMonitoringApproach;
  readonly waitELBTargetGroupHealthy?: WaitELBTargetGroupHealthy;
};

export const GlobalAuroraConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    timeoutMinutes: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 60 }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    crossAccountRole: Schema_optionalKey(IamRoleArn),
    externalId: Schema_optionalKey(Schema_String),
    behavior: Schema_suspend(
      (): Schema_Codec<GlobalAuroraDefaultBehavior> =>
        GlobalAuroraDefaultBehavior,
    ).annotate({ default: "switchoverOnly" }),
    ungraceful: Schema_optionalKey(GlobalAuroraUngraceful),
    globalClusterIdentifier: GlobalClusterIdentifier,
    databaseClusterArns: Schema_Array(AuroraClusterArn),
  }).annotate({ identifier: "GlobalAuroraConfiguration" }),
);

export type GlobalAuroraConfiguration = {
  readonly timeoutMinutes?: typeof Schema_Number.Type;
  readonly crossAccountRole?: IamRoleArn;
  readonly externalId?: typeof Schema_String.Type;
  readonly behavior: GlobalAuroraDefaultBehavior;
  readonly ungraceful?: GlobalAuroraUngraceful;
  readonly globalClusterIdentifier: GlobalClusterIdentifier;
  readonly databaseClusterArns: ReadonlyArray<AuroraClusterArn>;
};

export const EcsCapacityIncreaseConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      timeoutMinutes: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 60 }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      services: Schema_Array(Service).check(
        Schema_isMinLength(2),
        Schema_isMaxLength(2),
      ),
      ungraceful: Schema_optionalKey(EcsUngraceful),
      targetPercent: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 100 }).check(
          Schema_isInt(),
        ),
      ),
      capacityMonitoringApproach: Schema_optionalKey(
        Schema_suspend(
          (): Schema_Codec<EcsCapacityMonitoringApproach> =>
            EcsCapacityMonitoringApproach,
        ).annotate({ default: "sampledMaxInLast24Hours" }),
      ),
      waitELBTargetGroupHealthy: Schema_optionalKey(WaitELBTargetGroupHealthy),
    }).annotate({ identifier: "EcsCapacityIncreaseConfiguration" }),
  );

export type EcsCapacityIncreaseConfiguration = {
  readonly timeoutMinutes?: typeof Schema_Number.Type;
  readonly services: ReadonlyArray<Service>;
  readonly ungraceful?: EcsUngraceful;
  readonly targetPercent?: typeof Schema_Number.Type;
  readonly capacityMonitoringApproach?: EcsCapacityMonitoringApproach;
  readonly waitELBTargetGroupHealthy?: WaitELBTargetGroupHealthy;
};

export const Route53HealthCheckConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      timeoutMinutes: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 60 }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      crossAccountRole: Schema_optionalKey(IamRoleArn),
      externalId: Schema_optionalKey(Schema_String),
      hostedZoneId: Route53HostedZoneId,
      recordName: Route53RecordName,
      recordSets: Schema_optionalKey(Schema_Array(Route53ResourceRecordSet)),
    }).annotate({ identifier: "Route53HealthCheckConfiguration" }),
);

export type Route53HealthCheckConfiguration = {
  readonly timeoutMinutes?: typeof Schema_Number.Type;
  readonly crossAccountRole?: IamRoleArn;
  readonly externalId?: typeof Schema_String.Type;
  readonly hostedZoneId: Route53HostedZoneId;
  readonly recordName: Route53RecordName;
  readonly recordSets?: ReadonlyArray<Route53ResourceRecordSet>;
};

export const DocumentDbConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    timeoutMinutes: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 60 }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    crossAccountRole: Schema_optionalKey(IamRoleArn),
    externalId: Schema_optionalKey(Schema_String),
    behavior: Schema_suspend(
      (): Schema_Codec<DocumentDbDefaultBehavior> => DocumentDbDefaultBehavior,
    ).annotate({ default: "switchoverOnly" }),
    ungraceful: Schema_optionalKey(DocumentDbUngraceful),
    globalClusterIdentifier: DocumentDbGlobalClusterIdentifier,
    databaseClusterArns: Schema_Array(DocumentDbClusterArn),
  }).annotate({ identifier: "DocumentDbConfiguration" }),
);

export type DocumentDbConfiguration = {
  readonly timeoutMinutes?: typeof Schema_Number.Type;
  readonly crossAccountRole?: IamRoleArn;
  readonly externalId?: typeof Schema_String.Type;
  readonly behavior: DocumentDbDefaultBehavior;
  readonly ungraceful?: DocumentDbUngraceful;
  readonly globalClusterIdentifier: DocumentDbGlobalClusterIdentifier;
  readonly databaseClusterArns: ReadonlyArray<DocumentDbClusterArn>;
};

export const RdsPromoteReadReplicaConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      timeoutMinutes: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 60 }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      crossAccountRole: Schema_optionalKey(IamRoleArn),
      externalId: Schema_optionalKey(Schema_String),
      dbInstanceArnMap: RdsDbInstanceArnMap,
    }).annotate({ identifier: "RdsPromoteReadReplicaConfiguration" }),
  );

export type RdsPromoteReadReplicaConfiguration = {
  readonly timeoutMinutes?: typeof Schema_Number.Type;
  readonly crossAccountRole?: IamRoleArn;
  readonly externalId?: typeof Schema_String.Type;
  readonly dbInstanceArnMap: RdsDbInstanceArnMap;
};

export const RdsCreateCrossRegionReplicaConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      timeoutMinutes: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 60 }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      crossAccountRole: Schema_optionalKey(IamRoleArn),
      externalId: Schema_optionalKey(Schema_String),
      dbInstanceArnMap: RdsDbInstanceArnMap,
    }).annotate({ identifier: "RdsCreateCrossRegionReplicaConfiguration" }),
  );

export type RdsCreateCrossRegionReplicaConfiguration = {
  readonly timeoutMinutes?: typeof Schema_Number.Type;
  readonly crossAccountRole?: IamRoleArn;
  readonly externalId?: typeof Schema_String.Type;
  readonly dbInstanceArnMap: RdsDbInstanceArnMap;
};

export const AuroraProvisionedScalingConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      timeoutMinutes: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 60 }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      crossAccountRole: Schema_optionalKey(IamRoleArn),
      externalId: Schema_optionalKey(Schema_String),
      globalClusterIdentifier: GlobalClusterIdentifier,
      regionDatabaseClusterArns: RegionAuroraClusterMap,
      instanceArns: RegionAuroraInstanceArnMap,
    }).annotate({ identifier: "AuroraProvisionedScalingConfiguration" }),
  );

export type AuroraProvisionedScalingConfiguration = {
  readonly timeoutMinutes?: typeof Schema_Number.Type;
  readonly crossAccountRole?: IamRoleArn;
  readonly externalId?: typeof Schema_String.Type;
  readonly globalClusterIdentifier: GlobalClusterIdentifier;
  readonly regionDatabaseClusterArns: RegionAuroraClusterMap;
  readonly instanceArns: RegionAuroraInstanceArnMap;
};

export const NeptuneGlobalDatabaseConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      timeoutMinutes: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 60 }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      crossAccountRole: Schema_optionalKey(IamRoleArn),
      externalId: Schema_optionalKey(Schema_String),
      behavior: Schema_suspend(
        (): Schema_Codec<NeptuneDefaultBehavior> => NeptuneDefaultBehavior,
      ).annotate({ default: "switchoverOnly" }),
      ungraceful: Schema_optionalKey(NeptuneUngraceful),
      globalClusterIdentifier: NeptuneGlobalClusterIdentifier,
      regionDatabaseClusterArns: RegionNeptuneClusterArnMap,
    }).annotate({ identifier: "NeptuneGlobalDatabaseConfiguration" }),
  );

export type NeptuneGlobalDatabaseConfiguration = {
  readonly timeoutMinutes?: typeof Schema_Number.Type;
  readonly crossAccountRole?: IamRoleArn;
  readonly externalId?: typeof Schema_String.Type;
  readonly behavior: NeptuneDefaultBehavior;
  readonly ungraceful?: NeptuneUngraceful;
  readonly globalClusterIdentifier: NeptuneGlobalClusterIdentifier;
  readonly regionDatabaseClusterArns: RegionNeptuneClusterArnMap;
};

export const RdsSwitchoverReadReplicaConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      timeoutMinutes: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 60 }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      crossAccountRole: Schema_optionalKey(IamRoleArn),
      externalId: Schema_optionalKey(Schema_String),
      dbInstanceArnMap: RdsDbInstanceArnMap,
      ungraceful: Schema_optionalKey(RdsUngraceful),
    }).annotate({ identifier: "RdsSwitchoverReadReplicaConfiguration" }),
  );

export type RdsSwitchoverReadReplicaConfiguration = {
  readonly timeoutMinutes?: typeof Schema_Number.Type;
  readonly crossAccountRole?: IamRoleArn;
  readonly externalId?: typeof Schema_String.Type;
  readonly dbInstanceArnMap: RdsDbInstanceArnMap;
  readonly ungraceful?: RdsUngraceful;
};

export const RegionAndRoutingControls = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Array(ArcRoutingControlState)).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "RegionAndRoutingControls",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type RegionAndRoutingControls = Readonly<
  Record<typeof Schema_String.Type, ReadonlyArray<ArcRoutingControlState>>
>;

export const RegionEventSourceMappingMap = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, EventSourceMapping).check(
      Schema_isMinProperties(1).annotate({
        expected: "a value with at least 1 entry",
      }),
      Schema_isMaxProperties(2).annotate({
        expected: "a value with at most 2 entries",
      }),
      Schema_isPropertyNames(Schema_String.check(schemaPattern_5)).annotate({
        identifier: "RegionEventSourceMappingMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type RegionEventSourceMappingMap = Readonly<
  Record<typeof Schema_String.Type, EventSourceMapping>
>;

export const RegionalScalingResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, KubernetesScalingResource).check(
    Schema_isPropertyNames(Schema_String.check(schemaPattern_5)).annotate({
      identifier: "RegionalScalingResource",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type RegionalScalingResource = Readonly<
  Record<typeof Schema_String.Type, KubernetesScalingResource>
>;

export const SsmDocumentConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    crossAccountRole: Schema_optionalKey(IamRoleArn),
    externalId: Schema_optionalKey(Schema_String),
    documentArn: SsmDocumentArn,
    targets: Schema_Array(SsmTarget).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(5),
    ),
    parameters: Schema_optionalKey(SsmDocumentParameters),
    documentVersion: Schema_optionalKey(SsmDocumentVersion),
  }).annotate({ identifier: "SsmDocumentConfig" }),
);

export type SsmDocumentConfig = {
  readonly crossAccountRole?: IamRoleArn;
  readonly externalId?: typeof Schema_String.Type;
  readonly documentArn: SsmDocumentArn;
  readonly targets: ReadonlyArray<SsmTarget>;
  readonly parameters?: SsmDocumentParameters;
  readonly documentVersion?: SsmDocumentVersion;
};

export const GetPlanEvaluationStatusResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      planArn: PlanArn,
      lastEvaluationTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      lastEvaluatedVersion: Schema_optionalKey(Schema_String),
      region: Schema_optionalKey(Region),
      evaluationState: Schema_optionalKey(EvaluationStatus),
      warnings: Schema_optionalKey(Schema_Array(ResourceWarning)),
      nextToken: Schema_optionalKey(NextToken),
    }),
);

export type GetPlanEvaluationStatusResponse = {
  readonly planArn: PlanArn;
  readonly lastEvaluationTime?: typeof Schema_Number.Type;
  readonly lastEvaluatedVersion?: typeof Schema_String.Type;
  readonly region?: Region;
  readonly evaluationState?: EvaluationStatus;
  readonly warnings?: ReadonlyArray<ResourceWarning>;
  readonly nextToken?: NextToken;
};

export const ReportConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    reportOutput: Schema_optionalKey(
      Schema_Array(ReportOutputConfiguration).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1),
      ),
    ),
  }).annotate({ identifier: "ReportConfiguration" }),
);

export type ReportConfiguration = {
  readonly reportOutput?: ReadonlyArray<ReportOutputConfiguration>;
};

export const GeneratedReport = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    reportGenerationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    reportOutput: Schema_optionalKey(ReportOutput),
  }).annotate({ identifier: "GeneratedReport" }),
);

export type GeneratedReport = {
  readonly reportGenerationTime?: typeof Schema_Number.Type;
  readonly reportOutput?: ReportOutput;
};

export const ArcRoutingControlConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      timeoutMinutes: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 60 }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      crossAccountRole: Schema_optionalKey(IamRoleArn),
      externalId: Schema_optionalKey(Schema_String),
      regionAndRoutingControls: RegionAndRoutingControls,
    }).annotate({ identifier: "ArcRoutingControlConfiguration" }),
);

export type ArcRoutingControlConfiguration = {
  readonly timeoutMinutes?: typeof Schema_Number.Type;
  readonly crossAccountRole?: IamRoleArn;
  readonly externalId?: typeof Schema_String.Type;
  readonly regionAndRoutingControls: RegionAndRoutingControls;
};

export const LambdaEventSourceMappingConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      timeoutMinutes: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 60 }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      action: EventSourceMappingAction,
      regionEventSourceMappings: RegionEventSourceMappingMap,
      ungraceful: Schema_optionalKey(LambdaEventSourceMappingUngraceful),
    }).annotate({ identifier: "LambdaEventSourceMappingConfiguration" }),
  );

export type LambdaEventSourceMappingConfiguration = {
  readonly timeoutMinutes?: typeof Schema_Number.Type;
  readonly action: EventSourceMappingAction;
  readonly regionEventSourceMappings: RegionEventSourceMappingMap;
  readonly ungraceful?: LambdaEventSourceMappingUngraceful;
};

export const KubernetesScalingApplication = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, RegionalScalingResource).check(
      Schema_isPropertyNames(Schema_String).annotate({
        identifier: "KubernetesScalingApplication",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type KubernetesScalingApplication = Readonly<
  Record<typeof Schema_String.Type, RegionalScalingResource>
>;

export const RegionSsmDocumentMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, SsmDocumentConfig).check(
    Schema_isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema_isMaxProperties(2).annotate({
      expected: "a value with at most 2 entries",
    }),
    Schema_isPropertyNames(Schema_String.check(schemaPattern_5)).annotate({
      identifier: "RegionSsmDocumentMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type RegionSsmDocumentMap = Readonly<
  Record<typeof Schema_String.Type, SsmDocumentConfig>
>;

export const EksResourceScalingConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      timeoutMinutes: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 60 }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      kubernetesResourceType: KubernetesResourceType,
      scalingResources: Schema_optionalKey(
        Schema_Array(KubernetesScalingApplication).check(Schema_isMinLength(1)),
      ),
      eksClusters: Schema_optionalKey(
        Schema_Array(EksCluster).check(Schema_isMinLength(2)),
      ),
      ungraceful: Schema_optionalKey(EksResourceScalingUngraceful),
      targetPercent: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 100 }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      capacityMonitoringApproach: Schema_optionalKey(
        Schema_suspend(
          (): Schema_Codec<EksCapacityMonitoringApproach> =>
            EksCapacityMonitoringApproach,
        ).annotate({ default: "sampledMaxInLast24Hours" }),
      ),
    }).annotate({ identifier: "EksResourceScalingConfiguration" }),
);

export type EksResourceScalingConfiguration = {
  readonly timeoutMinutes?: typeof Schema_Number.Type;
  readonly kubernetesResourceType: KubernetesResourceType;
  readonly scalingResources?: ReadonlyArray<KubernetesScalingApplication>;
  readonly eksClusters?: ReadonlyArray<EksCluster>;
  readonly ungraceful?: EksResourceScalingUngraceful;
  readonly targetPercent?: typeof Schema_Number.Type;
  readonly capacityMonitoringApproach?: EksCapacityMonitoringApproach;
};

export const SsmSendCommandConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      timeoutMinutes: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 60 }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      regionDocuments: RegionSsmDocumentMap,
      retryIntervalMinutes: Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
      ),
      ungraceful: Schema_optionalKey(SsmSendCommandUngraceful),
    }).annotate({ identifier: "SsmSendCommandConfiguration" }),
);

export type SsmSendCommandConfiguration = {
  readonly timeoutMinutes?: typeof Schema_Number.Type;
  readonly regionDocuments: RegionSsmDocumentMap;
  readonly retryIntervalMinutes: typeof Schema_Number.Type;
  readonly ungraceful?: SsmSendCommandUngraceful;
};

export const ExecutionBlockConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union(
      [
        Schema_Struct({
          customActionLambdaConfig: CustomActionLambdaConfiguration,
        }).annotate({ title: "customActionLambdaConfig" }),
        Schema_Struct({
          ec2AsgCapacityIncreaseConfig: Ec2AsgCapacityIncreaseConfiguration,
        }).annotate({ title: "ec2AsgCapacityIncreaseConfig" }),
        Schema_Struct({
          executionApprovalConfig: ExecutionApprovalConfiguration,
        }).annotate({ title: "executionApprovalConfig" }),
        Schema_Struct({
          arcRoutingControlConfig: ArcRoutingControlConfiguration,
        }).annotate({ title: "arcRoutingControlConfig" }),
        Schema_Struct({
          globalAuroraConfig: GlobalAuroraConfiguration,
        }).annotate({ title: "globalAuroraConfig" }),
        Schema_Struct({
          parallelConfig: ParallelExecutionBlockConfiguration,
        }).annotate({ title: "parallelConfig" }),
        Schema_Struct({
          regionSwitchPlanConfig: RegionSwitchPlanConfiguration,
        }).annotate({ title: "regionSwitchPlanConfig" }),
        Schema_Struct({
          ecsCapacityIncreaseConfig: EcsCapacityIncreaseConfiguration,
        }).annotate({ title: "ecsCapacityIncreaseConfig" }),
        Schema_Struct({
          eksResourceScalingConfig: EksResourceScalingConfiguration,
        }).annotate({ title: "eksResourceScalingConfig" }),
        Schema_Struct({
          route53HealthCheckConfig: Route53HealthCheckConfiguration,
        }).annotate({ title: "route53HealthCheckConfig" }),
        Schema_Struct({
          documentDbConfig: DocumentDbConfiguration,
        }).annotate({ title: "documentDbConfig" }),
        Schema_Struct({
          rdsPromoteReadReplicaConfig: RdsPromoteReadReplicaConfiguration,
        }).annotate({ title: "rdsPromoteReadReplicaConfig" }),
        Schema_Struct({
          rdsCreateCrossRegionReadReplicaConfig:
            RdsCreateCrossRegionReplicaConfiguration,
        }).annotate({ title: "rdsCreateCrossRegionReadReplicaConfig" }),
        Schema_Struct({
          lambdaEventSourceMappingConfig: LambdaEventSourceMappingConfiguration,
        }).annotate({ title: "lambdaEventSourceMappingConfig" }),
        Schema_Struct({
          auroraServerlessScalingConfig: AuroraServerlessScalingConfiguration,
        }).annotate({ title: "auroraServerlessScalingConfig" }),
        Schema_Struct({
          auroraProvisionedScalingConfig: AuroraProvisionedScalingConfiguration,
        }).annotate({ title: "auroraProvisionedScalingConfig" }),
        Schema_Struct({
          neptuneGlobalDatabaseConfig: NeptuneGlobalDatabaseConfiguration,
        }).annotate({ title: "neptuneGlobalDatabaseConfig" }),
        Schema_Struct({
          rdsSwitchoverReadReplicaConfig: RdsSwitchoverReadReplicaConfiguration,
        }).annotate({ title: "rdsSwitchoverReadReplicaConfig" }),
        Schema_Struct({
          ssmSendCommandConfig: SsmSendCommandConfiguration,
        }).annotate({ title: "ssmSendCommandConfig" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "ExecutionBlockConfiguration" }),
);

export type ExecutionBlockConfiguration =
  | {
      readonly customActionLambdaConfig: CustomActionLambdaConfiguration;
    }
  | {
      readonly ec2AsgCapacityIncreaseConfig: Ec2AsgCapacityIncreaseConfiguration;
    }
  | {
      readonly executionApprovalConfig: ExecutionApprovalConfiguration;
    }
  | {
      readonly arcRoutingControlConfig: ArcRoutingControlConfiguration;
    }
  | {
      readonly globalAuroraConfig: GlobalAuroraConfiguration;
    }
  | {
      readonly parallelConfig: ParallelExecutionBlockConfiguration;
    }
  | {
      readonly regionSwitchPlanConfig: RegionSwitchPlanConfiguration;
    }
  | {
      readonly ecsCapacityIncreaseConfig: EcsCapacityIncreaseConfiguration;
    }
  | {
      readonly eksResourceScalingConfig: EksResourceScalingConfiguration;
    }
  | {
      readonly route53HealthCheckConfig: Route53HealthCheckConfiguration;
    }
  | {
      readonly documentDbConfig: DocumentDbConfiguration;
    }
  | {
      readonly rdsPromoteReadReplicaConfig: RdsPromoteReadReplicaConfiguration;
    }
  | {
      readonly rdsCreateCrossRegionReadReplicaConfig: RdsCreateCrossRegionReplicaConfiguration;
    }
  | {
      readonly lambdaEventSourceMappingConfig: LambdaEventSourceMappingConfiguration;
    }
  | {
      readonly auroraServerlessScalingConfig: AuroraServerlessScalingConfiguration;
    }
  | {
      readonly auroraProvisionedScalingConfig: AuroraProvisionedScalingConfiguration;
    }
  | {
      readonly neptuneGlobalDatabaseConfig: NeptuneGlobalDatabaseConfiguration;
    }
  | {
      readonly rdsSwitchoverReadReplicaConfig: RdsSwitchoverReadReplicaConfiguration;
    }
  | {
      readonly ssmSendCommandConfig: SsmSendCommandConfiguration;
    };

export const Step: Schema_Codec<Step> = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String,
    description: Schema_optionalKey(Schema_String),
    executionBlockConfiguration: ExecutionBlockConfiguration,
    executionBlockType: ExecutionBlockType,
  }).annotate({ identifier: "Step" }),
);

export type Step = {
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly executionBlockConfiguration: ExecutionBlockConfiguration;
  readonly executionBlockType: ExecutionBlockType;
};

export const Workflow = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    steps: Schema_optionalKey(Schema_Array(Step)),
    workflowTargetAction: WorkflowTargetAction,
    workflowTargetRegion: Schema_optionalKey(Region),
    workflowDescription: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "Workflow" }),
);

export type Workflow = {
  readonly steps?: ReadonlyArray<Step>;
  readonly workflowTargetAction: WorkflowTargetAction;
  readonly workflowTargetRegion?: Region;
  readonly workflowDescription?: typeof Schema_String.Type;
};

export const CreatePlanRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    description: Schema_optionalKey(Schema_String),
    workflows: Schema_Array(Workflow),
    executionRole: IamRoleArn,
    recoveryTimeObjectiveMinutes: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(10080).annotate({
          expected: "a value less than or equal to 10080",
        }),
      ),
    ),
    associatedAlarms: Schema_optionalKey(AssociatedAlarmMap),
    triggers: Schema_optionalKey(Schema_Array(Trigger)),
    reportConfiguration: Schema_optionalKey(ReportConfiguration),
    serviceQuotaChecksEnabled: Schema_optionalKey(Schema_Boolean),
    name: PlanName,
    regions: Schema_Array(Region).check(
      Schema_isMinLength(2),
      Schema_isMaxLength(2),
    ),
    recoveryApproach: RecoveryApproach,
    primaryRegion: Schema_optionalKey(Region),
    tags: Schema_optionalKey(Tags),
  }),
);

export type CreatePlanRequest = {
  readonly description?: typeof Schema_String.Type;
  readonly workflows: ReadonlyArray<Workflow>;
  readonly executionRole: IamRoleArn;
  readonly recoveryTimeObjectiveMinutes?: typeof Schema_Number.Type;
  readonly associatedAlarms?: AssociatedAlarmMap;
  readonly triggers?: ReadonlyArray<Trigger>;
  readonly reportConfiguration?: ReportConfiguration;
  readonly serviceQuotaChecksEnabled?: typeof Schema_Boolean.Type;
  readonly name: PlanName;
  readonly regions: ReadonlyArray<Region>;
  readonly recoveryApproach: RecoveryApproach;
  readonly primaryRegion?: Region;
  readonly tags?: Tags;
};

export const UpdatePlanRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: PlanArn,
    description: Schema_optionalKey(Schema_String),
    workflows: Schema_Array(Workflow),
    executionRole: IamRoleArn,
    recoveryTimeObjectiveMinutes: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(10080).annotate({
          expected: "a value less than or equal to 10080",
        }),
      ),
    ),
    associatedAlarms: Schema_optionalKey(AssociatedAlarmMap),
    triggers: Schema_optionalKey(Schema_Array(Trigger)),
    reportConfiguration: Schema_optionalKey(ReportConfiguration),
    serviceQuotaChecksEnabled: Schema_optionalKey(Schema_Boolean),
  }),
);

export type UpdatePlanRequest = {
  readonly arn: PlanArn;
  readonly description?: typeof Schema_String.Type;
  readonly workflows: ReadonlyArray<Workflow>;
  readonly executionRole: IamRoleArn;
  readonly recoveryTimeObjectiveMinutes?: typeof Schema_Number.Type;
  readonly associatedAlarms?: AssociatedAlarmMap;
  readonly triggers?: ReadonlyArray<Trigger>;
  readonly reportConfiguration?: ReportConfiguration;
  readonly serviceQuotaChecksEnabled?: typeof Schema_Boolean.Type;
};

export const Plan = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: PlanArn,
    description: Schema_optionalKey(Schema_String),
    workflows: Schema_Array(Workflow),
    executionRole: IamRoleArn,
    recoveryTimeObjectiveMinutes: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(10080).annotate({
          expected: "a value less than or equal to 10080",
        }),
      ),
    ),
    associatedAlarms: Schema_optionalKey(AssociatedAlarmMap),
    triggers: Schema_optionalKey(Schema_Array(Trigger)),
    reportConfiguration: Schema_optionalKey(ReportConfiguration),
    serviceQuotaChecksEnabled: Schema_optionalKey(Schema_Boolean),
    name: PlanName,
    regions: Schema_Array(Region).check(
      Schema_isMinLength(2),
      Schema_isMaxLength(2),
    ),
    recoveryApproach: RecoveryApproach,
    primaryRegion: Schema_optionalKey(Region),
    owner: AccountId,
    version: Schema_optionalKey(Schema_String),
    updatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "Plan" }),
);

export type Plan = {
  readonly arn: PlanArn;
  readonly description?: typeof Schema_String.Type;
  readonly workflows: ReadonlyArray<Workflow>;
  readonly executionRole: IamRoleArn;
  readonly recoveryTimeObjectiveMinutes?: typeof Schema_Number.Type;
  readonly associatedAlarms?: AssociatedAlarmMap;
  readonly triggers?: ReadonlyArray<Trigger>;
  readonly reportConfiguration?: ReportConfiguration;
  readonly serviceQuotaChecksEnabled?: typeof Schema_Boolean.Type;
  readonly name: PlanName;
  readonly regions: ReadonlyArray<Region>;
  readonly recoveryApproach: RecoveryApproach;
  readonly primaryRegion?: Region;
  readonly owner: AccountId;
  readonly version?: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_Number.Type;
};

export const CreatePlanResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    plan: Schema_optionalKey(Plan),
  }),
);

export type CreatePlanResponse = {
  readonly plan?: Plan;
};

export const GetPlanResponse = CreatePlanResponse;

export type GetPlanResponse = {
  readonly plan?: Plan;
};

export const GetPlanExecutionResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    planArn: PlanArn,
    executionId: Schema_String,
    version: Schema_optionalKey(Schema_String),
    updatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    comment: Schema_optionalKey(Schema_String),
    startTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    endTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    mode: ExecutionMode,
    executionState: ExecutionState,
    executionAction: ExecutionAction,
    executionRegion: Schema_String,
    recoveryExecutionId: Schema_optionalKey(Schema_String),
    stepStates: Schema_optionalKey(Schema_Array(StepState)),
    plan: Schema_optionalKey(Plan),
    actualRecoveryTime: Schema_optionalKey(Duration),
    generatedReportDetails: Schema_optionalKey(
      Schema_Array(GeneratedReport).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(1),
      ),
    ),
    nextToken: Schema_optionalKey(Schema_String),
  }),
);

export type GetPlanExecutionResponse = {
  readonly planArn: PlanArn;
  readonly executionId: typeof Schema_String.Type;
  readonly version?: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_Number.Type;
  readonly comment?: typeof Schema_String.Type;
  readonly startTime: typeof Schema_Number.Type;
  readonly endTime?: typeof Schema_Number.Type;
  readonly mode: ExecutionMode;
  readonly executionState: ExecutionState;
  readonly executionAction: ExecutionAction;
  readonly executionRegion: typeof Schema_String.Type;
  readonly recoveryExecutionId?: typeof Schema_String.Type;
  readonly stepStates?: ReadonlyArray<StepState>;
  readonly plan?: Plan;
  readonly actualRecoveryTime?: Duration;
  readonly generatedReportDetails?: ReadonlyArray<GeneratedReport>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const GetPlanInRegionResponse = CreatePlanResponse;

export type GetPlanInRegionResponse = {
  readonly plan?: Plan;
};

export const UpdatePlanResponse = CreatePlanResponse;

export type UpdatePlanResponse = {
  readonly plan?: Plan;
};
