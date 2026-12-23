// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  type Codec,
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
  Literal,
  optionalKey,
  Array as Schema_Array,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Struct,
  suspend,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(?!pcs_)^[A-Za-z][A-Za-z0-9-]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^ami-[a-z0-9]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^sg-\\w{8,17}$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(pcs_[a-zA-Z0-9]+|[A-Za-z][A-Za-z0-9-]{2,40})$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws([a-zA-Z-]{0,10})?:iam::[0-9]{12}:instance-profile\\/([!-~]{1,510}\\/)?([\\w+=,.@-]{1,128})$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(pcs_[a-zA-Z0-9]+|[A-Za-z][A-Za-z0-9-]{2,25})$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws.*:pcs:.*:[0-9]{12}:.*\\/[a-z0-9_\\-]+$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\S]+$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(ami-[a-z0-9]+)?$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^subnet-\\w{8,17}$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9][A-Za-z0-9_-]*$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^s3:\\/\\/[a-z0-9][a-z0-9.-]{1,61}[a-z0-9]\\/.+$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-fA-F0-9]{64}$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9][A-Za-z0-9 _-]*$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(s3:\\/\\/[a-z0-9][a-z0-9.-]{1,61}[a-z0-9]\\/.+|https:\\/\\/([a-zA-Z0-9](?:[a-zA-Z0-9_-]{0,61}[a-zA-Z0-9])?\\.)+[a-zA-Z]{2,63}(?::[0-9]{1,5})?(?:[/?#][^\\s]*)?)$",
      "u",
    ),
  ),
);

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      message: Schema_String,
      serviceCode: Schema_String,
      resourceId: optionalKey(Schema_String),
      resourceType: optionalKey(Schema_String),
      quotaCode: optionalKey(Schema_String),
    }),
);

export type ServiceQuotaExceededException = {
  readonly message: typeof Schema_String.Type;
  readonly serviceCode: typeof Schema_String.Type;
  readonly resourceId?: typeof Schema_String.Type;
  readonly resourceType?: typeof Schema_String.Type;
  readonly quotaCode?: typeof Schema_String.Type;
};

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
  }),
);

export type AccessDeniedException = {
  readonly message: typeof Schema_String.Type;
};

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    resourceId: Schema_String,
    resourceType: Schema_String,
  }),
);

export type ConflictException = {
  readonly message: typeof Schema_String.Type;
  readonly resourceId: typeof Schema_String.Type;
  readonly resourceType: typeof Schema_String.Type;
};

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    retryAfterSeconds: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
  }),
);

export type ThrottlingException = {
  readonly message: typeof Schema_String.Type;
  readonly retryAfterSeconds?: typeof Schema_Number.Type;
};

export const InternalServerException = AccessDeniedException;

export type InternalServerException = {
  readonly message: typeof Schema_String.Type;
};

export const ResourceNotFoundException = ConflictException;

export type ResourceNotFoundException = {
  readonly message: typeof Schema_String.Type;
  readonly resourceId: typeof Schema_String.Type;
  readonly resourceType: typeof Schema_String.Type;
};

export const ListClustersRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nextToken: optionalKey(Schema_String),
    maxResults: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 10 }).check(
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

export type ListClustersRequest = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ClusterName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(3),
    isMaxCodePoints(40),
    schemaPattern.annotate({ identifier: "ClusterName" }),
  ),
);

export type ClusterName = typeof Schema_String.Type;

export const Size = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("SMALL"), Literal("MEDIUM"), Literal("LARGE")]).annotate({
    identifier: "Size",
  }),
);

export type Size = "SMALL" | "MEDIUM" | "LARGE";

export const SBClientToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(8),
    isMaxCodePoints(100).annotate({ identifier: "SBClientToken" }),
  ),
);

export type SBClientToken = typeof Schema_String.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("unknownOperation"),
    Literal("cannotParse"),
    Literal("fieldValidationFailed"),
    Literal("other"),
  ]).annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason =
  | "unknownOperation"
  | "cannotParse"
  | "fieldValidationFailed"
  | "other";

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = {
  readonly name: typeof Schema_String.Type;
  readonly message: typeof Schema_String.Type;
};

export const AmiId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_2.annotate({ identifier: "AmiId" })),
);

export type AmiId = typeof Schema_String.Type;

export const SecurityGroupId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_3.annotate({ identifier: "SecurityGroupId" }),
  ),
);

export type SecurityGroupId = typeof Schema_String.Type;

export const KeyPairName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255).annotate({ identifier: "KeyPairName" }),
  ),
);

export type KeyPairName = typeof Schema_String.Type;

export const ClusterIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_4.annotate({ identifier: "ClusterIdentifier" }),
  ),
);

export type ClusterIdentifier = typeof Schema_String.Type;

export const ComputeNodeGroupName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(3),
    isMaxCodePoints(25),
    schemaPattern.annotate({ identifier: "ComputeNodeGroupName" }),
  ),
);

export type ComputeNodeGroupName = typeof Schema_String.Type;

export const PurchaseOption = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ONDEMAND"),
    Literal("SPOT"),
    Literal("CAPACITY_BLOCK"),
    Literal("INTERRUPTIBLE_CAPACITY_RESERVATION"),
  ]).annotate({ identifier: "PurchaseOption" }),
);

export type PurchaseOption =
  | "ONDEMAND"
  | "SPOT"
  | "CAPACITY_BLOCK"
  | "INTERRUPTIBLE_CAPACITY_RESERVATION";

export const LaunchTemplateMode: Codec<LaunchTemplateMode> =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("CUSTOM"), Literal("MANAGED")]).annotate({
      identifier: "LaunchTemplateMode",
    }),
  );

export type LaunchTemplateMode = "CUSTOM" | "MANAGED";

export const CustomLaunchTemplate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String,
    version: Schema_String,
  }).annotate({ identifier: "CustomLaunchTemplate" }),
);

export type CustomLaunchTemplate = {
  readonly id: typeof Schema_String.Type;
  readonly version: typeof Schema_String.Type;
};

export const InstanceProfileArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_5.annotate({ identifier: "InstanceProfileArn" }),
  ),
);

export type InstanceProfileArn = typeof Schema_String.Type;

export const ScalingConfigurationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      minInstanceCount: Schema_Number.annotate({
        format: "int32",
        default: 0,
      }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
      maxInstanceCount: Schema_Number.annotate({
        format: "int32",
        default: 0,
      }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    }).annotate({ identifier: "ScalingConfigurationRequest" }),
);

export type ScalingConfigurationRequest = {
  readonly minInstanceCount: typeof Schema_Number.Type;
  readonly maxInstanceCount: typeof Schema_Number.Type;
};

export const InstanceConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    instanceType: optionalKey(Schema_String),
  }).annotate({ identifier: "InstanceConfig" }),
);

export type InstanceConfig = {
  readonly instanceType?: typeof Schema_String.Type;
};

export const QueueName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(3),
    isMaxCodePoints(25),
    schemaPattern.annotate({ identifier: "QueueName" }),
  ),
);

export type QueueName = typeof Schema_String.Type;

export const ComputeNodeGroupConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      computeNodeGroupId: optionalKey(Schema_String),
    }).annotate({ identifier: "ComputeNodeGroupConfiguration" }),
);

export type ComputeNodeGroupConfiguration = {
  readonly computeNodeGroupId?: typeof Schema_String.Type;
};

export const ComputeNodeGroupIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_6.annotate({ identifier: "ComputeNodeGroupIdentifier" }),
  ),
);

