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
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Json as Schema_Json,
  Literal as Schema_Literal,
  Never as Schema_Never,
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
      "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z0-9-]*):iam::(\\d{12})?:(role((\\u002F)|(\\u002F[\\u0021-\\u007F]+\\u002F))[\\w+=,.@-]+)$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDBFF-\\uDC00\\uDFFF\\r\\n\\t]*$",
      "u",
    ),
  ),
);

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(Schema_String),
  }),
);

export type InternalServerException = {
  readonly Message?: typeof Schema_String.Type;
};

export const InternalServerError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Json.annotate({ expected: "JSON value" }),
  ),
);

export type InternalServerError = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Json.Type>
>;

export const DescribeReleaseLabelInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ReleaseLabel: Schema_optionalKey(Schema_String),
    NextToken: Schema_optionalKey(Schema_String),
    MaxResults: Schema_optionalKey(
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
  }),
);

export type DescribeReleaseLabelInput = {
  readonly ReleaseLabel?: typeof Schema_String.Type;
  readonly NextToken?: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const GetBlockPublicAccessConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, Schema_Never),
  );

export type GetBlockPublicAccessConfigurationInput = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Never.Type>
>;

export const ListReleaseLabelsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ReleaseLabels: Schema_optionalKey(Schema_Array(Schema_String)),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type ListReleaseLabelsOutput = {
  readonly ReleaseLabels?: ReadonlyArray<typeof Schema_String.Type>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListSecurityConfigurationsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Marker: Schema_optionalKey(Schema_String),
    }),
);

export type ListSecurityConfigurationsInput = {
  readonly Marker?: typeof Schema_String.Type;
};

export const ListStudiosInput = ListSecurityConfigurationsInput;

export type ListStudiosInput = {
  readonly Marker?: typeof Schema_String.Type;
};

export const ListSupportedInstanceTypesInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ReleaseLabel: Schema_String,
      Marker: Schema_optionalKey(Schema_String),
    }),
);

export type ListSupportedInstanceTypesInput = {
  readonly ReleaseLabel: typeof Schema_String.Type;
  readonly Marker?: typeof Schema_String.Type;
};

export const ModifyClusterInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterId: Schema_String,
    StepConcurrencyLevel: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    ExtendedSupport: Schema_optionalKey(Schema_Boolean),
  }),
);

export type ModifyClusterInput = {
  readonly ClusterId: typeof Schema_String.Type;
  readonly StepConcurrencyLevel?: typeof Schema_Number.Type;
  readonly ExtendedSupport?: typeof Schema_Boolean.Type;
};

export const ModifyClusterOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StepConcurrencyLevel: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    ExtendedSupport: Schema_optionalKey(Schema_Boolean),
  }),
);

export type ModifyClusterOutput = {
  readonly StepConcurrencyLevel?: typeof Schema_Number.Type;
  readonly ExtendedSupport?: typeof Schema_Boolean.Type;
};

export const XmlStringMaxLen256 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern.annotate({ identifier: "XmlStringMaxLen256" }),
  ),
);

export type XmlStringMaxLen256 = typeof Schema_String.Type;

export const InstanceFleetId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "InstanceFleetId" }),
  ),
);

export type InstanceFleetId = typeof Schema_String.Type;

export const ArnType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(20),
    Schema_isMaxCodePoints(2048).annotate({ identifier: "ArnType" }),
  ),
);

export type ArnType = typeof Schema_String.Type;

export const ErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256).annotate({ identifier: "ErrorCode" }),
  ),
);

export type ErrorCode = typeof Schema_String.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: Schema_optionalKey(Schema_String),
    Value: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = {
  readonly Key?: typeof Schema_String.Type;
  readonly Value?: typeof Schema_String.Type;
};

export const ClusterId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "ClusterId" }),
  ),
);

export type ClusterId = typeof Schema_String.Type;

export const StepCancellationOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SEND_INTERRUPT"),
    Schema_Literal("TERMINATE_PROCESS"),
  ]).annotate({ identifier: "StepCancellationOption" }),
);

export type StepCancellationOption = "SEND_INTERRUPT" | "TERMINATE_PROCESS";

export const ProfilerType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SHS"),
    Schema_Literal("TEZUI"),
    Schema_Literal("YTS"),
  ]).annotate({ identifier: "ProfilerType" }),
);

export type ProfilerType = "SHS" | "TEZUI" | "YTS";

export const XmlString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(10280),
    schemaPattern.annotate({ identifier: "XmlString" }),
  ),
);

export type XmlString = typeof Schema_String.Type;

export const AuthMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("SSO"), Schema_Literal("IAM")]).annotate({
    identifier: "AuthMode",
  }),
);

export type AuthMode = "SSO" | "IAM";

export const IdcUserAssignment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("REQUIRED"),
    Schema_Literal("OPTIONAL"),
  ]).annotate({ identifier: "IdcUserAssignment" }),
);

export type IdcUserAssignment = "REQUIRED" | "OPTIONAL";

export const IdentityType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("USER"), Schema_Literal("GROUP")]).annotate({
    identifier: "IdentityType",
  }),
);

export type IdentityType = "USER" | "GROUP";

export const JobFlowExecutionState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("STARTING"),
    Schema_Literal("BOOTSTRAPPING"),
    Schema_Literal("RUNNING"),
    Schema_Literal("WAITING"),
    Schema_Literal("SHUTTING_DOWN"),
    Schema_Literal("TERMINATED"),
    Schema_Literal("COMPLETED"),
    Schema_Literal("FAILED"),
  ]).annotate({ identifier: "JobFlowExecutionState" }),
);

export type JobFlowExecutionState =
  | "STARTING"
  | "BOOTSTRAPPING"
  | "RUNNING"
  | "WAITING"
  | "SHUTTING_DOWN"
  | "TERMINATED"
  | "COMPLETED"
  | "FAILED";

export const SimplifiedApplication = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(Schema_String),
    Version: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "SimplifiedApplication" }),
);

export type SimplifiedApplication = {
  readonly Name?: typeof Schema_String.Type;
  readonly Version?: typeof Schema_String.Type;
};

export const OSRelease = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Label: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "OSRelease" }),
);

export type OSRelease = {
  readonly Label?: typeof Schema_String.Type;
};

export const AutoTerminationPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IdleTimeout: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "AutoTerminationPolicy" }),
);

export type AutoTerminationPolicy = {
  readonly IdleTimeout?: typeof Schema_Number.Type;
};

export const OnClusterAppUIType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SparkHistoryServer"),
    Schema_Literal("YarnTimelineService"),
    Schema_Literal("TezUI"),
    Schema_Literal("ApplicationMaster"),
    Schema_Literal("JobHistoryServer"),
    Schema_Literal("ResourceManager"),
  ]).annotate({ identifier: "OnClusterAppUIType" }),
);

export type OnClusterAppUIType =
  | "SparkHistoryServer"
  | "YarnTimelineService"
  | "TezUI"
  | "ApplicationMaster"
  | "JobHistoryServer"
  | "ResourceManager";

export const PersistentAppUIType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SHS"),
    Schema_Literal("TEZ"),
    Schema_Literal("YTS"),
  ]).annotate({ identifier: "PersistentAppUIType" }),
);

export type PersistentAppUIType = "SHS" | "TEZ" | "YTS";

export const SessionId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "SessionId" }),
  ),
);

export type SessionId = typeof Schema_String.Type;

export const Command = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(Schema_String),
    ScriptPath: Schema_optionalKey(Schema_String),
    Args: Schema_optionalKey(Schema_Array(Schema_String)),
  }).annotate({ identifier: "Command" }),
);

export type Command = {
  readonly Name?: typeof Schema_String.Type;
  readonly ScriptPath?: typeof Schema_String.Type;
  readonly Args?: ReadonlyArray<typeof Schema_String.Type>;
};

export const ClusterState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("STARTING"),
    Schema_Literal("BOOTSTRAPPING"),
    Schema_Literal("RUNNING"),
    Schema_Literal("WAITING"),
    Schema_Literal("TERMINATING"),
    Schema_Literal("TERMINATED"),
    Schema_Literal("TERMINATED_WITH_ERRORS"),
  ]).annotate({ identifier: "ClusterState" }),
);

export type ClusterState =
  | "STARTING"
  | "BOOTSTRAPPING"
  | "RUNNING"
  | "WAITING"
  | "TERMINATING"
  | "TERMINATED"
  | "TERMINATED_WITH_ERRORS";

export const InstanceGroupId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "InstanceGroupId" }),
  ),
);

export type InstanceGroupId = typeof Schema_String.Type;

export const InstanceGroupType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("MASTER"),
    Schema_Literal("CORE"),
    Schema_Literal("TASK"),
  ]).annotate({ identifier: "InstanceGroupType" }),
);

export type InstanceGroupType = "MASTER" | "CORE" | "TASK";

export const InstanceFleetType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("MASTER"),
    Schema_Literal("CORE"),
    Schema_Literal("TASK"),
  ]).annotate({ identifier: "InstanceFleetType" }),
);

export type InstanceFleetType = "MASTER" | "CORE" | "TASK";

export const InstanceState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("AWAITING_FULFILLMENT"),
    Schema_Literal("PROVISIONING"),
    Schema_Literal("BOOTSTRAPPING"),
    Schema_Literal("RUNNING"),
    Schema_Literal("TERMINATED"),
  ]).annotate({ identifier: "InstanceState" }),
);

export type InstanceState =
  | "AWAITING_FULFILLMENT"
  | "PROVISIONING"
  | "BOOTSTRAPPING"
  | "RUNNING"
  | "TERMINATED";

export const NotebookExecutionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("START_PENDING"),
    Schema_Literal("STARTING"),
    Schema_Literal("RUNNING"),
    Schema_Literal("FINISHING"),
    Schema_Literal("FINISHED"),
    Schema_Literal("FAILING"),
    Schema_Literal("FAILED"),
    Schema_Literal("STOP_PENDING"),
    Schema_Literal("STOPPING"),
    Schema_Literal("STOPPED"),
  ]).annotate({ identifier: "NotebookExecutionStatus" }),
);

export type NotebookExecutionStatus =
  | "START_PENDING"
  | "STARTING"
  | "RUNNING"
  | "FINISHING"
  | "FINISHED"
  | "FAILING"
  | "FAILED"
  | "STOP_PENDING"
  | "STOPPING"
  | "STOPPED";

export const ReleaseLabelFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Prefix: Schema_optionalKey(Schema_String),
    Application: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "ReleaseLabelFilter" }),
);

export type ReleaseLabelFilter = {
  readonly Prefix?: typeof Schema_String.Type;
  readonly Application?: typeof Schema_String.Type;
};

export const SessionState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SUBMITTED"),
    Schema_Literal("STARTING"),
    Schema_Literal("STARTED"),
    Schema_Literal("IDLE"),
    Schema_Literal("BUSY"),
    Schema_Literal("TERMINATING"),
    Schema_Literal("TERMINATED"),
    Schema_Literal("FAILED"),
  ]).annotate({ identifier: "SessionState" }),
);

export type SessionState =
  | "SUBMITTED"
  | "STARTING"
  | "STARTED"
  | "IDLE"
  | "BUSY"
  | "TERMINATING"
  | "TERMINATED"
  | "FAILED";

export const StepState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PENDING"),
    Schema_Literal("CANCEL_PENDING"),
    Schema_Literal("RUNNING"),
    Schema_Literal("COMPLETED"),
    Schema_Literal("CANCELLED"),
    Schema_Literal("FAILED"),
    Schema_Literal("INTERRUPTED"),
  ]).annotate({ identifier: "StepState" }),
);

export type StepState =
  | "PENDING"
  | "CANCEL_PENDING"
  | "RUNNING"
  | "COMPLETED"
  | "CANCELLED"
  | "FAILED"
  | "INTERRUPTED";

export const SupportedInstanceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: Schema_optionalKey(Schema_String),
    MemoryGB: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    StorageGB: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    VCPU: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    Is64BitsOnly: Schema_optionalKey(Schema_Boolean),
    InstanceFamilyId: Schema_optionalKey(Schema_String),
    EbsOptimizedAvailable: Schema_optionalKey(Schema_Boolean),
    EbsOptimizedByDefault: Schema_optionalKey(Schema_Boolean),
    NumberOfDisks: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    EbsStorageOnly: Schema_optionalKey(Schema_Boolean),
    Architecture: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "SupportedInstanceType" }),
);

export type SupportedInstanceType = {
  readonly Type?: typeof Schema_String.Type;
  readonly MemoryGB?: typeof Schema_Number.Type;
  readonly StorageGB?: typeof Schema_Number.Type;
  readonly VCPU?: typeof Schema_Number.Type;
  readonly Is64BitsOnly?: typeof Schema_Boolean.Type;
  readonly InstanceFamilyId?: typeof Schema_String.Type;
  readonly EbsOptimizedAvailable?: typeof Schema_Boolean.Type;
  readonly EbsOptimizedByDefault?: typeof Schema_Boolean.Type;
  readonly NumberOfDisks?: typeof Schema_Number.Type;
  readonly EbsStorageOnly?: typeof Schema_Boolean.Type;
  readonly Architecture?: typeof Schema_String.Type;
};

export const ScaleDownBehavior = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("TERMINATE_AT_INSTANCE_HOUR"),
    Schema_Literal("TERMINATE_AT_TASK_COMPLETION"),
  ]).annotate({ identifier: "ScaleDownBehavior" }),
);

export type ScaleDownBehavior =
  | "TERMINATE_AT_INSTANCE_HOUR"
  | "TERMINATE_AT_TASK_COMPLETION";

export const RepoUpgradeOnBoot = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("SECURITY"), Schema_Literal("NONE")]).annotate({
    identifier: "RepoUpgradeOnBoot",
  }),
);

export type RepoUpgradeOnBoot = "SECURITY" | "NONE";

export const OutputNotebookFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("HTML").annotate({ identifier: "OutputNotebookFormat" }),
);

export type OutputNotebookFormat = "HTML";

export const IAMRoleArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(20),
    Schema_isMaxCodePoints(2048),
    schemaPattern_2.annotate({ identifier: "IAMRoleArn" }),
  ),
);

export type IAMRoleArn = typeof Schema_String.Type;

export const ClientRequestToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(36).annotate({ identifier: "ClientRequestToken" }),
  ),
);

export type ClientRequestToken = typeof Schema_String.Type;

export const MarketType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("ON_DEMAND"), Schema_Literal("SPOT")]).annotate({
    identifier: "MarketType",
  }),
);

export type MarketType = "ON_DEMAND" | "SPOT";

export const InstanceRoleType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("MASTER"),
    Schema_Literal("CORE"),
    Schema_Literal("TASK"),
  ]).annotate({ identifier: "InstanceRoleType" }),
);

export type InstanceRoleType = "MASTER" | "CORE" | "TASK";

export const InstanceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern.annotate({ identifier: "InstanceType" }),
  ),
);

export type InstanceType = typeof Schema_String.Type;

export const ActionOnFailure = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("TERMINATE_JOB_FLOW"),
    Schema_Literal("TERMINATE_CLUSTER"),
    Schema_Literal("CANCEL_AND_WAIT"),
    Schema_Literal("CONTINUE"),
  ]).annotate({ identifier: "ActionOnFailure" }),
);

export type ActionOnFailure =
  | "TERMINATE_JOB_FLOW"
  | "TERMINATE_CLUSTER"
  | "CANCEL_AND_WAIT"
  | "CONTINUE";

export const CancelStepsRequestStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SUBMITTED"),
    Schema_Literal("FAILED"),
  ]).annotate({ identifier: "CancelStepsRequestStatus" }),
);

export type CancelStepsRequestStatus = "SUBMITTED" | "FAILED";

export const InstanceCollectionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("INSTANCE_FLEET"),
    Schema_Literal("INSTANCE_GROUP"),
  ]).annotate({ identifier: "InstanceCollectionType" }),
);

export type InstanceCollectionType = "INSTANCE_FLEET" | "INSTANCE_GROUP";

export const OptionalArnType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(2048).annotate({ identifier: "OptionalArnType" }),
  ),
);

export type OptionalArnType = typeof Schema_String.Type;

export const PortRange = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MinRange: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(-1).annotate({
        expected: "a value greater than or equal to -1",
      }),
      Schema_isLessThanOrEqualTo(65535).annotate({
        expected: "a value less than or equal to 65535",
      }),
    ),
    MaxRange: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(-1).annotate({
          expected: "a value greater than or equal to -1",
        }),
        Schema_isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    ),
  }).annotate({ identifier: "PortRange" }),
);

export type PortRange = {
  readonly MinRange: typeof Schema_Number.Type;
  readonly MaxRange?: typeof Schema_Number.Type;
};

export const StringMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "StringMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type StringMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const ScalingStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("DEFAULT"),
    Schema_Literal("ADVANCED"),
  ]).annotate({ identifier: "ScalingStrategy" }),
);

export type ScalingStrategy = "DEFAULT" | "ADVANCED";

export const EbsVolume = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Device: Schema_optionalKey(Schema_String),
    VolumeId: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "EbsVolume" }),
);

export type EbsVolume = {
  readonly Device?: typeof Schema_String.Type;
  readonly VolumeId?: typeof Schema_String.Type;
};

export const ReconfigurationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("OVERWRITE"), Schema_Literal("MERGE")]).annotate(
    { identifier: "ReconfigurationType" },
  ),
);

export type ReconfigurationType = "OVERWRITE" | "MERGE";

export const ScalingConstraints = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MinCapacity: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
    ),
    MaxCapacity: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
    ),
  }).annotate({ identifier: "ScalingConstraints" }),
);

export type ScalingConstraints = {
  readonly MinCapacity: typeof Schema_Number.Type;
  readonly MaxCapacity: typeof Schema_Number.Type;
};

export const PlacementGroupStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SPREAD"),
    Schema_Literal("PARTITION"),
    Schema_Literal("CLUSTER"),
    Schema_Literal("NONE"),
  ]).annotate({ identifier: "PlacementGroupStrategy" }),
);

export type PlacementGroupStrategy =
  | "SPREAD"
  | "PARTITION"
  | "CLUSTER"
  | "NONE";

export const ExecutionEngineType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("EMR").annotate({ identifier: "ExecutionEngineType" }),
);

export type ExecutionEngineType = "EMR";

export const UriString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(10280),
    schemaPattern_3.annotate({ identifier: "UriString" }),
  ),
);

export type UriString = typeof Schema_String.Type;

export const ClusterTimeline = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CreationDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ReadyDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EndDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "ClusterTimeline" }),
);

export type ClusterTimeline = {
  readonly CreationDateTime?: typeof Schema_Number.Type;
  readonly ReadyDateTime?: typeof Schema_Number.Type;
  readonly EndDateTime?: typeof Schema_Number.Type;
};

export const FailureDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Reason: Schema_optionalKey(Schema_String),
    Message: Schema_optionalKey(Schema_String),
    LogFile: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "FailureDetails" }),
);

export type FailureDetails = {
  readonly Reason?: typeof Schema_String.Type;
  readonly Message?: typeof Schema_String.Type;
  readonly LogFile?: typeof Schema_String.Type;
};

export const StepTimeline = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CreationDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    StartDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EndDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "StepTimeline" }),
);

