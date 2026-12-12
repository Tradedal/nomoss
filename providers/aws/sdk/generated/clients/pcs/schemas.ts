// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  type Codec as Schema_Codec,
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
  Schema_isPattern(
    new globalThis.RegExp("^(?!pcs_)^[A-Za-z][A-Za-z0-9-]+$", "u"),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(pcs_[a-zA-Z0-9]+|[A-Za-z][A-Za-z0-9-]{2,40})$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^ami-[a-z0-9]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws([a-zA-Z-]{0,10})?:iam::[0-9]{12}:instance-profile\\/([!-~]{1,510}\\/)?([\\w+=,.@-]{1,128})$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(pcs_[a-zA-Z0-9]+|[A-Za-z][A-Za-z0-9-]{2,25})$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws.*:pcs:.*:[0-9]{12}:.*\\/[a-z0-9_\\-]+$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\S]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^subnet-\\w{8,17}$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^sg-\\w{8,17}$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9][A-Za-z0-9 _-]*$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(s3:\\/\\/[a-z0-9][a-z0-9.-]{1,61}[a-z0-9]\\/.+|https:\\/\\/([a-zA-Z0-9](?:[a-zA-Z0-9_-]{0,61}[a-zA-Z0-9])?\\.)+[a-zA-Z]{2,63}(?::[0-9]{1,5})?(?:[/?#][^\\s]*)?)$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-fA-F0-9]{64}$", "u")),
);

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      message: Schema_String,
      serviceCode: Schema_String,
      resourceId: Schema_optionalKey(Schema_String),
      resourceType: Schema_optionalKey(Schema_String),
      quotaCode: Schema_optionalKey(Schema_String),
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
  Schema_Struct({
    message: Schema_String,
  }),
);

export type AccessDeniedException = {
  readonly message: typeof Schema_String.Type;
};

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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
  Schema_Struct({
    message: Schema_String,
    retryAfterSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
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
  Schema_Struct({
    nextToken: Schema_optionalKey(Schema_String),
    maxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 10 }).check(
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

export type ListClustersRequest = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ClusterName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(3),
    Schema_isMaxCodePoints(40),
    schemaPattern.annotate({ identifier: "ClusterName" }),
  ),
);

export type ClusterName = typeof Schema_String.Type;

export const Size = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SMALL"),
    Schema_Literal("MEDIUM"),
    Schema_Literal("LARGE"),
  ]).annotate({ identifier: "Size" }),
);

export type Size = "SMALL" | "MEDIUM" | "LARGE";

export const SBClientToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(8),
    Schema_isMaxCodePoints(100).annotate({ identifier: "SBClientToken" }),
  ),
);

export type SBClientToken = typeof Schema_String.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("unknownOperation"),
    Schema_Literal("cannotParse"),
    Schema_Literal("fieldValidationFailed"),
    Schema_Literal("other"),
  ]).annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason =
  | "unknownOperation"
  | "cannotParse"
  | "fieldValidationFailed"
  | "other";

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = {
  readonly name: typeof Schema_String.Type;
  readonly message: typeof Schema_String.Type;
};

export const ClusterIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_2.annotate({ identifier: "ClusterIdentifier" }),
  ),
);

export type ClusterIdentifier = typeof Schema_String.Type;

export const ComputeNodeGroupName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(3),
    Schema_isMaxCodePoints(25),
    schemaPattern.annotate({ identifier: "ComputeNodeGroupName" }),
  ),
);

export type ComputeNodeGroupName = typeof Schema_String.Type;

export const AmiId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_3.annotate({ identifier: "AmiId" })),
);

export type AmiId = typeof Schema_String.Type;

export const PurchaseOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ONDEMAND"),
    Schema_Literal("SPOT"),
    Schema_Literal("CAPACITY_BLOCK"),
    Schema_Literal("INTERRUPTIBLE_CAPACITY_RESERVATION"),
  ]).annotate({ identifier: "PurchaseOption" }),
);

export type PurchaseOption =
  | "ONDEMAND"
  | "SPOT"
  | "CAPACITY_BLOCK"
  | "INTERRUPTIBLE_CAPACITY_RESERVATION";

export const CustomLaunchTemplate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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
    schemaPattern_4.annotate({ identifier: "InstanceProfileArn" }),
  ),
);

export type InstanceProfileArn = typeof Schema_String.Type;

export const ScalingConfigurationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      minInstanceCount: Schema_Number.annotate({
        format: "int32",
        default: 0,
      }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
      maxInstanceCount: Schema_Number.annotate({
        format: "int32",
        default: 0,
      }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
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
  Schema_Struct({
    instanceType: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "InstanceConfig" }),
);

export type InstanceConfig = {
  readonly instanceType?: typeof Schema_String.Type;
};

export const QueueName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(3),
    Schema_isMaxCodePoints(25),
    schemaPattern.annotate({ identifier: "QueueName" }),
  ),
);

export type QueueName = typeof Schema_String.Type;

export const ComputeNodeGroupConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      computeNodeGroupId: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "ComputeNodeGroupConfiguration" }),
);

export type ComputeNodeGroupConfiguration = {
  readonly computeNodeGroupId?: typeof Schema_String.Type;
};