export type ComputeNodeGroupIdentifier = typeof Schema_String.Type;

export const QueueIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_6.annotate({ identifier: "QueueIdentifier" }),
  ),
);

export type QueueIdentifier = typeof Schema_String.Type;

export const Arn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1011),
    schemaPattern_7.annotate({ identifier: "Arn" }),
  ),
);

export type Arn = typeof Schema_String.Type;

export const BootstrapId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1000),
    schemaPattern_8.annotate({ identifier: "BootstrapId" }),
  ),
);

export type BootstrapId = typeof Schema_String.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof Schema_String.Type;

export const UpdateSchedulerRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    version: Schema_String,
  }).annotate({ identifier: "UpdateSchedulerRequest" }),
);

export type UpdateSchedulerRequest = {
  readonly version: typeof Schema_String.Type;
};

export const AmiIdOrEmpty = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_9.annotate({ identifier: "AmiIdOrEmpty" })),
);

export type AmiIdOrEmpty = typeof Schema_String.Type;

export const KeyPairNameOrEmpty = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMaxCodePoints(255).annotate({ identifier: "KeyPairNameOrEmpty" }),
  ),
);

export type KeyPairNameOrEmpty = typeof Schema_String.Type;

export const SchedulerType = /* @__PURE__ */ initializeSchema(() =>
  Literal("SLURM").annotate({ identifier: "SchedulerType" }),
);

export type SchedulerType = "SLURM";

export const SubnetId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_10.annotate({ identifier: "SubnetId" })),
);

export type SubnetId = typeof Schema_String.Type;

export const NetworkType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("IPV4"), Literal("IPV6")]).annotate({
    identifier: "NetworkType",
  }),
);

export type NetworkType = "IPV4" | "IPV6";

export const SlurmCustomSetting = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    parameterName: Schema_String,
    parameterValue: Schema_String,
  }).annotate({ identifier: "SlurmCustomSetting" }),
);

export type SlurmCustomSetting = {
  readonly parameterName: typeof Schema_String.Type;
  readonly parameterValue: typeof Schema_String.Type;
};

export const SlurmdbdCustomSetting = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    parameterName: Schema_String,
    parameterValue: Schema_String,
  }).annotate({ identifier: "SlurmdbdCustomSetting" }),
);

export type SlurmdbdCustomSetting = {
  readonly parameterName: typeof Schema_String.Type;
  readonly parameterValue: typeof Schema_String.Type;
};

export const CgroupCustomSetting = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    parameterName: Schema_String,
    parameterValue: Schema_String,
  }).annotate({ identifier: "CgroupCustomSetting" }),
);

export type CgroupCustomSetting = {
  readonly parameterName: typeof Schema_String.Type;
  readonly parameterValue: typeof Schema_String.Type;
};

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256).annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof Schema_String.Type;

export const ClusterStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CREATING"),
    Literal("ACTIVE"),
    Literal("UPDATING"),
    Literal("DELETING"),
    Literal("CREATE_FAILED"),
    Literal("DELETE_FAILED"),
    Literal("UPDATE_FAILED"),
    Literal("SUSPENDING"),
    Literal("SUSPENDED"),
    Literal("RESUMING"),
  ]).annotate({ identifier: "ClusterStatus" }),
);

export type ClusterStatus =
  | "CREATING"
  | "ACTIVE"
  | "UPDATING"
  | "DELETING"
  | "CREATE_FAILED"
  | "DELETE_FAILED"
  | "UPDATE_FAILED"
  | "SUSPENDING"
  | "SUSPENDED"
  | "RESUMING";

export const ErrorInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    code: optionalKey(Schema_String),
    message: optionalKey(Schema_String),
  }).annotate({ identifier: "ErrorInfo" }),
);

export type ErrorInfo = {
  readonly code?: typeof Schema_String.Type;
  readonly message?: typeof Schema_String.Type;
};

export const SpotAllocationStrategy = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("lowest-price"),
    Literal("capacity-optimized"),
    Literal("price-capacity-optimized"),
  ]).annotate({ identifier: "SpotAllocationStrategy" }),
);

export type SpotAllocationStrategy =
  | "lowest-price"
  | "capacity-optimized"
  | "price-capacity-optimized";

export const GresCustomSettingMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "GresCustomSettingMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type GresCustomSettingMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const ScriptCachingPolicy: Codec<ScriptCachingPolicy> =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("CACHE_ONCE"), Literal("REFRESH_ON_REBOOT")]).annotate({
      identifier: "ScriptCachingPolicy",
    }),
  );

export type ScriptCachingPolicy = "CACHE_ONCE" | "REFRESH_ON_REBOOT";

export const ComputeNodeGroupStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CREATING"),
    Literal("ACTIVE"),
    Literal("UPDATING"),
    Literal("DELETING"),
    Literal("CREATE_FAILED"),
    Literal("DELETE_FAILED"),
    Literal("UPDATE_FAILED"),
    Literal("DELETED"),
    Literal("SUSPENDING"),
    Literal("SUSPENDED"),
    Literal("RESUMING"),
  ]).annotate({ identifier: "ComputeNodeGroupStatus" }),
);

export type ComputeNodeGroupStatus =
  | "CREATING"
  | "ACTIVE"
  | "UPDATING"
  | "DELETING"
  | "CREATE_FAILED"
  | "DELETE_FAILED"
  | "UPDATE_FAILED"
  | "DELETED"
  | "SUSPENDING"
  | "SUSPENDED"
  | "RESUMING";

export const ScalingConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    minInstanceCount: Schema_Number.annotate({
      format: "int32",
      default: 0,
    }).check(
      isInt(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    maxInstanceCount: Schema_Number.annotate({
      format: "int32",
      default: 0,
    }).check(
      isInt(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  }).annotate({ identifier: "ScalingConfiguration" }),
);

export type ScalingConfiguration = {
  readonly minInstanceCount: typeof Schema_Number.Type;
  readonly maxInstanceCount: typeof Schema_Number.Type;
};

export const QueueStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CREATING"),
    Literal("ACTIVE"),
    Literal("UPDATING"),
    Literal("DELETING"),
    Literal("CREATE_FAILED"),
    Literal("DELETE_FAILED"),
    Literal("UPDATE_FAILED"),
    Literal("SUSPENDING"),
    Literal("SUSPENDED"),
    Literal("RESUMING"),
  ]).annotate({ identifier: "QueueStatus" }),
);

export type QueueStatus =
  | "CREATING"
  | "ACTIVE"
  | "UPDATING"
  | "DELETING"
  | "CREATE_FAILED"
  | "DELETE_FAILED"
  | "UPDATE_FAILED"
  | "SUSPENDING"
  | "SUSPENDED"
  | "RESUMING";

export const EndpointType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("SLURMCTLD"),
    Literal("SLURMDBD"),
    Literal("SLURMRESTD"),
  ]).annotate({ identifier: "EndpointType" }),
);

export type EndpointType = "SLURMCTLD" | "SLURMDBD" | "SLURMRESTD";

export const JobSubmitPluginType = /* @__PURE__ */ initializeSchema(() =>
  Literal("STARLARK").annotate({ identifier: "JobSubmitPluginType" }),
);

export type JobSubmitPluginType = "STARLARK";

export const JobSubmitScriptSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    scriptLocation: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
      schemaPattern_12,
    ),
    s3VersionId: optionalKey(Schema_String.check(isMaxCodePoints(1024))),
    checksum: optionalKey(
      Schema_String.check(
        isMinCodePoints(64),
        isMaxCodePoints(64),
        schemaPattern_13,
      ),
    ),
  }).annotate({ identifier: "JobSubmitScriptSource" }),
);