export type StepTimeline = {
  readonly CreationDateTime?: typeof Schema_Number.Type;
  readonly StartDateTime?: typeof Schema_Number.Type;
  readonly EndDateTime?: typeof Schema_Number.Type;
};

export const ComputeLimitsUnitType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("InstanceFleetUnits"),
    Schema_Literal("Instances"),
    Schema_Literal("VCPU"),
  ]).annotate({ identifier: "ComputeLimitsUnitType" }),
);

export type ComputeLimitsUnitType = "InstanceFleetUnits" | "Instances" | "VCPU";

export const InstanceFleetState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PROVISIONING"),
    Schema_Literal("BOOTSTRAPPING"),
    Schema_Literal("RUNNING"),
    Schema_Literal("RESIZING"),
    Schema_Literal("RECONFIGURING"),
    Schema_Literal("SUSPENDED"),
    Schema_Literal("TERMINATING"),
    Schema_Literal("TERMINATED"),
  ]).annotate({ identifier: "InstanceFleetState" }),
);

export type InstanceFleetState =
  | "PROVISIONING"
  | "BOOTSTRAPPING"
  | "RUNNING"
  | "RESIZING"
  | "RECONFIGURING"
  | "SUSPENDED"
  | "TERMINATING"
  | "TERMINATED";

export const InstanceFleetTimeline = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CreationDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ReadyDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EndDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "InstanceFleetTimeline" }),
);

export type InstanceFleetTimeline = {
  readonly CreationDateTime?: typeof Schema_Number.Type;
  readonly ReadyDateTime?: typeof Schema_Number.Type;
  readonly EndDateTime?: typeof Schema_Number.Type;
};

export const InstanceGroupState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PROVISIONING"),
    Schema_Literal("BOOTSTRAPPING"),
    Schema_Literal("RUNNING"),
    Schema_Literal("RECONFIGURING"),
    Schema_Literal("RESIZING"),
    Schema_Literal("SUSPENDED"),
    Schema_Literal("TERMINATING"),
    Schema_Literal("TERMINATED"),
    Schema_Literal("ARRESTED"),
    Schema_Literal("SHUTTING_DOWN"),
    Schema_Literal("ENDED"),
  ]).annotate({ identifier: "InstanceGroupState" }),
);

export type InstanceGroupState =
  | "PROVISIONING"
  | "BOOTSTRAPPING"
  | "RUNNING"
  | "RECONFIGURING"
  | "RESIZING"
  | "SUSPENDED"
  | "TERMINATING"
  | "TERMINATED"
  | "ARRESTED"
  | "SHUTTING_DOWN"
  | "ENDED";

export const InstanceGroupTimeline = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CreationDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ReadyDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EndDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "InstanceGroupTimeline" }),
);

export type InstanceGroupTimeline = {
  readonly CreationDateTime?: typeof Schema_Number.Type;
  readonly ReadyDateTime?: typeof Schema_Number.Type;
  readonly EndDateTime?: typeof Schema_Number.Type;
};

export const VolumeSpecification = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    VolumeType: Schema_String,
    Iops: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    SizeInGB: Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    Throughput: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "VolumeSpecification" }),
);

export type VolumeSpecification = {
  readonly VolumeType: typeof Schema_String.Type;
  readonly Iops?: typeof Schema_Number.Type;
  readonly SizeInGB: typeof Schema_Number.Type;
  readonly Throughput?: typeof Schema_Number.Type;
};

export const InstanceResizePolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstancesToTerminate: Schema_optionalKey(Schema_Array(Schema_String)),
    InstancesToProtect: Schema_optionalKey(Schema_Array(Schema_String)),
    InstanceTerminationTimeout: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "InstanceResizePolicy" }),
);

export type InstanceResizePolicy = {
  readonly InstancesToTerminate?: ReadonlyArray<typeof Schema_String.Type>;
  readonly InstancesToProtect?: ReadonlyArray<typeof Schema_String.Type>;
  readonly InstanceTerminationTimeout?: typeof Schema_Number.Type;
};

export const InstanceTimeline = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CreationDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ReadyDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EndDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "InstanceTimeline" }),
);

export type InstanceTimeline = {
  readonly CreationDateTime?: typeof Schema_Number.Type;
  readonly ReadyDateTime?: typeof Schema_Number.Type;
  readonly EndDateTime?: typeof Schema_Number.Type;
};

export const AutoScalingPolicyState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PENDING"),
    Schema_Literal("ATTACHING"),
    Schema_Literal("ATTACHED"),
    Schema_Literal("DETACHING"),
    Schema_Literal("DETACHED"),
    Schema_Literal("FAILED"),
  ]).annotate({ identifier: "AutoScalingPolicyState" }),
);

export type AutoScalingPolicyState =
  | "PENDING"
  | "ATTACHING"
  | "ATTACHED"
  | "DETACHING"
  | "DETACHED"
  | "FAILED";

export const SpotProvisioningTimeoutAction = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("SWITCH_TO_ON_DEMAND"),
      Schema_Literal("TERMINATE_CLUSTER"),
    ]).annotate({ identifier: "SpotProvisioningTimeoutAction" }),
);

export type SpotProvisioningTimeoutAction =
  | "SWITCH_TO_ON_DEMAND"
  | "TERMINATE_CLUSTER";

export const SpotProvisioningAllocationStrategy =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("capacity-optimized"),
      Schema_Literal("price-capacity-optimized"),
      Schema_Literal("lowest-price"),
      Schema_Literal("diversified"),
      Schema_Literal("capacity-optimized-prioritized"),
    ]).annotate({ identifier: "SpotProvisioningAllocationStrategy" }),
  );

export type SpotProvisioningAllocationStrategy =
  | "capacity-optimized"
  | "price-capacity-optimized"
  | "lowest-price"
  | "diversified"
  | "capacity-optimized-prioritized";

export const OnDemandProvisioningAllocationStrategy =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("lowest-price"),
      Schema_Literal("prioritized"),
    ]).annotate({ identifier: "OnDemandProvisioningAllocationStrategy" }),
  );

export type OnDemandProvisioningAllocationStrategy =
  | "lowest-price"
  | "prioritized";

export const ClusterStateChangeReasonCode = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("INTERNAL_ERROR"),
      Schema_Literal("VALIDATION_ERROR"),
      Schema_Literal("INSTANCE_FAILURE"),
      Schema_Literal("INSTANCE_FLEET_TIMEOUT"),
      Schema_Literal("BOOTSTRAP_FAILURE"),
      Schema_Literal("USER_REQUEST"),
      Schema_Literal("STEP_FAILURE"),
      Schema_Literal("ALL_STEPS_COMPLETED"),
    ]).annotate({ identifier: "ClusterStateChangeReasonCode" }),
);

export type ClusterStateChangeReasonCode =
  | "INTERNAL_ERROR"
  | "VALIDATION_ERROR"
  | "INSTANCE_FAILURE"
  | "INSTANCE_FLEET_TIMEOUT"
  | "BOOTSTRAP_FAILURE"
  | "USER_REQUEST"
  | "STEP_FAILURE"
  | "ALL_STEPS_COMPLETED";

export const StepExecutionState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PENDING"),
    Schema_Literal("RUNNING"),
    Schema_Literal("CONTINUE"),
    Schema_Literal("COMPLETED"),
    Schema_Literal("CANCELLED"),
    Schema_Literal("FAILED"),
    Schema_Literal("INTERRUPTED"),
  ]).annotate({ identifier: "StepExecutionState" }),
);

export type StepExecutionState =
  | "PENDING"
  | "RUNNING"
  | "CONTINUE"
  | "COMPLETED"
  | "CANCELLED"
  | "FAILED"
  | "INTERRUPTED";

export const StepStateChangeReasonCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("NONE").annotate({ identifier: "StepStateChangeReasonCode" }),
);

export type StepStateChangeReasonCode = "NONE";

export const InstanceFleetStateChangeReasonCode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("INTERNAL_ERROR"),
      Schema_Literal("VALIDATION_ERROR"),
      Schema_Literal("INSTANCE_FAILURE"),
      Schema_Literal("CLUSTER_TERMINATED"),
    ]).annotate({ identifier: "InstanceFleetStateChangeReasonCode" }),
  );

export type InstanceFleetStateChangeReasonCode =
  | "INTERNAL_ERROR"
  | "VALIDATION_ERROR"
  | "INSTANCE_FAILURE"
  | "CLUSTER_TERMINATED";

export const InstanceGroupStateChangeReasonCode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("INTERNAL_ERROR"),
      Schema_Literal("VALIDATION_ERROR"),
      Schema_Literal("INSTANCE_FAILURE"),
      Schema_Literal("CLUSTER_TERMINATED"),
    ]).annotate({ identifier: "InstanceGroupStateChangeReasonCode" }),
  );

export type InstanceGroupStateChangeReasonCode =
  | "INTERNAL_ERROR"
  | "VALIDATION_ERROR"
  | "INSTANCE_FAILURE"
  | "CLUSTER_TERMINATED";

export const InstanceStateChangeReasonCode = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("INTERNAL_ERROR"),
      Schema_Literal("VALIDATION_ERROR"),
      Schema_Literal("INSTANCE_FAILURE"),
      Schema_Literal("BOOTSTRAP_FAILURE"),
      Schema_Literal("CLUSTER_TERMINATED"),
    ]).annotate({ identifier: "InstanceStateChangeReasonCode" }),
);

export type InstanceStateChangeReasonCode =
  | "INTERNAL_ERROR"
  | "VALIDATION_ERROR"
  | "INSTANCE_FAILURE"
  | "BOOTSTRAP_FAILURE"
  | "CLUSTER_TERMINATED";

export const AutoScalingPolicyStateChangeReasonCode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("USER_REQUEST"),
      Schema_Literal("PROVISION_FAILURE"),
      Schema_Literal("CLEANUP_FAILURE"),
    ]).annotate({ identifier: "AutoScalingPolicyStateChangeReasonCode" }),
  );

export type AutoScalingPolicyStateChangeReasonCode =
  | "USER_REQUEST"
  | "PROVISION_FAILURE"
  | "CLEANUP_FAILURE";

export const LogUploadPolicyValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("emr-managed"),
    Schema_Literal("on-customer-s3only"),
    Schema_Literal("disabled"),
  ]).annotate({ identifier: "LogUploadPolicyValue" }),
);

export type LogUploadPolicyValue =
  | "emr-managed"
  | "on-customer-s3only"
  | "disabled";

export const OnDemandCapacityReservationUsageStrategy =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Literal("use-capacity-reservations-first").annotate({
      identifier: "OnDemandCapacityReservationUsageStrategy",
    }),
  );

export type OnDemandCapacityReservationUsageStrategy =
  "use-capacity-reservations-first";

export const OnDemandCapacityReservationPreference =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([Schema_Literal("open"), Schema_Literal("none")]).annotate({
      identifier: "OnDemandCapacityReservationPreference",
    }),
  );

export type OnDemandCapacityReservationPreference = "open" | "none";

export const AdjustmentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CHANGE_IN_CAPACITY"),
    Schema_Literal("PERCENT_CHANGE_IN_CAPACITY"),
    Schema_Literal("EXACT_CAPACITY"),
  ]).annotate({ identifier: "AdjustmentType" }),
);

export type AdjustmentType =
  | "CHANGE_IN_CAPACITY"
  | "PERCENT_CHANGE_IN_CAPACITY"
  | "EXACT_CAPACITY";

export const ComparisonOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("GREATER_THAN_OR_EQUAL"),
    Schema_Literal("GREATER_THAN"),
    Schema_Literal("LESS_THAN"),
    Schema_Literal("LESS_THAN_OR_EQUAL"),
  ]).annotate({ identifier: "ComparisonOperator" }),
);

export type ComparisonOperator =
  | "GREATER_THAN_OR_EQUAL"
  | "GREATER_THAN"
  | "LESS_THAN"
  | "LESS_THAN_OR_EQUAL";

export const Statistic = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SAMPLE_COUNT"),
    Schema_Literal("AVERAGE"),
    Schema_Literal("SUM"),
    Schema_Literal("MINIMUM"),
    Schema_Literal("MAXIMUM"),
  ]).annotate({ identifier: "Statistic" }),
);

export type Statistic =
  | "SAMPLE_COUNT"
  | "AVERAGE"
  | "SUM"
  | "MINIMUM"
  | "MAXIMUM";

export const Unit = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("NONE"),
    Schema_Literal("SECONDS"),
    Schema_Literal("MICRO_SECONDS"),
    Schema_Literal("MILLI_SECONDS"),
    Schema_Literal("BYTES"),
    Schema_Literal("KILO_BYTES"),
    Schema_Literal("MEGA_BYTES"),
    Schema_Literal("GIGA_BYTES"),
    Schema_Literal("TERA_BYTES"),
    Schema_Literal("BITS"),
    Schema_Literal("KILO_BITS"),
    Schema_Literal("MEGA_BITS"),
    Schema_Literal("GIGA_BITS"),
    Schema_Literal("TERA_BITS"),
    Schema_Literal("PERCENT"),
    Schema_Literal("COUNT"),
    Schema_Literal("BYTES_PER_SECOND"),
    Schema_Literal("KILO_BYTES_PER_SECOND"),
    Schema_Literal("MEGA_BYTES_PER_SECOND"),
    Schema_Literal("GIGA_BYTES_PER_SECOND"),
    Schema_Literal("TERA_BYTES_PER_SECOND"),
    Schema_Literal("BITS_PER_SECOND"),
    Schema_Literal("KILO_BITS_PER_SECOND"),
    Schema_Literal("MEGA_BITS_PER_SECOND"),
    Schema_Literal("GIGA_BITS_PER_SECOND"),
    Schema_Literal("TERA_BITS_PER_SECOND"),
    Schema_Literal("COUNT_PER_SECOND"),
  ]).annotate({ identifier: "Unit" }),
);

export type Unit =
  | "NONE"
  | "SECONDS"
  | "MICRO_SECONDS"
  | "MILLI_SECONDS"
  | "BYTES"
  | "KILO_BYTES"
  | "MEGA_BYTES"
  | "GIGA_BYTES"
  | "TERA_BYTES"
  | "BITS"
  | "KILO_BITS"
  | "MEGA_BITS"
  | "GIGA_BITS"
  | "TERA_BITS"
  | "PERCENT"
  | "COUNT"
  | "BYTES_PER_SECOND"
  | "KILO_BYTES_PER_SECOND"
  | "MEGA_BYTES_PER_SECOND"
  | "GIGA_BYTES_PER_SECOND"
  | "TERA_BYTES_PER_SECOND"
  | "BITS_PER_SECOND"
  | "KILO_BITS_PER_SECOND"
  | "MEGA_BITS_PER_SECOND"
  | "GIGA_BITS_PER_SECOND"
  | "TERA_BITS_PER_SECOND"
  | "COUNT_PER_SECOND";

export const MetricDimension = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: Schema_optionalKey(Schema_String),
    Value: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "MetricDimension" }),
);

export type MetricDimension = {
  readonly Key?: typeof Schema_String.Type;
  readonly Value?: typeof Schema_String.Type;
};

export const AddJobFlowStepsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StepIds: Schema_optionalKey(Schema_Array(XmlStringMaxLen256)),
  }),
);

export type AddJobFlowStepsOutput = {
  readonly StepIds?: ReadonlyArray<XmlStringMaxLen256>;
};

export const CreatePersistentAppUIOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PersistentAppUIId: Schema_optionalKey(XmlStringMaxLen256),
      RuntimeRoleEnabledCluster: Schema_optionalKey(Schema_Boolean),
    }),
);

export type CreatePersistentAppUIOutput = {
  readonly PersistentAppUIId?: XmlStringMaxLen256;
  readonly RuntimeRoleEnabledCluster?: typeof Schema_Boolean.Type;
};

export const DeleteStudioInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StudioId: XmlStringMaxLen256,
  }),
);

export type DeleteStudioInput = {
  readonly StudioId: XmlStringMaxLen256;
};

export const DescribeNotebookExecutionInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NotebookExecutionId: XmlStringMaxLen256,
    }),
);

export type DescribeNotebookExecutionInput = {
  readonly NotebookExecutionId: XmlStringMaxLen256;
};

export const DescribePersistentAppUIInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PersistentAppUIId: XmlStringMaxLen256,
    }),
);

export type DescribePersistentAppUIInput = {
  readonly PersistentAppUIId: XmlStringMaxLen256;
};

export const DescribeStudioInput = DeleteStudioInput;

export type DescribeStudioInput = {
  readonly StudioId: XmlStringMaxLen256;
};

export const StartNotebookExecutionOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NotebookExecutionId: Schema_optionalKey(XmlStringMaxLen256),
    }),
);

export type StartNotebookExecutionOutput = {
  readonly NotebookExecutionId?: XmlStringMaxLen256;
};

export const StopNotebookExecutionInput = DescribeNotebookExecutionInput;

export type StopNotebookExecutionInput = {
  readonly NotebookExecutionId: XmlStringMaxLen256;
};

export const EMRContainersConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    JobRunId: Schema_optionalKey(XmlStringMaxLen256),
  }).annotate({ identifier: "EMRContainersConfig" }),
);

export type EMRContainersConfig = {
  readonly JobRunId?: XmlStringMaxLen256;
};

export const KerberosAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Realm: XmlStringMaxLen256,
    KdcAdminPassword: XmlStringMaxLen256,
    CrossRealmTrustPrincipalPassword: Schema_optionalKey(XmlStringMaxLen256),
    ADDomainJoinUser: Schema_optionalKey(XmlStringMaxLen256),
    ADDomainJoinPassword: Schema_optionalKey(XmlStringMaxLen256),
  }).annotate({ identifier: "KerberosAttributes" }),
);

export type KerberosAttributes = {
  readonly Realm: XmlStringMaxLen256;
  readonly KdcAdminPassword: XmlStringMaxLen256;
  readonly CrossRealmTrustPrincipalPassword?: XmlStringMaxLen256;
  readonly ADDomainJoinUser?: XmlStringMaxLen256;
  readonly ADDomainJoinPassword?: XmlStringMaxLen256;
};

export const Ec2InstanceAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Ec2KeyName: Schema_optionalKey(Schema_String),
    Ec2SubnetId: Schema_optionalKey(Schema_String),
    RequestedEc2SubnetIds: Schema_optionalKey(Schema_Array(XmlStringMaxLen256)),
    Ec2AvailabilityZone: Schema_optionalKey(Schema_String),
    RequestedEc2AvailabilityZones: Schema_optionalKey(
      Schema_Array(XmlStringMaxLen256),
    ),
    IamInstanceProfile: Schema_optionalKey(Schema_String),
    EmrManagedMasterSecurityGroup: Schema_optionalKey(Schema_String),
    EmrManagedSlaveSecurityGroup: Schema_optionalKey(Schema_String),
    ServiceAccessSecurityGroup: Schema_optionalKey(Schema_String),
    AdditionalMasterSecurityGroups: Schema_optionalKey(
      Schema_Array(Schema_String),
    ),
    AdditionalSlaveSecurityGroups: Schema_optionalKey(
      Schema_Array(Schema_String),
    ),
  }).annotate({ identifier: "Ec2InstanceAttributes" }),
);

