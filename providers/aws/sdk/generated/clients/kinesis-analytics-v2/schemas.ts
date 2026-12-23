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
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9-_+/=]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^arn:", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[^\\u0000-\\u001F\\u007F]*$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[^-\\s<>&]*$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^UTF-8$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([01][0-9]|2[0-3]):[0-5][0-9]$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9/!-_.*'()]+$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(?=^\\$)(?=^\\S+$).*$", "u")),
);

export const InvalidApplicationConfigurationException =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Message: optionalKey(Schema_String),
    }),
  );

export type InvalidApplicationConfigurationException =
  typeof InvalidApplicationConfigurationException.Type;

export const InvalidArgumentException =
  InvalidApplicationConfigurationException;

export type InvalidArgumentException = typeof InvalidArgumentException.Type;

export const InvalidRequestException = InvalidApplicationConfigurationException;

export type InvalidRequestException = typeof InvalidRequestException.Type;

export const ResourceInUseException = InvalidApplicationConfigurationException;

export type ResourceInUseException = typeof ResourceInUseException.Type;

export const ResourceNotFoundException =
  InvalidApplicationConfigurationException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ConcurrentModificationException =
  InvalidApplicationConfigurationException;

export type ConcurrentModificationException =
  typeof ConcurrentModificationException.Type;

export const CodeValidationException = InvalidApplicationConfigurationException;

export type CodeValidationException = typeof CodeValidationException.Type;

export const LimitExceededException = InvalidApplicationConfigurationException;

export type LimitExceededException = typeof LimitExceededException.Type;

export const TooManyTagsException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(Schema_String),
  }),
);

export type TooManyTagsException = typeof TooManyTagsException.Type;

export const UnsupportedOperationException =
  InvalidApplicationConfigurationException;

export type UnsupportedOperationException =
  typeof UnsupportedOperationException.Type;

export const ResourceProvisionedThroughputExceededException =
  InvalidApplicationConfigurationException;

export type ResourceProvisionedThroughputExceededException =
  typeof ResourceProvisionedThroughputExceededException.Type;

export const UnableToDetectSchemaException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Message: optionalKey(Schema_String),
      RawInputRecords: optionalKey(Schema_Array(Schema_String)),
      ProcessedInputRecords: optionalKey(Schema_Array(Schema_String)),
    }),
);

export type UnableToDetectSchemaException =
  typeof UnableToDetectSchemaException.Type;

export const ServiceUnavailableException =
  InvalidApplicationConfigurationException;

export type ServiceUnavailableException =
  typeof ServiceUnavailableException.Type;

export const ApplicationName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern.annotate({ identifier: "ApplicationName" }),
  ),
);

export type ApplicationName = typeof ApplicationName.Type;

export const ConditionalToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(512),
    schemaPattern_2.annotate({ identifier: "ConditionalToken" }),
  ),
);

export type ConditionalToken = typeof ConditionalToken.Type;

export const ResourceARN = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048),
    schemaPattern_3.annotate({ identifier: "ResourceARN" }),
  ),
);

export type ResourceARN = typeof ResourceARN.Type;

export const OperationId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64).annotate({ identifier: "OperationId" }),
  ),
);

export type OperationId = typeof OperationId.Type;

export const Id = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(50),
    schemaPattern.annotate({ identifier: "Id" }),
  ),
);

export type Id = typeof Id.Type;

export const VpcConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SubnetIds: Schema_Array(Schema_String).check(
      isMinLength(1),
      isMaxLength(16),
    ),
    SecurityGroupIds: Schema_Array(Schema_String).check(
      isMinLength(1),
      isMaxLength(5),
    ),
  }).annotate({ identifier: "VpcConfiguration" }),
);

export type VpcConfiguration = typeof VpcConfiguration.Type;

export const ApplicationDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1024).annotate({ identifier: "ApplicationDescription" }),
  ),
);

export type ApplicationDescription = typeof ApplicationDescription.Type;

export const RuntimeEnvironment = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("SQL-1_0"),
    Literal("FLINK-1_6"),
    Literal("FLINK-1_8"),
    Literal("ZEPPELIN-FLINK-1_0"),
    Literal("FLINK-1_11"),
    Literal("FLINK-1_13"),
    Literal("ZEPPELIN-FLINK-2_0"),
    Literal("FLINK-1_15"),
    Literal("ZEPPELIN-FLINK-3_0"),
    Literal("FLINK-1_18"),
    Literal("FLINK-1_19"),
    Literal("FLINK-1_20"),
    Literal("FLINK-2_2"),
    Literal("FLINK-2_3"),
  ]).annotate({ identifier: "RuntimeEnvironment" }),
);

export type RuntimeEnvironment = typeof RuntimeEnvironment.Type;

export const RoleARN = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048),
    schemaPattern_3.annotate({ identifier: "RoleARN" }),
  ),
);

export type RoleARN = typeof RoleARN.Type;

export const ApplicationMode = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("STREAMING"), Literal("INTERACTIVE")]).annotate({
    identifier: "ApplicationMode",
  }),
);

export type ApplicationMode = typeof ApplicationMode.Type;

export const UrlType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("FLINK_DASHBOARD_URL"), Literal("ZEPPELIN_UI_URL")]).annotate({
    identifier: "UrlType",
  }),
);

export type UrlType = typeof UrlType.Type;

export const AuthorizedUrl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048).annotate({ identifier: "AuthorizedUrl" }),
  ),
);

export type AuthorizedUrl = typeof AuthorizedUrl.Type;

export const SnapshotName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern.annotate({ identifier: "SnapshotName" }),
  ),
);

export type SnapshotName = typeof SnapshotName.Type;

export const SnapshotV2Name = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(100),
    schemaPattern.annotate({ identifier: "SnapshotV2Name" }),
  ),
);

export type SnapshotV2Name = typeof SnapshotV2Name.Type;

export const SnapshotV2Description = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1024),
    schemaPattern_4.annotate({ identifier: "SnapshotV2Description" }),
  ),
);

export type SnapshotV2Description = typeof SnapshotV2Description.Type;

export const SnapshotArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048).annotate({ identifier: "SnapshotArn" }),
  ),
);

export type SnapshotArn = typeof SnapshotArn.Type;

export const SnapshotStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CREATING"),
    Literal("READY"),
    Literal("DELETING"),
    Literal("FAILED"),
  ]).annotate({ identifier: "SnapshotStatus" }),
);

export type SnapshotStatus = typeof SnapshotStatus.Type;

export const SnapshotOperationId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64).annotate({ identifier: "SnapshotOperationId" }),
  ),
);

export type SnapshotOperationId = typeof SnapshotOperationId.Type;

export const SnapshotOperationStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("IN_PROGRESS"),
    Literal("SUCCESSFUL"),
    Literal("FAILED"),
    Literal("CANCELLED"),
  ]).annotate({ identifier: "SnapshotOperationStatus" }),
);

export type SnapshotOperationStatus = typeof SnapshotOperationStatus.Type;

export const SnapshotFormat = /* @__PURE__ */ initializeSchema(() =>
  Literal("CANONICAL").annotate({ identifier: "SnapshotFormat" }),
);

export type SnapshotFormat = typeof SnapshotFormat.Type;

export const NextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(512).annotate({ identifier: "NextToken" }),
  ),
);

export type NextToken = typeof NextToken.Type;

export const Operation = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64).annotate({ identifier: "Operation" }),
  ),
);

export type Operation = typeof Operation.Type;

export const OperationStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("IN_PROGRESS"),
    Literal("CANCELLED"),
    Literal("SUCCESSFUL"),
    Literal("FAILED"),
  ]).annotate({ identifier: "OperationStatus" }),
);

export type OperationStatus = typeof OperationStatus.Type;

export const SnapshotOperation = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CreateSnapshot"),
    Literal("DeleteSnapshot"),
    Literal("ImportSnapshot"),
    Literal("ExportSnapshot"),
    Literal("SystemCreateSnapshot"),
  ]).annotate({ identifier: "SnapshotOperation" }),
);

export type SnapshotOperation = typeof SnapshotOperation.Type;

export const SnapshotInitiator = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("USER"), Literal("SYSTEM")]).annotate({
    identifier: "SnapshotInitiator",
  }),
);

export type SnapshotInitiator = typeof SnapshotInitiator.Type;

export const SnapshotInitiatorOperation = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CreateSnapshot"),
    Literal("ImportSnapshot"),
    Literal("SystemCreateSnapshot"),
  ]).annotate({ identifier: "SnapshotInitiatorOperation" }),
);

export type SnapshotInitiatorOperation = typeof SnapshotInitiatorOperation.Type;

export const KinesisAnalyticsARN = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048),
    schemaPattern_3.annotate({ identifier: "KinesisAnalyticsARN" }),
  ),
);

export type KinesisAnalyticsARN = typeof KinesisAnalyticsARN.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const LogStreamARN = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048),
    schemaPattern_3.annotate({ identifier: "LogStreamARN" }),
  ),
);

export type LogStreamARN = typeof LogStreamARN.Type;

export const InAppStreamName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(32),
    schemaPattern_5.annotate({ identifier: "InAppStreamName" }),
  ),
);

export type InAppStreamName = typeof InAppStreamName.Type;

export const InputParallelism = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Count: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(64).annotate({
          expected: "a value less than or equal to 64",
        }),
      ),
    ),
  }).annotate({ identifier: "InputParallelism" }),
);

export type InputParallelism = typeof InputParallelism.Type;

export const InAppTableName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(32).annotate({ identifier: "InAppTableName" }),
  ),
);

export type InAppTableName = typeof InAppTableName.Type;

export const ApplicationSystemRollbackConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RollbackEnabled: Schema_Boolean,
    }).annotate({ identifier: "ApplicationSystemRollbackConfiguration" }),
  );

export type ApplicationSystemRollbackConfiguration =
  typeof ApplicationSystemRollbackConfiguration.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256).annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const ApplicationStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("DELETING"),
    Literal("STARTING"),
    Literal("STOPPING"),
    Literal("READY"),
    Literal("RUNNING"),
    Literal("UPDATING"),
    Literal("AUTOSCALING"),
    Literal("FORCE_STOPPING"),
    Literal("ROLLING_BACK"),
    Literal("MAINTENANCE"),
    Literal("ROLLED_BACK"),
  ]).annotate({ identifier: "ApplicationStatus" }),
);

export type ApplicationStatus = typeof ApplicationStatus.Type;

export const ApplicationVersionChangeDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ApplicationVersionUpdatedFrom: Schema_Number.annotate({
        format: "int64",
      }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(999999999).annotate({
          expected: "a value less than or equal to 999999999",
        }),
      ),
      ApplicationVersionUpdatedTo: Schema_Number.annotate({
        format: "int64",
      }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(999999999).annotate({
          expected: "a value less than or equal to 999999999",
        }),
      ),
    }).annotate({ identifier: "ApplicationVersionChangeDetails" }),
);

export type ApplicationVersionChangeDetails =
  typeof ApplicationVersionChangeDetails.Type;

export const InputStartingPosition = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("NOW"),
    Literal("TRIM_HORIZON"),
    Literal("LAST_STOPPED_POINT"),
  ]).annotate({ identifier: "InputStartingPosition" }),
);

export type InputStartingPosition = typeof InputStartingPosition.Type;

export const BucketARN = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048),
    schemaPattern_3.annotate({ identifier: "BucketARN" }),
  ),
);

export type BucketARN = typeof BucketARN.Type;

export const FileKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024).annotate({ identifier: "FileKey" }),
  ),
);

export type FileKey = typeof FileKey.Type;

export const RecordEncoding = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(5),
    isMaxCodePoints(5),
    schemaPattern_6.annotate({ identifier: "RecordEncoding" }),
  ),
);

export type RecordEncoding = typeof RecordEncoding.Type;

export const StorageLocationType = /* @__PURE__ */ initializeSchema(() =>
  Literal("S3").annotate({ identifier: "StorageLocationType" }),
);

export type StorageLocationType = typeof StorageLocationType.Type;

export const KeyId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048).annotate({ identifier: "KeyId" }),
  ),
);

export type KeyId = typeof KeyId.Type;

export const KeyType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("AWS_OWNED_KEY"), Literal("CUSTOMER_MANAGED_KEY")]).annotate({
    identifier: "KeyType",
  }),
);

export type KeyType = typeof KeyType.Type;