export type JobSubmitScriptSource = {
  readonly scriptLocation: typeof Schema_String.Type;
  readonly s3VersionId?: typeof Schema_String.Type;
  readonly checksum?: typeof Schema_String.Type;
};

export const AccountingMode = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("STANDARD"), Literal("NONE")]).annotate({
    identifier: "AccountingMode",
  }),
);

export type AccountingMode = "STANDARD" | "NONE";

export const SlurmRestMode = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("STANDARD"), Literal("NONE")]).annotate({
    identifier: "SlurmRestMode",
  }),
);

export type SlurmRestMode = "STANDARD" | "NONE";

export const SlurmAuthKey = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    secretArn: Schema_String,
    secretVersion: Schema_String,
  }).annotate({ identifier: "SlurmAuthKey" }),
);

export type SlurmAuthKey = {
  readonly secretArn: typeof Schema_String.Type;
  readonly secretVersion: typeof Schema_String.Type;
};

export const HealthMonitoringMode = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("NONE"), Literal("STANDARD")]).annotate({
    identifier: "HealthMonitoringMode",
  }),
);

export type HealthMonitoringMode = "NONE" | "STANDARD";

export const HealthMonitoringRepairAction = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("AUTO"),
      Literal("REPLACE"),
      Literal("ISOLATE"),
      Literal("NONE"),
    ]).annotate({ identifier: "HealthMonitoringRepairAction" }),
);

export type HealthMonitoringRepairAction =
  | "AUTO"
  | "REPLACE"
  | "ISOLATE"
  | "NONE";

export const JwtKey = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    secretArn: Schema_String,
    secretVersion: Schema_String,
  }).annotate({ identifier: "JwtKey" }),
);

export type JwtKey = {
  readonly secretArn: typeof Schema_String.Type;
  readonly secretVersion: typeof Schema_String.Type;
};

export const ScriptSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    scriptLocation: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
      schemaPattern_15,
    ),
    s3VersionId: optionalKey(Schema_String.check(isMaxCodePoints(1024))),
    checksum: optionalKey(
      Schema_String.check(
        isMinCodePoints(64),
        isMaxCodePoints(64),
        schemaPattern_13,
      ),
    ),
  }).annotate({ identifier: "ScriptSource" }),
);

export type ScriptSource = {
  readonly scriptLocation: typeof Schema_String.Type;
  readonly s3VersionId?: typeof Schema_String.Type;
  readonly checksum?: typeof Schema_String.Type;
};

export const NodeLifecycleScriptArgument = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMaxCodePoints(256).annotate({
        identifier: "NodeLifecycleScriptArgument",
      }),
    ),
);

export type NodeLifecycleScriptArgument = typeof Schema_String.Type;

export const OnError: Codec<OnError> = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("TERMINATE"),
    Literal("STOP_SEQUENCE"),
    Literal("CONTINUE"),
  ]).annotate({ identifier: "OnError" }),
);

export type OnError = "TERMINATE" | "STOP_SEQUENCE" | "CONTINUE";

export const ExecutionPolicy: Codec<ExecutionPolicy> =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("FIRST_BOOT_ONLY"), Literal("EVERY_BOOT")]).annotate({
      identifier: "ExecutionPolicy",
    }),
  );

export type ExecutionPolicy = "FIRST_BOOT_ONLY" | "EVERY_BOOT";

export const DeepHealthCheckOnStartProfile = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("NONE"),
      Literal("QUICK"),
      Literal("MEDIUM"),
      Literal("LONG"),
    ]).annotate({ identifier: "DeepHealthCheckOnStartProfile" }),
);

export type DeepHealthCheckOnStartProfile =
  | "NONE"
  | "QUICK"
  | "MEDIUM"
  | "LONG";

export const DeepHealthCheckOnStartRepairAction =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("AUTO"),
      Literal("REPLACE"),
      Literal("ISOLATE"),
      Literal("NONE"),
    ]).annotate({ identifier: "DeepHealthCheckOnStartRepairAction" }),
  );

export type DeepHealthCheckOnStartRepairAction =
  | "AUTO"
  | "REPLACE"
  | "ISOLATE"
  | "NONE";

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    reason: ValidationExceptionReason,
    fieldList: optionalKey(Schema_Array(ValidationExceptionField)),
  }),
);

export type ValidationException = {
  readonly message: typeof Schema_String.Type;
  readonly reason: ValidationExceptionReason;
  readonly fieldList?: ReadonlyArray<ValidationExceptionField>;
};

export const DeleteClusterRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clusterIdentifier: ClusterIdentifier,
    clientToken: optionalKey(SBClientToken),
  }),
);

export type DeleteClusterRequest = {
  readonly clusterIdentifier: ClusterIdentifier;
  readonly clientToken?: SBClientToken;
};

export const GetClusterRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clusterIdentifier: ClusterIdentifier,
  }),
);

export type GetClusterRequest = {
  readonly clusterIdentifier: ClusterIdentifier;
};

export const ListComputeNodeGroupsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      clusterIdentifier: ClusterIdentifier,
      nextToken: optionalKey(Schema_String),
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 10 }).check(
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

export type ListComputeNodeGroupsRequest = {
  readonly clusterIdentifier: ClusterIdentifier;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListQueuesRequest = ListComputeNodeGroupsRequest;

export type ListQueuesRequest = {
  readonly clusterIdentifier: ClusterIdentifier;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const DeleteComputeNodeGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      clusterIdentifier: ClusterIdentifier,
      computeNodeGroupIdentifier: ComputeNodeGroupIdentifier,
      clientToken: optionalKey(SBClientToken),
    }),
);

export type DeleteComputeNodeGroupRequest = {
  readonly clusterIdentifier: ClusterIdentifier;
  readonly computeNodeGroupIdentifier: ComputeNodeGroupIdentifier;
  readonly clientToken?: SBClientToken;
};

export const GetComputeNodeGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clusterIdentifier: ClusterIdentifier,
    computeNodeGroupIdentifier: ComputeNodeGroupIdentifier,
  }),
);

export type GetComputeNodeGroupRequest = {
  readonly clusterIdentifier: ClusterIdentifier;
  readonly computeNodeGroupIdentifier: ComputeNodeGroupIdentifier;
};

export const DeleteQueueRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clusterIdentifier: ClusterIdentifier,
    queueIdentifier: QueueIdentifier,
    clientToken: optionalKey(SBClientToken),
  }),
);

export type DeleteQueueRequest = {
  readonly clusterIdentifier: ClusterIdentifier;
  readonly queueIdentifier: QueueIdentifier;
  readonly clientToken?: SBClientToken;
};

export const GetQueueRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clusterIdentifier: ClusterIdentifier,
    queueIdentifier: QueueIdentifier,
  }),
);

export type GetQueueRequest = {
  readonly clusterIdentifier: ClusterIdentifier;
  readonly queueIdentifier: QueueIdentifier;
};

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Arn,
  }),
);

export type ListTagsForResourceRequest = {
  readonly resourceArn: Arn;
};

export const RegisterComputeNodeGroupInstanceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      clusterIdentifier: ClusterIdentifier,
      bootstrapId: BootstrapId,
    }),
  );

export type RegisterComputeNodeGroupInstanceRequest = {
  readonly clusterIdentifier: ClusterIdentifier;
  readonly bootstrapId: BootstrapId;
};

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Arn,
    tagKeys: Schema_Array(TagKey).check(isMinLength(1), isMaxLength(200)),
  }),
);

