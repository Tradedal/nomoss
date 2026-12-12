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
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9-_+/=]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^arn:", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[^-\\s<>&]*$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^UTF-8$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([01][0-9]|2[0-3]):[0-5][0-9]$", "u"),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9/!-_.*'()]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(?=^\\$)(?=^\\S+$).*$", "u")),
);

export const InvalidApplicationConfigurationException =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Message: Schema_optionalKey(Schema_String),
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
  Schema_Struct({
    message: Schema_optionalKey(Schema_String),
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
    Schema_Struct({
      Message: Schema_optionalKey(Schema_String),
      RawInputRecords: Schema_optionalKey(Schema_Array(Schema_String)),
      ProcessedInputRecords: Schema_optionalKey(Schema_Array(Schema_String)),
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
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern.annotate({ identifier: "ApplicationName" }),
  ),
);

export type ApplicationName = typeof ApplicationName.Type;

export const ConditionalToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(512),
    schemaPattern_2.annotate({ identifier: "ConditionalToken" }),
  ),
);

export type ConditionalToken = typeof ConditionalToken.Type;

export const ResourceARN = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048),
    schemaPattern_3.annotate({ identifier: "ResourceARN" }),
  ),
);

export type ResourceARN = typeof ResourceARN.Type;

export const OperationId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64).annotate({ identifier: "OperationId" }),
  ),
);

export type OperationId = typeof OperationId.Type;

export const Id = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(50),
    schemaPattern.annotate({ identifier: "Id" }),
  ),
);

export type Id = typeof Id.Type;

export const VpcConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SubnetIds: Schema_Array(Schema_String).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(16),
    ),
    SecurityGroupIds: Schema_Array(Schema_String).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(5),
    ),
  }).annotate({ identifier: "VpcConfiguration" }),
);

export type VpcConfiguration = typeof VpcConfiguration.Type;

export const ApplicationDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024).annotate({
      identifier: "ApplicationDescription",
    }),
  ),
);

export type ApplicationDescription = typeof ApplicationDescription.Type;

export const RuntimeEnvironment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SQL-1_0"),
    Schema_Literal("FLINK-1_6"),
    Schema_Literal("FLINK-1_8"),
    Schema_Literal("ZEPPELIN-FLINK-1_0"),
    Schema_Literal("FLINK-1_11"),
    Schema_Literal("FLINK-1_13"),
    Schema_Literal("ZEPPELIN-FLINK-2_0"),
    Schema_Literal("FLINK-1_15"),
    Schema_Literal("ZEPPELIN-FLINK-3_0"),
    Schema_Literal("FLINK-1_18"),
    Schema_Literal("FLINK-1_19"),
    Schema_Literal("FLINK-1_20"),
    Schema_Literal("FLINK-2_2"),
    Schema_Literal("FLINK-2_3"),
  ]).annotate({ identifier: "RuntimeEnvironment" }),
);

export type RuntimeEnvironment = typeof RuntimeEnvironment.Type;

export const RoleARN = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048),
    schemaPattern_3.annotate({ identifier: "RoleARN" }),
  ),
);

export type RoleARN = typeof RoleARN.Type;

export const ApplicationMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("STREAMING"),
    Schema_Literal("INTERACTIVE"),
  ]).annotate({ identifier: "ApplicationMode" }),
);

export type ApplicationMode = typeof ApplicationMode.Type;

export const UrlType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("FLINK_DASHBOARD_URL"),
    Schema_Literal("ZEPPELIN_UI_URL"),
  ]).annotate({ identifier: "UrlType" }),
);

export type UrlType = typeof UrlType.Type;

export const AuthorizedUrl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048).annotate({ identifier: "AuthorizedUrl" }),
  ),
);

export type AuthorizedUrl = typeof AuthorizedUrl.Type;

export const SnapshotName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern.annotate({ identifier: "SnapshotName" }),
  ),
);

export type SnapshotName = typeof SnapshotName.Type;

export const NextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(512).annotate({ identifier: "NextToken" }),
  ),
);

export type NextToken = typeof NextToken.Type;

export const Operation = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64).annotate({ identifier: "Operation" }),
  ),
);

export type Operation = typeof Operation.Type;

export const OperationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("IN_PROGRESS"),
    Schema_Literal("CANCELLED"),
    Schema_Literal("SUCCESSFUL"),
    Schema_Literal("FAILED"),
  ]).annotate({ identifier: "OperationStatus" }),
);

export type OperationStatus = typeof OperationStatus.Type;

export const KinesisAnalyticsARN = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048),
    schemaPattern_3.annotate({ identifier: "KinesisAnalyticsARN" }),
  ),
);

export type KinesisAnalyticsARN = typeof KinesisAnalyticsARN.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128).annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const LogStreamARN = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048),
    schemaPattern_3.annotate({ identifier: "LogStreamARN" }),
  ),
);

export type LogStreamARN = typeof LogStreamARN.Type;

export const InAppStreamName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(32),
    schemaPattern_4.annotate({ identifier: "InAppStreamName" }),
  ),
);

export type InAppStreamName = typeof InAppStreamName.Type;

export const InputParallelism = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Count: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(64).annotate({
          expected: "a value less than or equal to 64",
        }),
      ),
    ),
  }).annotate({ identifier: "InputParallelism" }),
);

export type InputParallelism = typeof InputParallelism.Type;

export const InAppTableName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(32).annotate({ identifier: "InAppTableName" }),
  ),
);

export type InAppTableName = typeof InAppTableName.Type;

export const ApplicationSnapshotConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SnapshotsEnabled: Schema_Boolean,
    }).annotate({ identifier: "ApplicationSnapshotConfiguration" }),
  );

export type ApplicationSnapshotConfiguration =
  typeof ApplicationSnapshotConfiguration.Type;

export const ApplicationSystemRollbackConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RollbackEnabled: Schema_Boolean,
    }).annotate({ identifier: "ApplicationSystemRollbackConfiguration" }),
  );

export type ApplicationSystemRollbackConfiguration =
  typeof ApplicationSystemRollbackConfiguration.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const ApplicationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("DELETING"),
    Schema_Literal("STARTING"),
    Schema_Literal("STOPPING"),
    Schema_Literal("READY"),
    Schema_Literal("RUNNING"),
    Schema_Literal("UPDATING"),
    Schema_Literal("AUTOSCALING"),
    Schema_Literal("FORCE_STOPPING"),
    Schema_Literal("ROLLING_BACK"),
    Schema_Literal("MAINTENANCE"),
    Schema_Literal("ROLLED_BACK"),
  ]).annotate({ identifier: "ApplicationStatus" }),
);

export type ApplicationStatus = typeof ApplicationStatus.Type;

export const ApplicationVersionChangeDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ApplicationVersionUpdatedFrom: Schema_Number.annotate({
        format: "int64",
      }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(999999999).annotate({
          expected: "a value less than or equal to 999999999",
        }),
      ),
      ApplicationVersionUpdatedTo: Schema_Number.annotate({
        format: "int64",
      }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(999999999).annotate({
          expected: "a value less than or equal to 999999999",
        }),
      ),
    }).annotate({ identifier: "ApplicationVersionChangeDetails" }),
);

export type ApplicationVersionChangeDetails =
  typeof ApplicationVersionChangeDetails.Type;

export const SnapshotStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CREATING"),
    Schema_Literal("READY"),
    Schema_Literal("DELETING"),
    Schema_Literal("FAILED"),
  ]).annotate({ identifier: "SnapshotStatus" }),
);

export type SnapshotStatus = typeof SnapshotStatus.Type;

export const InputStartingPosition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("NOW"),
    Schema_Literal("TRIM_HORIZON"),
    Schema_Literal("LAST_STOPPED_POINT"),
  ]).annotate({ identifier: "InputStartingPosition" }),
);

export type InputStartingPosition = typeof InputStartingPosition.Type;

export const BucketARN = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048),
    schemaPattern_3.annotate({ identifier: "BucketARN" }),
  ),
);

export type BucketARN = typeof BucketARN.Type;

export const FileKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024).annotate({ identifier: "FileKey" }),
  ),
);

export type FileKey = typeof FileKey.Type;

export const RecordEncoding = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(5),
    Schema_isMaxCodePoints(5),
    schemaPattern_5.annotate({ identifier: "RecordEncoding" }),
  ),
);

export type RecordEncoding = typeof RecordEncoding.Type;

export const FlinkRunConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AllowNonRestoredState: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "FlinkRunConfiguration" }),
);

export type FlinkRunConfiguration = typeof FlinkRunConfiguration.Type;

export const ApplicationSnapshotConfigurationUpdate =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SnapshotsEnabledUpdate: Schema_Boolean,
    }).annotate({ identifier: "ApplicationSnapshotConfigurationUpdate" }),
  );

export type ApplicationSnapshotConfigurationUpdate =
  typeof ApplicationSnapshotConfigurationUpdate.Type;

export const ApplicationSystemRollbackConfigurationUpdate =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RollbackEnabledUpdate: Schema_Boolean,
    }).annotate({ identifier: "ApplicationSystemRollbackConfigurationUpdate" }),
  );

export type ApplicationSystemRollbackConfigurationUpdate =
  typeof ApplicationSystemRollbackConfigurationUpdate.Type;

export const ApplicationMaintenanceWindowStartTime =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      Schema_isMinCodePoints(5),
      Schema_isMaxCodePoints(5),
      schemaPattern_6.annotate({
        identifier: "ApplicationMaintenanceWindowStartTime",
      }),
    ),
  );

export type ApplicationMaintenanceWindowStartTime =
  typeof ApplicationMaintenanceWindowStartTime.Type;

export const ApplicationMaintenanceWindowEndTime =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      Schema_isMinCodePoints(5),
      Schema_isMaxCodePoints(5),
      schemaPattern_6.annotate({
        identifier: "ApplicationMaintenanceWindowEndTime",
      }),
    ),
  );

export type ApplicationMaintenanceWindowEndTime =
  typeof ApplicationMaintenanceWindowEndTime.Type;

export const RecordFormatType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("JSON"), Schema_Literal("CSV")]).annotate({
    identifier: "RecordFormatType",
  }),
);