export const FlinkRunConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AllowNonRestoredState: optionalKey(Schema_Boolean),
  }).annotate({ identifier: "FlinkRunConfiguration" }),
);

export type FlinkRunConfiguration = typeof FlinkRunConfiguration.Type;

export const ApplicationSystemRollbackConfigurationUpdate =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RollbackEnabledUpdate: Schema_Boolean,
    }).annotate({ identifier: "ApplicationSystemRollbackConfigurationUpdate" }),
  );

export type ApplicationSystemRollbackConfigurationUpdate =
  typeof ApplicationSystemRollbackConfigurationUpdate.Type;

export const ApplicationMaintenanceWindowStartTime =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinCodePoints(5),
      isMaxCodePoints(5),
      schemaPattern_7.annotate({
        identifier: "ApplicationMaintenanceWindowStartTime",
      }),
    ),
  );

export type ApplicationMaintenanceWindowStartTime =
  typeof ApplicationMaintenanceWindowStartTime.Type;

export const ApplicationMaintenanceWindowEndTime =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinCodePoints(5),
      isMaxCodePoints(5),
      schemaPattern_7.annotate({
        identifier: "ApplicationMaintenanceWindowEndTime",
      }),
    ),
  );

export type ApplicationMaintenanceWindowEndTime =
  typeof ApplicationMaintenanceWindowEndTime.Type;

export const RecordFormatType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("JSON"), Literal("CSV")]).annotate({
    identifier: "RecordFormatType",
  }),
);

export type RecordFormatType = typeof RecordFormatType.Type;

export const CodeContentType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("PLAINTEXT"), Literal("ZIPFILE")]).annotate({
    identifier: "CodeContentType",
  }),
);

export type CodeContentType = typeof CodeContentType.Type;

export const SnapshotMode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("APPLICATION_SNAPSHOTS_LEGACY"),
    Literal("ENHANCED_SNAPSHOTS"),
  ]).annotate({ identifier: "SnapshotMode" }),
);

export type SnapshotMode = typeof SnapshotMode.Type;

export const ApplicationSystemRollbackConfigurationDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RollbackEnabled: Schema_Boolean,
    }).annotate({
      identifier: "ApplicationSystemRollbackConfigurationDescription",
    }),
  );

export type ApplicationSystemRollbackConfigurationDescription =
  typeof ApplicationSystemRollbackConfigurationDescription.Type;

export const RecordColumnName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_5.annotate({ identifier: "RecordColumnName" }),
  ),
);

export type RecordColumnName = typeof RecordColumnName.Type;

export const RecordColumnMapping = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(65535).annotate({ identifier: "RecordColumnMapping" }),
  ),
);

export type RecordColumnMapping = typeof RecordColumnMapping.Type;

export const RecordColumnSqlType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(100).annotate({ identifier: "RecordColumnSqlType" }),
  ),
);

export type RecordColumnSqlType = typeof RecordColumnSqlType.Type;

export const KeyPrefix = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(200).annotate({ identifier: "KeyPrefix" }),
  ),
);

export type KeyPrefix = typeof KeyPrefix.Type;

export const ApplicationRestoreType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("SKIP_RESTORE_FROM_SNAPSHOT"),
    Literal("RESTORE_FROM_LATEST_SNAPSHOT"),
    Literal("RESTORE_FROM_CUSTOM_SNAPSHOT"),
  ]).annotate({ identifier: "ApplicationRestoreType" }),
);

export type ApplicationRestoreType = typeof ApplicationRestoreType.Type;

export const ConfigurationType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("DEFAULT"), Literal("CUSTOM")]).annotate({
    identifier: "ConfigurationType",
  }),
);

export type ConfigurationType = typeof ConfigurationType.Type;

export const MetricsLevel = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("APPLICATION"),
    Literal("TASK"),
    Literal("OPERATOR"),
    Literal("PARALLELISM"),
  ]).annotate({ identifier: "MetricsLevel" }),
);

export type MetricsLevel = typeof MetricsLevel.Type;

export const LogLevel = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("INFO"),
    Literal("WARN"),
    Literal("ERROR"),
    Literal("DEBUG"),
  ]).annotate({ identifier: "LogLevel" }),
);

export type LogLevel = typeof LogLevel.Type;

export const TextContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(102400).annotate({ identifier: "TextContent" }),
  ),
);

export type TextContent = typeof TextContent.Type;

export const ZipFileContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(52428800).annotate({ identifier: "ZipFileContent" }),
  ),
);

export type ZipFileContent = typeof ZipFileContent.Type;

export const ArtifactType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("UDF"), Literal("DEPENDENCY_JAR")]).annotate({
    identifier: "ArtifactType",
  }),
);

export type ArtifactType = typeof ArtifactType.Type;

export const ErrorString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(512).annotate({ identifier: "ErrorString" }),
  ),
);

export type ErrorString = typeof ErrorString.Type;

export const SnapshotOperationErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(512).annotate({ identifier: "SnapshotOperationErrorCode" }),
  ),
);

export type SnapshotOperationErrorCode = typeof SnapshotOperationErrorCode.Type;

export const InputParallelismUpdate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CountUpdate: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(64).annotate({
        expected: "a value less than or equal to 64",
      }),
    ),
  }).annotate({ identifier: "InputParallelismUpdate" }),
);

export type InputParallelismUpdate = typeof InputParallelismUpdate.Type;

export const PropertyValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048).annotate({ identifier: "PropertyValue" }),
  ),
);

export type PropertyValue = typeof PropertyValue.Type;

export const ObjectVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1024).annotate({ identifier: "ObjectVersion" }),
  ),
);

export type ObjectVersion = typeof ObjectVersion.Type;

export const DatabaseARN = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048),
    schemaPattern_3.annotate({ identifier: "DatabaseARN" }),
  ),
);

export type DatabaseARN = typeof DatabaseARN.Type;

export const BasePath = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024),
    schemaPattern_8.annotate({ identifier: "BasePath" }),
  ),
);

export type BasePath = typeof BasePath.Type;

export const MavenGroupId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern.annotate({ identifier: "MavenGroupId" }),
  ),
);

export type MavenGroupId = typeof MavenGroupId.Type;

export const MavenArtifactId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern.annotate({ identifier: "MavenArtifactId" }),
  ),
);

export type MavenArtifactId = typeof MavenArtifactId.Type;

export const MavenVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern.annotate({ identifier: "MavenVersion" }),
  ),
);

export type MavenVersion = typeof MavenVersion.Type;

export const CodeMD5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(128),
    isMaxCodePoints(128).annotate({ identifier: "CodeMD5" }),
  ),
);

export type CodeMD5 = typeof CodeMD5.Type;

export const RecordRowPath = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(65535),
    schemaPattern_9.annotate({ identifier: "RecordRowPath" }),
  ),
);

export type RecordRowPath = typeof RecordRowPath.Type;

export const RecordRowDelimiter = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024).annotate({ identifier: "RecordRowDelimiter" }),
  ),
);

export type RecordRowDelimiter = typeof RecordRowDelimiter.Type;

export const RecordColumnDelimiter = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024).annotate({ identifier: "RecordColumnDelimiter" }),
  ),
);

export type RecordColumnDelimiter = typeof RecordColumnDelimiter.Type;

export const DeleteApplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ApplicationName: ApplicationName,
    CreateTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }),
);

export type DeleteApplicationRequest = typeof DeleteApplicationRequest.Type;

export const DescribeApplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ApplicationName: ApplicationName,
    IncludeAdditionalDetails: optionalKey(Schema_Boolean),
  }),
);

export type DescribeApplicationRequest = typeof DescribeApplicationRequest.Type;

export const DescribeApplicationVersionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ApplicationName: ApplicationName,
      ApplicationVersionId: Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(999999999).annotate({
          expected: "a value less than or equal to 999999999",
        }),
      ),
    }),
  );

export type DescribeApplicationVersionRequest =
  typeof DescribeApplicationVersionRequest.Type;

export const ListApplicationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Limit: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
    ),
    NextToken: optionalKey(ApplicationName),
  }),
);

export type ListApplicationsRequest = typeof ListApplicationsRequest.Type;

export const RollbackApplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ApplicationName: ApplicationName,
    CurrentApplicationVersionId: Schema_Number.annotate({
      format: "int64",
    }).check(
      isInt(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(999999999).annotate({
        expected: "a value less than or equal to 999999999",
      }),
    ),
  }),
);

export type RollbackApplicationRequest = typeof RollbackApplicationRequest.Type;

export const StopApplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ApplicationName: ApplicationName,
    Force: optionalKey(Schema_Boolean),
  }),
);

export type StopApplicationRequest = typeof StopApplicationRequest.Type;

export const SourceApplicationDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ApplicationName: ApplicationName,
      ApplicationCreationTimestamp: Schema_Number.annotate({
        format: "double",
      }).check(Schema_isFinite()),
      ApplicationVersionId: Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(999999999).annotate({
          expected: "a value less than or equal to 999999999",
        }),
      ),
    }).annotate({ identifier: "SourceApplicationDescription" }),
);

export type SourceApplicationDescription =
  typeof SourceApplicationDescription.Type;

export const DeleteApplicationInputProcessingConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ApplicationARN: optionalKey(ResourceARN),
      ApplicationVersionId: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(999999999).annotate({
            expected: "a value less than or equal to 999999999",
          }),
        ),
      ),
    }),
  );

export type DeleteApplicationInputProcessingConfigurationResponse =
  typeof DeleteApplicationInputProcessingConfigurationResponse.Type;

export const DeleteApplicationOutputResponse =
  DeleteApplicationInputProcessingConfigurationResponse;

export type DeleteApplicationOutputResponse =
  typeof DeleteApplicationOutputResponse.Type;

export const DeleteApplicationReferenceDataSourceResponse =
  DeleteApplicationInputProcessingConfigurationResponse;

export type DeleteApplicationReferenceDataSourceResponse =
  typeof DeleteApplicationReferenceDataSourceResponse.Type;

export const KinesisStreamsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceARN: ResourceARN,
  }).annotate({ identifier: "KinesisStreamsInput" }),
);

export type KinesisStreamsInput = typeof KinesisStreamsInput.Type;

export const KinesisFirehoseInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceARN: ResourceARN,
  }).annotate({ identifier: "KinesisFirehoseInput" }),
);

export type KinesisFirehoseInput = typeof KinesisFirehoseInput.Type;

export const InputLambdaProcessor = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceARN: ResourceARN,
  }).annotate({ identifier: "InputLambdaProcessor" }),
);

export type InputLambdaProcessor = typeof InputLambdaProcessor.Type;

export const KinesisStreamsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceARN: ResourceARN,
  }).annotate({ identifier: "KinesisStreamsOutput" }),
);

export type KinesisStreamsOutput = typeof KinesisStreamsOutput.Type;

export const KinesisFirehoseOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceARN: ResourceARN,
  }).annotate({ identifier: "KinesisFirehoseOutput" }),
);

export type KinesisFirehoseOutput = typeof KinesisFirehoseOutput.Type;

export const LambdaOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceARN: ResourceARN,
  }).annotate({ identifier: "LambdaOutput" }),
);

export type LambdaOutput = typeof LambdaOutput.Type;

export const KinesisStreamsInputUpdate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceARNUpdate: ResourceARN,
  }).annotate({ identifier: "KinesisStreamsInputUpdate" }),
);

export type KinesisStreamsInputUpdate = typeof KinesisStreamsInputUpdate.Type;

export const KinesisFirehoseInputUpdate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceARNUpdate: ResourceARN,
  }).annotate({ identifier: "KinesisFirehoseInputUpdate" }),
);

export type KinesisFirehoseInputUpdate = typeof KinesisFirehoseInputUpdate.Type;

export const KinesisStreamsOutputUpdate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceARNUpdate: ResourceARN,
  }).annotate({ identifier: "KinesisStreamsOutputUpdate" }),
);

export type KinesisStreamsOutputUpdate = typeof KinesisStreamsOutputUpdate.Type;

export const KinesisFirehoseOutputUpdate = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ResourceARNUpdate: ResourceARN,
    }).annotate({ identifier: "KinesisFirehoseOutputUpdate" }),
);

export type KinesisFirehoseOutputUpdate =
  typeof KinesisFirehoseOutputUpdate.Type;

export const LambdaOutputUpdate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceARNUpdate: ResourceARN,
  }).annotate({ identifier: "LambdaOutputUpdate" }),
);

