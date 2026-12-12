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
  isUnique as Schema_isUnique,
  Literal as Schema_Literal,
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
    new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*$", "u"),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:timestream-influxdb:[a-z0-9\\-]+:[0-9]{12}:(db-instance|db-cluster|db-parameter-group|db-backup)\\/[a-zA-Z0-9]{3,64}$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\d{4}-\\d{2}-\\d{2}$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9:/_\\-]+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^subnet-[a-z0-9]+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^sg-[a-z0-9]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-zA-z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*$", "u"),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp('^[^_"][^"]*$', "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[0-9a-z]+[0-9a-z\\.\\-]*[0-9a-z]+$", "u"),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(UTC|[A-Za-z_]+\\/[A-Za-z0-9_]+(\\/[A-Za-z0-9_]+)?)$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^$|^(Mon|Tue|Wed|Thu|Fri|Sat|Sun):([01]\\d|2[0-3]):[0-5]\\d-(Mon|Tue|Wed|Thu|Fri|Sat|Sun):([01]\\d|2[0-3]):[0-5]\\d$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^cron\\(\\S+ \\S+ \\S+ \\S+ \\S+ \\S+\\)$", "u"),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9_.]+:[^,\\s]+(?:,[a-zA-Z0-9_.]+:[^,\\s]+)*$",
      "u",
    ),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\d+,\\d+,\\d+,\\d+$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(?:100|[1-9]?[0-9])%$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-us-gov):secretsmanager:[a-z0-9\\-]+:[0-9]{12}:secret:[a-zA-Z0-9/_+=.@\\-]+$",
      "u",
    ),
  ),
);

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      message: Schema_String,
    }),
);

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const AccessDeniedException = ServiceQuotaExceededException;

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    resourceId: Schema_String,
    resourceType: Schema_String,
  }),
);

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ConflictException = ResourceNotFoundException;

export type ConflictException = typeof ConflictException.Type;

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    retryAfterSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }),
);

export type ThrottlingException = typeof ThrottlingException.Type;

export const InternalServerException = ServiceQuotaExceededException;

export type InternalServerException = typeof InternalServerException.Type;

export const DbBackupName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(3),
    Schema_isMaxCodePoints(40),
    schemaPattern.annotate({ identifier: "DbBackupName" }),
  ),
);

export type DbBackupName = typeof DbBackupName.Type;

export const DbResourceId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(3),
    Schema_isMaxCodePoints(64),
    schemaPattern_2.annotate({ identifier: "DbResourceId" }),
  ),
);

export type DbResourceId = typeof DbResourceId.Type;

export const DbBackupId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(3),
    Schema_isMaxCodePoints(64),
    schemaPattern_2.annotate({ identifier: "DbBackupId" }),
  ),
);

export type DbBackupId = typeof DbBackupId.Type;

export const Arn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1011),
    schemaPattern_3.annotate({ identifier: "Arn" }),
  ),
);

export type Arn = typeof Arn.Type;

export const DbBackupStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("IN_PROGRESS"),
    Schema_Literal("COMPLETED"),
    Schema_Literal("FAILED"),
    Schema_Literal("DELETING"),
    Schema_Literal("DELETED"),
  ]).annotate({ identifier: "DbBackupStatus" }),
);

export type DbBackupStatus = typeof DbBackupStatus.Type;

export const DateShape = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_4.annotate({ identifier: "DateShape" })),
);

export type DateShape = typeof DateShape.Type;

export const DbBackupType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("HOURLY"),
    Schema_Literal("DAILY"),
    Schema_Literal("WEEKLY"),
    Schema_Literal("MONTHLY"),
    Schema_Literal("CUSTOM_SCHEDULE"),
    Schema_Literal("ON_DEMAND"),
    Schema_Literal("CONTINUOUS"),
  ]).annotate({ identifier: "DbBackupType" }),
);

export type DbBackupType = typeof DbBackupType.Type;

export const EngineType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("INFLUXDB_V2"),
    Schema_Literal("INFLUXDB_V3_CORE"),
    Schema_Literal("INFLUXDB_V3_ENTERPRISE"),
  ]).annotate({ identifier: "EngineType" }),
);

export type EngineType = typeof EngineType.Type;

export const ResourceDeploymentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SINGLE_AZ"),
    Schema_Literal("WITH_MULTIAZ_STANDBY"),
    Schema_Literal("MULTI_NODE_READ_REPLICAS"),
  ]).annotate({ identifier: "ResourceDeploymentType" }),
);

export type ResourceDeploymentType = typeof ResourceDeploymentType.Type;

export const KmsKeyId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048),
    schemaPattern_5.annotate({ identifier: "KmsKeyId" }),
  ),
);

export type KmsKeyId = typeof KmsKeyId.Type;

export const ClusterConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ingestQueryInstances: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    queryOnlyInstances: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    dedicatedCompactor: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "ClusterConfiguration" }),
);

export type ClusterConfiguration = typeof ClusterConfiguration.Type;

export const DbParameterGroupId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(3),
    Schema_isMaxCodePoints(64),
    schemaPattern_2.annotate({ identifier: "DbParameterGroupId" }),
  ),
);

export type DbParameterGroupId = typeof DbParameterGroupId.Type;

export const DbInstanceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("db.influx.medium"),
    Schema_Literal("db.influx.large"),
    Schema_Literal("db.influx.xlarge"),
    Schema_Literal("db.influx.2xlarge"),
    Schema_Literal("db.influx.4xlarge"),
    Schema_Literal("db.influx.8xlarge"),
    Schema_Literal("db.influx.12xlarge"),
    Schema_Literal("db.influx.16xlarge"),
    Schema_Literal("db.influx.24xlarge"),
  ]).annotate({ identifier: "DbInstanceType" }),
);

export type DbInstanceType = typeof DbInstanceType.Type;

export const FailoverMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("AUTOMATIC"),
    Schema_Literal("NO_FAILOVER"),
  ]).annotate({ identifier: "FailoverMode" }),
);

export type FailoverMode = typeof FailoverMode.Type;

export const DbStorageType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("InfluxIOIncludedT1"),
    Schema_Literal("InfluxIOIncludedT2"),
    Schema_Literal("InfluxIOIncludedT3"),
  ]).annotate({ identifier: "DbStorageType" }),
);

export type DbStorageType = typeof DbStorageType.Type;

export const VpcSubnetId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMaxCodePoints(64),
    schemaPattern_6.annotate({ identifier: "VpcSubnetId" }),
  ),
);

export type VpcSubnetId = typeof VpcSubnetId.Type;

export const VpcSecurityGroupId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMaxCodePoints(64),
    schemaPattern_7.annotate({ identifier: "VpcSecurityGroupId" }),
  ),
);

export type VpcSecurityGroupId = typeof VpcSecurityGroupId.Type;

export const NetworkType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("IPV4"), Schema_Literal("DUAL")]).annotate({
    identifier: "NetworkType",
  }),
);

export type NetworkType = typeof NetworkType.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("FIELD_VALIDATION_FAILED"),
    Schema_Literal("OTHER"),
  ]).annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof ValidationExceptionReason.Type;

export const DbClusterName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(3),
    Schema_isMaxCodePoints(40),
    schemaPattern_8.annotate({ identifier: "DbClusterName" }),
  ),
);

export type DbClusterName = typeof DbClusterName.Type;