export type RecordFormatType = typeof RecordFormatType.Type;

export const CodeContentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PLAINTEXT"),
    Schema_Literal("ZIPFILE"),
  ]).annotate({ identifier: "CodeContentType" }),
);

export type CodeContentType = typeof CodeContentType.Type;

export const KeyId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048).annotate({ identifier: "KeyId" }),
  ),
);

export type KeyId = typeof KeyId.Type;

export const KeyType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("AWS_OWNED_KEY"),
    Schema_Literal("CUSTOMER_MANAGED_KEY"),
  ]).annotate({ identifier: "KeyType" }),
);

export type KeyType = typeof KeyType.Type;

export const ApplicationSnapshotConfigurationDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SnapshotsEnabled: Schema_Boolean,
    }).annotate({ identifier: "ApplicationSnapshotConfigurationDescription" }),
  );

export type ApplicationSnapshotConfigurationDescription =
  typeof ApplicationSnapshotConfigurationDescription.Type;

export const ApplicationSystemRollbackConfigurationDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RollbackEnabled: Schema_Boolean,
    }).annotate({
      identifier: "ApplicationSystemRollbackConfigurationDescription",
    }),
  );

export type ApplicationSystemRollbackConfigurationDescription =
  typeof ApplicationSystemRollbackConfigurationDescription.Type;

export const RecordColumnName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_4.annotate({ identifier: "RecordColumnName" }),
  ),
);

export type RecordColumnName = typeof RecordColumnName.Type;

export const RecordColumnMapping = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(65535).annotate({
      identifier: "RecordColumnMapping",
    }),
  ),
);

export type RecordColumnMapping = typeof RecordColumnMapping.Type;

export const RecordColumnSqlType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(100).annotate({ identifier: "RecordColumnSqlType" }),
  ),
);

export type RecordColumnSqlType = typeof RecordColumnSqlType.Type;

export const ApplicationRestoreType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SKIP_RESTORE_FROM_SNAPSHOT"),
    Schema_Literal("RESTORE_FROM_LATEST_SNAPSHOT"),
    Schema_Literal("RESTORE_FROM_CUSTOM_SNAPSHOT"),
  ]).annotate({ identifier: "ApplicationRestoreType" }),
);

export type ApplicationRestoreType = typeof ApplicationRestoreType.Type;

export const ConfigurationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("DEFAULT"), Schema_Literal("CUSTOM")]).annotate({
    identifier: "ConfigurationType",
  }),
);

export type ConfigurationType = typeof ConfigurationType.Type;

export const MetricsLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("APPLICATION"),
    Schema_Literal("TASK"),
    Schema_Literal("OPERATOR"),
    Schema_Literal("PARALLELISM"),
  ]).annotate({ identifier: "MetricsLevel" }),
);

export type MetricsLevel = typeof MetricsLevel.Type;

export const LogLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("INFO"),
    Schema_Literal("WARN"),
    Schema_Literal("ERROR"),
    Schema_Literal("DEBUG"),
  ]).annotate({ identifier: "LogLevel" }),
);

export type LogLevel = typeof LogLevel.Type;

export const TextContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(102400).annotate({ identifier: "TextContent" }),
  ),
);

export type TextContent = typeof TextContent.Type;

export const ZipFileContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(52428800).annotate({ identifier: "ZipFileContent" }),
  ),
);

export type ZipFileContent = typeof ZipFileContent.Type;

export const ArtifactType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("UDF"),
    Schema_Literal("DEPENDENCY_JAR"),
  ]).annotate({ identifier: "ArtifactType" }),
);

export type ArtifactType = typeof ArtifactType.Type;

export const ErrorString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(512).annotate({ identifier: "ErrorString" }),
  ),
);

export type ErrorString = typeof ErrorString.Type;

export const InputParallelismUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CountUpdate: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(64).annotate({
        expected: "a value less than or equal to 64",
      }),
    ),
  }).annotate({ identifier: "InputParallelismUpdate" }),
);

export type InputParallelismUpdate = typeof InputParallelismUpdate.Type;

export const PropertyValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048).annotate({ identifier: "PropertyValue" }),
  ),
);

export type PropertyValue = typeof PropertyValue.Type;

export const ObjectVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024).annotate({ identifier: "ObjectVersion" }),
  ),
);

export type ObjectVersion = typeof ObjectVersion.Type;

export const DatabaseARN = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048),
    schemaPattern_3.annotate({ identifier: "DatabaseARN" }),
  ),
);

export type DatabaseARN = typeof DatabaseARN.Type;

export const BasePath = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024),
    schemaPattern_7.annotate({ identifier: "BasePath" }),
  ),
);

export type BasePath = typeof BasePath.Type;

export const MavenGroupId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern.annotate({ identifier: "MavenGroupId" }),
  ),
);

export type MavenGroupId = typeof MavenGroupId.Type;

export const MavenArtifactId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern.annotate({ identifier: "MavenArtifactId" }),
  ),
);

export type MavenArtifactId = typeof MavenArtifactId.Type;

export const MavenVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern.annotate({ identifier: "MavenVersion" }),
  ),
);

export type MavenVersion = typeof MavenVersion.Type;

export const CodeMD5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(128),
    Schema_isMaxCodePoints(128).annotate({ identifier: "CodeMD5" }),
  ),
);

export type CodeMD5 = typeof CodeMD5.Type;

export const RecordRowPath = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(65535),
    schemaPattern_8.annotate({ identifier: "RecordRowPath" }),
  ),
);

export type RecordRowPath = typeof RecordRowPath.Type;

export const RecordRowDelimiter = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024).annotate({ identifier: "RecordRowDelimiter" }),
  ),
);

export type RecordRowDelimiter = typeof RecordRowDelimiter.Type;

export const RecordColumnDelimiter = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024).annotate({
      identifier: "RecordColumnDelimiter",
    }),
  ),
);

export type RecordColumnDelimiter = typeof RecordColumnDelimiter.Type;

export const DeleteApplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationName: ApplicationName,
    CreateTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }),
);

export type DeleteApplicationRequest = typeof DeleteApplicationRequest.Type;

export const DescribeApplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationName: ApplicationName,
    IncludeAdditionalDetails: Schema_optionalKey(Schema_Boolean),
  }),
);

export type DescribeApplicationRequest = typeof DescribeApplicationRequest.Type;

export const DescribeApplicationVersionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ApplicationName: ApplicationName,
      ApplicationVersionId: Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(999999999).annotate({
          expected: "a value less than or equal to 999999999",
        }),
      ),
    }),
  );

export type DescribeApplicationVersionRequest =
  typeof DescribeApplicationVersionRequest.Type;

export const ListApplicationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Limit: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
    ),
    NextToken: Schema_optionalKey(ApplicationName),
  }),
);

export type ListApplicationsRequest = typeof ListApplicationsRequest.Type;

export const RollbackApplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationName: ApplicationName,
    CurrentApplicationVersionId: Schema_Number.annotate({
      format: "int64",
    }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(999999999).annotate({
        expected: "a value less than or equal to 999999999",
      }),
    ),
  }),
);

export type RollbackApplicationRequest = typeof RollbackApplicationRequest.Type;

export const StopApplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationName: ApplicationName,
    Force: Schema_optionalKey(Schema_Boolean),
  }),
);

export type StopApplicationRequest = typeof StopApplicationRequest.Type;

export const DeleteApplicationInputProcessingConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ApplicationARN: Schema_optionalKey(ResourceARN),
      ApplicationVersionId: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(999999999).annotate({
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
  Schema_Struct({
    ResourceARN: ResourceARN,
  }).annotate({ identifier: "KinesisStreamsInput" }),
);

export type KinesisStreamsInput = typeof KinesisStreamsInput.Type;

export const KinesisFirehoseInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: ResourceARN,
  }).annotate({ identifier: "KinesisFirehoseInput" }),
);

export type KinesisFirehoseInput = typeof KinesisFirehoseInput.Type;

export const InputLambdaProcessor = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: ResourceARN,
  }).annotate({ identifier: "InputLambdaProcessor" }),
);

export type InputLambdaProcessor = typeof InputLambdaProcessor.Type;

export const KinesisStreamsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: ResourceARN,
  }).annotate({ identifier: "KinesisStreamsOutput" }),
);

export type KinesisStreamsOutput = typeof KinesisStreamsOutput.Type;

export const KinesisFirehoseOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: ResourceARN,
  }).annotate({ identifier: "KinesisFirehoseOutput" }),
);

export type KinesisFirehoseOutput = typeof KinesisFirehoseOutput.Type;

export const LambdaOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: ResourceARN,
  }).annotate({ identifier: "LambdaOutput" }),
);

export type LambdaOutput = typeof LambdaOutput.Type;

export const KinesisStreamsInputUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARNUpdate: ResourceARN,
  }).annotate({ identifier: "KinesisStreamsInputUpdate" }),
);

export type KinesisStreamsInputUpdate = typeof KinesisStreamsInputUpdate.Type;

export const KinesisFirehoseInputUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARNUpdate: ResourceARN,
  }).annotate({ identifier: "KinesisFirehoseInputUpdate" }),
);

export type KinesisFirehoseInputUpdate = typeof KinesisFirehoseInputUpdate.Type;

export const KinesisStreamsOutputUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARNUpdate: ResourceARN,
  }).annotate({ identifier: "KinesisStreamsOutputUpdate" }),
);

export type KinesisStreamsOutputUpdate = typeof KinesisStreamsOutputUpdate.Type;

export const KinesisFirehoseOutputUpdate = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ResourceARNUpdate: ResourceARN,
    }).annotate({ identifier: "KinesisFirehoseOutputUpdate" }),
);

export type KinesisFirehoseOutputUpdate =
  typeof KinesisFirehoseOutputUpdate.Type;

export const LambdaOutputUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARNUpdate: ResourceARN,
  }).annotate({ identifier: "LambdaOutputUpdate" }),
);

export type LambdaOutputUpdate = typeof LambdaOutputUpdate.Type;

export const InputLambdaProcessorUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARNUpdate: ResourceARN,
  }).annotate({ identifier: "InputLambdaProcessorUpdate" }),
);