export type UntagResourceRequest = {
  readonly resourceArn: Arn;
  readonly tagKeys: ReadonlyArray<TagKey>;
};

export const SchedulerRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: SchedulerType,
    version: Schema_String,
  }).annotate({ identifier: "SchedulerRequest" }),
);

export type SchedulerRequest = {
  readonly type: SchedulerType;
  readonly version: typeof Schema_String.Type;
};

export const Scheduler = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: SchedulerType,
    version: Schema_String,
  }).annotate({ identifier: "Scheduler" }),
);

export type Scheduler = {
  readonly type: SchedulerType;
  readonly version: typeof Schema_String.Type;
};

export const NetworkingRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    subnetIds: optionalKey(Schema_Array(SubnetId).check(isMinLength(1))),
    securityGroupIds: optionalKey(Schema_Array(SecurityGroupId)),
    networkType: optionalKey(NetworkType),
  }).annotate({ identifier: "NetworkingRequest" }),
);

export type NetworkingRequest = {
  readonly subnetIds?: ReadonlyArray<SubnetId>;
  readonly securityGroupIds?: ReadonlyArray<SecurityGroupId>;
  readonly networkType?: NetworkType;
};

export const Networking = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    subnetIds: optionalKey(Schema_Array(SubnetId).check(isMinLength(1))),
    securityGroupIds: optionalKey(Schema_Array(SecurityGroupId)),
    networkType: optionalKey(NetworkType),
  }).annotate({ identifier: "Networking" }),
);

export type Networking = {
  readonly subnetIds?: ReadonlyArray<SubnetId>;
  readonly securityGroupIds?: ReadonlyArray<SecurityGroupId>;
  readonly networkType?: NetworkType;
};

export const QueueSlurmConfigurationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      slurmCustomSettings: optionalKey(Schema_Array(SlurmCustomSetting)),
    }).annotate({ identifier: "QueueSlurmConfigurationRequest" }),
);

export type QueueSlurmConfigurationRequest = {
  readonly slurmCustomSettings?: ReadonlyArray<SlurmCustomSetting>;
};

export const UpdateQueueSlurmConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      slurmCustomSettings: optionalKey(Schema_Array(SlurmCustomSetting)),
    }).annotate({ identifier: "UpdateQueueSlurmConfigurationRequest" }),
  );

export type UpdateQueueSlurmConfigurationRequest = {
  readonly slurmCustomSettings?: ReadonlyArray<SlurmCustomSetting>;
};

export const QueueSlurmConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    slurmCustomSettings: optionalKey(Schema_Array(SlurmCustomSetting)),
  }).annotate({ identifier: "QueueSlurmConfiguration" }),
);

export type QueueSlurmConfiguration = {
  readonly slurmCustomSettings?: ReadonlyArray<SlurmCustomSetting>;
};

export const RequestTagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, TagValue).check(
    isMinProperties(1).annotate({ expected: "a value with at least 1 entry" }),
    isMaxProperties(200).annotate({
      expected: "a value with at most 200 entries",
    }),
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ).annotate({
      identifier: "RequestTagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type RequestTagMap = Readonly<
  Record<typeof Schema_String.Type, TagValue>
>;

export const ResponseTagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, TagValue).check(
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ).annotate({
      identifier: "ResponseTagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ResponseTagMap = Readonly<
  Record<typeof Schema_String.Type, TagValue>
>;

export const ClusterSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String,
    id: Schema_String,
    arn: Schema_String,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    modifiedAt: Schema_String.annotate({ format: "date-time" }),
    status: ClusterStatus,
  }).annotate({ identifier: "ClusterSummary" }),
);

export type ClusterSummary = {
  readonly name: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly modifiedAt: typeof Schema_String.Type;
  readonly status: ClusterStatus;
};

export const SpotOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    allocationStrategy: optionalKey(SpotAllocationStrategy),
  }).annotate({ identifier: "SpotOptions" }),
);

export type SpotOptions = {
  readonly allocationStrategy?: SpotAllocationStrategy;
};

export const ComputeNodeGroupSlurmConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      scaleDownIdleTimeInSeconds: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(-1).annotate({
            expected: "a value greater than or equal to -1",
          }),
          isLessThanOrEqualTo(10000000).annotate({
            expected: "a value less than or equal to 10000000",
          }),
        ),
      ),
      slurmCustomSettings: optionalKey(Schema_Array(SlurmCustomSetting)),
      gresCustomSettings: optionalKey(Schema_Array(GresCustomSettingMap)),
    }).annotate({ identifier: "ComputeNodeGroupSlurmConfigurationRequest" }),
  );

export type ComputeNodeGroupSlurmConfigurationRequest = {
  readonly scaleDownIdleTimeInSeconds?: typeof Schema_Number.Type;
  readonly slurmCustomSettings?: ReadonlyArray<SlurmCustomSetting>;
  readonly gresCustomSettings?: ReadonlyArray<GresCustomSettingMap>;
};

export const UpdateComputeNodeGroupSlurmConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      scaleDownIdleTimeInSeconds: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(-1).annotate({
            expected: "a value greater than or equal to -1",
          }),
          isLessThanOrEqualTo(10000000).annotate({
            expected: "a value less than or equal to 10000000",
          }),
        ),
      ),
      slurmCustomSettings: optionalKey(Schema_Array(SlurmCustomSetting)),
      gresCustomSettings: optionalKey(Schema_Array(GresCustomSettingMap)),
    }).annotate({
      identifier: "UpdateComputeNodeGroupSlurmConfigurationRequest",
    }),
  );

export type UpdateComputeNodeGroupSlurmConfigurationRequest = {
  readonly scaleDownIdleTimeInSeconds?: typeof Schema_Number.Type;
  readonly slurmCustomSettings?: ReadonlyArray<SlurmCustomSetting>;
  readonly gresCustomSettings?: ReadonlyArray<GresCustomSettingMap>;
};

export const ComputeNodeGroupSlurmConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      scaleDownIdleTimeInSeconds: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(-1).annotate({
            expected: "a value greater than or equal to -1",
          }),
          isLessThanOrEqualTo(10000000).annotate({
            expected: "a value less than or equal to 10000000",
          }),
        ),
      ),
      slurmCustomSettings: optionalKey(Schema_Array(SlurmCustomSetting)),
      gresCustomSettings: optionalKey(Schema_Array(GresCustomSettingMap)),
    }).annotate({ identifier: "ComputeNodeGroupSlurmConfiguration" }),
  );

export type ComputeNodeGroupSlurmConfiguration = {
  readonly scaleDownIdleTimeInSeconds?: typeof Schema_Number.Type;
  readonly slurmCustomSettings?: ReadonlyArray<SlurmCustomSetting>;
  readonly gresCustomSettings?: ReadonlyArray<GresCustomSettingMap>;
};

export const ComputeNodeGroupSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: ComputeNodeGroupName,
    id: Schema_String,
    arn: Schema_String,
    clusterId: Schema_String,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    modifiedAt: Schema_String.annotate({ format: "date-time" }),
    status: ComputeNodeGroupStatus,
  }).annotate({ identifier: "ComputeNodeGroupSummary" }),
);

export type ComputeNodeGroupSummary = {
  readonly name: ComputeNodeGroupName;
  readonly id: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly clusterId: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly modifiedAt: typeof Schema_String.Type;
  readonly status: ComputeNodeGroupStatus;
};