export const ComputeNodeGroupIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_5.annotate({ identifier: "ComputeNodeGroupIdentifier" }),
  ),
);

export type ComputeNodeGroupIdentifier = typeof Schema_String.Type;

export const QueueIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_5.annotate({ identifier: "QueueIdentifier" }),
  ),
);

export type QueueIdentifier = typeof Schema_String.Type;

export const Arn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1011),
    schemaPattern_6.annotate({ identifier: "Arn" }),
  ),
);

export type Arn = typeof Schema_String.Type;

export const BootstrapId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1000),
    schemaPattern_7.annotate({ identifier: "BootstrapId" }),
  ),
);

export type BootstrapId = typeof Schema_String.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128).annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof Schema_String.Type;

export const UpdateSchedulerRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    version: Schema_String,
  }).annotate({ identifier: "UpdateSchedulerRequest" }),
);

export type UpdateSchedulerRequest = {
  readonly version: typeof Schema_String.Type;
};

export const SchedulerType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("SLURM").annotate({ identifier: "SchedulerType" }),
);

export type SchedulerType = "SLURM";

export const SubnetId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_8.annotate({ identifier: "SubnetId" })),
);

export type SubnetId = typeof Schema_String.Type;

export const SecurityGroupId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_9.annotate({ identifier: "SecurityGroupId" }),
  ),
);

export type SecurityGroupId = typeof Schema_String.Type;

export const NetworkType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("IPV4"), Schema_Literal("IPV6")]).annotate({
    identifier: "NetworkType",
  }),
);

export type NetworkType = "IPV4" | "IPV6";

export const SlurmCustomSetting = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    parameterName: Schema_String,
    parameterValue: Schema_String,
  }).annotate({ identifier: "SlurmCustomSetting" }),
);

export type SlurmCustomSetting = {
  readonly parameterName: typeof Schema_String.Type;
  readonly parameterValue: typeof Schema_String.Type;
};

export const SlurmdbdCustomSetting = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    parameterName: Schema_String,
    parameterValue: Schema_String,
  }).annotate({ identifier: "SlurmdbdCustomSetting" }),
);

export type SlurmdbdCustomSetting = {
  readonly parameterName: typeof Schema_String.Type;
  readonly parameterValue: typeof Schema_String.Type;
};

export const CgroupCustomSetting = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof Schema_String.Type;

export const ClusterStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CREATING"),
    Schema_Literal("ACTIVE"),
    Schema_Literal("UPDATING"),
    Schema_Literal("DELETING"),
    Schema_Literal("CREATE_FAILED"),
    Schema_Literal("DELETE_FAILED"),
    Schema_Literal("UPDATE_FAILED"),
    Schema_Literal("SUSPENDING"),
    Schema_Literal("SUSPENDED"),
    Schema_Literal("RESUMING"),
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
  Schema_Struct({
    code: Schema_optionalKey(Schema_String),
    message: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "ErrorInfo" }),
);

export type ErrorInfo = {
  readonly code?: typeof Schema_String.Type;
  readonly message?: typeof Schema_String.Type;
};

export const SpotAllocationStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("lowest-price"),
    Schema_Literal("capacity-optimized"),
    Schema_Literal("price-capacity-optimized"),
  ]).annotate({ identifier: "SpotAllocationStrategy" }),
);

export type SpotAllocationStrategy =
  | "lowest-price"
  | "capacity-optimized"
  | "price-capacity-optimized";

export const GresCustomSettingMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "GresCustomSettingMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type GresCustomSettingMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const ScriptCachingPolicy: Schema_Codec<ScriptCachingPolicy> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("CACHE_ONCE"),
      Schema_Literal("REFRESH_ON_REBOOT"),
    ]).annotate({ identifier: "ScriptCachingPolicy" }),
  );

export type ScriptCachingPolicy = "CACHE_ONCE" | "REFRESH_ON_REBOOT";

export const ComputeNodeGroupStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CREATING"),
    Schema_Literal("ACTIVE"),
    Schema_Literal("UPDATING"),
    Schema_Literal("DELETING"),
    Schema_Literal("CREATE_FAILED"),
    Schema_Literal("DELETE_FAILED"),
    Schema_Literal("UPDATE_FAILED"),
    Schema_Literal("DELETED"),
    Schema_Literal("SUSPENDING"),
    Schema_Literal("SUSPENDED"),
    Schema_Literal("RESUMING"),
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
  Schema_Struct({
    minInstanceCount: Schema_Number.annotate({
      format: "int32",
      default: 0,
    }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    maxInstanceCount: Schema_Number.annotate({
      format: "int32",
      default: 0,
    }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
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
  Schema_Union([
    Schema_Literal("CREATING"),
    Schema_Literal("ACTIVE"),
    Schema_Literal("UPDATING"),
    Schema_Literal("DELETING"),
    Schema_Literal("CREATE_FAILED"),
    Schema_Literal("DELETE_FAILED"),
    Schema_Literal("UPDATE_FAILED"),
    Schema_Literal("SUSPENDING"),
    Schema_Literal("SUSPENDED"),
    Schema_Literal("RESUMING"),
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
  Schema_Union([
    Schema_Literal("SLURMCTLD"),
    Schema_Literal("SLURMDBD"),
    Schema_Literal("SLURMRESTD"),
  ]).annotate({ identifier: "EndpointType" }),
);

export type EndpointType = "SLURMCTLD" | "SLURMDBD" | "SLURMRESTD";

export const AccountingMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("STANDARD"), Schema_Literal("NONE")]).annotate({
    identifier: "AccountingMode",
  }),
);

export type AccountingMode = "STANDARD" | "NONE";

export const SlurmRestMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("STANDARD"), Schema_Literal("NONE")]).annotate({
    identifier: "SlurmRestMode",
  }),
);