export type InputLambdaProcessorUpdate = typeof InputLambdaProcessorUpdate.Type;

export const DeleteApplicationVpcConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ApplicationARN: Schema_optionalKey(ResourceARN),
      ApplicationVersionId: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(999999999).annotate({
            expected: "a value less than or equal to 999999999",
          }),
        ),
      ),
      OperationId: Schema_optionalKey(OperationId),
    }),
  );

export type DeleteApplicationVpcConfigurationResponse =
  typeof DeleteApplicationVpcConfigurationResponse.Type;

export const DescribeApplicationOperationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ApplicationName: ApplicationName,
      OperationId: OperationId,
    }),
  );

export type DescribeApplicationOperationRequest =
  typeof DescribeApplicationOperationRequest.Type;

export const StartApplicationResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OperationId: Schema_optionalKey(OperationId),
  }),
);

export type StartApplicationResponse = typeof StartApplicationResponse.Type;

export const StopApplicationResponse = StartApplicationResponse;

export type StopApplicationResponse = typeof StopApplicationResponse.Type;

export const DeleteApplicationCloudWatchLoggingOptionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ApplicationName: ApplicationName,
      CurrentApplicationVersionId: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(999999999).annotate({
            expected: "a value less than or equal to 999999999",
          }),
        ),
      ),
      CloudWatchLoggingOptionId: Id,
      ConditionalToken: Schema_optionalKey(ConditionalToken),
    }),
  );

export type DeleteApplicationCloudWatchLoggingOptionRequest =
  typeof DeleteApplicationCloudWatchLoggingOptionRequest.Type;

export const DeleteApplicationInputProcessingConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ApplicationName: ApplicationName,
      CurrentApplicationVersionId: Schema_Number.annotate({
        format: "int64",
      }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(999999999).annotate({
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
    Schema_Struct({
      ApplicationName: ApplicationName,
      CurrentApplicationVersionId: Schema_Number.annotate({
        format: "int64",
      }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(999999999).annotate({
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
    Schema_Struct({
      ApplicationName: ApplicationName,
      CurrentApplicationVersionId: Schema_Number.annotate({
        format: "int64",
      }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(999999999).annotate({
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
    Schema_Struct({
      ApplicationName: ApplicationName,
      CurrentApplicationVersionId: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(999999999).annotate({
            expected: "a value less than or equal to 999999999",
          }),
        ),
      ),
      VpcConfigurationId: Id,
      ConditionalToken: Schema_optionalKey(ConditionalToken),
    }),
  );

export type DeleteApplicationVpcConfigurationRequest =
  typeof DeleteApplicationVpcConfigurationRequest.Type;

export const VpcConfigurationDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      VpcConfigurationId: Id,
      VpcId: Schema_String,
      SubnetIds: Schema_Array(Schema_String).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(16),
      ),
      SecurityGroupIds: Schema_Array(Schema_String).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(5),
      ),
    }).annotate({ identifier: "VpcConfigurationDescription" }),
);

export type VpcConfigurationDescription =
  typeof VpcConfigurationDescription.Type;

export const VpcConfigurationUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    VpcConfigurationId: Id,
    SubnetIdUpdates: Schema_optionalKey(
      Schema_Array(Schema_String).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(16),
      ),
    ),
    SecurityGroupIdUpdates: Schema_optionalKey(
      Schema_Array(Schema_String).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(5),
      ),
    ),
  }).annotate({ identifier: "VpcConfigurationUpdate" }),
);

export type VpcConfigurationUpdate = typeof VpcConfigurationUpdate.Type;

export const AddApplicationVpcConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ApplicationName: ApplicationName,
      CurrentApplicationVersionId: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(999999999).annotate({
            expected: "a value less than or equal to 999999999",
          }),
        ),
      ),
      VpcConfiguration: VpcConfiguration,
      ConditionalToken: Schema_optionalKey(ConditionalToken),
    }),
  );

export type AddApplicationVpcConfigurationRequest =
  typeof AddApplicationVpcConfigurationRequest.Type;

export const KinesisStreamsInputDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ResourceARN: ResourceARN,
      RoleARN: Schema_optionalKey(RoleARN),
    }).annotate({ identifier: "KinesisStreamsInputDescription" }),
);

export type KinesisStreamsInputDescription =
  typeof KinesisStreamsInputDescription.Type;

export const KinesisFirehoseInputDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ResourceARN: ResourceARN,
      RoleARN: Schema_optionalKey(RoleARN),
    }).annotate({ identifier: "KinesisFirehoseInputDescription" }),
);

export type KinesisFirehoseInputDescription =
  typeof KinesisFirehoseInputDescription.Type;

export const InputLambdaProcessorDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ResourceARN: ResourceARN,
      RoleARN: Schema_optionalKey(RoleARN),
    }).annotate({ identifier: "InputLambdaProcessorDescription" }),
);

export type InputLambdaProcessorDescription =
  typeof InputLambdaProcessorDescription.Type;

export const KinesisStreamsOutputDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ResourceARN: ResourceARN,
      RoleARN: Schema_optionalKey(RoleARN),
    }).annotate({ identifier: "KinesisStreamsOutputDescription" }),
);

export type KinesisStreamsOutputDescription =
  typeof KinesisStreamsOutputDescription.Type;

export const KinesisFirehoseOutputDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ResourceARN: ResourceARN,
      RoleARN: Schema_optionalKey(RoleARN),
    }).annotate({ identifier: "KinesisFirehoseOutputDescription" }),
  );

export type KinesisFirehoseOutputDescription =
  typeof KinesisFirehoseOutputDescription.Type;

export const LambdaOutputDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: ResourceARN,
    RoleARN: Schema_optionalKey(RoleARN),
  }).annotate({ identifier: "LambdaOutputDescription" }),
);

export type LambdaOutputDescription = typeof LambdaOutputDescription.Type;

export const CreateApplicationPresignedUrlRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ApplicationName: ApplicationName,
      UrlType: UrlType,
      SessionExpirationDurationInSeconds: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1800).annotate({
            expected: "a value greater than or equal to 1800",
          }),
          Schema_isLessThanOrEqualTo(43200).annotate({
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
    Schema_Struct({
      AuthorizedUrl: Schema_optionalKey(AuthorizedUrl),
    }),
  );

export type CreateApplicationPresignedUrlResponse =
  typeof CreateApplicationPresignedUrlResponse.Type;

export const CreateApplicationSnapshotRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ApplicationName: ApplicationName,
      SnapshotName: SnapshotName,
    }),
  );

export type CreateApplicationSnapshotRequest =
  typeof CreateApplicationSnapshotRequest.Type;

export const DeleteApplicationSnapshotRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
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

export const ListApplicationSnapshotsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ApplicationName: ApplicationName,
      Limit: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
      NextToken: Schema_optionalKey(NextToken),
    }),
);

export type ListApplicationSnapshotsRequest =
  typeof ListApplicationSnapshotsRequest.Type;

export const ListApplicationVersionsRequest = ListApplicationSnapshotsRequest;

export type ListApplicationVersionsRequest =
  typeof ListApplicationVersionsRequest.Type;

export const ListApplicationOperationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ApplicationName: ApplicationName,
      Limit: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
      NextToken: Schema_optionalKey(NextToken),
      Operation: Schema_optionalKey(Operation),
      OperationStatus: Schema_optionalKey(OperationStatus),
    }),
  );

export type ListApplicationOperationsRequest =
  typeof ListApplicationOperationsRequest.Type;

export const ApplicationOperationInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Operation: Schema_optionalKey(Operation),
    OperationId: Schema_optionalKey(OperationId),
    StartTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EndTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    OperationStatus: Schema_optionalKey(OperationStatus),
  }).annotate({ identifier: "ApplicationOperationInfo" }),
);

export type ApplicationOperationInfo = typeof ApplicationOperationInfo.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: KinesisAnalyticsARN,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: KinesisAnalyticsARN,
    TagKeys: Schema_Array(TagKey).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(200),
    ),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const CloudWatchLoggingOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LogStreamARN: LogStreamARN,
  }).annotate({ identifier: "CloudWatchLoggingOption" }),
);

export type CloudWatchLoggingOption = typeof CloudWatchLoggingOption.Type;

export const CloudWatchLoggingOptionDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CloudWatchLoggingOptionId: Schema_optionalKey(Id),
      LogStreamARN: LogStreamARN,
      RoleARN: Schema_optionalKey(RoleARN),
    }).annotate({ identifier: "CloudWatchLoggingOptionDescription" }),
  );

export type CloudWatchLoggingOptionDescription =
  typeof CloudWatchLoggingOptionDescription.Type;

export const CloudWatchLoggingOptionUpdate = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CloudWatchLoggingOptionId: Id,
      LogStreamARNUpdate: Schema_optionalKey(LogStreamARN),
    }).annotate({ identifier: "CloudWatchLoggingOptionUpdate" }),
);

export type CloudWatchLoggingOptionUpdate =
  typeof CloudWatchLoggingOptionUpdate.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: TagKey,
    Value: Schema_optionalKey(TagValue),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const ApplicationVersionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationVersionId: Schema_Number.annotate({ format: "int64" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(999999999).annotate({
        expected: "a value less than or equal to 999999999",
      }),
    ),
    ApplicationStatus: ApplicationStatus,
  }).annotate({ identifier: "ApplicationVersionSummary" }),
);

export type ApplicationVersionSummary = typeof ApplicationVersionSummary.Type;

export const ApplicationSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationName: ApplicationName,
    ApplicationARN: ResourceARN,
    ApplicationStatus: ApplicationStatus,
    ApplicationVersionId: Schema_Number.annotate({ format: "int64" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(999999999).annotate({
        expected: "a value less than or equal to 999999999",
      }),
    ),
    RuntimeEnvironment: RuntimeEnvironment,
    ApplicationMode: Schema_optionalKey(ApplicationMode),
  }).annotate({ identifier: "ApplicationSummary" }),
);

export type ApplicationSummary = typeof ApplicationSummary.Type;

export const InputStartingPositionConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InputStartingPosition: Schema_optionalKey(InputStartingPosition),
    }).annotate({ identifier: "InputStartingPositionConfiguration" }),
  );