export const QueueSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: QueueName,
    id: Schema_String,
    arn: Schema_String,
    clusterId: Schema_String,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    modifiedAt: Schema_String.annotate({ format: "date-time" }),
    status: QueueStatus,
  }).annotate({ identifier: "QueueSummary" }),
);

export type QueueSummary = {
  readonly name: QueueName;
  readonly id: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly clusterId: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly modifiedAt: typeof Schema_String.Type;
  readonly status: QueueStatus;
};

export const Endpoint = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: EndpointType,
    privateIpAddress: Schema_String,
    publicIpAddress: optionalKey(Schema_String),
    ipv6Address: optionalKey(Schema_String),
    port: Schema_String,
  }).annotate({ identifier: "Endpoint" }),
);

export type Endpoint = {
  readonly type: EndpointType;
  readonly privateIpAddress: typeof Schema_String.Type;
  readonly publicIpAddress?: typeof Schema_String.Type;
  readonly ipv6Address?: typeof Schema_String.Type;
  readonly port: typeof Schema_String.Type;
};

export const JobSubmitPlugin = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_11,
    ),
    type: JobSubmitPluginType,
    scriptSource: JobSubmitScriptSource,
  }).annotate({ identifier: "JobSubmitPlugin" }),
);

export type JobSubmitPlugin = {
  readonly name: typeof Schema_String.Type;
  readonly type: JobSubmitPluginType;
  readonly scriptSource: JobSubmitScriptSource;
};

export const AccountingRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    defaultPurgeTimeInDays: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(-1).annotate({
          expected: "a value greater than or equal to -1",
        }),
        isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
    ),
    mode: AccountingMode,
  }).annotate({ identifier: "AccountingRequest" }),
);

export type AccountingRequest = {
  readonly defaultPurgeTimeInDays?: typeof Schema_Number.Type;
  readonly mode: AccountingMode;
};

export const UpdateAccountingRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    defaultPurgeTimeInDays: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(-1).annotate({
          expected: "a value greater than or equal to -1",
        }),
        isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
    ),
    mode: optionalKey(AccountingMode),
  }).annotate({ identifier: "UpdateAccountingRequest" }),
);

export type UpdateAccountingRequest = {
  readonly defaultPurgeTimeInDays?: typeof Schema_Number.Type;
  readonly mode?: AccountingMode;
};

export const Accounting = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    defaultPurgeTimeInDays: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(-1).annotate({
          expected: "a value greater than or equal to -1",
        }),
        isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
    ),
    mode: AccountingMode,
  }).annotate({ identifier: "Accounting" }),
);

export type Accounting = {
  readonly defaultPurgeTimeInDays?: typeof Schema_Number.Type;
  readonly mode: AccountingMode;
};

export const SlurmRestRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    mode: SlurmRestMode,
  }).annotate({ identifier: "SlurmRestRequest" }),
);

export type SlurmRestRequest = {
  readonly mode: SlurmRestMode;
};

export const UpdateSlurmRestRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    mode: optionalKey(SlurmRestMode),
  }).annotate({ identifier: "UpdateSlurmRestRequest" }),
);

export type UpdateSlurmRestRequest = {
  readonly mode?: SlurmRestMode;
};

export const SlurmRest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    mode: SlurmRestMode,
  }).annotate({ identifier: "SlurmRest" }),
);

export type SlurmRest = {
  readonly mode: SlurmRestMode;
};

export const HealthMonitoring = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    mode: optionalKey(HealthMonitoringMode),
    repairAction: optionalKey(HealthMonitoringRepairAction),
  }).annotate({ identifier: "HealthMonitoring" }),
);

export type HealthMonitoring = {
  readonly mode?: HealthMonitoringMode;
  readonly repairAction?: HealthMonitoringRepairAction;
};

export const JwtAuth = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    jwtKey: optionalKey(JwtKey),
  }).annotate({ identifier: "JwtAuth" }),
);

export type JwtAuth = {
  readonly jwtKey?: JwtKey;
};

export const NodeLifecycleScript = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_14,
    ),
    scriptSource: ScriptSource,
    arguments: optionalKey(
      Schema_Array(NodeLifecycleScriptArgument).check(isMaxLength(20)),
    ),
    onError: optionalKey(
      suspend((): Codec<OnError> => OnError).annotate({ default: "TERMINATE" }),
    ),
    executionPolicy: optionalKey(
      suspend((): Codec<ExecutionPolicy> => ExecutionPolicy).annotate({
        default: "FIRST_BOOT_ONLY",
      }),
    ),
  }).annotate({ identifier: "NodeLifecycleScript" }),
);

export type NodeLifecycleScript = {
  readonly name: typeof Schema_String.Type;
  readonly scriptSource: ScriptSource;
  readonly arguments?: ReadonlyArray<NodeLifecycleScriptArgument>;
  readonly onError?: OnError;
  readonly executionPolicy?: ExecutionPolicy;
};

export const DeepHealthCheckOnStart = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    profile: optionalKey(DeepHealthCheckOnStartProfile),
    repairAction: optionalKey(DeepHealthCheckOnStartRepairAction),
  }).annotate({ identifier: "DeepHealthCheckOnStart" }),
);

export type DeepHealthCheckOnStart = {
  readonly profile?: DeepHealthCheckOnStartProfile;
  readonly repairAction?: DeepHealthCheckOnStartRepairAction;
};

export const UpdateQueueRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clusterIdentifier: ClusterIdentifier,
    queueIdentifier: QueueIdentifier,
    computeNodeGroupConfigurations: optionalKey(
      Schema_Array(ComputeNodeGroupConfiguration),
    ),
    slurmConfiguration: optionalKey(UpdateQueueSlurmConfigurationRequest),
    clientToken: optionalKey(SBClientToken),
  }),
);

export type UpdateQueueRequest = {
  readonly clusterIdentifier: ClusterIdentifier;
  readonly queueIdentifier: QueueIdentifier;
  readonly computeNodeGroupConfigurations?: ReadonlyArray<ComputeNodeGroupConfiguration>;
  readonly slurmConfiguration?: UpdateQueueSlurmConfigurationRequest;
  readonly clientToken?: SBClientToken;
};

export const Queue = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: QueueName,
    id: Schema_String,
    arn: Schema_String,
    clusterId: Schema_String,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    modifiedAt: Schema_String.annotate({ format: "date-time" }),
    status: QueueStatus,
    computeNodeGroupConfigurations: Schema_Array(ComputeNodeGroupConfiguration),
    slurmConfiguration: optionalKey(QueueSlurmConfiguration),
    errorInfo: optionalKey(Schema_Array(ErrorInfo)),
  }).annotate({ identifier: "Queue" }),
);

export type Queue = {
  readonly name: QueueName;
  readonly id: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly clusterId: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly modifiedAt: typeof Schema_String.Type;
  readonly status: QueueStatus;
  readonly computeNodeGroupConfigurations: ReadonlyArray<ComputeNodeGroupConfiguration>;
  readonly slurmConfiguration?: QueueSlurmConfiguration;
  readonly errorInfo?: ReadonlyArray<ErrorInfo>;
};

export const CreateQueueRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clusterIdentifier: ClusterIdentifier,
    queueName: QueueName,
    computeNodeGroupConfigurations: optionalKey(
      Schema_Array(ComputeNodeGroupConfiguration),
    ),
    slurmConfiguration: optionalKey(QueueSlurmConfigurationRequest),
    clientToken: optionalKey(SBClientToken),
    tags: optionalKey(RequestTagMap),
  }),
);