export const Username = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64).annotate({ identifier: "Username" }),
  ),
);

export type Username = typeof Username.Type;

export const Password = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinCodePoints(8),
    Schema_isMaxCodePoints(64),
    schemaPattern_2.annotate({ identifier: "Password" }),
  ),
);

export type Password = typeof Password.Type;

export const Organization = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64).annotate({ identifier: "Organization" }),
  ),
);

export type Organization = typeof Organization.Type;

export const Bucket = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(2),
    Schema_isMaxCodePoints(64),
    schemaPattern_9.annotate({ identifier: "Bucket" }),
  ),
);

export type Bucket = typeof Bucket.Type;

export const DbParameterGroupIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(3),
    Schema_isMaxCodePoints(64),
    schemaPattern_2.annotate({ identifier: "DbParameterGroupIdentifier" }),
  ),
);

export type DbParameterGroupIdentifier = typeof DbParameterGroupIdentifier.Type;

export const ClusterDeploymentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("MULTI_NODE_READ_REPLICAS").annotate({
    identifier: "ClusterDeploymentType",
  }),
);

export type ClusterDeploymentType = typeof ClusterDeploymentType.Type;

export const DbClusterId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(3),
    Schema_isMaxCodePoints(64),
    schemaPattern_2.annotate({ identifier: "DbClusterId" }),
  ),
);

export type DbClusterId = typeof DbClusterId.Type;

export const ClusterStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CREATING"),
    Schema_Literal("UPDATING"),
    Schema_Literal("DELETING"),
    Schema_Literal("AVAILABLE"),
    Schema_Literal("FAILED"),
    Schema_Literal("DELETED"),
    Schema_Literal("MAINTENANCE"),
    Schema_Literal("UPDATING_INSTANCE_TYPE"),
    Schema_Literal("REBOOTING"),
    Schema_Literal("REBOOT_FAILED"),
    Schema_Literal("PARTIALLY_AVAILABLE"),
    Schema_Literal("RESTORING"),
    Schema_Literal("RESTORE_FAILED"),
  ]).annotate({ identifier: "ClusterStatus" }),
);

export type ClusterStatus = typeof ClusterStatus.Type;

export const DbInstanceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(3),
    Schema_isMaxCodePoints(40),
    schemaPattern.annotate({ identifier: "DbInstanceName" }),
  ),
);

export type DbInstanceName = typeof DbInstanceName.Type;

export const DeploymentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SINGLE_AZ"),
    Schema_Literal("WITH_MULTIAZ_STANDBY"),
  ]).annotate({ identifier: "DeploymentType" }),
);

export type DeploymentType = typeof DeploymentType.Type;

export const DbInstanceId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(3),
    Schema_isMaxCodePoints(64),
    schemaPattern_2.annotate({ identifier: "DbInstanceId" }),
  ),
);

export type DbInstanceId = typeof DbInstanceId.Type;

export const Status = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CREATING"),
    Schema_Literal("AVAILABLE"),
    Schema_Literal("DELETING"),
    Schema_Literal("MODIFYING"),
    Schema_Literal("UPDATING"),
    Schema_Literal("DELETED"),
    Schema_Literal("FAILED"),
    Schema_Literal("UPDATING_DEPLOYMENT_TYPE"),
    Schema_Literal("UPDATING_INSTANCE_TYPE"),
    Schema_Literal("MAINTENANCE"),
    Schema_Literal("REBOOTING"),
    Schema_Literal("REBOOT_FAILED"),
    Schema_Literal("RESTORING"),
    Schema_Literal("RESTORE_FAILED"),
  ]).annotate({ identifier: "Status" }),
);

export type Status = typeof Status.Type;

export const InstanceMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PRIMARY"),
    Schema_Literal("STANDBY"),
    Schema_Literal("REPLICA"),
    Schema_Literal("INGEST"),
    Schema_Literal("QUERY"),
    Schema_Literal("COMPACT"),
    Schema_Literal("PROCESS"),
  ]).annotate({ identifier: "InstanceMode" }),
);

export type InstanceMode = typeof InstanceMode.Type;

export const DbParameterGroupName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(3),
    Schema_isMaxCodePoints(64),
    schemaPattern.annotate({ identifier: "DbParameterGroupName" }),
  ),
);

export type DbParameterGroupName = typeof DbParameterGroupName.Type;

export const DbInstanceIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(3),
    Schema_isMaxCodePoints(64),
    schemaPattern_2.annotate({ identifier: "DbInstanceIdentifier" }),
  ),
);

export type DbInstanceIdentifier = typeof DbInstanceIdentifier.Type;

export const NextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1).annotate({ identifier: "NextToken" }),
  ),
);

export type NextToken = typeof NextToken.Type;

export const DbResourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(3),
    Schema_isMaxCodePoints(40),
    schemaPattern.annotate({ identifier: "DbResourceName" }),
  ),
);

export type DbResourceName = typeof DbResourceName.Type;

export const RestoreMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("NEW_RESOURCE"),
    Schema_Literal("REPLACE_EXISTING"),
  ]).annotate({ identifier: "RestoreMode" }),
);

export type RestoreMode = typeof RestoreMode.Type;

export const RestoreStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("RESTORING").annotate({ identifier: "RestoreStatus" }),
);

export type RestoreStatus = typeof RestoreStatus.Type;

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("DB_INSTANCE"),
    Schema_Literal("DB_CLUSTER"),
  ]).annotate({ identifier: "ResourceType" }),
);

export type ResourceType = typeof ResourceType.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128).annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const S3Configuration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bucketName: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(63),
      schemaPattern_10,
    ),
    enabled: Schema_Boolean,
  }).annotate({ identifier: "S3Configuration" }),
);

export type S3Configuration = typeof S3Configuration.Type;

export const IanaTimezone = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_11.annotate({ identifier: "IanaTimezone" }),
  ),
);

export type IanaTimezone = typeof IanaTimezone.Type;

export const MaintenanceWindow = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(19),
    schemaPattern_12.annotate({ identifier: "MaintenanceWindow" }),
  ),
);

export type MaintenanceWindow = typeof MaintenanceWindow.Type;

export const AutomatedDbBackupType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("HOURLY"),
    Schema_Literal("DAILY"),
    Schema_Literal("WEEKLY"),
    Schema_Literal("MONTHLY"),
    Schema_Literal("CUSTOM_SCHEDULE"),
    Schema_Literal("CONTINUOUS"),
  ]).annotate({ identifier: "AutomatedDbBackupType" }),
);

export type AutomatedDbBackupType = typeof AutomatedDbBackupType.Type;

export const AwsCronSchedule = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(9),
    Schema_isMaxCodePoints(256),
    schemaPattern_13.annotate({ identifier: "AwsCronSchedule" }),
  ),
);

export type AwsCronSchedule = typeof AwsCronSchedule.Type;

export const LogLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("debug"),
    Schema_Literal("info"),
    Schema_Literal("error"),
  ]).annotate({ identifier: "LogLevel" }),
);

export type LogLevel = typeof LogLevel.Type;

export const TracingType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("log"),
    Schema_Literal("jaeger"),
    Schema_Literal("disabled"),
  ]).annotate({ identifier: "TracingType" }),
);

export type TracingType = typeof TracingType.Type;

export const LogFormats = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("full").annotate({ identifier: "LogFormats" }),
);

export type LogFormats = typeof LogFormats.Type;