export type InputStartingPositionConfiguration =
  typeof InputStartingPositionConfiguration.Type;

export const S3Configuration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BucketARN: BucketARN,
    FileKey: FileKey,
  }).annotate({ identifier: "S3Configuration" }),
);

export type S3Configuration = typeof S3Configuration.Type;

export const S3ReferenceDataSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BucketARN: Schema_optionalKey(BucketARN),
    FileKey: Schema_optionalKey(FileKey),
  }).annotate({ identifier: "S3ReferenceDataSource" }),
);

export type S3ReferenceDataSource = typeof S3ReferenceDataSource.Type;

export const S3ReferenceDataSourceDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      BucketARN: BucketARN,
      FileKey: FileKey,
      ReferenceRoleARN: Schema_optionalKey(RoleARN),
    }).annotate({ identifier: "S3ReferenceDataSourceDescription" }),
  );

export type S3ReferenceDataSourceDescription =
  typeof S3ReferenceDataSourceDescription.Type;

export const S3ReferenceDataSourceUpdate = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      BucketARNUpdate: Schema_optionalKey(BucketARN),
      FileKeyUpdate: Schema_optionalKey(FileKey),
    }).annotate({ identifier: "S3ReferenceDataSourceUpdate" }),
);

export type S3ReferenceDataSourceUpdate =
  typeof S3ReferenceDataSourceUpdate.Type;

export const ApplicationMaintenanceConfigurationUpdate =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ApplicationMaintenanceWindowStartTimeUpdate:
        ApplicationMaintenanceWindowStartTime,
    }).annotate({ identifier: "ApplicationMaintenanceConfigurationUpdate" }),
  );

export type ApplicationMaintenanceConfigurationUpdate =
  typeof ApplicationMaintenanceConfigurationUpdate.Type;

export const ApplicationMaintenanceConfigurationDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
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
  Schema_Struct({
    RecordFormatType: RecordFormatType,
  }).annotate({ identifier: "DestinationSchema" }),
);

export type DestinationSchema = typeof DestinationSchema.Type;

export const ApplicationEncryptionConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      KeyId: Schema_optionalKey(KeyId),
      KeyType: KeyType,
    }).annotate({ identifier: "ApplicationEncryptionConfiguration" }),
  );

export type ApplicationEncryptionConfiguration =
  typeof ApplicationEncryptionConfiguration.Type;

export const ApplicationEncryptionConfigurationDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      KeyId: Schema_optionalKey(KeyId),
      KeyType: KeyType,
    }).annotate({
      identifier: "ApplicationEncryptionConfigurationDescription",
    }),
  );

export type ApplicationEncryptionConfigurationDescription =
  typeof ApplicationEncryptionConfigurationDescription.Type;

export const ApplicationEncryptionConfigurationUpdate =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      KeyIdUpdate: Schema_optionalKey(KeyId),
      KeyTypeUpdate: KeyType,
    }).annotate({ identifier: "ApplicationEncryptionConfigurationUpdate" }),
  );

export type ApplicationEncryptionConfigurationUpdate =
  typeof ApplicationEncryptionConfigurationUpdate.Type;

export const RecordColumn = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: RecordColumnName,
    Mapping: Schema_optionalKey(RecordColumnMapping),
    SqlType: RecordColumnSqlType,
  }).annotate({ identifier: "RecordColumn" }),
);

export type RecordColumn = typeof RecordColumn.Type;

export const ApplicationRestoreConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ApplicationRestoreType: ApplicationRestoreType,
      SnapshotName: Schema_optionalKey(SnapshotName),
    }).annotate({ identifier: "ApplicationRestoreConfiguration" }),
);

export type ApplicationRestoreConfiguration =
  typeof ApplicationRestoreConfiguration.Type;

export const CheckpointConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ConfigurationType: ConfigurationType,
    CheckpointingEnabled: Schema_optionalKey(Schema_Boolean),
    CheckpointInterval: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    MinPauseBetweenCheckpoints: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "CheckpointConfiguration" }),
);

export type CheckpointConfiguration = typeof CheckpointConfiguration.Type;

export const ParallelismConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ConfigurationType: ConfigurationType,
    Parallelism: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    ParallelismPerKPU: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    AutoScalingEnabled: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "ParallelismConfiguration" }),
);

export type ParallelismConfiguration = typeof ParallelismConfiguration.Type;

export const CheckpointConfigurationUpdate = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ConfigurationTypeUpdate: Schema_optionalKey(ConfigurationType),
      CheckpointingEnabledUpdate: Schema_optionalKey(Schema_Boolean),
      CheckpointIntervalUpdate: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      MinPauseBetweenCheckpointsUpdate: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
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
    Schema_Struct({
      ConfigurationTypeUpdate: Schema_optionalKey(ConfigurationType),
      ParallelismUpdate: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      ParallelismPerKPUUpdate: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      AutoScalingEnabledUpdate: Schema_optionalKey(Schema_Boolean),
    }).annotate({ identifier: "ParallelismConfigurationUpdate" }),
);

export type ParallelismConfigurationUpdate =
  typeof ParallelismConfigurationUpdate.Type;

export const CheckpointConfigurationDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ConfigurationType: Schema_optionalKey(ConfigurationType),
      CheckpointingEnabled: Schema_optionalKey(Schema_Boolean),
      CheckpointInterval: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      MinPauseBetweenCheckpoints: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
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
    Schema_Struct({
      ConfigurationType: Schema_optionalKey(ConfigurationType),
      Parallelism: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      ParallelismPerKPU: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      CurrentParallelism: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      AutoScalingEnabled: Schema_optionalKey(Schema_Boolean),
    }).annotate({ identifier: "ParallelismConfigurationDescription" }),
  );

export type ParallelismConfigurationDescription =
  typeof ParallelismConfigurationDescription.Type;

export const MonitoringConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ConfigurationType: ConfigurationType,
    MetricsLevel: Schema_optionalKey(MetricsLevel),
    LogLevel: Schema_optionalKey(LogLevel),
  }).annotate({ identifier: "MonitoringConfiguration" }),
);

export type MonitoringConfiguration = typeof MonitoringConfiguration.Type;

export const ZeppelinMonitoringConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      LogLevel: LogLevel,
    }).annotate({ identifier: "ZeppelinMonitoringConfiguration" }),
);

export type ZeppelinMonitoringConfiguration =
  typeof ZeppelinMonitoringConfiguration.Type;

export const MonitoringConfigurationUpdate = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ConfigurationTypeUpdate: Schema_optionalKey(ConfigurationType),
      MetricsLevelUpdate: Schema_optionalKey(MetricsLevel),
      LogLevelUpdate: Schema_optionalKey(LogLevel),
    }).annotate({ identifier: "MonitoringConfigurationUpdate" }),
);

export type MonitoringConfigurationUpdate =
  typeof MonitoringConfigurationUpdate.Type;

export const ZeppelinMonitoringConfigurationUpdate =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      LogLevelUpdate: LogLevel,
    }).annotate({ identifier: "ZeppelinMonitoringConfigurationUpdate" }),
  );

export type ZeppelinMonitoringConfigurationUpdate =
  typeof ZeppelinMonitoringConfigurationUpdate.Type;

export const MonitoringConfigurationDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ConfigurationType: Schema_optionalKey(ConfigurationType),
      MetricsLevel: Schema_optionalKey(MetricsLevel),
      LogLevel: Schema_optionalKey(LogLevel),
    }).annotate({ identifier: "MonitoringConfigurationDescription" }),
  );

export type MonitoringConfigurationDescription =
  typeof MonitoringConfigurationDescription.Type;

export const ZeppelinMonitoringConfigurationDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      LogLevel: Schema_optionalKey(LogLevel),
    }).annotate({ identifier: "ZeppelinMonitoringConfigurationDescription" }),
  );

export type ZeppelinMonitoringConfigurationDescription =
  typeof ZeppelinMonitoringConfigurationDescription.Type;

export const ErrorInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ErrorString: Schema_optionalKey(ErrorString),
  }).annotate({ identifier: "ErrorInfo" }),
);

export type ErrorInfo = typeof ErrorInfo.Type;

export const PropertyMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, PropertyValue).check(
    Schema_isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema_isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(2048)),
    ).annotate({
      identifier: "PropertyMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type PropertyMap = typeof PropertyMap.Type;

export const S3ContentLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BucketARN: BucketARN,
    FileKey: FileKey,
    ObjectVersion: Schema_optionalKey(ObjectVersion),
  }).annotate({ identifier: "S3ContentLocation" }),
);

export type S3ContentLocation = typeof S3ContentLocation.Type;

export const S3ContentLocationUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BucketARNUpdate: Schema_optionalKey(BucketARN),
    FileKeyUpdate: Schema_optionalKey(FileKey),
    ObjectVersionUpdate: Schema_optionalKey(ObjectVersion),
  }).annotate({ identifier: "S3ContentLocationUpdate" }),
);

export type S3ContentLocationUpdate = typeof S3ContentLocationUpdate.Type;

export const S3ApplicationCodeLocationDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      BucketARN: BucketARN,
      FileKey: FileKey,
      ObjectVersion: Schema_optionalKey(ObjectVersion),
    }).annotate({ identifier: "S3ApplicationCodeLocationDescription" }),
  );

export type S3ApplicationCodeLocationDescription =
  typeof S3ApplicationCodeLocationDescription.Type;

export const GlueDataCatalogConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DatabaseARN: DatabaseARN,
    }).annotate({ identifier: "GlueDataCatalogConfiguration" }),
);

export type GlueDataCatalogConfiguration =
  typeof GlueDataCatalogConfiguration.Type;

export const GlueDataCatalogConfigurationUpdate =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DatabaseARNUpdate: DatabaseARN,
    }).annotate({ identifier: "GlueDataCatalogConfigurationUpdate" }),
  );

export type GlueDataCatalogConfigurationUpdate =
  typeof GlueDataCatalogConfigurationUpdate.Type;

export const GlueDataCatalogConfigurationDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DatabaseARN: DatabaseARN,
    }).annotate({ identifier: "GlueDataCatalogConfigurationDescription" }),
  );