export type LambdaOutputUpdate = typeof LambdaOutputUpdate.Type;

export const InputLambdaProcessorUpdate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceARNUpdate: ResourceARN,
  }).annotate({ identifier: "InputLambdaProcessorUpdate" }),
);

export type InputLambdaProcessorUpdate = typeof InputLambdaProcessorUpdate.Type;

export const DeleteApplicationVpcConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ApplicationARN: optionalKey(ResourceARN),
      ApplicationVersionId: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(999999999).annotate({
            expected: "a value less than or equal to 999999999",
          }),
        ),
      ),
      OperationId: optionalKey(OperationId),
    }),
  );

export type DeleteApplicationVpcConfigurationResponse =
  typeof DeleteApplicationVpcConfigurationResponse.Type;

export const DescribeApplicationOperationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ApplicationName: ApplicationName,
      OperationId: OperationId,
    }),
  );

export type DescribeApplicationOperationRequest =
  typeof DescribeApplicationOperationRequest.Type;

export const StartApplicationResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    OperationId: optionalKey(OperationId),
  }),
);

export type StartApplicationResponse = typeof StartApplicationResponse.Type;

export const StopApplicationResponse = StartApplicationResponse;

export type StopApplicationResponse = typeof StopApplicationResponse.Type;

export const ApplicationOperationDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ApplicationOperationId: optionalKey(OperationId),
      ApplicationName: optionalKey(ApplicationName),
    }).annotate({ identifier: "ApplicationOperationDescription" }),
);

export type ApplicationOperationDescription =
  typeof ApplicationOperationDescription.Type;

export const DeleteApplicationCloudWatchLoggingOptionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ApplicationName: ApplicationName,
      CurrentApplicationVersionId: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(999999999).annotate({
            expected: "a value less than or equal to 999999999",
          }),
        ),
      ),
      CloudWatchLoggingOptionId: Id,
      ConditionalToken: optionalKey(ConditionalToken),
    }),
  );

export type DeleteApplicationCloudWatchLoggingOptionRequest =
  typeof DeleteApplicationCloudWatchLoggingOptionRequest.Type;

export const DeleteApplicationInputProcessingConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ApplicationName: ApplicationName,
      CurrentApplicationVersionId: Schema_Number.annotate({
        format: "int64",
      }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(999999999).annotate({
          expected: "a value less than or equal to 999999999",
        }),
      ),
      InputId: Id,
    }),
  );

export type DeleteApplicationInputProcessingConfigurationRequest =
  typeof DeleteApplicationInputProcessingConfigurationRequest.Type;

export const DeleteApplicationOutputRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ApplicationName: ApplicationName,
      CurrentApplicationVersionId: Schema_Number.annotate({
        format: "int64",
      }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(999999999).annotate({
          expected: "a value less than or equal to 999999999",
        }),
      ),
      OutputId: Id,
    }),
);

export type DeleteApplicationOutputRequest =
  typeof DeleteApplicationOutputRequest.Type;

export const DeleteApplicationReferenceDataSourceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ApplicationName: ApplicationName,
      CurrentApplicationVersionId: Schema_Number.annotate({
        format: "int64",
      }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(999999999).annotate({
          expected: "a value less than or equal to 999999999",
        }),
      ),
      ReferenceId: Id,
    }),
  );

export type DeleteApplicationReferenceDataSourceRequest =
  typeof DeleteApplicationReferenceDataSourceRequest.Type;

export const DeleteApplicationVpcConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ApplicationName: ApplicationName,
      CurrentApplicationVersionId: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(999999999).annotate({
            expected: "a value less than or equal to 999999999",
          }),
        ),
      ),
      VpcConfigurationId: Id,
      ConditionalToken: optionalKey(ConditionalToken),
    }),
  );

export type DeleteApplicationVpcConfigurationRequest =
  typeof DeleteApplicationVpcConfigurationRequest.Type;

export const VpcConfigurationDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      VpcConfigurationId: Id,
      VpcId: Schema_String,
      SubnetIds: Schema_Array(Schema_String).check(
        isMinLength(1),
        isMaxLength(16),
      ),
      SecurityGroupIds: Schema_Array(Schema_String).check(
        isMinLength(1),
        isMaxLength(5),
      ),
    }).annotate({ identifier: "VpcConfigurationDescription" }),
);

export type VpcConfigurationDescription =
  typeof VpcConfigurationDescription.Type;

export const VpcConfigurationUpdate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    VpcConfigurationId: Id,
    SubnetIdUpdates: optionalKey(
      Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(16)),
    ),
    SecurityGroupIdUpdates: optionalKey(
      Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(5)),
    ),
  }).annotate({ identifier: "VpcConfigurationUpdate" }),
);

export type VpcConfigurationUpdate = typeof VpcConfigurationUpdate.Type;

export const AddApplicationVpcConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ApplicationName: ApplicationName,
      CurrentApplicationVersionId: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(999999999).annotate({
            expected: "a value less than or equal to 999999999",
          }),
        ),
      ),
      VpcConfiguration: VpcConfiguration,
      ConditionalToken: optionalKey(ConditionalToken),
    }),
  );

export type AddApplicationVpcConfigurationRequest =
  typeof AddApplicationVpcConfigurationRequest.Type;

export const KinesisStreamsInputDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ResourceARN: ResourceARN,
      RoleARN: optionalKey(RoleARN),
    }).annotate({ identifier: "KinesisStreamsInputDescription" }),
);

export type KinesisStreamsInputDescription =
  typeof KinesisStreamsInputDescription.Type;

export const KinesisFirehoseInputDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ResourceARN: ResourceARN,
      RoleARN: optionalKey(RoleARN),
    }).annotate({ identifier: "KinesisFirehoseInputDescription" }),
);

export type KinesisFirehoseInputDescription =
  typeof KinesisFirehoseInputDescription.Type;

export const InputLambdaProcessorDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ResourceARN: ResourceARN,
      RoleARN: optionalKey(RoleARN),
    }).annotate({ identifier: "InputLambdaProcessorDescription" }),
);

export type InputLambdaProcessorDescription =
  typeof InputLambdaProcessorDescription.Type;

export const KinesisStreamsOutputDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ResourceARN: ResourceARN,
      RoleARN: optionalKey(RoleARN),
    }).annotate({ identifier: "KinesisStreamsOutputDescription" }),
);

export type KinesisStreamsOutputDescription =
  typeof KinesisStreamsOutputDescription.Type;

export const KinesisFirehoseOutputDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ResourceARN: ResourceARN,
      RoleARN: optionalKey(RoleARN),
    }).annotate({ identifier: "KinesisFirehoseOutputDescription" }),
  );

export type KinesisFirehoseOutputDescription =
  typeof KinesisFirehoseOutputDescription.Type;

export const LambdaOutputDescription = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceARN: ResourceARN,
    RoleARN: optionalKey(RoleARN),
  }).annotate({ identifier: "LambdaOutputDescription" }),
);

export type LambdaOutputDescription = typeof LambdaOutputDescription.Type;

export const CreateApplicationPresignedUrlRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ApplicationName: ApplicationName,
      UrlType: UrlType,
      SessionExpirationDurationInSeconds: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1800).annotate({
            expected: "a value greater than or equal to 1800",
          }),
          isLessThanOrEqualTo(43200).annotate({
            expected: "a value less than or equal to 43200",
          }),
        ),
      ),
    }),
  );

export type CreateApplicationPresignedUrlRequest =
  typeof CreateApplicationPresignedUrlRequest.Type;

export const CreateApplicationPresignedUrlResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AuthorizedUrl: optionalKey(AuthorizedUrl),
    }),
  );

export type CreateApplicationPresignedUrlResponse =
  typeof CreateApplicationPresignedUrlResponse.Type;

export const CreateApplicationSnapshotRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ApplicationName: ApplicationName,
      SnapshotName: SnapshotName,
    }),
  );

export type CreateApplicationSnapshotRequest =
  typeof CreateApplicationSnapshotRequest.Type;

export const DeleteApplicationSnapshotRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ApplicationName: ApplicationName,
      SnapshotName: SnapshotName,
      SnapshotCreationTimestamp: Schema_Number.annotate({
        format: "double",
      }).check(Schema_isFinite()),
    }),
  );

export type DeleteApplicationSnapshotRequest =
  typeof DeleteApplicationSnapshotRequest.Type;

export const DescribeApplicationSnapshotRequest =
  CreateApplicationSnapshotRequest;

export type DescribeApplicationSnapshotRequest =
  typeof DescribeApplicationSnapshotRequest.Type;

export const DeleteSnapshotRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SnapshotName: SnapshotV2Name,
    SnapshotCreationTimestamp: Schema_Number.annotate({
      format: "double",
    }).check(Schema_isFinite()),
  }),
);

export type DeleteSnapshotRequest = typeof DeleteSnapshotRequest.Type;

export const DescribeSnapshotRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SnapshotName: SnapshotV2Name,
  }),
);

export type DescribeSnapshotRequest = typeof DescribeSnapshotRequest.Type;

export const DescribeSnapshotOperationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SnapshotName: SnapshotV2Name,
      SnapshotOperationId: SnapshotOperationId,
    }),
  );

export type DescribeSnapshotOperationRequest =
  typeof DescribeSnapshotOperationRequest.Type;

export const CreateSnapshotResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SnapshotArn: SnapshotArn,
    SnapshotStatus: SnapshotStatus,
    SnapshotOperationId: SnapshotOperationId,
    SnapshotOperationStatus: SnapshotOperationStatus,
  }),
);

export type CreateSnapshotResponse = typeof CreateSnapshotResponse.Type;

export const DeleteSnapshotResponse = CreateSnapshotResponse;

export type DeleteSnapshotResponse = typeof DeleteSnapshotResponse.Type;

export const ExportSnapshotResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SnapshotOperationId: SnapshotOperationId,
    SnapshotOperationStatus: SnapshotOperationStatus,
  }),
);

export type ExportSnapshotResponse = typeof ExportSnapshotResponse.Type;

export const ImportSnapshotResponse = CreateSnapshotResponse;

export type ImportSnapshotResponse = typeof ImportSnapshotResponse.Type;

export const ListApplicationSnapshotsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ApplicationName: ApplicationName,
      Limit: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
      NextToken: optionalKey(NextToken),
    }),
);

export type ListApplicationSnapshotsRequest =
  typeof ListApplicationSnapshotsRequest.Type;

export const ListApplicationVersionsRequest = ListApplicationSnapshotsRequest;

export type ListApplicationVersionsRequest =
  typeof ListApplicationVersionsRequest.Type;

export const ListApplicationOperationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ApplicationName: ApplicationName,
      Limit: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
      NextToken: optionalKey(NextToken),
      Operation: optionalKey(Operation),
      OperationStatus: optionalKey(OperationStatus),
    }),
  );

export type ListApplicationOperationsRequest =
  typeof ListApplicationOperationsRequest.Type;

export const ApplicationOperationInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Operation: optionalKey(Operation),
    OperationId: optionalKey(OperationId),
    StartTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EndTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    OperationStatus: optionalKey(OperationStatus),
  }).annotate({ identifier: "ApplicationOperationInfo" }),
);

export type ApplicationOperationInfo = typeof ApplicationOperationInfo.Type;

export const ListSnapshotOperationsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SnapshotName: SnapshotV2Name,
      SnapshotOperation: optionalKey(SnapshotOperation),
      SnapshotOperationStatus: optionalKey(SnapshotOperationStatus),
      Limit: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
      NextToken: optionalKey(NextToken),
    }),
);

export type ListSnapshotOperationsRequest =
  typeof ListSnapshotOperationsRequest.Type;

export const SnapshotOperationInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SnapshotOperationId: SnapshotOperationId,
    SnapshotOperation: SnapshotOperation,
    SnapshotOperationStatus: SnapshotOperationStatus,
    StartTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EndTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "SnapshotOperationInfo" }),
);

export type SnapshotOperationInfo = typeof SnapshotOperationInfo.Type;

export const ListSnapshotsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SourceApplicationName: optionalKey(ApplicationName),
    SnapshotInitiator: optionalKey(SnapshotInitiator),
    SnapshotInitiatorOperation: optionalKey(SnapshotInitiatorOperation),
    SnapshotStatus: optionalKey(SnapshotStatus),
    Limit: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
    ),
    NextToken: optionalKey(NextToken),
  }),
);

export type ListSnapshotsRequest = typeof ListSnapshotsRequest.Type;