export type Ec2InstanceAttributes = {
  readonly Ec2KeyName?: typeof Schema_String.Type;
  readonly Ec2SubnetId?: typeof Schema_String.Type;
  readonly RequestedEc2SubnetIds?: ReadonlyArray<XmlStringMaxLen256>;
  readonly Ec2AvailabilityZone?: typeof Schema_String.Type;
  readonly RequestedEc2AvailabilityZones?: ReadonlyArray<XmlStringMaxLen256>;
  readonly IamInstanceProfile?: typeof Schema_String.Type;
  readonly EmrManagedMasterSecurityGroup?: typeof Schema_String.Type;
  readonly EmrManagedSlaveSecurityGroup?: typeof Schema_String.Type;
  readonly ServiceAccessSecurityGroup?: typeof Schema_String.Type;
  readonly AdditionalMasterSecurityGroups?: ReadonlyArray<
    typeof Schema_String.Type
  >;
  readonly AdditionalSlaveSecurityGroups?: ReadonlyArray<
    typeof Schema_String.Type
  >;
};

export const UsernamePassword = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Username: Schema_optionalKey(XmlStringMaxLen256),
    Password: Schema_optionalKey(XmlStringMaxLen256),
  }).annotate({ identifier: "UsernamePassword", format: "password" }),
);

export type UsernamePassword = {
  readonly Username?: XmlStringMaxLen256;
  readonly Password?: XmlStringMaxLen256;
};

export const AddInstanceFleetOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterId: Schema_optionalKey(XmlStringMaxLen256),
    InstanceFleetId: Schema_optionalKey(InstanceFleetId),
    ClusterArn: Schema_optionalKey(ArnType),
  }),
);

export type AddInstanceFleetOutput = {
  readonly ClusterId?: XmlStringMaxLen256;
  readonly InstanceFleetId?: InstanceFleetId;
  readonly ClusterArn?: ArnType;
};

export const AddInstanceGroupsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    JobFlowId: Schema_optionalKey(XmlStringMaxLen256),
    InstanceGroupIds: Schema_optionalKey(Schema_Array(XmlStringMaxLen256)),
    ClusterArn: Schema_optionalKey(ArnType),
  }),
);

export type AddInstanceGroupsOutput = {
  readonly JobFlowId?: XmlStringMaxLen256;
  readonly InstanceGroupIds?: ReadonlyArray<XmlStringMaxLen256>;
  readonly ClusterArn?: ArnType;
};

export const GetClusterSessionCredentialsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ClusterId: XmlStringMaxLen256,
      ExecutionRoleArn: Schema_optionalKey(ArnType),
    }),
  );

export type GetClusterSessionCredentialsInput = {
  readonly ClusterId: XmlStringMaxLen256;
  readonly ExecutionRoleArn?: ArnType;
};

export const RunJobFlowOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    JobFlowId: Schema_optionalKey(XmlStringMaxLen256),
    ClusterArn: Schema_optionalKey(ArnType),
  }),
);

export type RunJobFlowOutput = {
  readonly JobFlowId?: XmlStringMaxLen256;
  readonly ClusterArn?: ArnType;
};

export const BlockPublicAccessConfigurationMetadata =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CreationDateTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      CreatedByArn: ArnType,
    }).annotate({ identifier: "BlockPublicAccessConfigurationMetadata" }),
  );

export type BlockPublicAccessConfigurationMetadata = {
  readonly CreationDateTime: typeof Schema_Number.Type;
  readonly CreatedByArn: ArnType;
};

export const InvalidRequestException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ErrorCode: Schema_optionalKey(ErrorCode),
    Message: Schema_optionalKey(Schema_String),
  }),
);

export type InvalidRequestException = {
  readonly ErrorCode?: ErrorCode;
  readonly Message?: typeof Schema_String.Type;
};

export const AddTagsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceId: Schema_String,
    Tags: Schema_Array(Tag),
    ClusterId: Schema_optionalKey(ClusterId),
  }),
);

export type AddTagsInput = {
  readonly ResourceId: typeof Schema_String.Type;
  readonly Tags: ReadonlyArray<Tag>;
  readonly ClusterId?: ClusterId;
};

export const DescribeClusterInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterId: ClusterId,
  }),
);

export type DescribeClusterInput = {
  readonly ClusterId: ClusterId;
};

export const DescribeStepInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterId: ClusterId,
    StepId: Schema_String,
  }),
);

export type DescribeStepInput = {
  readonly ClusterId: ClusterId;
  readonly StepId: typeof Schema_String.Type;
};

export const GetAutoTerminationPolicyInput = DescribeClusterInput;

export type GetAutoTerminationPolicyInput = {
  readonly ClusterId: ClusterId;
};

export const GetManagedScalingPolicyInput = DescribeClusterInput;

export type GetManagedScalingPolicyInput = {
  readonly ClusterId: ClusterId;
};

export const ListBootstrapActionsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterId: ClusterId,
    Marker: Schema_optionalKey(Schema_String),
  }),
);

export type ListBootstrapActionsInput = {
  readonly ClusterId: ClusterId;
  readonly Marker?: typeof Schema_String.Type;
};

export const ListInstanceFleetsInput = ListBootstrapActionsInput;

export type ListInstanceFleetsInput = {
  readonly ClusterId: ClusterId;
  readonly Marker?: typeof Schema_String.Type;
};

export const ListInstanceGroupsInput = ListBootstrapActionsInput;

export type ListInstanceGroupsInput = {
  readonly ClusterId: ClusterId;
  readonly Marker?: typeof Schema_String.Type;
};

export const RemoveAutoTerminationPolicyInput = DescribeClusterInput;

export type RemoveAutoTerminationPolicyInput = {
  readonly ClusterId: ClusterId;
};

export const RemoveManagedScalingPolicyInput = DescribeClusterInput;

export type RemoveManagedScalingPolicyInput = {
  readonly ClusterId: ClusterId;
};

export const RemoveTagsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceId: Schema_String,
    TagKeys: Schema_Array(Schema_String),
    ClusterId: Schema_optionalKey(ClusterId),
  }),
);

export type RemoveTagsInput = {
  readonly ResourceId: typeof Schema_String.Type;
  readonly TagKeys: ReadonlyArray<typeof Schema_String.Type>;
  readonly ClusterId?: ClusterId;
};

export const CancelStepsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterId: XmlStringMaxLen256,
    StepIds: Schema_Array(XmlStringMaxLen256),
    StepCancellationOption: Schema_optionalKey(StepCancellationOption),
  }),
);

export type CancelStepsInput = {
  readonly ClusterId: XmlStringMaxLen256;
  readonly StepIds: ReadonlyArray<XmlStringMaxLen256>;
  readonly StepCancellationOption?: StepCancellationOption;
};

export const CreateSecurityConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: XmlString,
      SecurityConfiguration: Schema_String,
    }),
  );

export type CreateSecurityConfigurationInput = {
  readonly Name: XmlString;
  readonly SecurityConfiguration: typeof Schema_String.Type;
};

export const CreateSecurityConfigurationOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: XmlString,
      CreationDateTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
  );

export type CreateSecurityConfigurationOutput = {
  readonly Name: XmlString;
  readonly CreationDateTime: typeof Schema_Number.Type;
};

export const CreateStudioOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StudioId: Schema_optionalKey(XmlStringMaxLen256),
    Url: Schema_optionalKey(XmlString),
  }),
);

export type CreateStudioOutput = {
  readonly StudioId?: XmlStringMaxLen256;
  readonly Url?: XmlString;
};

export const DeleteSecurityConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: XmlString,
    }),
  );

export type DeleteSecurityConfigurationInput = {
  readonly Name: XmlString;
};

export const DescribeSecurityConfigurationInput =
  DeleteSecurityConfigurationInput;

export type DescribeSecurityConfigurationInput = {
  readonly Name: XmlString;
};

export const DescribeSecurityConfigurationOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: Schema_optionalKey(XmlString),
      SecurityConfiguration: Schema_optionalKey(Schema_String),
      CreationDateTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
  );

export type DescribeSecurityConfigurationOutput = {
  readonly Name?: XmlString;
  readonly SecurityConfiguration?: typeof Schema_String.Type;
  readonly CreationDateTime?: typeof Schema_Number.Type;
};

export const GetOnClusterAppUIPresignedURLOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      PresignedURLReady: Schema_optionalKey(Schema_Boolean),
      PresignedURL: Schema_optionalKey(XmlString),
    }),
  );

export type GetOnClusterAppUIPresignedURLOutput = {
  readonly PresignedURLReady?: typeof Schema_Boolean.Type;
  readonly PresignedURL?: XmlString;
};

export const GetPersistentAppUIPresignedURLOutput =
  GetOnClusterAppUIPresignedURLOutput;

export type GetPersistentAppUIPresignedURLOutput = {
  readonly PresignedURLReady?: typeof Schema_Boolean.Type;
  readonly PresignedURL?: XmlString;
};

export const SetKeepJobFlowAliveWhenNoStepsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      JobFlowIds: Schema_Array(XmlString),
      KeepJobFlowAliveWhenNoSteps: Schema_Boolean,
    }),
  );

export type SetKeepJobFlowAliveWhenNoStepsInput = {
  readonly JobFlowIds: ReadonlyArray<XmlString>;
  readonly KeepJobFlowAliveWhenNoSteps: typeof Schema_Boolean.Type;
};

export const SetTerminationProtectionInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      JobFlowIds: Schema_Array(XmlString),
      TerminationProtected: Schema_Boolean,
    }),
);

export type SetTerminationProtectionInput = {
  readonly JobFlowIds: ReadonlyArray<XmlString>;
  readonly TerminationProtected: typeof Schema_Boolean.Type;
};

export const SetUnhealthyNodeReplacementInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      JobFlowIds: Schema_Array(XmlString),
      UnhealthyNodeReplacement: Schema_Boolean,
    }),
  );

export type SetUnhealthyNodeReplacementInput = {
  readonly JobFlowIds: ReadonlyArray<XmlString>;
  readonly UnhealthyNodeReplacement: typeof Schema_Boolean.Type;
};

export const SetVisibleToAllUsersInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    JobFlowIds: Schema_Array(XmlString),
    VisibleToAllUsers: Schema_Boolean,
  }),
);

export type SetVisibleToAllUsersInput = {
  readonly JobFlowIds: ReadonlyArray<XmlString>;
  readonly VisibleToAllUsers: typeof Schema_Boolean.Type;
};

export const TerminateJobFlowsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    JobFlowIds: Schema_Array(XmlString),
  }),
);

export type TerminateJobFlowsInput = {
  readonly JobFlowIds: ReadonlyArray<XmlString>;
};

export const UpdateStudioInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StudioId: XmlStringMaxLen256,
    Name: Schema_optionalKey(XmlStringMaxLen256),
    Description: Schema_optionalKey(XmlStringMaxLen256),
    SubnetIds: Schema_optionalKey(Schema_Array(Schema_String)),
    DefaultS3Location: Schema_optionalKey(XmlString),
    EncryptionKeyArn: Schema_optionalKey(XmlString),
  }),
);

export type UpdateStudioInput = {
  readonly StudioId: XmlStringMaxLen256;
  readonly Name?: XmlStringMaxLen256;
  readonly Description?: XmlStringMaxLen256;
  readonly SubnetIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly DefaultS3Location?: XmlString;
  readonly EncryptionKeyArn?: XmlString;
};

export const SecurityConfigurationSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: Schema_optionalKey(XmlString),
      CreationDateTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "SecurityConfigurationSummary" }),
);

export type SecurityConfigurationSummary = {
  readonly Name?: XmlString;
  readonly CreationDateTime?: typeof Schema_Number.Type;
};

export const SupportedProductConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(XmlStringMaxLen256),
    Args: Schema_optionalKey(Schema_Array(XmlString)),
  }).annotate({ identifier: "SupportedProductConfig" }),
);

export type SupportedProductConfig = {
  readonly Name?: XmlStringMaxLen256;
  readonly Args?: ReadonlyArray<XmlString>;
};

export const EnvironmentVariablesMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, XmlString).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
        schemaPattern,
      ),
    ).annotate({
      identifier: "EnvironmentVariablesMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type EnvironmentVariablesMap = Readonly<
  Record<typeof Schema_String.Type, XmlString>
>;

export const PlacementType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AvailabilityZone: Schema_optionalKey(XmlString),
    AvailabilityZones: Schema_optionalKey(Schema_Array(XmlStringMaxLen256)),
  }).annotate({ identifier: "PlacementType" }),
);

export type PlacementType = {
  readonly AvailabilityZone?: XmlString;
  readonly AvailabilityZones?: ReadonlyArray<XmlStringMaxLen256>;
};

export const ScriptBootstrapActionConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Path: XmlString,
      Args: Schema_optionalKey(Schema_Array(XmlString)),
    }).annotate({ identifier: "ScriptBootstrapActionConfig" }),
);

export type ScriptBootstrapActionConfig = {
  readonly Path: XmlString;
  readonly Args?: ReadonlyArray<XmlString>;
};

export const SessionManagedLoggingConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Enabled: Schema_optionalKey(Schema_Boolean),
      EncryptionKeyArn: Schema_optionalKey(XmlString),
    }).annotate({ identifier: "SessionManagedLoggingConfiguration" }),
  );

export type SessionManagedLoggingConfiguration = {
  readonly Enabled?: typeof Schema_Boolean.Type;
  readonly EncryptionKeyArn?: XmlString;
};

export const KeyValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: Schema_optionalKey(XmlString),
    Value: Schema_optionalKey(XmlString),
  }).annotate({ identifier: "KeyValue" }),
);

export type KeyValue = {
  readonly Key?: XmlString;
  readonly Value?: XmlString;
};

export const S3MonitoringConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LogUri: Schema_optionalKey(XmlString),
    EncryptionKeyArn: Schema_optionalKey(XmlString),
  }).annotate({ identifier: "S3MonitoringConfiguration" }),
);

export type S3MonitoringConfiguration = {
  readonly LogUri?: XmlString;
  readonly EncryptionKeyArn?: XmlString;
};

export const LogTypesMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Array(XmlString)).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(10280),
        schemaPattern,
      ),
    ).annotate({
      identifier: "LogTypesMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type LogTypesMap = Readonly<
  Record<typeof Schema_String.Type, ReadonlyArray<XmlString>>
>;

export const StudioSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StudioId: Schema_optionalKey(XmlStringMaxLen256),
    Name: Schema_optionalKey(XmlStringMaxLen256),
    VpcId: Schema_optionalKey(XmlStringMaxLen256),
    Description: Schema_optionalKey(XmlStringMaxLen256),
    Url: Schema_optionalKey(XmlStringMaxLen256),
    AuthMode: Schema_optionalKey(AuthMode),
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "StudioSummary" }),
);

export type StudioSummary = {
  readonly StudioId?: XmlStringMaxLen256;
  readonly Name?: XmlStringMaxLen256;
  readonly VpcId?: XmlStringMaxLen256;
  readonly Description?: XmlStringMaxLen256;
  readonly Url?: XmlStringMaxLen256;
  readonly AuthMode?: AuthMode;
  readonly CreationTime?: typeof Schema_Number.Type;
};

export const CreateStudioInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: XmlStringMaxLen256,
    Description: Schema_optionalKey(XmlStringMaxLen256),
    AuthMode: AuthMode,
    VpcId: XmlStringMaxLen256,
    SubnetIds: Schema_Array(Schema_String),
    ServiceRole: XmlString,
    UserRole: Schema_optionalKey(XmlString),
    WorkspaceSecurityGroupId: XmlStringMaxLen256,
    EngineSecurityGroupId: XmlStringMaxLen256,
    DefaultS3Location: XmlString,
    IdpAuthUrl: Schema_optionalKey(XmlString),
    IdpRelayStateParameterName: Schema_optionalKey(XmlStringMaxLen256),
    Tags: Schema_optionalKey(Schema_Array(Tag)),
    TrustedIdentityPropagationEnabled: Schema_optionalKey(Schema_Boolean),
    IdcUserAssignment: Schema_optionalKey(IdcUserAssignment),
    IdcInstanceArn: Schema_optionalKey(ArnType),
    EncryptionKeyArn: Schema_optionalKey(XmlString),
  }),
);

export type CreateStudioInput = {
  readonly Name: XmlStringMaxLen256;
  readonly Description?: XmlStringMaxLen256;
  readonly AuthMode: AuthMode;
  readonly VpcId: XmlStringMaxLen256;
  readonly SubnetIds: ReadonlyArray<typeof Schema_String.Type>;
  readonly ServiceRole: XmlString;
  readonly UserRole?: XmlString;
  readonly WorkspaceSecurityGroupId: XmlStringMaxLen256;
  readonly EngineSecurityGroupId: XmlStringMaxLen256;
  readonly DefaultS3Location: XmlString;
  readonly IdpAuthUrl?: XmlString;
  readonly IdpRelayStateParameterName?: XmlStringMaxLen256;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly TrustedIdentityPropagationEnabled?: typeof Schema_Boolean.Type;
  readonly IdcUserAssignment?: IdcUserAssignment;
  readonly IdcInstanceArn?: ArnType;
  readonly EncryptionKeyArn?: XmlString;
};

export const Studio = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StudioId: Schema_optionalKey(XmlStringMaxLen256),
    StudioArn: Schema_optionalKey(XmlStringMaxLen256),
    Name: Schema_optionalKey(XmlStringMaxLen256),
    Description: Schema_optionalKey(XmlStringMaxLen256),
    AuthMode: Schema_optionalKey(AuthMode),
    VpcId: Schema_optionalKey(XmlStringMaxLen256),
    SubnetIds: Schema_optionalKey(Schema_Array(Schema_String)),
    ServiceRole: Schema_optionalKey(XmlString),
    UserRole: Schema_optionalKey(XmlString),
    WorkspaceSecurityGroupId: Schema_optionalKey(XmlStringMaxLen256),
    EngineSecurityGroupId: Schema_optionalKey(XmlStringMaxLen256),
    Url: Schema_optionalKey(XmlString),
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    DefaultS3Location: Schema_optionalKey(XmlString),
    IdpAuthUrl: Schema_optionalKey(XmlString),
    IdpRelayStateParameterName: Schema_optionalKey(XmlStringMaxLen256),
    Tags: Schema_optionalKey(Schema_Array(Tag)),
    IdcInstanceArn: Schema_optionalKey(ArnType),
    TrustedIdentityPropagationEnabled: Schema_optionalKey(Schema_Boolean),
    IdcUserAssignment: Schema_optionalKey(IdcUserAssignment),
    EncryptionKeyArn: Schema_optionalKey(XmlString),
  }).annotate({ identifier: "Studio" }),
);

export type Studio = {
  readonly StudioId?: XmlStringMaxLen256;
  readonly StudioArn?: XmlStringMaxLen256;
  readonly Name?: XmlStringMaxLen256;
  readonly Description?: XmlStringMaxLen256;
  readonly AuthMode?: AuthMode;
  readonly VpcId?: XmlStringMaxLen256;
  readonly SubnetIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly ServiceRole?: XmlString;
  readonly UserRole?: XmlString;
  readonly WorkspaceSecurityGroupId?: XmlStringMaxLen256;
  readonly EngineSecurityGroupId?: XmlStringMaxLen256;
  readonly Url?: XmlString;
  readonly CreationTime?: typeof Schema_Number.Type;
  readonly DefaultS3Location?: XmlString;
  readonly IdpAuthUrl?: XmlString;
  readonly IdpRelayStateParameterName?: XmlStringMaxLen256;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly IdcInstanceArn?: ArnType;
  readonly TrustedIdentityPropagationEnabled?: typeof Schema_Boolean.Type;
  readonly IdcUserAssignment?: IdcUserAssignment;
  readonly EncryptionKeyArn?: XmlString;
};

export const CreateStudioSessionMappingInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      StudioId: XmlStringMaxLen256,
      IdentityId: Schema_optionalKey(XmlStringMaxLen256),
      IdentityName: Schema_optionalKey(XmlStringMaxLen256),
      IdentityType: IdentityType,
      SessionPolicyArn: XmlStringMaxLen256,
    }),
);

export type CreateStudioSessionMappingInput = {
  readonly StudioId: XmlStringMaxLen256;
  readonly IdentityId?: XmlStringMaxLen256;
  readonly IdentityName?: XmlStringMaxLen256;
  readonly IdentityType: IdentityType;
  readonly SessionPolicyArn: XmlStringMaxLen256;
};

export const DeleteStudioSessionMappingInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      StudioId: XmlStringMaxLen256,
      IdentityId: Schema_optionalKey(XmlStringMaxLen256),
      IdentityName: Schema_optionalKey(XmlStringMaxLen256),
      IdentityType: IdentityType,
    }),
);

export type DeleteStudioSessionMappingInput = {
  readonly StudioId: XmlStringMaxLen256;
  readonly IdentityId?: XmlStringMaxLen256;
  readonly IdentityName?: XmlStringMaxLen256;
  readonly IdentityType: IdentityType;
};

export const GetStudioSessionMappingInput = DeleteStudioSessionMappingInput;

export type GetStudioSessionMappingInput = {
  readonly StudioId: XmlStringMaxLen256;
  readonly IdentityId?: XmlStringMaxLen256;
  readonly IdentityName?: XmlStringMaxLen256;
  readonly IdentityType: IdentityType;
};

export const ListStudioSessionMappingsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      StudioId: Schema_optionalKey(XmlStringMaxLen256),
      IdentityType: Schema_optionalKey(IdentityType),
      Marker: Schema_optionalKey(Schema_String),
    }),
);

export type ListStudioSessionMappingsInput = {
  readonly StudioId?: XmlStringMaxLen256;
  readonly IdentityType?: IdentityType;
  readonly Marker?: typeof Schema_String.Type;
};

export const UpdateStudioSessionMappingInput = CreateStudioSessionMappingInput;

export type UpdateStudioSessionMappingInput = {
  readonly StudioId: XmlStringMaxLen256;
  readonly IdentityId?: XmlStringMaxLen256;
  readonly IdentityName?: XmlStringMaxLen256;
  readonly IdentityType: IdentityType;
  readonly SessionPolicyArn: XmlStringMaxLen256;
};

export const SessionMappingDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StudioId: Schema_optionalKey(XmlStringMaxLen256),
    IdentityId: Schema_optionalKey(XmlStringMaxLen256),
    IdentityName: Schema_optionalKey(XmlStringMaxLen256),
    IdentityType: Schema_optionalKey(IdentityType),
    SessionPolicyArn: Schema_optionalKey(XmlStringMaxLen256),
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "SessionMappingDetail" }),
);

export type SessionMappingDetail = {
  readonly StudioId?: XmlStringMaxLen256;
  readonly IdentityId?: XmlStringMaxLen256;
  readonly IdentityName?: XmlStringMaxLen256;
  readonly IdentityType?: IdentityType;
  readonly SessionPolicyArn?: XmlStringMaxLen256;
  readonly CreationTime?: typeof Schema_Number.Type;
  readonly LastModifiedTime?: typeof Schema_Number.Type;
};

export const SessionMappingSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StudioId: Schema_optionalKey(XmlStringMaxLen256),
    IdentityId: Schema_optionalKey(XmlStringMaxLen256),
    IdentityName: Schema_optionalKey(XmlStringMaxLen256),
    IdentityType: Schema_optionalKey(IdentityType),
    SessionPolicyArn: Schema_optionalKey(XmlStringMaxLen256),
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "SessionMappingSummary" }),
);

export type SessionMappingSummary = {
  readonly StudioId?: XmlStringMaxLen256;
  readonly IdentityId?: XmlStringMaxLen256;
  readonly IdentityName?: XmlStringMaxLen256;
  readonly IdentityType?: IdentityType;
  readonly SessionPolicyArn?: XmlStringMaxLen256;
  readonly CreationTime?: typeof Schema_Number.Type;
};

export const DescribeJobFlowsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CreatedAfter: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreatedBefore: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    JobFlowIds: Schema_optionalKey(Schema_Array(XmlString)),
    JobFlowStates: Schema_optionalKey(Schema_Array(JobFlowExecutionState)),
  }),
);

export type DescribeJobFlowsInput = {
  readonly CreatedAfter?: typeof Schema_Number.Type;
  readonly CreatedBefore?: typeof Schema_Number.Type;
  readonly JobFlowIds?: ReadonlyArray<XmlString>;
  readonly JobFlowStates?: ReadonlyArray<JobFlowExecutionState>;
};

export const JobFlowExecutionStatusDetail = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      State: JobFlowExecutionState,
      CreationDateTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      StartDateTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      ReadyDateTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      EndDateTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastStateChangeReason: Schema_optionalKey(XmlString),
    }).annotate({ identifier: "JobFlowExecutionStatusDetail" }),
);

export type JobFlowExecutionStatusDetail = {
  readonly State: JobFlowExecutionState;
  readonly CreationDateTime: typeof Schema_Number.Type;
  readonly StartDateTime?: typeof Schema_Number.Type;
  readonly ReadyDateTime?: typeof Schema_Number.Type;
  readonly EndDateTime?: typeof Schema_Number.Type;
  readonly LastStateChangeReason?: XmlString;
};

export const DescribeReleaseLabelOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ReleaseLabel: Schema_optionalKey(Schema_String),
    Applications: Schema_optionalKey(Schema_Array(SimplifiedApplication)),
    NextToken: Schema_optionalKey(Schema_String),
    AvailableOSReleases: Schema_optionalKey(Schema_Array(OSRelease)),
  }),
);

export type DescribeReleaseLabelOutput = {
  readonly ReleaseLabel?: typeof Schema_String.Type;
  readonly Applications?: ReadonlyArray<SimplifiedApplication>;
  readonly NextToken?: typeof Schema_String.Type;
  readonly AvailableOSReleases?: ReadonlyArray<OSRelease>;
};

export const GetAutoTerminationPolicyOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AutoTerminationPolicy: Schema_optionalKey(AutoTerminationPolicy),
    }),
);

export type GetAutoTerminationPolicyOutput = {
  readonly AutoTerminationPolicy?: AutoTerminationPolicy;
};

export const PutAutoTerminationPolicyInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ClusterId: ClusterId,
      AutoTerminationPolicy: Schema_optionalKey(AutoTerminationPolicy),
    }),
);

export type PutAutoTerminationPolicyInput = {
  readonly ClusterId: ClusterId;
  readonly AutoTerminationPolicy?: AutoTerminationPolicy;
};

export const GetOnClusterAppUIPresignedURLInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ClusterId: XmlStringMaxLen256,
      OnClusterAppUIType: Schema_optionalKey(OnClusterAppUIType),
      ApplicationId: Schema_optionalKey(XmlStringMaxLen256),
      DryRun: Schema_optionalKey(Schema_Boolean),
      ExecutionRoleArn: Schema_optionalKey(ArnType),
    }),
  );

export type GetOnClusterAppUIPresignedURLInput = {
  readonly ClusterId: XmlStringMaxLen256;
  readonly OnClusterAppUIType?: OnClusterAppUIType;
  readonly ApplicationId?: XmlStringMaxLen256;
  readonly DryRun?: typeof Schema_Boolean.Type;
  readonly ExecutionRoleArn?: ArnType;
};

export const GetPersistentAppUIPresignedURLInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      PersistentAppUIId: XmlStringMaxLen256,
      PersistentAppUIType: Schema_optionalKey(PersistentAppUIType),
      ApplicationId: Schema_optionalKey(XmlStringMaxLen256),
      AuthProxyCall: Schema_optionalKey(Schema_Boolean),
      ExecutionRoleArn: Schema_optionalKey(ArnType),
    }),
  );

export type GetPersistentAppUIPresignedURLInput = {
  readonly PersistentAppUIId: XmlStringMaxLen256;
  readonly PersistentAppUIType?: PersistentAppUIType;
  readonly ApplicationId?: XmlStringMaxLen256;
  readonly AuthProxyCall?: typeof Schema_Boolean.Type;
  readonly ExecutionRoleArn?: ArnType;
};

export const PersistentAppUI = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PersistentAppUIId: Schema_optionalKey(XmlStringMaxLen256),
    PersistentAppUITypeList: Schema_optionalKey(
      Schema_Array(PersistentAppUIType),
    ),
    PersistentAppUIStatus: Schema_optionalKey(XmlStringMaxLen256),
    AuthorId: Schema_optionalKey(XmlStringMaxLen256),
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastStateChangeReason: Schema_optionalKey(XmlString),
    Tags: Schema_optionalKey(Schema_Array(Tag)),
  }).annotate({ identifier: "PersistentAppUI" }),
);

export type PersistentAppUI = {
  readonly PersistentAppUIId?: XmlStringMaxLen256;
  readonly PersistentAppUITypeList?: ReadonlyArray<PersistentAppUIType>;
  readonly PersistentAppUIStatus?: XmlStringMaxLen256;
  readonly AuthorId?: XmlStringMaxLen256;
  readonly CreationTime?: typeof Schema_Number.Type;
  readonly LastModifiedTime?: typeof Schema_Number.Type;
  readonly LastStateChangeReason?: XmlString;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const GetSessionInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterId: ClusterId,
    SessionId: SessionId,
  }),
);

export type GetSessionInput = {
  readonly ClusterId: ClusterId;
  readonly SessionId: SessionId;
};

export const GetSessionEndpointInput = GetSessionInput;

export type GetSessionEndpointInput = {
  readonly ClusterId: ClusterId;
  readonly SessionId: SessionId;
};

export const TerminateSessionInput = GetSessionInput;

export type TerminateSessionInput = {
  readonly ClusterId: ClusterId;
  readonly SessionId: SessionId;
};

export const ListBootstrapActionsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BootstrapActions: Schema_optionalKey(Schema_Array(Command)),
    Marker: Schema_optionalKey(Schema_String),
  }),
);

export type ListBootstrapActionsOutput = {
  readonly BootstrapActions?: ReadonlyArray<Command>;
  readonly Marker?: typeof Schema_String.Type;
};

export const ListClustersInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CreatedAfter: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreatedBefore: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ClusterStates: Schema_optionalKey(Schema_Array(ClusterState)),
    Marker: Schema_optionalKey(Schema_String),
  }),
);

export type ListClustersInput = {
  readonly CreatedAfter?: typeof Schema_Number.Type;
  readonly CreatedBefore?: typeof Schema_Number.Type;
  readonly ClusterStates?: ReadonlyArray<ClusterState>;
  readonly Marker?: typeof Schema_String.Type;
};

export const RemoveAutoScalingPolicyInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ClusterId: ClusterId,
      InstanceGroupId: InstanceGroupId,
    }),
);

export type RemoveAutoScalingPolicyInput = {
  readonly ClusterId: ClusterId;
  readonly InstanceGroupId: InstanceGroupId;
};

export const ListInstancesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterId: ClusterId,
    InstanceGroupId: Schema_optionalKey(InstanceGroupId),
    InstanceGroupTypes: Schema_optionalKey(Schema_Array(InstanceGroupType)),
    InstanceFleetId: Schema_optionalKey(InstanceFleetId),
    InstanceFleetType: Schema_optionalKey(InstanceFleetType),
    InstanceStates: Schema_optionalKey(Schema_Array(InstanceState)),
    Marker: Schema_optionalKey(Schema_String),
  }),
);

export type ListInstancesInput = {
  readonly ClusterId: ClusterId;
  readonly InstanceGroupId?: InstanceGroupId;
  readonly InstanceGroupTypes?: ReadonlyArray<InstanceGroupType>;
  readonly InstanceFleetId?: InstanceFleetId;
  readonly InstanceFleetType?: InstanceFleetType;
  readonly InstanceStates?: ReadonlyArray<InstanceState>;
  readonly Marker?: typeof Schema_String.Type;
};

export const ListNotebookExecutionsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      EditorId: Schema_optionalKey(XmlStringMaxLen256),
      Status: Schema_optionalKey(NotebookExecutionStatus),
      From: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      To: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Marker: Schema_optionalKey(Schema_String),
      ExecutionEngineId: Schema_optionalKey(XmlString),
    }),
);

export type ListNotebookExecutionsInput = {
  readonly EditorId?: XmlStringMaxLen256;
  readonly Status?: NotebookExecutionStatus;
  readonly From?: typeof Schema_Number.Type;
  readonly To?: typeof Schema_Number.Type;
  readonly Marker?: typeof Schema_String.Type;
  readonly ExecutionEngineId?: XmlString;
};

export const ListReleaseLabelsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Filters: Schema_optionalKey(ReleaseLabelFilter),
    NextToken: Schema_optionalKey(Schema_String),
    MaxResults: Schema_optionalKey(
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
  }),
);

export type ListReleaseLabelsInput = {
  readonly Filters?: ReleaseLabelFilter;
  readonly NextToken?: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const ListSessionsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterId: ClusterId,
    SessionStates: Schema_optionalKey(Schema_Array(SessionState)),
    NextToken: Schema_optionalKey(Schema_String),
    MaxResults: Schema_optionalKey(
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
  }),
);

export type ListSessionsInput = {
  readonly ClusterId: ClusterId;
  readonly SessionStates?: ReadonlyArray<SessionState>;
  readonly NextToken?: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const StartSessionOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: SessionId,
    ClusterId: Schema_optionalKey(ClusterId),
    Arn: Schema_optionalKey(ArnType),
    AccountId: Schema_optionalKey(XmlStringMaxLen256),
    State: Schema_optionalKey(SessionState),
  }),
);

export type StartSessionOutput = {
  readonly Id: SessionId;
  readonly ClusterId?: ClusterId;
  readonly Arn?: ArnType;
  readonly AccountId?: XmlStringMaxLen256;
  readonly State?: SessionState;
};

export const TerminateSessionOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterId: ClusterId,
    SessionId: SessionId,
    State: SessionState,
  }),
);

export type TerminateSessionOutput = {
  readonly ClusterId: ClusterId;
  readonly SessionId: SessionId;
  readonly State: SessionState;
};

export const ListStepsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterId: ClusterId,
    StepStates: Schema_optionalKey(Schema_Array(StepState)),
    StepIds: Schema_optionalKey(Schema_Array(XmlString)),
    Marker: Schema_optionalKey(Schema_String),
  }),
);

export type ListStepsInput = {
  readonly ClusterId: ClusterId;
  readonly StepStates?: ReadonlyArray<StepState>;
  readonly StepIds?: ReadonlyArray<XmlString>;
  readonly Marker?: typeof Schema_String.Type;
};

export const ListSupportedInstanceTypesOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SupportedInstanceTypes: Schema_optionalKey(
        Schema_Array(SupportedInstanceType),
      ),
      Marker: Schema_optionalKey(Schema_String),
    }),
  );

export type ListSupportedInstanceTypesOutput = {
  readonly SupportedInstanceTypes?: ReadonlyArray<SupportedInstanceType>;
  readonly Marker?: typeof Schema_String.Type;
};

export const CancelStepsInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StepId: Schema_optionalKey(Schema_String),
    Status: Schema_optionalKey(CancelStepsRequestStatus),
    Reason: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "CancelStepsInfo" }),
);

export type CancelStepsInfo = {
  readonly StepId?: typeof Schema_String.Type;
  readonly Status?: CancelStepsRequestStatus;
  readonly Reason?: typeof Schema_String.Type;
};

export const Application = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(Schema_String),
    Version: Schema_optionalKey(Schema_String),
    Args: Schema_optionalKey(Schema_Array(Schema_String)),
    AdditionalInfo: Schema_optionalKey(StringMap),
  }).annotate({ identifier: "Application" }),
);

export type Application = {
  readonly Name?: typeof Schema_String.Type;
  readonly Version?: typeof Schema_String.Type;
  readonly Args?: ReadonlyArray<typeof Schema_String.Type>;
  readonly AdditionalInfo?: StringMap;
};

export const Configuration: Schema_Codec<Configuration> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Classification: Schema_optionalKey(Schema_String),
      Configurations: Schema_optionalKey(
        Schema_Array(
          Schema_suspend((): Schema_Codec<Configuration> => Configuration),
        ),
      ),
      Properties: Schema_optionalKey(StringMap),
    }).annotate({ identifier: "Configuration" }),
  );

export type Configuration = {
  readonly Classification?: typeof Schema_String.Type;
  readonly Configurations?: ReadonlyArray<Configuration>;
  readonly Properties?: StringMap;
};

export const HadoopStepConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Jar: Schema_optionalKey(Schema_String),
    Properties: Schema_optionalKey(StringMap),
    MainClass: Schema_optionalKey(Schema_String),
    Args: Schema_optionalKey(Schema_Array(Schema_String)),
  }).annotate({ identifier: "HadoopStepConfig" }),
);

export type HadoopStepConfig = {
  readonly Jar?: typeof Schema_String.Type;
  readonly Properties?: StringMap;
  readonly MainClass?: typeof Schema_String.Type;
  readonly Args?: ReadonlyArray<typeof Schema_String.Type>;
};

export const ErrorDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ErrorCode: Schema_optionalKey(Schema_String),
    ErrorData: Schema_optionalKey(Schema_Array(StringMap)),
    ErrorMessage: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "ErrorDetail" }),
);

export type ErrorDetail = {
  readonly ErrorCode?: typeof Schema_String.Type;
  readonly ErrorData?: ReadonlyArray<StringMap>;
  readonly ErrorMessage?: typeof Schema_String.Type;
};

export const PlacementGroupConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceRole: InstanceRoleType,
    PlacementStrategy: Schema_optionalKey(PlacementGroupStrategy),
  }).annotate({ identifier: "PlacementGroupConfig" }),
);

export type PlacementGroupConfig = {
  readonly InstanceRole: InstanceRoleType;
  readonly PlacementStrategy?: PlacementGroupStrategy;
};

export const ExecutionEngineConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: XmlStringMaxLen256,
    Type: Schema_optionalKey(ExecutionEngineType),
    MasterInstanceSecurityGroupId: Schema_optionalKey(XmlStringMaxLen256),
    ExecutionRoleArn: Schema_optionalKey(IAMRoleArn),
  }).annotate({ identifier: "ExecutionEngineConfig" }),
);

export type ExecutionEngineConfig = {
  readonly Id: XmlStringMaxLen256;
  readonly Type?: ExecutionEngineType;
  readonly MasterInstanceSecurityGroupId?: XmlStringMaxLen256;
  readonly ExecutionRoleArn?: IAMRoleArn;
};

export const NotebookS3LocationFromInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Bucket: Schema_optionalKey(XmlStringMaxLen256),
      Key: Schema_optionalKey(UriString),
    }).annotate({ identifier: "NotebookS3LocationFromInput" }),
);