export type GlueDataCatalogConfigurationDescription =
  typeof GlueDataCatalogConfigurationDescription.Type;

export const S3ContentBaseLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BucketARN: BucketARN,
    BasePath: Schema_optionalKey(BasePath),
  }).annotate({ identifier: "S3ContentBaseLocation" }),
);

export type S3ContentBaseLocation = typeof S3ContentBaseLocation.Type;

export const S3ContentBaseLocationUpdate = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      BucketARNUpdate: Schema_optionalKey(BucketARN),
      BasePathUpdate: Schema_optionalKey(BasePath),
    }).annotate({ identifier: "S3ContentBaseLocationUpdate" }),
);

export type S3ContentBaseLocationUpdate =
  typeof S3ContentBaseLocationUpdate.Type;

export const S3ContentBaseLocationDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      BucketARN: BucketARN,
      BasePath: Schema_optionalKey(BasePath),
    }).annotate({ identifier: "S3ContentBaseLocationDescription" }),
  );

export type S3ContentBaseLocationDescription =
  typeof S3ContentBaseLocationDescription.Type;

export const MavenReference = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GroupId: MavenGroupId,
    ArtifactId: MavenArtifactId,
    Version: MavenVersion,
  }).annotate({ identifier: "MavenReference" }),
);

export type MavenReference = typeof MavenReference.Type;

export const JSONMappingParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RecordRowPath: RecordRowPath,
  }).annotate({ identifier: "JSONMappingParameters" }),
);

export type JSONMappingParameters = typeof JSONMappingParameters.Type;

export const CSVMappingParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RecordRowDelimiter: RecordRowDelimiter,
    RecordColumnDelimiter: RecordColumnDelimiter,
  }).annotate({ identifier: "CSVMappingParameters" }),
);

export type CSVMappingParameters = typeof CSVMappingParameters.Type;

export const InputProcessingConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InputLambdaProcessor: InputLambdaProcessor,
    }).annotate({ identifier: "InputProcessingConfiguration" }),
);

export type InputProcessingConfiguration =
  typeof InputProcessingConfiguration.Type;

export const InputProcessingConfigurationUpdate =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InputLambdaProcessorUpdate: InputLambdaProcessorUpdate,
    }).annotate({ identifier: "InputProcessingConfigurationUpdate" }),
  );

export type InputProcessingConfigurationUpdate =
  typeof InputProcessingConfigurationUpdate.Type;

export const AddApplicationVpcConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ApplicationARN: Schema_optionalKey(ResourceARN),
      ApplicationVersionId: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(999999999).annotate({
            expected: "a value less than or equal to 999999999",
          }),
        ),
      ),
      VpcConfigurationDescription: Schema_optionalKey(
        VpcConfigurationDescription,
      ),
      OperationId: Schema_optionalKey(OperationId),
    }),
  );

export type AddApplicationVpcConfigurationResponse =
  typeof AddApplicationVpcConfigurationResponse.Type;

export const InputProcessingConfigurationDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InputLambdaProcessorDescription: Schema_optionalKey(
        InputLambdaProcessorDescription,
      ),
    }).annotate({ identifier: "InputProcessingConfigurationDescription" }),
  );

export type InputProcessingConfigurationDescription =
  typeof InputProcessingConfigurationDescription.Type;

export const ListApplicationOperationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ApplicationOperationInfoList: Schema_optionalKey(
        Schema_Array(ApplicationOperationInfo),
      ),
      NextToken: Schema_optionalKey(NextToken),
    }),
  );

export type ListApplicationOperationsResponse =
  typeof ListApplicationOperationsResponse.Type;

export const AddApplicationCloudWatchLoggingOptionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ApplicationName: ApplicationName,
      CurrentApplicationVersionId: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(999999999).annotate({
            expected: "a value less than or equal to 999999999",
          }),
        ),
      ),
      CloudWatchLoggingOption: CloudWatchLoggingOption,
      ConditionalToken: Schema_optionalKey(ConditionalToken),
    }),
  );

export type AddApplicationCloudWatchLoggingOptionRequest =
  typeof AddApplicationCloudWatchLoggingOptionRequest.Type;

export const AddApplicationCloudWatchLoggingOptionResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ApplicationARN: Schema_optionalKey(ResourceARN),
      ApplicationVersionId: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(999999999).annotate({
            expected: "a value less than or equal to 999999999",
          }),
        ),
      ),
      CloudWatchLoggingOptionDescriptions: Schema_optionalKey(
        Schema_Array(CloudWatchLoggingOptionDescription),
      ),
      OperationId: Schema_optionalKey(OperationId),
    }),
  );

export type AddApplicationCloudWatchLoggingOptionResponse =
  typeof AddApplicationCloudWatchLoggingOptionResponse.Type;

export const DeleteApplicationCloudWatchLoggingOptionResponse =
  AddApplicationCloudWatchLoggingOptionResponse;

export type DeleteApplicationCloudWatchLoggingOptionResponse =
  typeof DeleteApplicationCloudWatchLoggingOptionResponse.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
      ),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: KinesisAnalyticsARN,
    Tags: Schema_Array(Tag).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(200),
    ),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const ListApplicationVersionsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ApplicationVersionSummaries: Schema_optionalKey(
        Schema_Array(ApplicationVersionSummary),
      ),
      NextToken: Schema_optionalKey(NextToken),
    }),
);

export type ListApplicationVersionsResponse =
  typeof ListApplicationVersionsResponse.Type;

export const ListApplicationsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationSummaries: Schema_Array(ApplicationSummary),
    NextToken: Schema_optionalKey(ApplicationName),
  }),
);

export type ListApplicationsResponse = typeof ListApplicationsResponse.Type;

export const SqlRunConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InputId: Id,
    InputStartingPositionConfiguration: InputStartingPositionConfiguration,
  }).annotate({ identifier: "SqlRunConfiguration" }),
);

export type SqlRunConfiguration = typeof SqlRunConfiguration.Type;

export const UpdateApplicationMaintenanceConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ApplicationName: ApplicationName,
      ApplicationMaintenanceConfigurationUpdate:
        ApplicationMaintenanceConfigurationUpdate,
    }),
  );

export type UpdateApplicationMaintenanceConfigurationRequest =
  typeof UpdateApplicationMaintenanceConfigurationRequest.Type;

export const UpdateApplicationMaintenanceConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ApplicationARN: Schema_optionalKey(ResourceARN),
      ApplicationMaintenanceConfigurationDescription: Schema_optionalKey(
        ApplicationMaintenanceConfigurationDescription,
      ),
    }),
  );

export type UpdateApplicationMaintenanceConfigurationResponse =
  typeof UpdateApplicationMaintenanceConfigurationResponse.Type;

export const Output = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: InAppStreamName,
    KinesisStreamsOutput: Schema_optionalKey(KinesisStreamsOutput),
    KinesisFirehoseOutput: Schema_optionalKey(KinesisFirehoseOutput),
    LambdaOutput: Schema_optionalKey(LambdaOutput),
    DestinationSchema: DestinationSchema,
  }).annotate({ identifier: "Output" }),
);

export type Output = typeof Output.Type;

export const OutputDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OutputId: Schema_optionalKey(Id),
    Name: Schema_optionalKey(InAppStreamName),
    KinesisStreamsOutputDescription: Schema_optionalKey(
      KinesisStreamsOutputDescription,
    ),
    KinesisFirehoseOutputDescription: Schema_optionalKey(
      KinesisFirehoseOutputDescription,
    ),
    LambdaOutputDescription: Schema_optionalKey(LambdaOutputDescription),
    DestinationSchema: Schema_optionalKey(DestinationSchema),
  }).annotate({ identifier: "OutputDescription" }),
);

export type OutputDescription = typeof OutputDescription.Type;

export const OutputUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OutputId: Id,
    NameUpdate: Schema_optionalKey(InAppStreamName),
    KinesisStreamsOutputUpdate: Schema_optionalKey(KinesisStreamsOutputUpdate),
    KinesisFirehoseOutputUpdate: Schema_optionalKey(
      KinesisFirehoseOutputUpdate,
    ),
    LambdaOutputUpdate: Schema_optionalKey(LambdaOutputUpdate),
    DestinationSchemaUpdate: Schema_optionalKey(DestinationSchema),
  }).annotate({ identifier: "OutputUpdate" }),
);

export type OutputUpdate = typeof OutputUpdate.Type;

export const SnapshotDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SnapshotName: SnapshotName,
    SnapshotStatus: SnapshotStatus,
    ApplicationVersionId: Schema_Number.annotate({ format: "int64" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(999999999).annotate({
        expected: "a value less than or equal to 999999999",
      }),
    ),
    SnapshotCreationTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    RuntimeEnvironment: Schema_optionalKey(RuntimeEnvironment),
    ApplicationEncryptionConfigurationDescription: Schema_optionalKey(
      ApplicationEncryptionConfigurationDescription,
    ),
  }).annotate({ identifier: "SnapshotDetails" }),
);

export type SnapshotDetails = typeof SnapshotDetails.Type;

export const RunConfigurationUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FlinkRunConfiguration: Schema_optionalKey(FlinkRunConfiguration),
    ApplicationRestoreConfiguration: Schema_optionalKey(
      ApplicationRestoreConfiguration,
    ),
  }).annotate({ identifier: "RunConfigurationUpdate" }),
);

export type RunConfigurationUpdate = typeof RunConfigurationUpdate.Type;

export const RunConfigurationDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ApplicationRestoreConfigurationDescription: Schema_optionalKey(
        ApplicationRestoreConfiguration,
      ),
      FlinkRunConfigurationDescription: Schema_optionalKey(
        FlinkRunConfiguration,
      ),
    }).annotate({ identifier: "RunConfigurationDescription" }),
);

export type RunConfigurationDescription =
  typeof RunConfigurationDescription.Type;

export const FlinkApplicationConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CheckpointConfiguration: Schema_optionalKey(CheckpointConfiguration),
      MonitoringConfiguration: Schema_optionalKey(MonitoringConfiguration),
      ParallelismConfiguration: Schema_optionalKey(ParallelismConfiguration),
    }).annotate({ identifier: "FlinkApplicationConfiguration" }),
);