export const SnapshotInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SnapshotName: SnapshotV2Name,
    SnapshotArn: SnapshotArn,
    SnapshotStatus: SnapshotStatus,
    SnapshotCreationTimestamp: Schema_Number.annotate({
      format: "double",
    }).check(Schema_isFinite()),
    SnapshotInitiator: SnapshotInitiator,
    SnapshotInitiatorOperation: SnapshotInitiatorOperation,
    SourceApplicationName: optionalKey(ApplicationName),
    SnapshotFormat: SnapshotFormat,
  }).annotate({ identifier: "SnapshotInfo" }),
);

export type SnapshotInfo = typeof SnapshotInfo.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceARN: KinesisAnalyticsARN,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceARN: KinesisAnalyticsARN,
    TagKeys: Schema_Array(TagKey).check(isMinLength(1), isMaxLength(200)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const CloudWatchLoggingOption = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LogStreamARN: LogStreamARN,
  }).annotate({ identifier: "CloudWatchLoggingOption" }),
);

export type CloudWatchLoggingOption = typeof CloudWatchLoggingOption.Type;

export const CloudWatchLoggingOptionDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CloudWatchLoggingOptionId: optionalKey(Id),
      LogStreamARN: LogStreamARN,
      RoleARN: optionalKey(RoleARN),
    }).annotate({ identifier: "CloudWatchLoggingOptionDescription" }),
  );

export type CloudWatchLoggingOptionDescription =
  typeof CloudWatchLoggingOptionDescription.Type;

export const CloudWatchLoggingOptionUpdate = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CloudWatchLoggingOptionId: Id,
      LogStreamARNUpdate: optionalKey(LogStreamARN),
    }).annotate({ identifier: "CloudWatchLoggingOptionUpdate" }),
);

export type CloudWatchLoggingOptionUpdate =
  typeof CloudWatchLoggingOptionUpdate.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: TagKey,
    Value: optionalKey(TagValue),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const ApplicationVersionSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ApplicationVersionId: Schema_Number.annotate({ format: "int64" }).check(
      isInt(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(999999999).annotate({
        expected: "a value less than or equal to 999999999",
      }),
    ),
    ApplicationStatus: ApplicationStatus,
  }).annotate({ identifier: "ApplicationVersionSummary" }),
);

export type ApplicationVersionSummary = typeof ApplicationVersionSummary.Type;

export const ApplicationSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ApplicationName: ApplicationName,
    ApplicationARN: ResourceARN,
    ApplicationStatus: ApplicationStatus,
    ApplicationVersionId: Schema_Number.annotate({ format: "int64" }).check(
      isInt(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(999999999).annotate({
        expected: "a value less than or equal to 999999999",
      }),
    ),
    RuntimeEnvironment: RuntimeEnvironment,
    ApplicationMode: optionalKey(ApplicationMode),
  }).annotate({ identifier: "ApplicationSummary" }),
);

export type ApplicationSummary = typeof ApplicationSummary.Type;

export const InputStartingPositionConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InputStartingPosition: optionalKey(InputStartingPosition),
    }).annotate({ identifier: "InputStartingPositionConfiguration" }),
  );

export type InputStartingPositionConfiguration =
  typeof InputStartingPositionConfiguration.Type;

export const S3Configuration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BucketARN: BucketARN,
    FileKey: FileKey,
  }).annotate({ identifier: "S3Configuration" }),
);

export type S3Configuration = typeof S3Configuration.Type;

export const S3ReferenceDataSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BucketARN: optionalKey(BucketARN),
    FileKey: optionalKey(FileKey),
  }).annotate({ identifier: "S3ReferenceDataSource" }),
);

export type S3ReferenceDataSource = typeof S3ReferenceDataSource.Type;

export const S3ReferenceDataSourceDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      BucketARN: BucketARN,
      FileKey: FileKey,
      ReferenceRoleARN: optionalKey(RoleARN),
    }).annotate({ identifier: "S3ReferenceDataSourceDescription" }),
  );

export type S3ReferenceDataSourceDescription =
  typeof S3ReferenceDataSourceDescription.Type;

export const S3ReferenceDataSourceUpdate = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      BucketARNUpdate: optionalKey(BucketARN),
      FileKeyUpdate: optionalKey(FileKey),
    }).annotate({ identifier: "S3ReferenceDataSourceUpdate" }),
);

export type S3ReferenceDataSourceUpdate =
  typeof S3ReferenceDataSourceUpdate.Type;

export const SnapshotEncryptionConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      KeyId: optionalKey(KeyId),
      KeyType: KeyType,
    }).annotate({ identifier: "SnapshotEncryptionConfiguration" }),
);

export type SnapshotEncryptionConfiguration =
  typeof SnapshotEncryptionConfiguration.Type;

export const ApplicationEncryptionConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      KeyId: optionalKey(KeyId),
      KeyType: KeyType,
    }).annotate({ identifier: "ApplicationEncryptionConfiguration" }),
  );

export type ApplicationEncryptionConfiguration =
  typeof ApplicationEncryptionConfiguration.Type;

export const ApplicationEncryptionConfigurationDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      KeyId: optionalKey(KeyId),
      KeyType: KeyType,
    }).annotate({
      identifier: "ApplicationEncryptionConfigurationDescription",
    }),
  );

export type ApplicationEncryptionConfigurationDescription =
  typeof ApplicationEncryptionConfigurationDescription.Type;

export const EncryptionConfigurationDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      KeyId: optionalKey(KeyId),
      KeyType: KeyType,
    }).annotate({ identifier: "EncryptionConfigurationDescription" }),
  );

export type EncryptionConfigurationDescription =
  typeof EncryptionConfigurationDescription.Type;

export const ApplicationEncryptionConfigurationUpdate =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      KeyIdUpdate: optionalKey(KeyId),
      KeyTypeUpdate: KeyType,
    }).annotate({ identifier: "ApplicationEncryptionConfigurationUpdate" }),
  );

export type ApplicationEncryptionConfigurationUpdate =
  typeof ApplicationEncryptionConfigurationUpdate.Type;

export const ApplicationMaintenanceConfigurationUpdate =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ApplicationMaintenanceWindowStartTimeUpdate:
        ApplicationMaintenanceWindowStartTime,
    }).annotate({ identifier: "ApplicationMaintenanceConfigurationUpdate" }),
  );

export type ApplicationMaintenanceConfigurationUpdate =
  typeof ApplicationMaintenanceConfigurationUpdate.Type;

export const ApplicationMaintenanceConfigurationDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ApplicationMaintenanceWindowStartTime:
        ApplicationMaintenanceWindowStartTime,
      ApplicationMaintenanceWindowEndTime: ApplicationMaintenanceWindowEndTime,
    }).annotate({
      identifier: "ApplicationMaintenanceConfigurationDescription",
    }),
  );

export type ApplicationMaintenanceConfigurationDescription =
  typeof ApplicationMaintenanceConfigurationDescription.Type;

export const DestinationSchema = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RecordFormatType: RecordFormatType,
  }).annotate({ identifier: "DestinationSchema" }),
);

export type DestinationSchema = typeof DestinationSchema.Type;

export const ApplicationSnapshotConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SnapshotsEnabled: Schema_Boolean,
      SnapshotMode: optionalKey(SnapshotMode),
    }).annotate({ identifier: "ApplicationSnapshotConfiguration" }),
  );

export type ApplicationSnapshotConfiguration =
  typeof ApplicationSnapshotConfiguration.Type;

export const ApplicationSnapshotConfigurationUpdate =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SnapshotsEnabledUpdate: Schema_Boolean,
      SnapshotModeUpdate: optionalKey(SnapshotMode),
    }).annotate({ identifier: "ApplicationSnapshotConfigurationUpdate" }),
  );

export type ApplicationSnapshotConfigurationUpdate =
  typeof ApplicationSnapshotConfigurationUpdate.Type;

export const ApplicationSnapshotConfigurationDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SnapshotsEnabled: Schema_Boolean,
      SnapshotMode: optionalKey(SnapshotMode),
    }).annotate({ identifier: "ApplicationSnapshotConfigurationDescription" }),
  );

export type ApplicationSnapshotConfigurationDescription =
  typeof ApplicationSnapshotConfigurationDescription.Type;

export const RecordColumn = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: RecordColumnName,
    Mapping: optionalKey(RecordColumnMapping),
    SqlType: RecordColumnSqlType,
  }).annotate({ identifier: "RecordColumn" }),
);

export type RecordColumn = typeof RecordColumn.Type;

export const S3PrefixLocation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BucketARN: BucketARN,
    KeyPrefix: KeyPrefix,
  }).annotate({ identifier: "S3PrefixLocation" }),
);

export type S3PrefixLocation = typeof S3PrefixLocation.Type;

export const SnapshotOperationS3PrefixLocation =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      BucketARN: BucketARN,
      KeyPrefix: KeyPrefix,
      ExportedPrefix: optionalKey(KeyPrefix),
    }).annotate({ identifier: "SnapshotOperationS3PrefixLocation" }),
  );

export type SnapshotOperationS3PrefixLocation =
  typeof SnapshotOperationS3PrefixLocation.Type;

export const ApplicationRestoreConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ApplicationRestoreType: ApplicationRestoreType,
      SnapshotName: optionalKey(SnapshotName),
      SnapshotArn: optionalKey(SnapshotArn),
    }).annotate({ identifier: "ApplicationRestoreConfiguration" }),
);

export type ApplicationRestoreConfiguration =
  typeof ApplicationRestoreConfiguration.Type;

export const CheckpointConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ConfigurationType: ConfigurationType,
    CheckpointingEnabled: optionalKey(Schema_Boolean),
    CheckpointInterval: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    MinPauseBetweenCheckpoints: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "CheckpointConfiguration" }),
);

export type CheckpointConfiguration = typeof CheckpointConfiguration.Type;

export const ParallelismConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ConfigurationType: ConfigurationType,
    Parallelism: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    ParallelismPerKPU: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    AutoScalingEnabled: optionalKey(Schema_Boolean),
  }).annotate({ identifier: "ParallelismConfiguration" }),
);

export type ParallelismConfiguration = typeof ParallelismConfiguration.Type;

export const CheckpointConfigurationUpdate = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ConfigurationTypeUpdate: optionalKey(ConfigurationType),
      CheckpointingEnabledUpdate: optionalKey(Schema_Boolean),
      CheckpointIntervalUpdate: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      MinPauseBetweenCheckpointsUpdate: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    }).annotate({ identifier: "CheckpointConfigurationUpdate" }),
);

export type CheckpointConfigurationUpdate =
  typeof CheckpointConfigurationUpdate.Type;

export const ParallelismConfigurationUpdate = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ConfigurationTypeUpdate: optionalKey(ConfigurationType),
      ParallelismUpdate: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      ParallelismPerKPUUpdate: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      AutoScalingEnabledUpdate: optionalKey(Schema_Boolean),
    }).annotate({ identifier: "ParallelismConfigurationUpdate" }),
);

export type ParallelismConfigurationUpdate =
  typeof ParallelismConfigurationUpdate.Type;

export const CheckpointConfigurationDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConfigurationType: optionalKey(ConfigurationType),
      CheckpointingEnabled: optionalKey(Schema_Boolean),
      CheckpointInterval: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      MinPauseBetweenCheckpoints: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    }).annotate({ identifier: "CheckpointConfigurationDescription" }),
  );

export type CheckpointConfigurationDescription =
  typeof CheckpointConfigurationDescription.Type;

export const ParallelismConfigurationDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConfigurationType: optionalKey(ConfigurationType),
      Parallelism: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      ParallelismPerKPU: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      CurrentParallelism: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      AutoScalingEnabled: optionalKey(Schema_Boolean),
    }).annotate({ identifier: "ParallelismConfigurationDescription" }),
  );

export type ParallelismConfigurationDescription =
  typeof ParallelismConfigurationDescription.Type;

export const MonitoringConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ConfigurationType: ConfigurationType,
    MetricsLevel: optionalKey(MetricsLevel),
    LogLevel: optionalKey(LogLevel),
  }).annotate({ identifier: "MonitoringConfiguration" }),
);

export type MonitoringConfiguration = typeof MonitoringConfiguration.Type;

export const ZeppelinMonitoringConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      LogLevel: LogLevel,
    }).annotate({ identifier: "ZeppelinMonitoringConfiguration" }),
);