export type NotebookS3LocationFromInput = {
  readonly Bucket?: XmlStringMaxLen256;
  readonly Key?: UriString;
};

export const OutputNotebookS3LocationFromInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Bucket: Schema_optionalKey(XmlStringMaxLen256),
      Key: Schema_optionalKey(UriString),
    }).annotate({ identifier: "OutputNotebookS3LocationFromInput" }),
  );

export type OutputNotebookS3LocationFromInput = {
  readonly Bucket?: XmlStringMaxLen256;
  readonly Key?: UriString;
};

export const NotebookS3LocationForOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Bucket: Schema_optionalKey(XmlStringMaxLen256),
      Key: Schema_optionalKey(UriString),
    }).annotate({ identifier: "NotebookS3LocationForOutput" }),
);

export type NotebookS3LocationForOutput = {
  readonly Bucket?: XmlStringMaxLen256;
  readonly Key?: UriString;
};

export const OutputNotebookS3LocationForOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Bucket: Schema_optionalKey(XmlStringMaxLen256),
      Key: Schema_optionalKey(UriString),
    }).annotate({ identifier: "OutputNotebookS3LocationForOutput" }),
  );

export type OutputNotebookS3LocationForOutput = {
  readonly Bucket?: XmlStringMaxLen256;
  readonly Key?: UriString;
};

export const ComputeLimits = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    UnitType: ComputeLimitsUnitType,
    MinimumCapacityUnits: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
    ),
    MaximumCapacityUnits: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
    ),
    MaximumOnDemandCapacityUnits: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    MaximumCoreCapacityUnits: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "ComputeLimits" }),
);

export type ComputeLimits = {
  readonly UnitType: ComputeLimitsUnitType;
  readonly MinimumCapacityUnits: typeof Schema_Number.Type;
  readonly MaximumCapacityUnits: typeof Schema_Number.Type;
  readonly MaximumOnDemandCapacityUnits?: typeof Schema_Number.Type;
  readonly MaximumCoreCapacityUnits?: typeof Schema_Number.Type;
};

export const InstanceGroupDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceGroupId: Schema_optionalKey(XmlStringMaxLen256),
    Name: Schema_optionalKey(XmlStringMaxLen256),
    Market: MarketType,
    InstanceRole: InstanceRoleType,
    BidPrice: Schema_optionalKey(XmlStringMaxLen256),
    InstanceType: InstanceType,
    InstanceRequestCount: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
    ),
    InstanceRunningCount: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
    ),
    State: InstanceGroupState,
    LastStateChangeReason: Schema_optionalKey(XmlString),
    CreationDateTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    StartDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ReadyDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EndDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CustomAmiId: Schema_optionalKey(XmlStringMaxLen256),
  }).annotate({ identifier: "InstanceGroupDetail" }),
);

export type InstanceGroupDetail = {
  readonly InstanceGroupId?: XmlStringMaxLen256;
  readonly Name?: XmlStringMaxLen256;
  readonly Market: MarketType;
  readonly InstanceRole: InstanceRoleType;
  readonly BidPrice?: XmlStringMaxLen256;
  readonly InstanceType: InstanceType;
  readonly InstanceRequestCount: typeof Schema_Number.Type;
  readonly InstanceRunningCount: typeof Schema_Number.Type;
  readonly State: InstanceGroupState;
  readonly LastStateChangeReason?: XmlString;
  readonly CreationDateTime: typeof Schema_Number.Type;
  readonly StartDateTime?: typeof Schema_Number.Type;
  readonly ReadyDateTime?: typeof Schema_Number.Type;
  readonly EndDateTime?: typeof Schema_Number.Type;
  readonly CustomAmiId?: XmlStringMaxLen256;
};

export const EbsBlockDevice = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    VolumeSpecification: Schema_optionalKey(VolumeSpecification),
    Device: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "EbsBlockDevice" }),
);

export type EbsBlockDevice = {
  readonly VolumeSpecification?: VolumeSpecification;
  readonly Device?: typeof Schema_String.Type;
};

export const EbsBlockDeviceConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    VolumeSpecification: VolumeSpecification,
    VolumesPerInstance: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "EbsBlockDeviceConfig" }),
);

export type EbsBlockDeviceConfig = {
  readonly VolumeSpecification: VolumeSpecification;
  readonly VolumesPerInstance?: typeof Schema_Number.Type;
};

export const ShrinkPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DecommissionTimeout: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    InstanceResizePolicy: Schema_optionalKey(InstanceResizePolicy),
  }).annotate({ identifier: "ShrinkPolicy" }),
);

export type ShrinkPolicy = {
  readonly DecommissionTimeout?: typeof Schema_Number.Type;
  readonly InstanceResizePolicy?: InstanceResizePolicy;
};

export const SpotProvisioningSpecification = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TimeoutDurationMinutes: Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
      TimeoutAction: SpotProvisioningTimeoutAction,
      BlockDurationMinutes: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      AllocationStrategy: Schema_optionalKey(
        SpotProvisioningAllocationStrategy,
      ),
    }).annotate({ identifier: "SpotProvisioningSpecification" }),
);

export type SpotProvisioningSpecification = {
  readonly TimeoutDurationMinutes: typeof Schema_Number.Type;
  readonly TimeoutAction: SpotProvisioningTimeoutAction;
  readonly BlockDurationMinutes?: typeof Schema_Number.Type;
  readonly AllocationStrategy?: SpotProvisioningAllocationStrategy;
};

export const SpotResizingSpecification = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TimeoutDurationMinutes: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    AllocationStrategy: Schema_optionalKey(SpotProvisioningAllocationStrategy),
  }).annotate({ identifier: "SpotResizingSpecification" }),
);

export type SpotResizingSpecification = {
  readonly TimeoutDurationMinutes?: typeof Schema_Number.Type;
  readonly AllocationStrategy?: SpotProvisioningAllocationStrategy;
};

export const ClusterStateChangeReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Code: Schema_optionalKey(ClusterStateChangeReasonCode),
    Message: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "ClusterStateChangeReason" }),
);

export type ClusterStateChangeReason = {
  readonly Code?: ClusterStateChangeReasonCode;
  readonly Message?: typeof Schema_String.Type;
};

export const StepExecutionStatusDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    State: StepExecutionState,
    CreationDateTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    StartDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EndDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastStateChangeReason: Schema_optionalKey(XmlString),
  }).annotate({ identifier: "StepExecutionStatusDetail" }),
);

export type StepExecutionStatusDetail = {
  readonly State: StepExecutionState;
  readonly CreationDateTime: typeof Schema_Number.Type;
  readonly StartDateTime?: typeof Schema_Number.Type;
  readonly EndDateTime?: typeof Schema_Number.Type;
  readonly LastStateChangeReason?: XmlString;
};

export const StepStateChangeReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Code: Schema_optionalKey(StepStateChangeReasonCode),
    Message: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "StepStateChangeReason" }),
);

export type StepStateChangeReason = {
  readonly Code?: StepStateChangeReasonCode;
  readonly Message?: typeof Schema_String.Type;
};

export const InstanceFleetStateChangeReason = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Code: Schema_optionalKey(InstanceFleetStateChangeReasonCode),
      Message: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "InstanceFleetStateChangeReason" }),
);

export type InstanceFleetStateChangeReason = {
  readonly Code?: InstanceFleetStateChangeReasonCode;
  readonly Message?: typeof Schema_String.Type;
};

export const InstanceGroupStateChangeReason = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Code: Schema_optionalKey(InstanceGroupStateChangeReasonCode),
      Message: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "InstanceGroupStateChangeReason" }),
);

export type InstanceGroupStateChangeReason = {
  readonly Code?: InstanceGroupStateChangeReasonCode;
  readonly Message?: typeof Schema_String.Type;
};

export const InstanceStateChangeReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Code: Schema_optionalKey(InstanceStateChangeReasonCode),
    Message: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "InstanceStateChangeReason" }),
);

export type InstanceStateChangeReason = {
  readonly Code?: InstanceStateChangeReasonCode;
  readonly Message?: typeof Schema_String.Type;
};

export const AutoScalingPolicyStateChangeReason =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Code: Schema_optionalKey(AutoScalingPolicyStateChangeReasonCode),
      Message: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "AutoScalingPolicyStateChangeReason" }),
  );

export type AutoScalingPolicyStateChangeReason = {
  readonly Code?: AutoScalingPolicyStateChangeReasonCode;
  readonly Message?: typeof Schema_String.Type;
};

export const LogTypeMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, LogUploadPolicyValue).check(
    Schema_isPropertyNames(
      Schema_Union([
        Schema_Literal("system-logs"),
        Schema_Literal("application-logs"),
        Schema_Literal("persistent-ui-logs"),
      ]),
    ).annotate({
      identifier: "LogTypeMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type LogTypeMap = Readonly<
  Record<typeof Schema_String.Type, LogUploadPolicyValue>
>;

export const OnDemandCapacityReservationOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      UsageStrategy: Schema_optionalKey(
        OnDemandCapacityReservationUsageStrategy,
      ),
      CapacityReservationPreference: Schema_optionalKey(
        OnDemandCapacityReservationPreference,
      ),
      CapacityReservationResourceGroupArn:
        Schema_optionalKey(XmlStringMaxLen256),
    }).annotate({ identifier: "OnDemandCapacityReservationOptions" }),
  );

export type OnDemandCapacityReservationOptions = {
  readonly UsageStrategy?: OnDemandCapacityReservationUsageStrategy;
  readonly CapacityReservationPreference?: OnDemandCapacityReservationPreference;
  readonly CapacityReservationResourceGroupArn?: XmlStringMaxLen256;
};

export const SimpleScalingPolicyConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AdjustmentType: Schema_optionalKey(AdjustmentType),
      ScalingAdjustment: Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
      ),
      CoolDown: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
    }).annotate({ identifier: "SimpleScalingPolicyConfiguration" }),
  );

export type SimpleScalingPolicyConfiguration = {
  readonly AdjustmentType?: AdjustmentType;
  readonly ScalingAdjustment: typeof Schema_Number.Type;
  readonly CoolDown?: typeof Schema_Number.Type;
};

export const CloudWatchAlarmDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ComparisonOperator: ComparisonOperator,
    EvaluationPeriods: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    MetricName: Schema_String,
    Namespace: Schema_optionalKey(Schema_String),
    Period: Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    Statistic: Schema_optionalKey(Statistic),
    Threshold: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    Unit: Schema_optionalKey(Unit),
    Dimensions: Schema_optionalKey(Schema_Array(MetricDimension)),
  }).annotate({ identifier: "CloudWatchAlarmDefinition" }),
);

export type CloudWatchAlarmDefinition = {
  readonly ComparisonOperator: ComparisonOperator;
  readonly EvaluationPeriods?: typeof Schema_Number.Type;
  readonly MetricName: typeof Schema_String.Type;
  readonly Namespace?: typeof Schema_String.Type;
  readonly Period: typeof Schema_Number.Type;
  readonly Statistic?: Statistic;
  readonly Threshold: typeof Schema_Number.Type;
  readonly Unit?: Unit;
  readonly Dimensions?: ReadonlyArray<MetricDimension>;
};

export const CreatePersistentAppUIInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TargetResourceArn: ArnType,
    EMRContainersConfig: Schema_optionalKey(EMRContainersConfig),
    Tags: Schema_optionalKey(Schema_Array(Tag)),
    XReferer: Schema_optionalKey(Schema_String),
    ProfilerType: Schema_optionalKey(ProfilerType),
  }),
);

export type CreatePersistentAppUIInput = {
  readonly TargetResourceArn: ArnType;
  readonly EMRContainersConfig?: EMRContainersConfig;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly XReferer?: typeof Schema_String.Type;
  readonly ProfilerType?: ProfilerType;
};

export const Credentials = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        UsernamePassword: UsernamePassword,
      }).annotate({ title: "UsernamePassword" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Credentials" }),
);

export type Credentials = {
  readonly UsernamePassword: UsernamePassword;
};

export const ListSecurityConfigurationsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SecurityConfigurations: Schema_optionalKey(
        Schema_Array(SecurityConfigurationSummary),
      ),
      Marker: Schema_optionalKey(Schema_String),
    }),
  );

export type ListSecurityConfigurationsOutput = {
  readonly SecurityConfigurations?: ReadonlyArray<SecurityConfigurationSummary>;
  readonly Marker?: typeof Schema_String.Type;
};

export const BootstrapActionConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: XmlStringMaxLen256,
    ScriptBootstrapAction: ScriptBootstrapActionConfig,
  }).annotate({ identifier: "BootstrapActionConfig" }),
);

export type BootstrapActionConfig = {
  readonly Name: XmlStringMaxLen256;
  readonly ScriptBootstrapAction: ScriptBootstrapActionConfig;
};

export const HadoopJarStepConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Properties: Schema_optionalKey(Schema_Array(KeyValue)),
    Jar: XmlString,
    MainClass: Schema_optionalKey(XmlString),
    Args: Schema_optionalKey(Schema_Array(XmlString)),
  }).annotate({ identifier: "HadoopJarStepConfig" }),
);

export type HadoopJarStepConfig = {
  readonly Properties?: ReadonlyArray<KeyValue>;
  readonly Jar: XmlString;
  readonly MainClass?: XmlString;
  readonly Args?: ReadonlyArray<XmlString>;
};

export const StepMonitoringConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      S3MonitoringConfiguration: Schema_optionalKey(S3MonitoringConfiguration),
    }).annotate({ identifier: "StepMonitoringConfiguration" }),
);

export type StepMonitoringConfiguration = {
  readonly S3MonitoringConfiguration?: S3MonitoringConfiguration;
};

export const CloudWatchLogConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Enabled: Schema_Boolean,
    LogGroupName: Schema_optionalKey(XmlString),
    LogStreamNamePrefix: Schema_optionalKey(XmlString),
    EncryptionKeyArn: Schema_optionalKey(XmlString),
    LogTypes: Schema_optionalKey(LogTypesMap),
  }).annotate({ identifier: "CloudWatchLogConfiguration" }),
);

export type CloudWatchLogConfiguration = {
  readonly Enabled: typeof Schema_Boolean.Type;
  readonly LogGroupName?: XmlString;
  readonly LogStreamNamePrefix?: XmlString;
  readonly EncryptionKeyArn?: XmlString;
  readonly LogTypes?: LogTypesMap;
};

export const SessionCloudWatchLoggingConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Enabled: Schema_optionalKey(Schema_Boolean),
      LogGroup: Schema_optionalKey(XmlString),
      LogStreamNamePrefix: Schema_optionalKey(XmlString),
      EncryptionKeyArn: Schema_optionalKey(XmlString),
      LogTypes: Schema_optionalKey(LogTypesMap),
    }).annotate({ identifier: "SessionCloudWatchLoggingConfiguration" }),
  );

export type SessionCloudWatchLoggingConfiguration = {
  readonly Enabled?: typeof Schema_Boolean.Type;
  readonly LogGroup?: XmlString;
  readonly LogStreamNamePrefix?: XmlString;
  readonly EncryptionKeyArn?: XmlString;
  readonly LogTypes?: LogTypesMap;
};

export const SessionS3LoggingConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Enabled: Schema_optionalKey(Schema_Boolean),
      LogUri: Schema_optionalKey(XmlString),
      EncryptionKeyArn: Schema_optionalKey(XmlString),
      LogTypes: Schema_optionalKey(LogTypesMap),
    }).annotate({ identifier: "SessionS3LoggingConfiguration" }),
);

export type SessionS3LoggingConfiguration = {
  readonly Enabled?: typeof Schema_Boolean.Type;
  readonly LogUri?: XmlString;
  readonly EncryptionKeyArn?: XmlString;
  readonly LogTypes?: LogTypesMap;
};

export const ListStudiosOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Studios: Schema_optionalKey(Schema_Array(StudioSummary)),
    Marker: Schema_optionalKey(Schema_String),
  }),
);

export type ListStudiosOutput = {
  readonly Studios?: ReadonlyArray<StudioSummary>;
  readonly Marker?: typeof Schema_String.Type;
};

export const DescribeStudioOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Studio: Schema_optionalKey(Studio),
  }),
);

export type DescribeStudioOutput = {
  readonly Studio?: Studio;
};

export const GetStudioSessionMappingOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SessionMapping: Schema_optionalKey(SessionMappingDetail),
    }),
);

export type GetStudioSessionMappingOutput = {
  readonly SessionMapping?: SessionMappingDetail;
};

export const ListStudioSessionMappingsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SessionMappings: Schema_optionalKey(Schema_Array(SessionMappingSummary)),
      Marker: Schema_optionalKey(Schema_String),
    }),
);

export type ListStudioSessionMappingsOutput = {
  readonly SessionMappings?: ReadonlyArray<SessionMappingSummary>;
  readonly Marker?: typeof Schema_String.Type;
};

export const DescribePersistentAppUIOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PersistentAppUI: Schema_optionalKey(PersistentAppUI),
    }),
);

export type DescribePersistentAppUIOutput = {
  readonly PersistentAppUI?: PersistentAppUI;
};

export const CancelStepsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CancelStepsInfoList: Schema_optionalKey(Schema_Array(CancelStepsInfo)),
  }),
);

export type CancelStepsOutput = {
  readonly CancelStepsInfoList?: ReadonlyArray<CancelStepsInfo>;
};

export const BlockPublicAccessConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      BlockPublicSecurityGroupRules: Schema_Boolean,
      PermittedPublicSecurityGroupRuleRanges: Schema_optionalKey(
        Schema_Array(PortRange),
      ),
      Classification: Schema_optionalKey(Schema_String),
      Configurations: Schema_optionalKey(Schema_Array(Configuration)),
      Properties: Schema_optionalKey(StringMap),
    }).annotate({ identifier: "BlockPublicAccessConfiguration" }),
);

export type BlockPublicAccessConfiguration = {
  readonly BlockPublicSecurityGroupRules: typeof Schema_Boolean.Type;
  readonly PermittedPublicSecurityGroupRuleRanges?: ReadonlyArray<PortRange>;
  readonly Classification?: typeof Schema_String.Type;
  readonly Configurations?: ReadonlyArray<Configuration>;
  readonly Properties?: StringMap;
};

export const StartNotebookExecutionInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      EditorId: Schema_optionalKey(XmlStringMaxLen256),
      RelativePath: Schema_optionalKey(XmlString),
      NotebookExecutionName: Schema_optionalKey(XmlStringMaxLen256),
      NotebookParams: Schema_optionalKey(XmlString),
      ExecutionEngine: ExecutionEngineConfig,
      ServiceRole: XmlString,
      NotebookInstanceSecurityGroupId: Schema_optionalKey(XmlStringMaxLen256),
      Tags: Schema_optionalKey(Schema_Array(Tag)),
      NotebookS3Location: Schema_optionalKey(NotebookS3LocationFromInput),
      OutputNotebookS3Location: Schema_optionalKey(
        OutputNotebookS3LocationFromInput,
      ),
      OutputNotebookFormat: Schema_optionalKey(OutputNotebookFormat),
      EnvironmentVariables: Schema_optionalKey(EnvironmentVariablesMap),
    }),
);