export type CreateQueueRequest = {
  readonly clusterIdentifier: ClusterIdentifier;
  readonly queueName: QueueName;
  readonly computeNodeGroupConfigurations?: ReadonlyArray<ComputeNodeGroupConfiguration>;
  readonly slurmConfiguration?: QueueSlurmConfigurationRequest;
  readonly clientToken?: SBClientToken;
  readonly tags?: RequestTagMap;
};

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Arn,
    tags: RequestTagMap,
  }),
);

export type TagResourceRequest = {
  readonly resourceArn: Arn;
  readonly tags: RequestTagMap;
};

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      tags: optionalKey(ResponseTagMap),
    }),
);

export type ListTagsForResourceResponse = {
  readonly tags?: ResponseTagMap;
};

export const ListClustersResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clusters: Schema_Array(ClusterSummary),
    nextToken: optionalKey(Schema_String),
  }),
);

export type ListClustersResponse = {
  readonly clusters: ReadonlyArray<ClusterSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListComputeNodeGroupsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      computeNodeGroups: Schema_Array(ComputeNodeGroupSummary),
      nextToken: optionalKey(Schema_String),
    }),
);

export type ListComputeNodeGroupsResponse = {
  readonly computeNodeGroups: ReadonlyArray<ComputeNodeGroupSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListQueuesResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    queues: Schema_Array(QueueSummary),
    nextToken: optionalKey(Schema_String),
  }),
);

export type ListQueuesResponse = {
  readonly queues: ReadonlyArray<QueueSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ClusterSlurmConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      scaleDownIdleTimeInSeconds: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(10000000).annotate({
            expected: "a value less than or equal to 10000000",
          }),
        ),
      ),
      slurmCustomSettings: optionalKey(Schema_Array(SlurmCustomSetting)),
      slurmdbdCustomSettings: optionalKey(Schema_Array(SlurmdbdCustomSetting)),
      cgroupCustomSettings: optionalKey(Schema_Array(CgroupCustomSetting)),
      jobSubmitPlugins: optionalKey(
        Schema_Array(JobSubmitPlugin).check(isMinLength(0), isMaxLength(1)),
      ),
      accounting: optionalKey(AccountingRequest),
      slurmRest: optionalKey(SlurmRestRequest),
    }).annotate({ identifier: "ClusterSlurmConfigurationRequest" }),
  );

export type ClusterSlurmConfigurationRequest = {
  readonly scaleDownIdleTimeInSeconds?: typeof Schema_Number.Type;
  readonly slurmCustomSettings?: ReadonlyArray<SlurmCustomSetting>;
  readonly slurmdbdCustomSettings?: ReadonlyArray<SlurmdbdCustomSetting>;
  readonly cgroupCustomSettings?: ReadonlyArray<CgroupCustomSetting>;
  readonly jobSubmitPlugins?: ReadonlyArray<JobSubmitPlugin>;
  readonly accounting?: AccountingRequest;
  readonly slurmRest?: SlurmRestRequest;
};

export const UpdateClusterSlurmConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      scaleDownIdleTimeInSeconds: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(10000000).annotate({
            expected: "a value less than or equal to 10000000",
          }),
        ),
      ),
      slurmCustomSettings: optionalKey(Schema_Array(SlurmCustomSetting)),
      slurmdbdCustomSettings: optionalKey(Schema_Array(SlurmdbdCustomSetting)),
      cgroupCustomSettings: optionalKey(Schema_Array(CgroupCustomSetting)),
      jobSubmitPlugins: optionalKey(
        Schema_Array(JobSubmitPlugin).check(isMinLength(0), isMaxLength(1)),
      ),
      accounting: optionalKey(UpdateAccountingRequest),
      slurmRest: optionalKey(UpdateSlurmRestRequest),
    }).annotate({ identifier: "UpdateClusterSlurmConfigurationRequest" }),
  );

export type UpdateClusterSlurmConfigurationRequest = {
  readonly scaleDownIdleTimeInSeconds?: typeof Schema_Number.Type;
  readonly slurmCustomSettings?: ReadonlyArray<SlurmCustomSetting>;
  readonly slurmdbdCustomSettings?: ReadonlyArray<SlurmdbdCustomSetting>;
  readonly cgroupCustomSettings?: ReadonlyArray<CgroupCustomSetting>;
  readonly jobSubmitPlugins?: ReadonlyArray<JobSubmitPlugin>;
  readonly accounting?: UpdateAccountingRequest;
  readonly slurmRest?: UpdateSlurmRestRequest;
};

export const ClusterSlurmConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    scaleDownIdleTimeInSeconds: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(10000000).annotate({
          expected: "a value less than or equal to 10000000",
        }),
      ),
    ),
    slurmCustomSettings: optionalKey(Schema_Array(SlurmCustomSetting)),
    slurmdbdCustomSettings: optionalKey(Schema_Array(SlurmdbdCustomSetting)),
    cgroupCustomSettings: optionalKey(Schema_Array(CgroupCustomSetting)),
    jobSubmitPlugins: optionalKey(
      Schema_Array(JobSubmitPlugin).check(isMinLength(0), isMaxLength(1)),
    ),
    authKey: optionalKey(SlurmAuthKey),
    jwtAuth: optionalKey(JwtAuth),
    accounting: optionalKey(Accounting),
    slurmRest: optionalKey(SlurmRest),
  }).annotate({ identifier: "ClusterSlurmConfiguration" }),
);

export type ClusterSlurmConfiguration = {
  readonly scaleDownIdleTimeInSeconds?: typeof Schema_Number.Type;
  readonly slurmCustomSettings?: ReadonlyArray<SlurmCustomSetting>;
  readonly slurmdbdCustomSettings?: ReadonlyArray<SlurmdbdCustomSetting>;
  readonly cgroupCustomSettings?: ReadonlyArray<CgroupCustomSetting>;
  readonly jobSubmitPlugins?: ReadonlyArray<JobSubmitPlugin>;
  readonly authKey?: SlurmAuthKey;
  readonly jwtAuth?: JwtAuth;
  readonly accounting?: Accounting;
  readonly slurmRest?: SlurmRest;
};

export const NodeLifecycleStages = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nodeBootstrapped: optionalKey(
      Schema_Array(NodeLifecycleScript).check(isMinLength(1), isMaxLength(20)),
    ),
    nodeReady: optionalKey(
      Schema_Array(NodeLifecycleScript).check(isMinLength(1), isMaxLength(20)),
    ),
  }).annotate({ identifier: "NodeLifecycleStages" }),
);

export type NodeLifecycleStages = {
  readonly nodeBootstrapped?: ReadonlyArray<NodeLifecycleScript>;
  readonly nodeReady?: ReadonlyArray<NodeLifecycleScript>;
};

export const DeepHealthChecks = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    onStart: optionalKey(DeepHealthCheckOnStart),
  }).annotate({ identifier: "DeepHealthChecks" }),
);

export type DeepHealthChecks = {
  readonly onStart?: DeepHealthCheckOnStart;
};

export const CreateQueueResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    queue: optionalKey(Queue),
  }),
);

export type CreateQueueResponse = {
  readonly queue?: Queue;
};

export const GetQueueResponse = CreateQueueResponse;

export type GetQueueResponse = {
  readonly queue?: Queue;
};

export const UpdateQueueResponse = CreateQueueResponse;

export type UpdateQueueResponse = {
  readonly queue?: Queue;
};