export const DataFusionRuntimeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("multi-thread"),
    Schema_Literal("multi-thread-alt"),
  ]).annotate({ identifier: "DataFusionRuntimeType" }),
);

export type DataFusionRuntimeType = typeof DataFusionRuntimeType.Type;

export const PercentOrAbsoluteLong = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        percent: Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(4),
          schemaPattern_16,
        ),
      }).annotate({ title: "percent" }),
      Schema_Struct({
        absolute: Schema_Number.annotate({ format: "int64" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(1610612736000).annotate({
            expected: "a value less than or equal to 1610612736000",
          }),
        ),
      }).annotate({ title: "absolute" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "PercentOrAbsoluteLong" }),
);

export type PercentOrAbsoluteLong = typeof PercentOrAbsoluteLong.Type;

export const PluginRepositorySecretArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(20),
    Schema_isMaxCodePoints(2048),
    schemaPattern_17.annotate({ identifier: "PluginRepositorySecretArn" }),
  ),
);

export type PluginRepositorySecretArn = typeof PluginRepositorySecretArn.Type;

export const DurationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("hours"),
    Schema_Literal("minutes"),
    Schema_Literal("seconds"),
    Schema_Literal("milliseconds"),
    Schema_Literal("days"),
  ]).annotate({ identifier: "DurationType" }),
);

export type DurationType = typeof DurationType.Type;

export const DeleteDbBackupInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    identifier: DbBackupId,
  }),
);

export type DeleteDbBackupInput = typeof DeleteDbBackupInput.Type;

export const GetDbBackupInput = DeleteDbBackupInput;

export type GetDbBackupInput = typeof GetDbBackupInput.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Arn,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const DbBackupSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: DbBackupId,
    name: Schema_optionalKey(DbBackupName),
    arn: Arn,
    status: Schema_optionalKey(DbBackupStatus),
    createdAt: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    expiresAfter: Schema_optionalKey(DateShape),
    dbResourceId: Schema_optionalKey(DbResourceId),
    type: Schema_optionalKey(DbBackupType),
    engineType: Schema_optionalKey(EngineType),
    deploymentType: Schema_optionalKey(ResourceDeploymentType),
    kmsKeyId: Schema_optionalKey(KmsKeyId),
  }).annotate({ identifier: "DbBackupSummary" }),
);

export type DbBackupSummary = typeof DbBackupSummary.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    reason: ValidationExceptionReason,
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const GetDbParameterGroupInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    identifier: DbParameterGroupIdentifier,
  }),
);

export type GetDbParameterGroupInput = typeof GetDbParameterGroupInput.Type;

export const DeleteDbClusterInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dbClusterId: DbClusterId,
    retainAutomatedBackups: Schema_optionalKey(Schema_Boolean),
  }),
);

export type DeleteDbClusterInput = typeof DeleteDbClusterInput.Type;

export const GetDbClusterInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dbClusterId: DbClusterId,
  }),
);

export type GetDbClusterInput = typeof GetDbClusterInput.Type;

export const CreateDbClusterOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dbClusterId: Schema_optionalKey(DbClusterId),
    dbClusterStatus: Schema_optionalKey(ClusterStatus),
  }),
);

export type CreateDbClusterOutput = typeof CreateDbClusterOutput.Type;

export const DeleteDbClusterOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dbClusterStatus: Schema_optionalKey(ClusterStatus),
  }),
);

export type DeleteDbClusterOutput = typeof DeleteDbClusterOutput.Type;

export const RebootDbClusterOutput = DeleteDbClusterOutput;

export type RebootDbClusterOutput = typeof RebootDbClusterOutput.Type;

export const UpdateDbClusterOutput = DeleteDbClusterOutput;

export type UpdateDbClusterOutput = typeof UpdateDbClusterOutput.Type;

export const DbClusterSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: DbClusterId,
    name: DbClusterName,
    arn: Arn,
    status: Schema_optionalKey(ClusterStatus),
    endpoint: Schema_optionalKey(Schema_String),
    readerEndpoint: Schema_optionalKey(Schema_String),
    port: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1024).annotate({
          expected: "a value greater than or equal to 1024",
        }),
        Schema_isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    ),
    deploymentType: Schema_optionalKey(ClusterDeploymentType),
    dbInstanceType: Schema_optionalKey(DbInstanceType),
    networkType: Schema_optionalKey(NetworkType),
    dbStorageType: Schema_optionalKey(DbStorageType),
    allocatedStorage: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(20).annotate({
          expected: "a value greater than or equal to 20",
        }),
        Schema_isLessThanOrEqualTo(15360).annotate({
          expected: "a value less than or equal to 15360",
        }),
      ),
    ),
    engineType: Schema_optionalKey(EngineType),
  }).annotate({ identifier: "DbClusterSummary" }),
);

export type DbClusterSummary = typeof DbClusterSummary.Type;

export const RebootDbClusterInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dbClusterId: DbClusterId,
    instanceIds: Schema_optionalKey(
      Schema_Array(DbInstanceId).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(3),
      ),
    ),
  }),
);

export type RebootDbClusterInput = typeof RebootDbClusterInput.Type;

export const DbInstanceSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: DbInstanceId,
    name: DbInstanceName,
    arn: Arn,
    status: Schema_optionalKey(Status),
    endpoint: Schema_optionalKey(Schema_String),
    port: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1024).annotate({
          expected: "a value greater than or equal to 1024",
        }),
        Schema_isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    ),
    networkType: Schema_optionalKey(NetworkType),
    dbInstanceType: Schema_optionalKey(DbInstanceType),
    dbStorageType: Schema_optionalKey(DbStorageType),
    allocatedStorage: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(20).annotate({
          expected: "a value greater than or equal to 20",
        }),
        Schema_isLessThanOrEqualTo(15360).annotate({
          expected: "a value less than or equal to 15360",
        }),
      ),
    ),
    deploymentType: Schema_optionalKey(DeploymentType),
  }).annotate({ identifier: "DbInstanceSummary" }),
);

export type DbInstanceSummary = typeof DbInstanceSummary.Type;

export const DbInstanceForClusterSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      id: DbInstanceId,
      name: DbInstanceName,
      arn: Arn,
      status: Schema_optionalKey(Status),
      endpoint: Schema_optionalKey(Schema_String),
      port: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1024).annotate({
            expected: "a value greater than or equal to 1024",
          }),
          Schema_isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
      networkType: Schema_optionalKey(NetworkType),
      dbInstanceType: Schema_optionalKey(DbInstanceType),
      dbStorageType: Schema_optionalKey(DbStorageType),
      allocatedStorage: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(20).annotate({
            expected: "a value greater than or equal to 20",
          }),
          Schema_isLessThanOrEqualTo(15360).annotate({
            expected: "a value less than or equal to 15360",
          }),
        ),
      ),
      deploymentType: Schema_optionalKey(DeploymentType),
      instanceMode: Schema_optionalKey(InstanceMode),
      instanceModes: Schema_optionalKey(
        Schema_Array(InstanceMode).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(4),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    }).annotate({ identifier: "DbInstanceForClusterSummary" }),
);

export type DbInstanceForClusterSummary =
  typeof DbInstanceForClusterSummary.Type;