export type SlurmRestMode = "STANDARD" | "NONE";

export const SlurmAuthKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    secretArn: Schema_String,
    secretVersion: Schema_String,
  }).annotate({ identifier: "SlurmAuthKey" }),
);

export type SlurmAuthKey = {
  readonly secretArn: typeof Schema_String.Type;
  readonly secretVersion: typeof Schema_String.Type;
};

export const JwtKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    secretArn: Schema_String,
    secretVersion: Schema_String,
  }).annotate({ identifier: "JwtKey" }),
);

export type JwtKey = {
  readonly secretArn: typeof Schema_String.Type;
  readonly secretVersion: typeof Schema_String.Type;
};

export const ScriptSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    scriptLocation: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_11,
    ),
    s3VersionId: Schema_optionalKey(
      Schema_String.check(Schema_isMaxCodePoints(1024)),
    ),
    checksum: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinCodePoints(64),
        Schema_isMaxCodePoints(64),
        schemaPattern_12,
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
      Schema_isMaxCodePoints(256).annotate({
        identifier: "NodeLifecycleScriptArgument",
      }),
    ),
);

export type NodeLifecycleScriptArgument = typeof Schema_String.Type;

export const OnError: Schema_Codec<OnError> = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("TERMINATE"),
      Schema_Literal("STOP_SEQUENCE"),
      Schema_Literal("CONTINUE"),
    ]).annotate({ identifier: "OnError" }),
);

export type OnError = "TERMINATE" | "STOP_SEQUENCE" | "CONTINUE";

export const ExecutionPolicy: Schema_Codec<ExecutionPolicy> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("FIRST_BOOT_ONLY"),
      Schema_Literal("EVERY_BOOT"),
    ]).annotate({ identifier: "ExecutionPolicy" }),
  );

export type ExecutionPolicy = "FIRST_BOOT_ONLY" | "EVERY_BOOT";

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    reason: ValidationExceptionReason,
    fieldList: Schema_optionalKey(Schema_Array(ValidationExceptionField)),
  }),
);

export type ValidationException = {
  readonly message: typeof Schema_String.Type;
  readonly reason: ValidationExceptionReason;
  readonly fieldList?: ReadonlyArray<ValidationExceptionField>;
};

export const DeleteClusterRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clusterIdentifier: ClusterIdentifier,
    clientToken: Schema_optionalKey(SBClientToken),
  }),
);

export type DeleteClusterRequest = {
  readonly clusterIdentifier: ClusterIdentifier;
  readonly clientToken?: SBClientToken;
};

export const GetClusterRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clusterIdentifier: ClusterIdentifier,
  }),
);

export type GetClusterRequest = {
  readonly clusterIdentifier: ClusterIdentifier;
};

export const ListComputeNodeGroupsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      clusterIdentifier: ClusterIdentifier,
      nextToken: Schema_optionalKey(Schema_String),
      maxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 10 }).check(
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
    Schema_Struct({
      clusterIdentifier: ClusterIdentifier,
      computeNodeGroupIdentifier: ComputeNodeGroupIdentifier,
      clientToken: Schema_optionalKey(SBClientToken),
    }),
);

export type DeleteComputeNodeGroupRequest = {
  readonly clusterIdentifier: ClusterIdentifier;
  readonly computeNodeGroupIdentifier: ComputeNodeGroupIdentifier;
  readonly clientToken?: SBClientToken;
};

export const GetComputeNodeGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clusterIdentifier: ClusterIdentifier,
    computeNodeGroupIdentifier: ComputeNodeGroupIdentifier,
  }),
);

export type GetComputeNodeGroupRequest = {
  readonly clusterIdentifier: ClusterIdentifier;
  readonly computeNodeGroupIdentifier: ComputeNodeGroupIdentifier;
};

export const DeleteQueueRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clusterIdentifier: ClusterIdentifier,
    queueIdentifier: QueueIdentifier,
    clientToken: Schema_optionalKey(SBClientToken),
  }),
);

export type DeleteQueueRequest = {
  readonly clusterIdentifier: ClusterIdentifier;
  readonly queueIdentifier: QueueIdentifier;
  readonly clientToken?: SBClientToken;
};

export const GetQueueRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clusterIdentifier: ClusterIdentifier,
    queueIdentifier: QueueIdentifier,
  }),
);

export type GetQueueRequest = {
  readonly clusterIdentifier: ClusterIdentifier;
  readonly queueIdentifier: QueueIdentifier;
};

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Arn,
  }),
);

export type ListTagsForResourceRequest = {
  readonly resourceArn: Arn;
};

export const RegisterComputeNodeGroupInstanceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      clusterIdentifier: ClusterIdentifier,
      bootstrapId: BootstrapId,
    }),
  );

export type RegisterComputeNodeGroupInstanceRequest = {
  readonly clusterIdentifier: ClusterIdentifier;
  readonly bootstrapId: BootstrapId;
};

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Arn,
    tagKeys: Schema_Array(TagKey).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(200),
    ),
  }),
);

export type UntagResourceRequest = {
  readonly resourceArn: Arn;
  readonly tagKeys: ReadonlyArray<TagKey>;
};

export const SchedulerRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: SchedulerType,
    version: Schema_String,
  }).annotate({ identifier: "SchedulerRequest" }),
);

export type SchedulerRequest = {
  readonly type: SchedulerType;
  readonly version: typeof Schema_String.Type;
};

export const Scheduler = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: SchedulerType,
    version: Schema_String,
  }).annotate({ identifier: "Scheduler" }),
);

export type Scheduler = {
  readonly type: SchedulerType;
  readonly version: typeof Schema_String.Type;
};

export const NetworkingRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    subnetIds: Schema_optionalKey(
      Schema_Array(SubnetId).check(Schema_isMinLength(1)),
    ),
    securityGroupIds: Schema_optionalKey(Schema_Array(SecurityGroupId)),
    networkType: Schema_optionalKey(NetworkType),
  }).annotate({ identifier: "NetworkingRequest" }),
);

export type NetworkingRequest = {
  readonly subnetIds?: ReadonlyArray<SubnetId>;
  readonly securityGroupIds?: ReadonlyArray<SecurityGroupId>;
  readonly networkType?: NetworkType;
};

export const Networking = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    subnetIds: Schema_optionalKey(
      Schema_Array(SubnetId).check(Schema_isMinLength(1)),
    ),
    securityGroupIds: Schema_optionalKey(Schema_Array(SecurityGroupId)),
    networkType: Schema_optionalKey(NetworkType),
  }).annotate({ identifier: "Networking" }),
);

export type Networking = {
  readonly subnetIds?: ReadonlyArray<SubnetId>;
  readonly securityGroupIds?: ReadonlyArray<SecurityGroupId>;
  readonly networkType?: NetworkType;
};

export const QueueSlurmConfigurationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      slurmCustomSettings: Schema_optionalKey(Schema_Array(SlurmCustomSetting)),
    }).annotate({ identifier: "QueueSlurmConfigurationRequest" }),
);

export type QueueSlurmConfigurationRequest = {
  readonly slurmCustomSettings?: ReadonlyArray<SlurmCustomSetting>;
};

export const UpdateQueueSlurmConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      slurmCustomSettings: Schema_optionalKey(Schema_Array(SlurmCustomSetting)),
    }).annotate({ identifier: "UpdateQueueSlurmConfigurationRequest" }),
  );

export type UpdateQueueSlurmConfigurationRequest = {
  readonly slurmCustomSettings?: ReadonlyArray<SlurmCustomSetting>;
};

export const QueueSlurmConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    slurmCustomSettings: Schema_optionalKey(Schema_Array(SlurmCustomSetting)),
  }).annotate({ identifier: "QueueSlurmConfiguration" }),
);

export type QueueSlurmConfiguration = {
  readonly slurmCustomSettings?: ReadonlyArray<SlurmCustomSetting>;
};

export const RequestTagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, TagValue).check(
    Schema_isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema_isMaxProperties(200).annotate({
      expected: "a value with at most 200 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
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
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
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
  Schema_Struct({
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
  Schema_Struct({
    allocationStrategy: Schema_optionalKey(SpotAllocationStrategy),
  }).annotate({ identifier: "SpotOptions" }),
);

export type SpotOptions = {
  readonly allocationStrategy?: SpotAllocationStrategy;
};

export const ComputeNodeGroupSlurmConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      scaleDownIdleTimeInSeconds: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(-1).annotate({
            expected: "a value greater than or equal to -1",
          }),
          Schema_isLessThanOrEqualTo(10000000).annotate({
            expected: "a value less than or equal to 10000000",
          }),
        ),
      ),
      slurmCustomSettings: Schema_optionalKey(Schema_Array(SlurmCustomSetting)),
      gresCustomSettings: Schema_optionalKey(
        Schema_Array(GresCustomSettingMap),
      ),
    }).annotate({ identifier: "ComputeNodeGroupSlurmConfigurationRequest" }),
  );

export type ComputeNodeGroupSlurmConfigurationRequest = {
  readonly scaleDownIdleTimeInSeconds?: typeof Schema_Number.Type;
  readonly slurmCustomSettings?: ReadonlyArray<SlurmCustomSetting>;
  readonly gresCustomSettings?: ReadonlyArray<GresCustomSettingMap>;
};

export const UpdateComputeNodeGroupSlurmConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      scaleDownIdleTimeInSeconds: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(-1).annotate({
            expected: "a value greater than or equal to -1",
          }),
          Schema_isLessThanOrEqualTo(10000000).annotate({
            expected: "a value less than or equal to 10000000",
          }),
        ),
      ),
      slurmCustomSettings: Schema_optionalKey(Schema_Array(SlurmCustomSetting)),
      gresCustomSettings: Schema_optionalKey(
        Schema_Array(GresCustomSettingMap),
      ),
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
    Schema_Struct({
      scaleDownIdleTimeInSeconds: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(-1).annotate({
            expected: "a value greater than or equal to -1",
          }),
          Schema_isLessThanOrEqualTo(10000000).annotate({
            expected: "a value less than or equal to 10000000",
          }),
        ),
      ),
      slurmCustomSettings: Schema_optionalKey(Schema_Array(SlurmCustomSetting)),
      gresCustomSettings: Schema_optionalKey(
        Schema_Array(GresCustomSettingMap),
      ),
    }).annotate({ identifier: "ComputeNodeGroupSlurmConfiguration" }),
  );

export type ComputeNodeGroupSlurmConfiguration = {
  readonly scaleDownIdleTimeInSeconds?: typeof Schema_Number.Type;
  readonly slurmCustomSettings?: ReadonlyArray<SlurmCustomSetting>;
  readonly gresCustomSettings?: ReadonlyArray<GresCustomSettingMap>;
};

export const ComputeNodeGroupSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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
  Schema_Struct({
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
  Schema_Struct({
    type: EndpointType,
    privateIpAddress: Schema_String,
    publicIpAddress: Schema_optionalKey(Schema_String),
    ipv6Address: Schema_optionalKey(Schema_String),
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

export const AccountingRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    defaultPurgeTimeInDays: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(-1).annotate({
          expected: "a value greater than or equal to -1",
        }),
        Schema_isLessThanOrEqualTo(10000).annotate({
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
  Schema_Struct({
    defaultPurgeTimeInDays: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(-1).annotate({
          expected: "a value greater than or equal to -1",
        }),
        Schema_isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
    ),
    mode: Schema_optionalKey(AccountingMode),
  }).annotate({ identifier: "UpdateAccountingRequest" }),
);

export type UpdateAccountingRequest = {
  readonly defaultPurgeTimeInDays?: typeof Schema_Number.Type;
  readonly mode?: AccountingMode;
};

export const Accounting = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    defaultPurgeTimeInDays: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(-1).annotate({
          expected: "a value greater than or equal to -1",
        }),
        Schema_isLessThanOrEqualTo(10000).annotate({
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
  Schema_Struct({
    mode: SlurmRestMode,
  }).annotate({ identifier: "SlurmRestRequest" }),
);

export type SlurmRestRequest = {
  readonly mode: SlurmRestMode;
};

export const UpdateSlurmRestRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    mode: Schema_optionalKey(SlurmRestMode),
  }).annotate({ identifier: "UpdateSlurmRestRequest" }),
);

export type UpdateSlurmRestRequest = {
  readonly mode?: SlurmRestMode;
};

export const SlurmRest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    mode: SlurmRestMode,
  }).annotate({ identifier: "SlurmRest" }),
);

export type SlurmRest = {
  readonly mode: SlurmRestMode;
};

export const JwtAuth = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jwtKey: Schema_optionalKey(JwtKey),
  }).annotate({ identifier: "JwtAuth" }),
);

export type JwtAuth = {
  readonly jwtKey?: JwtKey;
};

export const NodeLifecycleScript = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_10,
    ),
    scriptSource: ScriptSource,
    arguments: Schema_optionalKey(
      Schema_Array(NodeLifecycleScriptArgument).check(Schema_isMaxLength(20)),
    ),
    onError: Schema_optionalKey(
      Schema_suspend((): Schema_Codec<OnError> => OnError).annotate({
        default: "TERMINATE",
      }),
    ),
    executionPolicy: Schema_optionalKey(
      Schema_suspend(
        (): Schema_Codec<ExecutionPolicy> => ExecutionPolicy,
      ).annotate({ default: "FIRST_BOOT_ONLY" }),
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

export const UpdateQueueRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clusterIdentifier: ClusterIdentifier,
    queueIdentifier: QueueIdentifier,
    computeNodeGroupConfigurations: Schema_optionalKey(
      Schema_Array(ComputeNodeGroupConfiguration),
    ),
    slurmConfiguration: Schema_optionalKey(
      UpdateQueueSlurmConfigurationRequest,
    ),
    clientToken: Schema_optionalKey(SBClientToken),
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
  Schema_Struct({
    name: QueueName,
    id: Schema_String,
    arn: Schema_String,
    clusterId: Schema_String,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    modifiedAt: Schema_String.annotate({ format: "date-time" }),
    status: QueueStatus,
    computeNodeGroupConfigurations: Schema_Array(ComputeNodeGroupConfiguration),
    slurmConfiguration: Schema_optionalKey(QueueSlurmConfiguration),
    errorInfo: Schema_optionalKey(Schema_Array(ErrorInfo)),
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
  Schema_Struct({
    clusterIdentifier: ClusterIdentifier,
    queueName: QueueName,
    computeNodeGroupConfigurations: Schema_optionalKey(
      Schema_Array(ComputeNodeGroupConfiguration),
    ),
    slurmConfiguration: Schema_optionalKey(QueueSlurmConfigurationRequest),
    clientToken: Schema_optionalKey(SBClientToken),
    tags: Schema_optionalKey(RequestTagMap),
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
  Schema_Struct({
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
    Schema_Struct({
      tags: Schema_optionalKey(ResponseTagMap),
    }),
);

export type ListTagsForResourceResponse = {
  readonly tags?: ResponseTagMap;
};

export const ListClustersResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clusters: Schema_Array(ClusterSummary),
    nextToken: Schema_optionalKey(Schema_String),
  }),
);

export type ListClustersResponse = {
  readonly clusters: ReadonlyArray<ClusterSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListComputeNodeGroupsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      computeNodeGroups: Schema_Array(ComputeNodeGroupSummary),
      nextToken: Schema_optionalKey(Schema_String),
    }),
);

export type ListComputeNodeGroupsResponse = {
  readonly computeNodeGroups: ReadonlyArray<ComputeNodeGroupSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListQueuesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    queues: Schema_Array(QueueSummary),
    nextToken: Schema_optionalKey(Schema_String),
  }),
);