export const CreateClusterRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clusterName: ClusterName,
    scheduler: SchedulerRequest,
    size: Size,
    networking: NetworkingRequest,
    slurmConfiguration: optionalKey(ClusterSlurmConfigurationRequest),
    clientToken: optionalKey(SBClientToken),
    tags: optionalKey(RequestTagMap),
  }),
);

export type CreateClusterRequest = {
  readonly clusterName: ClusterName;
  readonly scheduler: SchedulerRequest;
  readonly size: Size;
  readonly networking: NetworkingRequest;
  readonly slurmConfiguration?: ClusterSlurmConfigurationRequest;
  readonly clientToken?: SBClientToken;
  readonly tags?: RequestTagMap;
};

export const UpdateClusterRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clusterIdentifier: ClusterIdentifier,
    clientToken: optionalKey(SBClientToken),
    slurmConfiguration: optionalKey(UpdateClusterSlurmConfigurationRequest),
    scheduler: optionalKey(UpdateSchedulerRequest),
  }),
);

export type UpdateClusterRequest = {
  readonly clusterIdentifier: ClusterIdentifier;
  readonly clientToken?: SBClientToken;
  readonly slurmConfiguration?: UpdateClusterSlurmConfigurationRequest;
  readonly scheduler?: UpdateSchedulerRequest;
};

export const Cluster = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String,
    id: Schema_String,
    arn: Schema_String,
    status: ClusterStatus,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    modifiedAt: Schema_String.annotate({ format: "date-time" }),
    scheduler: Scheduler,
    size: Size,
    slurmConfiguration: optionalKey(ClusterSlurmConfiguration),
    networking: Networking,
    endpoints: optionalKey(Schema_Array(Endpoint)),
    errorInfo: optionalKey(Schema_Array(ErrorInfo)),
  }).annotate({ identifier: "Cluster" }),
);

export type Cluster = {
  readonly name: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly status: ClusterStatus;
  readonly createdAt: typeof Schema_String.Type;
  readonly modifiedAt: typeof Schema_String.Type;
  readonly scheduler: Scheduler;
  readonly size: Size;
  readonly slurmConfiguration?: ClusterSlurmConfiguration;
  readonly networking: Networking;
  readonly endpoints?: ReadonlyArray<Endpoint>;
  readonly errorInfo?: ReadonlyArray<ErrorInfo>;
};

export const NodeLifecycleActionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      stages: NodeLifecycleStages,
      scriptCachingPolicy: optionalKey(
        suspend((): Codec<ScriptCachingPolicy> => ScriptCachingPolicy).annotate(
          { default: "CACHE_ONCE" },
        ),
      ),
    }).annotate({ identifier: "NodeLifecycleActionsRequest" }),
);

export type NodeLifecycleActionsRequest = {
  readonly stages: NodeLifecycleStages;
  readonly scriptCachingPolicy?: ScriptCachingPolicy;
};

export const NodeLifecycleActions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    stages: NodeLifecycleStages,
    scriptCachingPolicy: optionalKey(
      suspend((): Codec<ScriptCachingPolicy> => ScriptCachingPolicy).annotate({
        default: "CACHE_ONCE",
      }),
    ),
  }).annotate({ identifier: "NodeLifecycleActions" }),
);

export type NodeLifecycleActions = {
  readonly stages: NodeLifecycleStages;
  readonly scriptCachingPolicy?: ScriptCachingPolicy;
};

export const UpdateNodeLifecycleActionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      stages: NodeLifecycleStages,
      scriptCachingPolicy: optionalKey(
        suspend((): Codec<ScriptCachingPolicy> => ScriptCachingPolicy).annotate(
          { default: "CACHE_ONCE" },
        ),
      ),
    }).annotate({ identifier: "UpdateNodeLifecycleActionsRequest" }),
  );

export type UpdateNodeLifecycleActionsRequest = {
  readonly stages: NodeLifecycleStages;
  readonly scriptCachingPolicy?: ScriptCachingPolicy;
};

export const InstanceHealthChecksRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      healthMonitoring: optionalKey(HealthMonitoring),
      deepHealthChecks: optionalKey(DeepHealthChecks),
    }).annotate({ identifier: "InstanceHealthChecksRequest" }),
);

export type InstanceHealthChecksRequest = {
  readonly healthMonitoring?: HealthMonitoring;
  readonly deepHealthChecks?: DeepHealthChecks;
};

export const InstanceHealthChecks = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    healthMonitoring: optionalKey(HealthMonitoring),
    deepHealthChecks: optionalKey(DeepHealthChecks),
  }).annotate({ identifier: "InstanceHealthChecks" }),
);

export type InstanceHealthChecks = {
  readonly healthMonitoring?: HealthMonitoring;
  readonly deepHealthChecks?: DeepHealthChecks;
};

export const UpdateInstanceHealthChecksRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      healthMonitoring: optionalKey(HealthMonitoring),
      deepHealthChecks: optionalKey(DeepHealthChecks),
    }).annotate({ identifier: "UpdateInstanceHealthChecksRequest" }),
  );

export type UpdateInstanceHealthChecksRequest = {
  readonly healthMonitoring?: HealthMonitoring;
  readonly deepHealthChecks?: DeepHealthChecks;
};

export const CreateClusterResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cluster: optionalKey(Cluster),
  }),
);

export type CreateClusterResponse = {
  readonly cluster?: Cluster;
};

export const GetClusterResponse = CreateClusterResponse;

export type GetClusterResponse = {
  readonly cluster?: Cluster;
};

export const UpdateClusterResponse = CreateClusterResponse;

export type UpdateClusterResponse = {
  readonly cluster?: Cluster;
};

export const CreateComputeNodeGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      amiId: optionalKey(AmiId),
      securityGroupIds: optionalKey(Schema_Array(SecurityGroupId)),
      sshKeyName: optionalKey(KeyPairName),
      clusterIdentifier: ClusterIdentifier,
      computeNodeGroupName: ComputeNodeGroupName,
      subnetIds: Schema_Array(Schema_String),
      purchaseOption: optionalKey(PurchaseOption),
      launchTemplateMode: optionalKey(
        suspend((): Codec<LaunchTemplateMode> => LaunchTemplateMode).annotate({
          default: "CUSTOM",
        }),
      ),
      customLaunchTemplate: optionalKey(CustomLaunchTemplate),
      iamInstanceProfileArn: InstanceProfileArn,
      scalingConfiguration: ScalingConfigurationRequest,
      instanceConfigs: Schema_Array(InstanceConfig),
      spotOptions: optionalKey(SpotOptions),
      slurmConfiguration: optionalKey(
        ComputeNodeGroupSlurmConfigurationRequest,
      ),
      nodeLifecycleActions: optionalKey(NodeLifecycleActionsRequest),
      instanceHealthChecks: optionalKey(InstanceHealthChecksRequest),
      clientToken: optionalKey(SBClientToken),
      tags: optionalKey(RequestTagMap),
    }),
);

export type CreateComputeNodeGroupRequest = {
  readonly amiId?: AmiId;
  readonly securityGroupIds?: ReadonlyArray<SecurityGroupId>;
  readonly sshKeyName?: KeyPairName;
  readonly clusterIdentifier: ClusterIdentifier;
  readonly computeNodeGroupName: ComputeNodeGroupName;
  readonly subnetIds: ReadonlyArray<typeof Schema_String.Type>;
  readonly purchaseOption?: PurchaseOption;
  readonly launchTemplateMode?: LaunchTemplateMode;
  readonly customLaunchTemplate?: CustomLaunchTemplate;
  readonly iamInstanceProfileArn: InstanceProfileArn;
  readonly scalingConfiguration: ScalingConfigurationRequest;
  readonly instanceConfigs: ReadonlyArray<InstanceConfig>;
  readonly spotOptions?: SpotOptions;
  readonly slurmConfiguration?: ComputeNodeGroupSlurmConfigurationRequest;
  readonly nodeLifecycleActions?: NodeLifecycleActionsRequest;
  readonly instanceHealthChecks?: InstanceHealthChecksRequest;
  readonly clientToken?: SBClientToken;
  readonly tags?: RequestTagMap;
};

export const RegisterComputeNodeGroupInstanceResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nodeID: Schema_String,
      sharedSecret: Schema_String.annotate({ format: "password" }),
      endpoints: Schema_Array(Endpoint),
      clusterName: optionalKey(Schema_String),
      computeNodeGroupId: optionalKey(Schema_String),
      computeNodeGroupName: optionalKey(Schema_String),
      nodeLifecycleActions: optionalKey(NodeLifecycleActions),
      schedulerVersion: optionalKey(Schema_String),
      instanceHealthChecks: optionalKey(InstanceHealthChecks),
    }),
  );

export type RegisterComputeNodeGroupInstanceResponse = {
  readonly nodeID: typeof Schema_String.Type;
  readonly sharedSecret: typeof Schema_String.Type;
  readonly endpoints: ReadonlyArray<Endpoint>;
  readonly clusterName?: typeof Schema_String.Type;
  readonly computeNodeGroupId?: typeof Schema_String.Type;
  readonly computeNodeGroupName?: typeof Schema_String.Type;
  readonly nodeLifecycleActions?: NodeLifecycleActions;
  readonly schedulerVersion?: typeof Schema_String.Type;
  readonly instanceHealthChecks?: InstanceHealthChecks;
};

export const ComputeNodeGroup = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    amiId: optionalKey(AmiId),
    securityGroupIds: optionalKey(Schema_Array(SecurityGroupId)),
    sshKeyName: optionalKey(KeyPairName),
    name: ComputeNodeGroupName,
    id: Schema_String,
    arn: Schema_String,
    clusterId: Schema_String,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    modifiedAt: Schema_String.annotate({ format: "date-time" }),
    status: ComputeNodeGroupStatus,
    subnetIds: Schema_Array(SubnetId).check(isMinLength(1)),
    purchaseOption: optionalKey(PurchaseOption),
    launchTemplateMode: optionalKey(
      suspend((): Codec<LaunchTemplateMode> => LaunchTemplateMode).annotate({
        default: "CUSTOM",
      }),
    ),
    customLaunchTemplate: optionalKey(CustomLaunchTemplate),
    iamInstanceProfileArn: InstanceProfileArn,
    scalingConfiguration: ScalingConfiguration,
    instanceConfigs: Schema_Array(InstanceConfig),
    spotOptions: optionalKey(SpotOptions),
    slurmConfiguration: optionalKey(ComputeNodeGroupSlurmConfiguration),
    nodeLifecycleActions: optionalKey(NodeLifecycleActions),
    instanceHealthChecks: optionalKey(InstanceHealthChecks),
    errorInfo: optionalKey(Schema_Array(ErrorInfo)),
  }).annotate({ identifier: "ComputeNodeGroup" }),
);

export type ComputeNodeGroup = {
  readonly amiId?: AmiId;
  readonly securityGroupIds?: ReadonlyArray<SecurityGroupId>;
  readonly sshKeyName?: KeyPairName;
  readonly name: ComputeNodeGroupName;
  readonly id: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly clusterId: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly modifiedAt: typeof Schema_String.Type;
  readonly status: ComputeNodeGroupStatus;
  readonly subnetIds: ReadonlyArray<SubnetId>;
  readonly purchaseOption?: PurchaseOption;
  readonly launchTemplateMode?: LaunchTemplateMode;
  readonly customLaunchTemplate?: CustomLaunchTemplate;
  readonly iamInstanceProfileArn: InstanceProfileArn;
  readonly scalingConfiguration: ScalingConfiguration;
  readonly instanceConfigs: ReadonlyArray<InstanceConfig>;
  readonly spotOptions?: SpotOptions;
  readonly slurmConfiguration?: ComputeNodeGroupSlurmConfiguration;
  readonly nodeLifecycleActions?: NodeLifecycleActions;
  readonly instanceHealthChecks?: InstanceHealthChecks;
  readonly errorInfo?: ReadonlyArray<ErrorInfo>;
};

export const UpdateComputeNodeGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      amiId: optionalKey(AmiIdOrEmpty),
      securityGroupIds: optionalKey(Schema_Array(SecurityGroupId)),
      sshKeyName: optionalKey(KeyPairNameOrEmpty),
      clusterIdentifier: ClusterIdentifier,
      computeNodeGroupIdentifier: ComputeNodeGroupIdentifier,
      subnetIds: optionalKey(Schema_Array(Schema_String)),
      launchTemplateMode: optionalKey(LaunchTemplateMode),
      customLaunchTemplate: optionalKey(CustomLaunchTemplate),
      purchaseOption: optionalKey(PurchaseOption),
      spotOptions: optionalKey(SpotOptions),
      scalingConfiguration: optionalKey(ScalingConfigurationRequest),
      iamInstanceProfileArn: optionalKey(InstanceProfileArn),
      slurmConfiguration: optionalKey(
        UpdateComputeNodeGroupSlurmConfigurationRequest,
      ),
      nodeLifecycleActions: optionalKey(UpdateNodeLifecycleActionsRequest),
      instanceHealthChecks: optionalKey(UpdateInstanceHealthChecksRequest),
      clientToken: optionalKey(SBClientToken),
    }),
);

export type UpdateComputeNodeGroupRequest = {
  readonly amiId?: AmiIdOrEmpty;
  readonly securityGroupIds?: ReadonlyArray<SecurityGroupId>;
  readonly sshKeyName?: KeyPairNameOrEmpty;
  readonly clusterIdentifier: ClusterIdentifier;
  readonly computeNodeGroupIdentifier: ComputeNodeGroupIdentifier;
  readonly subnetIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly launchTemplateMode?: LaunchTemplateMode;
  readonly customLaunchTemplate?: CustomLaunchTemplate;
  readonly purchaseOption?: PurchaseOption;
  readonly spotOptions?: SpotOptions;
  readonly scalingConfiguration?: ScalingConfigurationRequest;
  readonly iamInstanceProfileArn?: InstanceProfileArn;
  readonly slurmConfiguration?: UpdateComputeNodeGroupSlurmConfigurationRequest;
  readonly nodeLifecycleActions?: UpdateNodeLifecycleActionsRequest;
  readonly instanceHealthChecks?: UpdateInstanceHealthChecksRequest;
  readonly clientToken?: SBClientToken;
};

export const CreateComputeNodeGroupResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      computeNodeGroup: optionalKey(ComputeNodeGroup),
    }),
);

export type CreateComputeNodeGroupResponse = {
  readonly computeNodeGroup?: ComputeNodeGroup;
};

export const GetComputeNodeGroupResponse = CreateComputeNodeGroupResponse;

export type GetComputeNodeGroupResponse = {
  readonly computeNodeGroup?: ComputeNodeGroup;
};

export const UpdateComputeNodeGroupResponse = CreateComputeNodeGroupResponse;

export type UpdateComputeNodeGroupResponse = {
  readonly computeNodeGroup?: ComputeNodeGroup;
};