export type StartNotebookExecutionInput = {
  readonly EditorId?: XmlStringMaxLen256;
  readonly RelativePath?: XmlString;
  readonly NotebookExecutionName?: XmlStringMaxLen256;
  readonly NotebookParams?: XmlString;
  readonly ExecutionEngine: ExecutionEngineConfig;
  readonly ServiceRole: XmlString;
  readonly NotebookInstanceSecurityGroupId?: XmlStringMaxLen256;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly NotebookS3Location?: NotebookS3LocationFromInput;
  readonly OutputNotebookS3Location?: OutputNotebookS3LocationFromInput;
  readonly OutputNotebookFormat?: OutputNotebookFormat;
  readonly EnvironmentVariables?: EnvironmentVariablesMap;
};

export const NotebookExecutionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NotebookExecutionId: Schema_optionalKey(XmlStringMaxLen256),
    EditorId: Schema_optionalKey(XmlStringMaxLen256),
    NotebookExecutionName: Schema_optionalKey(XmlStringMaxLen256),
    Status: Schema_optionalKey(NotebookExecutionStatus),
    StartTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EndTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    NotebookS3Location: Schema_optionalKey(NotebookS3LocationForOutput),
    ExecutionEngineId: Schema_optionalKey(XmlString),
  }).annotate({ identifier: "NotebookExecutionSummary" }),
);

export type NotebookExecutionSummary = {
  readonly NotebookExecutionId?: XmlStringMaxLen256;
  readonly EditorId?: XmlStringMaxLen256;
  readonly NotebookExecutionName?: XmlStringMaxLen256;
  readonly Status?: NotebookExecutionStatus;
  readonly StartTime?: typeof Schema_Number.Type;
  readonly EndTime?: typeof Schema_Number.Type;
  readonly NotebookS3Location?: NotebookS3LocationForOutput;
  readonly ExecutionEngineId?: XmlString;
};

export const NotebookExecution = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NotebookExecutionId: Schema_optionalKey(XmlStringMaxLen256),
    EditorId: Schema_optionalKey(XmlStringMaxLen256),
    ExecutionEngine: Schema_optionalKey(ExecutionEngineConfig),
    NotebookExecutionName: Schema_optionalKey(XmlStringMaxLen256),
    NotebookParams: Schema_optionalKey(XmlString),
    Status: Schema_optionalKey(NotebookExecutionStatus),
    StartTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EndTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Arn: Schema_optionalKey(XmlStringMaxLen256),
    OutputNotebookURI: Schema_optionalKey(XmlString),
    LastStateChangeReason: Schema_optionalKey(XmlString),
    NotebookInstanceSecurityGroupId: Schema_optionalKey(XmlStringMaxLen256),
    Tags: Schema_optionalKey(Schema_Array(Tag)),
    NotebookS3Location: Schema_optionalKey(NotebookS3LocationForOutput),
    OutputNotebookS3Location: Schema_optionalKey(
      OutputNotebookS3LocationForOutput,
    ),
    OutputNotebookFormat: Schema_optionalKey(OutputNotebookFormat),
    EnvironmentVariables: Schema_optionalKey(EnvironmentVariablesMap),
  }).annotate({ identifier: "NotebookExecution" }),
);

export type NotebookExecution = {
  readonly NotebookExecutionId?: XmlStringMaxLen256;
  readonly EditorId?: XmlStringMaxLen256;
  readonly ExecutionEngine?: ExecutionEngineConfig;
  readonly NotebookExecutionName?: XmlStringMaxLen256;
  readonly NotebookParams?: XmlString;
  readonly Status?: NotebookExecutionStatus;
  readonly StartTime?: typeof Schema_Number.Type;
  readonly EndTime?: typeof Schema_Number.Type;
  readonly Arn?: XmlStringMaxLen256;
  readonly OutputNotebookURI?: XmlString;
  readonly LastStateChangeReason?: XmlString;
  readonly NotebookInstanceSecurityGroupId?: XmlStringMaxLen256;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly NotebookS3Location?: NotebookS3LocationForOutput;
  readonly OutputNotebookS3Location?: OutputNotebookS3LocationForOutput;
  readonly OutputNotebookFormat?: OutputNotebookFormat;
  readonly EnvironmentVariables?: EnvironmentVariablesMap;
};

export const ManagedScalingPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ComputeLimits: Schema_optionalKey(ComputeLimits),
    UtilizationPerformanceIndex: Schema_optionalKey(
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
    ScalingStrategy: Schema_optionalKey(ScalingStrategy),
  }).annotate({ identifier: "ManagedScalingPolicy" }),
);

export type ManagedScalingPolicy = {
  readonly ComputeLimits?: ComputeLimits;
  readonly UtilizationPerformanceIndex?: typeof Schema_Number.Type;
  readonly ScalingStrategy?: ScalingStrategy;
};

export const JobFlowInstancesDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MasterInstanceType: InstanceType,
    MasterPublicDnsName: Schema_optionalKey(XmlString),
    MasterInstanceId: Schema_optionalKey(XmlString),
    SlaveInstanceType: InstanceType,
    InstanceCount: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
    ),
    InstanceGroups: Schema_optionalKey(Schema_Array(InstanceGroupDetail)),
    NormalizedInstanceHours: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    Ec2KeyName: Schema_optionalKey(XmlStringMaxLen256),
    Ec2SubnetId: Schema_optionalKey(XmlStringMaxLen256),
    Placement: Schema_optionalKey(PlacementType),
    KeepJobFlowAliveWhenNoSteps: Schema_optionalKey(Schema_Boolean),
    TerminationProtected: Schema_optionalKey(Schema_Boolean),
    UnhealthyNodeReplacement: Schema_optionalKey(Schema_Boolean),
    HadoopVersion: Schema_optionalKey(XmlStringMaxLen256),
  }).annotate({ identifier: "JobFlowInstancesDetail" }),
);

export type JobFlowInstancesDetail = {
  readonly MasterInstanceType: InstanceType;
  readonly MasterPublicDnsName?: XmlString;
  readonly MasterInstanceId?: XmlString;
  readonly SlaveInstanceType: InstanceType;
  readonly InstanceCount: typeof Schema_Number.Type;
  readonly InstanceGroups?: ReadonlyArray<InstanceGroupDetail>;
  readonly NormalizedInstanceHours?: typeof Schema_Number.Type;
  readonly Ec2KeyName?: XmlStringMaxLen256;
  readonly Ec2SubnetId?: XmlStringMaxLen256;
  readonly Placement?: PlacementType;
  readonly KeepJobFlowAliveWhenNoSteps?: typeof Schema_Boolean.Type;
  readonly TerminationProtected?: typeof Schema_Boolean.Type;
  readonly UnhealthyNodeReplacement?: typeof Schema_Boolean.Type;
  readonly HadoopVersion?: XmlStringMaxLen256;
};

export const InstanceTypeSpecification = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceType: Schema_optionalKey(InstanceType),
    WeightedCapacity: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    BidPrice: Schema_optionalKey(XmlStringMaxLen256),
    BidPriceAsPercentageOfOnDemandPrice: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    Configurations: Schema_optionalKey(Schema_Array(Configuration)),
    EbsBlockDevices: Schema_optionalKey(Schema_Array(EbsBlockDevice)),
    EbsOptimized: Schema_optionalKey(Schema_Boolean),
    CustomAmiId: Schema_optionalKey(XmlStringMaxLen256),
    Priority: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "InstanceTypeSpecification" }),
);

export type InstanceTypeSpecification = {
  readonly InstanceType?: InstanceType;
  readonly WeightedCapacity?: typeof Schema_Number.Type;
  readonly BidPrice?: XmlStringMaxLen256;
  readonly BidPriceAsPercentageOfOnDemandPrice?: typeof Schema_Number.Type;
  readonly Configurations?: ReadonlyArray<Configuration>;
  readonly EbsBlockDevices?: ReadonlyArray<EbsBlockDevice>;
  readonly EbsOptimized?: typeof Schema_Boolean.Type;
  readonly CustomAmiId?: XmlStringMaxLen256;
  readonly Priority?: typeof Schema_Number.Type;
};

export const EbsConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EbsBlockDeviceConfigs: Schema_optionalKey(
      Schema_Array(EbsBlockDeviceConfig),
    ),
    EbsOptimized: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "EbsConfiguration" }),
);

export type EbsConfiguration = {
  readonly EbsBlockDeviceConfigs?: ReadonlyArray<EbsBlockDeviceConfig>;
  readonly EbsOptimized?: typeof Schema_Boolean.Type;
};

export const InstanceGroupModifyConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceGroupId: XmlStringMaxLen256,
    InstanceCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    EC2InstanceIdsToTerminate: Schema_optionalKey(Schema_Array(Schema_String)),
    ShrinkPolicy: Schema_optionalKey(ShrinkPolicy),
    ReconfigurationType: Schema_optionalKey(ReconfigurationType),
    Configurations: Schema_optionalKey(Schema_Array(Configuration)),
  }).annotate({ identifier: "InstanceGroupModifyConfig" }),
);

export type InstanceGroupModifyConfig = {
  readonly InstanceGroupId: XmlStringMaxLen256;
  readonly InstanceCount?: typeof Schema_Number.Type;
  readonly EC2InstanceIdsToTerminate?: ReadonlyArray<typeof Schema_String.Type>;
  readonly ShrinkPolicy?: ShrinkPolicy;
  readonly ReconfigurationType?: ReconfigurationType;
  readonly Configurations?: ReadonlyArray<Configuration>;
};

export const ClusterStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    State: Schema_optionalKey(ClusterState),
    StateChangeReason: Schema_optionalKey(ClusterStateChangeReason),
    Timeline: Schema_optionalKey(ClusterTimeline),
    ErrorDetails: Schema_optionalKey(Schema_Array(ErrorDetail)),
  }).annotate({ identifier: "ClusterStatus" }),
);

export type ClusterStatus = {
  readonly State?: ClusterState;
  readonly StateChangeReason?: ClusterStateChangeReason;
  readonly Timeline?: ClusterTimeline;
  readonly ErrorDetails?: ReadonlyArray<ErrorDetail>;
};

export const StepStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    State: Schema_optionalKey(StepState),
    StateChangeReason: Schema_optionalKey(StepStateChangeReason),
    FailureDetails: Schema_optionalKey(FailureDetails),
    Timeline: Schema_optionalKey(StepTimeline),
  }).annotate({ identifier: "StepStatus" }),
);

export type StepStatus = {
  readonly State?: StepState;
  readonly StateChangeReason?: StepStateChangeReason;
  readonly FailureDetails?: FailureDetails;
  readonly Timeline?: StepTimeline;
};

export const InstanceFleetStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    State: Schema_optionalKey(InstanceFleetState),
    StateChangeReason: Schema_optionalKey(InstanceFleetStateChangeReason),
    Timeline: Schema_optionalKey(InstanceFleetTimeline),
  }).annotate({ identifier: "InstanceFleetStatus" }),
);

export type InstanceFleetStatus = {
  readonly State?: InstanceFleetState;
  readonly StateChangeReason?: InstanceFleetStateChangeReason;
  readonly Timeline?: InstanceFleetTimeline;
};

export const InstanceGroupStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    State: Schema_optionalKey(InstanceGroupState),
    StateChangeReason: Schema_optionalKey(InstanceGroupStateChangeReason),
    Timeline: Schema_optionalKey(InstanceGroupTimeline),
  }).annotate({ identifier: "InstanceGroupStatus" }),
);

export type InstanceGroupStatus = {
  readonly State?: InstanceGroupState;
  readonly StateChangeReason?: InstanceGroupStateChangeReason;
  readonly Timeline?: InstanceGroupTimeline;
};

export const InstanceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    State: Schema_optionalKey(InstanceState),
    StateChangeReason: Schema_optionalKey(InstanceStateChangeReason),
    Timeline: Schema_optionalKey(InstanceTimeline),
  }).annotate({ identifier: "InstanceStatus" }),
);

export type InstanceStatus = {
  readonly State?: InstanceState;
  readonly StateChangeReason?: InstanceStateChangeReason;
  readonly Timeline?: InstanceTimeline;
};

export const AutoScalingPolicyStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    State: Schema_optionalKey(AutoScalingPolicyState),
    StateChangeReason: Schema_optionalKey(AutoScalingPolicyStateChangeReason),
  }).annotate({ identifier: "AutoScalingPolicyStatus" }),
);

export type AutoScalingPolicyStatus = {
  readonly State?: AutoScalingPolicyState;
  readonly StateChangeReason?: AutoScalingPolicyStateChangeReason;
};

export const S3LoggingConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LogTypeUploadPolicy: Schema_optionalKey(LogTypeMap),
  }).annotate({ identifier: "S3LoggingConfiguration" }),
);

export type S3LoggingConfiguration = {
  readonly LogTypeUploadPolicy?: LogTypeMap;
};

export const OnDemandProvisioningSpecification =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AllocationStrategy: OnDemandProvisioningAllocationStrategy,
      CapacityReservationOptions: Schema_optionalKey(
        OnDemandCapacityReservationOptions,
      ),
    }).annotate({ identifier: "OnDemandProvisioningSpecification" }),
  );

export type OnDemandProvisioningSpecification = {
  readonly AllocationStrategy: OnDemandProvisioningAllocationStrategy;
  readonly CapacityReservationOptions?: OnDemandCapacityReservationOptions;
};

export const OnDemandResizingSpecification = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TimeoutDurationMinutes: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      AllocationStrategy: Schema_optionalKey(
        OnDemandProvisioningAllocationStrategy,
      ),
      CapacityReservationOptions: Schema_optionalKey(
        OnDemandCapacityReservationOptions,
      ),
    }).annotate({ identifier: "OnDemandResizingSpecification" }),
);

export type OnDemandResizingSpecification = {
  readonly TimeoutDurationMinutes?: typeof Schema_Number.Type;
  readonly AllocationStrategy?: OnDemandProvisioningAllocationStrategy;
  readonly CapacityReservationOptions?: OnDemandCapacityReservationOptions;
};

export const ScalingAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Market: Schema_optionalKey(MarketType),
    SimpleScalingPolicyConfiguration: SimpleScalingPolicyConfiguration,
  }).annotate({ identifier: "ScalingAction" }),
);

export type ScalingAction = {
  readonly Market?: MarketType;
  readonly SimpleScalingPolicyConfiguration: SimpleScalingPolicyConfiguration;
};

export const ScalingTrigger = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CloudWatchAlarmDefinition: CloudWatchAlarmDefinition,
  }).annotate({ identifier: "ScalingTrigger" }),
);

export type ScalingTrigger = {
  readonly CloudWatchAlarmDefinition: CloudWatchAlarmDefinition;
};

export const GetClusterSessionCredentialsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Credentials: Schema_optionalKey(Credentials),
      ExpiresAt: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
  );

export type GetClusterSessionCredentialsOutput = {
  readonly Credentials?: Credentials;
  readonly ExpiresAt?: typeof Schema_Number.Type;
};

export const GetSessionEndpointOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Endpoint: XmlString,
    AuthToken: Schema_optionalKey(
      Schema_String.annotate({ format: "password" }),
    ),
    AuthTokenExpirationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Credentials: Schema_optionalKey(Credentials),
  }),
);

export type GetSessionEndpointOutput = {
  readonly Endpoint: XmlString;
  readonly AuthToken?: typeof Schema_String.Type;
  readonly AuthTokenExpirationTime?: typeof Schema_Number.Type;
  readonly Credentials?: Credentials;
};

export const BootstrapActionDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BootstrapActionConfig: Schema_optionalKey(BootstrapActionConfig),
  }).annotate({ identifier: "BootstrapActionDetail" }),
);

export type BootstrapActionDetail = {
  readonly BootstrapActionConfig?: BootstrapActionConfig;
};

export const StepConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: XmlStringMaxLen256,
    ActionOnFailure: Schema_optionalKey(ActionOnFailure),
    HadoopJarStep: HadoopJarStepConfig,
    StepMonitoringConfiguration: Schema_optionalKey(
      StepMonitoringConfiguration,
    ),
  }).annotate({ identifier: "StepConfig" }),
);

export type StepConfig = {
  readonly Name: XmlStringMaxLen256;
  readonly ActionOnFailure?: ActionOnFailure;
  readonly HadoopJarStep: HadoopJarStepConfig;
  readonly StepMonitoringConfiguration?: StepMonitoringConfiguration;
};

export const SessionMonitoringConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CloudWatchLoggingConfiguration: Schema_optionalKey(
        SessionCloudWatchLoggingConfiguration,
      ),
      ManagedLoggingConfiguration: Schema_optionalKey(
        SessionManagedLoggingConfiguration,
      ),
      S3LoggingConfiguration: Schema_optionalKey(SessionS3LoggingConfiguration),
    }).annotate({ identifier: "SessionMonitoringConfiguration" }),
);

export type SessionMonitoringConfiguration = {
  readonly CloudWatchLoggingConfiguration?: SessionCloudWatchLoggingConfiguration;
  readonly ManagedLoggingConfiguration?: SessionManagedLoggingConfiguration;
  readonly S3LoggingConfiguration?: SessionS3LoggingConfiguration;
};

export const GetBlockPublicAccessConfigurationOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      BlockPublicAccessConfiguration: BlockPublicAccessConfiguration,
      BlockPublicAccessConfigurationMetadata:
        BlockPublicAccessConfigurationMetadata,
    }),
  );

export type GetBlockPublicAccessConfigurationOutput = {
  readonly BlockPublicAccessConfiguration: BlockPublicAccessConfiguration;
  readonly BlockPublicAccessConfigurationMetadata: BlockPublicAccessConfigurationMetadata;
};

export const PutBlockPublicAccessConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      BlockPublicAccessConfiguration: BlockPublicAccessConfiguration,
    }),
  );

export type PutBlockPublicAccessConfigurationInput = {
  readonly BlockPublicAccessConfiguration: BlockPublicAccessConfiguration;
};

export const ListNotebookExecutionsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NotebookExecutions: Schema_optionalKey(
        Schema_Array(NotebookExecutionSummary),
      ),
      Marker: Schema_optionalKey(Schema_String),
    }),
);

export type ListNotebookExecutionsOutput = {
  readonly NotebookExecutions?: ReadonlyArray<NotebookExecutionSummary>;
  readonly Marker?: typeof Schema_String.Type;
};

export const DescribeNotebookExecutionOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NotebookExecution: Schema_optionalKey(NotebookExecution),
    }),
);

export type DescribeNotebookExecutionOutput = {
  readonly NotebookExecution?: NotebookExecution;
};

export const GetManagedScalingPolicyOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ManagedScalingPolicy: Schema_optionalKey(ManagedScalingPolicy),
    }),
);

export type GetManagedScalingPolicyOutput = {
  readonly ManagedScalingPolicy?: ManagedScalingPolicy;
};

export const PutManagedScalingPolicyInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ClusterId: ClusterId,
      ManagedScalingPolicy: ManagedScalingPolicy,
    }),
);

export type PutManagedScalingPolicyInput = {
  readonly ClusterId: ClusterId;
  readonly ManagedScalingPolicy: ManagedScalingPolicy;
};