export const NodeGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    instanceModes: Schema_Array(InstanceMode).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(4),
      Schema_isUnique().annotate({ expected: "an array with unique items" }),
    ),
    instanceType: DbInstanceType,
    count: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(13).annotate({
        expected: "a value less than or equal to 13",
      }),
    ),
  }).annotate({ identifier: "NodeGroup" }),
);

export type NodeGroup = typeof NodeGroup.Type;

export const DbParameterGroupSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: DbParameterGroupId,
    name: DbParameterGroupName,
    arn: Arn,
    description: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "DbParameterGroupSummary" }),
);

export type DbParameterGroupSummary = typeof DbParameterGroupSummary.Type;

export const DeleteDbInstanceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    identifier: DbInstanceIdentifier,
    retainAutomatedBackups: Schema_optionalKey(Schema_Boolean),
  }),
);

export type DeleteDbInstanceInput = typeof DeleteDbInstanceInput.Type;

export const GetDbInstanceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    identifier: DbInstanceIdentifier,
  }),
);

export type GetDbInstanceInput = typeof GetDbInstanceInput.Type;

export const RebootDbInstanceInput = GetDbInstanceInput;

export type RebootDbInstanceInput = typeof RebootDbInstanceInput.Type;

export const ListDbBackupsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dbResourceId: Schema_optionalKey(DbResourceId),
    nextToken: Schema_optionalKey(NextToken),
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
  }),
);

export type ListDbBackupsInput = typeof ListDbBackupsInput.Type;

export const ListDbClustersInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(NextToken),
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
  }),
);

export type ListDbClustersInput = typeof ListDbClustersInput.Type;

export const ListDbInstancesInput = ListDbClustersInput;

export type ListDbInstancesInput = typeof ListDbInstancesInput.Type;

export const ListDbInstancesForClusterInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      dbClusterId: DbClusterId,
      nextToken: Schema_optionalKey(NextToken),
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
    }),
);

export type ListDbInstancesForClusterInput =
  typeof ListDbInstancesForClusterInput.Type;

export const ListDbParameterGroupsInput = ListDbClustersInput;

export type ListDbParameterGroupsInput = typeof ListDbParameterGroupsInput.Type;

export const RestoreFromDbBackupOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    restoredDbResourceId: Schema_optionalKey(DbResourceId),
    restoreStatus: Schema_optionalKey(RestoreStatus),
    resourceType: Schema_optionalKey(ResourceType),
    engineType: Schema_optionalKey(EngineType),
    deploymentType: Schema_optionalKey(ResourceDeploymentType),
  }),
);

export type RestoreFromDbBackupOutput = typeof RestoreFromDbBackupOutput.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Arn,
    tagKeys: Schema_Array(TagKey).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(200),
    ),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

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

export type RequestTagMap = typeof RequestTagMap.Type;

export const ResponseTagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, TagValue).check(
    Schema_isMaxProperties(200).annotate({
      expected: "a value with at most 200 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ).annotate({
      identifier: "ResponseTagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ResponseTagMap = typeof ResponseTagMap.Type;

export const LogDeliveryConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    s3Configuration: S3Configuration,
  }).annotate({ identifier: "LogDeliveryConfiguration" }),
);

export type LogDeliveryConfiguration = typeof LogDeliveryConfiguration.Type;

export const MaintenanceSchedule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    timezone: IanaTimezone,
    preferredMaintenanceWindow: MaintenanceWindow,
  }).annotate({ identifier: "MaintenanceSchedule" }),
);

export type MaintenanceSchedule = typeof MaintenanceSchedule.Type;

export const DbBackupConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: AutomatedDbBackupType,
    retentionDays: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(365).annotate({
        expected: "a value less than or equal to 365",
      }),
    ),
    enabled: Schema_Boolean,
    customSchedule: Schema_optionalKey(AwsCronSchedule),
  }).annotate({ identifier: "DbBackupConfiguration" }),
);

export type DbBackupConfiguration = typeof DbBackupConfiguration.Type;

export const DbBackupConfigurationOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      type: AutomatedDbBackupType,
      retentionDays: Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(365).annotate({
          expected: "a value less than or equal to 365",
        }),
      ),
      enabled: Schema_Boolean,
      customSchedule: Schema_optionalKey(AwsCronSchedule),
      nextAutomatedBackupTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
    }).annotate({ identifier: "DbBackupConfigurationOutput" }),
);

export type DbBackupConfigurationOutput =
  typeof DbBackupConfigurationOutput.Type;

export const Duration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    durationType: DurationType,
    value: Schema_Number.annotate({ format: "int64" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  }).annotate({ identifier: "Duration" }),
);

export type Duration = typeof Duration.Type;

export const ListDbBackupsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    items: Schema_Array(DbBackupSummary),
    nextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListDbBackupsOutput = typeof ListDbBackupsOutput.Type;

export const ListDbClustersOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    items: Schema_Array(DbClusterSummary),
    nextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListDbClustersOutput = typeof ListDbClustersOutput.Type;

export const ListDbInstancesOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    items: Schema_Array(DbInstanceSummary),
    nextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListDbInstancesOutput = typeof ListDbInstancesOutput.Type;

export const ListDbInstancesForClusterOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      items: Schema_Array(DbInstanceForClusterSummary),
      nextToken: Schema_optionalKey(NextToken),
    }),
);

export type ListDbInstancesForClusterOutput =
  typeof ListDbInstancesForClusterOutput.Type;

export const InfluxDBv3EnterpriseDeploymentConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nodeGroups: Schema_Array(NodeGroup).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
        Schema_isUnique().annotate({ expected: "an array with unique items" }),
      ),
    }).annotate({ identifier: "InfluxDBv3EnterpriseDeploymentConfiguration" }),
  );

export type InfluxDBv3EnterpriseDeploymentConfiguration =
  typeof InfluxDBv3EnterpriseDeploymentConfiguration.Type;

export const ListDbParameterGroupsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      items: Schema_Array(DbParameterGroupSummary),
      nextToken: Schema_optionalKey(NextToken),
    }),
);

export type ListDbParameterGroupsOutput =
  typeof ListDbParameterGroupsOutput.Type;

export const CreateDbBackupInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: DbBackupName,
    dbResourceId: DbResourceId,
    retentionDays: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(3650).annotate({
          expected: "a value less than or equal to 3650",
        }),
      ),
    ),
    tags: Schema_optionalKey(RequestTagMap),
  }),
);

export type CreateDbBackupInput = typeof CreateDbBackupInput.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Arn,
    tags: RequestTagMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      tags: Schema_optionalKey(ResponseTagMap),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const CreateDbInstanceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: DbInstanceName,
    username: Schema_optionalKey(Username),
    password: Password,
    organization: Schema_optionalKey(Organization),
    bucket: Schema_optionalKey(Bucket),
    dbInstanceType: DbInstanceType,
    vpcSubnetIds: Schema_Array(VpcSubnetId).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(6),
    ),
    vpcSecurityGroupIds: Schema_Array(VpcSecurityGroupId).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(5),
    ),
    publiclyAccessible: Schema_optionalKey(Schema_Boolean),
    dbStorageType: Schema_optionalKey(DbStorageType),
    allocatedStorage: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(20).annotate({
        expected: "a value greater than or equal to 20",
      }),
      Schema_isLessThanOrEqualTo(15360).annotate({
        expected: "a value less than or equal to 15360",
      }),
    ),
    dbParameterGroupIdentifier: Schema_optionalKey(DbParameterGroupIdentifier),
    deploymentType: Schema_optionalKey(DeploymentType),
    logDeliveryConfiguration: Schema_optionalKey(LogDeliveryConfiguration),
    maintenanceSchedule: Schema_optionalKey(MaintenanceSchedule),
    tags: Schema_optionalKey(RequestTagMap),
    port: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 8086 }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1024).annotate({
          expected: "a value greater than or equal to 1024",
        }),
        Schema_isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    ),
    networkType: Schema_optionalKey(NetworkType),
    dbBackupConfigurations: Schema_optionalKey(
      Schema_Array(DbBackupConfiguration).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(4),
      ),
    ),
    kmsKeyId: Schema_optionalKey(KmsKeyId),
  }),
);