export type FlinkApplicationConfiguration =
  typeof FlinkApplicationConfiguration.Type;

export const FlinkApplicationConfigurationUpdate =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CheckpointConfigurationUpdate: Schema_optionalKey(
        CheckpointConfigurationUpdate,
      ),
      MonitoringConfigurationUpdate: Schema_optionalKey(
        MonitoringConfigurationUpdate,
      ),
      ParallelismConfigurationUpdate: Schema_optionalKey(
        ParallelismConfigurationUpdate,
      ),
    }).annotate({ identifier: "FlinkApplicationConfigurationUpdate" }),
  );

export type FlinkApplicationConfigurationUpdate =
  typeof FlinkApplicationConfigurationUpdate.Type;

export const FlinkApplicationConfigurationDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CheckpointConfigurationDescription: Schema_optionalKey(
        CheckpointConfigurationDescription,
      ),
      MonitoringConfigurationDescription: Schema_optionalKey(
        MonitoringConfigurationDescription,
      ),
      ParallelismConfigurationDescription: Schema_optionalKey(
        ParallelismConfigurationDescription,
      ),
      JobPlanDescription: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "FlinkApplicationConfigurationDescription" }),
  );

export type FlinkApplicationConfigurationDescription =
  typeof FlinkApplicationConfigurationDescription.Type;

export const OperationFailureDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RollbackOperationId: Schema_optionalKey(OperationId),
    ErrorInfo: Schema_optionalKey(ErrorInfo),
  }).annotate({ identifier: "OperationFailureDetails" }),
);

export type OperationFailureDetails = typeof OperationFailureDetails.Type;

export const PropertyGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PropertyGroupId: Id,
    PropertyMap: PropertyMap,
  }).annotate({ identifier: "PropertyGroup" }),
);

export type PropertyGroup = typeof PropertyGroup.Type;

export const CodeContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TextContent: Schema_optionalKey(TextContent),
    ZipFileContent: Schema_optionalKey(ZipFileContent),
    S3ContentLocation: Schema_optionalKey(S3ContentLocation),
  }).annotate({ identifier: "CodeContent" }),
);

export type CodeContent = typeof CodeContent.Type;

export const CodeContentUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TextContentUpdate: Schema_optionalKey(TextContent),
    ZipFileContentUpdate: Schema_optionalKey(ZipFileContent),
    S3ContentLocationUpdate: Schema_optionalKey(S3ContentLocationUpdate),
  }).annotate({ identifier: "CodeContentUpdate" }),
);

export type CodeContentUpdate = typeof CodeContentUpdate.Type;

export const CodeContentDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TextContent: Schema_optionalKey(TextContent),
    CodeMD5: Schema_optionalKey(CodeMD5),
    CodeSize: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(52428800).annotate({
          expected: "a value less than or equal to 52428800",
        }),
      ),
    ),
    S3ApplicationCodeLocationDescription: Schema_optionalKey(
      S3ApplicationCodeLocationDescription,
    ),
  }).annotate({ identifier: "CodeContentDescription" }),
);

export type CodeContentDescription = typeof CodeContentDescription.Type;

export const CatalogConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GlueDataCatalogConfiguration: GlueDataCatalogConfiguration,
  }).annotate({ identifier: "CatalogConfiguration" }),
);

export type CatalogConfiguration = typeof CatalogConfiguration.Type;

export const CatalogConfigurationUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GlueDataCatalogConfigurationUpdate: GlueDataCatalogConfigurationUpdate,
  }).annotate({ identifier: "CatalogConfigurationUpdate" }),
);

export type CatalogConfigurationUpdate = typeof CatalogConfigurationUpdate.Type;

export const CatalogConfigurationDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      GlueDataCatalogConfigurationDescription:
        GlueDataCatalogConfigurationDescription,
    }).annotate({ identifier: "CatalogConfigurationDescription" }),
);

export type CatalogConfigurationDescription =
  typeof CatalogConfigurationDescription.Type;

export const DeployAsApplicationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      S3ContentLocation: S3ContentBaseLocation,
    }).annotate({ identifier: "DeployAsApplicationConfiguration" }),
  );

export type DeployAsApplicationConfiguration =
  typeof DeployAsApplicationConfiguration.Type;

export const DeployAsApplicationConfigurationUpdate =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      S3ContentLocationUpdate: Schema_optionalKey(S3ContentBaseLocationUpdate),
    }).annotate({ identifier: "DeployAsApplicationConfigurationUpdate" }),
  );

export type DeployAsApplicationConfigurationUpdate =
  typeof DeployAsApplicationConfigurationUpdate.Type;

export const DeployAsApplicationConfigurationDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      S3ContentLocationDescription: S3ContentBaseLocationDescription,
    }).annotate({ identifier: "DeployAsApplicationConfigurationDescription" }),
  );

export type DeployAsApplicationConfigurationDescription =
  typeof DeployAsApplicationConfigurationDescription.Type;

export const CustomArtifactConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ArtifactType: ArtifactType,
      S3ContentLocation: Schema_optionalKey(S3ContentLocation),
      MavenReference: Schema_optionalKey(MavenReference),
    }).annotate({ identifier: "CustomArtifactConfiguration" }),
);

export type CustomArtifactConfiguration =
  typeof CustomArtifactConfiguration.Type;

export const CustomArtifactConfigurationDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ArtifactType: Schema_optionalKey(ArtifactType),
      S3ContentLocationDescription: Schema_optionalKey(S3ContentLocation),
      MavenReferenceDescription: Schema_optionalKey(MavenReference),
    }).annotate({ identifier: "CustomArtifactConfigurationDescription" }),
  );

export type CustomArtifactConfigurationDescription =
  typeof CustomArtifactConfigurationDescription.Type;

export const MappingParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    JSONMappingParameters: Schema_optionalKey(JSONMappingParameters),
    CSVMappingParameters: Schema_optionalKey(CSVMappingParameters),
  }).annotate({ identifier: "MappingParameters" }),
);

export type MappingParameters = typeof MappingParameters.Type;

export const AddApplicationInputProcessingConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ApplicationName: ApplicationName,
      CurrentApplicationVersionId: Schema_Number.annotate({
        format: "int64",
      }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(999999999).annotate({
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
  Schema_Struct({
    ResourceARN: Schema_optionalKey(ResourceARN),
    ServiceExecutionRole: RoleARN,
    InputStartingPositionConfiguration: Schema_optionalKey(
      InputStartingPositionConfiguration,
    ),
    S3Configuration: Schema_optionalKey(S3Configuration),
    InputProcessingConfiguration: Schema_optionalKey(
      InputProcessingConfiguration,
    ),
  }),
);

export type DiscoverInputSchemaRequest = typeof DiscoverInputSchemaRequest.Type;

export const AddApplicationInputProcessingConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ApplicationARN: Schema_optionalKey(ResourceARN),
      ApplicationVersionId: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(999999999).annotate({
            expected: "a value less than or equal to 999999999",
          }),
        ),
      ),
      InputId: Schema_optionalKey(Id),
      InputProcessingConfigurationDescription: Schema_optionalKey(
        InputProcessingConfigurationDescription,
      ),
    }),
  );

export type AddApplicationInputProcessingConfigurationResponse =
  typeof AddApplicationInputProcessingConfigurationResponse.Type;

export const RunConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FlinkRunConfiguration: Schema_optionalKey(FlinkRunConfiguration),
    SqlRunConfigurations: Schema_optionalKey(Schema_Array(SqlRunConfiguration)),
    ApplicationRestoreConfiguration: Schema_optionalKey(
      ApplicationRestoreConfiguration,
    ),
  }).annotate({ identifier: "RunConfiguration" }),
);

export type RunConfiguration = typeof RunConfiguration.Type;

export const AddApplicationOutputRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ApplicationName: ApplicationName,
      CurrentApplicationVersionId: Schema_Number.annotate({
        format: "int64",
      }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(999999999).annotate({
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
    Schema_Struct({
      ApplicationARN: Schema_optionalKey(ResourceARN),
      ApplicationVersionId: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(999999999).annotate({
            expected: "a value less than or equal to 999999999",
          }),
        ),
      ),
      OutputDescriptions: Schema_optionalKey(Schema_Array(OutputDescription)),
    }),
);

export type AddApplicationOutputResponse =
  typeof AddApplicationOutputResponse.Type;

export const DescribeApplicationSnapshotResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SnapshotDetails: SnapshotDetails,
    }),
  );

export type DescribeApplicationSnapshotResponse =
  typeof DescribeApplicationSnapshotResponse.Type;

export const ListApplicationSnapshotsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SnapshotSummaries: Schema_optionalKey(Schema_Array(SnapshotDetails)),
      NextToken: Schema_optionalKey(NextToken),
    }),
  );

export type ListApplicationSnapshotsResponse =
  typeof ListApplicationSnapshotsResponse.Type;

export const ApplicationOperationInfoDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Operation: Operation,
      StartTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      EndTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      OperationStatus: OperationStatus,
      ApplicationVersionChangeDetails: Schema_optionalKey(
        ApplicationVersionChangeDetails,
      ),
      OperationFailureDetails: Schema_optionalKey(OperationFailureDetails),
    }).annotate({ identifier: "ApplicationOperationInfoDetails" }),
);

export type ApplicationOperationInfoDetails =
  typeof ApplicationOperationInfoDetails.Type;

export const EnvironmentProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PropertyGroups: Schema_Array(PropertyGroup).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(50),
    ),
  }).annotate({ identifier: "EnvironmentProperties" }),
);

export type EnvironmentProperties = typeof EnvironmentProperties.Type;

export const EnvironmentPropertyUpdates = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PropertyGroups: Schema_Array(PropertyGroup).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(50),
    ),
  }).annotate({ identifier: "EnvironmentPropertyUpdates" }),
);

export type EnvironmentPropertyUpdates = typeof EnvironmentPropertyUpdates.Type;

export const EnvironmentPropertyDescriptions = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PropertyGroupDescriptions: Schema_optionalKey(
        Schema_Array(PropertyGroup).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(50),
        ),
      ),
    }).annotate({ identifier: "EnvironmentPropertyDescriptions" }),
);