export type ListQueuesResponse = {
  readonly queues: ReadonlyArray<QueueSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ClusterSlurmConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      scaleDownIdleTimeInSeconds: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(10000000).annotate({
            expected: "a value less than or equal to 10000000",
          }),
        ),
      ),
      slurmCustomSettings: Schema_optionalKey(Schema_Array(SlurmCustomSetting)),
      slurmdbdCustomSettings: Schema_optionalKey(
        Schema_Array(SlurmdbdCustomSetting),
      ),
      cgroupCustomSettings: Schema_optionalKey(
        Schema_Array(CgroupCustomSetting),
      ),
      accounting: Schema_optionalKey(AccountingRequest),
      slurmRest: Schema_optionalKey(SlurmRestRequest),
    }).annotate({ identifier: "ClusterSlurmConfigurationRequest" }),
  );

export type ClusterSlurmConfigurationRequest = {
  readonly scaleDownIdleTimeInSeconds?: typeof Schema_Number.Type;
  readonly slurmCustomSettings?: ReadonlyArray<SlurmCustomSetting>;
  readonly slurmdbdCustomSettings?: ReadonlyArray<SlurmdbdCustomSetting>;
  readonly cgroupCustomSettings?: ReadonlyArray<CgroupCustomSetting>;
  readonly accounting?: AccountingRequest;
  readonly slurmRest?: SlurmRestRequest;
};

export const UpdateClusterSlurmConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      scaleDownIdleTimeInSeconds: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(10000000).annotate({
            expected: "a value less than or equal to 10000000",
          }),
        ),
      ),
      slurmCustomSettings: Schema_optionalKey(Schema_Array(SlurmCustomSetting)),
      slurmdbdCustomSettings: Schema_optionalKey(
        Schema_Array(SlurmdbdCustomSetting),
      ),
      cgroupCustomSettings: Schema_optionalKey(
        Schema_Array(CgroupCustomSetting),
      ),
      accounting: Schema_optionalKey(UpdateAccountingRequest),
      slurmRest: Schema_optionalKey(UpdateSlurmRestRequest),
    }).annotate({ identifier: "UpdateClusterSlurmConfigurationRequest" }),
  );

export type UpdateClusterSlurmConfigurationRequest = {
  readonly scaleDownIdleTimeInSeconds?: typeof Schema_Number.Type;
  readonly slurmCustomSettings?: ReadonlyArray<SlurmCustomSetting>;
  readonly slurmdbdCustomSettings?: ReadonlyArray<SlurmdbdCustomSetting>;
  readonly cgroupCustomSettings?: ReadonlyArray<CgroupCustomSetting>;
  readonly accounting?: UpdateAccountingRequest;
  readonly slurmRest?: UpdateSlurmRestRequest;
};

export const ClusterSlurmConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    scaleDownIdleTimeInSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(10000000).annotate({
          expected: "a value less than or equal to 10000000",
        }),
      ),
    ),
    slurmCustomSettings: Schema_optionalKey(Schema_Array(SlurmCustomSetting)),
    slurmdbdCustomSettings: Schema_optionalKey(
      Schema_Array(SlurmdbdCustomSetting),
    ),
    cgroupCustomSettings: Schema_optionalKey(Schema_Array(CgroupCustomSetting)),
    authKey: Schema_optionalKey(SlurmAuthKey),
    jwtAuth: Schema_optionalKey(JwtAuth),
    accounting: Schema_optionalKey(Accounting),
    slurmRest: Schema_optionalKey(SlurmRest),
  }).annotate({ identifier: "ClusterSlurmConfiguration" }),
);

export type ClusterSlurmConfiguration = {
  readonly scaleDownIdleTimeInSeconds?: typeof Schema_Number.Type;
  readonly slurmCustomSettings?: ReadonlyArray<SlurmCustomSetting>;
  readonly slurmdbdCustomSettings?: ReadonlyArray<SlurmdbdCustomSetting>;
  readonly cgroupCustomSettings?: ReadonlyArray<CgroupCustomSetting>;
  readonly authKey?: SlurmAuthKey;
  readonly jwtAuth?: JwtAuth;
  readonly accounting?: Accounting;
  readonly slurmRest?: SlurmRest;
};