export type ZeppelinMonitoringConfiguration =
  typeof ZeppelinMonitoringConfiguration.Type;

export const MonitoringConfigurationUpdate = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ConfigurationTypeUpdate: optionalKey(ConfigurationType),
      MetricsLevelUpdate: optionalKey(MetricsLevel),
      LogLevelUpdate: optionalKey(LogLevel),
    }).annotate({ identifier: "MonitoringConfigurationUpdate" }),
);

export type MonitoringConfigurationUpdate =
  typeof MonitoringConfigurationUpdate.Type;

export const ZeppelinMonitoringConfigurationUpdate =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LogLevelUpdate: LogLevel,
    }).annotate({ identifier: "ZeppelinMonitoringConfigurationUpdate" }),
  );

export type ZeppelinMonitoringConfigurationUpdate =
  typeof ZeppelinMonitoringConfigurationUpdate.Type;

export const MonitoringConfigurationDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConfigurationType: optionalKey(ConfigurationType),
      MetricsLevel: optionalKey(MetricsLevel),
      LogLevel: optionalKey(LogLevel),
    }).annotate({ identifier: "MonitoringConfigurationDescription" }),
  );

export type MonitoringConfigurationDescription =
  typeof MonitoringConfigurationDescription.Type;

export const ZeppelinMonitoringConfigurationDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LogLevel: optionalKey(LogLevel),
    }).annotate({ identifier: "ZeppelinMonitoringConfigurationDescription" }),
  );

export type ZeppelinMonitoringConfigurationDescription =
  typeof ZeppelinMonitoringConfigurationDescription.Type;

export const ErrorInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ErrorString: optionalKey(ErrorString),
  }).annotate({ identifier: "ErrorInfo" }),
);

export type ErrorInfo = typeof ErrorInfo.Type;

export const SnapshotErrorInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ErrorCode: optionalKey(SnapshotOperationErrorCode),
    ErrorString: optionalKey(ErrorString),
  }).annotate({ identifier: "SnapshotErrorInfo" }),
);

export type SnapshotErrorInfo = typeof SnapshotErrorInfo.Type;

export const PropertyMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, PropertyValue).check(
    isMinProperties(1).annotate({ expected: "a value with at least 1 entry" }),
    isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    ).annotate({
      identifier: "PropertyMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type PropertyMap = typeof PropertyMap.Type;

export const S3ContentLocation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BucketARN: BucketARN,
    FileKey: FileKey,
    ObjectVersion: optionalKey(ObjectVersion),
  }).annotate({ identifier: "S3ContentLocation" }),
);

export type S3ContentLocation = typeof S3ContentLocation.Type;

export const S3ContentLocationUpdate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BucketARNUpdate: optionalKey(BucketARN),
    FileKeyUpdate: optionalKey(FileKey),
    ObjectVersionUpdate: optionalKey(ObjectVersion),
  }).annotate({ identifier: "S3ContentLocationUpdate" }),
);

export type S3ContentLocationUpdate = typeof S3ContentLocationUpdate.Type;

export const S3ApplicationCodeLocationDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      BucketARN: BucketARN,
      FileKey: FileKey,
      ObjectVersion: optionalKey(ObjectVersion),
    }).annotate({ identifier: "S3ApplicationCodeLocationDescription" }),
  );

export type S3ApplicationCodeLocationDescription =
  typeof S3ApplicationCodeLocationDescription.Type;

export const GlueDataCatalogConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DatabaseARN: DatabaseARN,
    }).annotate({ identifier: "GlueDataCatalogConfiguration" }),
);

export type GlueDataCatalogConfiguration =
  typeof GlueDataCatalogConfiguration.Type;

export const GlueDataCatalogConfigurationUpdate =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DatabaseARNUpdate: DatabaseARN,
    }).annotate({ identifier: "GlueDataCatalogConfigurationUpdate" }),
  );

export type GlueDataCatalogConfigurationUpdate =
  typeof GlueDataCatalogConfigurationUpdate.Type;

export const GlueDataCatalogConfigurationDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DatabaseARN: DatabaseARN,
    }).annotate({ identifier: "GlueDataCatalogConfigurationDescription" }),
  );

export type GlueDataCatalogConfigurationDescription =
  typeof GlueDataCatalogConfigurationDescription.Type;

export const S3ContentBaseLocation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BucketARN: BucketARN,
    BasePath: optionalKey(BasePath),
  }).annotate({ identifier: "S3ContentBaseLocation" }),
);

export type S3ContentBaseLocation = typeof S3ContentBaseLocation.Type;

export const S3ContentBaseLocationUpdate = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      BucketARNUpdate: optionalKey(BucketARN),
      BasePathUpdate: optionalKey(BasePath),
    }).annotate({ identifier: "S3ContentBaseLocationUpdate" }),
);

export type S3ContentBaseLocationUpdate =
  typeof S3ContentBaseLocationUpdate.Type;

export const S3ContentBaseLocationDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      BucketARN: BucketARN,
      BasePath: optionalKey(BasePath),
    }).annotate({ identifier: "S3ContentBaseLocationDescription" }),
  );

export type S3ContentBaseLocationDescription =
  typeof S3ContentBaseLocationDescription.Type;

export const MavenReference = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GroupId: MavenGroupId,
    ArtifactId: MavenArtifactId,
    Version: MavenVersion,
  }).annotate({ identifier: "MavenReference" }),
);

export type MavenReference = typeof MavenReference.Type;

export const JSONMappingParameters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RecordRowPath: RecordRowPath,
  }).annotate({ identifier: "JSONMappingParameters" }),
);

export type JSONMappingParameters = typeof JSONMappingParameters.Type;

export const CSVMappingParameters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RecordRowDelimiter: RecordRowDelimiter,
    RecordColumnDelimiter: RecordColumnDelimiter,
  }).annotate({ identifier: "CSVMappingParameters" }),
);

export type CSVMappingParameters = typeof CSVMappingParameters.Type;

export const InputProcessingConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InputLambdaProcessor: InputLambdaProcessor,
    }).annotate({ identifier: "InputProcessingConfiguration" }),
);

export type InputProcessingConfiguration =
  typeof InputProcessingConfiguration.Type;

export const InputProcessingConfigurationUpdate =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InputLambdaProcessorUpdate: InputLambdaProcessorUpdate,
    }).annotate({ identifier: "InputProcessingConfigurationUpdate" }),
  );

export type InputProcessingConfigurationUpdate =
  typeof InputProcessingConfigurationUpdate.Type;

export const AddApplicationVpcConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ApplicationARN: optionalKey(ResourceARN),
      ApplicationVersionId: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(999999999).annotate({
            expected: "a value less than or equal to 999999999",
          }),
        ),
      ),
      VpcConfigurationDescription: optionalKey(VpcConfigurationDescription),
      OperationId: optionalKey(OperationId),
    }),
  );

export type AddApplicationVpcConfigurationResponse =
  typeof AddApplicationVpcConfigurationResponse.Type;

export const InputProcessingConfigurationDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InputLambdaProcessorDescription: optionalKey(
        InputLambdaProcessorDescription,
      ),
    }).annotate({ identifier: "InputProcessingConfigurationDescription" }),
  );

export type InputProcessingConfigurationDescription =
  typeof InputProcessingConfigurationDescription.Type;

export const ListApplicationOperationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ApplicationOperationInfoList: optionalKey(
        Schema_Array(ApplicationOperationInfo),
      ),
      NextToken: optionalKey(NextToken),
    }),
  );

export type ListApplicationOperationsResponse =
  typeof ListApplicationOperationsResponse.Type;

export const ListSnapshotOperationsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SnapshotOperationInfoList: Schema_Array(SnapshotOperationInfo),
      NextToken: optionalKey(NextToken),
    }),
);

export type ListSnapshotOperationsResponse =
  typeof ListSnapshotOperationsResponse.Type;

export const ListSnapshotsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SnapshotInfoList: Schema_Array(SnapshotInfo),
    NextToken: optionalKey(NextToken),
  }),
);

export type ListSnapshotsResponse = typeof ListSnapshotsResponse.Type;

export const AddApplicationCloudWatchLoggingOptionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ApplicationName: ApplicationName,
      CurrentApplicationVersionId: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(999999999).annotate({
            expected: "a value less than or equal to 999999999",
          }),
        ),
      ),
      CloudWatchLoggingOption: CloudWatchLoggingOption,
      ConditionalToken: optionalKey(ConditionalToken),
    }),
  );

export type AddApplicationCloudWatchLoggingOptionRequest =
  typeof AddApplicationCloudWatchLoggingOptionRequest.Type;

export const AddApplicationCloudWatchLoggingOptionResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ApplicationARN: optionalKey(ResourceARN),
      ApplicationVersionId: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(999999999).annotate({
            expected: "a value less than or equal to 999999999",
          }),
        ),
      ),
      CloudWatchLoggingOptionDescriptions: optionalKey(
        Schema_Array(CloudWatchLoggingOptionDescription),
      ),
      OperationId: optionalKey(OperationId),
    }),
  );

export type AddApplicationCloudWatchLoggingOptionResponse =
  typeof AddApplicationCloudWatchLoggingOptionResponse.Type;

export const DeleteApplicationCloudWatchLoggingOptionResponse =
  AddApplicationCloudWatchLoggingOptionResponse;

export type DeleteApplicationCloudWatchLoggingOptionResponse =
  typeof DeleteApplicationCloudWatchLoggingOptionResponse.Type;

export const CreateSnapshotRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ApplicationName: ApplicationName,
    SnapshotName: SnapshotV2Name,
    SnapshotDescription: optionalKey(SnapshotV2Description),
    Tags: optionalKey(
      Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
    ),
  }),
);

export type CreateSnapshotRequest = typeof CreateSnapshotRequest.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
      ),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceARN: KinesisAnalyticsARN,
    Tags: Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const ListApplicationVersionsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ApplicationVersionSummaries: optionalKey(
        Schema_Array(ApplicationVersionSummary),
      ),
      NextToken: optionalKey(NextToken),
    }),
);

export type ListApplicationVersionsResponse =
  typeof ListApplicationVersionsResponse.Type;

export const ListApplicationsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ApplicationSummaries: Schema_Array(ApplicationSummary),
    NextToken: optionalKey(ApplicationName),
  }),
);

export type ListApplicationsResponse = typeof ListApplicationsResponse.Type;

export const SqlRunConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InputId: Id,
    InputStartingPositionConfiguration: InputStartingPositionConfiguration,
  }).annotate({ identifier: "SqlRunConfiguration" }),
);

export type SqlRunConfiguration = typeof SqlRunConfiguration.Type;

export const SnapshotDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SnapshotName: SnapshotName,
    SnapshotStatus: SnapshotStatus,
    ApplicationVersionId: Schema_Number.annotate({ format: "int64" }).check(
      isInt(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(999999999).annotate({
        expected: "a value less than or equal to 999999999",
      }),
    ),
    SnapshotCreationTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    RuntimeEnvironment: optionalKey(RuntimeEnvironment),
    ApplicationEncryptionConfigurationDescription: optionalKey(
      ApplicationEncryptionConfigurationDescription,
    ),
  }).annotate({ identifier: "SnapshotDetails" }),
);

export type SnapshotDetails = typeof SnapshotDetails.Type;

export const UpdateApplicationMaintenanceConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ApplicationName: ApplicationName,
      ApplicationMaintenanceConfigurationUpdate:
        ApplicationMaintenanceConfigurationUpdate,
    }),
  );

export type UpdateApplicationMaintenanceConfigurationRequest =
  typeof UpdateApplicationMaintenanceConfigurationRequest.Type;

export const UpdateApplicationMaintenanceConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ApplicationARN: optionalKey(ResourceARN),
      ApplicationMaintenanceConfigurationDescription: optionalKey(
        ApplicationMaintenanceConfigurationDescription,
      ),
    }),
  );

export type UpdateApplicationMaintenanceConfigurationResponse =
  typeof UpdateApplicationMaintenanceConfigurationResponse.Type;

export const Output = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: InAppStreamName,
    KinesisStreamsOutput: optionalKey(KinesisStreamsOutput),
    KinesisFirehoseOutput: optionalKey(KinesisFirehoseOutput),
    LambdaOutput: optionalKey(LambdaOutput),
    DestinationSchema: DestinationSchema,
  }).annotate({ identifier: "Output" }),
);

export type Output = typeof Output.Type;