export type EnvironmentPropertyDescriptions =
  typeof EnvironmentPropertyDescriptions.Type;

export const ApplicationCodeConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CodeContent: Schema_optionalKey(CodeContent),
      CodeContentType: CodeContentType,
    }).annotate({ identifier: "ApplicationCodeConfiguration" }),
);

export type ApplicationCodeConfiguration =
  typeof ApplicationCodeConfiguration.Type;

export const ApplicationCodeConfigurationUpdate =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CodeContentTypeUpdate: Schema_optionalKey(CodeContentType),
      CodeContentUpdate: Schema_optionalKey(CodeContentUpdate),
    }).annotate({ identifier: "ApplicationCodeConfigurationUpdate" }),
  );

export type ApplicationCodeConfigurationUpdate =
  typeof ApplicationCodeConfigurationUpdate.Type;

export const ApplicationCodeConfigurationDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CodeContentType: CodeContentType,
      CodeContentDescription: Schema_optionalKey(CodeContentDescription),
    }).annotate({ identifier: "ApplicationCodeConfigurationDescription" }),
  );

export type ApplicationCodeConfigurationDescription =
  typeof ApplicationCodeConfigurationDescription.Type;

export const ZeppelinApplicationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MonitoringConfiguration: Schema_optionalKey(
        ZeppelinMonitoringConfiguration,
      ),
      CatalogConfiguration: Schema_optionalKey(CatalogConfiguration),
      DeployAsApplicationConfiguration: Schema_optionalKey(
        DeployAsApplicationConfiguration,
      ),
      CustomArtifactsConfiguration: Schema_optionalKey(
        Schema_Array(CustomArtifactConfiguration).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(50),
        ),
      ),
    }).annotate({ identifier: "ZeppelinApplicationConfiguration" }),
  );

export type ZeppelinApplicationConfiguration =
  typeof ZeppelinApplicationConfiguration.Type;

export const ZeppelinApplicationConfigurationUpdate =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MonitoringConfigurationUpdate: Schema_optionalKey(
        ZeppelinMonitoringConfigurationUpdate,
      ),
      CatalogConfigurationUpdate: Schema_optionalKey(
        CatalogConfigurationUpdate,
      ),
      DeployAsApplicationConfigurationUpdate: Schema_optionalKey(
        DeployAsApplicationConfigurationUpdate,
      ),
      CustomArtifactsConfigurationUpdate: Schema_optionalKey(
        Schema_Array(CustomArtifactConfiguration).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(50),
        ),
      ),
    }).annotate({ identifier: "ZeppelinApplicationConfigurationUpdate" }),
  );

export type ZeppelinApplicationConfigurationUpdate =
  typeof ZeppelinApplicationConfigurationUpdate.Type;

export const ZeppelinApplicationConfigurationDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MonitoringConfigurationDescription:
        ZeppelinMonitoringConfigurationDescription,
      CatalogConfigurationDescription: Schema_optionalKey(
        CatalogConfigurationDescription,
      ),
      DeployAsApplicationConfigurationDescription: Schema_optionalKey(
        DeployAsApplicationConfigurationDescription,
      ),
      CustomArtifactsConfigurationDescription: Schema_optionalKey(
        Schema_Array(CustomArtifactConfigurationDescription).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(50),
        ),
      ),
    }).annotate({ identifier: "ZeppelinApplicationConfigurationDescription" }),
  );

export type ZeppelinApplicationConfigurationDescription =
  typeof ZeppelinApplicationConfigurationDescription.Type;

export const RecordFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RecordFormatType: RecordFormatType,
    MappingParameters: Schema_optionalKey(MappingParameters),
  }).annotate({ identifier: "RecordFormat" }),
);

export type RecordFormat = typeof RecordFormat.Type;

export const StartApplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationName: ApplicationName,
    RunConfiguration: Schema_optionalKey(RunConfiguration),
  }),
);

export type StartApplicationRequest = typeof StartApplicationRequest.Type;

export const DescribeApplicationOperationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ApplicationOperationInfoDetails: Schema_optionalKey(
        ApplicationOperationInfoDetails,
      ),
    }),
  );

export type DescribeApplicationOperationResponse =
  typeof DescribeApplicationOperationResponse.Type;

export const SourceSchema = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RecordFormat: RecordFormat,
    RecordEncoding: Schema_optionalKey(RecordEncoding),
    RecordColumns: Schema_Array(RecordColumn).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(1000),
    ),
  }).annotate({ identifier: "SourceSchema" }),
);

export type SourceSchema = typeof SourceSchema.Type;

export const InputSchemaUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RecordFormatUpdate: Schema_optionalKey(RecordFormat),
    RecordEncodingUpdate: Schema_optionalKey(RecordEncoding),
    RecordColumnUpdates: Schema_optionalKey(
      Schema_Array(RecordColumn).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1000),
      ),
    ),
  }).annotate({ identifier: "InputSchemaUpdate" }),
);

export type InputSchemaUpdate = typeof InputSchemaUpdate.Type;

export const DiscoverInputSchemaResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InputSchema: Schema_optionalKey(SourceSchema),
      ParsedInputRecords: Schema_optionalKey(
        Schema_Array(Schema_Array(Schema_String)),
      ),
      ProcessedInputRecords: Schema_optionalKey(Schema_Array(Schema_String)),
      RawInputRecords: Schema_optionalKey(Schema_Array(Schema_String)),
    }),
);

export type DiscoverInputSchemaResponse =
  typeof DiscoverInputSchemaResponse.Type;

export const Input = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NamePrefix: InAppStreamName,
    InputProcessingConfiguration: Schema_optionalKey(
      InputProcessingConfiguration,
    ),
    KinesisStreamsInput: Schema_optionalKey(KinesisStreamsInput),
    KinesisFirehoseInput: Schema_optionalKey(KinesisFirehoseInput),
    InputParallelism: Schema_optionalKey(InputParallelism),
    InputSchema: SourceSchema,
  }).annotate({ identifier: "Input" }),
);

export type Input = typeof Input.Type;

export const InputDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InputId: Schema_optionalKey(Id),
    NamePrefix: Schema_optionalKey(InAppStreamName),
    InAppStreamNames: Schema_optionalKey(Schema_Array(InAppStreamName)),
    InputProcessingConfigurationDescription: Schema_optionalKey(
      InputProcessingConfigurationDescription,
    ),
    KinesisStreamsInputDescription: Schema_optionalKey(
      KinesisStreamsInputDescription,
    ),
    KinesisFirehoseInputDescription: Schema_optionalKey(
      KinesisFirehoseInputDescription,
    ),
    InputSchema: Schema_optionalKey(SourceSchema),
    InputParallelism: Schema_optionalKey(InputParallelism),
    InputStartingPositionConfiguration: Schema_optionalKey(
      InputStartingPositionConfiguration,
    ),
  }).annotate({ identifier: "InputDescription" }),
);

export type InputDescription = typeof InputDescription.Type;

export const ReferenceDataSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TableName: InAppTableName,
    S3ReferenceDataSource: Schema_optionalKey(S3ReferenceDataSource),
    ReferenceSchema: SourceSchema,
  }).annotate({ identifier: "ReferenceDataSource" }),
);

export type ReferenceDataSource = typeof ReferenceDataSource.Type;

export const ReferenceDataSourceDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ReferenceId: Id,
      TableName: InAppTableName,
      S3ReferenceDataSourceDescription: S3ReferenceDataSourceDescription,
      ReferenceSchema: Schema_optionalKey(SourceSchema),
    }).annotate({ identifier: "ReferenceDataSourceDescription" }),
);

export type ReferenceDataSourceDescription =
  typeof ReferenceDataSourceDescription.Type;

export const ReferenceDataSourceUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ReferenceId: Id,
    TableNameUpdate: Schema_optionalKey(InAppTableName),
    S3ReferenceDataSourceUpdate: Schema_optionalKey(
      S3ReferenceDataSourceUpdate,
    ),
    ReferenceSchemaUpdate: Schema_optionalKey(SourceSchema),
  }).annotate({ identifier: "ReferenceDataSourceUpdate" }),
);

export type ReferenceDataSourceUpdate = typeof ReferenceDataSourceUpdate.Type;

export const InputUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InputId: Id,
    NamePrefixUpdate: Schema_optionalKey(InAppStreamName),
    InputProcessingConfigurationUpdate: Schema_optionalKey(
      InputProcessingConfigurationUpdate,
    ),
    KinesisStreamsInputUpdate: Schema_optionalKey(KinesisStreamsInputUpdate),
    KinesisFirehoseInputUpdate: Schema_optionalKey(KinesisFirehoseInputUpdate),
    InputSchemaUpdate: Schema_optionalKey(InputSchemaUpdate),
    InputParallelismUpdate: Schema_optionalKey(InputParallelismUpdate),
  }).annotate({ identifier: "InputUpdate" }),
);

export type InputUpdate = typeof InputUpdate.Type;

export const AddApplicationInputRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationName: ApplicationName,
    CurrentApplicationVersionId: Schema_Number.annotate({
      format: "int64",
    }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(999999999).annotate({
        expected: "a value less than or equal to 999999999",
      }),
    ),
    Input: Input,
  }),
);

export type AddApplicationInputRequest = typeof AddApplicationInputRequest.Type;

export const AddApplicationInputResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ApplicationARN: Schema_optionalKey(ResourceARN),
      ApplicationVersionId: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(999999999).annotate({
            expected: "a value less than or equal to 999999999",
          }),
        ),
      ),
      InputDescriptions: Schema_optionalKey(Schema_Array(InputDescription)),
    }),
);

export type AddApplicationInputResponse =
  typeof AddApplicationInputResponse.Type;

export const AddApplicationReferenceDataSourceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ApplicationName: ApplicationName,
      CurrentApplicationVersionId: Schema_Number.annotate({
        format: "int64",
      }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(999999999).annotate({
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
    Schema_Struct({
      Inputs: Schema_optionalKey(Schema_Array(Input)),
      Outputs: Schema_optionalKey(Schema_Array(Output)),
      ReferenceDataSources: Schema_optionalKey(
        Schema_Array(ReferenceDataSource),
      ),
    }).annotate({ identifier: "SqlApplicationConfiguration" }),
);

export type SqlApplicationConfiguration =
  typeof SqlApplicationConfiguration.Type;

export const AddApplicationReferenceDataSourceResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ApplicationARN: Schema_optionalKey(ResourceARN),
      ApplicationVersionId: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(999999999).annotate({
            expected: "a value less than or equal to 999999999",
          }),
        ),
      ),
      ReferenceDataSourceDescriptions: Schema_optionalKey(
        Schema_Array(ReferenceDataSourceDescription),
      ),
    }),
  );

export type AddApplicationReferenceDataSourceResponse =
  typeof AddApplicationReferenceDataSourceResponse.Type;

export const SqlApplicationConfigurationDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InputDescriptions: Schema_optionalKey(Schema_Array(InputDescription)),
      OutputDescriptions: Schema_optionalKey(Schema_Array(OutputDescription)),
      ReferenceDataSourceDescriptions: Schema_optionalKey(
        Schema_Array(ReferenceDataSourceDescription),
      ),
    }).annotate({ identifier: "SqlApplicationConfigurationDescription" }),
  );

export type SqlApplicationConfigurationDescription =
  typeof SqlApplicationConfigurationDescription.Type;

export const SqlApplicationConfigurationUpdate =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InputUpdates: Schema_optionalKey(Schema_Array(InputUpdate)),
      OutputUpdates: Schema_optionalKey(Schema_Array(OutputUpdate)),
      ReferenceDataSourceUpdates: Schema_optionalKey(
        Schema_Array(ReferenceDataSourceUpdate),
      ),
    }).annotate({ identifier: "SqlApplicationConfigurationUpdate" }),
  );

export type SqlApplicationConfigurationUpdate =
  typeof SqlApplicationConfigurationUpdate.Type;

export const ApplicationConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SqlApplicationConfiguration: Schema_optionalKey(
      SqlApplicationConfiguration,
    ),
    FlinkApplicationConfiguration: Schema_optionalKey(
      FlinkApplicationConfiguration,
    ),
    EnvironmentProperties: Schema_optionalKey(EnvironmentProperties),
    ApplicationCodeConfiguration: Schema_optionalKey(
      ApplicationCodeConfiguration,
    ),
    ApplicationSnapshotConfiguration: Schema_optionalKey(
      ApplicationSnapshotConfiguration,
    ),
    ApplicationSystemRollbackConfiguration: Schema_optionalKey(
      ApplicationSystemRollbackConfiguration,
    ),
    VpcConfigurations: Schema_optionalKey(Schema_Array(VpcConfiguration)),
    ZeppelinApplicationConfiguration: Schema_optionalKey(
      ZeppelinApplicationConfiguration,
    ),
    ApplicationEncryptionConfiguration: Schema_optionalKey(
      ApplicationEncryptionConfiguration,
    ),
  }).annotate({ identifier: "ApplicationConfiguration" }),
);

export type ApplicationConfiguration = typeof ApplicationConfiguration.Type;

export const ApplicationConfigurationDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SqlApplicationConfigurationDescription: Schema_optionalKey(
        SqlApplicationConfigurationDescription,
      ),
      ApplicationCodeConfigurationDescription: Schema_optionalKey(
        ApplicationCodeConfigurationDescription,
      ),
      RunConfigurationDescription: Schema_optionalKey(
        RunConfigurationDescription,
      ),
      FlinkApplicationConfigurationDescription: Schema_optionalKey(
        FlinkApplicationConfigurationDescription,
      ),
      EnvironmentPropertyDescriptions: Schema_optionalKey(
        EnvironmentPropertyDescriptions,
      ),
      ApplicationSnapshotConfigurationDescription: Schema_optionalKey(
        ApplicationSnapshotConfigurationDescription,
      ),
      ApplicationSystemRollbackConfigurationDescription: Schema_optionalKey(
        ApplicationSystemRollbackConfigurationDescription,
      ),
      VpcConfigurationDescriptions: Schema_optionalKey(
        Schema_Array(VpcConfigurationDescription),
      ),
      ZeppelinApplicationConfigurationDescription: Schema_optionalKey(
        ZeppelinApplicationConfigurationDescription,
      ),
      ApplicationEncryptionConfigurationDescription: Schema_optionalKey(
        ApplicationEncryptionConfigurationDescription,
      ),
    }).annotate({ identifier: "ApplicationConfigurationDescription" }),
  );

export type ApplicationConfigurationDescription =
  typeof ApplicationConfigurationDescription.Type;

export const ApplicationConfigurationUpdate = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SqlApplicationConfigurationUpdate: Schema_optionalKey(
        SqlApplicationConfigurationUpdate,
      ),
      ApplicationCodeConfigurationUpdate: Schema_optionalKey(
        ApplicationCodeConfigurationUpdate,
      ),
      FlinkApplicationConfigurationUpdate: Schema_optionalKey(
        FlinkApplicationConfigurationUpdate,
      ),
      EnvironmentPropertyUpdates: Schema_optionalKey(
        EnvironmentPropertyUpdates,
      ),
      ApplicationSnapshotConfigurationUpdate: Schema_optionalKey(
        ApplicationSnapshotConfigurationUpdate,
      ),
      ApplicationSystemRollbackConfigurationUpdate: Schema_optionalKey(
        ApplicationSystemRollbackConfigurationUpdate,
      ),
      VpcConfigurationUpdates: Schema_optionalKey(
        Schema_Array(VpcConfigurationUpdate),
      ),
      ZeppelinApplicationConfigurationUpdate: Schema_optionalKey(
        ZeppelinApplicationConfigurationUpdate,
      ),
      ApplicationEncryptionConfigurationUpdate: Schema_optionalKey(
        ApplicationEncryptionConfigurationUpdate,
      ),
    }).annotate({ identifier: "ApplicationConfigurationUpdate" }),
);

export type ApplicationConfigurationUpdate =
  typeof ApplicationConfigurationUpdate.Type;

export const CreateApplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationName: ApplicationName,
    ApplicationDescription: Schema_optionalKey(ApplicationDescription),
    RuntimeEnvironment: RuntimeEnvironment,
    ServiceExecutionRole: RoleARN,
    ApplicationConfiguration: Schema_optionalKey(ApplicationConfiguration),
    CloudWatchLoggingOptions: Schema_optionalKey(
      Schema_Array(CloudWatchLoggingOption),
    ),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
    ),
    ApplicationMode: Schema_optionalKey(ApplicationMode),
  }),
);

export type CreateApplicationRequest = typeof CreateApplicationRequest.Type;

export const ApplicationDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationARN: ResourceARN,
    ApplicationDescription: Schema_optionalKey(ApplicationDescription),
    ApplicationName: ApplicationName,
    RuntimeEnvironment: RuntimeEnvironment,
    ServiceExecutionRole: Schema_optionalKey(RoleARN),
    ApplicationStatus: ApplicationStatus,
    ApplicationVersionId: Schema_Number.annotate({ format: "int64" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(999999999).annotate({
        expected: "a value less than or equal to 999999999",
      }),
    ),
    CreateTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastUpdateTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ApplicationConfigurationDescription: Schema_optionalKey(
      ApplicationConfigurationDescription,
    ),
    CloudWatchLoggingOptionDescriptions: Schema_optionalKey(
      Schema_Array(CloudWatchLoggingOptionDescription),
    ),
    ApplicationMaintenanceConfigurationDescription: Schema_optionalKey(
      ApplicationMaintenanceConfigurationDescription,
    ),
    ApplicationVersionUpdatedFrom: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(999999999).annotate({
          expected: "a value less than or equal to 999999999",
        }),
      ),
    ),
    ApplicationVersionRolledBackFrom: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(999999999).annotate({
          expected: "a value less than or equal to 999999999",
        }),
      ),
    ),
    ApplicationVersionCreateTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ConditionalToken: Schema_optionalKey(ConditionalToken),
    ApplicationVersionRolledBackTo: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(999999999).annotate({
          expected: "a value less than or equal to 999999999",
        }),
      ),
    ),
    ApplicationMode: Schema_optionalKey(ApplicationMode),
  }).annotate({ identifier: "ApplicationDetail" }),
);

export type ApplicationDetail = typeof ApplicationDetail.Type;

export const UpdateApplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationName: ApplicationName,
    CurrentApplicationVersionId: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(999999999).annotate({
          expected: "a value less than or equal to 999999999",
        }),
      ),
    ),
    ApplicationConfigurationUpdate: Schema_optionalKey(
      ApplicationConfigurationUpdate,
    ),
    ServiceExecutionRoleUpdate: Schema_optionalKey(RoleARN),
    RunConfigurationUpdate: Schema_optionalKey(RunConfigurationUpdate),
    CloudWatchLoggingOptionUpdates: Schema_optionalKey(
      Schema_Array(CloudWatchLoggingOptionUpdate),
    ),
    ConditionalToken: Schema_optionalKey(ConditionalToken),
    RuntimeEnvironmentUpdate: Schema_optionalKey(RuntimeEnvironment),
  }),
);

export type UpdateApplicationRequest = typeof UpdateApplicationRequest.Type;

export const CreateApplicationResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationDetail: ApplicationDetail,
  }),
);

export type CreateApplicationResponse = typeof CreateApplicationResponse.Type;

export const DescribeApplicationResponse = CreateApplicationResponse;

export type DescribeApplicationResponse =
  typeof DescribeApplicationResponse.Type;

export const DescribeApplicationVersionResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ApplicationVersionDetail: Schema_optionalKey(ApplicationDetail),
    }),
  );

export type DescribeApplicationVersionResponse =
  typeof DescribeApplicationVersionResponse.Type;

export const RollbackApplicationResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ApplicationDetail: ApplicationDetail,
      OperationId: Schema_optionalKey(OperationId),
    }),
);

export type RollbackApplicationResponse =
  typeof RollbackApplicationResponse.Type;

export const UpdateApplicationResponse = RollbackApplicationResponse;

export type UpdateApplicationResponse = typeof UpdateApplicationResponse.Type;