export type CreateDbInstanceInput = typeof CreateDbInstanceInput.Type;

export const RestoreFromDbBackupInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: DbResourceName,
    dbBackupId: DbBackupId,
    restoreToTime: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    restoreMode: Schema_optionalKey(RestoreMode),
    vpcSubnetIds: Schema_optionalKey(
      Schema_Array(VpcSubnetId).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(6),
      ),
    ),
    vpcSecurityGroupIds: Schema_optionalKey(
      Schema_Array(VpcSecurityGroupId).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(5),
      ),
    ),
    publiclyAccessible: Schema_optionalKey(Schema_Boolean),
    logDeliveryConfiguration: Schema_optionalKey(LogDeliveryConfiguration),
    maintenanceSchedule: Schema_optionalKey(MaintenanceSchedule),
    tags: Schema_optionalKey(RequestTagMap),
    port: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1024).annotate({
          expected: "a value greater than or equal to 1024",
        }),
        Schema_isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    ),
    networkType: Schema_optionalKey(NetworkType),
    deploymentType: Schema_optionalKey(ResourceDeploymentType),
    dbBackupConfigurations: Schema_optionalKey(
      Schema_Array(DbBackupConfiguration).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(4),
      ),
    ),
    kmsKeyId: Schema_optionalKey(KmsKeyId),
  }),
);

export type RestoreFromDbBackupInput = typeof RestoreFromDbBackupInput.Type;

export const UpdateDbInstanceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    identifier: DbInstanceIdentifier,
    logDeliveryConfiguration: Schema_optionalKey(LogDeliveryConfiguration),
    dbParameterGroupIdentifier: Schema_optionalKey(DbParameterGroupIdentifier),
    port: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1024).annotate({
          expected: "a value greater than or equal to 1024",
        }),
        Schema_isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    ),
    dbInstanceType: Schema_optionalKey(DbInstanceType),
    deploymentType: Schema_optionalKey(DeploymentType),
    dbStorageType: Schema_optionalKey(DbStorageType),
    allocatedStorage: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(20).annotate({
          expected: "a value greater than or equal to 20",
        }),
        Schema_isLessThanOrEqualTo(15360).annotate({
          expected: "a value less than or equal to 15360",
        }),
      ),
    ),
    maintenanceSchedule: Schema_optionalKey(MaintenanceSchedule),
    dbBackupConfigurations: Schema_optionalKey(
      Schema_Array(DbBackupConfiguration).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(4),
      ),
    ),
  }),
);

export type UpdateDbInstanceInput = typeof UpdateDbInstanceInput.Type;

export const CreateDbInstanceOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: DbInstanceId,
    name: DbInstanceName,
    arn: Arn,
    status: Schema_optionalKey(Status),
    endpoint: Schema_optionalKey(Schema_String),
    port: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1024).annotate({
          expected: "a value greater than or equal to 1024",
        }),
        Schema_isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    ),
    networkType: Schema_optionalKey(NetworkType),
    dbInstanceType: Schema_optionalKey(DbInstanceType),
    dbStorageType: Schema_optionalKey(DbStorageType),
    allocatedStorage: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(20).annotate({
          expected: "a value greater than or equal to 20",
        }),
        Schema_isLessThanOrEqualTo(15360).annotate({
          expected: "a value less than or equal to 15360",
        }),
      ),
    ),
    deploymentType: Schema_optionalKey(DeploymentType),
    vpcSubnetIds: Schema_Array(VpcSubnetId).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(6),
    ),
    publiclyAccessible: Schema_optionalKey(Schema_Boolean),
    vpcSecurityGroupIds: Schema_optionalKey(
      Schema_Array(VpcSecurityGroupId).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(5),
      ),
    ),
    dbParameterGroupIdentifier: Schema_optionalKey(DbParameterGroupIdentifier),
    availabilityZone: Schema_optionalKey(Schema_String),
    secondaryAvailabilityZone: Schema_optionalKey(Schema_String),
    logDeliveryConfiguration: Schema_optionalKey(LogDeliveryConfiguration),
    influxAuthParametersSecretArn: Schema_optionalKey(Schema_String),
    dbClusterId: Schema_optionalKey(DbClusterId),
    instanceMode: Schema_optionalKey(InstanceMode),
    instanceModes: Schema_optionalKey(
      Schema_Array(InstanceMode).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(4),
        Schema_isUnique().annotate({ expected: "an array with unique items" }),
      ),
    ),
    maintenanceSchedule: Schema_optionalKey(MaintenanceSchedule),
    lastMaintenanceTime: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    nextMaintenanceTime: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    dbBackupConfigurations: Schema_optionalKey(
      Schema_Array(DbBackupConfigurationOutput),
    ),
    kmsKeyId: Schema_optionalKey(KmsKeyId),
  }),
);

export type CreateDbInstanceOutput = typeof CreateDbInstanceOutput.Type;

export const DeleteDbInstanceOutput = CreateDbInstanceOutput;

export type DeleteDbInstanceOutput = typeof DeleteDbInstanceOutput.Type;

export const GetDbInstanceOutput = CreateDbInstanceOutput;

export type GetDbInstanceOutput = typeof GetDbInstanceOutput.Type;

export const RebootDbInstanceOutput = CreateDbInstanceOutput;

export type RebootDbInstanceOutput = typeof RebootDbInstanceOutput.Type;

export const UpdateDbInstanceOutput = CreateDbInstanceOutput;

export type UpdateDbInstanceOutput = typeof UpdateDbInstanceOutput.Type;