export const NodeLifecycleStages = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nodeBootstrapped: Schema_optionalKey(
      Schema_Array(NodeLifecycleScript).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(20),
      ),
    ),
    nodeReady: Schema_optionalKey(
      Schema_Array(NodeLifecycleScript).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(20),
      ),
    ),
  }).annotate({ identifier: "NodeLifecycleStages" }),
);

export type NodeLifecycleStages = {
  readonly nodeBootstrapped?: ReadonlyArray<NodeLifecycleScript>;
  readonly nodeReady?: ReadonlyArray<NodeLifecycleScript>;
};

export const CreateQueueResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    queue: Schema_optionalKey(Queue),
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
  Schema_Struct({
    clusterName: ClusterName,
    scheduler: SchedulerRequest,
    size: Size,
    networking: NetworkingRequest,
    slurmConfiguration: Schema_optionalKey(ClusterSlurmConfigurationRequest),
    clientToken: Schema_optionalKey(SBClientToken),
    tags: Schema_optionalKey(RequestTagMap),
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
  Schema_Struct({
    clusterIdentifier: ClusterIdentifier,
    clientToken: Schema_optionalKey(SBClientToken),
    slurmConfiguration: Schema_optionalKey(
      UpdateClusterSlurmConfigurationRequest,
    ),
    scheduler: Schema_optionalKey(UpdateSchedulerRequest),
  }),
);

export type UpdateClusterRequest = {
  readonly clusterIdentifier: ClusterIdentifier;
  readonly clientToken?: SBClientToken;
  readonly slurmConfiguration?: UpdateClusterSlurmConfigurationRequest;
  readonly scheduler?: UpdateSchedulerRequest;
};

export const Cluster = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String,
    id: Schema_String,
    arn: Schema_String,
    status: ClusterStatus,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    modifiedAt: Schema_String.annotate({ format: "date-time" }),
    scheduler: Scheduler,
    size: Size,
    slurmConfiguration: Schema_optionalKey(ClusterSlurmConfiguration),
    networking: Networking,
    endpoints: Schema_optionalKey(Schema_Array(Endpoint)),
    errorInfo: Schema_optionalKey(Schema_Array(ErrorInfo)),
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
    Schema_Struct({
      stages: NodeLifecycleStages,
      scriptCachingPolicy: Schema_optionalKey(
        Schema_suspend(
          (): Schema_Codec<ScriptCachingPolicy> => ScriptCachingPolicy,
        ).annotate({ default: "CACHE_ONCE" }),
      ),
    }).annotate({ identifier: "NodeLifecycleActionsRequest" }),
);

export type NodeLifecycleActionsRequest = {
  readonly stages: NodeLifecycleStages;
  readonly scriptCachingPolicy?: ScriptCachingPolicy;
};

export const NodeLifecycleActions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    stages: NodeLifecycleStages,
    scriptCachingPolicy: Schema_optionalKey(
      Schema_suspend(
        (): Schema_Codec<ScriptCachingPolicy> => ScriptCachingPolicy,
      ).annotate({ default: "CACHE_ONCE" }),
    ),
  }).annotate({ identifier: "NodeLifecycleActions" }),
);

export type NodeLifecycleActions = {
  readonly stages: NodeLifecycleStages;
  readonly scriptCachingPolicy?: ScriptCachingPolicy;
};

export const UpdateNodeLifecycleActionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      stages: NodeLifecycleStages,
      scriptCachingPolicy: Schema_optionalKey(
        Schema_suspend(
          (): Schema_Codec<ScriptCachingPolicy> => ScriptCachingPolicy,
        ).annotate({ default: "CACHE_ONCE" }),
      ),
    }).annotate({ identifier: "UpdateNodeLifecycleActionsRequest" }),
  );

export type UpdateNodeLifecycleActionsRequest = {
  readonly stages: NodeLifecycleStages;
  readonly scriptCachingPolicy?: ScriptCachingPolicy;
};

export const CreateClusterResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    cluster: Schema_optionalKey(Cluster),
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
    Schema_Struct({
      clusterIdentifier: ClusterIdentifier,
      computeNodeGroupName: ComputeNodeGroupName,
      amiId: Schema_optionalKey(AmiId),
      subnetIds: Schema_Array(Schema_String),
      purchaseOption: Schema_optionalKey(PurchaseOption),
      customLaunchTemplate: CustomLaunchTemplate,
      iamInstanceProfileArn: InstanceProfileArn,
      scalingConfiguration: ScalingConfigurationRequest,
      instanceConfigs: Schema_Array(InstanceConfig),
      spotOptions: Schema_optionalKey(SpotOptions),
      slurmConfiguration: Schema_optionalKey(
        ComputeNodeGroupSlurmConfigurationRequest,
      ),
      nodeLifecycleActions: Schema_optionalKey(NodeLifecycleActionsRequest),
      clientToken: Schema_optionalKey(SBClientToken),
      tags: Schema_optionalKey(RequestTagMap),
    }),
);