export const OutputDescription = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    OutputId: optionalKey(Id),
    Name: optionalKey(InAppStreamName),
    KinesisStreamsOutputDescription: optionalKey(
      KinesisStreamsOutputDescription,
    ),
    KinesisFirehoseOutputDescription: optionalKey(
      KinesisFirehoseOutputDescription,
    ),
    LambdaOutputDescription: optionalKey(LambdaOutputDescription),
    DestinationSchema: optionalKey(DestinationSchema),
  }).annotate({ identifier: "OutputDescription" }),
);

export type OutputDescription = typeof OutputDescription.Type;

export const OutputUpdate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    OutputId: Id,
    NameUpdate: optionalKey(InAppStreamName),
    KinesisStreamsOutputUpdate: optionalKey(KinesisStreamsOutputUpdate),
    KinesisFirehoseOutputUpdate: optionalKey(KinesisFirehoseOutputUpdate),
    LambdaOutputUpdate: optionalKey(LambdaOutputUpdate),
    DestinationSchemaUpdate: optionalKey(DestinationSchema),
  }).annotate({ identifier: "OutputUpdate" }),
);

export type OutputUpdate = typeof OutputUpdate.Type;

export const ExportDestinationConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DestinationType: StorageLocationType,
      ExportRoleArn: RoleARN,
      DestinationEncryptionConfiguration: optionalKey(
        SnapshotEncryptionConfiguration,
      ),
      DestinationS3PrefixLocation: S3PrefixLocation,
    }).annotate({ identifier: "ExportDestinationConfiguration" }),
);

export type ExportDestinationConfiguration =
  typeof ExportDestinationConfiguration.Type;

export const ImportSourceConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SourceType: StorageLocationType,
    ImportRoleArn: RoleARN,
    SourceEncryptionConfiguration: optionalKey(SnapshotEncryptionConfiguration),
    SourceS3PrefixLocation: S3PrefixLocation,
  }).annotate({ identifier: "ImportSourceConfiguration" }),
);

export type ImportSourceConfiguration = typeof ImportSourceConfiguration.Type;

export const SnapshotSourceDescription = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    S3PrefixLocation: optionalKey(S3PrefixLocation),
    SourceApplicationDescription: optionalKey(SourceApplicationDescription),
  }).annotate({ identifier: "SnapshotSourceDescription" }),
);

export type SnapshotSourceDescription = typeof SnapshotSourceDescription.Type;

export const SnapshotOperationLocationDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LocationType: StorageLocationType,
      S3PrefixLocation: SnapshotOperationS3PrefixLocation,
    }).annotate({ identifier: "SnapshotOperationLocationDescription" }),
  );

export type SnapshotOperationLocationDescription =
  typeof SnapshotOperationLocationDescription.Type;

export const RunConfigurationUpdate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FlinkRunConfiguration: optionalKey(FlinkRunConfiguration),
    ApplicationRestoreConfiguration: optionalKey(
      ApplicationRestoreConfiguration,
    ),
  }).annotate({ identifier: "RunConfigurationUpdate" }),
);

export type RunConfigurationUpdate = typeof RunConfigurationUpdate.Type;

export const RunConfigurationDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ApplicationRestoreConfigurationDescription: optionalKey(
        ApplicationRestoreConfiguration,
      ),
      FlinkRunConfigurationDescription: optionalKey(FlinkRunConfiguration),
    }).annotate({ identifier: "RunConfigurationDescription" }),
);

export type RunConfigurationDescription =
  typeof RunConfigurationDescription.Type;

export const FlinkApplicationConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CheckpointConfiguration: optionalKey(CheckpointConfiguration),
      MonitoringConfiguration: optionalKey(MonitoringConfiguration),
      ParallelismConfiguration: optionalKey(ParallelismConfiguration),
    }).annotate({ identifier: "FlinkApplicationConfiguration" }),
);

export type FlinkApplicationConfiguration =
  typeof FlinkApplicationConfiguration.Type;

export const FlinkApplicationConfigurationUpdate =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CheckpointConfigurationUpdate: optionalKey(CheckpointConfigurationUpdate),
      MonitoringConfigurationUpdate: optionalKey(MonitoringConfigurationUpdate),
      ParallelismConfigurationUpdate: optionalKey(
        ParallelismConfigurationUpdate,
      ),
    }).annotate({ identifier: "FlinkApplicationConfigurationUpdate" }),
  );

export type FlinkApplicationConfigurationUpdate =
  typeof FlinkApplicationConfigurationUpdate.Type;

export const FlinkApplicationConfigurationDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CheckpointConfigurationDescription: optionalKey(
        CheckpointConfigurationDescription,
      ),
      MonitoringConfigurationDescription: optionalKey(
        MonitoringConfigurationDescription,
      ),
      ParallelismConfigurationDescription: optionalKey(
        ParallelismConfigurationDescription,
      ),
      JobPlanDescription: optionalKey(Schema_String),
    }).annotate({ identifier: "FlinkApplicationConfigurationDescription" }),
  );

export type FlinkApplicationConfigurationDescription =
  typeof FlinkApplicationConfigurationDescription.Type;

export const OperationFailureDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RollbackOperationId: optionalKey(OperationId),
    ErrorInfo: optionalKey(ErrorInfo),
  }).annotate({ identifier: "OperationFailureDetails" }),
);

export type OperationFailureDetails = typeof OperationFailureDetails.Type;

export const SnapshotOperationFailureDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ErrorInfo: optionalKey(SnapshotErrorInfo),
    }).annotate({ identifier: "SnapshotOperationFailureDetails" }),
);

export type SnapshotOperationFailureDetails =
  typeof SnapshotOperationFailureDetails.Type;

export const PropertyGroup = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PropertyGroupId: Id,
    PropertyMap: PropertyMap,
  }).annotate({ identifier: "PropertyGroup" }),
);

export type PropertyGroup = typeof PropertyGroup.Type;

export const CodeContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TextContent: optionalKey(TextContent),
    ZipFileContent: optionalKey(ZipFileContent),
    S3ContentLocation: optionalKey(S3ContentLocation),
  }).annotate({ identifier: "CodeContent" }),
);

export type CodeContent = typeof CodeContent.Type;

export const CodeContentUpdate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TextContentUpdate: optionalKey(TextContent),
    ZipFileContentUpdate: optionalKey(ZipFileContent),
    S3ContentLocationUpdate: optionalKey(S3ContentLocationUpdate),
  }).annotate({ identifier: "CodeContentUpdate" }),
);

export type CodeContentUpdate = typeof CodeContentUpdate.Type;

export const CodeContentDescription = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TextContent: optionalKey(TextContent),
    CodeMD5: optionalKey(CodeMD5),
    CodeSize: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(52428800).annotate({
          expected: "a value less than or equal to 52428800",
        }),
      ),
    ),
    S3ApplicationCodeLocationDescription: optionalKey(
      S3ApplicationCodeLocationDescription,
    ),
  }).annotate({ identifier: "CodeContentDescription" }),
);

export type CodeContentDescription = typeof CodeContentDescription.Type;

export const CatalogConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GlueDataCatalogConfiguration: GlueDataCatalogConfiguration,
  }).annotate({ identifier: "CatalogConfiguration" }),
);

export type CatalogConfiguration = typeof CatalogConfiguration.Type;

export const CatalogConfigurationUpdate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GlueDataCatalogConfigurationUpdate: GlueDataCatalogConfigurationUpdate,
  }).annotate({ identifier: "CatalogConfigurationUpdate" }),
);

export type CatalogConfigurationUpdate = typeof CatalogConfigurationUpdate.Type;

export const CatalogConfigurationDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      GlueDataCatalogConfigurationDescription:
        GlueDataCatalogConfigurationDescription,
    }).annotate({ identifier: "CatalogConfigurationDescription" }),
);

export type CatalogConfigurationDescription =
  typeof CatalogConfigurationDescription.Type;

export const DeployAsApplicationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      S3ContentLocation: S3ContentBaseLocation,
    }).annotate({ identifier: "DeployAsApplicationConfiguration" }),
  );

export type DeployAsApplicationConfiguration =
  typeof DeployAsApplicationConfiguration.Type;

export const DeployAsApplicationConfigurationUpdate =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      S3ContentLocationUpdate: optionalKey(S3ContentBaseLocationUpdate),
    }).annotate({ identifier: "DeployAsApplicationConfigurationUpdate" }),
  );

export type DeployAsApplicationConfigurationUpdate =
  typeof DeployAsApplicationConfigurationUpdate.Type;

export const DeployAsApplicationConfigurationDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      S3ContentLocationDescription: S3ContentBaseLocationDescription,
    }).annotate({ identifier: "DeployAsApplicationConfigurationDescription" }),
  );

export type DeployAsApplicationConfigurationDescription =
  typeof DeployAsApplicationConfigurationDescription.Type;

export const CustomArtifactConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ArtifactType: ArtifactType,
      S3ContentLocation: optionalKey(S3ContentLocation),
      MavenReference: optionalKey(MavenReference),
    }).annotate({ identifier: "CustomArtifactConfiguration" }),
);

export type CustomArtifactConfiguration =
  typeof CustomArtifactConfiguration.Type;

export const CustomArtifactConfigurationDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ArtifactType: optionalKey(ArtifactType),
      S3ContentLocationDescription: optionalKey(S3ContentLocation),
      MavenReferenceDescription: optionalKey(MavenReference),
    }).annotate({ identifier: "CustomArtifactConfigurationDescription" }),
  );

export type CustomArtifactConfigurationDescription =
  typeof CustomArtifactConfigurationDescription.Type;

export const MappingParameters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    JSONMappingParameters: optionalKey(JSONMappingParameters),
    CSVMappingParameters: optionalKey(CSVMappingParameters),
  }).annotate({ identifier: "MappingParameters" }),
);

export type MappingParameters = typeof MappingParameters.Type;

export const AddApplicationInputProcessingConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ApplicationName: ApplicationName,
      CurrentApplicationVersionId: Schema_Number.annotate({
        format: "int64",
      }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(999999999).annotate({
          expected: "a value less than or equal to 999999999",
        }),
      ),
      InputId: Id,
      InputProcessingConfiguration: InputProcessingConfiguration,
    }),
  );

export type AddApplicationInputProcessingConfigurationRequest =
  typeof AddApplicationInputProcessingConfigurationRequest.Type;

export const DiscoverInputSchemaRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceARN: optionalKey(ResourceARN),
    ServiceExecutionRole: RoleARN,
    InputStartingPositionConfiguration: optionalKey(
      InputStartingPositionConfiguration,
    ),
    S3Configuration: optionalKey(S3Configuration),
    InputProcessingConfiguration: optionalKey(InputProcessingConfiguration),
  }),
);

export type DiscoverInputSchemaRequest = typeof DiscoverInputSchemaRequest.Type;

export const AddApplicationInputProcessingConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ApplicationARN: optionalKey(ResourceARN),
      ApplicationVersionId: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(999999999).annotate({
            expected: "a value less than or equal to 999999999",
          }),
        ),
      ),
      InputId: optionalKey(Id),
      InputProcessingConfigurationDescription: optionalKey(
        InputProcessingConfigurationDescription,
      ),
    }),
  );

export type AddApplicationInputProcessingConfigurationResponse =
  typeof AddApplicationInputProcessingConfigurationResponse.Type;

export const RunConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FlinkRunConfiguration: optionalKey(FlinkRunConfiguration),
    SqlRunConfigurations: optionalKey(Schema_Array(SqlRunConfiguration)),
    ApplicationRestoreConfiguration: optionalKey(
      ApplicationRestoreConfiguration,
    ),
  }).annotate({ identifier: "RunConfiguration" }),
);

export type RunConfiguration = typeof RunConfiguration.Type;

export const DescribeApplicationSnapshotResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SnapshotDetails: SnapshotDetails,
    }),
  );

export type DescribeApplicationSnapshotResponse =
  typeof DescribeApplicationSnapshotResponse.Type;

export const ListApplicationSnapshotsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SnapshotSummaries: optionalKey(Schema_Array(SnapshotDetails)),
      NextToken: optionalKey(NextToken),
    }),
  );

export type ListApplicationSnapshotsResponse =
  typeof ListApplicationSnapshotsResponse.Type;

export const AddApplicationOutputRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ApplicationName: ApplicationName,
      CurrentApplicationVersionId: Schema_Number.annotate({
        format: "int64",
      }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(999999999).annotate({
          expected: "a value less than or equal to 999999999",
        }),
      ),
      Output: Output,
    }),
);