export const InfluxDBv2Parameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    fluxLogEnabled: Schema_optionalKey(Schema_Boolean),
    logLevel: Schema_optionalKey(LogLevel),
    noTasks: Schema_optionalKey(Schema_Boolean),
    queryConcurrency: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(256).annotate({
          expected: "a value less than or equal to 256",
        }),
      ),
    ),
    queryQueueSize: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(256).annotate({
          expected: "a value less than or equal to 256",
        }),
      ),
    ),
    tracingType: Schema_optionalKey(TracingType),
    metricsDisabled: Schema_optionalKey(Schema_Boolean),
    httpIdleTimeout: Schema_optionalKey(Duration),
    httpReadHeaderTimeout: Schema_optionalKey(Duration),
    httpReadTimeout: Schema_optionalKey(Duration),
    httpWriteTimeout: Schema_optionalKey(Duration),
    influxqlMaxSelectBuckets: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(1000000000000).annotate({
          expected: "a value less than or equal to 1000000000000",
        }),
      ),
    ),
    influxqlMaxSelectPoint: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(1000000000000).annotate({
          expected: "a value less than or equal to 1000000000000",
        }),
      ),
    ),
    influxqlMaxSelectSeries: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(1000000000000).annotate({
          expected: "a value less than or equal to 1000000000000",
        }),
      ),
    ),
    pprofDisabled: Schema_optionalKey(Schema_Boolean),
    queryInitialMemoryBytes: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(1000000000000).annotate({
          expected: "a value less than or equal to 1000000000000",
        }),
      ),
    ),
    queryMaxMemoryBytes: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(1000000000000).annotate({
          expected: "a value less than or equal to 1000000000000",
        }),
      ),
    ),
    queryMemoryBytes: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(1000000000000).annotate({
          expected: "a value less than or equal to 1000000000000",
        }),
      ),
    ),
    sessionLength: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(2880).annotate({
          expected: "a value less than or equal to 2880",
        }),
      ),
    ),
    sessionRenewDisabled: Schema_optionalKey(Schema_Boolean),
    storageCacheMaxMemorySize: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(1000000000000).annotate({
          expected: "a value less than or equal to 1000000000000",
        }),
      ),
    ),
    storageCacheSnapshotMemorySize: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(1000000000000).annotate({
          expected: "a value less than or equal to 1000000000000",
        }),
      ),
    ),
    storageCacheSnapshotWriteColdDuration: Schema_optionalKey(Duration),
    storageCompactFullWriteColdDuration: Schema_optionalKey(Duration),
    storageCompactThroughputBurst: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(1000000000000).annotate({
          expected: "a value less than or equal to 1000000000000",
        }),
      ),
    ),
    storageMaxConcurrentCompactions: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(64).annotate({
          expected: "a value less than or equal to 64",
        }),
      ),
    ),
    storageMaxIndexLogFileSize: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(1000000000000).annotate({
          expected: "a value less than or equal to 1000000000000",
        }),
      ),
    ),
    storageNoValidateFieldSize: Schema_optionalKey(Schema_Boolean),
    storageRetentionCheckInterval: Schema_optionalKey(Duration),
    storageSeriesFileMaxConcurrentSnapshotCompactions: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(64).annotate({
          expected: "a value less than or equal to 64",
        }),
      ),
    ),
    storageSeriesIdSetCacheSize: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(1000000000000).annotate({
          expected: "a value less than or equal to 1000000000000",
        }),
      ),
    ),
    storageWalMaxConcurrentWrites: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(256).annotate({
          expected: "a value less than or equal to 256",
        }),
      ),
    ),
    storageWalMaxWriteDelay: Schema_optionalKey(Duration),
    uiDisabled: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "InfluxDBv2Parameters" }),
);

export type InfluxDBv2Parameters = typeof InfluxDBv2Parameters.Type;

export const InfluxDBv3CoreParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    queryFileLimit: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(1024).annotate({
          expected: "a value less than or equal to 1024",
        }),
      ),
    ),
    queryLogSize: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
    ),
    logFilter: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(1024),
      ),
    ),
    logFormat: Schema_optionalKey(LogFormats),
    dataFusionNumThreads: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(2048).annotate({
          expected: "a value less than or equal to 2048",
        }),
      ),
    ),
    dataFusionRuntimeType: Schema_optionalKey(DataFusionRuntimeType),
    dataFusionRuntimeDisableLifoSlot: Schema_optionalKey(Schema_Boolean),
    dataFusionRuntimeEventInterval: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(128).annotate({
          expected: "a value less than or equal to 128",
        }),
      ),
    ),
    dataFusionRuntimeGlobalQueueInterval: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(128).annotate({
          expected: "a value less than or equal to 128",
        }),
      ),
    ),
    dataFusionRuntimeMaxBlockingThreads: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(1024).annotate({
          expected: "a value less than or equal to 1024",
        }),
      ),
    ),
    dataFusionRuntimeMaxIoEventsPerTick: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(4096).annotate({
          expected: "a value less than or equal to 4096",
        }),
      ),
    ),
    dataFusionRuntimeThreadKeepAlive: Schema_optionalKey(Duration),
    dataFusionRuntimeThreadPriority: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(-20).annotate({
          expected: "a value greater than or equal to -20",
        }),
        Schema_isLessThanOrEqualTo(19).annotate({
          expected: "a value less than or equal to 19",
        }),
      ),
    ),
    dataFusionMaxParquetFanout: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(1000000).annotate({
          expected: "a value less than or equal to 1000000",
        }),
      ),
    ),
    dataFusionUseCachedParquetLoader: Schema_optionalKey(Schema_Boolean),
    dataFusionConfig: Schema_optionalKey(Schema_String.check(schemaPattern_14)),
    maxHttpRequestSize: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1024).annotate({
          expected: "a value greater than or equal to 1024",
        }),
        Schema_isLessThanOrEqualTo(16777216).annotate({
          expected: "a value less than or equal to 16777216",
        }),
      ),
    ),
    forceSnapshotMemThreshold: Schema_optionalKey(PercentOrAbsoluteLong),
    walSnapshotSize: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
    ),
    walMaxWriteBufferSize: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(1000000).annotate({
          expected: "a value less than or equal to 1000000",
        }),
      ),
    ),
    snapshottedWalFilesToKeep: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
    ),
    preemptiveCacheAge: Schema_optionalKey(Duration),
    parquetMemCachePrunePercentage: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(1).annotate({
          expected: "a value less than or equal to 1",
        }),
      ),
    ),
    parquetMemCachePruneInterval: Schema_optionalKey(Duration),
    disableParquetMemCache: Schema_optionalKey(Schema_Boolean),
    parquetMemCacheQueryPathDuration: Schema_optionalKey(Duration),
    lastCacheEvictionInterval: Schema_optionalKey(Duration),
    distinctCacheEvictionInterval: Schema_optionalKey(Duration),
    gen1Duration: Schema_optionalKey(Duration),
    execMemPoolBytes: Schema_optionalKey(PercentOrAbsoluteLong),
    parquetMemCacheSize: Schema_optionalKey(PercentOrAbsoluteLong),
    walReplayFailOnError: Schema_optionalKey(Schema_Boolean),
    walReplayConcurrencyLimit: Schema_optionalKey(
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
    tableIndexCacheMaxEntries: Schema_optionalKey(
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
    tableIndexCacheConcurrencyLimit: Schema_optionalKey(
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
    gen1LookbackDuration: Schema_optionalKey(Duration),
    retentionCheckInterval: Schema_optionalKey(Duration),
    deleteGracePeriod: Schema_optionalKey(Duration),
    hardDeleteDefaultDuration: Schema_optionalKey(Duration),
    pluginRepositoryUrl: Schema_optionalKey(Schema_String),
    pluginRepositorySecretArn: Schema_optionalKey(PluginRepositorySecretArn),
  }).annotate({ identifier: "InfluxDBv3CoreParameters" }),
);

export type InfluxDBv3CoreParameters = typeof InfluxDBv3CoreParameters.Type;