export const InstanceTypeConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceType: InstanceType,
    WeightedCapacity: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    BidPrice: Schema_optionalKey(XmlStringMaxLen256),
    BidPriceAsPercentageOfOnDemandPrice: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    EbsConfiguration: Schema_optionalKey(EbsConfiguration),
    Configurations: Schema_optionalKey(Schema_Array(Configuration)),
    CustomAmiId: Schema_optionalKey(XmlStringMaxLen256),
    Priority: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "InstanceTypeConfig" }),
);

export type InstanceTypeConfig = {
  readonly InstanceType: InstanceType;
  readonly WeightedCapacity?: typeof Schema_Number.Type;
  readonly BidPrice?: XmlStringMaxLen256;
  readonly BidPriceAsPercentageOfOnDemandPrice?: typeof Schema_Number.Type;
  readonly EbsConfiguration?: EbsConfiguration;
  readonly Configurations?: ReadonlyArray<Configuration>;
  readonly CustomAmiId?: XmlStringMaxLen256;
  readonly Priority?: typeof Schema_Number.Type;
};

export const ModifyInstanceGroupsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterId: Schema_optionalKey(ClusterId),
    InstanceGroups: Schema_optionalKey(Schema_Array(InstanceGroupModifyConfig)),
  }),
);

export type ModifyInstanceGroupsInput = {
  readonly ClusterId?: ClusterId;
  readonly InstanceGroups?: ReadonlyArray<InstanceGroupModifyConfig>;
};

export const ClusterSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(ClusterId),
    Name: Schema_optionalKey(Schema_String),
    Status: Schema_optionalKey(ClusterStatus),
    NormalizedInstanceHours: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    ClusterArn: Schema_optionalKey(ArnType),
    OutpostArn: Schema_optionalKey(OptionalArnType),
  }).annotate({ identifier: "ClusterSummary" }),
);

export type ClusterSummary = {
  readonly Id?: ClusterId;
  readonly Name?: typeof Schema_String.Type;
  readonly Status?: ClusterStatus;
  readonly NormalizedInstanceHours?: typeof Schema_Number.Type;
  readonly ClusterArn?: ArnType;
  readonly OutpostArn?: OptionalArnType;
};

export const Step = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(Schema_String),
    Name: Schema_optionalKey(Schema_String),
    Config: Schema_optionalKey(HadoopStepConfig),
    ActionOnFailure: Schema_optionalKey(ActionOnFailure),
    Status: Schema_optionalKey(StepStatus),
    ExecutionRoleArn: Schema_optionalKey(OptionalArnType),
    LogUri: Schema_optionalKey(Schema_String),
    EncryptionKeyArn: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "Step" }),
);

export type Step = {
  readonly Id?: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly Config?: HadoopStepConfig;
  readonly ActionOnFailure?: ActionOnFailure;
  readonly Status?: StepStatus;
  readonly ExecutionRoleArn?: OptionalArnType;
  readonly LogUri?: typeof Schema_String.Type;
  readonly EncryptionKeyArn?: typeof Schema_String.Type;
};

export const StepSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(Schema_String),
    Name: Schema_optionalKey(Schema_String),
    Config: Schema_optionalKey(HadoopStepConfig),
    ActionOnFailure: Schema_optionalKey(ActionOnFailure),
    Status: Schema_optionalKey(StepStatus),
    LogUri: Schema_optionalKey(Schema_String),
    EncryptionKeyArn: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "StepSummary" }),
);

export type StepSummary = {
  readonly Id?: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly Config?: HadoopStepConfig;
  readonly ActionOnFailure?: ActionOnFailure;
  readonly Status?: StepStatus;
  readonly LogUri?: typeof Schema_String.Type;
  readonly EncryptionKeyArn?: typeof Schema_String.Type;
};

export const Instance = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(Schema_String),
    Ec2InstanceId: Schema_optionalKey(Schema_String),
    PublicDnsName: Schema_optionalKey(Schema_String),
    PublicIpAddress: Schema_optionalKey(Schema_String),
    PrivateDnsName: Schema_optionalKey(Schema_String),
    PrivateIpAddress: Schema_optionalKey(Schema_String),
    Status: Schema_optionalKey(InstanceStatus),
    InstanceGroupId: Schema_optionalKey(Schema_String),
    InstanceFleetId: Schema_optionalKey(InstanceFleetId),
    Market: Schema_optionalKey(MarketType),
    InstanceType: Schema_optionalKey(InstanceType),
    EbsVolumes: Schema_optionalKey(Schema_Array(EbsVolume)),
  }).annotate({ identifier: "Instance" }),
);

export type Instance = {
  readonly Id?: typeof Schema_String.Type;
  readonly Ec2InstanceId?: typeof Schema_String.Type;
  readonly PublicDnsName?: typeof Schema_String.Type;
  readonly PublicIpAddress?: typeof Schema_String.Type;
  readonly PrivateDnsName?: typeof Schema_String.Type;
  readonly PrivateIpAddress?: typeof Schema_String.Type;
  readonly Status?: InstanceStatus;
  readonly InstanceGroupId?: typeof Schema_String.Type;
  readonly InstanceFleetId?: InstanceFleetId;
  readonly Market?: MarketType;
  readonly InstanceType?: InstanceType;
  readonly EbsVolumes?: ReadonlyArray<EbsVolume>;
};

export const MonitoringConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CloudWatchLogConfiguration: Schema_optionalKey(CloudWatchLogConfiguration),
    S3LoggingConfiguration: Schema_optionalKey(S3LoggingConfiguration),
  }).annotate({ identifier: "MonitoringConfiguration" }),
);

export type MonitoringConfiguration = {
  readonly CloudWatchLogConfiguration?: CloudWatchLogConfiguration;
  readonly S3LoggingConfiguration?: S3LoggingConfiguration;
};

export const InstanceFleetProvisioningSpecifications =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SpotSpecification: Schema_optionalKey(SpotProvisioningSpecification),
      OnDemandSpecification: Schema_optionalKey(
        OnDemandProvisioningSpecification,
      ),
    }).annotate({ identifier: "InstanceFleetProvisioningSpecifications" }),
  );

export type InstanceFleetProvisioningSpecifications = {
  readonly SpotSpecification?: SpotProvisioningSpecification;
  readonly OnDemandSpecification?: OnDemandProvisioningSpecification;
};

export const InstanceFleetResizingSpecifications =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SpotResizeSpecification: Schema_optionalKey(SpotResizingSpecification),
      OnDemandResizeSpecification: Schema_optionalKey(
        OnDemandResizingSpecification,
      ),
    }).annotate({ identifier: "InstanceFleetResizingSpecifications" }),
  );

export type InstanceFleetResizingSpecifications = {
  readonly SpotResizeSpecification?: SpotResizingSpecification;
  readonly OnDemandResizeSpecification?: OnDemandResizingSpecification;
};

export const ScalingRule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String,
    Description: Schema_optionalKey(Schema_String),
    Action: ScalingAction,
    Trigger: ScalingTrigger,
  }).annotate({ identifier: "ScalingRule" }),
);

export type ScalingRule = {
  readonly Name: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly Action: ScalingAction;
  readonly Trigger: ScalingTrigger;
};

export const AddJobFlowStepsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    JobFlowId: XmlStringMaxLen256,
    Steps: Schema_Array(StepConfig),
    ExecutionRoleArn: Schema_optionalKey(ArnType),
  }),
);

export type AddJobFlowStepsInput = {
  readonly JobFlowId: XmlStringMaxLen256;
  readonly Steps: ReadonlyArray<StepConfig>;
  readonly ExecutionRoleArn?: ArnType;
};

export const StepDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StepConfig: StepConfig,
    ExecutionStatusDetail: StepExecutionStatusDetail,
  }).annotate({ identifier: "StepDetail" }),
);

export type StepDetail = {
  readonly StepConfig: StepConfig;
  readonly ExecutionStatusDetail: StepExecutionStatusDetail;
};

export const StartSessionInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(XmlStringMaxLen256),
    ClusterId: ClusterId,
    ExecutionRoleArn: Schema_optionalKey(IAMRoleArn),
    EngineConfigurations: Schema_optionalKey(Schema_Array(Configuration)),
    MonitoringConfiguration: Schema_optionalKey(SessionMonitoringConfiguration),
    SessionIdleTimeoutInMinutes: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    ClientRequestToken: Schema_optionalKey(ClientRequestToken),
    Tags: Schema_optionalKey(Schema_Array(Tag)),
  }),
);

export type StartSessionInput = {
  readonly Name?: XmlStringMaxLen256;
  readonly ClusterId: ClusterId;
  readonly ExecutionRoleArn?: IAMRoleArn;
  readonly EngineConfigurations?: ReadonlyArray<Configuration>;
  readonly MonitoringConfiguration?: SessionMonitoringConfiguration;
  readonly SessionIdleTimeoutInMinutes?: typeof Schema_Number.Type;
  readonly ClientRequestToken?: ClientRequestToken;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const Session = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: SessionId,
    ClusterId: ClusterId,
    Name: Schema_optionalKey(XmlStringMaxLen256),
    Arn: ArnType,
    State: SessionState,
    StateChangeReason: Schema_optionalKey(XmlString),
    ReleaseLabel: Schema_optionalKey(XmlStringMaxLen256),
    ExecutionRoleArn: Schema_optionalKey(IAMRoleArn),
    AccountId: Schema_optionalKey(XmlStringMaxLen256),
    CreatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    UpdatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    StartedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EndedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    IdleSince: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EngineConfigurations: Schema_optionalKey(Schema_Array(Configuration)),
    MonitoringConfiguration: Schema_optionalKey(SessionMonitoringConfiguration),
    SessionIdleTimeoutInMinutes: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    ServerUrl: Schema_optionalKey(XmlString),
    Tags: Schema_optionalKey(Schema_Array(Tag)),
  }).annotate({ identifier: "Session" }),
);

export type Session = {
  readonly Id: SessionId;
  readonly ClusterId: ClusterId;
  readonly Name?: XmlStringMaxLen256;
  readonly Arn: ArnType;
  readonly State: SessionState;
  readonly StateChangeReason?: XmlString;
  readonly ReleaseLabel?: XmlStringMaxLen256;
  readonly ExecutionRoleArn?: IAMRoleArn;
  readonly AccountId?: XmlStringMaxLen256;
  readonly CreatedAt?: typeof Schema_Number.Type;
  readonly UpdatedAt?: typeof Schema_Number.Type;
  readonly StartedAt?: typeof Schema_Number.Type;
  readonly EndedAt?: typeof Schema_Number.Type;
  readonly IdleSince?: typeof Schema_Number.Type;
  readonly EngineConfigurations?: ReadonlyArray<Configuration>;
  readonly MonitoringConfiguration?: SessionMonitoringConfiguration;
  readonly SessionIdleTimeoutInMinutes?: typeof Schema_Number.Type;
  readonly ServerUrl?: XmlString;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const ListClustersOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Clusters: Schema_optionalKey(Schema_Array(ClusterSummary)),
    Marker: Schema_optionalKey(Schema_String),
  }),
);

export type ListClustersOutput = {
  readonly Clusters?: ReadonlyArray<ClusterSummary>;
  readonly Marker?: typeof Schema_String.Type;
};

export const DescribeStepOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Step: Schema_optionalKey(Step),
  }),
);

export type DescribeStepOutput = {
  readonly Step?: Step;
};

export const ListStepsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Steps: Schema_optionalKey(Schema_Array(StepSummary)),
    Marker: Schema_optionalKey(Schema_String),
  }),
);

export type ListStepsOutput = {
  readonly Steps?: ReadonlyArray<StepSummary>;
  readonly Marker?: typeof Schema_String.Type;
};

export const ListInstancesOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Instances: Schema_optionalKey(Schema_Array(Instance)),
    Marker: Schema_optionalKey(Schema_String),
  }),
);

export type ListInstancesOutput = {
  readonly Instances?: ReadonlyArray<Instance>;
  readonly Marker?: typeof Schema_String.Type;
};

export const Cluster = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(ClusterId),
    Name: Schema_optionalKey(Schema_String),
    Status: Schema_optionalKey(ClusterStatus),
    Ec2InstanceAttributes: Schema_optionalKey(Ec2InstanceAttributes),
    InstanceCollectionType: Schema_optionalKey(InstanceCollectionType),
    LogUri: Schema_optionalKey(Schema_String),
    LogEncryptionKmsKeyId: Schema_optionalKey(Schema_String),
    RequestedAmiVersion: Schema_optionalKey(Schema_String),
    RunningAmiVersion: Schema_optionalKey(Schema_String),
    ReleaseLabel: Schema_optionalKey(Schema_String),
    AutoTerminate: Schema_optionalKey(Schema_Boolean),
    TerminationProtected: Schema_optionalKey(Schema_Boolean),
    UnhealthyNodeReplacement: Schema_optionalKey(Schema_Boolean),
    VisibleToAllUsers: Schema_optionalKey(Schema_Boolean),
    Applications: Schema_optionalKey(Schema_Array(Application)),
    Tags: Schema_optionalKey(Schema_Array(Tag)),
    ServiceRole: Schema_optionalKey(Schema_String),
    NormalizedInstanceHours: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    MasterPublicDnsName: Schema_optionalKey(Schema_String),
    Configurations: Schema_optionalKey(Schema_Array(Configuration)),
    SecurityConfiguration: Schema_optionalKey(XmlString),
    AutoScalingRole: Schema_optionalKey(XmlString),
    ScaleDownBehavior: Schema_optionalKey(ScaleDownBehavior),
    CustomAmiId: Schema_optionalKey(XmlStringMaxLen256),
    EbsRootVolumeSize: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    RepoUpgradeOnBoot: Schema_optionalKey(RepoUpgradeOnBoot),
    KerberosAttributes: Schema_optionalKey(KerberosAttributes),
    ClusterArn: Schema_optionalKey(ArnType),
    OutpostArn: Schema_optionalKey(OptionalArnType),
    StepConcurrencyLevel: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    PlacementGroups: Schema_optionalKey(Schema_Array(PlacementGroupConfig)),
    OSReleaseLabel: Schema_optionalKey(Schema_String),
    EbsRootVolumeIops: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    EbsRootVolumeThroughput: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    ExtendedSupport: Schema_optionalKey(Schema_Boolean),
    MonitoringConfiguration: Schema_optionalKey(MonitoringConfiguration),
    SessionEnabled: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "Cluster" }),
);

export type Cluster = {
  readonly Id?: ClusterId;
  readonly Name?: typeof Schema_String.Type;
  readonly Status?: ClusterStatus;
  readonly Ec2InstanceAttributes?: Ec2InstanceAttributes;
  readonly InstanceCollectionType?: InstanceCollectionType;
  readonly LogUri?: typeof Schema_String.Type;
  readonly LogEncryptionKmsKeyId?: typeof Schema_String.Type;
  readonly RequestedAmiVersion?: typeof Schema_String.Type;
  readonly RunningAmiVersion?: typeof Schema_String.Type;
  readonly ReleaseLabel?: typeof Schema_String.Type;
  readonly AutoTerminate?: typeof Schema_Boolean.Type;
  readonly TerminationProtected?: typeof Schema_Boolean.Type;
  readonly UnhealthyNodeReplacement?: typeof Schema_Boolean.Type;
  readonly VisibleToAllUsers?: typeof Schema_Boolean.Type;
  readonly Applications?: ReadonlyArray<Application>;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly ServiceRole?: typeof Schema_String.Type;
  readonly NormalizedInstanceHours?: typeof Schema_Number.Type;
  readonly MasterPublicDnsName?: typeof Schema_String.Type;
  readonly Configurations?: ReadonlyArray<Configuration>;
  readonly SecurityConfiguration?: XmlString;
  readonly AutoScalingRole?: XmlString;
  readonly ScaleDownBehavior?: ScaleDownBehavior;
  readonly CustomAmiId?: XmlStringMaxLen256;
  readonly EbsRootVolumeSize?: typeof Schema_Number.Type;
  readonly RepoUpgradeOnBoot?: RepoUpgradeOnBoot;
  readonly KerberosAttributes?: KerberosAttributes;
  readonly ClusterArn?: ArnType;
  readonly OutpostArn?: OptionalArnType;
  readonly StepConcurrencyLevel?: typeof Schema_Number.Type;
  readonly PlacementGroups?: ReadonlyArray<PlacementGroupConfig>;
  readonly OSReleaseLabel?: typeof Schema_String.Type;
  readonly EbsRootVolumeIops?: typeof Schema_Number.Type;
  readonly EbsRootVolumeThroughput?: typeof Schema_Number.Type;
  readonly ExtendedSupport?: typeof Schema_Boolean.Type;
  readonly MonitoringConfiguration?: MonitoringConfiguration;
  readonly SessionEnabled?: typeof Schema_Boolean.Type;
};

export const InstanceFleetConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(XmlStringMaxLen256),
    InstanceFleetType: InstanceFleetType,
    TargetOnDemandCapacity: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    TargetSpotCapacity: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    InstanceTypeConfigs: Schema_optionalKey(Schema_Array(InstanceTypeConfig)),
    LaunchSpecifications: Schema_optionalKey(
      InstanceFleetProvisioningSpecifications,
    ),
    ResizeSpecifications: Schema_optionalKey(
      InstanceFleetResizingSpecifications,
    ),
    Context: Schema_optionalKey(XmlStringMaxLen256),
  }).annotate({ identifier: "InstanceFleetConfig" }),
);

export type InstanceFleetConfig = {
  readonly Name?: XmlStringMaxLen256;
  readonly InstanceFleetType: InstanceFleetType;
  readonly TargetOnDemandCapacity?: typeof Schema_Number.Type;
  readonly TargetSpotCapacity?: typeof Schema_Number.Type;
  readonly InstanceTypeConfigs?: ReadonlyArray<InstanceTypeConfig>;
  readonly LaunchSpecifications?: InstanceFleetProvisioningSpecifications;
  readonly ResizeSpecifications?: InstanceFleetResizingSpecifications;
  readonly Context?: XmlStringMaxLen256;
};

export const InstanceFleet = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(InstanceFleetId),
    Name: Schema_optionalKey(XmlStringMaxLen256),
    Status: Schema_optionalKey(InstanceFleetStatus),
    InstanceFleetType: Schema_optionalKey(InstanceFleetType),
    TargetOnDemandCapacity: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    TargetSpotCapacity: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    ProvisionedOnDemandCapacity: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    ProvisionedSpotCapacity: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    InstanceTypeSpecifications: Schema_optionalKey(
      Schema_Array(InstanceTypeSpecification),
    ),
    LaunchSpecifications: Schema_optionalKey(
      InstanceFleetProvisioningSpecifications,
    ),
    ResizeSpecifications: Schema_optionalKey(
      InstanceFleetResizingSpecifications,
    ),
    Context: Schema_optionalKey(XmlStringMaxLen256),
  }).annotate({ identifier: "InstanceFleet" }),
);

export type InstanceFleet = {
  readonly Id?: InstanceFleetId;
  readonly Name?: XmlStringMaxLen256;
  readonly Status?: InstanceFleetStatus;
  readonly InstanceFleetType?: InstanceFleetType;
  readonly TargetOnDemandCapacity?: typeof Schema_Number.Type;
  readonly TargetSpotCapacity?: typeof Schema_Number.Type;
  readonly ProvisionedOnDemandCapacity?: typeof Schema_Number.Type;
  readonly ProvisionedSpotCapacity?: typeof Schema_Number.Type;
  readonly InstanceTypeSpecifications?: ReadonlyArray<InstanceTypeSpecification>;
  readonly LaunchSpecifications?: InstanceFleetProvisioningSpecifications;
  readonly ResizeSpecifications?: InstanceFleetResizingSpecifications;
  readonly Context?: XmlStringMaxLen256;
};