export type AddApplicationOutputRequest =
  typeof AddApplicationOutputRequest.Type;

export const AddApplicationOutputResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ApplicationARN: optionalKey(ResourceARN),
      ApplicationVersionId: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(999999999).annotate({
            expected: "a value less than or equal to 999999999",
          }),
        ),
      ),
      OutputDescriptions: optionalKey(Schema_Array(OutputDescription)),
    }),
);

export type AddApplicationOutputResponse =
  typeof AddApplicationOutputResponse.Type;

export const ExportSnapshotRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SnapshotName: SnapshotV2Name,
    ExportDestinationConfiguration: ExportDestinationConfiguration,
  }),
);

export type ExportSnapshotRequest = typeof ExportSnapshotRequest.Type;

export const ImportSnapshotRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SnapshotName: SnapshotV2Name,
    ImportSourceConfiguration: ImportSourceConfiguration,
    DestinationEncryptionConfiguration: optionalKey(
      SnapshotEncryptionConfiguration,
    ),
    SnapshotDescription: optionalKey(SnapshotV2Description),
    SnapshotFormat: optionalKey(SnapshotFormat),
    Tags: optionalKey(
      Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
    ),
  }),
);

export type ImportSnapshotRequest = typeof ImportSnapshotRequest.Type;

export const SnapshotInfoDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SnapshotName: SnapshotV2Name,
    SnapshotArn: SnapshotArn,
    SnapshotDescription: optionalKey(SnapshotV2Description),
    SnapshotStatus: SnapshotStatus,
    SnapshotCreationTimestamp: Schema_Number.annotate({
      format: "double",
    }).check(Schema_isFinite()),
    RuntimeEnvironment: optionalKey(RuntimeEnvironment),
    SnapshotSizeInBytes: optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
    ),
    SnapshotEncryptionConfigurationDescription: optionalKey(
      SnapshotEncryptionConfiguration,
    ),
    SnapshotInitiator: SnapshotInitiator,
    SnapshotInitiatorOperation: SnapshotInitiatorOperation,
    SnapshotSourceDescription: SnapshotSourceDescription,
    SnapshotFormat: SnapshotFormat,
  }).annotate({ identifier: "SnapshotInfoDetails" }),
);

export type SnapshotInfoDetails = typeof SnapshotInfoDetails.Type;

export const ApplicationOperationInfoDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Operation: Operation,
      StartTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      EndTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      OperationStatus: OperationStatus,
      ApplicationVersionChangeDetails: optionalKey(
        ApplicationVersionChangeDetails,
      ),
      OperationFailureDetails: optionalKey(OperationFailureDetails),
    }).annotate({ identifier: "ApplicationOperationInfoDetails" }),
);

export type ApplicationOperationInfoDetails =
  typeof ApplicationOperationInfoDetails.Type;

export const SnapshotOperationInfoDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SnapshotOperationId: SnapshotOperationId,
      SnapshotOperation: SnapshotOperation,
      SnapshotOperationStatus: SnapshotOperationStatus,
      SnapshotArn: SnapshotArn,
      SourceEncryptionConfigurationDescription: optionalKey(
        EncryptionConfigurationDescription,
      ),
      DestinationEncryptionConfigurationDescription: optionalKey(
        EncryptionConfigurationDescription,
      ),
      SnapshotSourceLocationDescription: optionalKey(
        SnapshotOperationLocationDescription,
      ),
      SnapshotDestinationLocationDescription: optionalKey(
        SnapshotOperationLocationDescription,
      ),
      ApplicationOperationDescription: optionalKey(
        ApplicationOperationDescription,
      ),
      StartTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      EndTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      SnapshotOperationFailureDetails: optionalKey(
        SnapshotOperationFailureDetails,
      ),
    }).annotate({ identifier: "SnapshotOperationInfoDetails" }),
);

export type SnapshotOperationInfoDetails =
  typeof SnapshotOperationInfoDetails.Type;

export const EnvironmentProperties = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PropertyGroups: Schema_Array(PropertyGroup).check(
      isMinLength(0),
      isMaxLength(50),
    ),
  }).annotate({ identifier: "EnvironmentProperties" }),
);

export type EnvironmentProperties = typeof EnvironmentProperties.Type;

export const EnvironmentPropertyUpdates = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PropertyGroups: Schema_Array(PropertyGroup).check(
      isMinLength(0),
      isMaxLength(50),
    ),
  }).annotate({ identifier: "EnvironmentPropertyUpdates" }),
);

export type EnvironmentPropertyUpdates = typeof EnvironmentPropertyUpdates.Type;

export const EnvironmentPropertyDescriptions = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PropertyGroupDescriptions: optionalKey(
        Schema_Array(PropertyGroup).check(isMinLength(0), isMaxLength(50)),
      ),
    }).annotate({ identifier: "EnvironmentPropertyDescriptions" }),
);

export type EnvironmentPropertyDescriptions =
  typeof EnvironmentPropertyDescriptions.Type;

export const ApplicationCodeConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CodeContent: optionalKey(CodeContent),
      CodeContentType: CodeContentType,
    }).annotate({ identifier: "ApplicationCodeConfiguration" }),
);

export type ApplicationCodeConfiguration =
  typeof ApplicationCodeConfiguration.Type;

export const ApplicationCodeConfigurationUpdate =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CodeContentTypeUpdate: optionalKey(CodeContentType),
      CodeContentUpdate: optionalKey(CodeContentUpdate),
    }).annotate({ identifier: "ApplicationCodeConfigurationUpdate" }),
  );

export type ApplicationCodeConfigurationUpdate =
  typeof ApplicationCodeConfigurationUpdate.Type;

export const ApplicationCodeConfigurationDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CodeContentType: CodeContentType,
      CodeContentDescription: optionalKey(CodeContentDescription),
    }).annotate({ identifier: "ApplicationCodeConfigurationDescription" }),
  );

export type ApplicationCodeConfigurationDescription =
  typeof ApplicationCodeConfigurationDescription.Type;

export const ZeppelinApplicationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MonitoringConfiguration: optionalKey(ZeppelinMonitoringConfiguration),
      CatalogConfiguration: optionalKey(CatalogConfiguration),
      DeployAsApplicationConfiguration: optionalKey(
        DeployAsApplicationConfiguration,
      ),
      CustomArtifactsConfiguration: optionalKey(
        Schema_Array(CustomArtifactConfiguration).check(
          isMinLength(0),
          isMaxLength(50),
        ),
      ),
    }).annotate({ identifier: "ZeppelinApplicationConfiguration" }),
  );

export type ZeppelinApplicationConfiguration =
  typeof ZeppelinApplicationConfiguration.Type;

export const ZeppelinApplicationConfigurationUpdate =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MonitoringConfigurationUpdate: optionalKey(
        ZeppelinMonitoringConfigurationUpdate,
      ),
      CatalogConfigurationUpdate: optionalKey(CatalogConfigurationUpdate),
      DeployAsApplicationConfigurationUpdate: optionalKey(
        DeployAsApplicationConfigurationUpdate,
      ),
      CustomArtifactsConfigurationUpdate: optionalKey(
        Schema_Array(CustomArtifactConfiguration).check(
          isMinLength(0),
          isMaxLength(50),
        ),
      ),
    }).annotate({ identifier: "ZeppelinApplicationConfigurationUpdate" }),
  );

export type ZeppelinApplicationConfigurationUpdate =
  typeof ZeppelinApplicationConfigurationUpdate.Type;

export const ZeppelinApplicationConfigurationDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MonitoringConfigurationDescription:
        ZeppelinMonitoringConfigurationDescription,
      CatalogConfigurationDescription: optionalKey(
        CatalogConfigurationDescription,
      ),
      DeployAsApplicationConfigurationDescription: optionalKey(
        DeployAsApplicationConfigurationDescription,
      ),
      CustomArtifactsConfigurationDescription: optionalKey(
        Schema_Array(CustomArtifactConfigurationDescription).check(
          isMinLength(0),
          isMaxLength(50),
        ),
      ),
    }).annotate({ identifier: "ZeppelinApplicationConfigurationDescription" }),
  );

export type ZeppelinApplicationConfigurationDescription =
  typeof ZeppelinApplicationConfigurationDescription.Type;

export const RecordFormat = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RecordFormatType: RecordFormatType,
    MappingParameters: optionalKey(MappingParameters),
  }).annotate({ identifier: "RecordFormat" }),
);

export type RecordFormat = typeof RecordFormat.Type;

export const StartApplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ApplicationName: ApplicationName,
    RunConfiguration: optionalKey(RunConfiguration),
  }),
);

export type StartApplicationRequest = typeof StartApplicationRequest.Type;

export const DescribeSnapshotResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SnapshotInfoDetails: SnapshotInfoDetails,
  }),
);

export type DescribeSnapshotResponse = typeof DescribeSnapshotResponse.Type;

export const DescribeApplicationOperationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ApplicationOperationInfoDetails: optionalKey(
        ApplicationOperationInfoDetails,
      ),
    }),
  );

export type DescribeApplicationOperationResponse =
  typeof DescribeApplicationOperationResponse.Type;

export const DescribeSnapshotOperationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SnapshotOperationInfoDetails: SnapshotOperationInfoDetails,
    }),
  );

export type DescribeSnapshotOperationResponse =
  typeof DescribeSnapshotOperationResponse.Type;

export const SourceSchema = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RecordFormat: RecordFormat,
    RecordEncoding: optionalKey(RecordEncoding),
    RecordColumns: Schema_Array(RecordColumn).check(
      isMinLength(1),
      isMaxLength(1000),
    ),
  }).annotate({ identifier: "SourceSchema" }),
);

export type SourceSchema = typeof SourceSchema.Type;

export const InputSchemaUpdate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RecordFormatUpdate: optionalKey(RecordFormat),
    RecordEncodingUpdate: optionalKey(RecordEncoding),
    RecordColumnUpdates: optionalKey(
      Schema_Array(RecordColumn).check(isMinLength(1), isMaxLength(1000)),
    ),
  }).annotate({ identifier: "InputSchemaUpdate" }),
);

export type InputSchemaUpdate = typeof InputSchemaUpdate.Type;

export const DiscoverInputSchemaResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InputSchema: optionalKey(SourceSchema),
      ParsedInputRecords: optionalKey(
        Schema_Array(Schema_Array(Schema_String)),
      ),
      ProcessedInputRecords: optionalKey(Schema_Array(Schema_String)),
      RawInputRecords: optionalKey(Schema_Array(Schema_String)),
    }),
);

export type DiscoverInputSchemaResponse =
  typeof DiscoverInputSchemaResponse.Type;

export const Input = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NamePrefix: InAppStreamName,
    InputProcessingConfiguration: optionalKey(InputProcessingConfiguration),
    KinesisStreamsInput: optionalKey(KinesisStreamsInput),
    KinesisFirehoseInput: optionalKey(KinesisFirehoseInput),
    InputParallelism: optionalKey(InputParallelism),
    InputSchema: SourceSchema,
  }).annotate({ identifier: "Input" }),
);

export type Input = typeof Input.Type;

export const InputDescription = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InputId: optionalKey(Id),
    NamePrefix: optionalKey(InAppStreamName),
    InAppStreamNames: optionalKey(Schema_Array(InAppStreamName)),
    InputProcessingConfigurationDescription: optionalKey(
      InputProcessingConfigurationDescription,
    ),
    KinesisStreamsInputDescription: optionalKey(KinesisStreamsInputDescription),
    KinesisFirehoseInputDescription: optionalKey(
      KinesisFirehoseInputDescription,
    ),
    InputSchema: optionalKey(SourceSchema),
    InputParallelism: optionalKey(InputParallelism),
    InputStartingPositionConfiguration: optionalKey(
      InputStartingPositionConfiguration,
    ),
  }).annotate({ identifier: "InputDescription" }),
);

export type InputDescription = typeof InputDescription.Type;

export const ReferenceDataSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TableName: InAppTableName,
    S3ReferenceDataSource: optionalKey(S3ReferenceDataSource),
    ReferenceSchema: SourceSchema,
  }).annotate({ identifier: "ReferenceDataSource" }),
);

export type ReferenceDataSource = typeof ReferenceDataSource.Type;