export const InfluxDBv3EnterpriseParameters = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      queryFileLimit: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(1024).annotate({
            expected: "a value less than or equal to 1024",
          }),
        ),
      ),
      queryLogSize: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(10000).annotate({
            expected: "a value less than or equal to 10000",
          }),
        ),
      ),
      logFilter: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
      logFormat: Schema_optionalKey(LogFormats),
      dataFusionNumThreads: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(2048).annotate({
            expected: "a value less than or equal to 2048",
          }),
        ),
      ),
      dataFusionRuntimeType: Schema_optionalKey(DataFusionRuntimeType),
      dataFusionRuntimeDisableLifoSlot: Schema_optionalKey(Schema_Boolean),
      dataFusionRuntimeEventInterval: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(128).annotate({
            expected: "a value less than or equal to 128",
          }),
        ),
      ),
      dataFusionRuntimeGlobalQueueInterval: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(128).annotate({
            expected: "a value less than or equal to 128",
          }),
        ),
      ),
      dataFusionRuntimeMaxBlockingThreads: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1024).annotate({
            expected: "a value less than or equal to 1024",
          }),
        ),
      ),
      dataFusionRuntimeMaxIoEventsPerTick: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(4096).annotate({
            expected: "a value less than or equal to 4096",
          }),
        ),
      ),
      dataFusionRuntimeThreadKeepAlive: Schema_optionalKey(Duration),
      dataFusionRuntimeThreadPriority: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(-20).annotate({
            expected: "a value greater than or equal to -20",
          }),
          Schema_isLessThanOrEqualTo(19).annotate({
            expected: "a value less than or equal to 19",
          }),
        ),
      ),
      dataFusionMaxParquetFanout: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1000000).annotate({
            expected: "a value less than or equal to 1000000",
          }),
        ),
      ),
      dataFusionUseCachedParquetLoader: Schema_optionalKey(Schema_Boolean),
      dataFusionConfig: Schema_optionalKey(
        Schema_String.check(schemaPattern_14),
      ),
      maxHttpRequestSize: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1024).annotate({
            expected: "a value greater than or equal to 1024",
          }),
          Schema_isLessThanOrEqualTo(16777216).annotate({
            expected: "a value less than or equal to 16777216",
          }),
        ),
      ),
      forceSnapshotMemThreshold: Schema_optionalKey(PercentOrAbsoluteLong),
      walSnapshotSize: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(10000).annotate({
            expected: "a value less than or equal to 10000",
          }),
        ),
      ),
      walMaxWriteBufferSize: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1000000).annotate({
            expected: "a value less than or equal to 1000000",
          }),
        ),
      ),
      snapshottedWalFilesToKeep: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(10000).annotate({
            expected: "a value less than or equal to 10000",
          }),
        ),
      ),
      preemptiveCacheAge: Schema_optionalKey(Duration),
      parquetMemCachePrunePercentage: Schema_optionalKey(
        Schema_Number.annotate({ format: "float" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(1).annotate({
            expected: "a value less than or equal to 1",
          }),
        ),
      ),
      parquetMemCachePruneInterval: Schema_optionalKey(Duration),
      disableParquetMemCache: Schema_optionalKey(Schema_Boolean),
      parquetMemCacheQueryPathDuration: Schema_optionalKey(Duration),
      lastCacheEvictionInterval: Schema_optionalKey(Duration),
      distinctCacheEvictionInterval: Schema_optionalKey(Duration),
      gen1Duration: Schema_optionalKey(Duration),
      execMemPoolBytes: Schema_optionalKey(PercentOrAbsoluteLong),
      parquetMemCacheSize: Schema_optionalKey(PercentOrAbsoluteLong),
      walReplayFailOnError: Schema_optionalKey(Schema_Boolean),
      walReplayConcurrencyLimit: Schema_optionalKey(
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
      tableIndexCacheMaxEntries: Schema_optionalKey(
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
      tableIndexCacheConcurrencyLimit: Schema_optionalKey(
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
      gen1LookbackDuration: Schema_optionalKey(Duration),
      retentionCheckInterval: Schema_optionalKey(Duration),
      deleteGracePeriod: Schema_optionalKey(Duration),
      hardDeleteDefaultDuration: Schema_optionalKey(Duration),
      pluginRepositoryUrl: Schema_optionalKey(Schema_String),
      pluginRepositorySecretArn: Schema_optionalKey(PluginRepositorySecretArn),
      ingestQueryInstances: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 1 }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(4).annotate({
            expected: "a value less than or equal to 4",
          }),
        ),
      ),
      queryOnlyInstances: Schema_optionalKey(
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
      dedicatedCompactor: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      compactionRowLimit: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100000000).annotate({
            expected: "a value less than or equal to 100000000",
          }),
        ),
      ),
      compactionMaxNumFilesPerPlan: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(10000).annotate({
            expected: "a value less than or equal to 10000",
          }),
        ),
      ),
      compactionGen2Duration: Schema_optionalKey(Duration),
      compactionMultipliers: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinCodePoints(7),
          Schema_isMaxCodePoints(16),
          schemaPattern_15,
        ),
      ),
      compactionCleanupWait: Schema_optionalKey(Duration),
      compactionCheckInterval: Schema_optionalKey(Duration),
      lastValueCacheDisableFromHistory: Schema_optionalKey(Schema_Boolean),
      distinctValueCacheDisableFromHistory: Schema_optionalKey(Schema_Boolean),
      replicationInterval: Schema_optionalKey(Duration),
      catalogSyncInterval: Schema_optionalKey(Duration),
      upgradePachaTree: Schema_optionalKey(Schema_Boolean),
      walBufferSize: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1073741824).annotate({
            expected: "a value less than or equal to 1073741824",
          }),
        ),
      ),
      snapshotSize: Schema_optionalKey(PercentOrAbsoluteLong),
      snapshotDuration: Schema_optionalKey(Duration),
    }).annotate({ identifier: "InfluxDBv3EnterpriseParameters" }),
);

export type InfluxDBv3EnterpriseParameters =
  typeof InfluxDBv3EnterpriseParameters.Type;

export const DeploymentConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        InfluxDBv3Enterprise: InfluxDBv3EnterpriseDeploymentConfiguration,
      }).annotate({ title: "InfluxDBv3Enterprise" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "DeploymentConfiguration" }),
);

export type DeploymentConfiguration = typeof DeploymentConfiguration.Type;

export const Parameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        InfluxDBv2: InfluxDBv2Parameters,
      }).annotate({ title: "InfluxDBv2" }),
      Schema_Struct({
        InfluxDBv3Core: InfluxDBv3CoreParameters,
      }).annotate({ title: "InfluxDBv3Core" }),
      Schema_Struct({
        InfluxDBv3Enterprise: InfluxDBv3EnterpriseParameters,
      }).annotate({ title: "InfluxDBv3Enterprise" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Parameters" }),
);

export type Parameters = typeof Parameters.Type;

export const CreateDbBackupOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: DbBackupId,
    name: Schema_optionalKey(DbBackupName),
    arn: Arn,
    status: Schema_optionalKey(DbBackupStatus),
    createdAt: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    expiresAfter: Schema_optionalKey(DateShape),
    dbResourceId: Schema_optionalKey(DbResourceId),
    type: Schema_optionalKey(DbBackupType),
    engineType: Schema_optionalKey(EngineType),
    deploymentType: Schema_optionalKey(ResourceDeploymentType),
    kmsKeyId: Schema_optionalKey(KmsKeyId),
    clusterConfiguration: Schema_optionalKey(ClusterConfiguration),
    deploymentConfiguration: Schema_optionalKey(DeploymentConfiguration),
    dbParameterGroupId: Schema_optionalKey(DbParameterGroupId),
    dbInstanceType: Schema_optionalKey(DbInstanceType),
    logDeliveryConfiguration: Schema_optionalKey(LogDeliveryConfiguration),
    failoverMode: Schema_optionalKey(FailoverMode),
    dbStorageType: Schema_optionalKey(DbStorageType),
    allocatedStorage: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(20).annotate({
          expected: "a value greater than or equal to 20",
        }),
        Schema_isLessThanOrEqualTo(15360).annotate({
          expected: "a value less than or equal to 15360",
        }),
      ),
    ),
    vpcSubnetIds: Schema_optionalKey(
      Schema_Array(VpcSubnetId).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(6),
      ),
    ),
    vpcSecurityGroupIds: Schema_optionalKey(
      Schema_Array(VpcSecurityGroupId).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(5),
      ),
    ),
    publiclyAccessible: Schema_optionalKey(Schema_Boolean),
    port: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    networkType: Schema_optionalKey(NetworkType),
    influxAuthParametersSecretArn: Schema_optionalKey(Schema_String),
    maintenanceSchedule: Schema_optionalKey(MaintenanceSchedule),
  }),
);