export type CreateComputeNodeGroupRequest = {
  readonly clusterIdentifier: ClusterIdentifier;
  readonly computeNodeGroupName: ComputeNodeGroupName;
  readonly amiId?: AmiId;
  readonly subnetIds: ReadonlyArray<typeof Schema_String.Type>;
  readonly purchaseOption?: PurchaseOption;
  readonly customLaunchTemplate: CustomLaunchTemplate;
  readonly iamInstanceProfileArn: InstanceProfileArn;
  readonly scalingConfiguration: ScalingConfigurationRequest;
  readonly instanceConfigs: ReadonlyArray<InstanceConfig>;
  readonly spotOptions?: SpotOptions;
  readonly slurmConfiguration?: ComputeNodeGroupSlurmConfigurationRequest;
  readonly nodeLifecycleActions?: NodeLifecycleActionsRequest;
  readonly clientToken?: SBClientToken;
  readonly tags?: RequestTagMap;
};

export const RegisterComputeNodeGroupInstanceResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nodeID: Schema_String,
      sharedSecret: Schema_String.annotate({ format: "password" }),
      endpoints: Schema_Array(Endpoint),
      clusterName: Schema_optionalKey(Schema_String),
      computeNodeGroupId: Schema_optionalKey(Schema_String),
      computeNodeGroupName: Schema_optionalKey(Schema_String),
      nodeLifecycleActions: Schema_optionalKey(NodeLifecycleActions),
      schedulerVersion: Schema_optionalKey(Schema_String),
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
};

export const ComputeNodeGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: ComputeNodeGroupName,
    id: Schema_String,
    arn: Schema_String,
    clusterId: Schema_String,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    modifiedAt: Schema_String.annotate({ format: "date-time" }),
    status: ComputeNodeGroupStatus,
    amiId: Schema_optionalKey(AmiId),
    subnetIds: Schema_Array(SubnetId).check(Schema_isMinLength(1)),
    purchaseOption: Schema_optionalKey(PurchaseOption),
    customLaunchTemplate: CustomLaunchTemplate,
    iamInstanceProfileArn: InstanceProfileArn,
    scalingConfiguration: ScalingConfiguration,
    instanceConfigs: Schema_Array(InstanceConfig),
    spotOptions: Schema_optionalKey(SpotOptions),
    slurmConfiguration: Schema_optionalKey(ComputeNodeGroupSlurmConfiguration),
    nodeLifecycleActions: Schema_optionalKey(NodeLifecycleActions),
    errorInfo: Schema_optionalKey(Schema_Array(ErrorInfo)),
  }).annotate({ identifier: "ComputeNodeGroup" }),
);

export type ComputeNodeGroup = {
  readonly name: ComputeNodeGroupName;
  readonly id: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly clusterId: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly modifiedAt: typeof Schema_String.Type;
  readonly status: ComputeNodeGroupStatus;
  readonly amiId?: AmiId;
  readonly subnetIds: ReadonlyArray<SubnetId>;
  readonly purchaseOption?: PurchaseOption;
  readonly customLaunchTemplate: CustomLaunchTemplate;
  readonly iamInstanceProfileArn: InstanceProfileArn;
  readonly scalingConfiguration: ScalingConfiguration;
  readonly instanceConfigs: ReadonlyArray<InstanceConfig>;
  readonly spotOptions?: SpotOptions;
  readonly slurmConfiguration?: ComputeNodeGroupSlurmConfiguration;
  readonly nodeLifecycleActions?: NodeLifecycleActions;
  readonly errorInfo?: ReadonlyArray<ErrorInfo>;
};

export const UpdateComputeNodeGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      clusterIdentifier: ClusterIdentifier,
      computeNodeGroupIdentifier: ComputeNodeGroupIdentifier,
      amiId: Schema_optionalKey(AmiId),
      subnetIds: Schema_optionalKey(Schema_Array(Schema_String)),
      customLaunchTemplate: Schema_optionalKey(CustomLaunchTemplate),
      purchaseOption: Schema_optionalKey(PurchaseOption),
      spotOptions: Schema_optionalKey(SpotOptions),
      scalingConfiguration: Schema_optionalKey(ScalingConfigurationRequest),
      iamInstanceProfileArn: Schema_optionalKey(InstanceProfileArn),
      slurmConfiguration: Schema_optionalKey(
        UpdateComputeNodeGroupSlurmConfigurationRequest,
      ),
      nodeLifecycleActions: Schema_optionalKey(
        UpdateNodeLifecycleActionsRequest,
      ),
      clientToken: Schema_optionalKey(SBClientToken),
    }),
);

export type UpdateComputeNodeGroupRequest = {
  readonly clusterIdentifier: ClusterIdentifier;
  readonly computeNodeGroupIdentifier: ComputeNodeGroupIdentifier;
  readonly amiId?: AmiId;
  readonly subnetIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly customLaunchTemplate?: CustomLaunchTemplate;
  readonly purchaseOption?: PurchaseOption;
  readonly spotOptions?: SpotOptions;
  readonly scalingConfiguration?: ScalingConfigurationRequest;
  readonly iamInstanceProfileArn?: InstanceProfileArn;
  readonly slurmConfiguration?: UpdateComputeNodeGroupSlurmConfigurationRequest;
  readonly nodeLifecycleActions?: UpdateNodeLifecycleActionsRequest;
  readonly clientToken?: SBClientToken;
};

export const CreateComputeNodeGroupResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      computeNodeGroup: Schema_optionalKey(ComputeNodeGroup),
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