export const InstanceFleetModifyConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceFleetId: InstanceFleetId,
    TargetOnDemandCapacity: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    TargetSpotCapacity: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    ResizeSpecifications: Schema_optionalKey(
      InstanceFleetResizingSpecifications,
    ),
    InstanceTypeConfigs: Schema_optionalKey(Schema_Array(InstanceTypeConfig)),
    Context: Schema_optionalKey(XmlStringMaxLen256),
  }).annotate({ identifier: "InstanceFleetModifyConfig" }),
);

export type InstanceFleetModifyConfig = {
  readonly InstanceFleetId: InstanceFleetId;
  readonly TargetOnDemandCapacity?: typeof Schema_Number.Type;
  readonly TargetSpotCapacity?: typeof Schema_Number.Type;
  readonly ResizeSpecifications?: InstanceFleetResizingSpecifications;
  readonly InstanceTypeConfigs?: ReadonlyArray<InstanceTypeConfig>;
  readonly Context?: XmlStringMaxLen256;
};

export const AutoScalingPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Constraints: ScalingConstraints,
    Rules: Schema_Array(ScalingRule),
  }).annotate({ identifier: "AutoScalingPolicy" }),
);

export type AutoScalingPolicy = {
  readonly Constraints: ScalingConstraints;
  readonly Rules: ReadonlyArray<ScalingRule>;
};

export const AutoScalingPolicyDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Status: Schema_optionalKey(AutoScalingPolicyStatus),
      Constraints: Schema_optionalKey(ScalingConstraints),
      Rules: Schema_optionalKey(Schema_Array(ScalingRule)),
    }).annotate({ identifier: "AutoScalingPolicyDescription" }),
);

export type AutoScalingPolicyDescription = {
  readonly Status?: AutoScalingPolicyStatus;
  readonly Constraints?: ScalingConstraints;
  readonly Rules?: ReadonlyArray<ScalingRule>;
};

export const JobFlowDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    JobFlowId: XmlStringMaxLen256,
    Name: XmlStringMaxLen256,
    LogUri: Schema_optionalKey(XmlString),
    LogEncryptionKmsKeyId: Schema_optionalKey(XmlString),
    AmiVersion: Schema_optionalKey(XmlStringMaxLen256),
    ExecutionStatusDetail: JobFlowExecutionStatusDetail,
    Instances: JobFlowInstancesDetail,
    Steps: Schema_optionalKey(Schema_Array(StepDetail)),
    BootstrapActions: Schema_optionalKey(Schema_Array(BootstrapActionDetail)),
    SupportedProducts: Schema_optionalKey(Schema_Array(XmlStringMaxLen256)),
    VisibleToAllUsers: Schema_optionalKey(Schema_Boolean),
    JobFlowRole: Schema_optionalKey(XmlString),
    ServiceRole: Schema_optionalKey(XmlString),
    AutoScalingRole: Schema_optionalKey(XmlString),
    ScaleDownBehavior: Schema_optionalKey(ScaleDownBehavior),
  }).annotate({ identifier: "JobFlowDetail" }),
);

export type JobFlowDetail = {
  readonly JobFlowId: XmlStringMaxLen256;
  readonly Name: XmlStringMaxLen256;
  readonly LogUri?: XmlString;
  readonly LogEncryptionKmsKeyId?: XmlString;
  readonly AmiVersion?: XmlStringMaxLen256;
  readonly ExecutionStatusDetail: JobFlowExecutionStatusDetail;
  readonly Instances: JobFlowInstancesDetail;
  readonly Steps?: ReadonlyArray<StepDetail>;
  readonly BootstrapActions?: ReadonlyArray<BootstrapActionDetail>;
  readonly SupportedProducts?: ReadonlyArray<XmlStringMaxLen256>;
  readonly VisibleToAllUsers?: typeof Schema_Boolean.Type;
  readonly JobFlowRole?: XmlString;
  readonly ServiceRole?: XmlString;
  readonly AutoScalingRole?: XmlString;
  readonly ScaleDownBehavior?: ScaleDownBehavior;
};

export const GetSessionOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Session: Session,
  }),
);

export type GetSessionOutput = {
  readonly Session: Session;
};

export const ListSessionsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Sessions: Schema_optionalKey(Schema_Array(Session)),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type ListSessionsOutput = {
  readonly Sessions?: ReadonlyArray<Session>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const DescribeClusterOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Cluster: Schema_optionalKey(Cluster),
  }),
);

export type DescribeClusterOutput = {
  readonly Cluster?: Cluster;
};

export const AddInstanceFleetInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterId: XmlStringMaxLen256,
    InstanceFleet: InstanceFleetConfig,
  }),
);

export type AddInstanceFleetInput = {
  readonly ClusterId: XmlStringMaxLen256;
  readonly InstanceFleet: InstanceFleetConfig;
};

export const ListInstanceFleetsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceFleets: Schema_optionalKey(Schema_Array(InstanceFleet)),
    Marker: Schema_optionalKey(Schema_String),
  }),
);

export type ListInstanceFleetsOutput = {
  readonly InstanceFleets?: ReadonlyArray<InstanceFleet>;
  readonly Marker?: typeof Schema_String.Type;
};

export const ModifyInstanceFleetInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterId: ClusterId,
    InstanceFleet: InstanceFleetModifyConfig,
  }),
);

export type ModifyInstanceFleetInput = {
  readonly ClusterId: ClusterId;
  readonly InstanceFleet: InstanceFleetModifyConfig;
};

export const PutAutoScalingPolicyInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterId: ClusterId,
    InstanceGroupId: InstanceGroupId,
    AutoScalingPolicy: AutoScalingPolicy,
  }),
);

export type PutAutoScalingPolicyInput = {
  readonly ClusterId: ClusterId;
  readonly InstanceGroupId: InstanceGroupId;
  readonly AutoScalingPolicy: AutoScalingPolicy;
};

export const InstanceGroupConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(XmlStringMaxLen256),
    Market: Schema_optionalKey(MarketType),
    InstanceRole: InstanceRoleType,
    BidPrice: Schema_optionalKey(XmlStringMaxLen256),
    InstanceType: InstanceType,
    InstanceCount: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
    ),
    Configurations: Schema_optionalKey(Schema_Array(Configuration)),
    EbsConfiguration: Schema_optionalKey(EbsConfiguration),
    AutoScalingPolicy: Schema_optionalKey(AutoScalingPolicy),
    CustomAmiId: Schema_optionalKey(XmlStringMaxLen256),
  }).annotate({ identifier: "InstanceGroupConfig" }),
);

export type InstanceGroupConfig = {
  readonly Name?: XmlStringMaxLen256;
  readonly Market?: MarketType;
  readonly InstanceRole: InstanceRoleType;
  readonly BidPrice?: XmlStringMaxLen256;
  readonly InstanceType: InstanceType;
  readonly InstanceCount: typeof Schema_Number.Type;
  readonly Configurations?: ReadonlyArray<Configuration>;
  readonly EbsConfiguration?: EbsConfiguration;
  readonly AutoScalingPolicy?: AutoScalingPolicy;
  readonly CustomAmiId?: XmlStringMaxLen256;
};

export const PutAutoScalingPolicyOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterId: Schema_optionalKey(ClusterId),
    InstanceGroupId: Schema_optionalKey(InstanceGroupId),
    AutoScalingPolicy: Schema_optionalKey(AutoScalingPolicyDescription),
    ClusterArn: Schema_optionalKey(ArnType),
  }),
);

export type PutAutoScalingPolicyOutput = {
  readonly ClusterId?: ClusterId;
  readonly InstanceGroupId?: InstanceGroupId;
  readonly AutoScalingPolicy?: AutoScalingPolicyDescription;
  readonly ClusterArn?: ArnType;
};

export const InstanceGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(InstanceGroupId),
    Name: Schema_optionalKey(Schema_String),
    Market: Schema_optionalKey(MarketType),
    InstanceGroupType: Schema_optionalKey(InstanceGroupType),
    BidPrice: Schema_optionalKey(Schema_String),
    InstanceType: Schema_optionalKey(InstanceType),
    RequestedInstanceCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    RunningInstanceCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    Status: Schema_optionalKey(InstanceGroupStatus),
    Configurations: Schema_optionalKey(Schema_Array(Configuration)),
    ConfigurationsVersion: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    LastSuccessfullyAppliedConfigurations: Schema_optionalKey(
      Schema_Array(Configuration),
    ),
    LastSuccessfullyAppliedConfigurationsVersion: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    EbsBlockDevices: Schema_optionalKey(Schema_Array(EbsBlockDevice)),
    EbsOptimized: Schema_optionalKey(Schema_Boolean),
    ShrinkPolicy: Schema_optionalKey(ShrinkPolicy),
    AutoScalingPolicy: Schema_optionalKey(AutoScalingPolicyDescription),
    CustomAmiId: Schema_optionalKey(XmlStringMaxLen256),
  }).annotate({ identifier: "InstanceGroup" }),
);

export type InstanceGroup = {
  readonly Id?: InstanceGroupId;
  readonly Name?: typeof Schema_String.Type;
  readonly Market?: MarketType;
  readonly InstanceGroupType?: InstanceGroupType;
  readonly BidPrice?: typeof Schema_String.Type;
  readonly InstanceType?: InstanceType;
  readonly RequestedInstanceCount?: typeof Schema_Number.Type;
  readonly RunningInstanceCount?: typeof Schema_Number.Type;
  readonly Status?: InstanceGroupStatus;
  readonly Configurations?: ReadonlyArray<Configuration>;
  readonly ConfigurationsVersion?: typeof Schema_Number.Type;
  readonly LastSuccessfullyAppliedConfigurations?: ReadonlyArray<Configuration>;
  readonly LastSuccessfullyAppliedConfigurationsVersion?: typeof Schema_Number.Type;
  readonly EbsBlockDevices?: ReadonlyArray<EbsBlockDevice>;
  readonly EbsOptimized?: typeof Schema_Boolean.Type;
  readonly ShrinkPolicy?: ShrinkPolicy;
  readonly AutoScalingPolicy?: AutoScalingPolicyDescription;
  readonly CustomAmiId?: XmlStringMaxLen256;
};

export const DescribeJobFlowsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    JobFlows: Schema_optionalKey(Schema_Array(JobFlowDetail)),
  }),
);

export type DescribeJobFlowsOutput = {
  readonly JobFlows?: ReadonlyArray<JobFlowDetail>;
};

export const AddInstanceGroupsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceGroups: Schema_Array(InstanceGroupConfig),
    JobFlowId: XmlStringMaxLen256,
  }),
);

export type AddInstanceGroupsInput = {
  readonly InstanceGroups: ReadonlyArray<InstanceGroupConfig>;
  readonly JobFlowId: XmlStringMaxLen256;
};

export const JobFlowInstancesConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MasterInstanceType: Schema_optionalKey(InstanceType),
    SlaveInstanceType: Schema_optionalKey(InstanceType),
    InstanceCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    InstanceGroups: Schema_optionalKey(Schema_Array(InstanceGroupConfig)),
    InstanceFleets: Schema_optionalKey(Schema_Array(InstanceFleetConfig)),
    Ec2KeyName: Schema_optionalKey(XmlStringMaxLen256),
    Placement: Schema_optionalKey(PlacementType),
    KeepJobFlowAliveWhenNoSteps: Schema_optionalKey(Schema_Boolean),
    TerminationProtected: Schema_optionalKey(Schema_Boolean),
    UnhealthyNodeReplacement: Schema_optionalKey(Schema_Boolean),
    HadoopVersion: Schema_optionalKey(XmlStringMaxLen256),
    Ec2SubnetId: Schema_optionalKey(XmlStringMaxLen256),
    Ec2SubnetIds: Schema_optionalKey(Schema_Array(XmlStringMaxLen256)),
    EmrManagedMasterSecurityGroup: Schema_optionalKey(XmlStringMaxLen256),
    EmrManagedSlaveSecurityGroup: Schema_optionalKey(XmlStringMaxLen256),
    ServiceAccessSecurityGroup: Schema_optionalKey(XmlStringMaxLen256),
    AdditionalMasterSecurityGroups: Schema_optionalKey(
      Schema_Array(XmlStringMaxLen256),
    ),
    AdditionalSlaveSecurityGroups: Schema_optionalKey(
      Schema_Array(XmlStringMaxLen256),
    ),
  }).annotate({ identifier: "JobFlowInstancesConfig" }),
);

export type JobFlowInstancesConfig = {
  readonly MasterInstanceType?: InstanceType;
  readonly SlaveInstanceType?: InstanceType;
  readonly InstanceCount?: typeof Schema_Number.Type;
  readonly InstanceGroups?: ReadonlyArray<InstanceGroupConfig>;
  readonly InstanceFleets?: ReadonlyArray<InstanceFleetConfig>;
  readonly Ec2KeyName?: XmlStringMaxLen256;
  readonly Placement?: PlacementType;
  readonly KeepJobFlowAliveWhenNoSteps?: typeof Schema_Boolean.Type;
  readonly TerminationProtected?: typeof Schema_Boolean.Type;
  readonly UnhealthyNodeReplacement?: typeof Schema_Boolean.Type;
  readonly HadoopVersion?: XmlStringMaxLen256;
  readonly Ec2SubnetId?: XmlStringMaxLen256;
  readonly Ec2SubnetIds?: ReadonlyArray<XmlStringMaxLen256>;
  readonly EmrManagedMasterSecurityGroup?: XmlStringMaxLen256;
  readonly EmrManagedSlaveSecurityGroup?: XmlStringMaxLen256;
  readonly ServiceAccessSecurityGroup?: XmlStringMaxLen256;
  readonly AdditionalMasterSecurityGroups?: ReadonlyArray<XmlStringMaxLen256>;
  readonly AdditionalSlaveSecurityGroups?: ReadonlyArray<XmlStringMaxLen256>;
};

export const ListInstanceGroupsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceGroups: Schema_optionalKey(Schema_Array(InstanceGroup)),
    Marker: Schema_optionalKey(Schema_String),
  }),
);

export type ListInstanceGroupsOutput = {
  readonly InstanceGroups?: ReadonlyArray<InstanceGroup>;
  readonly Marker?: typeof Schema_String.Type;
};

export const RunJobFlowInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: XmlStringMaxLen256,
    LogUri: Schema_optionalKey(XmlString),
    LogEncryptionKmsKeyId: Schema_optionalKey(XmlString),
    AdditionalInfo: Schema_optionalKey(XmlString),
    AmiVersion: Schema_optionalKey(XmlStringMaxLen256),
    ReleaseLabel: Schema_optionalKey(XmlStringMaxLen256),
    Instances: JobFlowInstancesConfig,
    Steps: Schema_optionalKey(Schema_Array(StepConfig)),
    StepExecutionRoleArn: Schema_optionalKey(ArnType),
    BootstrapActions: Schema_optionalKey(Schema_Array(BootstrapActionConfig)),
    SupportedProducts: Schema_optionalKey(Schema_Array(XmlStringMaxLen256)),
    NewSupportedProducts: Schema_optionalKey(
      Schema_Array(SupportedProductConfig),
    ),
    Applications: Schema_optionalKey(Schema_Array(Application)),
    Configurations: Schema_optionalKey(Schema_Array(Configuration)),
    VisibleToAllUsers: Schema_optionalKey(Schema_Boolean),
    JobFlowRole: Schema_optionalKey(XmlString),
    ServiceRole: Schema_optionalKey(XmlString),
    Tags: Schema_optionalKey(Schema_Array(Tag)),
    SecurityConfiguration: Schema_optionalKey(XmlString),
    AutoScalingRole: Schema_optionalKey(XmlString),
    ScaleDownBehavior: Schema_optionalKey(ScaleDownBehavior),
    CustomAmiId: Schema_optionalKey(XmlStringMaxLen256),
    EbsRootVolumeSize: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    RepoUpgradeOnBoot: Schema_optionalKey(RepoUpgradeOnBoot),
    KerberosAttributes: Schema_optionalKey(KerberosAttributes),
    StepConcurrencyLevel: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    ManagedScalingPolicy: Schema_optionalKey(ManagedScalingPolicy),
    PlacementGroupConfigs: Schema_optionalKey(
      Schema_Array(PlacementGroupConfig),
    ),
    AutoTerminationPolicy: Schema_optionalKey(AutoTerminationPolicy),
    OSReleaseLabel: Schema_optionalKey(XmlStringMaxLen256),
    EbsRootVolumeIops: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    EbsRootVolumeThroughput: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    ExtendedSupport: Schema_optionalKey(Schema_Boolean),
    MonitoringConfiguration: Schema_optionalKey(MonitoringConfiguration),
    SessionEnabled: Schema_optionalKey(Schema_Boolean),
  }),
);

export type RunJobFlowInput = {
  readonly Name: XmlStringMaxLen256;
  readonly LogUri?: XmlString;
  readonly LogEncryptionKmsKeyId?: XmlString;
  readonly AdditionalInfo?: XmlString;
  readonly AmiVersion?: XmlStringMaxLen256;
  readonly ReleaseLabel?: XmlStringMaxLen256;
  readonly Instances: JobFlowInstancesConfig;
  readonly Steps?: ReadonlyArray<StepConfig>;
  readonly StepExecutionRoleArn?: ArnType;
  readonly BootstrapActions?: ReadonlyArray<BootstrapActionConfig>;
  readonly SupportedProducts?: ReadonlyArray<XmlStringMaxLen256>;
  readonly NewSupportedProducts?: ReadonlyArray<SupportedProductConfig>;
  readonly Applications?: ReadonlyArray<Application>;
  readonly Configurations?: ReadonlyArray<Configuration>;
  readonly VisibleToAllUsers?: typeof Schema_Boolean.Type;
  readonly JobFlowRole?: XmlString;
  readonly ServiceRole?: XmlString;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly SecurityConfiguration?: XmlString;
  readonly AutoScalingRole?: XmlString;
  readonly ScaleDownBehavior?: ScaleDownBehavior;
  readonly CustomAmiId?: XmlStringMaxLen256;
  readonly EbsRootVolumeSize?: typeof Schema_Number.Type;
  readonly RepoUpgradeOnBoot?: RepoUpgradeOnBoot;
  readonly KerberosAttributes?: KerberosAttributes;
  readonly StepConcurrencyLevel?: typeof Schema_Number.Type;
  readonly ManagedScalingPolicy?: ManagedScalingPolicy;
  readonly PlacementGroupConfigs?: ReadonlyArray<PlacementGroupConfig>;
  readonly AutoTerminationPolicy?: AutoTerminationPolicy;
  readonly OSReleaseLabel?: XmlStringMaxLen256;
  readonly EbsRootVolumeIops?: typeof Schema_Number.Type;
  readonly EbsRootVolumeThroughput?: typeof Schema_Number.Type;
  readonly ExtendedSupport?: typeof Schema_Boolean.Type;
  readonly MonitoringConfiguration?: MonitoringConfiguration;
  readonly SessionEnabled?: typeof Schema_Boolean.Type;
};