export type CreateDbBackupOutput = typeof CreateDbBackupOutput.Type;

export const CreateDbClusterInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: DbClusterName,
    username: Schema_optionalKey(Username),
    password: Schema_optionalKey(Password),
    organization: Schema_optionalKey(Organization),
    bucket: Schema_optionalKey(Bucket),
    port: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1024).annotate({
          expected: "a value greater than or equal to 1024",
        }),
        Schema_isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    ),
    dbParameterGroupIdentifier: Schema_optionalKey(DbParameterGroupIdentifier),
    dbInstanceType: Schema_optionalKey(DbInstanceType),
    dbStorageType: Schema_optionalKey(DbStorageType),
    allocatedStorage: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(20).annotate({
          expected: "a value greater than or equal to 20",
        }),
        Schema_isLessThanOrEqualTo(15360).annotate({
          expected: "a value less than or equal to 15360",
        }),
      ),
    ),
    networkType: Schema_optionalKey(NetworkType),
    publiclyAccessible: Schema_optionalKey(Schema_Boolean),
    vpcSubnetIds: Schema_Array(VpcSubnetId).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(6),
    ),
    vpcSecurityGroupIds: Schema_Array(VpcSecurityGroupId).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(5),
    ),
    deploymentType: Schema_optionalKey(ClusterDeploymentType),
    deploymentConfiguration: Schema_optionalKey(DeploymentConfiguration),
    failoverMode: Schema_optionalKey(FailoverMode),
    logDeliveryConfiguration: Schema_optionalKey(LogDeliveryConfiguration),
    maintenanceSchedule: Schema_optionalKey(MaintenanceSchedule),
    dbBackupConfigurations: Schema_optionalKey(
      Schema_Array(DbBackupConfiguration).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(4),
      ),
    ),
    kmsKeyId: Schema_optionalKey(KmsKeyId),
    tags: Schema_optionalKey(RequestTagMap),
  }),
);

export type CreateDbClusterInput = typeof CreateDbClusterInput.Type;

export const DeleteDbBackupOutput = CreateDbBackupOutput;

export type DeleteDbBackupOutput = typeof DeleteDbBackupOutput.Type;

export const GetDbBackupOutput = CreateDbBackupOutput;

export type GetDbBackupOutput = typeof GetDbBackupOutput.Type;

export const GetDbClusterOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: DbClusterId,
    name: DbClusterName,
    arn: Arn,
    status: Schema_optionalKey(ClusterStatus),
    endpoint: Schema_optionalKey(Schema_String),
    readerEndpoint: Schema_optionalKey(Schema_String),
    port: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1024).annotate({
          expected: "a value greater than or equal to 1024",
        }),
        Schema_isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    ),
    deploymentType: Schema_optionalKey(ClusterDeploymentType),
    dbInstanceType: Schema_optionalKey(DbInstanceType),
    networkType: Schema_optionalKey(NetworkType),
    dbStorageType: Schema_optionalKey(DbStorageType),
    allocatedStorage: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(20).annotate({
          expected: "a value greater than or equal to 20",
        }),
        Schema_isLessThanOrEqualTo(15360).annotate({
          expected: "a value less than or equal to 15360",
        }),
      ),
    ),
    engineType: Schema_optionalKey(EngineType),
    publiclyAccessible: Schema_optionalKey(Schema_Boolean),
    dbParameterGroupIdentifier: Schema_optionalKey(DbParameterGroupIdentifier),
    effectiveDbParameterGroupIdentifier: Schema_optionalKey(
      DbParameterGroupIdentifier,
    ),
    logDeliveryConfiguration: Schema_optionalKey(LogDeliveryConfiguration),
    maintenanceSchedule: Schema_optionalKey(MaintenanceSchedule),
    lastMaintenanceTime: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    nextMaintenanceTime: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    influxAuthParametersSecretArn: Schema_optionalKey(Schema_String),
    vpcSubnetIds: Schema_optionalKey(
      Schema_Array(VpcSubnetId).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(6),
      ),
    ),
    vpcSecurityGroupIds: Schema_optionalKey(
      Schema_Array(VpcSecurityGroupId).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(5),
      ),
    ),
    failoverMode: Schema_optionalKey(FailoverMode),
    clusterConfiguration: Schema_optionalKey(ClusterConfiguration),
    deploymentConfiguration: Schema_optionalKey(DeploymentConfiguration),
    dbBackupConfigurations: Schema_optionalKey(
      Schema_Array(DbBackupConfigurationOutput),
    ),
    kmsKeyId: Schema_optionalKey(KmsKeyId),
  }),
);

export type GetDbClusterOutput = typeof GetDbClusterOutput.Type;

export const UpdateDbClusterInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dbClusterId: DbClusterId,
    logDeliveryConfiguration: Schema_optionalKey(LogDeliveryConfiguration),
    dbParameterGroupIdentifier: Schema_optionalKey(DbParameterGroupIdentifier),
    port: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1024).annotate({
          expected: "a value greater than or equal to 1024",
        }),
        Schema_isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    ),
    dbInstanceType: Schema_optionalKey(DbInstanceType),
    deploymentConfiguration: Schema_optionalKey(DeploymentConfiguration),
    failoverMode: Schema_optionalKey(FailoverMode),
    maintenanceSchedule: Schema_optionalKey(MaintenanceSchedule),
    dbBackupConfigurations: Schema_optionalKey(
      Schema_Array(DbBackupConfiguration).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(4),
      ),
    ),
  }),
);

export type UpdateDbClusterInput = typeof UpdateDbClusterInput.Type;

export const CreateDbParameterGroupInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: DbParameterGroupName,
      description: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
        ),
      ),
      parameters: Schema_optionalKey(Parameters),
      tags: Schema_optionalKey(RequestTagMap),
    }),
);

export type CreateDbParameterGroupInput =
  typeof CreateDbParameterGroupInput.Type;

export const CreateDbParameterGroupOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      id: DbParameterGroupId,
      name: DbParameterGroupName,
      arn: Arn,
      description: Schema_optionalKey(Schema_String),
      parameters: Schema_optionalKey(Parameters),
    }),
);

export type CreateDbParameterGroupOutput =
  typeof CreateDbParameterGroupOutput.Type;

export const GetDbParameterGroupOutput = CreateDbParameterGroupOutput;

export type GetDbParameterGroupOutput = typeof GetDbParameterGroupOutput.Type;