export const ReferenceDataSourceDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ReferenceId: Id,
      TableName: InAppTableName,
      S3ReferenceDataSourceDescription: S3ReferenceDataSourceDescription,
      ReferenceSchema: optionalKey(SourceSchema),
    }).annotate({ identifier: "ReferenceDataSourceDescription" }),
);

export type ReferenceDataSourceDescription =
  typeof ReferenceDataSourceDescription.Type;

export const ReferenceDataSourceUpdate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ReferenceId: Id,
    TableNameUpdate: optionalKey(InAppTableName),
    S3ReferenceDataSourceUpdate: optionalKey(S3ReferenceDataSourceUpdate),
    ReferenceSchemaUpdate: optionalKey(SourceSchema),
  }).annotate({ identifier: "ReferenceDataSourceUpdate" }),
);

export type ReferenceDataSourceUpdate = typeof ReferenceDataSourceUpdate.Type;

export const InputUpdate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InputId: Id,
    NamePrefixUpdate: optionalKey(InAppStreamName),
    InputProcessingConfigurationUpdate: optionalKey(
      InputProcessingConfigurationUpdate,
    ),
    KinesisStreamsInputUpdate: optionalKey(KinesisStreamsInputUpdate),
    KinesisFirehoseInputUpdate: optionalKey(KinesisFirehoseInputUpdate),
    InputSchemaUpdate: optionalKey(InputSchemaUpdate),
    InputParallelismUpdate: optionalKey(InputParallelismUpdate),
  }).annotate({ identifier: "InputUpdate" }),
);

export type InputUpdate = typeof InputUpdate.Type;

export const AddApplicationInputRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ApplicationName: ApplicationName,
    CurrentApplicationVersionId: Schema_Number.annotate({
      format: "int64",
    }).check(
      isInt(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(999999999).annotate({
        expected: "a value less than or equal to 999999999",
      }),
    ),
    Input: Input,
  }),
);

export type AddApplicationInputRequest = typeof AddApplicationInputRequest.Type;

export const AddApplicationInputResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ApplicationARN: optionalKey(ResourceARN),
      ApplicationVersionId: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(999999999).annotate({
            expected: "a value less than or equal to 999999999",
          }),
        ),
      ),
      InputDescriptions: optionalKey(Schema_Array(InputDescription)),
    }),
);

export type AddApplicationInputResponse =
  typeof AddApplicationInputResponse.Type;

export const AddApplicationReferenceDataSourceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ApplicationName: ApplicationName,
      CurrentApplicationVersionId: Schema_Number.annotate({
        format: "int64",
      }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(999999999).annotate({
          expected: "a value less than or equal to 999999999",
        }),
      ),
      ReferenceDataSource: ReferenceDataSource,
    }),
  );

export type AddApplicationReferenceDataSourceRequest =
  typeof AddApplicationReferenceDataSourceRequest.Type;

export const SqlApplicationConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Inputs: optionalKey(Schema_Array(Input)),
      Outputs: optionalKey(Schema_Array(Output)),
      ReferenceDataSources: optionalKey(Schema_Array(ReferenceDataSource)),
    }).annotate({ identifier: "SqlApplicationConfiguration" }),
);

export type SqlApplicationConfiguration =
  typeof SqlApplicationConfiguration.Type;

export const AddApplicationReferenceDataSourceResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ApplicationARN: optionalKey(ResourceARN),
      ApplicationVersionId: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(999999999).annotate({
            expected: "a value less than or equal to 999999999",
          }),
        ),
      ),
      ReferenceDataSourceDescriptions: optionalKey(
        Schema_Array(ReferenceDataSourceDescription),
      ),
    }),
  );

export type AddApplicationReferenceDataSourceResponse =
  typeof AddApplicationReferenceDataSourceResponse.Type;

export const SqlApplicationConfigurationDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InputDescriptions: optionalKey(Schema_Array(InputDescription)),
      OutputDescriptions: optionalKey(Schema_Array(OutputDescription)),
      ReferenceDataSourceDescriptions: optionalKey(
        Schema_Array(ReferenceDataSourceDescription),
      ),
    }).annotate({ identifier: "SqlApplicationConfigurationDescription" }),
  );

export type SqlApplicationConfigurationDescription =
  typeof SqlApplicationConfigurationDescription.Type;

export const SqlApplicationConfigurationUpdate =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InputUpdates: optionalKey(Schema_Array(InputUpdate)),
      OutputUpdates: optionalKey(Schema_Array(OutputUpdate)),
      ReferenceDataSourceUpdates: optionalKey(
        Schema_Array(ReferenceDataSourceUpdate),
      ),
    }).annotate({ identifier: "SqlApplicationConfigurationUpdate" }),
  );

export type SqlApplicationConfigurationUpdate =
  typeof SqlApplicationConfigurationUpdate.Type;

export const ApplicationConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SqlApplicationConfiguration: optionalKey(SqlApplicationConfiguration),
    FlinkApplicationConfiguration: optionalKey(FlinkApplicationConfiguration),
    EnvironmentProperties: optionalKey(EnvironmentProperties),
    ApplicationCodeConfiguration: optionalKey(ApplicationCodeConfiguration),
    ApplicationSnapshotConfiguration: optionalKey(
      ApplicationSnapshotConfiguration,
    ),
    ApplicationSystemRollbackConfiguration: optionalKey(
      ApplicationSystemRollbackConfiguration,
    ),
    VpcConfigurations: optionalKey(Schema_Array(VpcConfiguration)),
    ZeppelinApplicationConfiguration: optionalKey(
      ZeppelinApplicationConfiguration,
    ),
    ApplicationEncryptionConfiguration: optionalKey(
      ApplicationEncryptionConfiguration,
    ),
  }).annotate({ identifier: "ApplicationConfiguration" }),
);

export type ApplicationConfiguration = typeof ApplicationConfiguration.Type;

export const ApplicationConfigurationDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SqlApplicationConfigurationDescription: optionalKey(
        SqlApplicationConfigurationDescription,
      ),
      ApplicationCodeConfigurationDescription: optionalKey(
        ApplicationCodeConfigurationDescription,
      ),
      RunConfigurationDescription: optionalKey(RunConfigurationDescription),
      FlinkApplicationConfigurationDescription: optionalKey(
        FlinkApplicationConfigurationDescription,
      ),
      EnvironmentPropertyDescriptions: optionalKey(
        EnvironmentPropertyDescriptions,
      ),
      ApplicationSnapshotConfigurationDescription: optionalKey(
        ApplicationSnapshotConfigurationDescription,
      ),
      ApplicationSystemRollbackConfigurationDescription: optionalKey(
        ApplicationSystemRollbackConfigurationDescription,
      ),
      VpcConfigurationDescriptions: optionalKey(
        Schema_Array(VpcConfigurationDescription),
      ),
      ZeppelinApplicationConfigurationDescription: optionalKey(
        ZeppelinApplicationConfigurationDescription,
      ),
      ApplicationEncryptionConfigurationDescription: optionalKey(
        ApplicationEncryptionConfigurationDescription,
      ),
    }).annotate({ identifier: "ApplicationConfigurationDescription" }),
  );

export type ApplicationConfigurationDescription =
  typeof ApplicationConfigurationDescription.Type;

export const ApplicationConfigurationUpdate = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SqlApplicationConfigurationUpdate: optionalKey(
        SqlApplicationConfigurationUpdate,
      ),
      ApplicationCodeConfigurationUpdate: optionalKey(
        ApplicationCodeConfigurationUpdate,
      ),
      FlinkApplicationConfigurationUpdate: optionalKey(
        FlinkApplicationConfigurationUpdate,
      ),
      EnvironmentPropertyUpdates: optionalKey(EnvironmentPropertyUpdates),
      ApplicationSnapshotConfigurationUpdate: optionalKey(
        ApplicationSnapshotConfigurationUpdate,
      ),
      ApplicationSystemRollbackConfigurationUpdate: optionalKey(
        ApplicationSystemRollbackConfigurationUpdate,
      ),
      VpcConfigurationUpdates: optionalKey(
        Schema_Array(VpcConfigurationUpdate),
      ),
      ZeppelinApplicationConfigurationUpdate: optionalKey(
        ZeppelinApplicationConfigurationUpdate,
      ),
      ApplicationEncryptionConfigurationUpdate: optionalKey(
        ApplicationEncryptionConfigurationUpdate,
      ),
    }).annotate({ identifier: "ApplicationConfigurationUpdate" }),
);

export type ApplicationConfigurationUpdate =
  typeof ApplicationConfigurationUpdate.Type;

export const CreateApplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ApplicationName: ApplicationName,
    ApplicationDescription: optionalKey(ApplicationDescription),
    RuntimeEnvironment: RuntimeEnvironment,
    ServiceExecutionRole: RoleARN,
    ApplicationConfiguration: optionalKey(ApplicationConfiguration),
    CloudWatchLoggingOptions: optionalKey(
      Schema_Array(CloudWatchLoggingOption),
    ),
    Tags: optionalKey(
      Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
    ),
    ApplicationMode: optionalKey(ApplicationMode),
  }),
);

export type CreateApplicationRequest = typeof CreateApplicationRequest.Type;

export const ApplicationDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ApplicationARN: ResourceARN,
    ApplicationDescription: optionalKey(ApplicationDescription),
    ApplicationName: ApplicationName,
    RuntimeEnvironment: RuntimeEnvironment,
    ServiceExecutionRole: optionalKey(RoleARN),
    ApplicationStatus: ApplicationStatus,
    ApplicationVersionId: Schema_Number.annotate({ format: "int64" }).check(
      isInt(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(999999999).annotate({
        expected: "a value less than or equal to 999999999",
      }),
    ),
    CreateTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastUpdateTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ApplicationConfigurationDescription: optionalKey(
      ApplicationConfigurationDescription,
    ),
    CloudWatchLoggingOptionDescriptions: optionalKey(
      Schema_Array(CloudWatchLoggingOptionDescription),
    ),
    ApplicationMaintenanceConfigurationDescription: optionalKey(
      ApplicationMaintenanceConfigurationDescription,
    ),
    ApplicationVersionUpdatedFrom: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(999999999).annotate({
          expected: "a value less than or equal to 999999999",
        }),
      ),
    ),
    ApplicationVersionRolledBackFrom: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(999999999).annotate({
          expected: "a value less than or equal to 999999999",
        }),
      ),
    ),
    ApplicationVersionCreateTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ConditionalToken: optionalKey(ConditionalToken),
    ApplicationVersionRolledBackTo: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(999999999).annotate({
          expected: "a value less than or equal to 999999999",
        }),
      ),
    ),
    ApplicationMode: optionalKey(ApplicationMode),
  }).annotate({ identifier: "ApplicationDetail" }),
);

export type ApplicationDetail = typeof ApplicationDetail.Type;

export const UpdateApplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ApplicationName: ApplicationName,
    CurrentApplicationVersionId: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(999999999).annotate({
          expected: "a value less than or equal to 999999999",
        }),
      ),
    ),
    ApplicationConfigurationUpdate: optionalKey(ApplicationConfigurationUpdate),
    ServiceExecutionRoleUpdate: optionalKey(RoleARN),
    RunConfigurationUpdate: optionalKey(RunConfigurationUpdate),
    CloudWatchLoggingOptionUpdates: optionalKey(
      Schema_Array(CloudWatchLoggingOptionUpdate),
    ),
    ConditionalToken: optionalKey(ConditionalToken),
    RuntimeEnvironmentUpdate: optionalKey(RuntimeEnvironment),
  }),
);

export type UpdateApplicationRequest = typeof UpdateApplicationRequest.Type;

export const CreateApplicationResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ApplicationDetail: ApplicationDetail,
  }),
);

export type CreateApplicationResponse = typeof CreateApplicationResponse.Type;

export const DescribeApplicationResponse = CreateApplicationResponse;

export type DescribeApplicationResponse =
  typeof DescribeApplicationResponse.Type;

export const DescribeApplicationVersionResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ApplicationVersionDetail: optionalKey(ApplicationDetail),
    }),
  );

export type DescribeApplicationVersionResponse =
  typeof DescribeApplicationVersionResponse.Type;

export const RollbackApplicationResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ApplicationDetail: ApplicationDetail,
      OperationId: optionalKey(OperationId),
    }),
);

export type RollbackApplicationResponse =
  typeof RollbackApplicationResponse.Type;

export const UpdateApplicationResponse = RollbackApplicationResponse;

export type UpdateApplicationResponse = typeof UpdateApplicationResponse.Type;
