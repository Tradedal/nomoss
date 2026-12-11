// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { Function as Fn } from "effect";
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
  isPropertyNames as Schema_isPropertyNames,
  Json as Schema_Json,
  Literal as Schema_Literal,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  suspend as Schema_suspend,
  Union as Schema_Union,
} from "effect/Schema";
import {
  schemaPattern,
  schemaPattern_2,
  schemaPattern_3,
  schemaPattern_4,
  schemaPattern_5,
  schemaPattern_6,
  schemaPattern_7,
  schemaPattern_8,
  schemaPattern_9,
  schemaPattern_10,
  schemaPattern_11,
  schemaPattern_12,
  schemaPattern_13,
  schemaPattern_14,
  schemaPattern_15,
  schemaPattern_16,
  schemaPattern_17,
  schemaPattern_18,
  schemaPattern_19,
  schemaPattern_20,
  schemaPattern_21,
  schemaPattern_22,
  schemaPattern_23,
  schemaPattern_24,
  schemaPattern_25,
  schemaPattern_26,
  schemaPattern_27,
  schemaPattern_28,
  schemaPattern_29,
  schemaPattern_30,
  schemaPattern_31,
  schemaPattern_32,
  schemaPattern_33,
  schemaPattern_34,
  schemaPattern_35,
  schemaPattern_36,
  schemaPattern_37,
  schemaPattern_38,
  schemaPattern_39,
  schemaPattern_40,
  schemaPattern_41,
  schemaPattern_42,
  schemaPattern_43,
  schemaPattern_44,
  schemaPattern_45,
  schemaPattern_46,
  schemaPattern_47,
  schemaPattern_48,
  schemaPattern_49,
  schemaPattern_50,
  schemaPattern_51,
  schemaPattern_52,
  schemaPattern_53,
  schemaPattern_54,
  schemaPattern_55,
  schemaPattern_56,
  schemaPattern_57,
  schemaPattern_58,
  schemaPattern_59,
  schemaPattern_60,
  schemaPattern_61,
} from "./schemaPatterns.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);

export const AssetId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1087),
    schemaPattern.annotate({ identifier: "AssetId" }),
  ),
);

export type AssetId = typeof AssetId.Type;

export const IterableFormName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_2.annotate({ identifier: "IterableFormName" }),
  ),
);

export type IterableFormName = typeof IterableFormName.Type;

export const ItemIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1087).annotate({ identifier: "ItemIdentifier" }),
  ),
);

export type ItemIdentifier = typeof ItemIdentifier.Type;

export const HashString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255),
    schemaPattern_3.annotate({ identifier: "HashString" }),
  ),
);

export type HashString = typeof HashString.Type;

export const CatalogIdString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255),
    schemaPattern_3.annotate({ identifier: "CatalogIdString" }),
  ),
);

export type CatalogIdString = typeof CatalogIdString.Type;

export const NameString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255),
    schemaPattern_3.annotate({ identifier: "NameString" }),
  ),
);

export type NameString = typeof NameString.Type;

export const TransactionIdString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255),
    schemaPattern_4.annotate({ identifier: "TransactionIdString" }),
  ),
);

export type TransactionIdString = typeof TransactionIdString.Type;

export const VersionString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255),
    schemaPattern_3.annotate({ identifier: "VersionString" }),
  ),
);

export type VersionString = typeof VersionString.Type;

export const OrchestrationNameString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_5.annotate({ identifier: "OrchestrationNameString" }),
  ),
);

export type OrchestrationNameString = typeof OrchestrationNameString.Type;

export const FederationSourceErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("AccessDeniedException"),
    Schema_Literal("EntityNotFoundException"),
    Schema_Literal("InvalidCredentialsException"),
    Schema_Literal("InvalidInputException"),
    Schema_Literal("InvalidResponseException"),
    Schema_Literal("OperationTimeoutException"),
    Schema_Literal("OperationNotSupportedException"),
    Schema_Literal("InternalServiceException"),
    Schema_Literal("PartialFailureException"),
    Schema_Literal("ThrottlingException"),
  ]).annotate({ identifier: "FederationSourceErrorCode" }),
);

export type FederationSourceErrorCode = typeof FederationSourceErrorCode.Type;

export const IdString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255),
    schemaPattern_3.annotate({ identifier: "IdString" }),
  ),
);

export type IdString = typeof IdString.Type;

export const TaskStatusType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("STARTING"),
    Schema_Literal("RUNNING"),
    Schema_Literal("STOPPING"),
    Schema_Literal("STOPPED"),
    Schema_Literal("SUCCEEDED"),
    Schema_Literal("FAILED"),
    Schema_Literal("TIMEOUT"),
  ]).annotate({ identifier: "TaskStatusType" }),
);

export type TaskStatusType = typeof TaskStatusType.Type;

export const DataFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("AVRO"),
    Schema_Literal("JSON"),
    Schema_Literal("PROTOBUF"),
  ]).annotate({ identifier: "DataFormat" }),
);

export type DataFormat = typeof DataFormat.Type;

export const SchemaDefinitionString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(170000),
    schemaPattern_6.annotate({ identifier: "SchemaDefinitionString" }),
  ),
);

export type SchemaDefinitionString = typeof SchemaDefinitionString.Type;

export const SchemaValidationError = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(5000).annotate({
      identifier: "SchemaValidationError",
    }),
  ),
);

export type SchemaValidationError = typeof SchemaValidationError.Type;

export const Generic512CharString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(512).annotate({
      identifier: "Generic512CharString",
    }),
  ),
);

export type Generic512CharString = typeof Generic512CharString.Type;

export const OrchestrationS3Location = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(8192),
    schemaPattern_7.annotate({ identifier: "OrchestrationS3Location" }),
  ),
);

export type OrchestrationS3Location = typeof OrchestrationS3Location.Type;

export const CatalogNameString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_8.annotate({ identifier: "CatalogNameString" }),
  ),
);

export type CatalogNameString = typeof CatalogNameString.Type;

export const GlueResourceArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(10240),
    schemaPattern_9.annotate({ identifier: "GlueResourceArn" }),
  ),
);

export type GlueResourceArn = typeof GlueResourceArn.Type;

export const ConnectionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("READY"),
    Schema_Literal("IN_PROGRESS"),
    Schema_Literal("FAILED"),
  ]).annotate({ identifier: "ConnectionStatus" }),
);

export type ConnectionStatus = typeof ConnectionStatus.Type;

export const DescriptionString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(2048),
    schemaPattern_10.annotate({ identifier: "DescriptionString" }),
  ),
);

export type DescriptionString = typeof DescriptionString.Type;

export const TablePrefix = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(128).annotate({ identifier: "TablePrefix" }),
  ),
);

export type TablePrefix = typeof TablePrefix.Type;

export const CrawlerSecurityConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(128).annotate({
        identifier: "CrawlerSecurityConfiguration",
      }),
    ),
);

export type CrawlerSecurityConfiguration =
  typeof CrawlerSecurityConfiguration.Type;

export const DataQualityRulesetString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(65536).annotate({
      identifier: "DataQualityRulesetString",
    }),
  ),
);

export type DataQualityRulesetString = typeof DataQualityRulesetString.Type;

export const RoleArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_11.annotate({ identifier: "RoleArn" })),
);

export type RoleArn = typeof RoleArn.Type;

export const WorkerType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Standard"),
    Schema_Literal("G.1X"),
    Schema_Literal("G.2X"),
    Schema_Literal("G.4X"),
    Schema_Literal("G.8X"),
    Schema_Literal("G.025X"),
    Schema_Literal("Z.2X"),
    Schema_Literal("G.12X"),
    Schema_Literal("G.16X"),
    Schema_Literal("R.1X"),
    Schema_Literal("R.2X"),
    Schema_Literal("R.4X"),
    Schema_Literal("R.8X"),
  ]).annotate({ identifier: "WorkerType" }),
);

export type WorkerType = typeof WorkerType.Type;

export const GlueVersionString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255),
    schemaPattern_12.annotate({ identifier: "GlueVersionString" }),
  ),
);

export type GlueVersionString = typeof GlueVersionString.Type;

export const MapValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(100).annotate({
      expected: "a value with at most 100 entries",
    }),
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "MapValue",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type MapValue = typeof MapValue.Type;

export const GlossaryName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256).annotate({ identifier: "GlossaryName" }),
  ),
);

export type GlossaryName = typeof GlossaryName.Type;

export const MetadataDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048).annotate({
      identifier: "MetadataDescription",
    }),
  ),
);

export type MetadataDescription = typeof MetadataDescription.Type;

export const GlossaryTermName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256).annotate({ identifier: "GlossaryTermName" }),
  ),
);

export type GlossaryTermName = typeof GlossaryTermName.Type;

export const GlossaryShortDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024).annotate({
      identifier: "GlossaryShortDescription",
    }),
  ),
);

export type GlossaryShortDescription = typeof GlossaryShortDescription.Type;

export const GlossaryLongDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(4096).annotate({
      identifier: "GlossaryLongDescription",
    }),
  ),
);

export type GlossaryLongDescription = typeof GlossaryLongDescription.Type;

export const IdentityCenterInstanceArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(10),
    Schema_isMaxCodePoints(1224).annotate({
      identifier: "IdentityCenterInstanceArn",
    }),
  ),
);

export type IdentityCenterInstanceArn = typeof IdentityCenterInstanceArn.Type;

export const IdentityCenterScope = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(50).annotate({ identifier: "IdentityCenterScope" }),
  ),
);

export type IdentityCenterScope = typeof IdentityCenterScope.Type;

export const ApplicationArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(10),
    Schema_isMaxCodePoints(1224).annotate({ identifier: "ApplicationArn" }),
  ),
);

export type ApplicationArn = typeof ApplicationArn.Type;

export const String128 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128).annotate({ identifier: "String128" }),
  ),
);

export type String128 = typeof String128.Type;

export const String512 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(512).annotate({ identifier: "String512" }),
  ),
);

export type String512 = typeof String512.Type;

export const IntegrationDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1000),
    schemaPattern_13.annotate({ identifier: "IntegrationDescription" }),
  ),
);

export type IntegrationDescription = typeof IntegrationDescription.Type;

export const String2048 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048).annotate({ identifier: "String2048" }),
  ),
);

export type String2048 = typeof String2048.Type;

export const IntegrationAdditionalEncryptionContextMap =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, Schema_String).check(
      Schema_isPropertyNames(Schema_String).annotate({
        identifier: "IntegrationAdditionalEncryptionContextMap",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type IntegrationAdditionalEncryptionContextMap =
  typeof IntegrationAdditionalEncryptionContextMap.Type;

export const IntegrationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CREATING"),
    Schema_Literal("ACTIVE"),
    Schema_Literal("MODIFYING"),
    Schema_Literal("FAILED"),
    Schema_Literal("DELETING"),
    Schema_Literal("SYNCING"),
    Schema_Literal("NEEDS_ATTENTION"),
  ]).annotate({ identifier: "IntegrationStatus" }),
);

export type IntegrationStatus = typeof IntegrationStatus.Type;

export const JobMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SCRIPT"),
    Schema_Literal("VISUAL"),
    Schema_Literal("NOTEBOOK"),
  ]).annotate({ identifier: "JobMode" }),
);

export type JobMode = typeof JobMode.Type;

export const ExecutionProperty = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MaxConcurrentRuns: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
  }).annotate({ identifier: "ExecutionProperty" }),
);

export type ExecutionProperty = typeof ExecutionProperty.Type;

export const GenericMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "GenericMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type GenericMap = typeof GenericMap.Type;

export const NotificationProperty = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NotifyDelayAfter: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
  }).annotate({ identifier: "NotificationProperty" }),
);

export type NotificationProperty = typeof NotificationProperty.Type;

export const ExecutionClass = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("FLEX"), Schema_Literal("STANDARD")]).annotate({
    identifier: "ExecutionClass",
  }),
);

export type ExecutionClass = typeof ExecutionClass.Type;

export const MaintenanceWindow = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_15.annotate({ identifier: "MaintenanceWindow" }),
  ),
);

export type MaintenanceWindow = typeof MaintenanceWindow.Type;

export const SchemaRegistryNameString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255),
    schemaPattern_16.annotate({ identifier: "SchemaRegistryNameString" }),
  ),
);

export type SchemaRegistryNameString = typeof SchemaRegistryNameString.Type;

export const Compatibility = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("NONE"),
    Schema_Literal("DISABLED"),
    Schema_Literal("BACKWARD"),
    Schema_Literal("BACKWARD_ALL"),
    Schema_Literal("FORWARD"),
    Schema_Literal("FORWARD_ALL"),
    Schema_Literal("FULL"),
    Schema_Literal("FULL_ALL"),
  ]).annotate({ identifier: "Compatibility" }),
);

export type Compatibility = typeof Compatibility.Type;

export const SchemaStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("AVAILABLE"),
    Schema_Literal("PENDING"),
    Schema_Literal("DELETING"),
  ]).annotate({ identifier: "SchemaStatus" }),
);

export type SchemaStatus = typeof SchemaStatus.Type;

export const SchemaVersionIdString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(36),
    Schema_isMaxCodePoints(36),
    schemaPattern_17.annotate({ identifier: "SchemaVersionIdString" }),
  ),
);

export type SchemaVersionIdString = typeof SchemaVersionIdString.Type;

export const SchemaVersionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("AVAILABLE"),
    Schema_Literal("PENDING"),
    Schema_Literal("FAILURE"),
    Schema_Literal("DELETING"),
  ]).annotate({ identifier: "SchemaVersionStatus" }),
);

export type SchemaVersionStatus = typeof SchemaVersionStatus.Type;

export const Language = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("PYTHON"), Schema_Literal("SCALA")]).annotate({
    identifier: "Language",
  }),
);

export type Language = typeof Language.Type;

export const OrchestrationRoleArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(20),
    Schema_isMaxCodePoints(2048),
    schemaPattern_18.annotate({ identifier: "OrchestrationRoleArn" }),
  ),
);

export type OrchestrationRoleArn = typeof OrchestrationRoleArn.Type;

export const SessionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("LIVY"),
    Schema_Literal("SPARK_CONNECT"),
  ]).annotate({ identifier: "SessionType" }),
);

export type SessionType = typeof SessionType.Type;

export const TableOptimizerType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("compaction"),
    Schema_Literal("retention"),
    Schema_Literal("orphan_file_deletion"),
  ]).annotate({ identifier: "TableOptimizerType" }),
);

export type TableOptimizerType = typeof TableOptimizerType.Type;

export const TriggerType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SCHEDULED"),
    Schema_Literal("CONDITIONAL"),
    Schema_Literal("ON_DEMAND"),
    Schema_Literal("EVENT"),
  ]).annotate({ identifier: "TriggerType" }),
);

export type TriggerType = typeof TriggerType.Type;

export const EventBatchingCondition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BatchSize: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(100).annotate({
        expected: "a value less than or equal to 100",
      }),
    ),
    BatchWindow: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(900).annotate({
          expected: "a value less than or equal to 900",
        }),
      ),
    ),
  }).annotate({ identifier: "EventBatchingCondition" }),
);

export type EventBatchingCondition = typeof EventBatchingCondition.Type;

export const WorkflowDescriptionString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(120000).annotate({
      identifier: "WorkflowDescriptionString",
    }),
  ),
);

export type WorkflowDescriptionString = typeof WorkflowDescriptionString.Type;

export const WorkflowRunProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_3,
      ),
    ).annotate({
      identifier: "WorkflowRunProperties",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type WorkflowRunProperties = typeof WorkflowRunProperties.Type;

export const AssetTypeId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256).annotate({ identifier: "AssetTypeId" }),
  ),
);

export type AssetTypeId = typeof AssetTypeId.Type;

export const AttachmentName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_19.annotate({ identifier: "AttachmentName" }),
  ),
);

export type AttachmentName = typeof AttachmentName.Type;

export const ValueString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024).annotate({ identifier: "ValueString" }),
  ),
);

export type ValueString = typeof ValueString.Type;

export const FormTypeId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256).annotate({ identifier: "FormTypeId" }),
  ),
);

export type FormTypeId = typeof FormTypeId.Type;

export const RegistryStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("AVAILABLE"),
    Schema_Literal("DELETING"),
  ]).annotate({ identifier: "RegistryStatus" }),
);

export type RegistryStatus = typeof RegistryStatus.Type;

export const VersionsString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(100000),
    schemaPattern_20.annotate({ identifier: "VersionsString" }),
  ),
);

export type VersionsString = typeof VersionsString.Type;

export const Description = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024).annotate({ identifier: "Description" }),
  ),
);

export type Description = typeof Description.Type;

export const NextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048),
    schemaPattern_21.annotate({ identifier: "NextToken" }),
  ),
);

export type NextToken = typeof NextToken.Type;

export const ApiVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_22.annotate({ identifier: "ApiVersion" }),
  ),
);

export type ApiVersion = typeof ApiVersion.Type;

export const AssetTypeName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_23.annotate({ identifier: "AssetTypeName" }),
  ),
);

export type AssetTypeName = typeof AssetTypeName.Type;

export const ComputeEnvironment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SPARK"),
    Schema_Literal("ATHENA"),
    Schema_Literal("PYTHON"),
  ]).annotate({ identifier: "ComputeEnvironment" }),
);

export type ComputeEnvironment = typeof ComputeEnvironment.Type;

export const GlueResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("JOB"), Schema_Literal("SESSION")]).annotate({
    identifier: "GlueResourceType",
  }),
);

export type GlueResourceType = typeof GlueResourceType.Type;

export const SensitiveUrl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(40000).annotate({ identifier: "SensitiveUrl" }),
  ),
);

export type SensitiveUrl = typeof SensitiveUrl.Type;

export const ExportSetting = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ENABLED"),
    Schema_Literal("DISABLED"),
  ]).annotate({ identifier: "ExportSetting" }),
);

export type ExportSetting = typeof ExportSetting.Type;

export const ExportStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ENABLING"),
    Schema_Literal("ENABLED"),
    Schema_Literal("DISABLING"),
    Schema_Literal("DISABLED"),
    Schema_Literal("FAILED"),
  ]).annotate({ identifier: "ExportStatus" }),
);

export type ExportStatus = typeof ExportStatus.Type;

export const DataQualityModelStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("RUNNING"),
    Schema_Literal("SUCCEEDED"),
    Schema_Literal("FAILED"),
  ]).annotate({ identifier: "DataQualityModelStatus" }),
);

export type DataQualityModelStatus = typeof DataQualityModelStatus.Type;

export const DataQualityAggregatedMetrics = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TotalRowsProcessed: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      TotalRowsPassed: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      TotalRowsFailed: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      TotalRulesProcessed: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      TotalRulesPassed: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      TotalRulesFailed: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "DataQualityAggregatedMetrics" }),
);

export type DataQualityAggregatedMetrics =
  typeof DataQualityAggregatedMetrics.Type;

export const DataQualityRuleRecommendationRunAdditionalRunOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CustomLogGroupPrefix: Schema_optionalKey(Schema_String),
    }).annotate({
      identifier: "DataQualityRuleRecommendationRunAdditionalRunOptions",
    }),
  );

export type DataQualityRuleRecommendationRunAdditionalRunOptions =
  typeof DataQualityRuleRecommendationRunAdditionalRunOptions.Type;

export const RecommendationMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("BASIC"), Schema_Literal("ADVANCED")]).annotate({
    identifier: "RecommendationMode",
  }),
);

export type RecommendationMode = typeof RecommendationMode.Type;

export const ResourceShareType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("FOREIGN"),
    Schema_Literal("ALL"),
    Schema_Literal("FEDERATED"),
  ]).annotate({ identifier: "ResourceShareType" }),
);

export type ResourceShareType = typeof ResourceShareType.Type;

export const DatabaseAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("NAME"),
    Schema_Literal("TARGET_DATABASE"),
  ]).annotate({ identifier: "DatabaseAttributes" }),
);

export type DatabaseAttributes = typeof DatabaseAttributes.Type;

export const FilterPredicate = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(100000).annotate({ identifier: "FilterPredicate" }),
  ),
);

export type FilterPredicate = typeof FilterPredicate.Type;

export const FormTypeName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_25.annotate({ identifier: "FormTypeName" }),
  ),
);

export type FormTypeName = typeof FormTypeName.Type;

export const FormTypeSchema = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(100000).annotate({ identifier: "FormTypeSchema" }),
  ),
);

export type FormTypeSchema = typeof FormTypeSchema.Type;

export const JobBookmarkEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    JobName: Schema_optionalKey(Schema_String),
    Version: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    Run: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    Attempt: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    PreviousRunId: Schema_optionalKey(Schema_String),
    RunId: Schema_optionalKey(Schema_String),
    JobBookmark: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "JobBookmarkEntry" }),
);

export type JobBookmarkEntry = typeof JobBookmarkEntry.Type;

export const TransformStatusType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("NOT_READY"),
    Schema_Literal("READY"),
    Schema_Literal("DELETING"),
  ]).annotate({ identifier: "TransformStatusType" }),
);

export type TransformStatusType = typeof TransformStatusType.Type;

export const MappingEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SourceTable: Schema_optionalKey(Schema_String),
    SourcePath: Schema_optionalKey(Schema_String),
    SourceType: Schema_optionalKey(Schema_String),
    TargetTable: Schema_optionalKey(Schema_String),
    TargetPath: Schema_optionalKey(Schema_String),
    TargetType: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "MappingEntry" }),
);

export type MappingEntry = typeof MappingEntry.Type;

export const UUIDv4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_26.annotate({ identifier: "UUIDv4" })),
);

export type UUIDv4 = typeof UUIDv4.Type;

export const PredicateString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(2048),
    schemaPattern_10.annotate({ identifier: "PredicateString" }),
  ),
);

export type PredicateString = typeof PredicateString.Type;

export const Segment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SegmentNumber: Schema_Number.annotate({
      format: "int32",
      default: 0,
    }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    TotalSegments: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(10).annotate({
        expected: "a value less than or equal to 10",
      }),
    ),
  }).annotate({ identifier: "Segment" }),
);

export type Segment = typeof Segment.Type;

export const AdditionalPlanOptionsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "AdditionalPlanOptionsMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type AdditionalPlanOptionsMap = typeof AdditionalPlanOptionsMap.Type;

export const PolicyJsonString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(2).annotate({ identifier: "PolicyJsonString" }),
  ),
);

export type PolicyJsonString = typeof PolicyJsonString.Type;

export const SchemaVersionNumber = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LatestVersion: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    VersionNumber: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(100000).annotate({
          expected: "a value less than or equal to 100000",
        }),
      ),
    ),
  }).annotate({ identifier: "SchemaVersionNumber" }),
);

export type SchemaVersionNumber = typeof SchemaVersionNumber.Type;

export const SchemaDiffType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("SYNTAX_DIFF").annotate({ identifier: "SchemaDiffType" }),
);

export type SchemaDiffType = typeof SchemaDiffType.Type;

export const SchemaDefinitionDiff = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(340000),
    schemaPattern_6.annotate({ identifier: "SchemaDefinitionDiff" }),
  ),
);

export type SchemaDefinitionDiff = typeof SchemaDefinitionDiff.Type;

export const Url = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(40000).annotate({ identifier: "Url" }),
  ),
);

export type Url = typeof Url.Type;

export const TableAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("NAME"),
    Schema_Literal("TABLE_TYPE"),
    Schema_Literal("DEFAULT"),
    Schema_Literal("LATEST_ICEBERG_METADATA"),
  ]).annotate({ identifier: "TableAttributes" }),
);

export type TableAttributes = typeof TableAttributes.Type;

export const FilterString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(2048),
    schemaPattern_3.annotate({ identifier: "FilterString" }),
  ),
);

export type FilterString = typeof FilterString.Type;

export const TableResourceShareType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("FEDERATED"), Schema_Literal("ALL")]).annotate({
    identifier: "TableResourceShareType",
  }),
);

export type TableResourceShareType = typeof TableResourceShareType.Type;

export const PermissionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("COLUMN_PERMISSION"),
    Schema_Literal("CELL_FILTER_PERMISSION"),
    Schema_Literal("NESTED_PERMISSION"),
    Schema_Literal("NESTED_CELL_PERMISSION"),
  ]).annotate({ identifier: "PermissionType" }),
);

export type PermissionType = typeof PermissionType.Type;

export const ArnString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(20),
    Schema_isMaxCodePoints(2048).annotate({ identifier: "ArnString" }),
  ),
);

export type ArnString = typeof ArnString.Type;

export const Permission = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ALL"),
    Schema_Literal("SELECT"),
    Schema_Literal("ALTER"),
    Schema_Literal("DROP"),
    Schema_Literal("DELETE"),
    Schema_Literal("INSERT"),
    Schema_Literal("CREATE_DATABASE"),
    Schema_Literal("CREATE_TABLE"),
    Schema_Literal("DATA_LOCATION_ACCESS"),
  ]).annotate({ identifier: "Permission" }),
);

export type Permission = typeof Permission.Type;

export const FunctionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("REGULAR_FUNCTION"),
    Schema_Literal("AGGREGATE_FUNCTION"),
    Schema_Literal("STORED_PROCEDURE"),
  ]).annotate({ identifier: "FunctionType" }),
);

export type FunctionType = typeof FunctionType.Type;

export const TimestampFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RecordedBefore: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    RecordedAfter: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "TimestampFilter" }),
);

export type TimestampFilter = typeof TimestampFilter.Type;

export const String4096 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(4096).annotate({ identifier: "String4096" }),
  ),
);

export type String4096 = typeof String4096.Type;

export const IterableFormListItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ItemId: Schema_optionalKey(Schema_String),
    ItemName: Schema_optionalKey(Schema_String),
    Description: Schema_optionalKey(Schema_String),
    GlossaryTerms: Schema_optionalKey(
      Schema_Array(Schema_String).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
    ),
  }).annotate({ identifier: "IterableFormListItem" }),
);

export type IterableFormListItem = typeof IterableFormListItem.Type;

export const OrchestrationToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(400000).annotate({
      identifier: "OrchestrationToken",
    }),
  ),
);

export type OrchestrationToken = typeof OrchestrationToken.Type;

export const ClientTokenString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_27.annotate({ identifier: "ClientTokenString" }),
  ),
);

export type ClientTokenString = typeof ClientTokenString.Type;

export const InclusionAnnotationValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("INCLUDE"), Schema_Literal("EXCLUDE")]).annotate(
    { identifier: "InclusionAnnotationValue" },
  ),
);

export type InclusionAnnotationValue = typeof InclusionAnnotationValue.Type;

export const ExistCondition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("MUST_EXIST"),
    Schema_Literal("NOT_EXIST"),
    Schema_Literal("NONE"),
  ]).annotate({ identifier: "ExistCondition" }),
);

export type ExistCondition = typeof ExistCondition.Type;

export const EnableHybridValues = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("TRUE"), Schema_Literal("FALSE")]).annotate({
    identifier: "EnableHybridValues",
  }),
);

export type EnableHybridValues = typeof EnableHybridValues.Type;

export const MetadataKeyString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_28.annotate({ identifier: "MetadataKeyString" }),
  ),
);

export type MetadataKeyString = typeof MetadataKeyString.Type;

export const MetadataValueString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_28.annotate({ identifier: "MetadataValueString" }),
  ),
);

export type MetadataValueString = typeof MetadataValueString.Type;

export const IntegrationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("REST").annotate({ identifier: "IntegrationType" }),
);

export type IntegrationType = typeof IntegrationType.Type;

export const OrchestrationStatementCodeString =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(68000).annotate({
        identifier: "OrchestrationStatementCodeString",
      }),
    ),
  );

export type OrchestrationStatementCodeString =
  typeof OrchestrationStatementCodeString.Type;

export const OrchestrationMessageString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(400000).annotate({
      identifier: "OrchestrationMessageString",
    }),
  ),
);

export type OrchestrationMessageString = typeof OrchestrationMessageString.Type;

export const SearchText = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1000).annotate({ identifier: "SearchText" }),
  ),
);

export type SearchText = typeof SearchText.Type;

export const BlueprintParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(131072).annotate({
      identifier: "BlueprintParameters",
    }),
  ),
);

export type BlueprintParameters = typeof BlueprintParameters.Type;

export const OrchestrationIAMRoleArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024),
    schemaPattern_18.annotate({ identifier: "OrchestrationIAMRoleArn" }),
  ),
);

export type OrchestrationIAMRoleArn = typeof OrchestrationIAMRoleArn.Type;

export const OrchestrationPolicyJsonString = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(2048).annotate({
        identifier: "OrchestrationPolicyJsonString",
      }),
    ),
);

export type OrchestrationPolicyJsonString =
  typeof OrchestrationPolicyJsonString.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128).annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const DescriptionStringRemovable = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(2048),
    schemaPattern_10.annotate({ identifier: "DescriptionStringRemovable" }),
  ),
);

export type DescriptionStringRemovable = typeof DescriptionStringRemovable.Type;

export const DevEndpointCustomLibraries = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ExtraPythonLibsS3Path: Schema_optionalKey(Schema_String),
    ExtraJarsS3Path: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "DevEndpointCustomLibraries" }),
);

export type DevEndpointCustomLibraries = typeof DevEndpointCustomLibraries.Type;

export const SourceControlProvider = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("GITHUB"),
    Schema_Literal("GITLAB"),
    Schema_Literal("BITBUCKET"),
    Schema_Literal("AWS_CODE_COMMIT"),
  ]).annotate({ identifier: "SourceControlProvider" }),
);

export type SourceControlProvider = typeof SourceControlProvider.Type;

export const CommitIdString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(40),
    schemaPattern_3.annotate({ identifier: "CommitIdString" }),
  ),
);

export type CommitIdString = typeof CommitIdString.Type;

export const SourceControlAuthStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PERSONAL_ACCESS_TOKEN"),
    Schema_Literal("AWS_SECRETS_MANAGER"),
  ]).annotate({ identifier: "SourceControlAuthStrategy" }),
);

export type SourceControlAuthStrategy = typeof SourceControlAuthStrategy.Type;

export const AuthTokenString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255),
    schemaPattern_3.annotate({ identifier: "AuthTokenString" }),
  ),
);

export type AuthTokenString = typeof AuthTokenString.Type;

export const ViewUpdateAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ADD"),
    Schema_Literal("REPLACE"),
    Schema_Literal("ADD_OR_REPLACE"),
    Schema_Literal("DROP"),
  ]).annotate({ identifier: "ViewUpdateAction" }),
);

export type ViewUpdateAction = typeof ViewUpdateAction.Type;

export const BlueprintParameterSpec = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(131072).annotate({
      identifier: "BlueprintParameterSpec",
    }),
  ),
);

export type BlueprintParameterSpec = typeof BlueprintParameterSpec.Type;

export const BlueprintStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CREATING"),
    Schema_Literal("ACTIVE"),
    Schema_Literal("UPDATING"),
    Schema_Literal("FAILED"),
  ]).annotate({ identifier: "BlueprintStatus" }),
);

export type BlueprintStatus = typeof BlueprintStatus.Type;

export const CrawlerState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("READY"),
    Schema_Literal("RUNNING"),
    Schema_Literal("STOPPING"),
  ]).annotate({ identifier: "CrawlerState" }),
);

export type CrawlerState = typeof CrawlerState.Type;

export const AuditContextString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(2048).annotate({ identifier: "AuditContextString" }),
  ),
);

export type AuditContextString = typeof AuditContextString.Type;

export const ColumnNameString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024),
    schemaPattern_3.annotate({ identifier: "ColumnNameString" }),
  ),
);

export type ColumnNameString = typeof ColumnNameString.Type;

export const DatabaseNameString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1).annotate({ identifier: "databaseNameString" }),
  ),
);

export type DatabaseNameString = typeof DatabaseNameString.Type;

export const TableNameString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1).annotate({ identifier: "tableNameString" }),
  ),
);

export type TableNameString = typeof TableNameString.Type;

export const TriggerState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CREATING"),
    Schema_Literal("CREATED"),
    Schema_Literal("ACTIVATING"),
    Schema_Literal("ACTIVATED"),
    Schema_Literal("DEACTIVATING"),
    Schema_Literal("DEACTIVATED"),
    Schema_Literal("DELETING"),
    Schema_Literal("UPDATING"),
  ]).annotate({ identifier: "TriggerState" }),
);

export type TriggerState = typeof TriggerState.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const TargetRedshiftCatalog = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CatalogArn: Schema_String,
  }).annotate({ identifier: "TargetRedshiftCatalog" }),
);

export type TargetRedshiftCatalog = typeof TargetRedshiftCatalog.Type;

export const AllowFullTableExternalDataAccessEnum =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([Schema_Literal("True"), Schema_Literal("False")]).annotate({
      identifier: "AllowFullTableExternalDataAccessEnum",
    }),
  );

export type AllowFullTableExternalDataAccessEnum =
  typeof AllowFullTableExternalDataAccessEnum.Type;

export const OverwriteChildResourcePermissionsWithDefaultEnum =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([Schema_Literal("Accept"), Schema_Literal("Deny")]).annotate({
      identifier: "OverwriteChildResourcePermissionsWithDefaultEnum",
    }),
  );

export type OverwriteChildResourcePermissionsWithDefaultEnum =
  typeof OverwriteChildResourcePermissionsWithDefaultEnum.Type;

export const GrokPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048),
    schemaPattern_29.annotate({ identifier: "GrokPattern" }),
  ),
);

export type GrokPattern = typeof GrokPattern.Type;

export const CustomPatterns = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(16000),
    schemaPattern_10.annotate({ identifier: "CustomPatterns" }),
  ),
);

export type CustomPatterns = typeof CustomPatterns.Type;

export const CsvColumnDelimiter = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1),
    schemaPattern_30.annotate({ identifier: "CsvColumnDelimiter" }),
  ),
);

export type CsvColumnDelimiter = typeof CsvColumnDelimiter.Type;

export const CsvQuoteSymbol = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1),
    schemaPattern_30.annotate({ identifier: "CsvQuoteSymbol" }),
  ),
);

export type CsvQuoteSymbol = typeof CsvQuoteSymbol.Type;

export const CsvHeaderOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("UNKNOWN"),
    Schema_Literal("PRESENT"),
    Schema_Literal("ABSENT"),
  ]).annotate({ identifier: "CsvHeaderOption" }),
);

export type CsvHeaderOption = typeof CsvHeaderOption.Type;

export const CsvSerdeOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("OpenCSVSerDe"),
    Schema_Literal("LazySimpleSerDe"),
    Schema_Literal("None"),
  ]).annotate({ identifier: "CsvSerdeOption" }),
);

export type CsvSerdeOption = typeof CsvSerdeOption.Type;

export const ConnectionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("JDBC"),
    Schema_Literal("SFTP"),
    Schema_Literal("MONGODB"),
    Schema_Literal("KAFKA"),
    Schema_Literal("NETWORK"),
    Schema_Literal("MARKETPLACE"),
    Schema_Literal("CUSTOM"),
    Schema_Literal("SALESFORCE"),
    Schema_Literal("VIEW_VALIDATION_REDSHIFT"),
    Schema_Literal("VIEW_VALIDATION_ATHENA"),
    Schema_Literal("GOOGLEADS"),
    Schema_Literal("GOOGLESHEETS"),
    Schema_Literal("GOOGLEANALYTICS4"),
    Schema_Literal("SERVICENOW"),
    Schema_Literal("MARKETO"),
    Schema_Literal("SAPODATA"),
    Schema_Literal("ZENDESK"),
    Schema_Literal("JIRACLOUD"),
    Schema_Literal("NETSUITEERP"),
    Schema_Literal("HUBSPOT"),
    Schema_Literal("FACEBOOKADS"),
    Schema_Literal("INSTAGRAMADS"),
    Schema_Literal("ZOHOCRM"),
    Schema_Literal("SALESFORCEPARDOT"),
    Schema_Literal("SALESFORCEMARKETINGCLOUD"),
    Schema_Literal("ADOBEANALYTICS"),
    Schema_Literal("SLACK"),
    Schema_Literal("LINKEDIN"),
    Schema_Literal("MIXPANEL"),
    Schema_Literal("ASANA"),
    Schema_Literal("STRIPE"),
    Schema_Literal("SMARTSHEET"),
    Schema_Literal("DATADOG"),
    Schema_Literal("WOOCOMMERCE"),
    Schema_Literal("INTERCOM"),
    Schema_Literal("SNAPCHATADS"),
    Schema_Literal("PAYPAL"),
    Schema_Literal("QUICKBOOKS"),
    Schema_Literal("FACEBOOKPAGEINSIGHTS"),
    Schema_Literal("FRESHDESK"),
    Schema_Literal("TWILIO"),
    Schema_Literal("DOCUSIGNMONITOR"),
    Schema_Literal("FRESHSALES"),
    Schema_Literal("ZOOM"),
    Schema_Literal("GOOGLESEARCHCONSOLE"),
    Schema_Literal("SALESFORCECOMMERCECLOUD"),
    Schema_Literal("SAPCONCUR"),
    Schema_Literal("DYNATRACE"),
    Schema_Literal("MICROSOFTDYNAMIC365FINANCEANDOPS"),
    Schema_Literal("MICROSOFTTEAMS"),
    Schema_Literal("BLACKBAUDRAISEREDGENXT"),
    Schema_Literal("MAILCHIMP"),
    Schema_Literal("GITLAB"),
    Schema_Literal("PENDO"),
    Schema_Literal("PRODUCTBOARD"),
    Schema_Literal("CIRCLECI"),
    Schema_Literal("PIPEDIVE"),
    Schema_Literal("SENDGRID"),
    Schema_Literal("AZURECOSMOS"),
    Schema_Literal("AZURESQL"),
    Schema_Literal("BIGQUERY"),
    Schema_Literal("BLACKBAUD"),
    Schema_Literal("CLOUDERAHIVE"),
    Schema_Literal("CLOUDERAIMPALA"),
    Schema_Literal("CLOUDWATCH"),
    Schema_Literal("CLOUDWATCHMETRICS"),
    Schema_Literal("CMDB"),
    Schema_Literal("DATALAKEGEN2"),
    Schema_Literal("DB2"),
    Schema_Literal("DB2AS400"),
    Schema_Literal("DOCUMENTDB"),
    Schema_Literal("DOMO"),
    Schema_Literal("DYNAMODB"),
    Schema_Literal("GOOGLECLOUDSTORAGE"),
    Schema_Literal("HBASE"),
    Schema_Literal("KUSTOMER"),
    Schema_Literal("MICROSOFTDYNAMICS365CRM"),
    Schema_Literal("MONDAY"),
    Schema_Literal("MYSQL"),
    Schema_Literal("OKTA"),
    Schema_Literal("OPENSEARCH"),
    Schema_Literal("ORACLE"),
    Schema_Literal("PIPEDRIVE"),
    Schema_Literal("POSTGRESQL"),
    Schema_Literal("SAPHANA"),
    Schema_Literal("SQLSERVER"),
    Schema_Literal("SYNAPSE"),
    Schema_Literal("TERADATA"),
    Schema_Literal("TERADATANOS"),
    Schema_Literal("TIMESTREAM"),
    Schema_Literal("TPCDS"),
    Schema_Literal("VERTICA"),
  ]).annotate({ identifier: "ConnectionType" }),
);

export type ConnectionType = typeof ConnectionType.Type;

export const S3Target = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Path: Schema_optionalKey(Schema_String),
    Exclusions: Schema_optionalKey(Schema_Array(Schema_String)),
    ConnectionName: Schema_optionalKey(Schema_String),
    SampleSize: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    EventQueueArn: Schema_optionalKey(Schema_String),
    DlqEventQueueArn: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "S3Target" }),
);

export type S3Target = typeof S3Target.Type;

export const MongoDBTarget = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ConnectionName: Schema_optionalKey(Schema_String),
    Path: Schema_optionalKey(Schema_String),
    ScanAll: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "MongoDBTarget" }),
);

export type MongoDBTarget = typeof MongoDBTarget.Type;

export const DynamoDBTarget = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Path: Schema_optionalKey(Schema_String),
    scanAll: Schema_optionalKey(Schema_Boolean),
    scanRate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "DynamoDBTarget" }),
);

export type DynamoDBTarget = typeof DynamoDBTarget.Type;

export const DeltaTarget = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DeltaTables: Schema_optionalKey(Schema_Array(Schema_String)),
    ConnectionName: Schema_optionalKey(Schema_String),
    WriteManifest: Schema_optionalKey(Schema_Boolean),
    CreateNativeDeltaTable: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "DeltaTarget" }),
);

export type DeltaTarget = typeof DeltaTarget.Type;

export const IcebergTarget = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Paths: Schema_optionalKey(Schema_Array(Schema_String)),
    ConnectionName: Schema_optionalKey(Schema_String),
    Exclusions: Schema_optionalKey(Schema_Array(Schema_String)),
    MaximumTraversalDepth: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "IcebergTarget" }),
);

export type IcebergTarget = typeof IcebergTarget.Type;

export const HudiTarget = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Paths: Schema_optionalKey(Schema_Array(Schema_String)),
    ConnectionName: Schema_optionalKey(Schema_String),
    Exclusions: Schema_optionalKey(Schema_Array(Schema_String)),
    MaximumTraversalDepth: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "HudiTarget" }),
);

export type HudiTarget = typeof HudiTarget.Type;

export const UpdateBehavior = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("LOG"),
    Schema_Literal("UPDATE_IN_DATABASE"),
  ]).annotate({ identifier: "UpdateBehavior" }),
);

export type UpdateBehavior = typeof UpdateBehavior.Type;

export const DeleteBehavior = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("LOG"),
    Schema_Literal("DELETE_FROM_DATABASE"),
    Schema_Literal("DEPRECATE_IN_DATABASE"),
  ]).annotate({ identifier: "DeleteBehavior" }),
);

export type DeleteBehavior = typeof DeleteBehavior.Type;

export const RecrawlBehavior = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CRAWL_EVERYTHING"),
    Schema_Literal("CRAWL_NEW_FOLDERS_ONLY"),
    Schema_Literal("CRAWL_EVENT_MODE"),
  ]).annotate({ identifier: "RecrawlBehavior" }),
);

export type RecrawlBehavior = typeof RecrawlBehavior.Type;

export const CrawlerLineageSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("ENABLE"), Schema_Literal("DISABLE")]).annotate({
    identifier: "CrawlerLineageSettings",
  }),
);

export type CrawlerLineageSettings = typeof CrawlerLineageSettings.Type;

export const AccountId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(12).annotate({ identifier: "AccountId" }),
  ),
);

export type AccountId = typeof AccountId.Type;

export const URI = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024),
    schemaPattern_10.annotate({ identifier: "URI" }),
  ),
);

export type URI = typeof URI.Type;

export const IntegrationSourcePropertiesMap = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, Schema_String).check(
      Schema_isPropertyNames(Schema_String).annotate({
        identifier: "IntegrationSourcePropertiesMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type IntegrationSourcePropertiesMap =
  typeof IntegrationSourcePropertiesMap.Type;

export const TargetNamespace = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255),
    schemaPattern_31.annotate({ identifier: "TargetNamespace" }),
  ),
);

export type TargetNamespace = typeof TargetNamespace.Type;

export const UnnestSpec = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("TOPLEVEL"),
    Schema_Literal("FULL"),
    Schema_Literal("NOUNNEST"),
  ]).annotate({ identifier: "UnnestSpec" }),
);

export type UnnestSpec = typeof UnnestSpec.Type;

export const ScriptLocationString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(400000).annotate({
      identifier: "ScriptLocationString",
    }),
  ),
);

export type ScriptLocationString = typeof ScriptLocationString.Type;

export const PythonVersionString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_32.annotate({ identifier: "PythonVersionString" }),
  ),
);

export type PythonVersionString = typeof PythonVersionString.Type;

export const RuntimeNameString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(64),
    schemaPattern_33.annotate({ identifier: "RuntimeNameString" }),
  ),
);

export type RuntimeNameString = typeof RuntimeNameString.Type;

export const ConnectionString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(255).annotate({ identifier: "ConnectionString" }),
  ),
);

export type ConnectionString = typeof ConnectionString.Type;

export const TransformType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("FIND_MATCHES").annotate({ identifier: "TransformType" }),
);

export type TransformType = typeof TransformType.Type;

export const CodeGenIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255),
    schemaPattern_34.annotate({ identifier: "CodeGenIdentifier" }),
  ),
);

export type CodeGenIdentifier = typeof CodeGenIdentifier.Type;

export const CodeGenNodeArg = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String,
    Value: Schema_String,
    Param: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
  }).annotate({ identifier: "CodeGenNodeArg" }),
);

export type CodeGenNodeArg = typeof CodeGenNodeArg.Type;

export const OrchestrationArgumentsValue = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(4096),
      schemaPattern_10.annotate({ identifier: "OrchestrationArgumentsValue" }),
    ),
);

export type OrchestrationArgumentsValue =
  typeof OrchestrationArgumentsValue.Type;

export const SessionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PROVISIONING"),
    Schema_Literal("READY"),
    Schema_Literal("FAILED"),
    Schema_Literal("TIMEOUT"),
    Schema_Literal("STOPPING"),
    Schema_Literal("STOPPED"),
  ]).annotate({ identifier: "SessionStatus" }),
);

export type SessionStatus = typeof SessionStatus.Type;

export const ViewTextString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(409600).annotate({ identifier: "ViewTextString" }),
  ),
);

export type ViewTextString = typeof ViewTextString.Type;

export const TableTypeString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(255).annotate({ identifier: "TableTypeString" }),
  ),
);

export type TableTypeString = typeof TableTypeString.Type;

export const Logical = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("AND"), Schema_Literal("ANY")]).annotate({
    identifier: "Logical",
  }),
);

export type Logical = typeof Logical.Type;

export const PrincipalType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("USER"),
    Schema_Literal("ROLE"),
    Schema_Literal("GROUP"),
  ]).annotate({ identifier: "PrincipalType" }),
);

export type PrincipalType = typeof PrincipalType.Type;

export const ErrorDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ErrorCode: Schema_optionalKey(Schema_String),
    ErrorMessage: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "ErrorDetails" }),
);

export type ErrorDetails = typeof ErrorDetails.Type;

export const AuthenticationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("BASIC"),
    Schema_Literal("OAUTH2"),
    Schema_Literal("CUSTOM"),
    Schema_Literal("IAM"),
  ]).annotate({ identifier: "AuthenticationType" }),
);

export type AuthenticationType = typeof AuthenticationType.Type;

export const DataOperation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("READ"), Schema_Literal("WRITE")]).annotate({
    identifier: "DataOperation",
  }),
);

export type DataOperation = typeof DataOperation.Type;

export const FieldDataType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("INT"),
    Schema_Literal("SMALLINT"),
    Schema_Literal("BIGINT"),
    Schema_Literal("FLOAT"),
    Schema_Literal("LONG"),
    Schema_Literal("DATE"),
    Schema_Literal("BOOLEAN"),
    Schema_Literal("MAP"),
    Schema_Literal("ARRAY"),
    Schema_Literal("STRING"),
    Schema_Literal("TIMESTAMP"),
    Schema_Literal("DECIMAL"),
    Schema_Literal("BYTE"),
    Schema_Literal("SHORT"),
    Schema_Literal("DOUBLE"),
    Schema_Literal("STRUCT"),
    Schema_Literal("BINARY"),
    Schema_Literal("UNION"),
  ]).annotate({ identifier: "FieldDataType" }),
);

export type FieldDataType = typeof FieldDataType.Type;

export const FieldFilterOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("LESS_THAN"),
    Schema_Literal("GREATER_THAN"),
    Schema_Literal("BETWEEN"),
    Schema_Literal("EQUAL_TO"),
    Schema_Literal("NOT_EQUAL_TO"),
    Schema_Literal("GREATER_THAN_OR_EQUAL_TO"),
    Schema_Literal("LESS_THAN_OR_EQUAL_TO"),
    Schema_Literal("CONTAINS"),
    Schema_Literal("ORDER_BY"),
  ]).annotate({ identifier: "FieldFilterOperator" }),
);

export type FieldFilterOperator = typeof FieldFilterOperator.Type;

export const CustomProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "CustomProperties",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type CustomProperties = typeof CustomProperties.Type;

export const BlueprintRunState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("RUNNING"),
    Schema_Literal("SUCCEEDED"),
    Schema_Literal("FAILED"),
    Schema_Literal("ROLLING_BACK"),
  ]).annotate({ identifier: "BlueprintRunState" }),
);

export type BlueprintRunState = typeof BlueprintRunState.Type;

export const TypeString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(20000),
    schemaPattern_3.annotate({ identifier: "TypeString" }),
  ),
);

export type TypeString = typeof TypeString.Type;

export const ComputationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("FULL"),
    Schema_Literal("INCREMENTAL"),
  ]).annotate({ identifier: "ComputationType" }),
);

export type ComputationType = typeof ComputationType.Type;

export const ColumnStatisticsState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("STARTING"),
    Schema_Literal("RUNNING"),
    Schema_Literal("SUCCEEDED"),
    Schema_Literal("FAILED"),
    Schema_Literal("STOPPED"),
  ]).annotate({ identifier: "ColumnStatisticsState" }),
);

export type ColumnStatisticsState = typeof ColumnStatisticsState.Type;

export const ScheduleType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("CRON"), Schema_Literal("AUTO")]).annotate({
    identifier: "ScheduleType",
  }),
);

export type ScheduleType = typeof ScheduleType.Type;

export const SettingSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("CATALOG"), Schema_Literal("TABLE")]).annotate({
    identifier: "SettingSource",
  }),
);

export type SettingSource = typeof SettingSource.Type;

export const LongValueString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(16384).annotate({ identifier: "LongValueString" }),
  ),
);

export type LongValueString = typeof LongValueString.Type;

export const KmsKeyArnString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_36.annotate({ identifier: "KmsKeyArnString" }),
  ),
);

export type KmsKeyArnString = typeof KmsKeyArnString.Type;

export const DataQualityRuleResultDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ format: "password" }).check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(2048),
      schemaPattern_10.annotate({
        identifier: "DataQualityRuleResultDescription",
      }),
    ),
  );

export type DataQualityRuleResultDescription =
  typeof DataQualityRuleResultDescription.Type;

export const DataQualityRuleResultStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("PASS"),
      Schema_Literal("FAIL"),
      Schema_Literal("ERROR"),
    ]).annotate({ identifier: "DataQualityRuleResultStatus" }),
);

export type DataQualityRuleResultStatus =
  typeof DataQualityRuleResultStatus.Type;

export const EvaluatedMetricsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
  )
    .annotate({ format: "password" })
    .check(
      Schema_isPropertyNames(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_3,
        ),
      ).annotate({
        identifier: "EvaluatedMetricsMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type EvaluatedMetricsMap = typeof EvaluatedMetricsMap.Type;

export const RuleMetricsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
  )
    .annotate({ format: "password" })
    .check(
      Schema_isPropertyNames(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_3,
        ),
      ).annotate({
        identifier: "RuleMetricsMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type RuleMetricsMap = typeof RuleMetricsMap.Type;

export const DataQualityObservationDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ format: "password" }).check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(2048),
      schemaPattern_10.annotate({
        identifier: "DataQualityObservationDescription",
      }),
    ),
  );

export type DataQualityObservationDescription =
  typeof DataQualityObservationDescription.Type;

export const DQCompositeRuleEvaluationMethod = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([Schema_Literal("COLUMN"), Schema_Literal("ROW")]).annotate({
      identifier: "DQCompositeRuleEvaluationMethod",
    }),
);

export type DQCompositeRuleEvaluationMethod =
  typeof DQCompositeRuleEvaluationMethod.Type;

export const ObservationConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("ALL"), Schema_Literal("NONE")]).annotate({
    identifier: "ObservationConfiguration",
  }),
);

export type ObservationConfiguration = typeof ObservationConfiguration.Type;

export const ObservationMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("SCHEDULED"), Schema_Literal("FIXED")]).annotate(
    { identifier: "ObservationMode" },
  ),
);

export type ObservationMode = typeof ObservationMode.Type;

export const OptionValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_37.annotate({ identifier: "OptionValue" }),
  ),
);

export type OptionValue = typeof OptionValue.Type;

export const JobRunState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("STARTING"),
    Schema_Literal("RUNNING"),
    Schema_Literal("STOPPING"),
    Schema_Literal("STOPPED"),
    Schema_Literal("SUCCEEDED"),
    Schema_Literal("FAILED"),
    Schema_Literal("TIMEOUT"),
    Schema_Literal("ERROR"),
    Schema_Literal("WAITING"),
    Schema_Literal("EXPIRED"),
  ]).annotate({ identifier: "JobRunState" }),
);

export type JobRunState = typeof JobRunState.Type;

export const TaskType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("EVALUATION"),
    Schema_Literal("LABELING_SET_GENERATION"),
    Schema_Literal("IMPORT_LABELS"),
    Schema_Literal("EXPORT_LABELS"),
    Schema_Literal("FIND_MATCHES"),
  ]).annotate({ identifier: "TaskType" }),
);

export type TaskType = typeof TaskType.Type;

export const ImportLabelsTaskRunProperties = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InputS3Path: Schema_optionalKey(Schema_String),
      Replace: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
    }).annotate({ identifier: "ImportLabelsTaskRunProperties" }),
);

export type ImportLabelsTaskRunProperties =
  typeof ImportLabelsTaskRunProperties.Type;

export const ExportLabelsTaskRunProperties = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      OutputS3Path: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "ExportLabelsTaskRunProperties" }),
);

export type ExportLabelsTaskRunProperties =
  typeof ExportLabelsTaskRunProperties.Type;

export const LabelingSetGenerationTaskRunProperties =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      OutputS3Path: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "LabelingSetGenerationTaskRunProperties" }),
  );

export type LabelingSetGenerationTaskRunProperties =
  typeof LabelingSetGenerationTaskRunProperties.Type;

export const TaskRunSortColumnType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("TASK_RUN_TYPE"),
    Schema_Literal("STATUS"),
    Schema_Literal("STARTED"),
  ]).annotate({ identifier: "TaskRunSortColumnType" }),
);

export type TaskRunSortColumnType = typeof TaskRunSortColumnType.Type;

export const SortDirectionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("DESCENDING"),
    Schema_Literal("ASCENDING"),
  ]).annotate({ identifier: "SortDirectionType" }),
);

export type SortDirectionType = typeof SortDirectionType.Type;

export const ColumnTypeString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(131072),
    schemaPattern_3.annotate({ identifier: "ColumnTypeString" }),
  ),
);

export type ColumnTypeString = typeof ColumnTypeString.Type;

export const TransformSortColumnType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("NAME"),
    Schema_Literal("TRANSFORM_TYPE"),
    Schema_Literal("STATUS"),
    Schema_Literal("CREATED"),
    Schema_Literal("LAST_MODIFIED"),
  ]).annotate({ identifier: "TransformSortColumnType" }),
);

export type TransformSortColumnType = typeof TransformSortColumnType.Type;

export const MaterializedViewRefreshState = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("STARTING"),
      Schema_Literal("RUNNING"),
      Schema_Literal("SUCCEEDED"),
      Schema_Literal("FAILED"),
      Schema_Literal("STOPPED"),
    ]).annotate({ identifier: "MaterializedViewRefreshState" }),
);

export type MaterializedViewRefreshState =
  typeof MaterializedViewRefreshState.Type;

export const MaterializedViewRefreshType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("FULL"),
      Schema_Literal("INCREMENTAL"),
    ]).annotate({ identifier: "MaterializedViewRefreshType" }),
);

export type MaterializedViewRefreshType =
  typeof MaterializedViewRefreshType.Type;

export const PartitionIndexStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CREATING"),
    Schema_Literal("ACTIVE"),
    Schema_Literal("DELETING"),
    Schema_Literal("FAILED"),
  ]).annotate({ identifier: "PartitionIndexStatus" }),
);

export type PartitionIndexStatus = typeof PartitionIndexStatus.Type;

export const SparkConnectEndpointUrl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(2048),
    schemaPattern_38.annotate({ identifier: "SparkConnectEndpointUrl" }),
  ),
);

export type SparkConnectEndpointUrl = typeof SparkConnectEndpointUrl.Type;

export const SensitiveString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(16384).annotate({ identifier: "SensitiveString" }),
  ),
);

export type SensitiveString = typeof SensitiveString.Type;

export const StatementState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("WAITING"),
    Schema_Literal("RUNNING"),
    Schema_Literal("AVAILABLE"),
    Schema_Literal("CANCELLING"),
    Schema_Literal("CANCELLED"),
    Schema_Literal("ERROR"),
  ]).annotate({ identifier: "StatementState" }),
);

export type StatementState = typeof StatementState.Type;

export const ConfigurationSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("catalog"), Schema_Literal("table")]).annotate({
    identifier: "ConfigurationSource",
  }),
);

export type ConfigurationSource = typeof ConfigurationSource.Type;

export const ViewDialect = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("REDSHIFT"),
    Schema_Literal("ATHENA"),
    Schema_Literal("SPARK"),
  ]).annotate({ identifier: "ViewDialect" }),
);

export type ViewDialect = typeof ViewDialect.Type;

export const ViewDialectVersionString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255).annotate({
      identifier: "ViewDialectVersionString",
    }),
  ),
);

export type ViewDialectVersionString = typeof ViewDialectVersionString.Type;

export const WorkflowRunStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("RUNNING"),
    Schema_Literal("COMPLETED"),
    Schema_Literal("STOPPING"),
    Schema_Literal("STOPPED"),
    Schema_Literal("ERROR"),
  ]).annotate({ identifier: "WorkflowRunStatus" }),
);

export type WorkflowRunStatus = typeof WorkflowRunStatus.Type;

export const WorkflowRunStatistics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TotalActions: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    TimeoutActions: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    FailedActions: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    StoppedActions: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    SucceededActions: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    RunningActions: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    ErroredActions: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    WaitingActions: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
  }).annotate({ identifier: "WorkflowRunStatistics" }),
);

export type WorkflowRunStatistics = typeof WorkflowRunStatistics.Type;

export const StartingEventBatchCondition = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      BatchSize: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      BatchWindow: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
    }).annotate({ identifier: "StartingEventBatchCondition" }),
);

export type StartingEventBatchCondition =
  typeof StartingEventBatchCondition.Type;

export const DisplayName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128).annotate({ identifier: "DisplayName" }),
  ),
);

export type DisplayName = typeof DisplayName.Type;

export const Vendor = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128).annotate({ identifier: "Vendor" }),
  ),
);

export type Vendor = typeof Vendor.Type;

export const FieldName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CRAWL_ID"),
    Schema_Literal("STATE"),
    Schema_Literal("START_TIME"),
    Schema_Literal("END_TIME"),
    Schema_Literal("DPU_HOUR"),
  ]).annotate({ identifier: "FieldName" }),
);

export type FieldName = typeof FieldName.Type;

export const FilterOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("GT"),
    Schema_Literal("GE"),
    Schema_Literal("LT"),
    Schema_Literal("LE"),
    Schema_Literal("EQ"),
    Schema_Literal("NE"),
  ]).annotate({ identifier: "FilterOperator" }),
);

export type FilterOperator = typeof FilterOperator.Type;

export const CrawlerHistoryState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("RUNNING"),
    Schema_Literal("COMPLETED"),
    Schema_Literal("FAILED"),
    Schema_Literal("STOPPED"),
  ]).annotate({ identifier: "CrawlerHistoryState" }),
);

export type CrawlerHistoryState = typeof CrawlerHistoryState.Type;

export const LogGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(512),
    schemaPattern_39.annotate({ identifier: "LogGroup" }),
  ),
);

export type LogGroup = typeof LogGroup.Type;

export const LogStream = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(512),
    schemaPattern_40.annotate({ identifier: "LogStream" }),
  ),
);

export type LogStream = typeof LogStream.Type;

export const MessagePrefix = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255),
    schemaPattern_3.annotate({ identifier: "MessagePrefix" }),
  ),
);

export type MessagePrefix = typeof MessagePrefix.Type;

export const StatisticNameString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255),
    schemaPattern_41.annotate({ identifier: "StatisticNameString" }),
  ),
);

export type StatisticNameString = typeof StatisticNameString.Type;

export const StatisticEvaluationLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Dataset"),
    Schema_Literal("Column"),
    Schema_Literal("Multicolumn"),
  ]).annotate({ identifier: "StatisticEvaluationLevel" }),
);

export type StatisticEvaluationLevel = typeof StatisticEvaluationLevel.Type;

export const TableOptimizerEventType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("starting"),
    Schema_Literal("completed"),
    Schema_Literal("failed"),
    Schema_Literal("in_progress"),
  ]).annotate({ identifier: "TableOptimizerEventType" }),
);

export type TableOptimizerEventType = typeof TableOptimizerEventType.Type;

export const RunMetrics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NumberOfBytesCompacted: Schema_optionalKey(Schema_String),
    NumberOfFilesCompacted: Schema_optionalKey(Schema_String),
    NumberOfDpus: Schema_optionalKey(Schema_String),
    JobDurationInHour: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "RunMetrics" }),
);

export type RunMetrics = typeof RunMetrics.Type;

export const CompactionStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("binpack"),
    Schema_Literal("sort"),
    Schema_Literal("z-order"),
  ]).annotate({ identifier: "CompactionStrategy" }),
);

export type CompactionStrategy = typeof CompactionStrategy.Type;

export const DataQualityEngine = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("SPARK"), Schema_Literal("PYTHON")]).annotate({
    identifier: "DataQualityEngine",
  }),
);

export type DataQualityEngine = typeof DataQualityEngine.Type;

export const SearchAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128).annotate({ identifier: "SearchAttribute" }),
  ),
);

export type SearchAttribute = typeof SearchAttribute.Type;

export const SearchSortOrder = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ASCENDING"),
    Schema_Literal("DESCENDING"),
  ]).annotate({ identifier: "SearchSortOrder" }),
);

export type SearchSortOrder = typeof SearchSortOrder.Type;

export const Comparator = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("EQUALS"),
    Schema_Literal("GREATER_THAN"),
    Schema_Literal("LESS_THAN"),
    Schema_Literal("GREATER_THAN_EQUALS"),
    Schema_Literal("LESS_THAN_EQUALS"),
  ]).annotate({ identifier: "Comparator" }),
);

export type Comparator = typeof Comparator.Type;

export const Sort = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("ASC"), Schema_Literal("DESC")]).annotate({
    identifier: "Sort",
  }),
);

export type Sort = typeof Sort.Type;

export const LocationString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(2056),
    schemaPattern_10.annotate({ identifier: "LocationString" }),
  ),
);

export type LocationString = typeof LocationString.Type;

export const FormatString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(128),
    schemaPattern_3.annotate({ identifier: "FormatString" }),
  ),
);

export type FormatString = typeof FormatString.Type;

export const ParametersMapValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(512000).annotate({
      identifier: "ParametersMapValue",
    }),
  ),
);

export type ParametersMapValue = typeof ParametersMapValue.Type;

export const ScheduleState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SCHEDULED"),
    Schema_Literal("NOT_SCHEDULED"),
    Schema_Literal("TRANSITIONING"),
  ]).annotate({ identifier: "ScheduleState" }),
);

export type ScheduleState = typeof ScheduleState.Type;

export const LastCrawlStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SUCCEEDED"),
    Schema_Literal("CANCELLED"),
    Schema_Literal("FAILED"),
  ]).annotate({ identifier: "LastCrawlStatus" }),
);

export type LastCrawlStatus = typeof LastCrawlStatus.Type;

export const ContextValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "ContextValue" }),
  ),
);

export type ContextValue = typeof ContextValue.Type;

export const FederationIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(512),
    schemaPattern_3.annotate({ identifier: "FederationIdentifier" }),
  ),
);

export type FederationIdentifier = typeof FederationIdentifier.Type;

export const PropertyValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048).annotate({ identifier: "PropertyValue" }),
  ),
);

export type PropertyValue = typeof PropertyValue.Type;

export const SecretArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_42.annotate({ identifier: "SecretArn" })),
);

export type SecretArn = typeof SecretArn.Type;

export const KmsKeyArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_43.annotate({ identifier: "KmsKeyArn" })),
);

export type KmsKeyArn = typeof KmsKeyArn.Type;

export const JdbcMetadataEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("COMMENTS"),
    Schema_Literal("RAWTYPES"),
  ]).annotate({ identifier: "JdbcMetadataEntry" }),
);

export type JdbcMetadataEntry = typeof JdbcMetadataEntry.Type;

export const MLUserDataEncryptionModeString = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("DISABLED"),
      Schema_Literal("SSE-KMS"),
    ]).annotate({ identifier: "MLUserDataEncryptionModeString" }),
);

export type MLUserDataEncryptionModeString =
  typeof MLUserDataEncryptionModeString.Type;

export const S3EncryptionMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("DISABLED"),
    Schema_Literal("SSE-KMS"),
    Schema_Literal("SSE-S3"),
  ]).annotate({ identifier: "S3EncryptionMode" }),
);

export type S3EncryptionMode = typeof S3EncryptionMode.Type;

export const CloudWatchEncryptionMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("DISABLED"),
    Schema_Literal("SSE-KMS"),
  ]).annotate({ identifier: "CloudWatchEncryptionMode" }),
);

export type CloudWatchEncryptionMode = typeof CloudWatchEncryptionMode.Type;

export const JobBookmarksEncryptionMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("DISABLED"),
    Schema_Literal("CSE-KMS"),
  ]).annotate({ identifier: "JobBookmarksEncryptionMode" }),
);

export type JobBookmarksEncryptionMode = typeof JobBookmarksEncryptionMode.Type;

export const DataQualityEncryptionMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("DISABLED"),
    Schema_Literal("SSE-KMS"),
  ]).annotate({ identifier: "DataQualityEncryptionMode" }),
);

export type DataQualityEncryptionMode = typeof DataQualityEncryptionMode.Type;

export const CommentString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(255),
    schemaPattern_3.annotate({ identifier: "CommentString" }),
  ),
);

export type CommentString = typeof CommentString.Type;

export const LastRefreshType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("FULL"),
    Schema_Literal("INCREMENTAL"),
  ]).annotate({ identifier: "LastRefreshType" }),
);

export type LastRefreshType = typeof LastRefreshType.Type;

export const MetadataOperation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("CREATE").annotate({ identifier: "MetadataOperation" }),
);

export type MetadataOperation = typeof MetadataOperation.Type;

export const GlueConnectionNameString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1).annotate({ identifier: "glueConnectionNameString" }),
  ),
);

export type GlueConnectionNameString = typeof GlueConnectionNameString.Type;

export const IcebergRetentionConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      snapshotRetentionPeriodInDays: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      numberOfSnapshotsToRetain: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      cleanExpiredFiles: Schema_optionalKey(Schema_Boolean),
      runRateInHours: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
    }).annotate({ identifier: "IcebergRetentionConfiguration" }),
);

export type IcebergRetentionConfiguration =
  typeof IcebergRetentionConfiguration.Type;

export const IcebergOrphanFileDeletionConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      orphanFileRetentionPeriodInDays: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      location: Schema_optionalKey(Schema_String),
      runRateInHours: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
    }).annotate({ identifier: "IcebergOrphanFileDeletionConfiguration" }),
  );

export type IcebergOrphanFileDeletionConfiguration =
  typeof IcebergOrphanFileDeletionConfiguration.Type;

export const LogicalOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("EQUALS").annotate({ identifier: "LogicalOperator" }),
);

export type LogicalOperator = typeof LogicalOperator.Type;

export const CrawlState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("RUNNING"),
    Schema_Literal("CANCELLING"),
    Schema_Literal("CANCELLED"),
    Schema_Literal("SUCCEEDED"),
    Schema_Literal("FAILED"),
    Schema_Literal("ERROR"),
  ]).annotate({ identifier: "CrawlState" }),
);

export type CrawlState = typeof CrawlState.Type;

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("JAR"),
    Schema_Literal("FILE"),
    Schema_Literal("ARCHIVE"),
  ]).annotate({ identifier: "ResourceType" }),
);

export type ResourceType = typeof ResourceType.Type;

export const PropertyName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128).annotate({ identifier: "PropertyName" }),
  ),
);

export type PropertyName = typeof PropertyName.Type;

export const PropertyDescriptionString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024).annotate({
      identifier: "PropertyDescriptionString",
    }),
  ),
);

export type PropertyDescriptionString = typeof PropertyDescriptionString.Type;

export const PropertyType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("USER_INPUT"),
    Schema_Literal("SECRET"),
    Schema_Literal("READ_ONLY"),
    Schema_Literal("UNUSED"),
    Schema_Literal("SECRET_OR_USER_INPUT"),
  ]).annotate({ identifier: "PropertyType" }),
);

export type PropertyType = typeof PropertyType.Type;

export const PropertyLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("HEADER"),
    Schema_Literal("BODY"),
    Schema_Literal("QUERY_PARAM"),
    Schema_Literal("PATH"),
  ]).annotate({ identifier: "PropertyLocation" }),
);

export type PropertyLocation = typeof PropertyLocation.Type;

export const ComputeEnvironmentName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128).annotate({
      identifier: "ComputeEnvironmentName",
    }),
  ),
);

export type ComputeEnvironmentName = typeof ComputeEnvironmentName.Type;

export const ComputeEnvironmentConfigurationDescriptionString =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1024).annotate({
        identifier: "ComputeEnvironmentConfigurationDescriptionString",
      }),
    ),
  );

export type ComputeEnvironmentConfigurationDescriptionString =
  typeof ComputeEnvironmentConfigurationDescriptionString.Type;

export const HTTPMethod = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("GET"), Schema_Literal("POST")]).annotate({
    identifier: "HTTPMethod",
  }),
);

export type HTTPMethod = typeof HTTPMethod.Type;

export const PathString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(512),
    schemaPattern_44.annotate({ identifier: "PathString" }),
  ),
);

export type PathString = typeof PathString.Type;

export const ColumnStatisticsType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("BOOLEAN"),
    Schema_Literal("DATE"),
    Schema_Literal("DECIMAL"),
    Schema_Literal("DOUBLE"),
    Schema_Literal("LONG"),
    Schema_Literal("STRING"),
    Schema_Literal("BINARY"),
  ]).annotate({ identifier: "ColumnStatisticsType" }),
);

export type ColumnStatisticsType = typeof ColumnStatisticsType.Type;

export const BooleanColumnStatisticsData = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NumberOfTrues: Schema_Number.annotate({
        format: "int64",
        default: 0,
      }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
      NumberOfFalses: Schema_Number.annotate({
        format: "int64",
        default: 0,
      }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
      NumberOfNulls: Schema_Number.annotate({
        format: "int64",
        default: 0,
      }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    }).annotate({ identifier: "BooleanColumnStatisticsData" }),
);

export type BooleanColumnStatisticsData =
  typeof BooleanColumnStatisticsData.Type;

export const DateColumnStatisticsData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MinimumValue: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    MaximumValue: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    NumberOfNulls: Schema_Number.annotate({
      format: "int64",
      default: 0,
    }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    NumberOfDistinctValues: Schema_Number.annotate({
      format: "int64",
      default: 0,
    }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  }).annotate({ identifier: "DateColumnStatisticsData" }),
);

export type DateColumnStatisticsData = typeof DateColumnStatisticsData.Type;

export const DoubleColumnStatisticsData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MinimumValue: Schema_optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
    MaximumValue: Schema_optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
    NumberOfNulls: Schema_Number.annotate({
      format: "int64",
      default: 0,
    }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    NumberOfDistinctValues: Schema_Number.annotate({
      format: "int64",
      default: 0,
    }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  }).annotate({ identifier: "DoubleColumnStatisticsData" }),
);

export type DoubleColumnStatisticsData = typeof DoubleColumnStatisticsData.Type;

export const LongColumnStatisticsData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MinimumValue: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    MaximumValue: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    NumberOfNulls: Schema_Number.annotate({
      format: "int64",
      default: 0,
    }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    NumberOfDistinctValues: Schema_Number.annotate({
      format: "int64",
      default: 0,
    }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  }).annotate({ identifier: "LongColumnStatisticsData" }),
);

export type LongColumnStatisticsData = typeof LongColumnStatisticsData.Type;

export const StringColumnStatisticsData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MaximumLength: Schema_Number.annotate({
      format: "int64",
      default: 0,
    }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    AverageLength: Schema_Number.annotate({
      format: "double",
      default: 0,
    }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    NumberOfNulls: Schema_Number.annotate({
      format: "int64",
      default: 0,
    }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    NumberOfDistinctValues: Schema_Number.annotate({
      format: "int64",
      default: 0,
    }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  }).annotate({ identifier: "StringColumnStatisticsData" }),
);

export type StringColumnStatisticsData = typeof StringColumnStatisticsData.Type;

export const BinaryColumnStatisticsData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MaximumLength: Schema_Number.annotate({
      format: "int64",
      default: 0,
    }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    AverageLength: Schema_Number.annotate({
      format: "double",
      default: 0,
    }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    NumberOfNulls: Schema_Number.annotate({
      format: "int64",
      default: 0,
    }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  }).annotate({ identifier: "BinaryColumnStatisticsData" }),
);

export type BinaryColumnStatisticsData = typeof BinaryColumnStatisticsData.Type;

export const ExecutionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("FAILED"), Schema_Literal("STARTED")]).annotate({
    identifier: "ExecutionStatus",
  }),
);

export type ExecutionStatus = typeof ExecutionStatus.Type;

export const CatalogEncryptionMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("DISABLED"),
    Schema_Literal("SSE-KMS"),
    Schema_Literal("SSE-KMS-WITH-SERVICE-ROLE"),
  ]).annotate({ identifier: "CatalogEncryptionMode" }),
);

export type CatalogEncryptionMode = typeof CatalogEncryptionMode.Type;

export const IAMRoleArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_45.annotate({ identifier: "IAMRoleArn" })),
);

export type IAMRoleArn = typeof IAMRoleArn.Type;

export const PreProcessingQueryString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(51200),
    schemaPattern_10.annotate({ identifier: "PreProcessingQueryString" }),
  ),
);

export type PreProcessingQueryString = typeof PreProcessingQueryString.Type;

export const DataQualityMetricValues = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ActualValue: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ExpectedValue: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LowerLimit: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    UpperLimit: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "DataQualityMetricValues" }),
);

export type DataQualityMetricValues = typeof DataQualityMetricValues.Type;

export const ResultTypeEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ALL"),
    Schema_Literal("PASSED_ONLY"),
    Schema_Literal("FAILED_ONLY"),
  ]).annotate({ identifier: "ResultTypeEnum" }),
);

export type ResultTypeEnum = typeof ResultTypeEnum.Type;

export const ConfusionMatrix = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NumTruePositives: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    NumFalsePositives: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    NumTrueNegatives: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    NumFalseNegatives: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "ConfusionMatrix" }),
);

export type ConfusionMatrix = typeof ConfusionMatrix.Type;

export const BackfillErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ENCRYPTED_PARTITION_ERROR"),
    Schema_Literal("INTERNAL_ERROR"),
    Schema_Literal("INVALID_PARTITION_TYPE_DATA_ERROR"),
    Schema_Literal("MISSING_PARTITION_VALUE_ERROR"),
    Schema_Literal("UNSUPPORTED_PARTITION_CHARACTER_ERROR"),
  ]).annotate({ identifier: "BackfillErrorCode" }),
);

export type BackfillErrorCode = typeof BackfillErrorCode.Type;

export const StatementOutputData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TextPlain: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "StatementOutputData" }),
);

export type StatementOutputData = typeof StatementOutputData.Type;

export const TableIdString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(100),
    schemaPattern_3.annotate({ identifier: "TableIdString" }),
  ),
);

export type TableIdString = typeof TableIdString.Type;

export const StringToStringMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "StringToStringMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type StringToStringMap = typeof StringToStringMap.Type;

export const ResourceAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("UPDATE"), Schema_Literal("CREATE")]).annotate({
    identifier: "ResourceAction",
  }),
);

export type ResourceAction = typeof ResourceAction.Type;

export const ResourceState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("QUEUED"),
    Schema_Literal("IN_PROGRESS"),
    Schema_Literal("SUCCESS"),
    Schema_Literal("STOPPED"),
    Schema_Literal("FAILED"),
  ]).annotate({ identifier: "ResourceState" }),
);

export type ResourceState = typeof ResourceState.Type;

export const IcebergCompactionMetrics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NumberOfBytesCompacted: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    NumberOfFilesCompacted: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    DpuHours: Schema_optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
    NumberOfDpus: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    JobDurationInHour: Schema_optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
  }).annotate({ identifier: "IcebergCompactionMetrics" }),
);

export type IcebergCompactionMetrics = typeof IcebergCompactionMetrics.Type;

export const IcebergRetentionMetrics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NumberOfDataFilesDeleted: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    NumberOfManifestFilesDeleted: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    NumberOfManifestListsDeleted: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    DpuHours: Schema_optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
    NumberOfDpus: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    JobDurationInHour: Schema_optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
  }).annotate({ identifier: "IcebergRetentionMetrics" }),
);

export type IcebergRetentionMetrics = typeof IcebergRetentionMetrics.Type;

export const IcebergOrphanFileDeletionMetrics =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NumberOfOrphanFilesDeleted: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64", default: 0 }).check(
          Schema_isInt(),
        ),
      ),
      DpuHours: Schema_optionalKey(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
      NumberOfDpus: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
        ),
      ),
      JobDurationInHour: Schema_optionalKey(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
    }).annotate({ identifier: "IcebergOrphanFileDeletionMetrics" }),
  );

export type IcebergOrphanFileDeletionMetrics =
  typeof IcebergOrphanFileDeletionMetrics.Type;

export const ConnectorPropertyKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_27.annotate({ identifier: "ConnectorPropertyKey" }),
  ),
);

export type ConnectorPropertyKey = typeof ConnectorPropertyKey.Type;

export const ConnectorOAuth2GrantType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CLIENT_CREDENTIALS"),
    Schema_Literal("JWT_BEARER"),
    Schema_Literal("AUTHORIZATION_CODE"),
  ]).annotate({ identifier: "ConnectorOAuth2GrantType" }),
);

export type ConnectorOAuth2GrantType = typeof ConnectorOAuth2GrantType.Type;

export const SearchFilterOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("equals"),
    Schema_Literal("greaterThan"),
    Schema_Literal("greaterThanOrEquals"),
    Schema_Literal("lessThan"),
    Schema_Literal("lessThanOrEquals"),
    Schema_Literal("notExists"),
  ]).annotate({ identifier: "SearchFilterOperator" }),
);

export type SearchFilterOperator = typeof SearchFilterOperator.Type;

export const SearchMapKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128).annotate({ identifier: "SearchMapKey" }),
  ),
);

export type SearchMapKey = typeof SearchMapKey.Type;

export const LocationMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "LocationMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type LocationMap = typeof LocationMap.Type;

export const NodeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CRAWLER"),
    Schema_Literal("JOB"),
    Schema_Literal("TRIGGER"),
  ]).annotate({ identifier: "NodeType" }),
);

export type NodeType = typeof NodeType.Type;

export const DataLakePrincipalString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255).annotate({
      identifier: "DataLakePrincipalString",
    }),
  ),
);

export type DataLakePrincipalString = typeof DataLakePrincipalString.Type;

export const OAuth2GrantType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("AUTHORIZATION_CODE"),
    Schema_Literal("CLIENT_CREDENTIALS"),
    Schema_Literal("JWT_BEARER"),
    Schema_Literal("REFRESH_TOKEN"),
  ]).annotate({ identifier: "OAuth2GrantType" }),
);

export type OAuth2GrantType = typeof OAuth2GrantType.Type;

export const TokenUrl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_46.annotate({ identifier: "TokenUrl" }),
  ),
);

export type TokenUrl = typeof TokenUrl.Type;

export const Username = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(512),
    schemaPattern_47.annotate({ identifier: "Username" }),
  ),
);

export type Username = typeof Username.Type;

export const Password = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(512),
    schemaPattern_33.annotate({ identifier: "Password" }),
  ),
);

export type Password = typeof Password.Type;

export const CredentialValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048).annotate({ identifier: "CredentialValue" }),
  ),
);

export type CredentialValue = typeof CredentialValue.Type;

export const NodeName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_48.annotate({ identifier: "NodeName" })),
);

export type NodeName = typeof NodeName.Type;

export const EnclosedInStringProperty = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_49.annotate({ identifier: "EnclosedInStringProperty" }),
  ),
);

export type EnclosedInStringProperty = typeof EnclosedInStringProperty.Type;

export const EnclosedInStringPropertyWithQuote =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      schemaPattern_49.annotate({
        identifier: "EnclosedInStringPropertyWithQuote",
      }),
    ),
  );

export type EnclosedInStringPropertyWithQuote =
  typeof EnclosedInStringPropertyWithQuote.Type;

export const SqlQuery = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_50.annotate({ identifier: "SqlQuery" })),
);

export type SqlQuery = typeof SqlQuery.Type;

export const S3SourceAdditionalOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BoundedSize: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    BoundedFiles: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "S3SourceAdditionalOptions" }),
);

export type S3SourceAdditionalOptions = typeof S3SourceAdditionalOptions.Type;

export const CompressionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("gzip"), Schema_Literal("bzip2")]).annotate({
    identifier: "CompressionType",
  }),
);

export type CompressionType = typeof CompressionType.Type;

export const Separator = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("comma"),
    Schema_Literal("ctrla"),
    Schema_Literal("pipe"),
    Schema_Literal("semicolon"),
    Schema_Literal("tab"),
  ]).annotate({ identifier: "Separator" }),
);

export type Separator = typeof Separator.Type;

export const QuoteChar = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("quote"),
    Schema_Literal("quillemet"),
    Schema_Literal("single_quote"),
    Schema_Literal("disabled"),
  ]).annotate({ identifier: "QuoteChar" }),
);

export type QuoteChar = typeof QuoteChar.Type;

export const ParquetCompressionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("snappy"),
    Schema_Literal("lzo"),
    Schema_Literal("gzip"),
    Schema_Literal("brotli"),
    Schema_Literal("lz4"),
    Schema_Literal("uncompressed"),
    Schema_Literal("none"),
  ]).annotate({ identifier: "ParquetCompressionType" }),
);

export type ParquetCompressionType = typeof ParquetCompressionType.Type;

export const NodeId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_14.annotate({ identifier: "NodeId" })),
);

export type NodeId = typeof NodeId.Type;

export const TargetFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("json"),
    Schema_Literal("csv"),
    Schema_Literal("avro"),
    Schema_Literal("orc"),
    Schema_Literal("parquet"),
    Schema_Literal("hudi"),
    Schema_Literal("delta"),
    Schema_Literal("iceberg"),
    Schema_Literal("hyper"),
    Schema_Literal("xml"),
  ]).annotate({ identifier: "TargetFormat" }),
);

export type TargetFormat = typeof TargetFormat.Type;

export const JoinType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("equijoin"),
    Schema_Literal("left"),
    Schema_Literal("right"),
    Schema_Literal("outer"),
    Schema_Literal("leftsemi"),
    Schema_Literal("leftanti"),
  ]).annotate({ identifier: "JoinType" }),
);

export type JoinType = typeof JoinType.Type;

export const FilterLogicalOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("AND"), Schema_Literal("OR")]).annotate({
    identifier: "FilterLogicalOperator",
  }),
);

export type FilterLogicalOperator = typeof FilterLogicalOperator.Type;

export const ExtendedString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_51.annotate({ identifier: "ExtendedString" }),
  ),
);

export type ExtendedString = typeof ExtendedString.Type;

export const StreamingDataPreviewOptions = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PollingTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(10).annotate({
            expected: "a value greater than or equal to 10",
          }),
        ),
      ),
      RecordPollingLimit: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    }).annotate({ identifier: "StreamingDataPreviewOptions" }),
);

export type StreamingDataPreviewOptions =
  typeof StreamingDataPreviewOptions.Type;

export const NullCheckBoxList = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IsEmpty: Schema_optionalKey(Schema_Boolean),
    IsNullString: Schema_optionalKey(Schema_Boolean),
    IsNegOne: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "NullCheckBoxList" }),
);

export type NullCheckBoxList = typeof NullCheckBoxList.Type;

export const UnionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("ALL"), Schema_Literal("DISTINCT")]).annotate({
    identifier: "UnionType",
  }),
);

export type UnionType = typeof UnionType.Type;

export const PiiType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("RowAudit"),
    Schema_Literal("RowHashing"),
    Schema_Literal("RowMasking"),
    Schema_Literal("RowPartialMasking"),
    Schema_Literal("ColumnAudit"),
    Schema_Literal("ColumnHashing"),
    Schema_Literal("ColumnMasking"),
  ]).annotate({ identifier: "PiiType" }),
);

export type PiiType = typeof PiiType.Type;

export const MaskValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_52.annotate({ identifier: "MaskValue" }),
  ),
);

export type MaskValue = typeof MaskValue.Type;

export const GenericLimitedString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_14.annotate({ identifier: "GenericLimitedString" }),
  ),
);

export type GenericLimitedString = typeof GenericLimitedString.Type;

export const DQDLString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(65536),
    schemaPattern_53.annotate({ identifier: "DQDLString" }),
  ),
);

export type DQDLString = typeof DQDLString.Type;

export const DQTransformOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PrimaryInput"),
    Schema_Literal("EvaluationResults"),
  ]).annotate({ identifier: "DQTransformOutput" }),
);

export type DQTransformOutput = typeof DQTransformOutput.Type;

export const HudiTargetCompressionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("gzip"),
    Schema_Literal("lzo"),
    Schema_Literal("uncompressed"),
    Schema_Literal("snappy"),
  ]).annotate({ identifier: "HudiTargetCompressionType" }),
);

export type HudiTargetCompressionType = typeof HudiTargetCompressionType.Type;

export const JDBCConnectionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("sqlserver"),
    Schema_Literal("mysql"),
    Schema_Literal("oracle"),
    Schema_Literal("postgresql"),
    Schema_Literal("redshift"),
  ]).annotate({ identifier: "JDBCConnectionType" }),
);

export type JDBCConnectionType = typeof JDBCConnectionType.Type;

export const DeltaTargetCompressionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("uncompressed"),
    Schema_Literal("snappy"),
  ]).annotate({ identifier: "DeltaTargetCompressionType" }),
);

export type DeltaTargetCompressionType = typeof DeltaTargetCompressionType.Type;

export const DQAdditionalOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(
      Schema_Union([
        Schema_Literal("performanceTuning.caching"),
        Schema_Literal("observations.scope"),
        Schema_Literal("compositeRuleEvaluation.method"),
      ]),
    ).annotate({
      identifier: "DQAdditionalOptions",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type DQAdditionalOptions = typeof DQAdditionalOptions.Type;

export const ConnectorOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "ConnectorOptions",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ConnectorOptions = typeof ConnectorOptions.Type;

export const IcebergTargetCompressionType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("gzip"),
      Schema_Literal("lzo"),
      Schema_Literal("uncompressed"),
      Schema_Literal("snappy"),
    ]).annotate({ identifier: "IcebergTargetCompressionType" }),
);

export type IcebergTargetCompressionType =
  typeof IcebergTargetCompressionType.Type;

export const HyperTargetCompressionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("uncompressed").annotate({
    identifier: "HyperTargetCompressionType",
  }),
);

export type HyperTargetCompressionType = typeof HyperTargetCompressionType.Type;

export const SubObjectSourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("HIVE_PARQUET"),
    Schema_Literal("HIVE_ORC"),
    Schema_Literal("HIVE_CSV"),
    Schema_Literal("HIVE_JSON"),
    Schema_Literal("PLAIN_PARQUET"),
    Schema_Literal("ICEBERG"),
  ]).annotate({ identifier: "SubObjectSourceType" }),
);

export type SubObjectSourceType = typeof SubObjectSourceType.Type;

export const SparkPipelineInfoValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(2048).annotate({
      identifier: "SparkPipelineInfoValue",
    }),
  ),
);

export type SparkPipelineInfoValue = typeof SparkPipelineInfoValue.Type;

export const ConfigValueString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_54.annotate({ identifier: "ConfigValueString" }),
  ),
);

export type ConfigValueString = typeof ConfigValueString.Type;

export const AllowedValueDescriptionString = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1024).annotate({
        identifier: "AllowedValueDescriptionString",
      }),
    ),
);

export type AllowedValueDescriptionString =
  typeof AllowedValueDescriptionString.Type;

export const AllowedValueValueString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128).annotate({
      identifier: "AllowedValueValueString",
    }),
  ),
);

export type AllowedValueValueString = typeof AllowedValueValueString.Type;

export const JsonPathString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(512),
    schemaPattern_55.annotate({ identifier: "JsonPathString" }),
  ),
);

export type JsonPathString = typeof JsonPathString.Type;

export const FilterMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("QUERY_PARAMS"),
    Schema_Literal("FILTER_STRING"),
  ]).annotate({ identifier: "FilterMode" }),
);

export type FilterMode = typeof FilterMode.Type;

export const ConnectionStringToStringMap = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, Schema_String).check(
      Schema_isPropertyNames(Schema_String).annotate({
        identifier: "ConnectionStringToStringMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type ConnectionStringToStringMap =
  typeof ConnectionStringToStringMap.Type;

export const BetweenConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LowBoundKey: Schema_optionalKey(Schema_String),
    HighBoundKey: Schema_optionalKey(Schema_String),
    Template: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "BetweenConfiguration" }),
);

export type BetweenConfiguration = typeof BetweenConfiguration.Type;

export const FilterStringConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    QueryParameterName: Schema_String,
    QuoteStringValues: Schema_optionalKey(Schema_Boolean),
    QuoteCharacter: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "FilterStringConfiguration" }),
);

export type FilterStringConfiguration = typeof FilterStringConfiguration.Type;

export const DecimalNumber = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    UnscaledValue: Schema_String,
    Scale: Schema_Number.annotate({ format: "int32", default: 0 }).check(
      Schema_isInt(),
    ),
  }).annotate({ identifier: "DecimalNumber" }),
);

export type DecimalNumber = typeof DecimalNumber.Type;

export const IcebergStructTypeEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("struct").annotate({ identifier: "IcebergStructTypeEnum" }),
);

export type IcebergStructTypeEnum = typeof IcebergStructTypeEnum.Type;

export const ContentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("APPLICATION_JSON"),
    Schema_Literal("URL_ENCODED"),
  ]).annotate({ identifier: "ContentType" }),
);

export type ContentType = typeof ContentType.Type;

export const SearchFilterStringValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({
      identifier: "SearchFilterStringValue",
    }),
  ),
);

export type SearchFilterStringValue = typeof SearchFilterStringValue.Type;

export const UserManagedClientApplicationClientId =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(2048),
      schemaPattern_47.annotate({
        identifier: "UserManagedClientApplicationClientId",
      }),
    ),
  );

export type UserManagedClientApplicationClientId =
  typeof UserManagedClientApplicationClientId.Type;

export const AWSManagedClientApplicationReference =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(2048),
      schemaPattern_47.annotate({
        identifier: "AWSManagedClientApplicationReference",
      }),
    ),
  );

export type AWSManagedClientApplicationReference =
  typeof AWSManagedClientApplicationReference.Type;

export const TokenUrlParameterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(512).annotate({
      identifier: "TokenUrlParameterValue",
    }),
  ),
);

export type TokenUrlParameterValue = typeof TokenUrlParameterValue.Type;

export const AuthorizationCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(4096),
    schemaPattern_47.annotate({ identifier: "AuthorizationCode" }),
  ),
);

export type AuthorizationCode = typeof AuthorizationCode.Type;

export const RedirectUri = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(512),
    schemaPattern_56.annotate({ identifier: "RedirectUri" }),
  ),
);

export type RedirectUri = typeof RedirectUri.Type;

export const UserManagedClientApplicationClientSecret =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ format: "password" }).check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(512),
      schemaPattern_57.annotate({
        identifier: "UserManagedClientApplicationClientSecret",
      }),
    ),
  );

export type UserManagedClientApplicationClientSecret =
  typeof UserManagedClientApplicationClientSecret.Type;

export const AccessToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(4096),
    schemaPattern_57.annotate({ identifier: "AccessToken" }),
  ),
);

export type AccessToken = typeof AccessToken.Type;

export const RefreshToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(4096),
    schemaPattern_57.annotate({ identifier: "RefreshToken" }),
  ),
);

export type RefreshToken = typeof RefreshToken.Type;

export const JwtToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(8000),
    schemaPattern_58.annotate({ identifier: "JwtToken" }),
  ),
);

export type JwtToken = typeof JwtToken.Type;

export const UpdateCatalogBehavior = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("UPDATE_IN_DATABASE"),
    Schema_Literal("LOG"),
  ]).annotate({ identifier: "UpdateCatalogBehavior" }),
);

export type UpdateCatalogBehavior = typeof UpdateCatalogBehavior.Type;

export const FilterOperation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("EQ"),
    Schema_Literal("LT"),
    Schema_Literal("GT"),
    Schema_Literal("LTE"),
    Schema_Literal("GTE"),
    Schema_Literal("REGEX"),
    Schema_Literal("ISNULL"),
  ]).annotate({ identifier: "FilterOperation" }),
);

export type FilterOperation = typeof FilterOperation.Type;

export const StartingPosition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("latest"),
    Schema_Literal("trim_horizon"),
    Schema_Literal("earliest"),
    Schema_Literal("timestamp"),
  ]).annotate({ identifier: "StartingPosition" }),
);

export type StartingPosition = typeof StartingPosition.Type;

export const AggFunction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("avg"),
    Schema_Literal("countDistinct"),
    Schema_Literal("count"),
    Schema_Literal("first"),
    Schema_Literal("last"),
    Schema_Literal("kurtosis"),
    Schema_Literal("max"),
    Schema_Literal("min"),
    Schema_Literal("skewness"),
    Schema_Literal("stddev_samp"),
    Schema_Literal("stddev_pop"),
    Schema_Literal("sum"),
    Schema_Literal("sumDistinct"),
    Schema_Literal("var_samp"),
    Schema_Literal("var_pop"),
  ]).annotate({ identifier: "AggFunction" }),
);

export type AggFunction = typeof AggFunction.Type;

export const ParamType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("str"),
    Schema_Literal("int"),
    Schema_Literal("float"),
    Schema_Literal("complex"),
    Schema_Literal("bool"),
    Schema_Literal("list"),
    Schema_Literal("null"),
  ]).annotate({ identifier: "ParamType" }),
);

export type ParamType = typeof ParamType.Type;

export const DQStopJobOnFailureTiming = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Immediate"),
    Schema_Literal("AfterDataLoad"),
  ]).annotate({ identifier: "DQStopJobOnFailureTiming" }),
);

export type DQStopJobOnFailureTiming = typeof DQStopJobOnFailureTiming.Type;

export const AmazonRedshiftAdvancedOption = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Key: Schema_optionalKey(Schema_String),
      Value: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "AmazonRedshiftAdvancedOption" }),
);

export type AmazonRedshiftAdvancedOption =
  typeof AmazonRedshiftAdvancedOption.Type;

export const RecipeVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(16).annotate({ identifier: "RecipeVersion" }),
  ),
);

export type RecipeVersion = typeof RecipeVersion.Type;

export const DdbExportType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("ddb"), Schema_Literal("s3")]).annotate({
    identifier: "DdbExportType",
  }),
);

export type DdbExportType = typeof DdbExportType.Type;

export const IcebergSortDirection = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("asc"), Schema_Literal("desc")]).annotate({
    identifier: "IcebergSortDirection",
  }),
);

export type IcebergSortDirection = typeof IcebergSortDirection.Type;

export const IcebergNullOrder = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("nulls-first"),
    Schema_Literal("nulls-last"),
  ]).annotate({ identifier: "IcebergNullOrder" }),
);

export type IcebergNullOrder = typeof IcebergNullOrder.Type;

export const IcebergUpdateAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("add-schema"),
    Schema_Literal("set-current-schema"),
    Schema_Literal("add-spec"),
    Schema_Literal("set-default-spec"),
    Schema_Literal("add-sort-order"),
    Schema_Literal("set-default-sort-order"),
    Schema_Literal("set-location"),
    Schema_Literal("set-properties"),
    Schema_Literal("remove-properties"),
    Schema_Literal("add-encryption-key"),
    Schema_Literal("remove-encryption-key"),
  ]).annotate({ identifier: "IcebergUpdateAction" }),
);

export type IcebergUpdateAction = typeof IcebergUpdateAction.Type;

export const EncryptionKeyIdString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(2056),
    schemaPattern_10.annotate({ identifier: "EncryptionKeyIdString" }),
  ),
);

export type EncryptionKeyIdString = typeof EncryptionKeyIdString.Type;

export const GlueStudioColumnNameString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024),
    schemaPattern_3.annotate({ identifier: "GlueStudioColumnNameString" }),
  ),
);

export type GlueStudioColumnNameString = typeof GlueStudioColumnNameString.Type;

export const GlueRecordType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("DATE"),
    Schema_Literal("STRING"),
    Schema_Literal("TIMESTAMP"),
    Schema_Literal("INT"),
    Schema_Literal("FLOAT"),
    Schema_Literal("LONG"),
    Schema_Literal("BIGDECIMAL"),
    Schema_Literal("BYTE"),
    Schema_Literal("SHORT"),
    Schema_Literal("DOUBLE"),
  ]).annotate({ identifier: "GlueRecordType" }),
);

export type GlueRecordType = typeof GlueRecordType.Type;

export const FilterValueType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("COLUMNEXTRACTED"),
    Schema_Literal("CONSTANT"),
  ]).annotate({ identifier: "FilterValueType" }),
);

export type FilterValueType = typeof FilterValueType.Type;

export const Operation = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_59.annotate({ identifier: "Operation" }),
  ),
);

export type Operation = typeof Operation.Type;

export const DatabrewCondition = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_59.annotate({ identifier: "DatabrewCondition" }),
  ),
);

export type DatabrewCondition = typeof DatabrewCondition.Type;

export const DatabrewConditionValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024).annotate({
      identifier: "DatabrewConditionValue",
    }),
  ),
);

export type DatabrewConditionValue = typeof DatabrewConditionValue.Type;

export const TargetColumn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024).annotate({ identifier: "TargetColumn" }),
  ),
);

export type TargetColumn = typeof TargetColumn.Type;

export const DefaultValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024),
    schemaPattern_61.annotate({ identifier: "DefaultValue" }),
  ),
);

export type DefaultValue = typeof DefaultValue.Type;

export const EncryptedKeyMetadataString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(2056),
    schemaPattern_10.annotate({ identifier: "EncryptedKeyMetadataString" }),
  ),
);

export type EncryptedKeyMetadataString = typeof EncryptedKeyMetadataString.Type;

export const ParameterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(32768).annotate({ identifier: "ParameterValue" }),
  ),
);

export type ParameterValue = typeof ParameterValue.Type;

export const ItemError: Schema_Codec<ItemError> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ItemError> =>
      Schema_Struct({
        ItemIdentifier: Schema_optionalKey(ItemIdentifier),
        Code: Schema_optionalKey(Schema_String),
        Message: Schema_optionalKey(Schema_String),
      }).annotate({ identifier: "ItemError" }),
  );

export type ItemError = {
  readonly ItemIdentifier?: ItemIdentifier;
  readonly Code?: typeof Schema_String.Type;
  readonly Message?: typeof Schema_String.Type;
};

export const RunIdentifier: Schema_Codec<RunIdentifier> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RunIdentifier> =>
      Schema_Struct({
        RunId: Schema_optionalKey(HashString),
        JobRunId: Schema_optionalKey(HashString),
      }).annotate({ identifier: "RunIdentifier" }),
  );

export type RunIdentifier = {
  readonly RunId?: HashString;
  readonly JobRunId?: HashString;
};

export const CustomEntityType: Schema_Codec<CustomEntityType> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CustomEntityType> =>
      Schema_Struct({
        Name: NameString,
        RegexString: NameString,
        ContextWords: Schema_optionalKey(
          Schema_Array(NameString).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(20),
          ),
        ),
      }).annotate({ identifier: "CustomEntityType" }),
  );

export type CustomEntityType = {
  readonly Name: NameString;
  readonly RegexString: NameString;
  readonly ContextWords?: ReadonlyArray<NameString>;
};

export const CreateXMLClassifierRequest: Schema_Codec<CreateXMLClassifierRequest> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CreateXMLClassifierRequest> =>
      Schema_Struct({
        Classification: Schema_String,
        Name: NameString,
        RowTag: Schema_optionalKey(Schema_String),
      }).annotate({ identifier: "CreateXMLClassifierRequest" }),
  );

export type CreateXMLClassifierRequest = {
  readonly Classification: typeof Schema_String.Type;
  readonly Name: NameString;
  readonly RowTag?: typeof Schema_String.Type;
};

export const CreateJsonClassifierRequest: Schema_Codec<CreateJsonClassifierRequest> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CreateJsonClassifierRequest> =>
      Schema_Struct({
        Name: NameString,
        JsonPath: Schema_String,
      }).annotate({ identifier: "CreateJsonClassifierRequest" }),
  );

export type CreateJsonClassifierRequest = {
  readonly Name: NameString;
  readonly JsonPath: typeof Schema_String.Type;
};

export const DataQualityTargetTable: Schema_Codec<DataQualityTargetTable> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DataQualityTargetTable> =>
      Schema_Struct({
        TableName: NameString,
        DatabaseName: NameString,
        CatalogId: Schema_optionalKey(NameString),
      }).annotate({ identifier: "DataQualityTargetTable" }),
  );

export type DataQualityTargetTable = {
  readonly TableName: NameString;
  readonly DatabaseName: NameString;
  readonly CatalogId?: NameString;
};

export const PartitionIndex: Schema_Codec<PartitionIndex> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<PartitionIndex> =>
      Schema_Struct({
        Keys: Schema_Array(NameString).check(Schema_isMinLength(1)),
        IndexName: NameString,
      }).annotate({ identifier: "PartitionIndex" }),
  );

export type PartitionIndex = {
  readonly Keys: ReadonlyArray<NameString>;
  readonly IndexName: NameString;
};

export const CatalogImportStatus: Schema_Codec<CatalogImportStatus> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CatalogImportStatus> =>
      Schema_Struct({
        ImportCompleted: Schema_optionalKey(
          Schema_Boolean.annotate({ default: false }),
        ),
        ImportTime: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        ImportedBy: Schema_optionalKey(NameString),
      }).annotate({ identifier: "CatalogImportStatus" }),
  );

export type CatalogImportStatus = {
  readonly ImportCompleted?: typeof Schema_Boolean.Type;
  readonly ImportTime?: typeof Schema_Number.Type;
  readonly ImportedBy?: NameString;
};

export const CrawlerMetrics: Schema_Codec<CrawlerMetrics> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CrawlerMetrics> =>
      Schema_Struct({
        CrawlerName: Schema_optionalKey(NameString),
        TimeLeftSeconds: Schema_optionalKey(
          Schema_Number.annotate({ format: "double", default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        StillEstimating: Schema_optionalKey(
          Schema_Boolean.annotate({ default: false }),
        ),
        LastRuntimeSeconds: Schema_optionalKey(
          Schema_Number.annotate({ format: "double", default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        MedianRuntimeSeconds: Schema_optionalKey(
          Schema_Number.annotate({ format: "double", default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        TablesCreated: Schema_optionalKey(
          Schema_Number.annotate({ format: "int32", default: 0 }).check(
            Schema_isInt(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        TablesUpdated: Schema_optionalKey(
          Schema_Number.annotate({ format: "int32", default: 0 }).check(
            Schema_isInt(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        TablesDeleted: Schema_optionalKey(
          Schema_Number.annotate({ format: "int32", default: 0 }).check(
            Schema_isInt(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      }).annotate({ identifier: "CrawlerMetrics" }),
  );

export type CrawlerMetrics = {
  readonly CrawlerName?: NameString;
  readonly TimeLeftSeconds?: typeof Schema_Number.Type;
  readonly StillEstimating?: typeof Schema_Boolean.Type;
  readonly LastRuntimeSeconds?: typeof Schema_Number.Type;
  readonly MedianRuntimeSeconds?: typeof Schema_Number.Type;
  readonly TablesCreated?: typeof Schema_Number.Type;
  readonly TablesUpdated?: typeof Schema_Number.Type;
  readonly TablesDeleted?: typeof Schema_Number.Type;
};

export const PublishDataQualityResultDimensions: Schema_Codec<PublishDataQualityResultDimensions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<PublishDataQualityResultDimensions> =>
      Schema_Record(Schema_String, NameString).check(
        Schema_isMinProperties(1).annotate({
          expected: "a value with at least 1 entry",
        }),
        Schema_isMaxProperties(10).annotate({
          expected: "a value with at most 10 entries",
        }),
        Schema_isPropertyNames(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_3,
          ),
        ).annotate({
          identifier: "PublishDataQualityResultDimensions",
          expected: "an object with property names matching the schema",
        }),
      ),
  );

export type PublishDataQualityResultDimensions = Readonly<
  Record<typeof Schema_String.Type, NameString>
>;

export const PublishDataQualityResultTags: Schema_Codec<PublishDataQualityResultTags> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<PublishDataQualityResultTags> =>
      Schema_Record(Schema_String, NameString).check(
        Schema_isMinProperties(1).annotate({
          expected: "a value with at least 1 entry",
        }),
        Schema_isMaxProperties(5).annotate({
          expected: "a value with at most 5 entries",
        }),
        Schema_isPropertyNames(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_3,
          ),
        ).annotate({
          identifier: "PublishDataQualityResultTags",
          expected: "an object with property names matching the schema",
        }),
      ),
  );

export type PublishDataQualityResultTags = Readonly<
  Record<typeof Schema_String.Type, NameString>
>;

export const PublishDataQualityResultDescriptors: Schema_Codec<PublishDataQualityResultDescriptors> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<PublishDataQualityResultDescriptors> =>
      Schema_Record(Schema_String, NameString).check(
        Schema_isMinProperties(0).annotate({
          expected: "a value with at least 0 entries",
        }),
        Schema_isMaxProperties(10).annotate({
          expected: "a value with at most 10 entries",
        }),
        Schema_isPropertyNames(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_3,
          ),
        ).annotate({
          identifier: "PublishDataQualityResultDescriptors",
          expected: "an object with property names matching the schema",
        }),
      ),
  );

export type PublishDataQualityResultDescriptors = Readonly<
  Record<typeof Schema_String.Type, NameString>
>;

export const CatalogEntry: Schema_Codec<CatalogEntry> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CatalogEntry> =>
      Schema_Struct({
        DatabaseName: NameString,
        TableName: NameString,
      }).annotate({ identifier: "CatalogEntry" }),
  );

export type CatalogEntry = {
  readonly DatabaseName: NameString;
  readonly TableName: NameString;
};

export const UpdateXMLClassifierRequest: Schema_Codec<UpdateXMLClassifierRequest> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<UpdateXMLClassifierRequest> =>
      Schema_Struct({
        Name: NameString,
        Classification: Schema_optionalKey(Schema_String),
        RowTag: Schema_optionalKey(Schema_String),
      }).annotate({ identifier: "UpdateXMLClassifierRequest" }),
  );

export type UpdateXMLClassifierRequest = {
  readonly Name: NameString;
  readonly Classification?: typeof Schema_String.Type;
  readonly RowTag?: typeof Schema_String.Type;
};

export const UpdateJsonClassifierRequest: Schema_Codec<UpdateJsonClassifierRequest> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<UpdateJsonClassifierRequest> =>
      Schema_Struct({
        Name: NameString,
        JsonPath: Schema_optionalKey(Schema_String),
      }).annotate({ identifier: "UpdateJsonClassifierRequest" }),
  );

export type UpdateJsonClassifierRequest = {
  readonly Name: NameString;
  readonly JsonPath?: typeof Schema_String.Type;
};

export const PhysicalConnectionRequirements: Schema_Codec<PhysicalConnectionRequirements> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<PhysicalConnectionRequirements> =>
      Schema_Struct({
        SubnetId: Schema_optionalKey(NameString),
        SecurityGroupIdList: Schema_optionalKey(
          Schema_Array(NameString).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(50),
          ),
        ),
        AvailabilityZone: Schema_optionalKey(NameString),
      }).annotate({ identifier: "PhysicalConnectionRequirements" }),
  );

export type PhysicalConnectionRequirements = {
  readonly SubnetId?: NameString;
  readonly SecurityGroupIdList?: ReadonlyArray<NameString>;
  readonly AvailabilityZone?: NameString;
};

export const CatalogTarget: Schema_Codec<CatalogTarget> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CatalogTarget> =>
      Schema_Struct({
        DatabaseName: NameString,
        Tables: Schema_Array(NameString).check(Schema_isMinLength(1)),
        ConnectionName: Schema_optionalKey(Schema_String),
        EventQueueArn: Schema_optionalKey(Schema_String),
        DlqEventQueueArn: Schema_optionalKey(Schema_String),
      }).annotate({ identifier: "CatalogTarget" }),
  );

export type CatalogTarget = {
  readonly DatabaseName: NameString;
  readonly Tables: ReadonlyArray<NameString>;
  readonly ConnectionName?: typeof Schema_String.Type;
  readonly EventQueueArn?: typeof Schema_String.Type;
  readonly DlqEventQueueArn?: typeof Schema_String.Type;
};

export const DatabaseIdentifier: Schema_Codec<DatabaseIdentifier> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DatabaseIdentifier> =>
      Schema_Struct({
        CatalogId: Schema_optionalKey(CatalogIdString),
        DatabaseName: Schema_optionalKey(NameString),
        Region: Schema_optionalKey(NameString),
      }).annotate({ identifier: "DatabaseIdentifier" }),
  );

export type DatabaseIdentifier = {
  readonly CatalogId?: CatalogIdString;
  readonly DatabaseName?: NameString;
  readonly Region?: NameString;
};

export const TableIdentifier: Schema_Codec<TableIdentifier> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TableIdentifier> =>
      Schema_Struct({
        CatalogId: Schema_optionalKey(CatalogIdString),
        DatabaseName: Schema_optionalKey(NameString),
        Name: Schema_optionalKey(NameString),
        Region: Schema_optionalKey(NameString),
      }).annotate({ identifier: "TableIdentifier" }),
  );

export type TableIdentifier = {
  readonly CatalogId?: CatalogIdString;
  readonly DatabaseName?: NameString;
  readonly Name?: NameString;
  readonly Region?: NameString;
};

export const XMLClassifier: Schema_Codec<XMLClassifier> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<XMLClassifier> =>
      Schema_Struct({
        Name: NameString,
        Classification: Schema_String,
        CreationTime: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        LastUpdated: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        Version: Schema_optionalKey(
          Schema_Number.annotate({ format: "int64", default: 0 }).check(
            Schema_isInt(),
          ),
        ),
        RowTag: Schema_optionalKey(Schema_String),
      }).annotate({ identifier: "XMLClassifier" }),
  );

export type XMLClassifier = {
  readonly Name: NameString;
  readonly Classification: typeof Schema_String.Type;
  readonly CreationTime?: typeof Schema_Number.Type;
  readonly LastUpdated?: typeof Schema_Number.Type;
  readonly Version?: typeof Schema_Number.Type;
  readonly RowTag?: typeof Schema_String.Type;
};

export const JsonClassifier: Schema_Codec<JsonClassifier> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<JsonClassifier> =>
      Schema_Struct({
        Name: NameString,
        CreationTime: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        LastUpdated: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        Version: Schema_optionalKey(
          Schema_Number.annotate({ format: "int64", default: 0 }).check(
            Schema_isInt(),
          ),
        ),
        JsonPath: Schema_String,
      }).annotate({ identifier: "JsonClassifier" }),
  );

export type JsonClassifier = {
  readonly Name: NameString;
  readonly CreationTime?: typeof Schema_Number.Type;
  readonly LastUpdated?: typeof Schema_Number.Type;
  readonly Version?: typeof Schema_Number.Type;
  readonly JsonPath: typeof Schema_String.Type;
};

export const ConnectionPasswordEncryption: Schema_Codec<ConnectionPasswordEncryption> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ConnectionPasswordEncryption> =>
      Schema_Struct({
        ReturnConnectionPasswordEncrypted: Schema_Boolean.annotate({
          default: false,
        }),
        AwsKmsKeyId: Schema_optionalKey(NameString),
      }).annotate({ identifier: "ConnectionPasswordEncryption" }),
  );

export type ConnectionPasswordEncryption = {
  readonly ReturnConnectionPasswordEncrypted: typeof Schema_Boolean.Type;
  readonly AwsKmsKeyId?: NameString;
};

export const Labels: Schema_Codec<Labels> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<Labels> =>
    Schema_Record(Schema_String, NameString).check(
      Schema_isPropertyNames(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_3,
        ),
      ).annotate({
        identifier: "Labels",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type Labels = Readonly<Record<typeof Schema_String.Type, NameString>>;

export const FindMatchesTaskRunProperties: Schema_Codec<FindMatchesTaskRunProperties> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FindMatchesTaskRunProperties> =>
      Schema_Struct({
        JobId: Schema_optionalKey(HashString),
        JobName: Schema_optionalKey(NameString),
        JobRunId: Schema_optionalKey(HashString),
      }).annotate({ identifier: "FindMatchesTaskRunProperties" }),
  );

export type FindMatchesTaskRunProperties = {
  readonly JobId?: HashString;
  readonly JobName?: NameString;
  readonly JobRunId?: HashString;
};

export const RLSProperties: Schema_Codec<RLSProperties> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RLSProperties> =>
      Schema_Struct({
        DefaultRLSPolicy: Schema_optionalKey(NameString),
      }).annotate({ identifier: "RLSProperties" }),
  );

export type RLSProperties = {
  readonly DefaultRLSPolicy?: NameString;
};

export const DistributionData: Schema_Codec<DistributionData> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DistributionData> =>
      Schema_Struct({
        BinEdges: Schema_optionalKey(Schema_Array(Schema_String)),
        Count: Schema_optionalKey(
          Schema_Array(
            Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
          ),
        ),
        DataType: Schema_optionalKey(NameString),
      }).annotate({ identifier: "DistributionData" }),
  );

export type DistributionData = {
  readonly BinEdges?: ReadonlyArray<typeof Schema_String.Type>;
  readonly Count?: ReadonlyArray<typeof Schema_Number.Type>;
  readonly DataType?: NameString;
};

export const DataQualityFlagsEnabled: Schema_Codec<DataQualityFlagsEnabled> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DataQualityFlagsEnabled> =>
      Schema_Record(Schema_String, NameString).check(
        Schema_isMinProperties(0).annotate({
          expected: "a value with at least 0 entries",
        }),
        Schema_isMaxProperties(30).annotate({
          expected: "a value with at most 30 entries",
        }),
        Schema_isPropertyNames(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_3,
          ),
        ).annotate({
          identifier: "DataQualityFlagsEnabled",
          expected: "an object with property names matching the schema",
        }),
      ),
  );

export type DataQualityFlagsEnabled = Readonly<
  Record<typeof Schema_String.Type, NameString>
>;

export const Order: Schema_Codec<Order> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<Order> =>
    Schema_Struct({
      Column: NameString,
      SortOrder: Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(1).annotate({
          expected: "a value less than or equal to 1",
        }),
      ),
    }).annotate({ identifier: "Order" }),
);

export type Order = {
  readonly Column: NameString;
  readonly SortOrder: typeof Schema_Number.Type;
};

export const Edge: Schema_Codec<Edge> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<Edge> =>
    Schema_Struct({
      SourceId: Schema_optionalKey(NameString),
      DestinationId: Schema_optionalKey(NameString),
    }).annotate({ identifier: "Edge" }),
);

export type Edge = {
  readonly SourceId?: NameString;
  readonly DestinationId?: NameString;
};

export const CatalogTableConfigOptions: Schema_Codec<CatalogTableConfigOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CatalogTableConfigOptions> =>
      Schema_Struct({
        DatabaseName: Schema_optionalKey(NameString),
        TableName: Schema_optionalKey(NameString),
        S3Location: Schema_optionalKey(Schema_String),
        CatalogId: Schema_optionalKey(NameString),
      }).annotate({ identifier: "CatalogTableConfigOptions" }),
  );

export type CatalogTableConfigOptions = {
  readonly DatabaseName?: NameString;
  readonly TableName?: NameString;
  readonly S3Location?: typeof Schema_String.Type;
  readonly CatalogId?: NameString;
};

export const ColumnImportance: Schema_Codec<ColumnImportance> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ColumnImportance> =>
      Schema_Struct({
        ColumnName: Schema_optionalKey(NameString),
        Importance: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(1).annotate({
              expected: "a value less than or equal to 1",
            }),
          ),
        ),
      }).annotate({ identifier: "ColumnImportance" }),
  );

export type ColumnImportance = {
  readonly ColumnName?: NameString;
  readonly Importance?: typeof Schema_Number.Type;
};

export const BatchStopJobRunSuccessfulSubmission: Schema_Codec<BatchStopJobRunSuccessfulSubmission> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<BatchStopJobRunSuccessfulSubmission> =>
      Schema_Struct({
        JobName: Schema_optionalKey(NameString),
        JobRunId: Schema_optionalKey(IdString),
      }).annotate({ identifier: "BatchStopJobRunSuccessfulSubmission" }),
  );

export type BatchStopJobRunSuccessfulSubmission = {
  readonly JobName?: NameString;
  readonly JobRunId?: IdString;
};

export const BlueprintDetails: Schema_Codec<BlueprintDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<BlueprintDetails> =>
      Schema_Struct({
        BlueprintName: Schema_optionalKey(OrchestrationNameString),
        RunId: Schema_optionalKey(IdString),
      }).annotate({ identifier: "BlueprintDetails" }),
  );

export type BlueprintDetails = {
  readonly BlueprintName?: OrchestrationNameString;
  readonly RunId?: IdString;
};

export const Predecessor: Schema_Codec<Predecessor> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<Predecessor> =>
      Schema_Struct({
        JobName: Schema_optionalKey(NameString),
        RunId: Schema_optionalKey(IdString),
      }).annotate({ identifier: "Predecessor" }),
  );

export type Predecessor = {
  readonly JobName?: NameString;
  readonly RunId?: IdString;
};

export const AnnotationError: Schema_Codec<AnnotationError> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AnnotationError> =>
      Schema_Struct({
        ProfileId: Schema_optionalKey(HashString),
        StatisticId: Schema_optionalKey(HashString),
        FailureReason: Schema_optionalKey(DescriptionString),
      }).annotate({ identifier: "AnnotationError" }),
  );

export type AnnotationError = {
  readonly ProfileId?: HashString;
  readonly StatisticId?: HashString;
  readonly FailureReason?: DescriptionString;
};

export const UsageProfileDefinition: Schema_Codec<UsageProfileDefinition> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<UsageProfileDefinition> =>
      Schema_Struct({
        Name: Schema_optionalKey(NameString),
        Description: Schema_optionalKey(DescriptionString),
        CreatedOn: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        LastModifiedOn: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      }).annotate({ identifier: "UsageProfileDefinition" }),
  );

export type UsageProfileDefinition = {
  readonly Name?: NameString;
  readonly Description?: DescriptionString;
  readonly CreatedOn?: typeof Schema_Number.Type;
  readonly LastModifiedOn?: typeof Schema_Number.Type;
};

export const ErrorDetail: Schema_Codec<ErrorDetail> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ErrorDetail> =>
      Schema_Struct({
        ErrorCode: Schema_optionalKey(NameString),
        ErrorMessage: Schema_optionalKey(DescriptionString),
      }).annotate({ identifier: "ErrorDetail" }),
  );

export type ErrorDetail = {
  readonly ErrorCode?: NameString;
  readonly ErrorMessage?: DescriptionString;
};

export const GlueTableAdditionalOptions: Schema_Codec<GlueTableAdditionalOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<GlueTableAdditionalOptions> =>
      Schema_Record(Schema_String, DescriptionString).check(
        Schema_isMinProperties(1).annotate({
          expected: "a value with at least 1 entry",
        }),
        Schema_isMaxProperties(10).annotate({
          expected: "a value with at most 10 entries",
        }),
        Schema_isPropertyNames(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_3,
          ),
        ).annotate({
          identifier: "GlueTableAdditionalOptions",
          expected: "an object with property names matching the schema",
        }),
      ),
  );

export type GlueTableAdditionalOptions = Readonly<
  Record<typeof Schema_String.Type, DescriptionString>
>;

export const StatisticPropertiesMap: Schema_Codec<StatisticPropertiesMap> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<StatisticPropertiesMap> =>
      Schema_Record(Schema_String, DescriptionString)
        .annotate({ format: "password" })
        .check(
          Schema_isPropertyNames(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(255),
              schemaPattern_3,
            ),
          ).annotate({
            identifier: "StatisticPropertiesMap",
            expected: "an object with property names matching the schema",
          }),
        ),
  );

export type StatisticPropertiesMap = Readonly<
  Record<typeof Schema_String.Type, DescriptionString>
>;

export const DevEndpoint: Schema_Codec<DevEndpoint> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DevEndpoint> =>
      Schema_Struct({
        EndpointName: Schema_optionalKey(Schema_String),
        RoleArn: Schema_optionalKey(RoleArn),
        SecurityGroupIds: Schema_optionalKey(Schema_Array(Schema_String)),
        SubnetId: Schema_optionalKey(Schema_String),
        YarnEndpointAddress: Schema_optionalKey(Schema_String),
        PrivateAddress: Schema_optionalKey(Schema_String),
        ZeppelinRemoteSparkInterpreterPort: Schema_optionalKey(
          Schema_Number.annotate({ format: "int32", default: 0 }).check(
            Schema_isInt(),
          ),
        ),
        PublicAddress: Schema_optionalKey(Schema_String),
        Status: Schema_optionalKey(Schema_String),
        WorkerType: Schema_optionalKey(WorkerType),
        GlueVersion: Schema_optionalKey(GlueVersionString),
        NumberOfWorkers: Schema_optionalKey(
          Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
        ),
        NumberOfNodes: Schema_optionalKey(
          Schema_Number.annotate({ format: "int32", default: 0 }).check(
            Schema_isInt(),
          ),
        ),
        AvailabilityZone: Schema_optionalKey(Schema_String),
        VpcId: Schema_optionalKey(Schema_String),
        ExtraPythonLibsS3Path: Schema_optionalKey(Schema_String),
        ExtraJarsS3Path: Schema_optionalKey(Schema_String),
        FailureReason: Schema_optionalKey(Schema_String),
        LastUpdateStatus: Schema_optionalKey(Schema_String),
        CreatedTimestamp: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        LastModifiedTimestamp: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        PublicKey: Schema_optionalKey(Schema_String),
        PublicKeys: Schema_optionalKey(
          Schema_Array(Schema_String).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(5),
          ),
        ),
        SecurityConfiguration: Schema_optionalKey(NameString),
        Arguments: Schema_optionalKey(MapValue),
      }).annotate({ identifier: "DevEndpoint" }),
  );

export type DevEndpoint = {
  readonly EndpointName?: typeof Schema_String.Type;
  readonly RoleArn?: RoleArn;
  readonly SecurityGroupIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly SubnetId?: typeof Schema_String.Type;
  readonly YarnEndpointAddress?: typeof Schema_String.Type;
  readonly PrivateAddress?: typeof Schema_String.Type;
  readonly ZeppelinRemoteSparkInterpreterPort?: typeof Schema_Number.Type;
  readonly PublicAddress?: typeof Schema_String.Type;
  readonly Status?: typeof Schema_String.Type;
  readonly WorkerType?: WorkerType;
  readonly GlueVersion?: GlueVersionString;
  readonly NumberOfWorkers?: typeof Schema_Number.Type;
  readonly NumberOfNodes?: typeof Schema_Number.Type;
  readonly AvailabilityZone?: typeof Schema_String.Type;
  readonly VpcId?: typeof Schema_String.Type;
  readonly ExtraPythonLibsS3Path?: typeof Schema_String.Type;
  readonly ExtraJarsS3Path?: typeof Schema_String.Type;
  readonly FailureReason?: typeof Schema_String.Type;
  readonly LastUpdateStatus?: typeof Schema_String.Type;
  readonly CreatedTimestamp?: typeof Schema_Number.Type;
  readonly LastModifiedTimestamp?: typeof Schema_Number.Type;
  readonly PublicKey?: typeof Schema_String.Type;
  readonly PublicKeys?: ReadonlyArray<typeof Schema_String.Type>;
  readonly SecurityConfiguration?: NameString;
  readonly Arguments?: MapValue;
};

export const GlossaryItem: Schema_Codec<GlossaryItem> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<GlossaryItem> =>
      Schema_Struct({
        Id: Schema_optionalKey(Schema_String),
        Name: Schema_optionalKey(GlossaryName),
        Description: Schema_optionalKey(MetadataDescription),
      }).annotate({ identifier: "GlossaryItem" }),
  );

export type GlossaryItem = {
  readonly Id?: typeof Schema_String.Type;
  readonly Name?: GlossaryName;
  readonly Description?: MetadataDescription;
};

export const GlossaryTermItem: Schema_Codec<GlossaryTermItem> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<GlossaryTermItem> =>
      Schema_Struct({
        Id: Schema_optionalKey(Schema_String),
        Name: Schema_optionalKey(GlossaryTermName),
        ShortDescription: Schema_optionalKey(GlossaryShortDescription),
      }).annotate({ identifier: "GlossaryTermItem" }),
  );

export type GlossaryTermItem = {
  readonly Id?: typeof Schema_String.Type;
  readonly Name?: GlossaryTermName;
  readonly ShortDescription?: GlossaryShortDescription;
};

export const SourceProcessingProperties: Schema_Codec<SourceProcessingProperties> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SourceProcessingProperties> =>
      Schema_Struct({
        RoleArn: Schema_optionalKey(String128),
      }).annotate({ identifier: "SourceProcessingProperties" }),
  );

export type SourceProcessingProperties = {
  readonly RoleArn?: String128;
};

export const SourceTableConfig: Schema_Codec<SourceTableConfig> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SourceTableConfig> =>
      Schema_Struct({
        Fields: Schema_optionalKey(Schema_Array(String128)),
        FilterPredicate: Schema_optionalKey(String128),
        PrimaryKey: Schema_optionalKey(Schema_Array(String128)),
        RecordUpdateField: Schema_optionalKey(String128),
      }).annotate({ identifier: "SourceTableConfig" }),
  );

export type SourceTableConfig = {
  readonly Fields?: ReadonlyArray<String128>;
  readonly FilterPredicate?: String128;
  readonly PrimaryKey?: ReadonlyArray<String128>;
  readonly RecordUpdateField?: String128;
};

export const IntegrationFilter: Schema_Codec<IntegrationFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<IntegrationFilter> =>
      Schema_Struct({
        Name: Schema_optionalKey(String128),
        Values: Schema_optionalKey(Schema_Array(String128)),
      }).annotate({ identifier: "IntegrationFilter" }),
  );

export type IntegrationFilter = {
  readonly Name?: String128;
  readonly Values?: ReadonlyArray<String128>;
};

export const IntegrationResourcePropertyFilter: Schema_Codec<IntegrationResourcePropertyFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<IntegrationResourcePropertyFilter> =>
      Schema_Struct({
        Name: Schema_optionalKey(String128),
        Values: Schema_optionalKey(Schema_Array(String128)),
      }).annotate({ identifier: "IntegrationResourcePropertyFilter" }),
  );

export type IntegrationResourcePropertyFilter = {
  readonly Name?: String128;
  readonly Values?: ReadonlyArray<String128>;
};

export const IntegrationTablePropertiesFilter: Schema_Codec<IntegrationTablePropertiesFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<IntegrationTablePropertiesFilter> =>
      Schema_Struct({
        Name: Schema_optionalKey(String128),
        Values: Schema_optionalKey(Schema_Array(String128)),
      }).annotate({ identifier: "IntegrationTablePropertiesFilter" }),
  );

export type IntegrationTablePropertiesFilter = {
  readonly Name?: String128;
  readonly Values?: ReadonlyArray<String128>;
};

export const IntegrationPartition: Schema_Codec<IntegrationPartition> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<IntegrationPartition> =>
      Schema_Struct({
        FieldName: Schema_optionalKey(String128),
        FunctionSpec: Schema_optionalKey(String128),
        ConversionSpec: Schema_optionalKey(String128),
      }).annotate({ identifier: "IntegrationPartition" }),
  );

export type IntegrationPartition = {
  readonly FieldName?: String128;
  readonly FunctionSpec?: String128;
  readonly ConversionSpec?: String128;
};

export const IntegrationError: Schema_Codec<IntegrationError> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<IntegrationError> =>
      Schema_Struct({
        ErrorCode: Schema_optionalKey(String128),
        ErrorMessage: Schema_optionalKey(String2048),
      }).annotate({ identifier: "IntegrationError" }),
  );

export type IntegrationError = {
  readonly ErrorCode?: String128;
  readonly ErrorMessage?: String2048;
};

export const TargetProcessingProperties: Schema_Codec<TargetProcessingProperties> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TargetProcessingProperties> =>
      Schema_Struct({
        RoleArn: Schema_optionalKey(String128),
        KmsArn: Schema_optionalKey(String2048),
        ConnectionName: Schema_optionalKey(String128),
        EventBusArn: Schema_optionalKey(String2048),
      }).annotate({ identifier: "TargetProcessingProperties" }),
  );

export type TargetProcessingProperties = {
  readonly RoleArn?: String128;
  readonly KmsArn?: String2048;
  readonly ConnectionName?: String128;
  readonly EventBusArn?: String2048;
};

export const Action: Schema_Codec<Action> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<Action> =>
    Schema_Struct({
      JobName: Schema_optionalKey(NameString),
      Arguments: Schema_optionalKey(GenericMap),
      Timeout: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      SecurityConfiguration: Schema_optionalKey(NameString),
      NotificationProperty: Schema_optionalKey(NotificationProperty),
      CrawlerName: Schema_optionalKey(NameString),
    }).annotate({ identifier: "Action" }),
);

export type Action = {
  readonly JobName?: NameString;
  readonly Arguments?: GenericMap;
  readonly Timeout?: typeof Schema_Number.Type;
  readonly SecurityConfiguration?: NameString;
  readonly NotificationProperty?: NotificationProperty;
  readonly CrawlerName?: NameString;
};

export const RegistryId: Schema_Codec<RegistryId> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RegistryId> =>
      Schema_Struct({
        RegistryName: Schema_optionalKey(SchemaRegistryNameString),
        RegistryArn: Schema_optionalKey(GlueResourceArn),
      }).annotate({ identifier: "RegistryId" }),
  );

export type RegistryId = {
  readonly RegistryName?: SchemaRegistryNameString;
  readonly RegistryArn?: GlueResourceArn;
};

export const SchemaId: Schema_Codec<SchemaId> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<SchemaId> =>
    Schema_Struct({
      SchemaArn: Schema_optionalKey(GlueResourceArn),
      SchemaName: Schema_optionalKey(SchemaRegistryNameString),
      RegistryName: Schema_optionalKey(SchemaRegistryNameString),
    }).annotate({ identifier: "SchemaId" }),
);

export type SchemaId = {
  readonly SchemaArn?: GlueResourceArn;
  readonly SchemaName?: SchemaRegistryNameString;
  readonly RegistryName?: SchemaRegistryNameString;
};

export const SchemaListItem: Schema_Codec<SchemaListItem> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SchemaListItem> =>
      Schema_Struct({
        RegistryName: Schema_optionalKey(SchemaRegistryNameString),
        SchemaName: Schema_optionalKey(SchemaRegistryNameString),
        SchemaArn: Schema_optionalKey(GlueResourceArn),
        Description: Schema_optionalKey(DescriptionString),
        SchemaStatus: Schema_optionalKey(SchemaStatus),
        CreatedTime: Schema_optionalKey(Schema_String),
        UpdatedTime: Schema_optionalKey(Schema_String),
      }).annotate({ identifier: "SchemaListItem" }),
  );

export type SchemaListItem = {
  readonly RegistryName?: SchemaRegistryNameString;
  readonly SchemaName?: SchemaRegistryNameString;
  readonly SchemaArn?: GlueResourceArn;
  readonly Description?: DescriptionString;
  readonly SchemaStatus?: SchemaStatus;
  readonly CreatedTime?: typeof Schema_String.Type;
  readonly UpdatedTime?: typeof Schema_String.Type;
};

export const SchemaVersionListItem: Schema_Codec<SchemaVersionListItem> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SchemaVersionListItem> =>
      Schema_Struct({
        SchemaArn: Schema_optionalKey(GlueResourceArn),
        SchemaVersionId: Schema_optionalKey(SchemaVersionIdString),
        VersionNumber: Schema_optionalKey(
          Schema_Number.annotate({ format: "int64" }).check(
            Schema_isInt(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(100000).annotate({
              expected: "a value less than or equal to 100000",
            }),
          ),
        ),
        Status: Schema_optionalKey(SchemaVersionStatus),
        CreatedTime: Schema_optionalKey(Schema_String),
      }).annotate({ identifier: "SchemaVersionListItem" }),
  );

export type SchemaVersionListItem = {
  readonly SchemaArn?: GlueResourceArn;
  readonly SchemaVersionId?: SchemaVersionIdString;
  readonly VersionNumber?: typeof Schema_Number.Type;
  readonly Status?: SchemaVersionStatus;
  readonly CreatedTime?: typeof Schema_String.Type;
};

export const SearchResultItem: Schema_Codec<SearchResultItem> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SearchResultItem> =>
      Schema_Struct({
        Id: Schema_optionalKey(AssetId),
        AssetName: Schema_optionalKey(Schema_String),
        AssetDescription: Schema_optionalKey(Schema_String),
        UpdatedAt: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        AssetTypeId: Schema_optionalKey(AssetTypeId),
      }).annotate({ identifier: "SearchResultItem" }),
  );

export type SearchResultItem = {
  readonly Id?: AssetId;
  readonly AssetName?: typeof Schema_String.Type;
  readonly AssetDescription?: typeof Schema_String.Type;
  readonly UpdatedAt?: typeof Schema_Number.Type;
  readonly AssetTypeId?: AssetTypeId;
};

export const PartitionValueList: Schema_Codec<PartitionValueList> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<PartitionValueList> =>
      Schema_Struct({
        Values: Schema_Array(ValueString),
      }).annotate({ identifier: "PartitionValueList" }),
  );

export type PartitionValueList = {
  readonly Values: ReadonlyArray<ValueString>;
};

export const ConnectionProperties: Schema_Codec<ConnectionProperties> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ConnectionProperties> =>
      Schema_Record(Schema_String, ValueString).check(
        Schema_isMinProperties(0).annotate({
          expected: "a value with at least 0 entries",
        }),
        Schema_isMaxProperties(100).annotate({
          expected: "a value with at most 100 entries",
        }),
        Schema_isPropertyNames(
          Schema_Union([
            Schema_Literal("HOST"),
            Schema_Literal("PORT"),
            Schema_Literal("USERNAME"),
            Schema_Literal("PASSWORD"),
            Schema_Literal("ENCRYPTED_PASSWORD"),
            Schema_Literal("JDBC_DRIVER_JAR_URI"),
            Schema_Literal("JDBC_DRIVER_CLASS_NAME"),
            Schema_Literal("JDBC_ENGINE"),
            Schema_Literal("JDBC_ENGINE_VERSION"),
            Schema_Literal("CONFIG_FILES"),
            Schema_Literal("INSTANCE_ID"),
            Schema_Literal("JDBC_CONNECTION_URL"),
            Schema_Literal("JDBC_ENFORCE_SSL"),
            Schema_Literal("CUSTOM_JDBC_CERT"),
            Schema_Literal("SKIP_CUSTOM_JDBC_CERT_VALIDATION"),
            Schema_Literal("CUSTOM_JDBC_CERT_STRING"),
            Schema_Literal("CONNECTION_URL"),
            Schema_Literal("KAFKA_BOOTSTRAP_SERVERS"),
            Schema_Literal("KAFKA_SSL_ENABLED"),
            Schema_Literal("KAFKA_CUSTOM_CERT"),
            Schema_Literal("KAFKA_SKIP_CUSTOM_CERT_VALIDATION"),
            Schema_Literal("KAFKA_CLIENT_KEYSTORE"),
            Schema_Literal("KAFKA_CLIENT_KEYSTORE_PASSWORD"),
            Schema_Literal("KAFKA_CLIENT_KEY_PASSWORD"),
            Schema_Literal("ENCRYPTED_KAFKA_CLIENT_KEYSTORE_PASSWORD"),
            Schema_Literal("ENCRYPTED_KAFKA_CLIENT_KEY_PASSWORD"),
            Schema_Literal("KAFKA_SASL_MECHANISM"),
            Schema_Literal("KAFKA_SASL_PLAIN_USERNAME"),
            Schema_Literal("KAFKA_SASL_PLAIN_PASSWORD"),
            Schema_Literal("ENCRYPTED_KAFKA_SASL_PLAIN_PASSWORD"),
            Schema_Literal("KAFKA_SASL_SCRAM_USERNAME"),
            Schema_Literal("KAFKA_SASL_SCRAM_PASSWORD"),
            Schema_Literal("KAFKA_SASL_SCRAM_SECRETS_ARN"),
            Schema_Literal("ENCRYPTED_KAFKA_SASL_SCRAM_PASSWORD"),
            Schema_Literal("KAFKA_SASL_GSSAPI_KEYTAB"),
            Schema_Literal("KAFKA_SASL_GSSAPI_KRB5_CONF"),
            Schema_Literal("KAFKA_SASL_GSSAPI_SERVICE"),
            Schema_Literal("KAFKA_SASL_GSSAPI_PRINCIPAL"),
            Schema_Literal("SECRET_ID"),
            Schema_Literal("CONNECTOR_URL"),
            Schema_Literal("CONNECTOR_TYPE"),
            Schema_Literal("CONNECTOR_CLASS_NAME"),
            Schema_Literal("ENDPOINT"),
            Schema_Literal("ENDPOINT_TYPE"),
            Schema_Literal("ROLE_ARN"),
            Schema_Literal("REGION"),
            Schema_Literal("WORKGROUP_NAME"),
            Schema_Literal("CLUSTER_IDENTIFIER"),
            Schema_Literal("DATABASE"),
          ]),
        ).annotate({
          identifier: "ConnectionProperties",
          expected: "an object with property names matching the schema",
        }),
      ),
  );

export type ConnectionProperties = Readonly<
  Record<typeof Schema_String.Type, ValueString>
>;

export const AssetFormEntry: Schema_Codec<AssetFormEntry> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AssetFormEntry> =>
      Schema_Struct({
        FormTypeId: Schema_optionalKey(FormTypeId),
        Content: Schema_optionalKey(Schema_String),
      }).annotate({ identifier: "AssetFormEntry" }),
  );

export type AssetFormEntry = {
  readonly FormTypeId?: FormTypeId;
  readonly Content?: typeof Schema_String.Type;
};

export const IterableFormEntry: Schema_Codec<IterableFormEntry> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<IterableFormEntry> =>
      Schema_Struct({
        FormTypeId: Schema_optionalKey(FormTypeId),
      }).annotate({ identifier: "IterableFormEntry" }),
  );

export type IterableFormEntry = {
  readonly FormTypeId?: FormTypeId;
};

export const AssetTypeFormReference: Schema_Codec<AssetTypeFormReference> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AssetTypeFormReference> =>
      Schema_Struct({
        FormTypeIdentifier: FormTypeId,
      }).annotate({ identifier: "AssetTypeFormReference" }),
  );

export type AssetTypeFormReference = {
  readonly FormTypeIdentifier: FormTypeId;
};

export const RegistryListItem: Schema_Codec<RegistryListItem> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RegistryListItem> =>
      Schema_Struct({
        RegistryName: Schema_optionalKey(SchemaRegistryNameString),
        RegistryArn: Schema_optionalKey(GlueResourceArn),
        Description: Schema_optionalKey(DescriptionString),
        Status: Schema_optionalKey(RegistryStatus),
        CreatedTime: Schema_optionalKey(Schema_String),
        UpdatedTime: Schema_optionalKey(Schema_String),
      }).annotate({ identifier: "RegistryListItem" }),
  );

export type RegistryListItem = {
  readonly RegistryName?: SchemaRegistryNameString;
  readonly RegistryArn?: GlueResourceArn;
  readonly Description?: DescriptionString;
  readonly Status?: RegistryStatus;
  readonly CreatedTime?: typeof Schema_String.Type;
  readonly UpdatedTime?: typeof Schema_String.Type;
};

export const AssetTypeItem: Schema_Codec<AssetTypeItem> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AssetTypeItem> =>
      Schema_Struct({
        Id: Schema_optionalKey(AssetTypeId),
        Name: Schema_optionalKey(AssetTypeName),
      }).annotate({ identifier: "AssetTypeItem" }),
  );

export type AssetTypeItem = {
  readonly Id?: AssetTypeId;
  readonly Name?: AssetTypeName;
};

export const FormTypeItem: Schema_Codec<FormTypeItem> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FormTypeItem> =>
      Schema_Struct({
        Id: Schema_optionalKey(FormTypeId),
        Name: Schema_optionalKey(FormTypeName),
      }).annotate({ identifier: "FormTypeItem" }),
  );

export type FormTypeItem = {
  readonly Id?: FormTypeId;
  readonly Name?: FormTypeName;
};

export const ColumnRowFilter: Schema_Codec<ColumnRowFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ColumnRowFilter> =>
      Schema_Struct({
        ColumnName: Schema_optionalKey(NameString),
        RowFilterExpression: Schema_optionalKey(PredicateString),
      }).annotate({ identifier: "ColumnRowFilter" }),
  );

export type ColumnRowFilter = {
  readonly ColumnName?: NameString;
  readonly RowFilterExpression?: PredicateString;
};

export const GluePolicy: Schema_Codec<GluePolicy> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<GluePolicy> =>
      Schema_Struct({
        PolicyInJson: Schema_optionalKey(PolicyJsonString),
        PolicyHash: Schema_optionalKey(HashString),
        CreateTime: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        UpdateTime: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      }).annotate({ identifier: "GluePolicy" }),
  );

export type GluePolicy = {
  readonly PolicyInJson?: PolicyJsonString;
  readonly PolicyHash?: HashString;
  readonly CreateTime?: typeof Schema_Number.Type;
  readonly UpdateTime?: typeof Schema_Number.Type;
};

export const DatapointInclusionAnnotation: Schema_Codec<DatapointInclusionAnnotation> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DatapointInclusionAnnotation> =>
      Schema_Struct({
        ProfileId: Schema_optionalKey(HashString),
        StatisticId: Schema_optionalKey(HashString),
        InclusionAnnotation: Schema_optionalKey(InclusionAnnotationValue),
      }).annotate({ identifier: "DatapointInclusionAnnotation" }),
  );

export type DatapointInclusionAnnotation = {
  readonly ProfileId?: HashString;
  readonly StatisticId?: HashString;
  readonly InclusionAnnotation?: InclusionAnnotationValue;
};

export const StatisticModelResult: Schema_Codec<StatisticModelResult> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<StatisticModelResult> =>
      Schema_Struct({
        LowerBound: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        UpperBound: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        PredictedValue: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        ActualValue: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        Date: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        InclusionAnnotation: Schema_optionalKey(InclusionAnnotationValue),
      }).annotate({ identifier: "StatisticModelResult" }),
  );

export type StatisticModelResult = {
  readonly LowerBound?: typeof Schema_Number.Type;
  readonly UpperBound?: typeof Schema_Number.Type;
  readonly PredictedValue?: typeof Schema_Number.Type;
  readonly ActualValue?: typeof Schema_Number.Type;
  readonly Date?: typeof Schema_Number.Type;
  readonly InclusionAnnotation?: InclusionAnnotationValue;
};

export const TimestampedInclusionAnnotation: Schema_Codec<TimestampedInclusionAnnotation> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TimestampedInclusionAnnotation> =>
      Schema_Struct({
        Value: Schema_optionalKey(InclusionAnnotationValue),
        LastModifiedOn: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      }).annotate({ identifier: "TimestampedInclusionAnnotation" }),
  );

export type TimestampedInclusionAnnotation = {
  readonly Value?: InclusionAnnotationValue;
  readonly LastModifiedOn?: typeof Schema_Number.Type;
};

export const MetadataKeyValuePair: Schema_Codec<MetadataKeyValuePair> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<MetadataKeyValuePair> =>
      Schema_Struct({
        MetadataKey: Schema_optionalKey(MetadataKeyString),
        MetadataValue: Schema_optionalKey(MetadataValueString),
      }).annotate({ identifier: "MetadataKeyValuePair" }),
  );

export type MetadataKeyValuePair = {
  readonly MetadataKey?: MetadataKeyString;
  readonly MetadataValue?: MetadataValueString;
};

export const OtherMetadataValueListItem: Schema_Codec<OtherMetadataValueListItem> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<OtherMetadataValueListItem> =>
      Schema_Struct({
        MetadataValue: Schema_optionalKey(MetadataValueString),
        CreatedTime: Schema_optionalKey(Schema_String),
      }).annotate({ identifier: "OtherMetadataValueListItem" }),
  );

export type OtherMetadataValueListItem = {
  readonly MetadataValue?: MetadataValueString;
  readonly CreatedTime?: typeof Schema_String.Type;
};

export const SourceControlDetails: Schema_Codec<SourceControlDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SourceControlDetails> =>
      Schema_Struct({
        Provider: Schema_optionalKey(SourceControlProvider),
        Repository: Schema_optionalKey(Generic512CharString),
        Owner: Schema_optionalKey(Generic512CharString),
        Branch: Schema_optionalKey(Generic512CharString),
        Folder: Schema_optionalKey(Generic512CharString),
        LastCommitId: Schema_optionalKey(Generic512CharString),
        AuthStrategy: Schema_optionalKey(SourceControlAuthStrategy),
        AuthToken: Schema_optionalKey(Generic512CharString),
      }).annotate({ identifier: "SourceControlDetails" }),
  );

export type SourceControlDetails = {
  readonly Provider?: SourceControlProvider;
  readonly Repository?: Generic512CharString;
  readonly Owner?: Generic512CharString;
  readonly Branch?: Generic512CharString;
  readonly Folder?: Generic512CharString;
  readonly LastCommitId?: Generic512CharString;
  readonly AuthStrategy?: SourceControlAuthStrategy;
  readonly AuthToken?: Generic512CharString;
};

export const LastActiveDefinition: Schema_Codec<LastActiveDefinition> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<LastActiveDefinition> =>
      Schema_Struct({
        Description: Schema_optionalKey(Generic512CharString),
        LastModifiedOn: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        ParameterSpec: Schema_optionalKey(BlueprintParameterSpec),
        BlueprintLocation: Schema_optionalKey(Schema_String),
        BlueprintServiceLocation: Schema_optionalKey(Schema_String),
      }).annotate({ identifier: "LastActiveDefinition" }),
  );

export type LastActiveDefinition = {
  readonly Description?: Generic512CharString;
  readonly LastModifiedOn?: typeof Schema_Number.Type;
  readonly ParameterSpec?: BlueprintParameterSpec;
  readonly BlueprintLocation?: typeof Schema_String.Type;
  readonly BlueprintServiceLocation?: typeof Schema_String.Type;
};

export const AuditContext: Schema_Codec<AuditContext> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AuditContext> =>
      Schema_Struct({
        AdditionalAuditContext: Schema_optionalKey(AuditContextString),
        RequestedColumns: Schema_optionalKey(Schema_Array(ColumnNameString)),
        AllColumnsRequested: Schema_optionalKey(Schema_Boolean),
      }).annotate({ identifier: "AuditContext" }),
  );

export type AuditContext = {
  readonly AdditionalAuditContext?: AuditContextString;
  readonly RequestedColumns?: ReadonlyArray<ColumnNameString>;
  readonly AllColumnsRequested?: typeof Schema_Boolean.Type;
};

export const FindMatchesParameters: Schema_Codec<FindMatchesParameters> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FindMatchesParameters> =>
      Schema_Struct({
        PrimaryKeyColumnName: Schema_optionalKey(ColumnNameString),
        PrecisionRecallTradeoff: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(1).annotate({
              expected: "a value less than or equal to 1",
            }),
          ),
        ),
        AccuracyCostTradeoff: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(1).annotate({
              expected: "a value less than or equal to 1",
            }),
          ),
        ),
        EnforceProvidedLabels: Schema_optionalKey(Schema_Boolean),
      }).annotate({ identifier: "FindMatchesParameters" }),
  );

export type FindMatchesParameters = {
  readonly PrimaryKeyColumnName?: ColumnNameString;
  readonly PrecisionRecallTradeoff?: typeof Schema_Number.Type;
  readonly AccuracyCostTradeoff?: typeof Schema_Number.Type;
  readonly EnforceProvidedLabels?: typeof Schema_Boolean.Type;
};

export const IcebergPartitionField: Schema_Codec<IcebergPartitionField> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<IcebergPartitionField> =>
      Schema_Struct({
        SourceId: Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
        ),
        Transform: Schema_String,
        Name: ColumnNameString,
        FieldId: Schema_optionalKey(
          Schema_Number.annotate({ format: "int32", default: 0 }).check(
            Schema_isInt(),
          ),
        ),
      }).annotate({ identifier: "IcebergPartitionField" }),
  );

export type IcebergPartitionField = {
  readonly SourceId: typeof Schema_Number.Type;
  readonly Transform: typeof Schema_String.Type;
  readonly Name: ColumnNameString;
  readonly FieldId?: typeof Schema_Number.Type;
};

export const BatchGetTableOptimizerEntry: Schema_Codec<BatchGetTableOptimizerEntry> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<BatchGetTableOptimizerEntry> =>
      Schema_Struct({
        catalogId: Schema_optionalKey(CatalogIdString),
        databaseName: Schema_optionalKey(DatabaseNameString),
        tableName: Schema_optionalKey(TableNameString),
        type: Schema_optionalKey(TableOptimizerType),
      }).annotate({ identifier: "BatchGetTableOptimizerEntry" }),
  );

export type BatchGetTableOptimizerEntry = {
  readonly catalogId?: CatalogIdString;
  readonly databaseName?: DatabaseNameString;
  readonly tableName?: TableNameString;
  readonly type?: TableOptimizerType;
};

export const TagsMap: Schema_Codec<TagsMap> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<TagsMap> =>
    Schema_Record(Schema_String, TagValue).check(
      Schema_isMinProperties(0).annotate({
        expected: "a value with at least 0 entries",
      }),
      Schema_isMaxProperties(50).annotate({
        expected: "a value with at most 50 entries",
      }),
      Schema_isPropertyNames(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
      ).annotate({
        identifier: "TagsMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type TagsMap = Readonly<Record<typeof Schema_String.Type, TagValue>>;

export const Tag: Schema_Codec<Tag> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<Tag> =>
    Schema_Struct({
      key: Schema_optionalKey(TagKey),
      value: Schema_optionalKey(TagValue),
    }).annotate({ identifier: "Tag" }),
);

export type Tag = {
  readonly key?: TagKey;
  readonly value?: TagValue;
};

export const CreateGrokClassifierRequest: Schema_Codec<CreateGrokClassifierRequest> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CreateGrokClassifierRequest> =>
      Schema_Struct({
        Classification: Schema_String,
        Name: NameString,
        GrokPattern: GrokPattern,
        CustomPatterns: Schema_optionalKey(CustomPatterns),
      }).annotate({ identifier: "CreateGrokClassifierRequest" }),
  );

export type CreateGrokClassifierRequest = {
  readonly Classification: typeof Schema_String.Type;
  readonly Name: NameString;
  readonly GrokPattern: GrokPattern;
  readonly CustomPatterns?: CustomPatterns;
};

export const UpdateGrokClassifierRequest: Schema_Codec<UpdateGrokClassifierRequest> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<UpdateGrokClassifierRequest> =>
      Schema_Struct({
        Name: NameString,
        Classification: Schema_optionalKey(Schema_String),
        GrokPattern: Schema_optionalKey(GrokPattern),
        CustomPatterns: Schema_optionalKey(CustomPatterns),
      }).annotate({ identifier: "UpdateGrokClassifierRequest" }),
  );

export type UpdateGrokClassifierRequest = {
  readonly Name: NameString;
  readonly Classification?: typeof Schema_String.Type;
  readonly GrokPattern?: GrokPattern;
  readonly CustomPatterns?: CustomPatterns;
};

export const GrokClassifier: Schema_Codec<GrokClassifier> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<GrokClassifier> =>
      Schema_Struct({
        Name: NameString,
        Classification: Schema_String,
        CreationTime: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        LastUpdated: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        Version: Schema_optionalKey(
          Schema_Number.annotate({ format: "int64", default: 0 }).check(
            Schema_isInt(),
          ),
        ),
        GrokPattern: GrokPattern,
        CustomPatterns: Schema_optionalKey(CustomPatterns),
      }).annotate({ identifier: "GrokClassifier" }),
  );

export type GrokClassifier = {
  readonly Name: NameString;
  readonly Classification: typeof Schema_String.Type;
  readonly CreationTime?: typeof Schema_Number.Type;
  readonly LastUpdated?: typeof Schema_Number.Type;
  readonly Version?: typeof Schema_Number.Type;
  readonly GrokPattern: GrokPattern;
  readonly CustomPatterns?: CustomPatterns;
};

export const CreateCsvClassifierRequest: Schema_Codec<CreateCsvClassifierRequest> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CreateCsvClassifierRequest> =>
      Schema_Struct({
        Name: NameString,
        Delimiter: Schema_optionalKey(CsvColumnDelimiter),
        QuoteSymbol: Schema_optionalKey(CsvQuoteSymbol),
        ContainsHeader: Schema_optionalKey(CsvHeaderOption),
        Header: Schema_optionalKey(Schema_Array(NameString)),
        DisableValueTrimming: Schema_optionalKey(Schema_Boolean),
        AllowSingleColumn: Schema_optionalKey(Schema_Boolean),
        CustomDatatypeConfigured: Schema_optionalKey(Schema_Boolean),
        CustomDatatypes: Schema_optionalKey(Schema_Array(NameString)),
        Serde: Schema_optionalKey(CsvSerdeOption),
      }).annotate({ identifier: "CreateCsvClassifierRequest" }),
  );

export type CreateCsvClassifierRequest = {
  readonly Name: NameString;
  readonly Delimiter?: CsvColumnDelimiter;
  readonly QuoteSymbol?: CsvQuoteSymbol;
  readonly ContainsHeader?: CsvHeaderOption;
  readonly Header?: ReadonlyArray<NameString>;
  readonly DisableValueTrimming?: typeof Schema_Boolean.Type;
  readonly AllowSingleColumn?: typeof Schema_Boolean.Type;
  readonly CustomDatatypeConfigured?: typeof Schema_Boolean.Type;
  readonly CustomDatatypes?: ReadonlyArray<NameString>;
  readonly Serde?: CsvSerdeOption;
};

export const UpdateCsvClassifierRequest: Schema_Codec<UpdateCsvClassifierRequest> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<UpdateCsvClassifierRequest> =>
      Schema_Struct({
        Name: NameString,
        Delimiter: Schema_optionalKey(CsvColumnDelimiter),
        QuoteSymbol: Schema_optionalKey(CsvQuoteSymbol),
        ContainsHeader: Schema_optionalKey(CsvHeaderOption),
        Header: Schema_optionalKey(Schema_Array(NameString)),
        DisableValueTrimming: Schema_optionalKey(Schema_Boolean),
        AllowSingleColumn: Schema_optionalKey(Schema_Boolean),
        CustomDatatypeConfigured: Schema_optionalKey(Schema_Boolean),
        CustomDatatypes: Schema_optionalKey(Schema_Array(NameString)),
        Serde: Schema_optionalKey(CsvSerdeOption),
      }).annotate({ identifier: "UpdateCsvClassifierRequest" }),
  );

export type UpdateCsvClassifierRequest = {
  readonly Name: NameString;
  readonly Delimiter?: CsvColumnDelimiter;
  readonly QuoteSymbol?: CsvQuoteSymbol;
  readonly ContainsHeader?: CsvHeaderOption;
  readonly Header?: ReadonlyArray<NameString>;
  readonly DisableValueTrimming?: typeof Schema_Boolean.Type;
  readonly AllowSingleColumn?: typeof Schema_Boolean.Type;
  readonly CustomDatatypeConfigured?: typeof Schema_Boolean.Type;
  readonly CustomDatatypes?: ReadonlyArray<NameString>;
  readonly Serde?: CsvSerdeOption;
};

export const CsvClassifier: Schema_Codec<CsvClassifier> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CsvClassifier> =>
      Schema_Struct({
        Name: NameString,
        CreationTime: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        LastUpdated: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        Version: Schema_optionalKey(
          Schema_Number.annotate({ format: "int64", default: 0 }).check(
            Schema_isInt(),
          ),
        ),
        Delimiter: Schema_optionalKey(CsvColumnDelimiter),
        QuoteSymbol: Schema_optionalKey(CsvQuoteSymbol),
        ContainsHeader: Schema_optionalKey(CsvHeaderOption),
        Header: Schema_optionalKey(Schema_Array(NameString)),
        DisableValueTrimming: Schema_optionalKey(Schema_Boolean),
        AllowSingleColumn: Schema_optionalKey(Schema_Boolean),
        CustomDatatypeConfigured: Schema_optionalKey(Schema_Boolean),
        CustomDatatypes: Schema_optionalKey(Schema_Array(NameString)),
        Serde: Schema_optionalKey(CsvSerdeOption),
      }).annotate({ identifier: "CsvClassifier" }),
  );

export type CsvClassifier = {
  readonly Name: NameString;
  readonly CreationTime?: typeof Schema_Number.Type;
  readonly LastUpdated?: typeof Schema_Number.Type;
  readonly Version?: typeof Schema_Number.Type;
  readonly Delimiter?: CsvColumnDelimiter;
  readonly QuoteSymbol?: CsvQuoteSymbol;
  readonly ContainsHeader?: CsvHeaderOption;
  readonly Header?: ReadonlyArray<NameString>;
  readonly DisableValueTrimming?: typeof Schema_Boolean.Type;
  readonly AllowSingleColumn?: typeof Schema_Boolean.Type;
  readonly CustomDatatypeConfigured?: typeof Schema_Boolean.Type;
  readonly CustomDatatypes?: ReadonlyArray<NameString>;
  readonly Serde?: CsvSerdeOption;
};

export const GetConnectionsFilter: Schema_Codec<GetConnectionsFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<GetConnectionsFilter> =>
      Schema_Struct({
        MatchCriteria: Schema_optionalKey(
          Schema_Array(NameString).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(10),
          ),
        ),
        ConnectionType: Schema_optionalKey(ConnectionType),
        ConnectionSchemaVersion: Schema_optionalKey(
          Schema_Number.annotate({ format: "int32" }).check(
            Schema_isInt(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(2).annotate({
              expected: "a value less than or equal to 2",
            }),
          ),
        ),
      }).annotate({ identifier: "GetConnectionsFilter" }),
  );

export type GetConnectionsFilter = {
  readonly MatchCriteria?: ReadonlyArray<NameString>;
  readonly ConnectionType?: ConnectionType;
  readonly ConnectionSchemaVersion?: typeof Schema_Number.Type;
};

export const SchemaChangePolicy: Schema_Codec<SchemaChangePolicy> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SchemaChangePolicy> =>
      Schema_Struct({
        UpdateBehavior: Schema_optionalKey(UpdateBehavior),
        DeleteBehavior: Schema_optionalKey(DeleteBehavior),
      }).annotate({ identifier: "SchemaChangePolicy" }),
  );

export type SchemaChangePolicy = {
  readonly UpdateBehavior?: UpdateBehavior;
  readonly DeleteBehavior?: DeleteBehavior;
};

export const RecrawlPolicy: Schema_Codec<RecrawlPolicy> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RecrawlPolicy> =>
      Schema_Struct({
        RecrawlBehavior: Schema_optionalKey(RecrawlBehavior),
      }).annotate({ identifier: "RecrawlPolicy" }),
  );

export type RecrawlPolicy = {
  readonly RecrawlBehavior?: RecrawlBehavior;
};

export const LineageConfiguration: Schema_Codec<LineageConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<LineageConfiguration> =>
      Schema_Struct({
        CrawlerLineageSettings: Schema_optionalKey(CrawlerLineageSettings),
      }).annotate({ identifier: "LineageConfiguration" }),
  );

export type LineageConfiguration = {
  readonly CrawlerLineageSettings?: CrawlerLineageSettings;
};

export const LakeFormationConfiguration: Schema_Codec<LakeFormationConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<LakeFormationConfiguration> =>
      Schema_Struct({
        UseLakeFormationCredentials: Schema_optionalKey(Schema_Boolean),
        AccountId: Schema_optionalKey(AccountId),
      }).annotate({ identifier: "LakeFormationConfiguration" }),
  );

export type LakeFormationConfiguration = {
  readonly UseLakeFormationCredentials?: typeof Schema_Boolean.Type;
  readonly AccountId?: AccountId;
};

export const IntegrationConfig: Schema_Codec<IntegrationConfig> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<IntegrationConfig> =>
      Schema_Struct({
        RefreshInterval: Schema_optionalKey(String128),
        SourceProperties: Schema_optionalKey(IntegrationSourcePropertiesMap),
        ContinuousSync: Schema_optionalKey(Schema_Boolean),
        TargetNamespace: Schema_optionalKey(TargetNamespace),
      }).annotate({ identifier: "IntegrationConfig" }),
  );

export type IntegrationConfig = {
  readonly RefreshInterval?: String128;
  readonly SourceProperties?: IntegrationSourcePropertiesMap;
  readonly ContinuousSync?: typeof Schema_Boolean.Type;
  readonly TargetNamespace?: TargetNamespace;
};

export const SessionCommand: Schema_Codec<SessionCommand> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SessionCommand> =>
      Schema_Struct({
        Name: Schema_optionalKey(NameString),
        PythonVersion: Schema_optionalKey(PythonVersionString),
      }).annotate({ identifier: "SessionCommand" }),
  );

export type SessionCommand = {
  readonly Name?: NameString;
  readonly PythonVersion?: PythonVersionString;
};

export const JobCommand: Schema_Codec<JobCommand> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<JobCommand> =>
      Schema_Struct({
        Name: Schema_optionalKey(Schema_String),
        ScriptLocation: Schema_optionalKey(ScriptLocationString),
        PythonVersion: Schema_optionalKey(PythonVersionString),
        Runtime: Schema_optionalKey(RuntimeNameString),
      }).annotate({ identifier: "JobCommand" }),
  );

export type JobCommand = {
  readonly Name?: typeof Schema_String.Type;
  readonly ScriptLocation?: ScriptLocationString;
  readonly PythonVersion?: PythonVersionString;
  readonly Runtime?: RuntimeNameString;
};

export const ConnectionsList: Schema_Codec<ConnectionsList> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ConnectionsList> =>
      Schema_Struct({
        Connections: Schema_optionalKey(
          Schema_Array(ConnectionString).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(1000),
          ),
        ),
      }).annotate({ identifier: "ConnectionsList" }),
  );

export type ConnectionsList = {
  readonly Connections?: ReadonlyArray<ConnectionString>;
};

export const CodeGenEdge: Schema_Codec<CodeGenEdge> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CodeGenEdge> =>
      Schema_Struct({
        Source: CodeGenIdentifier,
        Target: CodeGenIdentifier,
        TargetParameter: Schema_optionalKey(Schema_String),
      }).annotate({ identifier: "CodeGenEdge" }),
  );

export type CodeGenEdge = {
  readonly Source: CodeGenIdentifier;
  readonly Target: CodeGenIdentifier;
  readonly TargetParameter?: typeof Schema_String.Type;
};

export const CodeGenNode: Schema_Codec<CodeGenNode> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CodeGenNode> =>
      Schema_Struct({
        Id: CodeGenIdentifier,
        NodeType: Schema_String,
        Args: Schema_Array(CodeGenNodeArg).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(50),
        ),
        LineNumber: Schema_optionalKey(
          Schema_Number.annotate({ format: "int32", default: 0 }).check(
            Schema_isInt(),
          ),
        ),
      }).annotate({ identifier: "CodeGenNode" }),
  );

export type CodeGenNode = {
  readonly Id: CodeGenIdentifier;
  readonly NodeType: typeof Schema_String.Type;
  readonly Args: ReadonlyArray<CodeGenNodeArg>;
  readonly LineNumber?: typeof Schema_Number.Type;
};

export const Location: Schema_Codec<Location> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<Location> =>
    Schema_Struct({
      Jdbc: Schema_optionalKey(
        Schema_Array(CodeGenNodeArg).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(50),
        ),
      ),
      S3: Schema_optionalKey(
        Schema_Array(CodeGenNodeArg).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(50),
        ),
      ),
      DynamoDB: Schema_optionalKey(
        Schema_Array(CodeGenNodeArg).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(50),
        ),
      ),
    }).annotate({ identifier: "Location" }),
);

export type Location = {
  readonly Jdbc?: ReadonlyArray<CodeGenNodeArg>;
  readonly S3?: ReadonlyArray<CodeGenNodeArg>;
  readonly DynamoDB?: ReadonlyArray<CodeGenNodeArg>;
};

export const OrchestrationArgumentsMap: Schema_Codec<OrchestrationArgumentsMap> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<OrchestrationArgumentsMap> =>
      Schema_Record(Schema_String, OrchestrationArgumentsValue).check(
        Schema_isMinProperties(0).annotate({
          expected: "a value with at least 0 entries",
        }),
        Schema_isMaxProperties(75).annotate({
          expected: "a value with at most 75 entries",
        }),
        Schema_isPropertyNames(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_5,
          ),
        ).annotate({
          identifier: "OrchestrationArgumentsMap",
          expected: "an object with property names matching the schema",
        }),
      ),
  );

export type OrchestrationArgumentsMap = Readonly<
  Record<typeof Schema_String.Type, OrchestrationArgumentsValue>
>;

export const SchemaVersionErrorItem: Schema_Codec<SchemaVersionErrorItem> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SchemaVersionErrorItem> =>
      Schema_Struct({
        VersionNumber: Schema_optionalKey(
          Schema_Number.annotate({ format: "int64" }).check(
            Schema_isInt(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(100000).annotate({
              expected: "a value less than or equal to 100000",
            }),
          ),
        ),
        ErrorDetails: Schema_optionalKey(ErrorDetails),
      }).annotate({ identifier: "SchemaVersionErrorItem" }),
  );

export type SchemaVersionErrorItem = {
  readonly VersionNumber?: typeof Schema_Number.Type;
  readonly ErrorDetails?: ErrorDetails;
};

export const Capabilities: Schema_Codec<Capabilities> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<Capabilities> =>
      Schema_Struct({
        SupportedAuthenticationTypes: Schema_Array(AuthenticationType),
        SupportedDataOperations: Schema_Array(DataOperation),
        SupportedComputeEnvironments: Schema_Array(ComputeEnvironment),
      }).annotate({ identifier: "Capabilities" }),
  );

export type Capabilities = {
  readonly SupportedAuthenticationTypes: ReadonlyArray<AuthenticationType>;
  readonly SupportedDataOperations: ReadonlyArray<DataOperation>;
  readonly SupportedComputeEnvironments: ReadonlyArray<ComputeEnvironment>;
};

export const Field: Schema_Codec<Field> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<Field> =>
    Schema_Struct({
      FieldName: Schema_optionalKey(Schema_String),
      Label: Schema_optionalKey(Schema_String),
      Description: Schema_optionalKey(Schema_String),
      FieldType: Schema_optionalKey(FieldDataType),
      IsPrimaryKey: Schema_optionalKey(Schema_Boolean),
      IsNullable: Schema_optionalKey(Schema_Boolean),
      IsRetrievable: Schema_optionalKey(Schema_Boolean),
      IsFilterable: Schema_optionalKey(Schema_Boolean),
      IsPartitionable: Schema_optionalKey(Schema_Boolean),
      IsCreateable: Schema_optionalKey(Schema_Boolean),
      IsUpdateable: Schema_optionalKey(Schema_Boolean),
      IsUpsertable: Schema_optionalKey(Schema_Boolean),
      IsDefaultOnCreate: Schema_optionalKey(Schema_Boolean),
      SupportedValues: Schema_optionalKey(Schema_Array(Schema_String)),
      SupportedFilterOperators: Schema_optionalKey(
        Schema_Array(FieldFilterOperator),
      ),
      ParentField: Schema_optionalKey(Schema_String),
      NativeDataType: Schema_optionalKey(Schema_String),
      CustomProperties: Schema_optionalKey(CustomProperties),
    }).annotate({ identifier: "Field" }),
);

export type Field = {
  readonly FieldName?: typeof Schema_String.Type;
  readonly Label?: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly FieldType?: FieldDataType;
  readonly IsPrimaryKey?: typeof Schema_Boolean.Type;
  readonly IsNullable?: typeof Schema_Boolean.Type;
  readonly IsRetrievable?: typeof Schema_Boolean.Type;
  readonly IsFilterable?: typeof Schema_Boolean.Type;
  readonly IsPartitionable?: typeof Schema_Boolean.Type;
  readonly IsCreateable?: typeof Schema_Boolean.Type;
  readonly IsUpdateable?: typeof Schema_Boolean.Type;
  readonly IsUpsertable?: typeof Schema_Boolean.Type;
  readonly IsDefaultOnCreate?: typeof Schema_Boolean.Type;
  readonly SupportedValues?: ReadonlyArray<typeof Schema_String.Type>;
  readonly SupportedFilterOperators?: ReadonlyArray<FieldFilterOperator>;
  readonly ParentField?: typeof Schema_String.Type;
  readonly NativeDataType?: typeof Schema_String.Type;
  readonly CustomProperties?: CustomProperties;
};

export const Entity: Schema_Codec<Entity> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<Entity> =>
    Schema_Struct({
      EntityName: Schema_optionalKey(Schema_String),
      Label: Schema_optionalKey(Schema_String),
      IsParentEntity: Schema_optionalKey(Schema_Boolean),
      Description: Schema_optionalKey(Schema_String),
      Category: Schema_optionalKey(Schema_String),
      CustomProperties: Schema_optionalKey(CustomProperties),
    }).annotate({ identifier: "Entity" }),
);

export type Entity = {
  readonly EntityName?: typeof Schema_String.Type;
  readonly Label?: typeof Schema_String.Type;
  readonly IsParentEntity?: typeof Schema_Boolean.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly Category?: typeof Schema_String.Type;
  readonly CustomProperties?: CustomProperties;
};

export const BlueprintRun: Schema_Codec<BlueprintRun> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<BlueprintRun> =>
      Schema_Struct({
        BlueprintName: Schema_optionalKey(OrchestrationNameString),
        RunId: Schema_optionalKey(IdString),
        WorkflowName: Schema_optionalKey(NameString),
        State: Schema_optionalKey(BlueprintRunState),
        StartedOn: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        CompletedOn: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        ErrorMessage: Schema_optionalKey(Schema_String),
        RollbackErrorMessage: Schema_optionalKey(Schema_String),
        Parameters: Schema_optionalKey(BlueprintParameters),
        RoleArn: Schema_optionalKey(OrchestrationIAMRoleArn),
      }).annotate({ identifier: "BlueprintRun" }),
  );

export type BlueprintRun = {
  readonly BlueprintName?: OrchestrationNameString;
  readonly RunId?: IdString;
  readonly WorkflowName?: NameString;
  readonly State?: BlueprintRunState;
  readonly StartedOn?: typeof Schema_Number.Type;
  readonly CompletedOn?: typeof Schema_Number.Type;
  readonly ErrorMessage?: typeof Schema_String.Type;
  readonly RollbackErrorMessage?: typeof Schema_String.Type;
  readonly Parameters?: BlueprintParameters;
  readonly RoleArn?: OrchestrationIAMRoleArn;
};

export const ColumnStatisticsTaskRun: Schema_Codec<ColumnStatisticsTaskRun> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ColumnStatisticsTaskRun> =>
      Schema_Struct({
        CustomerId: Schema_optionalKey(AccountId),
        ColumnStatisticsTaskRunId: Schema_optionalKey(HashString),
        DatabaseName: Schema_optionalKey(Schema_String),
        TableName: Schema_optionalKey(Schema_String),
        ColumnNameList: Schema_optionalKey(Schema_Array(NameString)),
        CatalogID: Schema_optionalKey(CatalogIdString),
        Role: Schema_optionalKey(Schema_String),
        SampleSize: Schema_optionalKey(
          Schema_Number.annotate({ format: "double", default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
        SecurityConfiguration: Schema_optionalKey(CrawlerSecurityConfiguration),
        NumberOfWorkers: Schema_optionalKey(
          Schema_Number.annotate({ format: "int32", default: 0 }).check(
            Schema_isInt(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
        WorkerType: Schema_optionalKey(NameString),
        ComputationType: Schema_optionalKey(ComputationType),
        Status: Schema_optionalKey(ColumnStatisticsState),
        CreationTime: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        LastUpdated: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        StartTime: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        EndTime: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        ErrorMessage: Schema_optionalKey(DescriptionString),
        DPUSeconds: Schema_optionalKey(
          Schema_Number.annotate({ format: "double", default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      }).annotate({ identifier: "ColumnStatisticsTaskRun" }),
  );

export type ColumnStatisticsTaskRun = {
  readonly CustomerId?: AccountId;
  readonly ColumnStatisticsTaskRunId?: HashString;
  readonly DatabaseName?: typeof Schema_String.Type;
  readonly TableName?: typeof Schema_String.Type;
  readonly ColumnNameList?: ReadonlyArray<NameString>;
  readonly CatalogID?: CatalogIdString;
  readonly Role?: typeof Schema_String.Type;
  readonly SampleSize?: typeof Schema_Number.Type;
  readonly SecurityConfiguration?: CrawlerSecurityConfiguration;
  readonly NumberOfWorkers?: typeof Schema_Number.Type;
  readonly WorkerType?: NameString;
  readonly ComputationType?: ComputationType;
  readonly Status?: ColumnStatisticsState;
  readonly CreationTime?: typeof Schema_Number.Type;
  readonly LastUpdated?: typeof Schema_Number.Type;
  readonly StartTime?: typeof Schema_Number.Type;
  readonly EndTime?: typeof Schema_Number.Type;
  readonly ErrorMessage?: DescriptionString;
  readonly DPUSeconds?: typeof Schema_Number.Type;
};

export const ExportEncryptionConfiguration: Schema_Codec<ExportEncryptionConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ExportEncryptionConfiguration> =>
      Schema_Struct({
        SseAlgorithm: Schema_optionalKey(Schema_String),
        KmsKeyArn: Schema_optionalKey(KmsKeyArnString),
      }).annotate({ identifier: "ExportEncryptionConfiguration" }),
  );

export type ExportEncryptionConfiguration = {
  readonly SseAlgorithm?: typeof Schema_String.Type;
  readonly KmsKeyArn?: KmsKeyArnString;
};

export const DataQualityConfigurationV2: Schema_Codec<DataQualityConfigurationV2> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DataQualityConfigurationV2> =>
      Schema_Struct({
        ObservationsEnabled: Schema_optionalKey(ObservationConfiguration),
        ObservationMode: Schema_optionalKey(ObservationMode),
      }).annotate({ identifier: "DataQualityConfigurationV2" }),
  );

export type DataQualityConfigurationV2 = {
  readonly ObservationsEnabled?: ObservationConfiguration;
  readonly ObservationMode?: ObservationMode;
};

export const ConnectionOptions: Schema_Codec<ConnectionOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ConnectionOptions> =>
      Schema_Record(Schema_String, OptionValue).check(
        Schema_isMinProperties(0).annotate({
          expected: "a value with at least 0 entries",
        }),
        Schema_isMaxProperties(100).annotate({
          expected: "a value with at most 100 entries",
        }),
        Schema_isPropertyNames(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_24,
          ),
        ).annotate({
          identifier: "ConnectionOptions",
          expected: "an object with property names matching the schema",
        }),
      ),
  );

export type ConnectionOptions = Readonly<
  Record<typeof Schema_String.Type, OptionValue>
>;

export const TaskRunFilterCriteria: Schema_Codec<TaskRunFilterCriteria> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TaskRunFilterCriteria> =>
      Schema_Struct({
        TaskRunType: Schema_optionalKey(TaskType),
        Status: Schema_optionalKey(TaskStatusType),
        StartedBefore: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        StartedAfter: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      }).annotate({ identifier: "TaskRunFilterCriteria" }),
  );

export type TaskRunFilterCriteria = {
  readonly TaskRunType?: TaskType;
  readonly Status?: TaskStatusType;
  readonly StartedBefore?: typeof Schema_Number.Type;
  readonly StartedAfter?: typeof Schema_Number.Type;
};

export const TaskRunSortCriteria: Schema_Codec<TaskRunSortCriteria> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TaskRunSortCriteria> =>
      Schema_Struct({
        Column: TaskRunSortColumnType,
        SortDirection: SortDirectionType,
      }).annotate({ identifier: "TaskRunSortCriteria" }),
  );

export type TaskRunSortCriteria = {
  readonly Column: TaskRunSortColumnType;
  readonly SortDirection: SortDirectionType;
};

export const SchemaColumn: Schema_Codec<SchemaColumn> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SchemaColumn> =>
      Schema_Struct({
        Name: Schema_optionalKey(ColumnNameString),
        DataType: Schema_optionalKey(ColumnTypeString),
      }).annotate({ identifier: "SchemaColumn" }),
  );

export type SchemaColumn = {
  readonly Name?: ColumnNameString;
  readonly DataType?: ColumnTypeString;
};

export const KeySchemaElement: Schema_Codec<KeySchemaElement> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<KeySchemaElement> =>
      Schema_Struct({
        Name: NameString,
        Type: ColumnTypeString,
      }).annotate({ identifier: "KeySchemaElement" }),
  );

export type KeySchemaElement = {
  readonly Name: NameString;
  readonly Type: ColumnTypeString;
};

export const TransformSortCriteria: Schema_Codec<TransformSortCriteria> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TransformSortCriteria> =>
      Schema_Struct({
        Column: TransformSortColumnType,
        SortDirection: SortDirectionType,
      }).annotate({ identifier: "TransformSortCriteria" }),
  );

export type TransformSortCriteria = {
  readonly Column: TransformSortColumnType;
  readonly SortDirection: SortDirectionType;
};

export const MaterializedViewRefreshTaskRun: Schema_Codec<MaterializedViewRefreshTaskRun> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<MaterializedViewRefreshTaskRun> =>
      Schema_Struct({
        CustomerId: Schema_optionalKey(AccountId),
        MaterializedViewRefreshTaskRunId: Schema_optionalKey(UUIDv4),
        DatabaseName: Schema_optionalKey(Schema_String),
        TableName: Schema_optionalKey(Schema_String),
        CatalogId: Schema_optionalKey(CatalogIdString),
        Role: Schema_optionalKey(Schema_String),
        Status: Schema_optionalKey(MaterializedViewRefreshState),
        CreationTime: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        LastUpdated: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        StartTime: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        EndTime: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        ErrorMessage: Schema_optionalKey(DescriptionString),
        DPUSeconds: Schema_optionalKey(
          Schema_Number.annotate({ format: "double", default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        RefreshType: Schema_optionalKey(MaterializedViewRefreshType),
        ProcessedBytes: Schema_optionalKey(
          Schema_Number.annotate({ format: "int64" }).check(
            Schema_isInt(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      }).annotate({ identifier: "MaterializedViewRefreshTaskRun" }),
  );

export type MaterializedViewRefreshTaskRun = {
  readonly CustomerId?: AccountId;
  readonly MaterializedViewRefreshTaskRunId?: UUIDv4;
  readonly DatabaseName?: typeof Schema_String.Type;
  readonly TableName?: typeof Schema_String.Type;
  readonly CatalogId?: CatalogIdString;
  readonly Role?: typeof Schema_String.Type;
  readonly Status?: MaterializedViewRefreshState;
  readonly CreationTime?: typeof Schema_Number.Type;
  readonly LastUpdated?: typeof Schema_Number.Type;
  readonly StartTime?: typeof Schema_Number.Type;
  readonly EndTime?: typeof Schema_Number.Type;
  readonly ErrorMessage?: DescriptionString;
  readonly DPUSeconds?: typeof Schema_Number.Type;
  readonly RefreshType?: MaterializedViewRefreshType;
  readonly ProcessedBytes?: typeof Schema_Number.Type;
};

export const SessionEndpoint: Schema_Codec<SessionEndpoint> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SessionEndpoint> =>
      Schema_Struct({
        Url: SparkConnectEndpointUrl,
        AuthToken: SensitiveString,
        AuthTokenExpirationTime: Schema_Number.annotate({
          format: "double",
        }).check(Schema_isFinite()),
      }).annotate({ identifier: "SessionEndpoint" }),
  );

export type SessionEndpoint = {
  readonly Url: SparkConnectEndpointUrl;
  readonly AuthToken: SensitiveString;
  readonly AuthTokenExpirationTime: typeof Schema_Number.Type;
};

export const SupportedDialect: Schema_Codec<SupportedDialect> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SupportedDialect> =>
      Schema_Struct({
        Dialect: Schema_optionalKey(ViewDialect),
        DialectVersion: Schema_optionalKey(ViewDialectVersionString),
      }).annotate({ identifier: "SupportedDialect" }),
  );

export type SupportedDialect = {
  readonly Dialect?: ViewDialect;
  readonly DialectVersion?: ViewDialectVersionString;
};

export const ViewRepresentationInput: Schema_Codec<ViewRepresentationInput> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ViewRepresentationInput> =>
      Schema_Struct({
        Dialect: Schema_optionalKey(ViewDialect),
        DialectVersion: Schema_optionalKey(ViewDialectVersionString),
        ViewOriginalText: Schema_optionalKey(ViewTextString),
        ValidationConnection: Schema_optionalKey(NameString),
        ViewExpandedText: Schema_optionalKey(ViewTextString),
      }).annotate({ identifier: "ViewRepresentationInput" }),
  );

export type ViewRepresentationInput = {
  readonly Dialect?: ViewDialect;
  readonly DialectVersion?: ViewDialectVersionString;
  readonly ViewOriginalText?: ViewTextString;
  readonly ValidationConnection?: NameString;
  readonly ViewExpandedText?: ViewTextString;
};

export const ViewRepresentation: Schema_Codec<ViewRepresentation> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ViewRepresentation> =>
      Schema_Struct({
        Dialect: Schema_optionalKey(ViewDialect),
        DialectVersion: Schema_optionalKey(ViewDialectVersionString),
        ViewOriginalText: Schema_optionalKey(ViewTextString),
        ViewExpandedText: Schema_optionalKey(ViewTextString),
        ValidationConnection: Schema_optionalKey(NameString),
        IsStale: Schema_optionalKey(Schema_Boolean),
      }).annotate({ identifier: "ViewRepresentation" }),
  );

export type ViewRepresentation = {
  readonly Dialect?: ViewDialect;
  readonly DialectVersion?: ViewDialectVersionString;
  readonly ViewOriginalText?: ViewTextString;
  readonly ViewExpandedText?: ViewTextString;
  readonly ValidationConnection?: NameString;
  readonly IsStale?: typeof Schema_Boolean.Type;
};

export const ConnectionTypeVariant: Schema_Codec<ConnectionTypeVariant> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ConnectionTypeVariant> =>
      Schema_Struct({
        ConnectionTypeVariantName: Schema_optionalKey(DisplayName),
        DisplayName: Schema_optionalKey(DisplayName),
        Description: Schema_optionalKey(Description),
        LogoUrl: Schema_optionalKey(Schema_String),
      }).annotate({ identifier: "ConnectionTypeVariant" }),
  );

export type ConnectionTypeVariant = {
  readonly ConnectionTypeVariantName?: DisplayName;
  readonly DisplayName?: DisplayName;
  readonly Description?: Description;
  readonly LogoUrl?: typeof Schema_String.Type;
};

export const CrawlsFilter: Schema_Codec<CrawlsFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CrawlsFilter> =>
      Schema_Struct({
        FieldName: Schema_optionalKey(FieldName),
        FilterOperator: Schema_optionalKey(FilterOperator),
        FieldValue: Schema_optionalKey(Schema_String),
      }).annotate({ identifier: "CrawlsFilter" }),
  );

export type CrawlsFilter = {
  readonly FieldName?: FieldName;
  readonly FilterOperator?: FilterOperator;
  readonly FieldValue?: typeof Schema_String.Type;
};

export const CrawlerHistory: Schema_Codec<CrawlerHistory> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CrawlerHistory> =>
      Schema_Struct({
        CrawlId: Schema_optionalKey(Schema_String),
        State: Schema_optionalKey(CrawlerHistoryState),
        StartTime: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        EndTime: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        Summary: Schema_optionalKey(NameString),
        ErrorMessage: Schema_optionalKey(DescriptionString),
        LogGroup: Schema_optionalKey(LogGroup),
        LogStream: Schema_optionalKey(LogStream),
        MessagePrefix: Schema_optionalKey(MessagePrefix),
        DPUHour: Schema_optionalKey(
          Schema_Number.annotate({ format: "double", default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      }).annotate({ identifier: "CrawlerHistory" }),
  );

export type CrawlerHistory = {
  readonly CrawlId?: typeof Schema_String.Type;
  readonly State?: CrawlerHistoryState;
  readonly StartTime?: typeof Schema_Number.Type;
  readonly EndTime?: typeof Schema_Number.Type;
  readonly Summary?: NameString;
  readonly ErrorMessage?: DescriptionString;
  readonly LogGroup?: LogGroup;
  readonly LogStream?: LogStream;
  readonly MessagePrefix?: MessagePrefix;
  readonly DPUHour?: typeof Schema_Number.Type;
};

export const IcebergCompactionConfiguration: Schema_Codec<IcebergCompactionConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<IcebergCompactionConfiguration> =>
      Schema_Struct({
        strategy: Schema_optionalKey(CompactionStrategy),
        minInputFiles: Schema_optionalKey(
          Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
        ),
        deleteFileThreshold: Schema_optionalKey(
          Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
        ),
      }).annotate({ identifier: "IcebergCompactionConfiguration" }),
  );

export type IcebergCompactionConfiguration = {
  readonly strategy?: CompactionStrategy;
  readonly minInputFiles?: typeof Schema_Number.Type;
  readonly deleteFileThreshold?: typeof Schema_Number.Type;
};

export const SearchSort: Schema_Codec<SearchSort> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SearchSort> =>
      Schema_Struct({
        Attribute: SearchAttribute,
        Order: Schema_optionalKey(SearchSortOrder),
      }).annotate({ identifier: "SearchSort" }),
  );

export type SearchSort = {
  readonly Attribute: SearchAttribute;
  readonly Order?: SearchSortOrder;
};

export const PropertyPredicate: Schema_Codec<PropertyPredicate> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<PropertyPredicate> =>
      Schema_Struct({
        Key: Schema_optionalKey(ValueString),
        Value: Schema_optionalKey(ValueString),
        Comparator: Schema_optionalKey(Comparator),
      }).annotate({ identifier: "PropertyPredicate" }),
  );

export type PropertyPredicate = {
  readonly Key?: ValueString;
  readonly Value?: ValueString;
  readonly Comparator?: Comparator;
};

export const SortCriterion: Schema_Codec<SortCriterion> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SortCriterion> =>
      Schema_Struct({
        FieldName: Schema_optionalKey(ValueString),
        Sort: Schema_optionalKey(Sort),
      }).annotate({ identifier: "SortCriterion" }),
  );

export type SortCriterion = {
  readonly FieldName?: ValueString;
  readonly Sort?: Sort;
};

export const ParametersMap: Schema_Codec<ParametersMap> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ParametersMap> =>
      Schema_Record(Schema_String, ParametersMapValue).check(
        Schema_isPropertyNames(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_3,
          ),
        ).annotate({
          identifier: "ParametersMap",
          expected: "an object with property names matching the schema",
        }),
      ),
  );

export type ParametersMap = Readonly<
  Record<typeof Schema_String.Type, ParametersMapValue>
>;

export const Schedule: Schema_Codec<Schedule> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<Schedule> =>
    Schema_Struct({
      ScheduleExpression: Schema_optionalKey(Schema_String),
      State: Schema_optionalKey(ScheduleState),
    }).annotate({ identifier: "Schedule" }),
);

export type Schedule = {
  readonly ScheduleExpression?: typeof Schema_String.Type;
  readonly State?: ScheduleState;
};

export const LastCrawlInfo: Schema_Codec<LastCrawlInfo> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<LastCrawlInfo> =>
      Schema_Struct({
        Status: Schema_optionalKey(LastCrawlStatus),
        ErrorMessage: Schema_optionalKey(DescriptionString),
        LogGroup: Schema_optionalKey(LogGroup),
        LogStream: Schema_optionalKey(LogStream),
        MessagePrefix: Schema_optionalKey(MessagePrefix),
        StartTime: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      }).annotate({ identifier: "LastCrawlInfo" }),
  );

export type LastCrawlInfo = {
  readonly Status?: LastCrawlStatus;
  readonly ErrorMessage?: DescriptionString;
  readonly LogGroup?: LogGroup;
  readonly LogStream?: LogStream;
  readonly MessagePrefix?: MessagePrefix;
  readonly StartTime?: typeof Schema_Number.Type;
};

export const AdditionalContextMap: Schema_Codec<AdditionalContextMap> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AdditionalContextMap> =>
      Schema_Record(Schema_String, ContextValue).check(
        Schema_isPropertyNames(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
          ),
        ).annotate({
          identifier: "AdditionalContextMap",
          expected: "an object with property names matching the schema",
        }),
      ),
  );

export type AdditionalContextMap = Readonly<
  Record<typeof Schema_String.Type, ContextValue>
>;

export const FederatedCatalog: Schema_Codec<FederatedCatalog> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FederatedCatalog> =>
      Schema_Struct({
        Identifier: Schema_optionalKey(FederationIdentifier),
        ConnectionName: Schema_optionalKey(NameString),
        ConnectionType: Schema_optionalKey(NameString),
      }).annotate({ identifier: "FederatedCatalog" }),
  );

export type FederatedCatalog = {
  readonly Identifier?: FederationIdentifier;
  readonly ConnectionName?: NameString;
  readonly ConnectionType?: NameString;
};

export const FederatedDatabase: Schema_Codec<FederatedDatabase> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FederatedDatabase> =>
      Schema_Struct({
        Identifier: Schema_optionalKey(FederationIdentifier),
        ConnectionName: Schema_optionalKey(NameString),
        ConnectionType: Schema_optionalKey(NameString),
      }).annotate({ identifier: "FederatedDatabase" }),
  );

export type FederatedDatabase = {
  readonly Identifier?: FederationIdentifier;
  readonly ConnectionName?: NameString;
  readonly ConnectionType?: NameString;
};

export const FederatedTable: Schema_Codec<FederatedTable> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FederatedTable> =>
      Schema_Struct({
        Identifier: Schema_optionalKey(FederationIdentifier),
        DatabaseIdentifier: Schema_optionalKey(FederationIdentifier),
        ConnectionName: Schema_optionalKey(NameString),
        ConnectionType: Schema_optionalKey(NameString),
      }).annotate({ identifier: "FederatedTable" }),
  );

export type FederatedTable = {
  readonly Identifier?: FederationIdentifier;
  readonly DatabaseIdentifier?: FederationIdentifier;
  readonly ConnectionName?: NameString;
  readonly ConnectionType?: NameString;
};

export const PropertyMap: Schema_Codec<PropertyMap> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<PropertyMap> =>
      Schema_Record(Schema_String, PropertyValue).check(
        Schema_isPropertyNames(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
          ),
        ).annotate({
          identifier: "PropertyMap",
          expected: "an object with property names matching the schema",
        }),
      ),
  );

export type PropertyMap = Readonly<
  Record<typeof Schema_String.Type, PropertyValue>
>;

export const JdbcTarget: Schema_Codec<JdbcTarget> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<JdbcTarget> =>
      Schema_Struct({
        ConnectionName: Schema_optionalKey(Schema_String),
        Path: Schema_optionalKey(Schema_String),
        Exclusions: Schema_optionalKey(Schema_Array(Schema_String)),
        EnableAdditionalMetadata: Schema_optionalKey(
          Schema_Array(JdbcMetadataEntry),
        ),
      }).annotate({ identifier: "JdbcTarget" }),
  );

export type JdbcTarget = {
  readonly ConnectionName?: typeof Schema_String.Type;
  readonly Path?: typeof Schema_String.Type;
  readonly Exclusions?: ReadonlyArray<typeof Schema_String.Type>;
  readonly EnableAdditionalMetadata?: ReadonlyArray<JdbcMetadataEntry>;
};

export const MLUserDataEncryption: Schema_Codec<MLUserDataEncryption> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<MLUserDataEncryption> =>
      Schema_Struct({
        MlUserDataEncryptionMode: MLUserDataEncryptionModeString,
        KmsKeyId: Schema_optionalKey(NameString),
      }).annotate({ identifier: "MLUserDataEncryption" }),
  );

export type MLUserDataEncryption = {
  readonly MlUserDataEncryptionMode: MLUserDataEncryptionModeString;
  readonly KmsKeyId?: NameString;
};

export const S3Encryption: Schema_Codec<S3Encryption> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<S3Encryption> =>
      Schema_Struct({
        S3EncryptionMode: Schema_optionalKey(S3EncryptionMode),
        KmsKeyArn: Schema_optionalKey(KmsKeyArn),
      }).annotate({ identifier: "S3Encryption" }),
  );

export type S3Encryption = {
  readonly S3EncryptionMode?: S3EncryptionMode;
  readonly KmsKeyArn?: KmsKeyArn;
};

export const CloudWatchEncryption: Schema_Codec<CloudWatchEncryption> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CloudWatchEncryption> =>
      Schema_Struct({
        CloudWatchEncryptionMode: Schema_optionalKey(CloudWatchEncryptionMode),
        KmsKeyArn: Schema_optionalKey(KmsKeyArn),
      }).annotate({ identifier: "CloudWatchEncryption" }),
  );

export type CloudWatchEncryption = {
  readonly CloudWatchEncryptionMode?: CloudWatchEncryptionMode;
  readonly KmsKeyArn?: KmsKeyArn;
};

export const JobBookmarksEncryption: Schema_Codec<JobBookmarksEncryption> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<JobBookmarksEncryption> =>
      Schema_Struct({
        JobBookmarksEncryptionMode: Schema_optionalKey(
          JobBookmarksEncryptionMode,
        ),
        KmsKeyArn: Schema_optionalKey(KmsKeyArn),
      }).annotate({ identifier: "JobBookmarksEncryption" }),
  );

export type JobBookmarksEncryption = {
  readonly JobBookmarksEncryptionMode?: JobBookmarksEncryptionMode;
  readonly KmsKeyArn?: KmsKeyArn;
};

export const DataQualityEncryption: Schema_Codec<DataQualityEncryption> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DataQualityEncryption> =>
      Schema_Struct({
        DataQualityEncryptionMode: Schema_optionalKey(
          DataQualityEncryptionMode,
        ),
        KmsKeyArn: Schema_optionalKey(KmsKeyArn),
      }).annotate({ identifier: "DataQualityEncryption" }),
  );

export type DataQualityEncryption = {
  readonly DataQualityEncryptionMode?: DataQualityEncryptionMode;
  readonly KmsKeyArn?: KmsKeyArn;
};

export const IcebergStructField: Schema_Codec<IcebergStructField> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<IcebergStructField> =>
      Schema_Struct({
        Id: Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
        ),
        Name: ColumnNameString,
        Type: Schema_Json.annotate({ expected: "JSON value" }),
        Required: Schema_Boolean.annotate({ default: false }),
        Doc: Schema_optionalKey(CommentString),
        InitialDefault: Schema_optionalKey(
          Schema_Json.annotate({ expected: "JSON value" }),
        ),
        WriteDefault: Schema_optionalKey(
          Schema_Json.annotate({ expected: "JSON value" }),
        ),
      }).annotate({ identifier: "IcebergStructField" }),
  );

export type IcebergStructField = {
  readonly Id: typeof Schema_Number.Type;
  readonly Name: ColumnNameString;
  readonly Type: typeof Schema_Json.Type;
  readonly Required: typeof Schema_Boolean.Type;
  readonly Doc?: CommentString;
  readonly InitialDefault?: typeof Schema_Json.Type;
  readonly WriteDefault?: typeof Schema_Json.Type;
};

export const TableOptimizerVpcConfiguration: Schema_Codec<TableOptimizerVpcConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TableOptimizerVpcConfiguration> =>
      Schema_Union(
        [
          Schema_Struct({
            glueConnectionName: GlueConnectionNameString,
          }).annotate({ title: "glueConnectionName" }),
        ],
        {
          mode: "oneOf",
        },
      ).annotate({ identifier: "TableOptimizerVpcConfiguration" }),
  );

export type TableOptimizerVpcConfiguration = {
  readonly glueConnectionName: GlueConnectionNameString;
};

export const RetentionConfiguration: Schema_Codec<RetentionConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RetentionConfiguration> =>
      Schema_Struct({
        icebergConfiguration: Schema_optionalKey(IcebergRetentionConfiguration),
      }).annotate({ identifier: "RetentionConfiguration" }),
  );

export type RetentionConfiguration = {
  readonly icebergConfiguration?: IcebergRetentionConfiguration;
};

export const OrphanFileDeletionConfiguration: Schema_Codec<OrphanFileDeletionConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<OrphanFileDeletionConfiguration> =>
      Schema_Struct({
        icebergConfiguration: Schema_optionalKey(
          IcebergOrphanFileDeletionConfiguration,
        ),
      }).annotate({ identifier: "OrphanFileDeletionConfiguration" }),
  );

export type OrphanFileDeletionConfiguration = {
  readonly icebergConfiguration?: IcebergOrphanFileDeletionConfiguration;
};

export const Condition: Schema_Codec<Condition> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<Condition> =>
      Schema_Struct({
        LogicalOperator: Schema_optionalKey(LogicalOperator),
        JobName: Schema_optionalKey(NameString),
        State: Schema_optionalKey(JobRunState),
        CrawlerName: Schema_optionalKey(NameString),
        CrawlState: Schema_optionalKey(CrawlState),
      }).annotate({ identifier: "Condition" }),
  );

export type Condition = {
  readonly LogicalOperator?: LogicalOperator;
  readonly JobName?: NameString;
  readonly State?: JobRunState;
  readonly CrawlerName?: NameString;
  readonly CrawlState?: CrawlState;
};

export const Crawl: Schema_Codec<Crawl> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<Crawl> =>
    Schema_Struct({
      State: Schema_optionalKey(CrawlState),
      StartedOn: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CompletedOn: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      ErrorMessage: Schema_optionalKey(DescriptionString),
      LogGroup: Schema_optionalKey(LogGroup),
      LogStream: Schema_optionalKey(LogStream),
    }).annotate({ identifier: "Crawl" }),
);

export type Crawl = {
  readonly State?: CrawlState;
  readonly StartedOn?: typeof Schema_Number.Type;
  readonly CompletedOn?: typeof Schema_Number.Type;
  readonly ErrorMessage?: DescriptionString;
  readonly LogGroup?: LogGroup;
  readonly LogStream?: LogStream;
};

export const ResourceUri: Schema_Codec<ResourceUri> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ResourceUri> =>
      Schema_Struct({
        ResourceType: Schema_optionalKey(ResourceType),
        Uri: Schema_optionalKey(URI),
      }).annotate({ identifier: "ResourceUri" }),
  );

export type ResourceUri = {
  readonly ResourceType?: ResourceType;
  readonly Uri?: URI;
};

export const PropertyNameOverrides: Schema_Codec<PropertyNameOverrides> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<PropertyNameOverrides> =>
      Schema_Record(Schema_String, PropertyName).check(
        Schema_isPropertyNames(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
          ),
        ).annotate({
          identifier: "PropertyNameOverrides",
          expected: "an object with property names matching the schema",
        }),
      ),
  );

export type PropertyNameOverrides = Readonly<
  Record<typeof Schema_String.Type, PropertyName>
>;

export const ExecutionAttempt: Schema_Codec<ExecutionAttempt> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ExecutionAttempt> =>
      Schema_Struct({
        Status: Schema_optionalKey(ExecutionStatus),
        ColumnStatisticsTaskRunId: Schema_optionalKey(HashString),
        ExecutionTimestamp: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        ErrorMessage: Schema_optionalKey(DescriptionString),
      }).annotate({ identifier: "ExecutionAttempt" }),
  );

export type ExecutionAttempt = {
  readonly Status?: ExecutionStatus;
  readonly ColumnStatisticsTaskRunId?: HashString;
  readonly ExecutionTimestamp?: typeof Schema_Number.Type;
  readonly ErrorMessage?: DescriptionString;
};

export const EncryptionAtRest: Schema_Codec<EncryptionAtRest> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<EncryptionAtRest> =>
      Schema_Struct({
        CatalogEncryptionMode: CatalogEncryptionMode,
        SseAwsKmsKeyId: Schema_optionalKey(NameString),
        CatalogEncryptionServiceRole: Schema_optionalKey(IAMRoleArn),
      }).annotate({ identifier: "EncryptionAtRest" }),
  );

export type EncryptionAtRest = {
  readonly CatalogEncryptionMode: CatalogEncryptionMode;
  readonly SseAwsKmsKeyId?: NameString;
  readonly CatalogEncryptionServiceRole?: IAMRoleArn;
};

export const DataLakeAccessProperties: Schema_Codec<DataLakeAccessProperties> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DataLakeAccessProperties> =>
      Schema_Struct({
        DataLakeAccess: Schema_optionalKey(
          Schema_Boolean.annotate({ default: false }),
        ),
        DataTransferRole: Schema_optionalKey(IAMRoleArn),
        KmsKey: Schema_optionalKey(Schema_String),
        CatalogType: Schema_optionalKey(NameString),
      }).annotate({ identifier: "DataLakeAccessProperties" }),
  );

export type DataLakeAccessProperties = {
  readonly DataLakeAccess?: typeof Schema_Boolean.Type;
  readonly DataTransferRole?: IAMRoleArn;
  readonly KmsKey?: typeof Schema_String.Type;
  readonly CatalogType?: NameString;
};

export const DataLakeAccessPropertiesOutput: Schema_Codec<DataLakeAccessPropertiesOutput> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DataLakeAccessPropertiesOutput> =>
      Schema_Struct({
        DataLakeAccess: Schema_optionalKey(
          Schema_Boolean.annotate({ default: false }),
        ),
        DataTransferRole: Schema_optionalKey(IAMRoleArn),
        KmsKey: Schema_optionalKey(Schema_String),
        ManagedWorkgroupName: Schema_optionalKey(NameString),
        ManagedWorkgroupStatus: Schema_optionalKey(NameString),
        RedshiftDatabaseName: Schema_optionalKey(NameString),
        StatusMessage: Schema_optionalKey(NameString),
        CatalogType: Schema_optionalKey(NameString),
      }).annotate({ identifier: "DataLakeAccessPropertiesOutput" }),
  );

export type DataLakeAccessPropertiesOutput = {
  readonly DataLakeAccess?: typeof Schema_Boolean.Type;
  readonly DataTransferRole?: IAMRoleArn;
  readonly KmsKey?: typeof Schema_String.Type;
  readonly ManagedWorkgroupName?: NameString;
  readonly ManagedWorkgroupStatus?: NameString;
  readonly RedshiftDatabaseName?: NameString;
  readonly StatusMessage?: NameString;
  readonly CatalogType?: NameString;
};

export const MetricBasedObservation: Schema_Codec<MetricBasedObservation> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<MetricBasedObservation> =>
      Schema_Struct({
        MetricName: Schema_optionalKey(NameString),
        StatisticId: Schema_optionalKey(HashString),
        MetricValues: Schema_optionalKey(DataQualityMetricValues),
        NewRules: Schema_optionalKey(Schema_Array(NameString)),
      }).annotate({ identifier: "MetricBasedObservation" }),
  );

export type MetricBasedObservation = {
  readonly MetricName?: NameString;
  readonly StatisticId?: HashString;
  readonly MetricValues?: DataQualityMetricValues;
  readonly NewRules?: ReadonlyArray<NameString>;
};

export const StatementOutput: Schema_Codec<StatementOutput> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<StatementOutput> =>
      Schema_Struct({
        Data: Schema_optionalKey(StatementOutputData),
        ExecutionCount: Schema_optionalKey(
          Schema_Number.annotate({ format: "int32", default: 0 }).check(
            Schema_isInt(),
          ),
        ),
        Status: Schema_optionalKey(StatementState),
        ErrorName: Schema_optionalKey(Schema_String),
        ErrorValue: Schema_optionalKey(Schema_String),
        Traceback: Schema_optionalKey(Schema_Array(Schema_String)),
      }).annotate({ identifier: "StatementOutput" }),
  );

export type StatementOutput = {
  readonly Data?: StatementOutputData;
  readonly ExecutionCount?: typeof Schema_Number.Type;
  readonly Status?: StatementState;
  readonly ErrorName?: typeof Schema_String.Type;
  readonly ErrorValue?: typeof Schema_String.Type;
  readonly Traceback?: ReadonlyArray<typeof Schema_String.Type>;
};

export const CompactionMetrics: Schema_Codec<CompactionMetrics> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CompactionMetrics> =>
      Schema_Struct({
        IcebergMetrics: Schema_optionalKey(IcebergCompactionMetrics),
      }).annotate({ identifier: "CompactionMetrics" }),
  );

export type CompactionMetrics = {
  readonly IcebergMetrics?: IcebergCompactionMetrics;
};

export const RetentionMetrics: Schema_Codec<RetentionMetrics> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RetentionMetrics> =>
      Schema_Struct({
        IcebergMetrics: Schema_optionalKey(IcebergRetentionMetrics),
      }).annotate({ identifier: "RetentionMetrics" }),
  );

export type RetentionMetrics = {
  readonly IcebergMetrics?: IcebergRetentionMetrics;
};

export const OrphanFileDeletionMetrics: Schema_Codec<OrphanFileDeletionMetrics> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<OrphanFileDeletionMetrics> =>
      Schema_Struct({
        IcebergMetrics: Schema_optionalKey(IcebergOrphanFileDeletionMetrics),
      }).annotate({ identifier: "OrphanFileDeletionMetrics" }),
  );

export type OrphanFileDeletionMetrics = {
  readonly IcebergMetrics?: IcebergOrphanFileDeletionMetrics;
};

export const ConnectorProperty: Schema_Codec<ConnectorProperty> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ConnectorProperty> =>
      Schema_Struct({
        Name: PropertyName,
        KeyOverride: Schema_optionalKey(ConnectorPropertyKey),
        Required: Schema_Boolean,
        DefaultValue: Schema_optionalKey(Schema_String),
        AllowedValues: Schema_optionalKey(Schema_Array(Schema_String)),
        PropertyLocation: Schema_optionalKey(PropertyLocation),
        PropertyType: PropertyType,
        Format: Schema_optionalKey(Schema_String),
      }).annotate({ identifier: "ConnectorProperty" }),
  );

export type ConnectorProperty = {
  readonly Name: PropertyName;
  readonly KeyOverride?: ConnectorPropertyKey;
  readonly Required: typeof Schema_Boolean.Type;
  readonly DefaultValue?: typeof Schema_String.Type;
  readonly AllowedValues?: ReadonlyArray<typeof Schema_String.Type>;
  readonly PropertyLocation?: PropertyLocation;
  readonly PropertyType: PropertyType;
  readonly Format?: typeof Schema_String.Type;
};

export const SkewedInfo: Schema_Codec<SkewedInfo> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SkewedInfo> =>
      Schema_Struct({
        SkewedColumnNames: Schema_optionalKey(Schema_Array(NameString)),
        SkewedColumnValues: Schema_optionalKey(Schema_Array(Schema_String)),
        SkewedColumnValueLocationMaps: Schema_optionalKey(LocationMap),
      }).annotate({ identifier: "SkewedInfo" }),
  );

export type SkewedInfo = {
  readonly SkewedColumnNames?: ReadonlyArray<NameString>;
  readonly SkewedColumnValues?: ReadonlyArray<typeof Schema_String.Type>;
  readonly SkewedColumnValueLocationMaps?: LocationMap;
};

export const DataLakePrincipal: Schema_Codec<DataLakePrincipal> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DataLakePrincipal> =>
      Schema_Struct({
        DataLakePrincipalIdentifier: Schema_optionalKey(
          DataLakePrincipalString,
        ),
      }).annotate({ identifier: "DataLakePrincipal" }),
  );

export type DataLakePrincipal = {
  readonly DataLakePrincipalIdentifier?: DataLakePrincipalString;
};

export const BasicAuthenticationCredentials: Schema_Codec<BasicAuthenticationCredentials> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<BasicAuthenticationCredentials> =>
      Schema_Struct({
        Username: Schema_optionalKey(Username),
        Password: Schema_optionalKey(Password),
      }).annotate({ identifier: "BasicAuthenticationCredentials" }),
  );

export type BasicAuthenticationCredentials = {
  readonly Username?: Username;
  readonly Password?: Password;
};

export const CredentialMap: Schema_Codec<CredentialMap> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CredentialMap> =>
      Schema_Record(Schema_String, CredentialValue)
        .annotate({ format: "password" })
        .check(
          Schema_isPropertyNames(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(128),
            ),
          ).annotate({
            identifier: "CredentialMap",
            expected: "an object with property names matching the schema",
          }),
        ),
  );

export type CredentialMap = Readonly<
  Record<typeof Schema_String.Type, CredentialValue>
>;

export const RedshiftSource: Schema_Codec<RedshiftSource> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RedshiftSource> =>
      Schema_Struct({
        Name: NodeName,
        Database: EnclosedInStringProperty,
        Table: EnclosedInStringProperty,
        RedshiftTmpDir: Schema_optionalKey(EnclosedInStringProperty),
        TmpDirIAMRole: Schema_optionalKey(EnclosedInStringProperty),
      }).annotate({ identifier: "RedshiftSource" }),
  );

export type RedshiftSource = {
  readonly Name: NodeName;
  readonly Database: EnclosedInStringProperty;
  readonly Table: EnclosedInStringProperty;
  readonly RedshiftTmpDir?: EnclosedInStringProperty;
  readonly TmpDirIAMRole?: EnclosedInStringProperty;
};

export const RelationalCatalogSource: Schema_Codec<RelationalCatalogSource> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RelationalCatalogSource> =>
      Schema_Struct({
        Name: NodeName,
        Database: EnclosedInStringProperty,
        Table: EnclosedInStringProperty,
      }).annotate({ identifier: "RelationalCatalogSource" }),
  );

export type RelationalCatalogSource = {
  readonly Name: NodeName;
  readonly Database: EnclosedInStringProperty;
  readonly Table: EnclosedInStringProperty;
};

export const MicrosoftSQLServerCatalogSource: Schema_Codec<MicrosoftSQLServerCatalogSource> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<MicrosoftSQLServerCatalogSource> =>
      Schema_Struct({
        Name: NodeName,
        Database: EnclosedInStringProperty,
        Table: EnclosedInStringProperty,
      }).annotate({ identifier: "MicrosoftSQLServerCatalogSource" }),
  );

export type MicrosoftSQLServerCatalogSource = {
  readonly Name: NodeName;
  readonly Database: EnclosedInStringProperty;
  readonly Table: EnclosedInStringProperty;
};

export const MySQLCatalogSource: Schema_Codec<MySQLCatalogSource> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<MySQLCatalogSource> =>
      Schema_Struct({
        Name: NodeName,
        Database: EnclosedInStringProperty,
        Table: EnclosedInStringProperty,
      }).annotate({ identifier: "MySQLCatalogSource" }),
  );

export type MySQLCatalogSource = {
  readonly Name: NodeName;
  readonly Database: EnclosedInStringProperty;
  readonly Table: EnclosedInStringProperty;
};

export const OracleSQLCatalogSource: Schema_Codec<OracleSQLCatalogSource> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<OracleSQLCatalogSource> =>
      Schema_Struct({
        Name: NodeName,
        Database: EnclosedInStringProperty,
        Table: EnclosedInStringProperty,
      }).annotate({ identifier: "OracleSQLCatalogSource" }),
  );

export type OracleSQLCatalogSource = {
  readonly Name: NodeName;
  readonly Database: EnclosedInStringProperty;
  readonly Table: EnclosedInStringProperty;
};

export const PostgreSQLCatalogSource: Schema_Codec<PostgreSQLCatalogSource> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<PostgreSQLCatalogSource> =>
      Schema_Struct({
        Name: NodeName,
        Database: EnclosedInStringProperty,
        Table: EnclosedInStringProperty,
      }).annotate({ identifier: "PostgreSQLCatalogSource" }),
  );

export type PostgreSQLCatalogSource = {
  readonly Name: NodeName;
  readonly Database: EnclosedInStringProperty;
  readonly Table: EnclosedInStringProperty;
};

export const AdditionalOptions: Schema_Codec<AdditionalOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AdditionalOptions> =>
      Schema_Record(Schema_String, EnclosedInStringProperty).check(
        Schema_isPropertyNames(Schema_String.check(schemaPattern_49)).annotate({
          identifier: "AdditionalOptions",
          expected: "an object with property names matching the schema",
        }),
      ),
  );

export type AdditionalOptions = Readonly<
  Record<typeof Schema_String.Type, EnclosedInStringProperty>
>;

export const S3DirectSourceAdditionalOptions: Schema_Codec<S3DirectSourceAdditionalOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<S3DirectSourceAdditionalOptions> =>
      Schema_Struct({
        BoundedSize: Schema_optionalKey(
          Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
        ),
        BoundedFiles: Schema_optionalKey(
          Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
        ),
        EnableSamplePath: Schema_optionalKey(Schema_Boolean),
        SamplePath: Schema_optionalKey(EnclosedInStringProperty),
      }).annotate({ identifier: "S3DirectSourceAdditionalOptions" }),
  );

export type S3DirectSourceAdditionalOptions = {
  readonly BoundedSize?: typeof Schema_Number.Type;
  readonly BoundedFiles?: typeof Schema_Number.Type;
  readonly EnableSamplePath?: typeof Schema_Boolean.Type;
  readonly SamplePath?: EnclosedInStringProperty;
};

export const DDBELTCatalogAdditionalOptions: Schema_Codec<DDBELTCatalogAdditionalOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DDBELTCatalogAdditionalOptions> =>
      Schema_Struct({
        DynamodbExport: Schema_optionalKey(EnclosedInStringProperty),
        DynamodbUnnestDDBJson: Schema_optionalKey(
          Schema_Boolean.annotate({ default: false }),
        ),
      }).annotate({ identifier: "DDBELTCatalogAdditionalOptions" }),
  );

export type DDBELTCatalogAdditionalOptions = {
  readonly DynamodbExport?: EnclosedInStringProperty;
  readonly DynamodbUnnestDDBJson?: typeof Schema_Boolean.Type;
};

export const UpsertRedshiftTargetOptions: Schema_Codec<UpsertRedshiftTargetOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<UpsertRedshiftTargetOptions> =>
      Schema_Struct({
        TableLocation: Schema_optionalKey(EnclosedInStringProperty),
        ConnectionName: Schema_optionalKey(EnclosedInStringProperty),
        UpsertKeys: Schema_optionalKey(Schema_Array(EnclosedInStringProperty)),
      }).annotate({ identifier: "UpsertRedshiftTargetOptions" }),
  );

export type UpsertRedshiftTargetOptions = {
  readonly TableLocation?: EnclosedInStringProperty;
  readonly ConnectionName?: EnclosedInStringProperty;
  readonly UpsertKeys?: ReadonlyArray<EnclosedInStringProperty>;
};

export const AutoDataQuality: Schema_Codec<AutoDataQuality> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AutoDataQuality> =>
      Schema_Struct({
        IsEnabled: Schema_optionalKey(
          Schema_Boolean.annotate({ default: false }),
        ),
        EvaluationContext: Schema_optionalKey(EnclosedInStringProperty),
      }).annotate({ identifier: "AutoDataQuality" }),
  );

export type AutoDataQuality = {
  readonly IsEnabled?: typeof Schema_Boolean.Type;
  readonly EvaluationContext?: EnclosedInStringProperty;
};

export const Mapping: Schema_Codec<Mapping> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<Mapping> =>
    Schema_Struct({
      ToKey: Schema_optionalKey(EnclosedInStringProperty),
      FromPath: Schema_optionalKey(Schema_Array(EnclosedInStringProperty)),
      FromType: Schema_optionalKey(EnclosedInStringProperty),
      ToType: Schema_optionalKey(EnclosedInStringProperty),
      Dropped: Schema_optionalKey(Schema_Boolean),
      Children: Schema_optionalKey(
        Schema_Array(Schema_suspend((): Schema_Codec<Mapping> => Mapping)),
      ),
    }).annotate({ identifier: "Mapping" }),
);

export type Mapping = {
  readonly ToKey?: EnclosedInStringProperty;
  readonly FromPath?: ReadonlyArray<EnclosedInStringProperty>;
  readonly FromType?: EnclosedInStringProperty;
  readonly ToType?: EnclosedInStringProperty;
  readonly Dropped?: typeof Schema_Boolean.Type;
  readonly Children?: ReadonlyArray<Mapping>;
};

export const JoinColumn: Schema_Codec<JoinColumn> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<JoinColumn> =>
      Schema_Struct({
        From: EnclosedInStringProperty,
        Keys: Schema_Array(Schema_Array(EnclosedInStringProperty)),
      }).annotate({ identifier: "JoinColumn" }),
  );

export type JoinColumn = {
  readonly From: EnclosedInStringProperty;
  readonly Keys: ReadonlyArray<ReadonlyArray<EnclosedInStringProperty>>;
};

export const KafkaStreamingSourceOptions: Schema_Codec<KafkaStreamingSourceOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<KafkaStreamingSourceOptions> =>
      Schema_Struct({
        BootstrapServers: Schema_optionalKey(EnclosedInStringProperty),
        SecurityProtocol: Schema_optionalKey(EnclosedInStringProperty),
        ConnectionName: Schema_optionalKey(EnclosedInStringProperty),
        TopicName: Schema_optionalKey(EnclosedInStringProperty),
        Assign: Schema_optionalKey(EnclosedInStringProperty),
        SubscribePattern: Schema_optionalKey(EnclosedInStringProperty),
        Classification: Schema_optionalKey(EnclosedInStringProperty),
        Delimiter: Schema_optionalKey(EnclosedInStringProperty),
        StartingOffsets: Schema_optionalKey(EnclosedInStringProperty),
        EndingOffsets: Schema_optionalKey(EnclosedInStringProperty),
        PollTimeoutMs: Schema_optionalKey(
          Schema_Number.annotate({ format: "int64" }).check(
            Schema_isInt(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        NumRetries: Schema_optionalKey(
          Schema_Number.annotate({ format: "int32" }).check(
            Schema_isInt(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        RetryIntervalMs: Schema_optionalKey(
          Schema_Number.annotate({ format: "int64" }).check(
            Schema_isInt(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        MaxOffsetsPerTrigger: Schema_optionalKey(
          Schema_Number.annotate({ format: "int64" }).check(
            Schema_isInt(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        MinPartitions: Schema_optionalKey(
          Schema_Number.annotate({ format: "int32" }).check(
            Schema_isInt(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        IncludeHeaders: Schema_optionalKey(Schema_Boolean),
        AddRecordTimestamp: Schema_optionalKey(EnclosedInStringProperty),
        EmitConsumerLagMetrics: Schema_optionalKey(EnclosedInStringProperty),
        StartingTimestamp: Schema_optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
      }).annotate({ identifier: "KafkaStreamingSourceOptions" }),
  );

export type KafkaStreamingSourceOptions = {
  readonly BootstrapServers?: EnclosedInStringProperty;
  readonly SecurityProtocol?: EnclosedInStringProperty;
  readonly ConnectionName?: EnclosedInStringProperty;
  readonly TopicName?: EnclosedInStringProperty;
  readonly Assign?: EnclosedInStringProperty;
  readonly SubscribePattern?: EnclosedInStringProperty;
  readonly Classification?: EnclosedInStringProperty;
  readonly Delimiter?: EnclosedInStringProperty;
  readonly StartingOffsets?: EnclosedInStringProperty;
  readonly EndingOffsets?: EnclosedInStringProperty;
  readonly PollTimeoutMs?: typeof Schema_Number.Type;
  readonly NumRetries?: typeof Schema_Number.Type;
  readonly RetryIntervalMs?: typeof Schema_Number.Type;
  readonly MaxOffsetsPerTrigger?: typeof Schema_Number.Type;
  readonly MinPartitions?: typeof Schema_Number.Type;
  readonly IncludeHeaders?: typeof Schema_Boolean.Type;
  readonly AddRecordTimestamp?: EnclosedInStringProperty;
  readonly EmitConsumerLagMetrics?: EnclosedInStringProperty;
  readonly StartingTimestamp?: typeof Schema_String.Type;
};

export const DQDLAliases: Schema_Codec<DQDLAliases> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DQDLAliases> =>
      Schema_Record(Schema_String, EnclosedInStringProperty).check(
        Schema_isPropertyNames(Schema_String.check(schemaPattern_48)).annotate({
          identifier: "DQDLAliases",
          expected: "an object with property names matching the schema",
        }),
      ),
  );

export type DQDLAliases = Readonly<
  Record<typeof Schema_String.Type, EnclosedInStringProperty>
>;

export const Option: Schema_Codec<Option> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<Option> =>
    Schema_Struct({
      Value: Schema_optionalKey(EnclosedInStringProperty),
      Label: Schema_optionalKey(EnclosedInStringProperty),
      Description: Schema_optionalKey(EnclosedInStringProperty),
    }).annotate({ identifier: "Option" }),
);

export type Option = {
  readonly Value?: EnclosedInStringProperty;
  readonly Label?: EnclosedInStringProperty;
  readonly Description?: EnclosedInStringProperty;
};

export const S3CatalogSource: Schema_Codec<S3CatalogSource> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<S3CatalogSource> =>
      Schema_Struct({
        Name: NodeName,
        Database: EnclosedInStringProperty,
        Table: EnclosedInStringProperty,
        PartitionPredicate: Schema_optionalKey(EnclosedInStringProperty),
        AdditionalOptions: Schema_optionalKey(S3SourceAdditionalOptions),
      }).annotate({ identifier: "S3CatalogSource" }),
  );

export type S3CatalogSource = {
  readonly Name: NodeName;
  readonly Database: EnclosedInStringProperty;
  readonly Table: EnclosedInStringProperty;
  readonly PartitionPredicate?: EnclosedInStringProperty;
  readonly AdditionalOptions?: S3SourceAdditionalOptions;
};

export const GovernedCatalogSource: Schema_Codec<GovernedCatalogSource> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<GovernedCatalogSource> =>
      Schema_Struct({
        Name: NodeName,
        Database: EnclosedInStringProperty,
        Table: EnclosedInStringProperty,
        PartitionPredicate: Schema_optionalKey(EnclosedInStringProperty),
        AdditionalOptions: Schema_optionalKey(S3SourceAdditionalOptions),
      }).annotate({ identifier: "GovernedCatalogSource" }),
  );

export type GovernedCatalogSource = {
  readonly Name: NodeName;
  readonly Database: EnclosedInStringProperty;
  readonly Table: EnclosedInStringProperty;
  readonly PartitionPredicate?: EnclosedInStringProperty;
  readonly AdditionalOptions?: S3SourceAdditionalOptions;
};

export const BasicCatalogTarget: Schema_Codec<BasicCatalogTarget> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<BasicCatalogTarget> =>
      Schema_Struct({
        Name: NodeName,
        Inputs: Schema_Array(NodeId).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
        PartitionKeys: Schema_optionalKey(
          Schema_Array(Schema_Array(EnclosedInStringProperty)),
        ),
        Database: EnclosedInStringProperty,
        Table: EnclosedInStringProperty,
      }).annotate({ identifier: "BasicCatalogTarget" }),
  );

export type BasicCatalogTarget = {
  readonly Name: NodeName;
  readonly Inputs: ReadonlyArray<NodeId>;
  readonly PartitionKeys?: ReadonlyArray<
    ReadonlyArray<EnclosedInStringProperty>
  >;
  readonly Database: EnclosedInStringProperty;
  readonly Table: EnclosedInStringProperty;
};

export const SelectFields: Schema_Codec<SelectFields> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SelectFields> =>
      Schema_Struct({
        Name: NodeName,
        Inputs: Schema_Array(NodeId).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
        Paths: Schema_Array(Schema_Array(EnclosedInStringProperty)),
      }).annotate({ identifier: "SelectFields" }),
  );

export type SelectFields = {
  readonly Name: NodeName;
  readonly Inputs: ReadonlyArray<NodeId>;
  readonly Paths: ReadonlyArray<ReadonlyArray<EnclosedInStringProperty>>;
};

export const DropFields: Schema_Codec<DropFields> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DropFields> =>
      Schema_Struct({
        Name: NodeName,
        Inputs: Schema_Array(NodeId).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
        Paths: Schema_Array(Schema_Array(EnclosedInStringProperty)),
      }).annotate({ identifier: "DropFields" }),
  );

export type DropFields = {
  readonly Name: NodeName;
  readonly Inputs: ReadonlyArray<NodeId>;
  readonly Paths: ReadonlyArray<ReadonlyArray<EnclosedInStringProperty>>;
};

export const RenameField: Schema_Codec<RenameField> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RenameField> =>
      Schema_Struct({
        Name: NodeName,
        Inputs: Schema_Array(NodeId).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
        SourcePath: Schema_Array(EnclosedInStringProperty),
        TargetPath: Schema_Array(EnclosedInStringProperty),
      }).annotate({ identifier: "RenameField" }),
  );

export type RenameField = {
  readonly Name: NodeName;
  readonly Inputs: ReadonlyArray<NodeId>;
  readonly SourcePath: ReadonlyArray<EnclosedInStringProperty>;
  readonly TargetPath: ReadonlyArray<EnclosedInStringProperty>;
};

export const Spigot: Schema_Codec<Spigot> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<Spigot> =>
    Schema_Struct({
      Name: NodeName,
      Inputs: Schema_Array(NodeId).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1),
      ),
      Path: EnclosedInStringProperty,
      Topk: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      Prob: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(1).annotate({
            expected: "a value less than or equal to 1",
          }),
        ),
      ),
    }).annotate({ identifier: "Spigot" }),
);

export type Spigot = {
  readonly Name: NodeName;
  readonly Inputs: ReadonlyArray<NodeId>;
  readonly Path: EnclosedInStringProperty;
  readonly Topk?: typeof Schema_Number.Type;
  readonly Prob?: typeof Schema_Number.Type;
};

export const SplitFields: Schema_Codec<SplitFields> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SplitFields> =>
      Schema_Struct({
        Name: NodeName,
        Inputs: Schema_Array(NodeId).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
        Paths: Schema_Array(Schema_Array(EnclosedInStringProperty)),
      }).annotate({ identifier: "SplitFields" }),
  );

export type SplitFields = {
  readonly Name: NodeName;
  readonly Inputs: ReadonlyArray<NodeId>;
  readonly Paths: ReadonlyArray<ReadonlyArray<EnclosedInStringProperty>>;
};

export const SelectFromCollection: Schema_Codec<SelectFromCollection> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SelectFromCollection> =>
      Schema_Struct({
        Name: NodeName,
        Inputs: Schema_Array(NodeId).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
        Index: Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      }).annotate({ identifier: "SelectFromCollection" }),
  );

export type SelectFromCollection = {
  readonly Name: NodeName;
  readonly Inputs: ReadonlyArray<NodeId>;
  readonly Index: typeof Schema_Number.Type;
};

export const FillMissingValues: Schema_Codec<FillMissingValues> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FillMissingValues> =>
      Schema_Struct({
        Name: NodeName,
        Inputs: Schema_Array(NodeId).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
        ImputedPath: EnclosedInStringProperty,
        FilledPath: Schema_optionalKey(EnclosedInStringProperty),
      }).annotate({ identifier: "FillMissingValues" }),
  );

export type FillMissingValues = {
  readonly Name: NodeName;
  readonly Inputs: ReadonlyArray<NodeId>;
  readonly ImputedPath: EnclosedInStringProperty;
  readonly FilledPath?: EnclosedInStringProperty;
};

export const Merge: Schema_Codec<Merge> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<Merge> =>
    Schema_Struct({
      Name: NodeName,
      Inputs: Schema_Array(NodeId).check(
        Schema_isMinLength(2),
        Schema_isMaxLength(2),
      ),
      Source: NodeId,
      PrimaryKeys: Schema_Array(Schema_Array(EnclosedInStringProperty)),
    }).annotate({ identifier: "Merge" }),
);

export type Merge = {
  readonly Name: NodeName;
  readonly Inputs: ReadonlyArray<NodeId>;
  readonly Source: NodeId;
  readonly PrimaryKeys: ReadonlyArray<ReadonlyArray<EnclosedInStringProperty>>;
};

export const MicrosoftSQLServerCatalogTarget: Schema_Codec<MicrosoftSQLServerCatalogTarget> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<MicrosoftSQLServerCatalogTarget> =>
      Schema_Struct({
        Name: NodeName,
        Inputs: Schema_Array(NodeId).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
        Database: EnclosedInStringProperty,
        Table: EnclosedInStringProperty,
      }).annotate({ identifier: "MicrosoftSQLServerCatalogTarget" }),
  );

export type MicrosoftSQLServerCatalogTarget = {
  readonly Name: NodeName;
  readonly Inputs: ReadonlyArray<NodeId>;
  readonly Database: EnclosedInStringProperty;
  readonly Table: EnclosedInStringProperty;
};

export const MySQLCatalogTarget: Schema_Codec<MySQLCatalogTarget> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<MySQLCatalogTarget> =>
      Schema_Struct({
        Name: NodeName,
        Inputs: Schema_Array(NodeId).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
        Database: EnclosedInStringProperty,
        Table: EnclosedInStringProperty,
      }).annotate({ identifier: "MySQLCatalogTarget" }),
  );

export type MySQLCatalogTarget = {
  readonly Name: NodeName;
  readonly Inputs: ReadonlyArray<NodeId>;
  readonly Database: EnclosedInStringProperty;
  readonly Table: EnclosedInStringProperty;
};

export const OracleSQLCatalogTarget: Schema_Codec<OracleSQLCatalogTarget> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<OracleSQLCatalogTarget> =>
      Schema_Struct({
        Name: NodeName,
        Inputs: Schema_Array(NodeId).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
        Database: EnclosedInStringProperty,
        Table: EnclosedInStringProperty,
      }).annotate({ identifier: "OracleSQLCatalogTarget" }),
  );

export type OracleSQLCatalogTarget = {
  readonly Name: NodeName;
  readonly Inputs: ReadonlyArray<NodeId>;
  readonly Database: EnclosedInStringProperty;
  readonly Table: EnclosedInStringProperty;
};

export const PostgreSQLCatalogTarget: Schema_Codec<PostgreSQLCatalogTarget> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<PostgreSQLCatalogTarget> =>
      Schema_Struct({
        Name: NodeName,
        Inputs: Schema_Array(NodeId).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
        Database: EnclosedInStringProperty,
        Table: EnclosedInStringProperty,
      }).annotate({ identifier: "PostgreSQLCatalogTarget" }),
  );

export type PostgreSQLCatalogTarget = {
  readonly Name: NodeName;
  readonly Inputs: ReadonlyArray<NodeId>;
  readonly Database: EnclosedInStringProperty;
  readonly Table: EnclosedInStringProperty;
};

export const SqlAlias: Schema_Codec<SqlAlias> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<SqlAlias> =>
    Schema_Struct({
      From: NodeId,
      Alias: EnclosedInStringPropertyWithQuote,
    }).annotate({ identifier: "SqlAlias" }),
);

export type SqlAlias = {
  readonly From: NodeId;
  readonly Alias: EnclosedInStringPropertyWithQuote;
};

export const Union: Schema_Codec<Union> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<Union> =>
    Schema_Struct({
      Name: NodeName,
      Inputs: Schema_Array(NodeId).check(
        Schema_isMinLength(2),
        Schema_isMaxLength(2),
      ),
      UnionType: UnionType,
    }).annotate({ identifier: "Union" }),
);

export type Union = {
  readonly Name: NodeName;
  readonly Inputs: ReadonlyArray<NodeId>;
  readonly UnionType: UnionType;
};

export const PIIDetection: Schema_Codec<PIIDetection> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<PIIDetection> =>
      Schema_Struct({
        Name: NodeName,
        Inputs: Schema_Array(NodeId).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
        PiiType: PiiType,
        EntityTypesToDetect: Schema_Array(EnclosedInStringProperty),
        OutputColumnName: Schema_optionalKey(EnclosedInStringProperty),
        SampleFraction: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(1).annotate({
              expected: "a value less than or equal to 1",
            }),
          ),
        ),
        ThresholdFraction: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(1).annotate({
              expected: "a value less than or equal to 1",
            }),
          ),
        ),
        MaskValue: Schema_optionalKey(MaskValue),
        RedactText: Schema_optionalKey(EnclosedInStringProperty),
        RedactChar: Schema_optionalKey(EnclosedInStringProperty),
        MatchPattern: Schema_optionalKey(EnclosedInStringProperty),
        NumLeftCharsToExclude: Schema_optionalKey(
          Schema_Number.annotate({ format: "int32" }).check(
            Schema_isInt(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        NumRightCharsToExclude: Schema_optionalKey(
          Schema_Number.annotate({ format: "int32" }).check(
            Schema_isInt(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        DetectionParameters: Schema_optionalKey(EnclosedInStringProperty),
        DetectionSensitivity: Schema_optionalKey(EnclosedInStringProperty),
      }).annotate({ identifier: "PIIDetection" }),
  );

export type PIIDetection = {
  readonly Name: NodeName;
  readonly Inputs: ReadonlyArray<NodeId>;
  readonly PiiType: PiiType;
  readonly EntityTypesToDetect: ReadonlyArray<EnclosedInStringProperty>;
  readonly OutputColumnName?: EnclosedInStringProperty;
  readonly SampleFraction?: typeof Schema_Number.Type;
  readonly ThresholdFraction?: typeof Schema_Number.Type;
  readonly MaskValue?: MaskValue;
  readonly RedactText?: EnclosedInStringProperty;
  readonly RedactChar?: EnclosedInStringProperty;
  readonly MatchPattern?: EnclosedInStringProperty;
  readonly NumLeftCharsToExclude?: typeof Schema_Number.Type;
  readonly NumRightCharsToExclude?: typeof Schema_Number.Type;
  readonly DetectionParameters?: EnclosedInStringProperty;
  readonly DetectionSensitivity?: EnclosedInStringProperty;
};

export const DropDuplicates: Schema_Codec<DropDuplicates> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DropDuplicates> =>
      Schema_Struct({
        Name: NodeName,
        Inputs: Schema_Array(NodeId).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
        Columns: Schema_optionalKey(
          Schema_Array(Schema_Array(GenericLimitedString)),
        ),
      }).annotate({ identifier: "DropDuplicates" }),
  );

export type DropDuplicates = {
  readonly Name: NodeName;
  readonly Inputs: ReadonlyArray<NodeId>;
  readonly Columns?: ReadonlyArray<ReadonlyArray<GenericLimitedString>>;
};

export const DQResultsPublishingOptions: Schema_Codec<DQResultsPublishingOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DQResultsPublishingOptions> =>
      Schema_Struct({
        EvaluationContext: Schema_optionalKey(GenericLimitedString),
        ResultsS3Prefix: Schema_optionalKey(EnclosedInStringProperty),
        CloudWatchMetricsEnabled: Schema_optionalKey(Schema_Boolean),
        ResultsPublishingEnabled: Schema_optionalKey(Schema_Boolean),
      }).annotate({ identifier: "DQResultsPublishingOptions" }),
  );

export type DQResultsPublishingOptions = {
  readonly EvaluationContext?: GenericLimitedString;
  readonly ResultsS3Prefix?: EnclosedInStringProperty;
  readonly CloudWatchMetricsEnabled?: typeof Schema_Boolean.Type;
  readonly ResultsPublishingEnabled?: typeof Schema_Boolean.Type;
};

export const Datatype: Schema_Codec<Datatype> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<Datatype> =>
    Schema_Struct({
      Id: GenericLimitedString,
      Label: GenericLimitedString,
    }).annotate({ identifier: "Datatype" }),
);

export type Datatype = {
  readonly Id: GenericLimitedString;
  readonly Label: GenericLimitedString;
};

export const ConnectorDataTarget: Schema_Codec<ConnectorDataTarget> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ConnectorDataTarget> =>
      Schema_Struct({
        Name: NodeName,
        ConnectionType: EnclosedInStringProperty,
        Data: ConnectorOptions,
        Inputs: Schema_optionalKey(
          Schema_Array(NodeId).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(1),
          ),
        ),
      }).annotate({ identifier: "ConnectorDataTarget" }),
  );

export type ConnectorDataTarget = {
  readonly Name: NodeName;
  readonly ConnectionType: EnclosedInStringProperty;
  readonly Data: ConnectorOptions;
  readonly Inputs?: ReadonlyArray<NodeId>;
};

export const SubObjectStatistics: Schema_Codec<SubObjectStatistics> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SubObjectStatistics> =>
      Schema_Struct({
        SourceType: Schema_optionalKey(SubObjectSourceType),
        GlueVersionId: Schema_optionalKey(Schema_String),
        PartitionCount: Schema_optionalKey(
          Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
        ),
        FileCount: Schema_optionalKey(
          Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
        ),
        TotalFileBytes: Schema_optionalKey(
          Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
        ),
      }).annotate({ identifier: "SubObjectStatistics" }),
  );

export type SubObjectStatistics = {
  readonly SourceType?: SubObjectSourceType;
  readonly GlueVersionId?: typeof Schema_String.Type;
  readonly PartitionCount?: typeof Schema_Number.Type;
  readonly FileCount?: typeof Schema_Number.Type;
  readonly TotalFileBytes?: typeof Schema_Number.Type;
};

export const SparkPipelineInfoMap: Schema_Codec<SparkPipelineInfoMap> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SparkPipelineInfoMap> =>
      Schema_Record(Schema_String, SparkPipelineInfoValue).check(
        Schema_isMinProperties(0).annotate({
          expected: "a value with at least 0 entries",
        }),
        Schema_isMaxProperties(50).annotate({
          expected: "a value with at most 50 entries",
        }),
        Schema_isPropertyNames(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
          ),
        ).annotate({
          identifier: "SparkPipelineInfoMap",
          expected: "an object with property names matching the schema",
        }),
      ),
  );

export type SparkPipelineInfoMap = Readonly<
  Record<typeof Schema_String.Type, SparkPipelineInfoValue>
>;

export const ConfigurationObject: Schema_Codec<ConfigurationObject> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ConfigurationObject> =>
      Schema_Struct({
        DefaultValue: Schema_optionalKey(ConfigValueString),
        AllowedValues: Schema_optionalKey(Schema_Array(ConfigValueString)),
        MinValue: Schema_optionalKey(ConfigValueString),
        MaxValue: Schema_optionalKey(ConfigValueString),
      }).annotate({ identifier: "ConfigurationObject" }),
  );

export type ConfigurationObject = {
  readonly DefaultValue?: ConfigValueString;
  readonly AllowedValues?: ReadonlyArray<ConfigValueString>;
  readonly MinValue?: ConfigValueString;
  readonly MaxValue?: ConfigValueString;
};

export const AllowedValue: Schema_Codec<AllowedValue> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AllowedValue> =>
      Schema_Struct({
        Description: Schema_optionalKey(AllowedValueDescriptionString),
        Value: AllowedValueValueString,
      }).annotate({ identifier: "AllowedValue" }),
  );

export type AllowedValue = {
  readonly Description?: AllowedValueDescriptionString;
  readonly Value: AllowedValueValueString;
};

export const ResponseConfiguration: Schema_Codec<ResponseConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ResponseConfiguration> =>
      Schema_Struct({
        ResultPath: JsonPathString,
        ErrorPath: Schema_optionalKey(JsonPathString),
      }).annotate({ identifier: "ResponseConfiguration" }),
  );

export type ResponseConfiguration = {
  readonly ResultPath: JsonPathString;
  readonly ErrorPath?: JsonPathString;
};

export const ResponseExtractionMapping: Schema_Codec<ResponseExtractionMapping> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ResponseExtractionMapping> =>
      Schema_Struct({
        ContentPath: Schema_optionalKey(JsonPathString),
        HeaderKey: Schema_optionalKey(ConnectorPropertyKey),
      }).annotate({ identifier: "ResponseExtractionMapping" }),
  );

export type ResponseExtractionMapping = {
  readonly ContentPath?: JsonPathString;
  readonly HeaderKey?: ConnectorPropertyKey;
};

export const FilterOverrides: Schema_Codec<FilterOverrides> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FilterOverrides> =>
      Schema_Struct({
        FieldName: Schema_optionalKey(Schema_String),
        OperatorMappings: Schema_optionalKey(ConnectionStringToStringMap),
        BetweenConfiguration: Schema_optionalKey(BetweenConfiguration),
        DateTimeFormat: Schema_optionalKey(Schema_String),
      }).annotate({ identifier: "FilterOverrides" }),
  );

export type FilterOverrides = {
  readonly FieldName?: typeof Schema_String.Type;
  readonly OperatorMappings?: ConnectionStringToStringMap;
  readonly BetweenConfiguration?: BetweenConfiguration;
  readonly DateTimeFormat?: typeof Schema_String.Type;
};

export const FilterConfiguration: Schema_Codec<FilterConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FilterConfiguration> =>
      Schema_Struct({
        FilterMode: FilterMode,
        OperatorMappings: Schema_optionalKey(ConnectionStringToStringMap),
        DateTimeFormat: Schema_optionalKey(Schema_String),
        StripQuotes: Schema_optionalKey(Schema_Boolean),
        BetweenConfiguration: Schema_optionalKey(BetweenConfiguration),
        FilterStringConfiguration: Schema_optionalKey(
          FilterStringConfiguration,
        ),
      }).annotate({ identifier: "FilterConfiguration" }),
  );

export type FilterConfiguration = {
  readonly FilterMode: FilterMode;
  readonly OperatorMappings?: ConnectionStringToStringMap;
  readonly DateTimeFormat?: typeof Schema_String.Type;
  readonly StripQuotes?: typeof Schema_Boolean.Type;
  readonly BetweenConfiguration?: BetweenConfiguration;
  readonly FilterStringConfiguration?: FilterStringConfiguration;
};

export const DecimalColumnStatisticsData: Schema_Codec<DecimalColumnStatisticsData> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DecimalColumnStatisticsData> =>
      Schema_Struct({
        MinimumValue: Schema_optionalKey(DecimalNumber),
        MaximumValue: Schema_optionalKey(DecimalNumber),
        NumberOfNulls: Schema_Number.annotate({
          format: "int64",
          default: 0,
        }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
        NumberOfDistinctValues: Schema_Number.annotate({
          format: "int64",
          default: 0,
        }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      }).annotate({ identifier: "DecimalColumnStatisticsData" }),
  );

export type DecimalColumnStatisticsData = {
  readonly MinimumValue?: DecimalNumber;
  readonly MaximumValue?: DecimalNumber;
  readonly NumberOfNulls: typeof Schema_Number.Type;
  readonly NumberOfDistinctValues: typeof Schema_Number.Type;
};

export const SearchFilterValue: Schema_Codec<SearchFilterValue> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SearchFilterValue> =>
      Schema_Union(
        [
          Schema_Struct({
            StringValue: SearchFilterStringValue,
          }).annotate({ title: "StringValue" }),
          Schema_Struct({
            LongValue: Schema_Number.annotate({
              format: "int64",
              default: 0,
            }).check(Schema_isInt()),
          }).annotate({ title: "LongValue" }),
        ],
        {
          mode: "oneOf",
        },
      ).annotate({ identifier: "SearchFilterValue" }),
  );

export type SearchFilterValue =
  | {
      readonly StringValue: SearchFilterStringValue;
    }
  | {
      readonly LongValue: typeof Schema_Number.Type;
    };

export const SearchMapFilterValue: Schema_Codec<SearchMapFilterValue> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SearchMapFilterValue> =>
      Schema_Union(
        [
          Schema_Struct({
            StringValue: SearchFilterStringValue,
          }).annotate({ title: "StringValue" }),
        ],
        {
          mode: "oneOf",
        },
      ).annotate({ identifier: "SearchMapFilterValue" }),
  );

export type SearchMapFilterValue = {
  readonly StringValue: SearchFilterStringValue;
};

export const OAuth2ClientApplication: Schema_Codec<OAuth2ClientApplication> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<OAuth2ClientApplication> =>
      Schema_Struct({
        UserManagedClientApplicationClientId: Schema_optionalKey(
          UserManagedClientApplicationClientId,
        ),
        AWSManagedClientApplicationReference: Schema_optionalKey(
          AWSManagedClientApplicationReference,
        ),
      }).annotate({ identifier: "OAuth2ClientApplication" }),
  );

export type OAuth2ClientApplication = {
  readonly UserManagedClientApplicationClientId?: UserManagedClientApplicationClientId;
  readonly AWSManagedClientApplicationReference?: AWSManagedClientApplicationReference;
};

export const TokenUrlParametersMap: Schema_Codec<TokenUrlParametersMap> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TokenUrlParametersMap> =>
      Schema_Record(Schema_String, TokenUrlParameterValue).check(
        Schema_isPropertyNames(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
          ),
        ).annotate({
          identifier: "TokenUrlParametersMap",
          expected: "an object with property names matching the schema",
        }),
      ),
  );

export type TokenUrlParametersMap = Readonly<
  Record<typeof Schema_String.Type, TokenUrlParameterValue>
>;

export const AuthorizationCodeProperties: Schema_Codec<AuthorizationCodeProperties> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AuthorizationCodeProperties> =>
      Schema_Struct({
        AuthorizationCode: Schema_optionalKey(AuthorizationCode),
        RedirectUri: Schema_optionalKey(RedirectUri),
      }).annotate({ identifier: "AuthorizationCodeProperties" }),
  );

export type AuthorizationCodeProperties = {
  readonly AuthorizationCode?: AuthorizationCode;
  readonly RedirectUri?: RedirectUri;
};

export const OAuth2Credentials: Schema_Codec<OAuth2Credentials> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<OAuth2Credentials> =>
      Schema_Struct({
        UserManagedClientApplicationClientSecret: Schema_optionalKey(
          UserManagedClientApplicationClientSecret,
        ),
        AccessToken: Schema_optionalKey(AccessToken),
        RefreshToken: Schema_optionalKey(RefreshToken),
        JwtToken: Schema_optionalKey(JwtToken),
      }).annotate({ identifier: "OAuth2Credentials" }),
  );

export type OAuth2Credentials = {
  readonly UserManagedClientApplicationClientSecret?: UserManagedClientApplicationClientSecret;
  readonly AccessToken?: AccessToken;
  readonly RefreshToken?: RefreshToken;
  readonly JwtToken?: JwtToken;
};

export const CatalogSchemaChangePolicy: Schema_Codec<CatalogSchemaChangePolicy> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CatalogSchemaChangePolicy> =>
      Schema_Struct({
        EnableUpdateCatalog: Schema_optionalKey(Schema_Boolean),
        UpdateBehavior: Schema_optionalKey(UpdateCatalogBehavior),
      }).annotate({ identifier: "CatalogSchemaChangePolicy" }),
  );

export type CatalogSchemaChangePolicy = {
  readonly EnableUpdateCatalog?: typeof Schema_Boolean.Type;
  readonly UpdateBehavior?: UpdateCatalogBehavior;
};

export const DirectSchemaChangePolicy: Schema_Codec<DirectSchemaChangePolicy> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DirectSchemaChangePolicy> =>
      Schema_Struct({
        EnableUpdateCatalog: Schema_optionalKey(Schema_Boolean),
        UpdateBehavior: Schema_optionalKey(UpdateCatalogBehavior),
        Table: Schema_optionalKey(EnclosedInStringProperty),
        Database: Schema_optionalKey(EnclosedInStringProperty),
      }).annotate({ identifier: "DirectSchemaChangePolicy" }),
  );

export type DirectSchemaChangePolicy = {
  readonly EnableUpdateCatalog?: typeof Schema_Boolean.Type;
  readonly UpdateBehavior?: UpdateCatalogBehavior;
  readonly Table?: EnclosedInStringProperty;
  readonly Database?: EnclosedInStringProperty;
};

export const KinesisStreamingSourceOptions: Schema_Codec<KinesisStreamingSourceOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<KinesisStreamingSourceOptions> =>
      Schema_Struct({
        EndpointUrl: Schema_optionalKey(EnclosedInStringProperty),
        StreamName: Schema_optionalKey(EnclosedInStringProperty),
        Classification: Schema_optionalKey(EnclosedInStringProperty),
        Delimiter: Schema_optionalKey(EnclosedInStringProperty),
        StartingPosition: Schema_optionalKey(StartingPosition),
        MaxFetchTimeInMs: Schema_optionalKey(
          Schema_Number.annotate({ format: "int64" }).check(
            Schema_isInt(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        MaxFetchRecordsPerShard: Schema_optionalKey(
          Schema_Number.annotate({ format: "int64" }).check(
            Schema_isInt(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        MaxRecordPerRead: Schema_optionalKey(
          Schema_Number.annotate({ format: "int64" }).check(
            Schema_isInt(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        AddIdleTimeBetweenReads: Schema_optionalKey(Schema_Boolean),
        IdleTimeBetweenReadsInMs: Schema_optionalKey(
          Schema_Number.annotate({ format: "int64" }).check(
            Schema_isInt(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        DescribeShardInterval: Schema_optionalKey(
          Schema_Number.annotate({ format: "int64" }).check(
            Schema_isInt(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        NumRetries: Schema_optionalKey(
          Schema_Number.annotate({ format: "int32" }).check(
            Schema_isInt(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        RetryIntervalMs: Schema_optionalKey(
          Schema_Number.annotate({ format: "int64" }).check(
            Schema_isInt(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        MaxRetryIntervalMs: Schema_optionalKey(
          Schema_Number.annotate({ format: "int64" }).check(
            Schema_isInt(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        AvoidEmptyBatches: Schema_optionalKey(Schema_Boolean),
        StreamArn: Schema_optionalKey(EnclosedInStringProperty),
        RoleArn: Schema_optionalKey(EnclosedInStringProperty),
        RoleSessionName: Schema_optionalKey(EnclosedInStringProperty),
        AddRecordTimestamp: Schema_optionalKey(EnclosedInStringProperty),
        EmitConsumerLagMetrics: Schema_optionalKey(EnclosedInStringProperty),
        StartingTimestamp: Schema_optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        FanoutConsumerARN: Schema_optionalKey(EnclosedInStringProperty),
      }).annotate({ identifier: "KinesisStreamingSourceOptions" }),
  );

export type KinesisStreamingSourceOptions = {
  readonly EndpointUrl?: EnclosedInStringProperty;
  readonly StreamName?: EnclosedInStringProperty;
  readonly Classification?: EnclosedInStringProperty;
  readonly Delimiter?: EnclosedInStringProperty;
  readonly StartingPosition?: StartingPosition;
  readonly MaxFetchTimeInMs?: typeof Schema_Number.Type;
  readonly MaxFetchRecordsPerShard?: typeof Schema_Number.Type;
  readonly MaxRecordPerRead?: typeof Schema_Number.Type;
  readonly AddIdleTimeBetweenReads?: typeof Schema_Boolean.Type;
  readonly IdleTimeBetweenReadsInMs?: typeof Schema_Number.Type;
  readonly DescribeShardInterval?: typeof Schema_Number.Type;
  readonly NumRetries?: typeof Schema_Number.Type;
  readonly RetryIntervalMs?: typeof Schema_Number.Type;
  readonly MaxRetryIntervalMs?: typeof Schema_Number.Type;
  readonly AvoidEmptyBatches?: typeof Schema_Boolean.Type;
  readonly StreamArn?: EnclosedInStringProperty;
  readonly RoleArn?: EnclosedInStringProperty;
  readonly RoleSessionName?: EnclosedInStringProperty;
  readonly AddRecordTimestamp?: EnclosedInStringProperty;
  readonly EmitConsumerLagMetrics?: EnclosedInStringProperty;
  readonly StartingTimestamp?: typeof Schema_String.Type;
  readonly FanoutConsumerARN?: EnclosedInStringProperty;
};

export const AggregateOperation: Schema_Codec<AggregateOperation> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AggregateOperation> =>
      Schema_Struct({
        Column: Schema_Array(EnclosedInStringProperty),
        AggFunc: AggFunction,
      }).annotate({ identifier: "AggregateOperation" }),
  );

export type AggregateOperation = {
  readonly Column: ReadonlyArray<EnclosedInStringProperty>;
  readonly AggFunc: AggFunction;
};

export const TransformConfigParameter: Schema_Codec<TransformConfigParameter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TransformConfigParameter> =>
      Schema_Struct({
        Name: EnclosedInStringProperty,
        Type: ParamType,
        ValidationRule: Schema_optionalKey(EnclosedInStringProperty),
        ValidationMessage: Schema_optionalKey(EnclosedInStringProperty),
        Value: Schema_optionalKey(Schema_Array(EnclosedInStringProperty)),
        ListType: Schema_optionalKey(ParamType),
        IsOptional: Schema_optionalKey(Schema_Boolean),
      }).annotate({ identifier: "TransformConfigParameter" }),
  );

export type TransformConfigParameter = {
  readonly Name: EnclosedInStringProperty;
  readonly Type: ParamType;
  readonly ValidationRule?: EnclosedInStringProperty;
  readonly ValidationMessage?: EnclosedInStringProperty;
  readonly Value?: ReadonlyArray<EnclosedInStringProperty>;
  readonly ListType?: ParamType;
  readonly IsOptional?: typeof Schema_Boolean.Type;
};

export const DQStopJobOnFailureOptions: Schema_Codec<DQStopJobOnFailureOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DQStopJobOnFailureOptions> =>
      Schema_Struct({
        StopJobOnFailureTiming: Schema_optionalKey(DQStopJobOnFailureTiming),
      }).annotate({ identifier: "DQStopJobOnFailureOptions" }),
  );

export type DQStopJobOnFailureOptions = {
  readonly StopJobOnFailureTiming?: DQStopJobOnFailureTiming;
};

export const RecipeReference: Schema_Codec<RecipeReference> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RecipeReference> =>
      Schema_Struct({
        RecipeArn: EnclosedInStringProperty,
        RecipeVersion: RecipeVersion,
      }).annotate({ identifier: "RecipeReference" }),
  );

export type RecipeReference = {
  readonly RecipeArn: EnclosedInStringProperty;
  readonly RecipeVersion: RecipeVersion;
};

export const DDBELTConnectionOptions: Schema_Codec<DDBELTConnectionOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DDBELTConnectionOptions> =>
      Schema_Struct({
        DynamodbExport: Schema_optionalKey(DdbExportType),
        DynamodbUnnestDDBJson: Schema_optionalKey(
          Schema_Boolean.annotate({ default: false }),
        ),
        DynamodbTableArn: EnclosedInStringProperty,
        DynamodbS3Bucket: Schema_optionalKey(EnclosedInStringProperty),
        DynamodbS3Prefix: Schema_optionalKey(EnclosedInStringProperty),
        DynamodbS3BucketOwner: Schema_optionalKey(EnclosedInStringProperty),
        DynamodbStsRoleArn: Schema_optionalKey(EnclosedInStringProperty),
      }).annotate({ identifier: "DDBELTConnectionOptions" }),
  );

export type DDBELTConnectionOptions = {
  readonly DynamodbExport?: DdbExportType;
  readonly DynamodbUnnestDDBJson?: typeof Schema_Boolean.Type;
  readonly DynamodbTableArn: EnclosedInStringProperty;
  readonly DynamodbS3Bucket?: EnclosedInStringProperty;
  readonly DynamodbS3Prefix?: EnclosedInStringProperty;
  readonly DynamodbS3BucketOwner?: EnclosedInStringProperty;
  readonly DynamodbStsRoleArn?: EnclosedInStringProperty;
};

export const IcebergSortField: Schema_Codec<IcebergSortField> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<IcebergSortField> =>
      Schema_Struct({
        SourceId: Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
        ),
        Transform: Schema_String,
        Direction: IcebergSortDirection,
        NullOrder: IcebergNullOrder,
      }).annotate({ identifier: "IcebergSortField" }),
  );

export type IcebergSortField = {
  readonly SourceId: typeof Schema_Number.Type;
  readonly Transform: typeof Schema_String.Type;
  readonly Direction: IcebergSortDirection;
  readonly NullOrder: IcebergNullOrder;
};

export const GlueStudioSchemaColumn: Schema_Codec<GlueStudioSchemaColumn> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<GlueStudioSchemaColumn> =>
      Schema_Struct({
        Name: GlueStudioColumnNameString,
        Type: Schema_optionalKey(ColumnTypeString),
        GlueStudioType: Schema_optionalKey(ColumnTypeString),
      }).annotate({ identifier: "GlueStudioSchemaColumn" }),
  );

export type GlueStudioSchemaColumn = {
  readonly Name: GlueStudioColumnNameString;
  readonly Type?: ColumnTypeString;
  readonly GlueStudioType?: ColumnTypeString;
};

export const JDBCDataTypeMapping: Schema_Codec<JDBCDataTypeMapping> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<JDBCDataTypeMapping> =>
      Schema_Record(Schema_String, GlueRecordType).check(
        Schema_isPropertyNames(
          Schema_Union([
            Schema_Literal("ARRAY"),
            Schema_Literal("BIGINT"),
            Schema_Literal("BINARY"),
            Schema_Literal("BIT"),
            Schema_Literal("BLOB"),
            Schema_Literal("BOOLEAN"),
            Schema_Literal("CHAR"),
            Schema_Literal("CLOB"),
            Schema_Literal("DATALINK"),
            Schema_Literal("DATE"),
            Schema_Literal("DECIMAL"),
            Schema_Literal("DISTINCT"),
            Schema_Literal("DOUBLE"),
            Schema_Literal("FLOAT"),
            Schema_Literal("INTEGER"),
            Schema_Literal("JAVA_OBJECT"),
            Schema_Literal("LONGNVARCHAR"),
            Schema_Literal("LONGVARBINARY"),
            Schema_Literal("LONGVARCHAR"),
            Schema_Literal("NCHAR"),
            Schema_Literal("NCLOB"),
            Schema_Literal("NULL"),
            Schema_Literal("NUMERIC"),
            Schema_Literal("NVARCHAR"),
            Schema_Literal("OTHER"),
            Schema_Literal("REAL"),
            Schema_Literal("REF"),
            Schema_Literal("REF_CURSOR"),
            Schema_Literal("ROWID"),
            Schema_Literal("SMALLINT"),
            Schema_Literal("SQLXML"),
            Schema_Literal("STRUCT"),
            Schema_Literal("TIME"),
            Schema_Literal("TIME_WITH_TIMEZONE"),
            Schema_Literal("TIMESTAMP"),
            Schema_Literal("TIMESTAMP_WITH_TIMEZONE"),
            Schema_Literal("TINYINT"),
            Schema_Literal("VARBINARY"),
            Schema_Literal("VARCHAR"),
          ]),
        ).annotate({
          identifier: "JDBCDataTypeMapping",
          expected: "an object with property names matching the schema",
        }),
      ),
  );

export type JDBCDataTypeMapping = Readonly<
  Record<typeof Schema_String.Type, GlueRecordType>
>;

export const FilterValue: Schema_Codec<FilterValue> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FilterValue> =>
      Schema_Struct({
        Type: FilterValueType,
        Value: Schema_Array(EnclosedInStringProperty),
      }).annotate({ identifier: "FilterValue" }),
  );

export type FilterValue = {
  readonly Type: FilterValueType;
  readonly Value: ReadonlyArray<EnclosedInStringProperty>;
};

export const ConditionExpression: Schema_Codec<ConditionExpression> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ConditionExpression> =>
      Schema_Struct({
        Condition: DatabrewCondition,
        Value: Schema_optionalKey(DatabrewConditionValue),
        TargetColumn: TargetColumn,
      }).annotate({ identifier: "ConditionExpression" }),
  );

export type ConditionExpression = {
  readonly Condition: DatabrewCondition;
  readonly Value?: DatabrewConditionValue;
  readonly TargetColumn: TargetColumn;
};

export const IcebergEncryptedKey: Schema_Codec<IcebergEncryptedKey> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<IcebergEncryptedKey> =>
      Schema_Struct({
        KeyId: EncryptionKeyIdString,
        EncryptedKeyMetadata: EncryptedKeyMetadataString,
        EncryptedById: Schema_optionalKey(EncryptionKeyIdString),
        Properties: Schema_optionalKey(StringToStringMap),
      }).annotate({ identifier: "IcebergEncryptedKey" }),
  );

export type IcebergEncryptedKey = {
  readonly KeyId: EncryptionKeyIdString;
  readonly EncryptedKeyMetadata: EncryptedKeyMetadataString;
  readonly EncryptedById?: EncryptionKeyIdString;
  readonly Properties?: StringToStringMap;
};

export const ParameterMap: Schema_Codec<ParameterMap> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ParameterMap> =>
      Schema_Record(Schema_String, ParameterValue).check(
        Schema_isPropertyNames(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_60,
          ),
        ).annotate({
          identifier: "ParameterMap",
          expected: "an object with property names matching the schema",
        }),
      ),
  );

export type ParameterMap = Readonly<
  Record<typeof Schema_String.Type, ParameterValue>
>;

export const DataQualityRulesetFilterCriteria: Schema_Codec<DataQualityRulesetFilterCriteria> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DataQualityRulesetFilterCriteria> =>
      Schema_Struct({
        Name: Schema_optionalKey(NameString),
        Description: Schema_optionalKey(DescriptionString),
        CreatedBefore: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        CreatedAfter: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        LastModifiedBefore: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        LastModifiedAfter: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        TargetTable: Schema_optionalKey(DataQualityTargetTable),
      }).annotate({ identifier: "DataQualityRulesetFilterCriteria" }),
  );

export type DataQualityRulesetFilterCriteria = {
  readonly Name?: NameString;
  readonly Description?: DescriptionString;
  readonly CreatedBefore?: typeof Schema_Number.Type;
  readonly CreatedAfter?: typeof Schema_Number.Type;
  readonly LastModifiedBefore?: typeof Schema_Number.Type;
  readonly LastModifiedAfter?: typeof Schema_Number.Type;
  readonly TargetTable?: DataQualityTargetTable;
};

export const DataQualityRulesetListDetails: Schema_Codec<DataQualityRulesetListDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DataQualityRulesetListDetails> =>
      Schema_Struct({
        Name: Schema_optionalKey(NameString),
        Description: Schema_optionalKey(DescriptionString),
        CreatedOn: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        LastModifiedOn: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        TargetTable: Schema_optionalKey(DataQualityTargetTable),
        RecommendationRunId: Schema_optionalKey(HashString),
        RuleCount: Schema_optionalKey(
          Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
        ),
      }).annotate({ identifier: "DataQualityRulesetListDetails" }),
  );

export type DataQualityRulesetListDetails = {
  readonly Name?: NameString;
  readonly Description?: DescriptionString;
  readonly CreatedOn?: typeof Schema_Number.Type;
  readonly LastModifiedOn?: typeof Schema_Number.Type;
  readonly TargetTable?: DataQualityTargetTable;
  readonly RecommendationRunId?: HashString;
  readonly RuleCount?: typeof Schema_Number.Type;
};

export const DataQualityRuleResult: Schema_Codec<DataQualityRuleResult> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DataQualityRuleResult> =>
      Schema_Struct({
        Name: Schema_optionalKey(NameString),
        Description: Schema_optionalKey(DataQualityRuleResultDescription),
        EvaluationMessage: Schema_optionalKey(DataQualityRuleResultDescription),
        Result: Schema_optionalKey(DataQualityRuleResultStatus),
        EvaluatedMetrics: Schema_optionalKey(EvaluatedMetricsMap),
        EvaluatedRule: Schema_optionalKey(DataQualityRuleResultDescription),
        RuleMetrics: Schema_optionalKey(RuleMetricsMap),
        Labels: Schema_optionalKey(Labels),
      }).annotate({ identifier: "DataQualityRuleResult" }),
  );

export type DataQualityRuleResult = {
  readonly Name?: NameString;
  readonly Description?: DataQualityRuleResultDescription;
  readonly EvaluationMessage?: DataQualityRuleResultDescription;
  readonly Result?: DataQualityRuleResultStatus;
  readonly EvaluatedMetrics?: EvaluatedMetricsMap;
  readonly EvaluatedRule?: DataQualityRuleResultDescription;
  readonly RuleMetrics?: RuleMetricsMap;
  readonly Labels?: Labels;
};

export const TaskRunProperties: Schema_Codec<TaskRunProperties> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TaskRunProperties> =>
      Schema_Struct({
        TaskType: Schema_optionalKey(TaskType),
        ImportLabelsTaskRunProperties: Schema_optionalKey(
          ImportLabelsTaskRunProperties,
        ),
        ExportLabelsTaskRunProperties: Schema_optionalKey(
          ExportLabelsTaskRunProperties,
        ),
        LabelingSetGenerationTaskRunProperties: Schema_optionalKey(
          LabelingSetGenerationTaskRunProperties,
        ),
        FindMatchesTaskRunProperties: Schema_optionalKey(
          FindMatchesTaskRunProperties,
        ),
      }).annotate({ identifier: "TaskRunProperties" }),
  );

export type TaskRunProperties = {
  readonly TaskType?: TaskType;
  readonly ImportLabelsTaskRunProperties?: ImportLabelsTaskRunProperties;
  readonly ExportLabelsTaskRunProperties?: ExportLabelsTaskRunProperties;
  readonly LabelingSetGenerationTaskRunProperties?: LabelingSetGenerationTaskRunProperties;
  readonly FindMatchesTaskRunProperties?: FindMatchesTaskRunProperties;
};

export const EvaluatedDistributionsMap: Schema_Codec<EvaluatedDistributionsMap> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<EvaluatedDistributionsMap> =>
      Schema_Record(Schema_String, DistributionData)
        .annotate({ format: "password" })
        .check(
          Schema_isPropertyNames(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(255),
              schemaPattern_3,
            ),
          ).annotate({
            identifier: "EvaluatedDistributionsMap",
            expected: "an object with property names matching the schema",
          }),
        ),
  );

export type EvaluatedDistributionsMap = Readonly<
  Record<typeof Schema_String.Type, DistributionData>
>;

export const DataQualityTelemetry: Schema_Codec<DataQualityTelemetry> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DataQualityTelemetry> =>
      Schema_Struct({
        VcpuHours: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        FlagsEnabled: Schema_optionalKey(DataQualityFlagsEnabled),
        LibraryVersion: Schema_optionalKey(NameString),
        SparkVersion: Schema_optionalKey(NameString),
        HostRuntimeVersion: Schema_optionalKey(NameString),
        Engine: Schema_optionalKey(DataQualityEngine),
      }).annotate({ identifier: "DataQualityTelemetry" }),
  );

export type DataQualityTelemetry = {
  readonly VcpuHours?: typeof Schema_Number.Type;
  readonly FlagsEnabled?: DataQualityFlagsEnabled;
  readonly LibraryVersion?: NameString;
  readonly SparkVersion?: NameString;
  readonly HostRuntimeVersion?: NameString;
  readonly Engine?: DataQualityEngine;
};

export const RowLevelResultsOptions: Schema_Codec<RowLevelResultsOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RowLevelResultsOptions> =>
      Schema_Struct({
        MaxRowsToWrite: Schema_optionalKey(
          Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
        ),
        ResultType: Schema_optionalKey(ResultTypeEnum),
        CatalogTableConfig: Schema_optionalKey(CatalogTableConfigOptions),
      }).annotate({ identifier: "RowLevelResultsOptions" }),
  );

export type RowLevelResultsOptions = {
  readonly MaxRowsToWrite?: typeof Schema_Number.Type;
  readonly ResultType?: ResultTypeEnum;
  readonly CatalogTableConfig?: CatalogTableConfigOptions;
};

export const DataQualityRuleResultsOptions: Schema_Codec<DataQualityRuleResultsOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DataQualityRuleResultsOptions> =>
      Schema_Struct({
        WriteDataQualityRuleResultsEnabled: Schema_optionalKey(Schema_Boolean),
        CatalogTableConfig: Schema_optionalKey(CatalogTableConfigOptions),
      }).annotate({ identifier: "DataQualityRuleResultsOptions" }),
  );

export type DataQualityRuleResultsOptions = {
  readonly WriteDataQualityRuleResultsEnabled?: typeof Schema_Boolean.Type;
  readonly CatalogTableConfig?: CatalogTableConfigOptions;
};

export const ObservationResultsOptions: Schema_Codec<ObservationResultsOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ObservationResultsOptions> =>
      Schema_Struct({
        WriteObservationResultsEnabled: Schema_optionalKey(Schema_Boolean),
        CatalogTableConfig: Schema_optionalKey(CatalogTableConfigOptions),
      }).annotate({ identifier: "ObservationResultsOptions" }),
  );

export type ObservationResultsOptions = {
  readonly WriteObservationResultsEnabled?: typeof Schema_Boolean.Type;
  readonly CatalogTableConfig?: CatalogTableConfigOptions;
};

export const DistributionResultsOptions: Schema_Codec<DistributionResultsOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DistributionResultsOptions> =>
      Schema_Struct({
        WriteDistributionResultsEnabled: Schema_optionalKey(Schema_Boolean),
        CatalogTableConfig: Schema_optionalKey(CatalogTableConfigOptions),
      }).annotate({ identifier: "DistributionResultsOptions" }),
  );

export type DistributionResultsOptions = {
  readonly WriteDistributionResultsEnabled?: typeof Schema_Boolean.Type;
  readonly CatalogTableConfig?: CatalogTableConfigOptions;
};

export const FindMatchesMetrics: Schema_Codec<FindMatchesMetrics> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FindMatchesMetrics> =>
      Schema_Struct({
        AreaUnderPRCurve: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(1).annotate({
              expected: "a value less than or equal to 1",
            }),
          ),
        ),
        Precision: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(1).annotate({
              expected: "a value less than or equal to 1",
            }),
          ),
        ),
        Recall: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(1).annotate({
              expected: "a value less than or equal to 1",
            }),
          ),
        ),
        F1: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(1).annotate({
              expected: "a value less than or equal to 1",
            }),
          ),
        ),
        ConfusionMatrix: Schema_optionalKey(ConfusionMatrix),
        ColumnImportances: Schema_optionalKey(
          Schema_Array(ColumnImportance).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(100),
          ),
        ),
      }).annotate({ identifier: "FindMatchesMetrics" }),
  );

export type FindMatchesMetrics = {
  readonly AreaUnderPRCurve?: typeof Schema_Number.Type;
  readonly Precision?: typeof Schema_Number.Type;
  readonly Recall?: typeof Schema_Number.Type;
  readonly F1?: typeof Schema_Number.Type;
  readonly ConfusionMatrix?: ConfusionMatrix;
  readonly ColumnImportances?: ReadonlyArray<ColumnImportance>;
};

export const JobRun: Schema_Codec<JobRun> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<JobRun> =>
    Schema_Struct({
      Id: Schema_optionalKey(IdString),
      Attempt: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
        ),
      ),
      PreviousRunId: Schema_optionalKey(IdString),
      TriggerName: Schema_optionalKey(NameString),
      JobName: Schema_optionalKey(NameString),
      JobMode: Schema_optionalKey(JobMode),
      JobRunQueuingEnabled: Schema_optionalKey(Schema_Boolean),
      StartedOn: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedOn: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CompletedOn: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      JobRunState: Schema_optionalKey(JobRunState),
      Arguments: Schema_optionalKey(GenericMap),
      ErrorMessage: Schema_optionalKey(Schema_String),
      PredecessorRuns: Schema_optionalKey(Schema_Array(Predecessor)),
      AllocatedCapacity: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
        ),
      ),
      ExecutionTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
        ),
      ),
      Timeout: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      MaxCapacity: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      WorkerType: Schema_optionalKey(WorkerType),
      NumberOfWorkers: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      SecurityConfiguration: Schema_optionalKey(NameString),
      LogGroupName: Schema_optionalKey(Schema_String),
      NotificationProperty: Schema_optionalKey(NotificationProperty),
      GlueVersion: Schema_optionalKey(GlueVersionString),
      DPUSeconds: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      ExecutionClass: Schema_optionalKey(ExecutionClass),
      MaintenanceWindow: Schema_optionalKey(MaintenanceWindow),
      ProfileName: Schema_optionalKey(NameString),
      StateDetail: Schema_optionalKey(OrchestrationMessageString),
      ExecutionRoleSessionPolicy: Schema_optionalKey(
        OrchestrationPolicyJsonString,
      ),
    }).annotate({ identifier: "JobRun" }),
);

export type JobRun = {
  readonly Id?: IdString;
  readonly Attempt?: typeof Schema_Number.Type;
  readonly PreviousRunId?: IdString;
  readonly TriggerName?: NameString;
  readonly JobName?: NameString;
  readonly JobMode?: JobMode;
  readonly JobRunQueuingEnabled?: typeof Schema_Boolean.Type;
  readonly StartedOn?: typeof Schema_Number.Type;
  readonly LastModifiedOn?: typeof Schema_Number.Type;
  readonly CompletedOn?: typeof Schema_Number.Type;
  readonly JobRunState?: JobRunState;
  readonly Arguments?: GenericMap;
  readonly ErrorMessage?: typeof Schema_String.Type;
  readonly PredecessorRuns?: ReadonlyArray<Predecessor>;
  readonly AllocatedCapacity?: typeof Schema_Number.Type;
  readonly ExecutionTime?: typeof Schema_Number.Type;
  readonly Timeout?: typeof Schema_Number.Type;
  readonly MaxCapacity?: typeof Schema_Number.Type;
  readonly WorkerType?: WorkerType;
  readonly NumberOfWorkers?: typeof Schema_Number.Type;
  readonly SecurityConfiguration?: NameString;
  readonly LogGroupName?: typeof Schema_String.Type;
  readonly NotificationProperty?: NotificationProperty;
  readonly GlueVersion?: GlueVersionString;
  readonly DPUSeconds?: typeof Schema_Number.Type;
  readonly ExecutionClass?: ExecutionClass;
  readonly MaintenanceWindow?: MaintenanceWindow;
  readonly ProfileName?: NameString;
  readonly StateDetail?: OrchestrationMessageString;
  readonly ExecutionRoleSessionPolicy?: OrchestrationPolicyJsonString;
};

export const PartitionError: Schema_Codec<PartitionError> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<PartitionError> =>
      Schema_Struct({
        PartitionValues: Schema_optionalKey(Schema_Array(ValueString)),
        ErrorDetail: Schema_optionalKey(ErrorDetail),
      }).annotate({ identifier: "PartitionError" }),
  );

export type PartitionError = {
  readonly PartitionValues?: ReadonlyArray<ValueString>;
  readonly ErrorDetail?: ErrorDetail;
};

export const ErrorByName: Schema_Codec<ErrorByName> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ErrorByName> =>
      Schema_Record(Schema_String, ErrorDetail).check(
        Schema_isPropertyNames(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_3,
          ),
        ).annotate({
          identifier: "ErrorByName",
          expected: "an object with property names matching the schema",
        }),
      ),
  );

export type ErrorByName = Readonly<
  Record<typeof Schema_String.Type, ErrorDetail>
>;

export const TableError: Schema_Codec<TableError> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TableError> =>
      Schema_Struct({
        TableName: Schema_optionalKey(NameString),
        ErrorDetail: Schema_optionalKey(ErrorDetail),
      }).annotate({ identifier: "TableError" }),
  );

export type TableError = {
  readonly TableName?: NameString;
  readonly ErrorDetail?: ErrorDetail;
};

export const TableVersionError: Schema_Codec<TableVersionError> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TableVersionError> =>
      Schema_Struct({
        TableName: Schema_optionalKey(NameString),
        VersionId: Schema_optionalKey(VersionString),
        ErrorDetail: Schema_optionalKey(ErrorDetail),
      }).annotate({ identifier: "TableVersionError" }),
  );

export type TableVersionError = {
  readonly TableName?: NameString;
  readonly VersionId?: VersionString;
  readonly ErrorDetail?: ErrorDetail;
};

export const BatchGetTableOptimizerError: Schema_Codec<BatchGetTableOptimizerError> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<BatchGetTableOptimizerError> =>
      Schema_Struct({
        error: Schema_optionalKey(ErrorDetail),
        catalogId: Schema_optionalKey(CatalogIdString),
        databaseName: Schema_optionalKey(DatabaseNameString),
        tableName: Schema_optionalKey(TableNameString),
        type: Schema_optionalKey(TableOptimizerType),
      }).annotate({ identifier: "BatchGetTableOptimizerError" }),
  );

export type BatchGetTableOptimizerError = {
  readonly error?: ErrorDetail;
  readonly catalogId?: CatalogIdString;
  readonly databaseName?: DatabaseNameString;
  readonly tableName?: TableNameString;
  readonly type?: TableOptimizerType;
};

export const BatchStopJobRunError: Schema_Codec<BatchStopJobRunError> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<BatchStopJobRunError> =>
      Schema_Struct({
        JobName: Schema_optionalKey(NameString),
        JobRunId: Schema_optionalKey(IdString),
        ErrorDetail: Schema_optionalKey(ErrorDetail),
      }).annotate({ identifier: "BatchStopJobRunError" }),
  );

export type BatchStopJobRunError = {
  readonly JobName?: NameString;
  readonly JobRunId?: IdString;
  readonly ErrorDetail?: ErrorDetail;
};

export const BatchUpdatePartitionFailureEntry: Schema_Codec<BatchUpdatePartitionFailureEntry> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<BatchUpdatePartitionFailureEntry> =>
      Schema_Struct({
        PartitionValueList: Schema_optionalKey(
          Schema_Array(ValueString).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(100),
          ),
        ),
        ErrorDetail: Schema_optionalKey(ErrorDetail),
      }).annotate({ identifier: "BatchUpdatePartitionFailureEntry" }),
  );

export type BatchUpdatePartitionFailureEntry = {
  readonly PartitionValueList?: ReadonlyArray<ValueString>;
  readonly ErrorDetail?: ErrorDetail;
};

export const ColumnError: Schema_Codec<ColumnError> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ColumnError> =>
      Schema_Struct({
        ColumnName: Schema_optionalKey(NameString),
        Error: Schema_optionalKey(ErrorDetail),
      }).annotate({ identifier: "ColumnError" }),
  );

export type ColumnError = {
  readonly ColumnName?: NameString;
  readonly Error?: ErrorDetail;
};

export const ViewValidation: Schema_Codec<ViewValidation> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ViewValidation> =>
      Schema_Struct({
        Dialect: Schema_optionalKey(ViewDialect),
        DialectVersion: Schema_optionalKey(ViewDialectVersionString),
        ViewValidationText: Schema_optionalKey(ViewTextString),
        UpdateTime: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        State: Schema_optionalKey(ResourceState),
        Error: Schema_optionalKey(ErrorDetail),
      }).annotate({ identifier: "ViewValidation" }),
  );

export type ViewValidation = {
  readonly Dialect?: ViewDialect;
  readonly DialectVersion?: ViewDialectVersionString;
  readonly ViewValidationText?: ViewTextString;
  readonly UpdateTime?: typeof Schema_Number.Type;
  readonly State?: ResourceState;
  readonly Error?: ErrorDetail;
};

export const GlueTable: Schema_Codec<GlueTable> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<GlueTable> =>
      Schema_Struct({
        DatabaseName: NameString,
        TableName: NameString,
        CatalogId: Schema_optionalKey(NameString),
        ConnectionName: Schema_optionalKey(NameString),
        AdditionalOptions: Schema_optionalKey(GlueTableAdditionalOptions),
      }).annotate({ identifier: "GlueTable" }),
  );

export type GlueTable = {
  readonly DatabaseName: NameString;
  readonly TableName: NameString;
  readonly CatalogId?: NameString;
  readonly ConnectionName?: NameString;
  readonly AdditionalOptions?: GlueTableAdditionalOptions;
};

export const DataQualityGlueTable: Schema_Codec<DataQualityGlueTable> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DataQualityGlueTable> =>
      Schema_Struct({
        DatabaseName: NameString,
        TableName: NameString,
        CatalogId: Schema_optionalKey(NameString),
        ConnectionName: Schema_optionalKey(NameString),
        AdditionalOptions: Schema_optionalKey(GlueTableAdditionalOptions),
        PreProcessingQuery: Schema_optionalKey(PreProcessingQueryString),
      }).annotate({ identifier: "DataQualityGlueTable" }),
  );

export type DataQualityGlueTable = {
  readonly DatabaseName: NameString;
  readonly TableName: NameString;
  readonly CatalogId?: NameString;
  readonly ConnectionName?: NameString;
  readonly AdditionalOptions?: GlueTableAdditionalOptions;
  readonly PreProcessingQuery?: PreProcessingQueryString;
};

export const TargetTableConfig: Schema_Codec<TargetTableConfig> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TargetTableConfig> =>
      Schema_Struct({
        UnnestSpec: Schema_optionalKey(UnnestSpec),
        PartitionSpec: Schema_optionalKey(Schema_Array(IntegrationPartition)),
        TargetTableName: Schema_optionalKey(String128),
        IntegrationArn: Schema_optionalKey(String128),
      }).annotate({ identifier: "TargetTableConfig" }),
  );

export type TargetTableConfig = {
  readonly UnnestSpec?: UnnestSpec;
  readonly PartitionSpec?: ReadonlyArray<IntegrationPartition>;
  readonly TargetTableName?: String128;
  readonly IntegrationArn?: String128;
};

export const IntegrationResourceProperty: Schema_Codec<IntegrationResourceProperty> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<IntegrationResourceProperty> =>
      Schema_Struct({
        ResourceArn: String512,
        ResourcePropertyArn: Schema_optionalKey(String512),
        SourceProcessingProperties: Schema_optionalKey(
          SourceProcessingProperties,
        ),
        TargetProcessingProperties: Schema_optionalKey(
          TargetProcessingProperties,
        ),
      }).annotate({ identifier: "IntegrationResourceProperty" }),
  );

export type IntegrationResourceProperty = {
  readonly ResourceArn: String512;
  readonly ResourcePropertyArn?: String512;
  readonly SourceProcessingProperties?: SourceProcessingProperties;
  readonly TargetProcessingProperties?: TargetProcessingProperties;
};

export const SchemaReference: Schema_Codec<SchemaReference> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SchemaReference> =>
      Schema_Struct({
        SchemaId: Schema_optionalKey(SchemaId),
        SchemaVersionId: Schema_optionalKey(SchemaVersionIdString),
        SchemaVersionNumber: Schema_optionalKey(
          Schema_Number.annotate({ format: "int64" }).check(
            Schema_isInt(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(100000).annotate({
              expected: "a value less than or equal to 100000",
            }),
          ),
        ),
      }).annotate({ identifier: "SchemaReference" }),
  );

export type SchemaReference = {
  readonly SchemaId?: SchemaId;
  readonly SchemaVersionId?: SchemaVersionIdString;
  readonly SchemaVersionNumber?: typeof Schema_Number.Type;
};

export const BackfillError: Schema_Codec<BackfillError> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<BackfillError> =>
      Schema_Struct({
        Code: Schema_optionalKey(BackfillErrorCode),
        Partitions: Schema_optionalKey(Schema_Array(PartitionValueList)),
      }).annotate({ identifier: "BackfillError" }),
  );

export type BackfillError = {
  readonly Code?: BackfillErrorCode;
  readonly Partitions?: ReadonlyArray<PartitionValueList>;
};

export const AssetFormMap: Schema_Codec<AssetFormMap> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AssetFormMap> =>
      Schema_Record(Schema_String, AssetFormEntry).check(
        Schema_isPropertyNames(Schema_String).annotate({
          identifier: "AssetFormMap",
          expected: "an object with property names matching the schema",
        }),
      ),
  );

export type AssetFormMap = Readonly<
  Record<typeof Schema_String.Type, AssetFormEntry>
>;

export const IterableFormMap: Schema_Codec<IterableFormMap> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<IterableFormMap> =>
      Schema_Record(Schema_String, IterableFormEntry).check(
        Schema_isPropertyNames(Schema_String).annotate({
          identifier: "IterableFormMap",
          expected: "an object with property names matching the schema",
        }),
      ),
  );

export type IterableFormMap = Readonly<
  Record<typeof Schema_String.Type, IterableFormEntry>
>;

export const AssetTypeFormsMap: Schema_Codec<AssetTypeFormsMap> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AssetTypeFormsMap> =>
      Schema_Record(Schema_String, AssetTypeFormReference).check(
        Schema_isMinProperties(1).annotate({
          expected: "a value with at least 1 entry",
        }),
        Schema_isMaxProperties(100).annotate({
          expected: "a value with at most 100 entries",
        }),
        Schema_isPropertyNames(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_23,
          ),
        ).annotate({
          identifier: "AssetTypeFormsMap",
          expected: "an object with property names matching the schema",
        }),
      ),
  );

export type AssetTypeFormsMap = Readonly<
  Record<typeof Schema_String.Type, AssetTypeFormReference>
>;

export const StatisticAnnotation: Schema_Codec<StatisticAnnotation> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<StatisticAnnotation> =>
      Schema_Struct({
        ProfileId: Schema_optionalKey(HashString),
        StatisticId: Schema_optionalKey(HashString),
        StatisticRecordedOn: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        InclusionAnnotation: Schema_optionalKey(TimestampedInclusionAnnotation),
      }).annotate({ identifier: "StatisticAnnotation" }),
  );

export type StatisticAnnotation = {
  readonly ProfileId?: HashString;
  readonly StatisticId?: HashString;
  readonly StatisticRecordedOn?: typeof Schema_Number.Type;
  readonly InclusionAnnotation?: TimestampedInclusionAnnotation;
};

export const StatisticSummary: Schema_Codec<StatisticSummary> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<StatisticSummary> =>
      Schema_Struct({
        StatisticId: Schema_optionalKey(HashString),
        ProfileId: Schema_optionalKey(HashString),
        RunIdentifier: Schema_optionalKey(RunIdentifier),
        StatisticName: Schema_optionalKey(StatisticNameString),
        DoubleValue: Schema_optionalKey(
          Schema_Number.annotate({ format: "double", default: 0 }).check(
            Schema_isFinite(),
          ),
        ),
        DistributionValue: Schema_optionalKey(DistributionData),
        EvaluationLevel: Schema_optionalKey(StatisticEvaluationLevel),
        ColumnsReferenced: Schema_optionalKey(Schema_Array(NameString)),
        ReferencedDatasets: Schema_optionalKey(Schema_Array(NameString)),
        StatisticProperties: Schema_optionalKey(StatisticPropertiesMap),
        RecordedOn: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        InclusionAnnotation: Schema_optionalKey(TimestampedInclusionAnnotation),
      }).annotate({ identifier: "StatisticSummary" }),
  );

export type StatisticSummary = {
  readonly StatisticId?: HashString;
  readonly ProfileId?: HashString;
  readonly RunIdentifier?: RunIdentifier;
  readonly StatisticName?: StatisticNameString;
  readonly DoubleValue?: typeof Schema_Number.Type;
  readonly DistributionValue?: DistributionData;
  readonly EvaluationLevel?: StatisticEvaluationLevel;
  readonly ColumnsReferenced?: ReadonlyArray<NameString>;
  readonly ReferencedDatasets?: ReadonlyArray<NameString>;
  readonly StatisticProperties?: StatisticPropertiesMap;
  readonly RecordedOn?: typeof Schema_Number.Type;
  readonly InclusionAnnotation?: TimestampedInclusionAnnotation;
};

export const MetadataInfo: Schema_Codec<MetadataInfo> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<MetadataInfo> =>
      Schema_Struct({
        MetadataValue: Schema_optionalKey(MetadataValueString),
        CreatedTime: Schema_optionalKey(Schema_String),
        OtherMetadataValueList: Schema_optionalKey(
          Schema_Array(OtherMetadataValueListItem),
        ),
      }).annotate({ identifier: "MetadataInfo" }),
  );

export type MetadataInfo = {
  readonly MetadataValue?: MetadataValueString;
  readonly CreatedTime?: typeof Schema_String.Type;
  readonly OtherMetadataValueList?: ReadonlyArray<OtherMetadataValueListItem>;
};

export const Blueprint: Schema_Codec<Blueprint> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<Blueprint> =>
      Schema_Struct({
        Name: Schema_optionalKey(OrchestrationNameString),
        Description: Schema_optionalKey(Generic512CharString),
        CreatedOn: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        LastModifiedOn: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        ParameterSpec: Schema_optionalKey(BlueprintParameterSpec),
        BlueprintLocation: Schema_optionalKey(Schema_String),
        BlueprintServiceLocation: Schema_optionalKey(Schema_String),
        Status: Schema_optionalKey(BlueprintStatus),
        ErrorMessage: Schema_optionalKey(Schema_String),
        LastActiveDefinition: Schema_optionalKey(LastActiveDefinition),
      }).annotate({ identifier: "Blueprint" }),
  );

export type Blueprint = {
  readonly Name?: OrchestrationNameString;
  readonly Description?: Generic512CharString;
  readonly CreatedOn?: typeof Schema_Number.Type;
  readonly LastModifiedOn?: typeof Schema_Number.Type;
  readonly ParameterSpec?: BlueprintParameterSpec;
  readonly BlueprintLocation?: typeof Schema_String.Type;
  readonly BlueprintServiceLocation?: typeof Schema_String.Type;
  readonly Status?: BlueprintStatus;
  readonly ErrorMessage?: typeof Schema_String.Type;
  readonly LastActiveDefinition?: LastActiveDefinition;
};

export const TransformParameters: Schema_Codec<TransformParameters> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TransformParameters> =>
      Schema_Struct({
        TransformType: TransformType,
        FindMatchesParameters: Schema_optionalKey(FindMatchesParameters),
      }).annotate({ identifier: "TransformParameters" }),
  );

export type TransformParameters = {
  readonly TransformType: TransformType;
  readonly FindMatchesParameters?: FindMatchesParameters;
};

export const IcebergPartitionSpec: Schema_Codec<IcebergPartitionSpec> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<IcebergPartitionSpec> =>
      Schema_Struct({
        Fields: Schema_Array(IcebergPartitionField),
        SpecId: Schema_optionalKey(
          Schema_Number.annotate({ format: "int32", default: 0 }).check(
            Schema_isInt(),
          ),
        ),
      }).annotate({ identifier: "IcebergPartitionSpec" }),
  );

export type IcebergPartitionSpec = {
  readonly Fields: ReadonlyArray<IcebergPartitionField>;
  readonly SpecId?: typeof Schema_Number.Type;
};

export const Classifier: Schema_Codec<Classifier> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<Classifier> =>
      Schema_Struct({
        GrokClassifier: Schema_optionalKey(GrokClassifier),
        XMLClassifier: Schema_optionalKey(XMLClassifier),
        JsonClassifier: Schema_optionalKey(JsonClassifier),
        CsvClassifier: Schema_optionalKey(CsvClassifier),
      }).annotate({ identifier: "Classifier" }),
  );

export type Classifier = {
  readonly GrokClassifier?: GrokClassifier;
  readonly XMLClassifier?: XMLClassifier;
  readonly JsonClassifier?: JsonClassifier;
  readonly CsvClassifier?: CsvClassifier;
};

export const InboundIntegration: Schema_Codec<InboundIntegration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<InboundIntegration> =>
      Schema_Struct({
        SourceArn: String512,
        TargetArn: String512,
        IntegrationArn: String128,
        Status: IntegrationStatus,
        CreateTime: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
        IntegrationConfig: Schema_optionalKey(IntegrationConfig),
        Errors: Schema_optionalKey(Schema_Array(IntegrationError)),
      }).annotate({ identifier: "InboundIntegration" }),
  );

export type InboundIntegration = {
  readonly SourceArn: String512;
  readonly TargetArn: String512;
  readonly IntegrationArn: String128;
  readonly Status: IntegrationStatus;
  readonly CreateTime: typeof Schema_Number.Type;
  readonly IntegrationConfig?: IntegrationConfig;
  readonly Errors?: ReadonlyArray<IntegrationError>;
};

export const Integration: Schema_Codec<Integration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<Integration> =>
      Schema_Struct({
        SourceArn: String512,
        TargetArn: String512,
        Description: Schema_optionalKey(IntegrationDescription),
        IntegrationName: String128,
        IntegrationArn: String128,
        KmsKeyId: Schema_optionalKey(String2048),
        AdditionalEncryptionContext: Schema_optionalKey(
          IntegrationAdditionalEncryptionContextMap,
        ),
        Tags: Schema_optionalKey(Schema_Array(Tag)),
        Status: IntegrationStatus,
        CreateTime: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
        IntegrationConfig: Schema_optionalKey(IntegrationConfig),
        Errors: Schema_optionalKey(Schema_Array(IntegrationError)),
        DataFilter: Schema_optionalKey(String2048),
      }).annotate({ identifier: "Integration" }),
  );

export type Integration = {
  readonly SourceArn: String512;
  readonly TargetArn: String512;
  readonly Description?: IntegrationDescription;
  readonly IntegrationName: String128;
  readonly IntegrationArn: String128;
  readonly KmsKeyId?: String2048;
  readonly AdditionalEncryptionContext?: IntegrationAdditionalEncryptionContextMap;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly Status: IntegrationStatus;
  readonly CreateTime: typeof Schema_Number.Type;
  readonly IntegrationConfig?: IntegrationConfig;
  readonly Errors?: ReadonlyArray<IntegrationError>;
  readonly DataFilter?: String2048;
};

export const Session: Schema_Codec<Session> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<Session> =>
    Schema_Struct({
      Id: Schema_optionalKey(NameString),
      CreatedOn: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Status: Schema_optionalKey(SessionStatus),
      ErrorMessage: Schema_optionalKey(DescriptionString),
      Description: Schema_optionalKey(DescriptionString),
      Role: Schema_optionalKey(OrchestrationRoleArn),
      Command: Schema_optionalKey(SessionCommand),
      DefaultArguments: Schema_optionalKey(OrchestrationArgumentsMap),
      Connections: Schema_optionalKey(ConnectionsList),
      Progress: Schema_optionalKey(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
      MaxCapacity: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      SecurityConfiguration: Schema_optionalKey(NameString),
      GlueVersion: Schema_optionalKey(GlueVersionString),
      NumberOfWorkers: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      WorkerType: Schema_optionalKey(WorkerType),
      CompletedOn: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      ExecutionTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      DPUSeconds: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      IdleTimeout: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      ProfileName: Schema_optionalKey(NameString),
      SessionType: Schema_optionalKey(SessionType),
    }).annotate({ identifier: "Session" }),
);

export type Session = {
  readonly Id?: NameString;
  readonly CreatedOn?: typeof Schema_Number.Type;
  readonly Status?: SessionStatus;
  readonly ErrorMessage?: DescriptionString;
  readonly Description?: DescriptionString;
  readonly Role?: OrchestrationRoleArn;
  readonly Command?: SessionCommand;
  readonly DefaultArguments?: OrchestrationArgumentsMap;
  readonly Connections?: ConnectionsList;
  readonly Progress?: typeof Schema_Number.Type;
  readonly MaxCapacity?: typeof Schema_Number.Type;
  readonly SecurityConfiguration?: NameString;
  readonly GlueVersion?: GlueVersionString;
  readonly NumberOfWorkers?: typeof Schema_Number.Type;
  readonly WorkerType?: WorkerType;
  readonly CompletedOn?: typeof Schema_Number.Type;
  readonly ExecutionTime?: typeof Schema_Number.Type;
  readonly DPUSeconds?: typeof Schema_Number.Type;
  readonly IdleTimeout?: typeof Schema_Number.Type;
  readonly ProfileName?: NameString;
  readonly SessionType?: SessionType;
};

export const TransformFilterCriteria: Schema_Codec<TransformFilterCriteria> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TransformFilterCriteria> =>
      Schema_Struct({
        Name: Schema_optionalKey(NameString),
        TransformType: Schema_optionalKey(TransformType),
        Status: Schema_optionalKey(TransformStatusType),
        GlueVersion: Schema_optionalKey(GlueVersionString),
        CreatedBefore: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        CreatedAfter: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        LastModifiedBefore: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        LastModifiedAfter: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        Schema: Schema_optionalKey(
          Schema_Array(SchemaColumn).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(100),
          ),
        ),
      }).annotate({ identifier: "TransformFilterCriteria" }),
  );

export type TransformFilterCriteria = {
  readonly Name?: NameString;
  readonly TransformType?: TransformType;
  readonly Status?: TransformStatusType;
  readonly GlueVersion?: GlueVersionString;
  readonly CreatedBefore?: typeof Schema_Number.Type;
  readonly CreatedAfter?: typeof Schema_Number.Type;
  readonly LastModifiedBefore?: typeof Schema_Number.Type;
  readonly LastModifiedAfter?: typeof Schema_Number.Type;
  readonly Schema?: ReadonlyArray<SchemaColumn>;
};

export const ConnectionTypeBrief: Schema_Codec<ConnectionTypeBrief> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ConnectionTypeBrief> =>
      Schema_Struct({
        ConnectionType: Schema_optionalKey(ConnectionType),
        DisplayName: Schema_optionalKey(DisplayName),
        Vendor: Schema_optionalKey(Vendor),
        Description: Schema_optionalKey(Description),
        Categories: Schema_optionalKey(Schema_Array(Schema_String)),
        Capabilities: Schema_optionalKey(Capabilities),
        LogoUrl: Schema_optionalKey(Schema_String),
        ConnectionTypeVariants: Schema_optionalKey(
          Schema_Array(ConnectionTypeVariant),
        ),
      }).annotate({ identifier: "ConnectionTypeBrief" }),
  );

export type ConnectionTypeBrief = {
  readonly ConnectionType?: ConnectionType;
  readonly DisplayName?: DisplayName;
  readonly Vendor?: Vendor;
  readonly Description?: Description;
  readonly Categories?: ReadonlyArray<typeof Schema_String.Type>;
  readonly Capabilities?: Capabilities;
  readonly LogoUrl?: typeof Schema_String.Type;
  readonly ConnectionTypeVariants?: ReadonlyArray<ConnectionTypeVariant>;
};

export const CompactionConfiguration: Schema_Codec<CompactionConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CompactionConfiguration> =>
      Schema_Struct({
        icebergConfiguration: Schema_optionalKey(
          IcebergCompactionConfiguration,
        ),
      }).annotate({ identifier: "CompactionConfiguration" }),
  );

export type CompactionConfiguration = {
  readonly icebergConfiguration?: IcebergCompactionConfiguration;
};

export const Column: Schema_Codec<Column> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<Column> =>
    Schema_Struct({
      Name: NameString,
      Type: Schema_optionalKey(ColumnTypeString),
      Comment: Schema_optionalKey(CommentString),
      Parameters: Schema_optionalKey(ParametersMap),
    }).annotate({ identifier: "Column" }),
);

export type Column = {
  readonly Name: NameString;
  readonly Type?: ColumnTypeString;
  readonly Comment?: CommentString;
  readonly Parameters?: ParametersMap;
};

export const SerDeInfo: Schema_Codec<SerDeInfo> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SerDeInfo> =>
      Schema_Struct({
        Name: Schema_optionalKey(NameString),
        SerializationLibrary: Schema_optionalKey(NameString),
        Parameters: Schema_optionalKey(ParametersMap),
      }).annotate({ identifier: "SerDeInfo" }),
  );

export type SerDeInfo = {
  readonly Name?: NameString;
  readonly SerializationLibrary?: NameString;
  readonly Parameters?: ParametersMap;
};

export const IcebergOptimizationProperties: Schema_Codec<IcebergOptimizationProperties> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<IcebergOptimizationProperties> =>
      Schema_Struct({
        RoleArn: Schema_optionalKey(IAMRoleArn),
        Compaction: Schema_optionalKey(ParametersMap),
        Retention: Schema_optionalKey(ParametersMap),
        OrphanFileDeletion: Schema_optionalKey(ParametersMap),
      }).annotate({ identifier: "IcebergOptimizationProperties" }),
  );

export type IcebergOptimizationProperties = {
  readonly RoleArn?: IAMRoleArn;
  readonly Compaction?: ParametersMap;
  readonly Retention?: ParametersMap;
  readonly OrphanFileDeletion?: ParametersMap;
};

export const IcebergOptimizationPropertiesOutput: Schema_Codec<IcebergOptimizationPropertiesOutput> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<IcebergOptimizationPropertiesOutput> =>
      Schema_Struct({
        RoleArn: Schema_optionalKey(IAMRoleArn),
        Compaction: Schema_optionalKey(ParametersMap),
        Retention: Schema_optionalKey(ParametersMap),
        OrphanFileDeletion: Schema_optionalKey(ParametersMap),
        LastUpdatedTime: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      }).annotate({ identifier: "IcebergOptimizationPropertiesOutput" }),
  );

export type IcebergOptimizationPropertiesOutput = {
  readonly RoleArn?: IAMRoleArn;
  readonly Compaction?: ParametersMap;
  readonly Retention?: ParametersMap;
  readonly OrphanFileDeletion?: ParametersMap;
  readonly LastUpdatedTime?: typeof Schema_Number.Type;
};

export const QuerySessionContext: Schema_Codec<QuerySessionContext> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<QuerySessionContext> =>
      Schema_Struct({
        QueryId: Schema_optionalKey(HashString),
        QueryStartTime: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        ClusterId: Schema_optionalKey(Schema_String),
        QueryAuthorizationId: Schema_optionalKey(HashString),
        AdditionalContext: Schema_optionalKey(AdditionalContextMap),
      }).annotate({ identifier: "QuerySessionContext" }),
  );

export type QuerySessionContext = {
  readonly QueryId?: HashString;
  readonly QueryStartTime?: typeof Schema_Number.Type;
  readonly ClusterId?: typeof Schema_String.Type;
  readonly QueryAuthorizationId?: HashString;
  readonly AdditionalContext?: AdditionalContextMap;
};

export const CrawlerTargets: Schema_Codec<CrawlerTargets> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CrawlerTargets> =>
      Schema_Struct({
        S3Targets: Schema_optionalKey(Schema_Array(S3Target)),
        JdbcTargets: Schema_optionalKey(Schema_Array(JdbcTarget)),
        MongoDBTargets: Schema_optionalKey(Schema_Array(MongoDBTarget)),
        DynamoDBTargets: Schema_optionalKey(Schema_Array(DynamoDBTarget)),
        CatalogTargets: Schema_optionalKey(Schema_Array(CatalogTarget)),
        DeltaTargets: Schema_optionalKey(Schema_Array(DeltaTarget)),
        IcebergTargets: Schema_optionalKey(Schema_Array(IcebergTarget)),
        HudiTargets: Schema_optionalKey(Schema_Array(HudiTarget)),
      }).annotate({ identifier: "CrawlerTargets" }),
  );

export type CrawlerTargets = {
  readonly S3Targets?: ReadonlyArray<S3Target>;
  readonly JdbcTargets?: ReadonlyArray<JdbcTarget>;
  readonly MongoDBTargets?: ReadonlyArray<MongoDBTarget>;
  readonly DynamoDBTargets?: ReadonlyArray<DynamoDBTarget>;
  readonly CatalogTargets?: ReadonlyArray<CatalogTarget>;
  readonly DeltaTargets?: ReadonlyArray<DeltaTarget>;
  readonly IcebergTargets?: ReadonlyArray<IcebergTarget>;
  readonly HudiTargets?: ReadonlyArray<HudiTarget>;
};

export const TransformEncryption: Schema_Codec<TransformEncryption> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TransformEncryption> =>
      Schema_Struct({
        MlUserDataEncryption: Schema_optionalKey(MLUserDataEncryption),
        TaskRunSecurityConfigurationName: Schema_optionalKey(NameString),
      }).annotate({ identifier: "TransformEncryption" }),
  );

export type TransformEncryption = {
  readonly MlUserDataEncryption?: MLUserDataEncryption;
  readonly TaskRunSecurityConfigurationName?: NameString;
};

export const EncryptionConfiguration: Schema_Codec<EncryptionConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<EncryptionConfiguration> =>
      Schema_Struct({
        S3Encryption: Schema_optionalKey(Schema_Array(S3Encryption)),
        CloudWatchEncryption: Schema_optionalKey(CloudWatchEncryption),
        JobBookmarksEncryption: Schema_optionalKey(JobBookmarksEncryption),
        DataQualityEncryption: Schema_optionalKey(DataQualityEncryption),
      }).annotate({ identifier: "EncryptionConfiguration" }),
  );

export type EncryptionConfiguration = {
  readonly S3Encryption?: ReadonlyArray<S3Encryption>;
  readonly CloudWatchEncryption?: CloudWatchEncryption;
  readonly JobBookmarksEncryption?: JobBookmarksEncryption;
  readonly DataQualityEncryption?: DataQualityEncryption;
};

export const IcebergSchema: Schema_Codec<IcebergSchema> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<IcebergSchema> =>
      Schema_Struct({
        SchemaId: Schema_optionalKey(
          Schema_Number.annotate({ format: "int32", default: 0 }).check(
            Schema_isInt(),
          ),
        ),
        IdentifierFieldIds: Schema_optionalKey(
          Schema_Array(
            Schema_Number.annotate({ format: "int32", default: 0 }).check(
              Schema_isInt(),
            ),
          ),
        ),
        Type: Schema_optionalKey(IcebergStructTypeEnum),
        Fields: Schema_Array(IcebergStructField),
      }).annotate({ identifier: "IcebergSchema" }),
  );

export type IcebergSchema = {
  readonly SchemaId?: typeof Schema_Number.Type;
  readonly IdentifierFieldIds?: ReadonlyArray<typeof Schema_Number.Type>;
  readonly Type?: IcebergStructTypeEnum;
  readonly Fields: ReadonlyArray<IcebergStructField>;
};

export const Predicate: Schema_Codec<Predicate> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<Predicate> =>
      Schema_Struct({
        Logical: Schema_optionalKey(Logical),
        Conditions: Schema_optionalKey(
          Schema_Array(Condition).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(500),
          ),
        ),
      }).annotate({ identifier: "Predicate" }),
  );

export type Predicate = {
  readonly Logical?: Logical;
  readonly Conditions?: ReadonlyArray<Condition>;
};

export const CrawlerNodeDetails: Schema_Codec<CrawlerNodeDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CrawlerNodeDetails> =>
      Schema_Struct({
        Crawls: Schema_optionalKey(Schema_Array(Crawl)),
      }).annotate({ identifier: "CrawlerNodeDetails" }),
  );

export type CrawlerNodeDetails = {
  readonly Crawls?: ReadonlyArray<Crawl>;
};

export const UserDefinedFunctionInput: Schema_Codec<UserDefinedFunctionInput> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<UserDefinedFunctionInput> =>
      Schema_Struct({
        FunctionName: Schema_optionalKey(NameString),
        ClassName: Schema_optionalKey(NameString),
        OwnerName: Schema_optionalKey(NameString),
        FunctionType: Schema_optionalKey(FunctionType),
        OwnerType: Schema_optionalKey(PrincipalType),
        ResourceUris: Schema_optionalKey(
          Schema_Array(ResourceUri).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(1000),
          ),
        ),
      }).annotate({ identifier: "UserDefinedFunctionInput" }),
  );

export type UserDefinedFunctionInput = {
  readonly FunctionName?: NameString;
  readonly ClassName?: NameString;
  readonly OwnerName?: NameString;
  readonly FunctionType?: FunctionType;
  readonly OwnerType?: PrincipalType;
  readonly ResourceUris?: ReadonlyArray<ResourceUri>;
};

export const UserDefinedFunction: Schema_Codec<UserDefinedFunction> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<UserDefinedFunction> =>
      Schema_Struct({
        FunctionName: Schema_optionalKey(NameString),
        DatabaseName: Schema_optionalKey(NameString),
        ClassName: Schema_optionalKey(NameString),
        OwnerName: Schema_optionalKey(NameString),
        FunctionType: Schema_optionalKey(FunctionType),
        OwnerType: Schema_optionalKey(PrincipalType),
        CreateTime: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        ResourceUris: Schema_optionalKey(
          Schema_Array(ResourceUri).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(1000),
          ),
        ),
        CatalogId: Schema_optionalKey(CatalogIdString),
      }).annotate({ identifier: "UserDefinedFunction" }),
  );

export type UserDefinedFunction = {
  readonly FunctionName?: NameString;
  readonly DatabaseName?: NameString;
  readonly ClassName?: NameString;
  readonly OwnerName?: NameString;
  readonly FunctionType?: FunctionType;
  readonly OwnerType?: PrincipalType;
  readonly CreateTime?: typeof Schema_Number.Type;
  readonly ResourceUris?: ReadonlyArray<ResourceUri>;
  readonly CatalogId?: CatalogIdString;
};

export const ColumnStatisticsTaskSettings: Schema_Codec<ColumnStatisticsTaskSettings> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ColumnStatisticsTaskSettings> =>
      Schema_Struct({
        DatabaseName: Schema_optionalKey(Schema_String),
        TableName: Schema_optionalKey(Schema_String),
        Schedule: Schema_optionalKey(Schedule),
        ColumnNameList: Schema_optionalKey(Schema_Array(NameString)),
        CatalogID: Schema_optionalKey(CatalogIdString),
        Role: Schema_optionalKey(Schema_String),
        SampleSize: Schema_optionalKey(
          Schema_Number.annotate({ format: "double", default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
        SecurityConfiguration: Schema_optionalKey(CrawlerSecurityConfiguration),
        ScheduleType: Schema_optionalKey(ScheduleType),
        SettingSource: Schema_optionalKey(SettingSource),
        LastExecutionAttempt: Schema_optionalKey(ExecutionAttempt),
      }).annotate({ identifier: "ColumnStatisticsTaskSettings" }),
  );

export type ColumnStatisticsTaskSettings = {
  readonly DatabaseName?: typeof Schema_String.Type;
  readonly TableName?: typeof Schema_String.Type;
  readonly Schedule?: Schedule;
  readonly ColumnNameList?: ReadonlyArray<NameString>;
  readonly CatalogID?: CatalogIdString;
  readonly Role?: typeof Schema_String.Type;
  readonly SampleSize?: typeof Schema_Number.Type;
  readonly SecurityConfiguration?: CrawlerSecurityConfiguration;
  readonly ScheduleType?: ScheduleType;
  readonly SettingSource?: SettingSource;
  readonly LastExecutionAttempt?: ExecutionAttempt;
};

export const DataCatalogEncryptionSettings: Schema_Codec<DataCatalogEncryptionSettings> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DataCatalogEncryptionSettings> =>
      Schema_Struct({
        EncryptionAtRest: Schema_optionalKey(EncryptionAtRest),
        ConnectionPasswordEncryption: Schema_optionalKey(
          ConnectionPasswordEncryption,
        ),
      }).annotate({ identifier: "DataCatalogEncryptionSettings" }),
  );

export type DataCatalogEncryptionSettings = {
  readonly EncryptionAtRest?: EncryptionAtRest;
  readonly ConnectionPasswordEncryption?: ConnectionPasswordEncryption;
};

export const DataQualityObservation: Schema_Codec<DataQualityObservation> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DataQualityObservation> =>
      Schema_Struct({
        Description: Schema_optionalKey(DataQualityObservationDescription),
        MetricBasedObservation: Schema_optionalKey(MetricBasedObservation),
      }).annotate({ identifier: "DataQualityObservation" }),
  );

export type DataQualityObservation = {
  readonly Description?: DataQualityObservationDescription;
  readonly MetricBasedObservation?: MetricBasedObservation;
};

export const Statement: Schema_Codec<Statement> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<Statement> =>
      Schema_Struct({
        Id: Schema_optionalKey(
          Schema_Number.annotate({ format: "int32", default: 0 }).check(
            Schema_isInt(),
          ),
        ),
        Code: Schema_optionalKey(Schema_String),
        State: Schema_optionalKey(StatementState),
        Output: Schema_optionalKey(StatementOutput),
        Progress: Schema_optionalKey(
          Schema_Number.annotate({ format: "double", default: 0 }).check(
            Schema_isFinite(),
          ),
        ),
        StartedOn: Schema_optionalKey(
          Schema_Number.annotate({ format: "int64", default: 0 }).check(
            Schema_isInt(),
          ),
        ),
        CompletedOn: Schema_optionalKey(
          Schema_Number.annotate({ format: "int64", default: 0 }).check(
            Schema_isInt(),
          ),
        ),
      }).annotate({ identifier: "Statement" }),
  );

export type Statement = {
  readonly Id?: typeof Schema_Number.Type;
  readonly Code?: typeof Schema_String.Type;
  readonly State?: StatementState;
  readonly Output?: StatementOutput;
  readonly Progress?: typeof Schema_Number.Type;
  readonly StartedOn?: typeof Schema_Number.Type;
  readonly CompletedOn?: typeof Schema_Number.Type;
};

export const TableOptimizerRun: Schema_Codec<TableOptimizerRun> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TableOptimizerRun> =>
      Schema_Struct({
        eventType: Schema_optionalKey(TableOptimizerEventType),
        startTimestamp: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        endTimestamp: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        metrics: Schema_optionalKey(RunMetrics),
        error: Schema_optionalKey(Schema_String),
        compactionMetrics: Schema_optionalKey(CompactionMetrics),
        compactionStrategy: Schema_optionalKey(CompactionStrategy),
        retentionMetrics: Schema_optionalKey(RetentionMetrics),
        orphanFileDeletionMetrics: Schema_optionalKey(
          OrphanFileDeletionMetrics,
        ),
      }).annotate({ identifier: "TableOptimizerRun" }),
  );

export type TableOptimizerRun = {
  readonly eventType?: TableOptimizerEventType;
  readonly startTimestamp?: typeof Schema_Number.Type;
  readonly endTimestamp?: typeof Schema_Number.Type;
  readonly metrics?: RunMetrics;
  readonly error?: typeof Schema_String.Type;
  readonly compactionMetrics?: CompactionMetrics;
  readonly compactionStrategy?: CompactionStrategy;
  readonly retentionMetrics?: RetentionMetrics;
  readonly orphanFileDeletionMetrics?: OrphanFileDeletionMetrics;
};

export const ConnectionPropertiesConfiguration: Schema_Codec<ConnectionPropertiesConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ConnectionPropertiesConfiguration> =>
      Schema_Struct({
        Url: Schema_optionalKey(ConnectorProperty),
        AdditionalRequestParameters: Schema_optionalKey(
          Schema_Array(ConnectorProperty),
        ),
      }).annotate({ identifier: "ConnectionPropertiesConfiguration" }),
  );

export type ConnectionPropertiesConfiguration = {
  readonly Url?: ConnectorProperty;
  readonly AdditionalRequestParameters?: ReadonlyArray<ConnectorProperty>;
};

export const BasicAuthenticationProperties: Schema_Codec<BasicAuthenticationProperties> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<BasicAuthenticationProperties> =>
      Schema_Struct({
        Username: Schema_optionalKey(ConnectorProperty),
        Password: Schema_optionalKey(ConnectorProperty),
      }).annotate({ identifier: "BasicAuthenticationProperties" }),
  );

export type BasicAuthenticationProperties = {
  readonly Username?: ConnectorProperty;
  readonly Password?: ConnectorProperty;
};

export const CustomAuthenticationProperties: Schema_Codec<CustomAuthenticationProperties> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CustomAuthenticationProperties> =>
      Schema_Struct({
        AuthenticationParameters: Schema_Array(ConnectorProperty),
      }).annotate({ identifier: "CustomAuthenticationProperties" }),
  );

export type CustomAuthenticationProperties = {
  readonly AuthenticationParameters: ReadonlyArray<ConnectorProperty>;
};

export const ClientCredentialsProperties: Schema_Codec<ClientCredentialsProperties> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ClientCredentialsProperties> =>
      Schema_Struct({
        TokenUrl: Schema_optionalKey(ConnectorProperty),
        RequestMethod: Schema_optionalKey(HTTPMethod),
        ContentType: Schema_optionalKey(ContentType),
        ClientId: Schema_optionalKey(ConnectorProperty),
        ClientSecret: Schema_optionalKey(ConnectorProperty),
        Scope: Schema_optionalKey(ConnectorProperty),
        TokenUrlParameters: Schema_optionalKey(Schema_Array(ConnectorProperty)),
      }).annotate({ identifier: "ClientCredentialsProperties" }),
  );

export type ClientCredentialsProperties = {
  readonly TokenUrl?: ConnectorProperty;
  readonly RequestMethod?: HTTPMethod;
  readonly ContentType?: ContentType;
  readonly ClientId?: ConnectorProperty;
  readonly ClientSecret?: ConnectorProperty;
  readonly Scope?: ConnectorProperty;
  readonly TokenUrlParameters?: ReadonlyArray<ConnectorProperty>;
};

export const JWTBearerProperties: Schema_Codec<JWTBearerProperties> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<JWTBearerProperties> =>
      Schema_Struct({
        TokenUrl: Schema_optionalKey(ConnectorProperty),
        RequestMethod: Schema_optionalKey(HTTPMethod),
        ContentType: Schema_optionalKey(ContentType),
        JwtToken: Schema_optionalKey(ConnectorProperty),
        TokenUrlParameters: Schema_optionalKey(Schema_Array(ConnectorProperty)),
      }).annotate({ identifier: "JWTBearerProperties" }),
  );

export type JWTBearerProperties = {
  readonly TokenUrl?: ConnectorProperty;
  readonly RequestMethod?: HTTPMethod;
  readonly ContentType?: ContentType;
  readonly JwtToken?: ConnectorProperty;
  readonly TokenUrlParameters?: ReadonlyArray<ConnectorProperty>;
};

export const ConnectorAuthorizationCodeProperties: Schema_Codec<ConnectorAuthorizationCodeProperties> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ConnectorAuthorizationCodeProperties> =>
      Schema_Struct({
        AuthorizationCodeUrl: Schema_optionalKey(ConnectorProperty),
        AuthorizationCode: Schema_optionalKey(ConnectorProperty),
        RedirectUri: Schema_optionalKey(ConnectorProperty),
        TokenUrl: Schema_optionalKey(ConnectorProperty),
        RequestMethod: Schema_optionalKey(HTTPMethod),
        ContentType: Schema_optionalKey(ContentType),
        ClientId: Schema_optionalKey(ConnectorProperty),
        ClientSecret: Schema_optionalKey(ConnectorProperty),
        Scope: Schema_optionalKey(ConnectorProperty),
        Prompt: Schema_optionalKey(ConnectorProperty),
        TokenUrlParameters: Schema_optionalKey(Schema_Array(ConnectorProperty)),
      }).annotate({ identifier: "ConnectorAuthorizationCodeProperties" }),
  );

export type ConnectorAuthorizationCodeProperties = {
  readonly AuthorizationCodeUrl?: ConnectorProperty;
  readonly AuthorizationCode?: ConnectorProperty;
  readonly RedirectUri?: ConnectorProperty;
  readonly TokenUrl?: ConnectorProperty;
  readonly RequestMethod?: HTTPMethod;
  readonly ContentType?: ContentType;
  readonly ClientId?: ConnectorProperty;
  readonly ClientSecret?: ConnectorProperty;
  readonly Scope?: ConnectorProperty;
  readonly Prompt?: ConnectorProperty;
  readonly TokenUrlParameters?: ReadonlyArray<ConnectorProperty>;
};

export const PrincipalPermissions: Schema_Codec<PrincipalPermissions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<PrincipalPermissions> =>
      Schema_Struct({
        Principal: Schema_optionalKey(DataLakePrincipal),
        Permissions: Schema_optionalKey(Schema_Array(Permission)),
      }).annotate({ identifier: "PrincipalPermissions" }),
  );

export type PrincipalPermissions = {
  readonly Principal?: DataLakePrincipal;
  readonly Permissions?: ReadonlyArray<Permission>;
};

export const DynamoDBCatalogSource: Schema_Codec<DynamoDBCatalogSource> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DynamoDBCatalogSource> =>
      Schema_Struct({
        Name: NodeName,
        Database: EnclosedInStringProperty,
        Table: EnclosedInStringProperty,
        PitrEnabled: Schema_optionalKey(Schema_Boolean),
        AdditionalOptions: Schema_optionalKey(DDBELTCatalogAdditionalOptions),
      }).annotate({ identifier: "DynamoDBCatalogSource" }),
  );

export type DynamoDBCatalogSource = {
  readonly Name: NodeName;
  readonly Database: EnclosedInStringProperty;
  readonly Table: EnclosedInStringProperty;
  readonly PitrEnabled?: typeof Schema_Boolean.Type;
  readonly AdditionalOptions?: DDBELTCatalogAdditionalOptions;
};

export const RedshiftTarget: Schema_Codec<RedshiftTarget> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RedshiftTarget> =>
      Schema_Struct({
        Name: NodeName,
        Inputs: Schema_Array(NodeId).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
        Database: EnclosedInStringProperty,
        Table: EnclosedInStringProperty,
        RedshiftTmpDir: Schema_optionalKey(EnclosedInStringProperty),
        TmpDirIAMRole: Schema_optionalKey(EnclosedInStringProperty),
        UpsertRedshiftOptions: Schema_optionalKey(UpsertRedshiftTargetOptions),
      }).annotate({ identifier: "RedshiftTarget" }),
  );

export type RedshiftTarget = {
  readonly Name: NodeName;
  readonly Inputs: ReadonlyArray<NodeId>;
  readonly Database: EnclosedInStringProperty;
  readonly Table: EnclosedInStringProperty;
  readonly RedshiftTmpDir?: EnclosedInStringProperty;
  readonly TmpDirIAMRole?: EnclosedInStringProperty;
  readonly UpsertRedshiftOptions?: UpsertRedshiftTargetOptions;
};

export const ApplyMapping: Schema_Codec<ApplyMapping> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ApplyMapping> =>
      Schema_Struct({
        Name: NodeName,
        Inputs: Schema_Array(NodeId).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
        Mapping: Schema_Array(Mapping),
      }).annotate({ identifier: "ApplyMapping" }),
  );

export type ApplyMapping = {
  readonly Name: NodeName;
  readonly Inputs: ReadonlyArray<NodeId>;
  readonly Mapping: ReadonlyArray<Mapping>;
};

export const Join: Schema_Codec<Join> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<Join> =>
    Schema_Struct({
      Name: NodeName,
      Inputs: Schema_Array(NodeId).check(
        Schema_isMinLength(2),
        Schema_isMaxLength(2),
      ),
      JoinType: JoinType,
      Columns: Schema_Array(JoinColumn).check(
        Schema_isMinLength(2),
        Schema_isMaxLength(2),
      ),
    }).annotate({ identifier: "Join" }),
);

export type Join = {
  readonly Name: NodeName;
  readonly Inputs: ReadonlyArray<NodeId>;
  readonly JoinType: JoinType;
  readonly Columns: ReadonlyArray<JoinColumn>;
};

export const DirectKafkaSource: Schema_Codec<DirectKafkaSource> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DirectKafkaSource> =>
      Schema_Struct({
        Name: NodeName,
        StreamingOptions: Schema_optionalKey(KafkaStreamingSourceOptions),
        WindowSize: Schema_optionalKey(
          Schema_Number.annotate({ format: "int32" }).check(
            Schema_isInt(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        DetectSchema: Schema_optionalKey(Schema_Boolean),
        DataPreviewOptions: Schema_optionalKey(StreamingDataPreviewOptions),
      }).annotate({ identifier: "DirectKafkaSource" }),
  );

export type DirectKafkaSource = {
  readonly Name: NodeName;
  readonly StreamingOptions?: KafkaStreamingSourceOptions;
  readonly WindowSize?: typeof Schema_Number.Type;
  readonly DetectSchema?: typeof Schema_Boolean.Type;
  readonly DataPreviewOptions?: StreamingDataPreviewOptions;
};

export const CatalogKafkaSource: Schema_Codec<CatalogKafkaSource> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CatalogKafkaSource> =>
      Schema_Struct({
        Name: NodeName,
        WindowSize: Schema_optionalKey(
          Schema_Number.annotate({ format: "int32" }).check(
            Schema_isInt(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        DetectSchema: Schema_optionalKey(Schema_Boolean),
        Table: EnclosedInStringProperty,
        Database: EnclosedInStringProperty,
        StreamingOptions: Schema_optionalKey(KafkaStreamingSourceOptions),
        DataPreviewOptions: Schema_optionalKey(StreamingDataPreviewOptions),
      }).annotate({ identifier: "CatalogKafkaSource" }),
  );

export type CatalogKafkaSource = {
  readonly Name: NodeName;
  readonly WindowSize?: typeof Schema_Number.Type;
  readonly DetectSchema?: typeof Schema_Boolean.Type;
  readonly Table: EnclosedInStringProperty;
  readonly Database: EnclosedInStringProperty;
  readonly StreamingOptions?: KafkaStreamingSourceOptions;
  readonly DataPreviewOptions?: StreamingDataPreviewOptions;
};

export const AmazonRedshiftNodeData: Schema_Codec<AmazonRedshiftNodeData> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AmazonRedshiftNodeData> =>
      Schema_Struct({
        AccessType: Schema_optionalKey(GenericLimitedString),
        SourceType: Schema_optionalKey(GenericLimitedString),
        Connection: Schema_optionalKey(Option),
        Schema: Schema_optionalKey(Option),
        Table: Schema_optionalKey(Option),
        CatalogDatabase: Schema_optionalKey(Option),
        CatalogTable: Schema_optionalKey(Option),
        CatalogRedshiftSchema: Schema_optionalKey(Schema_String),
        CatalogRedshiftTable: Schema_optionalKey(Schema_String),
        TempDir: Schema_optionalKey(EnclosedInStringProperty),
        IamRole: Schema_optionalKey(Option),
        AdvancedOptions: Schema_optionalKey(
          Schema_Array(AmazonRedshiftAdvancedOption),
        ),
        SampleQuery: Schema_optionalKey(Schema_String),
        PreAction: Schema_optionalKey(Schema_String),
        PostAction: Schema_optionalKey(Schema_String),
        Action: Schema_optionalKey(Schema_String),
        TablePrefix: Schema_optionalKey(GenericLimitedString),
        Upsert: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
        MergeAction: Schema_optionalKey(GenericLimitedString),
        MergeWhenMatched: Schema_optionalKey(GenericLimitedString),
        MergeWhenNotMatched: Schema_optionalKey(GenericLimitedString),
        MergeClause: Schema_optionalKey(Schema_String),
        CrawlerConnection: Schema_optionalKey(Schema_String),
        TableSchema: Schema_optionalKey(Schema_Array(Option)),
        StagingTable: Schema_optionalKey(Schema_String),
        SelectedColumns: Schema_optionalKey(Schema_Array(Option)),
      }).annotate({ identifier: "AmazonRedshiftNodeData" }),
  );

export type AmazonRedshiftNodeData = {
  readonly AccessType?: GenericLimitedString;
  readonly SourceType?: GenericLimitedString;
  readonly Connection?: Option;
  readonly Schema?: Option;
  readonly Table?: Option;
  readonly CatalogDatabase?: Option;
  readonly CatalogTable?: Option;
  readonly CatalogRedshiftSchema?: typeof Schema_String.Type;
  readonly CatalogRedshiftTable?: typeof Schema_String.Type;
  readonly TempDir?: EnclosedInStringProperty;
  readonly IamRole?: Option;
  readonly AdvancedOptions?: ReadonlyArray<AmazonRedshiftAdvancedOption>;
  readonly SampleQuery?: typeof Schema_String.Type;
  readonly PreAction?: typeof Schema_String.Type;
  readonly PostAction?: typeof Schema_String.Type;
  readonly Action?: typeof Schema_String.Type;
  readonly TablePrefix?: GenericLimitedString;
  readonly Upsert?: typeof Schema_Boolean.Type;
  readonly MergeAction?: GenericLimitedString;
  readonly MergeWhenMatched?: GenericLimitedString;
  readonly MergeWhenNotMatched?: GenericLimitedString;
  readonly MergeClause?: typeof Schema_String.Type;
  readonly CrawlerConnection?: typeof Schema_String.Type;
  readonly TableSchema?: ReadonlyArray<Option>;
  readonly StagingTable?: typeof Schema_String.Type;
  readonly SelectedColumns?: ReadonlyArray<Option>;
};

export const SnowflakeNodeData: Schema_Codec<SnowflakeNodeData> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SnowflakeNodeData> =>
      Schema_Struct({
        SourceType: Schema_optionalKey(GenericLimitedString),
        Connection: Schema_optionalKey(Option),
        Schema: Schema_optionalKey(Schema_String),
        Table: Schema_optionalKey(Schema_String),
        Database: Schema_optionalKey(Schema_String),
        TempDir: Schema_optionalKey(EnclosedInStringProperty),
        IamRole: Schema_optionalKey(Option),
        AdditionalOptions: Schema_optionalKey(AdditionalOptions),
        SampleQuery: Schema_optionalKey(Schema_String),
        PreAction: Schema_optionalKey(Schema_String),
        PostAction: Schema_optionalKey(Schema_String),
        Action: Schema_optionalKey(Schema_String),
        Upsert: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
        MergeAction: Schema_optionalKey(GenericLimitedString),
        MergeWhenMatched: Schema_optionalKey(GenericLimitedString),
        MergeWhenNotMatched: Schema_optionalKey(GenericLimitedString),
        MergeClause: Schema_optionalKey(Schema_String),
        StagingTable: Schema_optionalKey(Schema_String),
        SelectedColumns: Schema_optionalKey(Schema_Array(Option)),
        AutoPushdown: Schema_optionalKey(
          Schema_Boolean.annotate({ default: false }),
        ),
        TableSchema: Schema_optionalKey(Schema_Array(Option)),
      }).annotate({ identifier: "SnowflakeNodeData" }),
  );

export type SnowflakeNodeData = {
  readonly SourceType?: GenericLimitedString;
  readonly Connection?: Option;
  readonly Schema?: typeof Schema_String.Type;
  readonly Table?: typeof Schema_String.Type;
  readonly Database?: typeof Schema_String.Type;
  readonly TempDir?: EnclosedInStringProperty;
  readonly IamRole?: Option;
  readonly AdditionalOptions?: AdditionalOptions;
  readonly SampleQuery?: typeof Schema_String.Type;
  readonly PreAction?: typeof Schema_String.Type;
  readonly PostAction?: typeof Schema_String.Type;
  readonly Action?: typeof Schema_String.Type;
  readonly Upsert?: typeof Schema_Boolean.Type;
  readonly MergeAction?: GenericLimitedString;
  readonly MergeWhenMatched?: GenericLimitedString;
  readonly MergeWhenNotMatched?: GenericLimitedString;
  readonly MergeClause?: typeof Schema_String.Type;
  readonly StagingTable?: typeof Schema_String.Type;
  readonly SelectedColumns?: ReadonlyArray<Option>;
  readonly AutoPushdown?: typeof Schema_Boolean.Type;
  readonly TableSchema?: ReadonlyArray<Option>;
};

export const NullValueField: Schema_Codec<NullValueField> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<NullValueField> =>
      Schema_Struct({
        Value: EnclosedInStringProperty,
        Datatype: Datatype,
      }).annotate({ identifier: "NullValueField" }),
  );

export type NullValueField = {
  readonly Value: EnclosedInStringProperty;
  readonly Datatype: Datatype;
};

export const ViewDefinitionInput: Schema_Codec<ViewDefinitionInput> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ViewDefinitionInput> =>
      Schema_Struct({
        IsProtected: Schema_optionalKey(Schema_Boolean),
        IsManaged: Schema_optionalKey(Schema_Boolean),
        Definer: Schema_optionalKey(ArnString),
        Representations: Schema_optionalKey(
          Schema_Array(ViewRepresentationInput).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(10),
          ),
        ),
        ViewVersionId: Schema_optionalKey(
          Schema_Number.annotate({ format: "int64", default: 0 }).check(
            Schema_isInt(),
            Schema_isGreaterThanOrEqualTo(-1).annotate({
              expected: "a value greater than or equal to -1",
            }),
          ),
        ),
        ViewVersionToken: Schema_optionalKey(VersionString),
        RefreshSeconds: Schema_optionalKey(
          Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
        ),
        LastRefreshType: Schema_optionalKey(LastRefreshType),
        SubObjects: Schema_optionalKey(
          Schema_Array(ArnString).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(10),
          ),
        ),
        SubObjectVersionIds: Schema_optionalKey(
          Schema_Array(
            Schema_Number.annotate({ format: "int64", default: 0 }).check(
              Schema_isInt(),
              Schema_isGreaterThanOrEqualTo(-1).annotate({
                expected: "a value greater than or equal to -1",
              }),
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(250)),
        ),
        SubObjectsStatistics: Schema_optionalKey(
          Schema_Array(SubObjectStatistics).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(250),
          ),
        ),
        SparkPipelineInfo: Schema_optionalKey(SparkPipelineInfoMap),
      }).annotate({ identifier: "ViewDefinitionInput" }),
  );

export type ViewDefinitionInput = {
  readonly IsProtected?: typeof Schema_Boolean.Type;
  readonly IsManaged?: typeof Schema_Boolean.Type;
  readonly Definer?: ArnString;
  readonly Representations?: ReadonlyArray<ViewRepresentationInput>;
  readonly ViewVersionId?: typeof Schema_Number.Type;
  readonly ViewVersionToken?: VersionString;
  readonly RefreshSeconds?: typeof Schema_Number.Type;
  readonly LastRefreshType?: LastRefreshType;
  readonly SubObjects?: ReadonlyArray<ArnString>;
  readonly SubObjectVersionIds?: ReadonlyArray<typeof Schema_Number.Type>;
  readonly SubObjectsStatistics?: ReadonlyArray<SubObjectStatistics>;
  readonly SparkPipelineInfo?: SparkPipelineInfoMap;
};

export const ViewDefinition: Schema_Codec<ViewDefinition> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ViewDefinition> =>
      Schema_Struct({
        IsProtected: Schema_optionalKey(Schema_Boolean),
        IsManaged: Schema_optionalKey(Schema_Boolean),
        Definer: Schema_optionalKey(ArnString),
        ViewVersionId: Schema_optionalKey(
          Schema_Number.annotate({ format: "int64", default: 0 }).check(
            Schema_isInt(),
            Schema_isGreaterThanOrEqualTo(-1).annotate({
              expected: "a value greater than or equal to -1",
            }),
          ),
        ),
        ViewVersionToken: Schema_optionalKey(HashString),
        RefreshSeconds: Schema_optionalKey(
          Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
        ),
        LastRefreshType: Schema_optionalKey(LastRefreshType),
        SubObjects: Schema_optionalKey(
          Schema_Array(ArnString).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(10),
          ),
        ),
        SubObjectVersionIds: Schema_optionalKey(
          Schema_Array(
            Schema_Number.annotate({ format: "int64", default: 0 }).check(
              Schema_isInt(),
              Schema_isGreaterThanOrEqualTo(-1).annotate({
                expected: "a value greater than or equal to -1",
              }),
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(250)),
        ),
        SubObjectsStatistics: Schema_optionalKey(
          Schema_Array(SubObjectStatistics).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(250),
          ),
        ),
        Representations: Schema_optionalKey(
          Schema_Array(ViewRepresentation).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(1000),
          ),
        ),
        SparkPipelineInfo: Schema_optionalKey(SparkPipelineInfoMap),
      }).annotate({ identifier: "ViewDefinition" }),
  );

export type ViewDefinition = {
  readonly IsProtected?: typeof Schema_Boolean.Type;
  readonly IsManaged?: typeof Schema_Boolean.Type;
  readonly Definer?: ArnString;
  readonly ViewVersionId?: typeof Schema_Number.Type;
  readonly ViewVersionToken?: HashString;
  readonly RefreshSeconds?: typeof Schema_Number.Type;
  readonly LastRefreshType?: LastRefreshType;
  readonly SubObjects?: ReadonlyArray<ArnString>;
  readonly SubObjectVersionIds?: ReadonlyArray<typeof Schema_Number.Type>;
  readonly SubObjectsStatistics?: ReadonlyArray<SubObjectStatistics>;
  readonly Representations?: ReadonlyArray<ViewRepresentation>;
  readonly SparkPipelineInfo?: SparkPipelineInfoMap;
};

export const ConfigurationMap: Schema_Codec<ConfigurationMap> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ConfigurationMap> =>
      Schema_Record(Schema_String, ConfigurationObject).check(
        Schema_isPropertyNames(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_3,
          ),
        ).annotate({
          identifier: "ConfigurationMap",
          expected: "an object with property names matching the schema",
        }),
      ),
  );

export type ConfigurationMap = Readonly<
  Record<typeof Schema_String.Type, ConfigurationObject>
>;

export const Property: Schema_Codec<Property> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<Property> =>
    Schema_Struct({
      Name: PropertyName,
      Description: PropertyDescriptionString,
      Required: Schema_Boolean,
      DefaultValue: Schema_optionalKey(Schema_String),
      PropertyTypes: Schema_Array(PropertyType).annotate({ default: [] }),
      AllowedValues: Schema_optionalKey(Schema_Array(AllowedValue)),
      DataOperationScopes: Schema_optionalKey(Schema_Array(DataOperation)),
      KeyOverride: Schema_optionalKey(Schema_String),
      PropertyLocation: Schema_optionalKey(PropertyLocation),
    }).annotate({ identifier: "Property" }),
);

export type Property = {
  readonly Name: PropertyName;
  readonly Description: PropertyDescriptionString;
  readonly Required: typeof Schema_Boolean.Type;
  readonly DefaultValue?: typeof Schema_String.Type;
  readonly PropertyTypes: ReadonlyArray<PropertyType>;
  readonly AllowedValues?: ReadonlyArray<AllowedValue>;
  readonly DataOperationScopes?: ReadonlyArray<DataOperation>;
  readonly KeyOverride?: typeof Schema_String.Type;
  readonly PropertyLocation?: PropertyLocation;
};

export const ExtractedParameter: Schema_Codec<ExtractedParameter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ExtractedParameter> =>
      Schema_Struct({
        Key: Schema_optionalKey(ConnectorPropertyKey),
        DefaultValue: Schema_optionalKey(DefaultValue),
        PropertyLocation: Schema_optionalKey(PropertyLocation),
        Value: Schema_optionalKey(ResponseExtractionMapping),
      }).annotate({ identifier: "ExtractedParameter" }),
  );

export type ExtractedParameter = {
  readonly Key?: ConnectorPropertyKey;
  readonly DefaultValue?: DefaultValue;
  readonly PropertyLocation?: PropertyLocation;
  readonly Value?: ResponseExtractionMapping;
};

export const FieldDefinition: Schema_Codec<FieldDefinition> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FieldDefinition> =>
      Schema_Struct({
        Name: Schema_String,
        FieldDataType: FieldDataType,
        ResponseDateFormat: Schema_optionalKey(Schema_String),
        IsPartitionable: Schema_optionalKey(Schema_Boolean),
        IsNullable: Schema_optionalKey(Schema_Boolean),
        IsQueryable: Schema_optionalKey(Schema_Boolean),
        IsOrderable: Schema_optionalKey(Schema_Boolean),
        FilterOverrides: Schema_optionalKey(FilterOverrides),
      }).annotate({ identifier: "FieldDefinition" }),
  );

export type FieldDefinition = {
  readonly Name: typeof Schema_String.Type;
  readonly FieldDataType: FieldDataType;
  readonly ResponseDateFormat?: typeof Schema_String.Type;
  readonly IsPartitionable?: typeof Schema_Boolean.Type;
  readonly IsNullable?: typeof Schema_Boolean.Type;
  readonly IsQueryable?: typeof Schema_Boolean.Type;
  readonly IsOrderable?: typeof Schema_Boolean.Type;
  readonly FilterOverrides?: FilterOverrides;
};

export const ColumnStatisticsData: Schema_Codec<ColumnStatisticsData> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ColumnStatisticsData> =>
      Schema_Struct({
        Type: ColumnStatisticsType,
        BooleanColumnStatisticsData: Schema_optionalKey(
          BooleanColumnStatisticsData,
        ),
        DateColumnStatisticsData: Schema_optionalKey(DateColumnStatisticsData),
        DecimalColumnStatisticsData: Schema_optionalKey(
          DecimalColumnStatisticsData,
        ),
        DoubleColumnStatisticsData: Schema_optionalKey(
          DoubleColumnStatisticsData,
        ),
        LongColumnStatisticsData: Schema_optionalKey(LongColumnStatisticsData),
        StringColumnStatisticsData: Schema_optionalKey(
          StringColumnStatisticsData,
        ),
        BinaryColumnStatisticsData: Schema_optionalKey(
          BinaryColumnStatisticsData,
        ),
      }).annotate({ identifier: "ColumnStatisticsData" }),
  );

export type ColumnStatisticsData = {
  readonly Type: ColumnStatisticsType;
  readonly BooleanColumnStatisticsData?: BooleanColumnStatisticsData;
  readonly DateColumnStatisticsData?: DateColumnStatisticsData;
  readonly DecimalColumnStatisticsData?: DecimalColumnStatisticsData;
  readonly DoubleColumnStatisticsData?: DoubleColumnStatisticsData;
  readonly LongColumnStatisticsData?: LongColumnStatisticsData;
  readonly StringColumnStatisticsData?: StringColumnStatisticsData;
  readonly BinaryColumnStatisticsData?: BinaryColumnStatisticsData;
};

export const SearchAttributeFilter: Schema_Codec<SearchAttributeFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SearchAttributeFilter> =>
      Schema_Struct({
        Attribute: SearchAttribute,
        Operator: SearchFilterOperator,
        Value: Schema_optionalKey(SearchFilterValue),
      }).annotate({ identifier: "SearchAttributeFilter" }),
  );

export type SearchAttributeFilter = {
  readonly Attribute: SearchAttribute;
  readonly Operator: SearchFilterOperator;
  readonly Value?: SearchFilterValue;
};

export const SearchMapFilter: Schema_Codec<SearchMapFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SearchMapFilter> =>
      Schema_Struct({
        Attribute: SearchAttribute,
        Key: SearchMapKey,
        Value: SearchMapFilterValue,
      }).annotate({ identifier: "SearchMapFilter" }),
  );

export type SearchMapFilter = {
  readonly Attribute: SearchAttribute;
  readonly Key: SearchMapKey;
  readonly Value: SearchMapFilterValue;
};

export const OAuth2Properties: Schema_Codec<OAuth2Properties> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<OAuth2Properties> =>
      Schema_Struct({
        OAuth2GrantType: Schema_optionalKey(OAuth2GrantType),
        OAuth2ClientApplication: Schema_optionalKey(OAuth2ClientApplication),
        TokenUrl: Schema_optionalKey(TokenUrl),
        TokenUrlParametersMap: Schema_optionalKey(TokenUrlParametersMap),
      }).annotate({ identifier: "OAuth2Properties" }),
  );

export type OAuth2Properties = {
  readonly OAuth2GrantType?: OAuth2GrantType;
  readonly OAuth2ClientApplication?: OAuth2ClientApplication;
  readonly TokenUrl?: TokenUrl;
  readonly TokenUrlParametersMap?: TokenUrlParametersMap;
};

export const OAuth2PropertiesInput: Schema_Codec<OAuth2PropertiesInput> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<OAuth2PropertiesInput> =>
      Schema_Struct({
        OAuth2GrantType: Schema_optionalKey(OAuth2GrantType),
        OAuth2ClientApplication: Schema_optionalKey(OAuth2ClientApplication),
        TokenUrl: Schema_optionalKey(TokenUrl),
        TokenUrlParametersMap: Schema_optionalKey(TokenUrlParametersMap),
        AuthorizationCodeProperties: Schema_optionalKey(
          AuthorizationCodeProperties,
        ),
        OAuth2Credentials: Schema_optionalKey(OAuth2Credentials),
      }).annotate({ identifier: "OAuth2PropertiesInput" }),
  );

export type OAuth2PropertiesInput = {
  readonly OAuth2GrantType?: OAuth2GrantType;
  readonly OAuth2ClientApplication?: OAuth2ClientApplication;
  readonly TokenUrl?: TokenUrl;
  readonly TokenUrlParametersMap?: TokenUrlParametersMap;
  readonly AuthorizationCodeProperties?: AuthorizationCodeProperties;
  readonly OAuth2Credentials?: OAuth2Credentials;
};

export const S3CatalogTarget: Schema_Codec<S3CatalogTarget> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<S3CatalogTarget> =>
      Schema_Struct({
        Name: NodeName,
        Inputs: Schema_Array(NodeId).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
        PartitionKeys: Schema_optionalKey(
          Schema_Array(Schema_Array(EnclosedInStringProperty)),
        ),
        Table: EnclosedInStringProperty,
        Database: EnclosedInStringProperty,
        SchemaChangePolicy: Schema_optionalKey(CatalogSchemaChangePolicy),
        AutoDataQuality: Schema_optionalKey(AutoDataQuality),
      }).annotate({ identifier: "S3CatalogTarget" }),
  );

export type S3CatalogTarget = {
  readonly Name: NodeName;
  readonly Inputs: ReadonlyArray<NodeId>;
  readonly PartitionKeys?: ReadonlyArray<
    ReadonlyArray<EnclosedInStringProperty>
  >;
  readonly Table: EnclosedInStringProperty;
  readonly Database: EnclosedInStringProperty;
  readonly SchemaChangePolicy?: CatalogSchemaChangePolicy;
  readonly AutoDataQuality?: AutoDataQuality;
};

export const GovernedCatalogTarget: Schema_Codec<GovernedCatalogTarget> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<GovernedCatalogTarget> =>
      Schema_Struct({
        Name: NodeName,
        Inputs: Schema_Array(NodeId).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
        PartitionKeys: Schema_optionalKey(
          Schema_Array(Schema_Array(EnclosedInStringProperty)),
        ),
        Table: EnclosedInStringProperty,
        Database: EnclosedInStringProperty,
        SchemaChangePolicy: Schema_optionalKey(CatalogSchemaChangePolicy),
      }).annotate({ identifier: "GovernedCatalogTarget" }),
  );

export type GovernedCatalogTarget = {
  readonly Name: NodeName;
  readonly Inputs: ReadonlyArray<NodeId>;
  readonly PartitionKeys?: ReadonlyArray<
    ReadonlyArray<EnclosedInStringProperty>
  >;
  readonly Table: EnclosedInStringProperty;
  readonly Database: EnclosedInStringProperty;
  readonly SchemaChangePolicy?: CatalogSchemaChangePolicy;
};

export const S3IcebergCatalogTarget: Schema_Codec<S3IcebergCatalogTarget> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<S3IcebergCatalogTarget> =>
      Schema_Struct({
        Name: NodeName,
        Inputs: Schema_Array(NodeId).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
        PartitionKeys: Schema_optionalKey(
          Schema_Array(Schema_Array(EnclosedInStringProperty)),
        ),
        Table: EnclosedInStringProperty,
        Database: EnclosedInStringProperty,
        AdditionalOptions: Schema_optionalKey(AdditionalOptions),
        SchemaChangePolicy: Schema_optionalKey(CatalogSchemaChangePolicy),
        AutoDataQuality: Schema_optionalKey(AutoDataQuality),
      }).annotate({ identifier: "S3IcebergCatalogTarget" }),
  );

export type S3IcebergCatalogTarget = {
  readonly Name: NodeName;
  readonly Inputs: ReadonlyArray<NodeId>;
  readonly PartitionKeys?: ReadonlyArray<
    ReadonlyArray<EnclosedInStringProperty>
  >;
  readonly Table: EnclosedInStringProperty;
  readonly Database: EnclosedInStringProperty;
  readonly AdditionalOptions?: AdditionalOptions;
  readonly SchemaChangePolicy?: CatalogSchemaChangePolicy;
  readonly AutoDataQuality?: AutoDataQuality;
};

export const S3GlueParquetTarget: Schema_Codec<S3GlueParquetTarget> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<S3GlueParquetTarget> =>
      Schema_Struct({
        Name: NodeName,
        Inputs: Schema_Array(NodeId).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
        PartitionKeys: Schema_optionalKey(
          Schema_Array(Schema_Array(EnclosedInStringProperty)),
        ),
        Path: EnclosedInStringProperty,
        Compression: Schema_optionalKey(ParquetCompressionType),
        NumberTargetPartitions: Schema_optionalKey(Schema_String),
        SchemaChangePolicy: Schema_optionalKey(DirectSchemaChangePolicy),
        AutoDataQuality: Schema_optionalKey(AutoDataQuality),
      }).annotate({ identifier: "S3GlueParquetTarget" }),
  );

export type S3GlueParquetTarget = {
  readonly Name: NodeName;
  readonly Inputs: ReadonlyArray<NodeId>;
  readonly PartitionKeys?: ReadonlyArray<
    ReadonlyArray<EnclosedInStringProperty>
  >;
  readonly Path: EnclosedInStringProperty;
  readonly Compression?: ParquetCompressionType;
  readonly NumberTargetPartitions?: typeof Schema_String.Type;
  readonly SchemaChangePolicy?: DirectSchemaChangePolicy;
  readonly AutoDataQuality?: AutoDataQuality;
};

export const S3HudiDirectTarget: Schema_Codec<S3HudiDirectTarget> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<S3HudiDirectTarget> =>
      Schema_Struct({
        Name: NodeName,
        Inputs: Schema_Array(NodeId).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
        Path: EnclosedInStringProperty,
        Compression: HudiTargetCompressionType,
        NumberTargetPartitions: Schema_optionalKey(Schema_String),
        PartitionKeys: Schema_optionalKey(
          Schema_Array(Schema_Array(EnclosedInStringProperty)),
        ),
        Format: TargetFormat,
        AdditionalOptions: AdditionalOptions,
        SchemaChangePolicy: Schema_optionalKey(DirectSchemaChangePolicy),
        AutoDataQuality: Schema_optionalKey(AutoDataQuality),
      }).annotate({ identifier: "S3HudiDirectTarget" }),
  );

export type S3HudiDirectTarget = {
  readonly Name: NodeName;
  readonly Inputs: ReadonlyArray<NodeId>;
  readonly Path: EnclosedInStringProperty;
  readonly Compression: HudiTargetCompressionType;
  readonly NumberTargetPartitions?: typeof Schema_String.Type;
  readonly PartitionKeys?: ReadonlyArray<
    ReadonlyArray<EnclosedInStringProperty>
  >;
  readonly Format: TargetFormat;
  readonly AdditionalOptions: AdditionalOptions;
  readonly SchemaChangePolicy?: DirectSchemaChangePolicy;
  readonly AutoDataQuality?: AutoDataQuality;
};

export const S3DeltaDirectTarget: Schema_Codec<S3DeltaDirectTarget> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<S3DeltaDirectTarget> =>
      Schema_Struct({
        Name: NodeName,
        Inputs: Schema_Array(NodeId).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
        PartitionKeys: Schema_optionalKey(
          Schema_Array(Schema_Array(EnclosedInStringProperty)),
        ),
        Path: EnclosedInStringProperty,
        Compression: DeltaTargetCompressionType,
        NumberTargetPartitions: Schema_optionalKey(Schema_String),
        Format: TargetFormat,
        AdditionalOptions: Schema_optionalKey(AdditionalOptions),
        SchemaChangePolicy: Schema_optionalKey(DirectSchemaChangePolicy),
        AutoDataQuality: Schema_optionalKey(AutoDataQuality),
      }).annotate({ identifier: "S3DeltaDirectTarget" }),
  );

export type S3DeltaDirectTarget = {
  readonly Name: NodeName;
  readonly Inputs: ReadonlyArray<NodeId>;
  readonly PartitionKeys?: ReadonlyArray<
    ReadonlyArray<EnclosedInStringProperty>
  >;
  readonly Path: EnclosedInStringProperty;
  readonly Compression: DeltaTargetCompressionType;
  readonly NumberTargetPartitions?: typeof Schema_String.Type;
  readonly Format: TargetFormat;
  readonly AdditionalOptions?: AdditionalOptions;
  readonly SchemaChangePolicy?: DirectSchemaChangePolicy;
  readonly AutoDataQuality?: AutoDataQuality;
};

export const DirectKinesisSource: Schema_Codec<DirectKinesisSource> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DirectKinesisSource> =>
      Schema_Struct({
        Name: NodeName,
        WindowSize: Schema_optionalKey(
          Schema_Number.annotate({ format: "int32" }).check(
            Schema_isInt(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        DetectSchema: Schema_optionalKey(Schema_Boolean),
        StreamingOptions: Schema_optionalKey(KinesisStreamingSourceOptions),
        DataPreviewOptions: Schema_optionalKey(StreamingDataPreviewOptions),
      }).annotate({ identifier: "DirectKinesisSource" }),
  );

export type DirectKinesisSource = {
  readonly Name: NodeName;
  readonly WindowSize?: typeof Schema_Number.Type;
  readonly DetectSchema?: typeof Schema_Boolean.Type;
  readonly StreamingOptions?: KinesisStreamingSourceOptions;
  readonly DataPreviewOptions?: StreamingDataPreviewOptions;
};

export const CatalogKinesisSource: Schema_Codec<CatalogKinesisSource> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CatalogKinesisSource> =>
      Schema_Struct({
        Name: NodeName,
        WindowSize: Schema_optionalKey(
          Schema_Number.annotate({ format: "int32" }).check(
            Schema_isInt(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        DetectSchema: Schema_optionalKey(Schema_Boolean),
        Table: EnclosedInStringProperty,
        Database: EnclosedInStringProperty,
        StreamingOptions: Schema_optionalKey(KinesisStreamingSourceOptions),
        DataPreviewOptions: Schema_optionalKey(StreamingDataPreviewOptions),
      }).annotate({ identifier: "CatalogKinesisSource" }),
  );

export type CatalogKinesisSource = {
  readonly Name: NodeName;
  readonly WindowSize?: typeof Schema_Number.Type;
  readonly DetectSchema?: typeof Schema_Boolean.Type;
  readonly Table: EnclosedInStringProperty;
  readonly Database: EnclosedInStringProperty;
  readonly StreamingOptions?: KinesisStreamingSourceOptions;
  readonly DataPreviewOptions?: StreamingDataPreviewOptions;
};

export const Aggregate: Schema_Codec<Aggregate> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<Aggregate> =>
      Schema_Struct({
        Name: NodeName,
        Inputs: Schema_Array(NodeId).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
        Groups: Schema_Array(Schema_Array(EnclosedInStringProperty)),
        Aggs: Schema_Array(AggregateOperation).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(30),
        ),
      }).annotate({ identifier: "Aggregate" }),
  );

export type Aggregate = {
  readonly Name: NodeName;
  readonly Inputs: ReadonlyArray<NodeId>;
  readonly Groups: ReadonlyArray<ReadonlyArray<EnclosedInStringProperty>>;
  readonly Aggs: ReadonlyArray<AggregateOperation>;
};

export const EvaluateDataQuality: Schema_Codec<EvaluateDataQuality> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<EvaluateDataQuality> =>
      Schema_Struct({
        Name: NodeName,
        Inputs: Schema_Array(NodeId).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
        Ruleset: DQDLString,
        Output: Schema_optionalKey(DQTransformOutput),
        PublishingOptions: Schema_optionalKey(DQResultsPublishingOptions),
        StopJobOnFailureOptions: Schema_optionalKey(DQStopJobOnFailureOptions),
      }).annotate({ identifier: "EvaluateDataQuality" }),
  );

export type EvaluateDataQuality = {
  readonly Name: NodeName;
  readonly Inputs: ReadonlyArray<NodeId>;
  readonly Ruleset: DQDLString;
  readonly Output?: DQTransformOutput;
  readonly PublishingOptions?: DQResultsPublishingOptions;
  readonly StopJobOnFailureOptions?: DQStopJobOnFailureOptions;
};

export const EvaluateDataQualityMultiFrame: Schema_Codec<EvaluateDataQualityMultiFrame> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<EvaluateDataQualityMultiFrame> =>
      Schema_Struct({
        Name: NodeName,
        Inputs: Schema_Array(NodeId).check(Schema_isMinLength(1)),
        AdditionalDataSources: Schema_optionalKey(DQDLAliases),
        Ruleset: DQDLString,
        PublishingOptions: Schema_optionalKey(DQResultsPublishingOptions),
        AdditionalOptions: Schema_optionalKey(DQAdditionalOptions),
        StopJobOnFailureOptions: Schema_optionalKey(DQStopJobOnFailureOptions),
      }).annotate({ identifier: "EvaluateDataQualityMultiFrame" }),
  );

export type EvaluateDataQualityMultiFrame = {
  readonly Name: NodeName;
  readonly Inputs: ReadonlyArray<NodeId>;
  readonly AdditionalDataSources?: DQDLAliases;
  readonly Ruleset: DQDLString;
  readonly PublishingOptions?: DQResultsPublishingOptions;
  readonly AdditionalOptions?: DQAdditionalOptions;
  readonly StopJobOnFailureOptions?: DQStopJobOnFailureOptions;
};

export const IcebergSortOrder: Schema_Codec<IcebergSortOrder> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<IcebergSortOrder> =>
      Schema_Struct({
        OrderId: Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
        ),
        Fields: Schema_Array(IcebergSortField),
      }).annotate({ identifier: "IcebergSortOrder" }),
  );

export type IcebergSortOrder = {
  readonly OrderId: typeof Schema_Number.Type;
  readonly Fields: ReadonlyArray<IcebergSortField>;
};

export const GlueSchema: Schema_Codec<GlueSchema> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<GlueSchema> =>
      Schema_Struct({
        Columns: Schema_optionalKey(Schema_Array(GlueStudioSchemaColumn)),
      }).annotate({ identifier: "GlueSchema" }),
  );

export type GlueSchema = {
  readonly Columns?: ReadonlyArray<GlueStudioSchemaColumn>;
};

export const JDBCConnectorOptions: Schema_Codec<JDBCConnectorOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<JDBCConnectorOptions> =>
      Schema_Struct({
        FilterPredicate: Schema_optionalKey(EnclosedInStringProperty),
        PartitionColumn: Schema_optionalKey(EnclosedInStringProperty),
        LowerBound: Schema_optionalKey(
          Schema_Number.annotate({ format: "int64" }).check(
            Schema_isInt(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        UpperBound: Schema_optionalKey(
          Schema_Number.annotate({ format: "int64" }).check(
            Schema_isInt(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        NumPartitions: Schema_optionalKey(
          Schema_Number.annotate({ format: "int64" }).check(
            Schema_isInt(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        JobBookmarkKeys: Schema_optionalKey(
          Schema_Array(EnclosedInStringProperty),
        ),
        JobBookmarkKeysSortOrder: Schema_optionalKey(EnclosedInStringProperty),
        DataTypeMapping: Schema_optionalKey(JDBCDataTypeMapping),
      }).annotate({ identifier: "JDBCConnectorOptions" }),
  );

export type JDBCConnectorOptions = {
  readonly FilterPredicate?: EnclosedInStringProperty;
  readonly PartitionColumn?: EnclosedInStringProperty;
  readonly LowerBound?: typeof Schema_Number.Type;
  readonly UpperBound?: typeof Schema_Number.Type;
  readonly NumPartitions?: typeof Schema_Number.Type;
  readonly JobBookmarkKeys?: ReadonlyArray<EnclosedInStringProperty>;
  readonly JobBookmarkKeysSortOrder?: EnclosedInStringProperty;
  readonly DataTypeMapping?: JDBCDataTypeMapping;
};

export const FilterExpression: Schema_Codec<FilterExpression> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FilterExpression> =>
      Schema_Struct({
        Operation: FilterOperation,
        Negated: Schema_optionalKey(Schema_Boolean),
        Values: Schema_Array(FilterValue),
      }).annotate({ identifier: "FilterExpression" }),
  );

export type FilterExpression = {
  readonly Operation: FilterOperation;
  readonly Negated?: typeof Schema_Boolean.Type;
  readonly Values: ReadonlyArray<FilterValue>;
};

export const RecipeAction: Schema_Codec<RecipeAction> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RecipeAction> =>
      Schema_Struct({
        Operation: Operation,
        Parameters: Schema_optionalKey(ParameterMap),
      }).annotate({ identifier: "RecipeAction" }),
  );

export type RecipeAction = {
  readonly Operation: Operation;
  readonly Parameters?: ParameterMap;
};

export const TaskRun: Schema_Codec<TaskRun> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<TaskRun> =>
    Schema_Struct({
      TransformId: Schema_optionalKey(HashString),
      TaskRunId: Schema_optionalKey(HashString),
      Status: Schema_optionalKey(TaskStatusType),
      LogGroupName: Schema_optionalKey(Schema_String),
      Properties: Schema_optionalKey(TaskRunProperties),
      ErrorString: Schema_optionalKey(Schema_String),
      StartedOn: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedOn: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CompletedOn: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      ExecutionTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
        ),
      ),
    }).annotate({ identifier: "TaskRun" }),
);

export type TaskRun = {
  readonly TransformId?: HashString;
  readonly TaskRunId?: HashString;
  readonly Status?: TaskStatusType;
  readonly LogGroupName?: typeof Schema_String.Type;
  readonly Properties?: TaskRunProperties;
  readonly ErrorString?: typeof Schema_String.Type;
  readonly StartedOn?: typeof Schema_Number.Type;
  readonly LastModifiedOn?: typeof Schema_Number.Type;
  readonly CompletedOn?: typeof Schema_Number.Type;
  readonly ExecutionTime?: typeof Schema_Number.Type;
};

export const DataQualityAnalyzerResult: Schema_Codec<DataQualityAnalyzerResult> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DataQualityAnalyzerResult> =>
      Schema_Struct({
        Name: Schema_optionalKey(NameString),
        Description: Schema_optionalKey(DataQualityRuleResultDescription),
        EvaluationMessage: Schema_optionalKey(DataQualityRuleResultDescription),
        EvaluatedMetrics: Schema_optionalKey(EvaluatedMetricsMap),
        EvaluatedDistributions: Schema_optionalKey(EvaluatedDistributionsMap),
      }).annotate({ identifier: "DataQualityAnalyzerResult" }),
  );

export type DataQualityAnalyzerResult = {
  readonly Name?: NameString;
  readonly Description?: DataQualityRuleResultDescription;
  readonly EvaluationMessage?: DataQualityRuleResultDescription;
  readonly EvaluatedMetrics?: EvaluatedMetricsMap;
  readonly EvaluatedDistributions?: EvaluatedDistributionsMap;
};

export const ProfilingResultsOptions: Schema_Codec<ProfilingResultsOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ProfilingResultsOptions> =>
      Schema_Struct({
        WriteProfilingResultsEnabled: Schema_optionalKey(Schema_Boolean),
        CatalogTableConfig: Schema_optionalKey(CatalogTableConfigOptions),
        DistributionResults: Schema_optionalKey(DistributionResultsOptions),
      }).annotate({ identifier: "ProfilingResultsOptions" }),
  );

export type ProfilingResultsOptions = {
  readonly WriteProfilingResultsEnabled?: typeof Schema_Boolean.Type;
  readonly CatalogTableConfig?: CatalogTableConfigOptions;
  readonly DistributionResults?: DistributionResultsOptions;
};

export const EvaluationMetrics: Schema_Codec<EvaluationMetrics> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<EvaluationMetrics> =>
      Schema_Struct({
        TransformType: TransformType,
        FindMatchesMetrics: Schema_optionalKey(FindMatchesMetrics),
      }).annotate({ identifier: "EvaluationMetrics" }),
  );

export type EvaluationMetrics = {
  readonly TransformType: TransformType;
  readonly FindMatchesMetrics?: FindMatchesMetrics;
};

export const JobNodeDetails: Schema_Codec<JobNodeDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<JobNodeDetails> =>
      Schema_Struct({
        JobRuns: Schema_optionalKey(Schema_Array(JobRun)),
      }).annotate({ identifier: "JobNodeDetails" }),
  );

export type JobNodeDetails = {
  readonly JobRuns?: ReadonlyArray<JobRun>;
};

export const StatusDetails: Schema_Codec<StatusDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<StatusDetails> =>
      Schema_Struct({
        RequestedChange: Schema_optionalKey(
          Schema_suspend((): Schema_Codec<Table> => Table),
        ),
        ViewValidations: Schema_optionalKey(Schema_Array(ViewValidation)),
      }).annotate({ identifier: "StatusDetails" }),
  );

export type StatusDetails = {
  readonly RequestedChange?: Table;
  readonly ViewValidations?: ReadonlyArray<ViewValidation>;
};

export const DataSource: Schema_Codec<DataSource> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DataSource> =>
      Schema_Struct({
        GlueTable: Schema_optionalKey(GlueTable),
        DataQualityGlueTable: Schema_optionalKey(DataQualityGlueTable),
      }).annotate({ identifier: "DataSource" }),
  );

export type DataSource = {
  readonly GlueTable?: GlueTable;
  readonly DataQualityGlueTable?: DataQualityGlueTable;
};

export const IntegrationTableProperties: Schema_Codec<IntegrationTableProperties> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<IntegrationTableProperties> =>
      Schema_Struct({
        ResourceArn: String512,
        TableName: String128,
        SourceTableConfig: Schema_optionalKey(SourceTableConfig),
        TargetTableConfig: Schema_optionalKey(TargetTableConfig),
      }).annotate({ identifier: "IntegrationTableProperties" }),
  );

export type IntegrationTableProperties = {
  readonly ResourceArn: String512;
  readonly TableName: String128;
  readonly SourceTableConfig?: SourceTableConfig;
  readonly TargetTableConfig?: TargetTableConfig;
};

export const PartitionIndexDescriptor: Schema_Codec<PartitionIndexDescriptor> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<PartitionIndexDescriptor> =>
      Schema_Struct({
        IndexName: NameString,
        Keys: Schema_Array(KeySchemaElement).check(Schema_isMinLength(1)),
        IndexStatus: PartitionIndexStatus,
        BackfillErrors: Schema_optionalKey(Schema_Array(BackfillError)),
      }).annotate({ identifier: "PartitionIndexDescriptor" }),
  );

export type PartitionIndexDescriptor = {
  readonly IndexName: NameString;
  readonly Keys: ReadonlyArray<KeySchemaElement>;
  readonly IndexStatus: PartitionIndexStatus;
  readonly BackfillErrors?: ReadonlyArray<BackfillError>;
};

export const IterableFormItem: Schema_Codec<IterableFormItem> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<IterableFormItem> =>
      Schema_Struct({
        ItemId: Schema_optionalKey(Schema_String),
        ItemName: Schema_optionalKey(Schema_String),
        GlossaryTerms: Schema_optionalKey(
          Schema_Array(Schema_String).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(10),
          ),
        ),
        Forms: Schema_optionalKey(AssetFormMap),
        Attachments: Schema_optionalKey(AssetFormMap),
      }).annotate({ identifier: "IterableFormItem" }),
  );

export type IterableFormItem = {
  readonly ItemId?: typeof Schema_String.Type;
  readonly ItemName?: typeof Schema_String.Type;
  readonly GlossaryTerms?: ReadonlyArray<typeof Schema_String.Type>;
  readonly Forms?: AssetFormMap;
  readonly Attachments?: AssetFormMap;
};

export const MetadataInfoMap: Schema_Codec<MetadataInfoMap> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<MetadataInfoMap> =>
      Schema_Record(Schema_String, MetadataInfo).check(
        Schema_isPropertyNames(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_28,
          ),
        ).annotate({
          identifier: "MetadataInfoMap",
          expected: "an object with property names matching the schema",
        }),
      ),
  );

export type MetadataInfoMap = Readonly<
  Record<typeof Schema_String.Type, MetadataInfo>
>;

export const TableOptimizerConfiguration: Schema_Codec<TableOptimizerConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TableOptimizerConfiguration> =>
      Schema_Struct({
        roleArn: Schema_optionalKey(ArnString),
        enabled: Schema_optionalKey(Schema_Boolean),
        vpcConfiguration: Schema_optionalKey(TableOptimizerVpcConfiguration),
        compactionConfiguration: Schema_optionalKey(CompactionConfiguration),
        retentionConfiguration: Schema_optionalKey(RetentionConfiguration),
        orphanFileDeletionConfiguration: Schema_optionalKey(
          OrphanFileDeletionConfiguration,
        ),
      }).annotate({ identifier: "TableOptimizerConfiguration" }),
  );

export type TableOptimizerConfiguration = {
  readonly roleArn?: ArnString;
  readonly enabled?: typeof Schema_Boolean.Type;
  readonly vpcConfiguration?: TableOptimizerVpcConfiguration;
  readonly compactionConfiguration?: CompactionConfiguration;
  readonly retentionConfiguration?: RetentionConfiguration;
  readonly orphanFileDeletionConfiguration?: OrphanFileDeletionConfiguration;
};

export const StorageDescriptor: Schema_Codec<StorageDescriptor> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<StorageDescriptor> =>
      Schema_Struct({
        Columns: Schema_optionalKey(Schema_Array(Column)),
        Location: Schema_optionalKey(LocationString),
        AdditionalLocations: Schema_optionalKey(Schema_Array(LocationString)),
        InputFormat: Schema_optionalKey(FormatString),
        OutputFormat: Schema_optionalKey(FormatString),
        Compressed: Schema_optionalKey(
          Schema_Boolean.annotate({ default: false }),
        ),
        NumberOfBuckets: Schema_optionalKey(
          Schema_Number.annotate({ format: "int32", default: 0 }).check(
            Schema_isInt(),
          ),
        ),
        SerdeInfo: Schema_optionalKey(SerDeInfo),
        BucketColumns: Schema_optionalKey(Schema_Array(NameString)),
        SortColumns: Schema_optionalKey(Schema_Array(Order)),
        Parameters: Schema_optionalKey(ParametersMap),
        SkewedInfo: Schema_optionalKey(SkewedInfo),
        StoredAsSubDirectories: Schema_optionalKey(
          Schema_Boolean.annotate({ default: false }),
        ),
        SchemaReference: Schema_optionalKey(SchemaReference),
      }).annotate({ identifier: "StorageDescriptor" }),
  );

export type StorageDescriptor = {
  readonly Columns?: ReadonlyArray<Column>;
  readonly Location?: LocationString;
  readonly AdditionalLocations?: ReadonlyArray<LocationString>;
  readonly InputFormat?: FormatString;
  readonly OutputFormat?: FormatString;
  readonly Compressed?: typeof Schema_Boolean.Type;
  readonly NumberOfBuckets?: typeof Schema_Number.Type;
  readonly SerdeInfo?: SerDeInfo;
  readonly BucketColumns?: ReadonlyArray<NameString>;
  readonly SortColumns?: ReadonlyArray<Order>;
  readonly Parameters?: ParametersMap;
  readonly SkewedInfo?: SkewedInfo;
  readonly StoredAsSubDirectories?: typeof Schema_Boolean.Type;
  readonly SchemaReference?: SchemaReference;
};

export const CatalogProperties: Schema_Codec<CatalogProperties> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CatalogProperties> =>
      Schema_Struct({
        DataLakeAccessProperties: Schema_optionalKey(DataLakeAccessProperties),
        IcebergOptimizationProperties: Schema_optionalKey(
          IcebergOptimizationProperties,
        ),
        CustomProperties: Schema_optionalKey(ParametersMap),
      }).annotate({ identifier: "CatalogProperties" }),
  );

export type CatalogProperties = {
  readonly DataLakeAccessProperties?: DataLakeAccessProperties;
  readonly IcebergOptimizationProperties?: IcebergOptimizationProperties;
  readonly CustomProperties?: ParametersMap;
};

export const CatalogPropertiesOutput: Schema_Codec<CatalogPropertiesOutput> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CatalogPropertiesOutput> =>
      Schema_Struct({
        DataLakeAccessProperties: Schema_optionalKey(
          DataLakeAccessPropertiesOutput,
        ),
        IcebergOptimizationProperties: Schema_optionalKey(
          IcebergOptimizationPropertiesOutput,
        ),
        CustomProperties: Schema_optionalKey(ParametersMap),
      }).annotate({ identifier: "CatalogPropertiesOutput" }),
  );

export type CatalogPropertiesOutput = {
  readonly DataLakeAccessProperties?: DataLakeAccessPropertiesOutput;
  readonly IcebergOptimizationProperties?: IcebergOptimizationPropertiesOutput;
  readonly CustomProperties?: ParametersMap;
};

export const Crawler: Schema_Codec<Crawler> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<Crawler> =>
    Schema_Struct({
      Name: Schema_optionalKey(NameString),
      Role: Schema_optionalKey(Schema_String),
      Targets: Schema_optionalKey(CrawlerTargets),
      DatabaseName: Schema_optionalKey(Schema_String),
      Description: Schema_optionalKey(DescriptionString),
      Classifiers: Schema_optionalKey(Schema_Array(NameString)),
      RecrawlPolicy: Schema_optionalKey(RecrawlPolicy),
      SchemaChangePolicy: Schema_optionalKey(SchemaChangePolicy),
      LineageConfiguration: Schema_optionalKey(LineageConfiguration),
      State: Schema_optionalKey(CrawlerState),
      TablePrefix: Schema_optionalKey(TablePrefix),
      Schedule: Schema_optionalKey(Schedule),
      CrawlElapsedTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64", default: 0 }).check(
          Schema_isInt(),
        ),
      ),
      CreationTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastUpdated: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastCrawl: Schema_optionalKey(LastCrawlInfo),
      Version: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64", default: 0 }).check(
          Schema_isInt(),
        ),
      ),
      Configuration: Schema_optionalKey(Schema_String),
      CrawlerSecurityConfiguration: Schema_optionalKey(
        CrawlerSecurityConfiguration,
      ),
      LakeFormationConfiguration: Schema_optionalKey(
        LakeFormationConfiguration,
      ),
      CatalogId: Schema_optionalKey(CatalogIdString),
    }).annotate({ identifier: "Crawler" }),
);

export type Crawler = {
  readonly Name?: NameString;
  readonly Role?: typeof Schema_String.Type;
  readonly Targets?: CrawlerTargets;
  readonly DatabaseName?: typeof Schema_String.Type;
  readonly Description?: DescriptionString;
  readonly Classifiers?: ReadonlyArray<NameString>;
  readonly RecrawlPolicy?: RecrawlPolicy;
  readonly SchemaChangePolicy?: SchemaChangePolicy;
  readonly LineageConfiguration?: LineageConfiguration;
  readonly State?: CrawlerState;
  readonly TablePrefix?: TablePrefix;
  readonly Schedule?: Schedule;
  readonly CrawlElapsedTime?: typeof Schema_Number.Type;
  readonly CreationTime?: typeof Schema_Number.Type;
  readonly LastUpdated?: typeof Schema_Number.Type;
  readonly LastCrawl?: LastCrawlInfo;
  readonly Version?: typeof Schema_Number.Type;
  readonly Configuration?: typeof Schema_String.Type;
  readonly CrawlerSecurityConfiguration?: CrawlerSecurityConfiguration;
  readonly LakeFormationConfiguration?: LakeFormationConfiguration;
  readonly CatalogId?: CatalogIdString;
};

export const SecurityConfiguration: Schema_Codec<SecurityConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SecurityConfiguration> =>
      Schema_Struct({
        Name: Schema_optionalKey(NameString),
        CreatedTimeStamp: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        EncryptionConfiguration: Schema_optionalKey(EncryptionConfiguration),
      }).annotate({ identifier: "SecurityConfiguration" }),
  );

export type SecurityConfiguration = {
  readonly Name?: NameString;
  readonly CreatedTimeStamp?: typeof Schema_Number.Type;
  readonly EncryptionConfiguration?: EncryptionConfiguration;
};

export const Trigger: Schema_Codec<Trigger> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<Trigger> =>
    Schema_Struct({
      Name: Schema_optionalKey(NameString),
      WorkflowName: Schema_optionalKey(NameString),
      Id: Schema_optionalKey(IdString),
      Type: Schema_optionalKey(TriggerType),
      State: Schema_optionalKey(TriggerState),
      Description: Schema_optionalKey(DescriptionString),
      Schedule: Schema_optionalKey(Schema_String),
      Actions: Schema_optionalKey(Schema_Array(Action)),
      Predicate: Schema_optionalKey(Predicate),
      EventBatchingCondition: Schema_optionalKey(EventBatchingCondition),
    }).annotate({ identifier: "Trigger" }),
);

export type Trigger = {
  readonly Name?: NameString;
  readonly WorkflowName?: NameString;
  readonly Id?: IdString;
  readonly Type?: TriggerType;
  readonly State?: TriggerState;
  readonly Description?: DescriptionString;
  readonly Schedule?: typeof Schema_String.Type;
  readonly Actions?: ReadonlyArray<Action>;
  readonly Predicate?: Predicate;
  readonly EventBatchingCondition?: EventBatchingCondition;
};

export const TriggerUpdate: Schema_Codec<TriggerUpdate> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TriggerUpdate> =>
      Schema_Struct({
        Name: Schema_optionalKey(NameString),
        Description: Schema_optionalKey(DescriptionString),
        Schedule: Schema_optionalKey(Schema_String),
        Actions: Schema_optionalKey(Schema_Array(Action)),
        Predicate: Schema_optionalKey(Predicate),
        EventBatchingCondition: Schema_optionalKey(EventBatchingCondition),
      }).annotate({ identifier: "TriggerUpdate" }),
  );

export type TriggerUpdate = {
  readonly Name?: NameString;
  readonly Description?: DescriptionString;
  readonly Schedule?: typeof Schema_String.Type;
  readonly Actions?: ReadonlyArray<Action>;
  readonly Predicate?: Predicate;
  readonly EventBatchingCondition?: EventBatchingCondition;
};

export const ConnectorOAuth2Properties: Schema_Codec<ConnectorOAuth2Properties> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ConnectorOAuth2Properties> =>
      Schema_Struct({
        OAuth2GrantType: ConnectorOAuth2GrantType,
        ClientCredentialsProperties: Schema_optionalKey(
          ClientCredentialsProperties,
        ),
        JWTBearerProperties: Schema_optionalKey(JWTBearerProperties),
        AuthorizationCodeProperties: Schema_optionalKey(
          ConnectorAuthorizationCodeProperties,
        ),
      }).annotate({ identifier: "ConnectorOAuth2Properties" }),
  );

export type ConnectorOAuth2Properties = {
  readonly OAuth2GrantType: ConnectorOAuth2GrantType;
  readonly ClientCredentialsProperties?: ClientCredentialsProperties;
  readonly JWTBearerProperties?: JWTBearerProperties;
  readonly AuthorizationCodeProperties?: ConnectorAuthorizationCodeProperties;
};

export const DatabaseInput: Schema_Codec<DatabaseInput> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DatabaseInput> =>
      Schema_Struct({
        Name: NameString,
        Description: Schema_optionalKey(DescriptionString),
        LocationUri: Schema_optionalKey(URI),
        Parameters: Schema_optionalKey(ParametersMap),
        CreateTableDefaultPermissions: Schema_optionalKey(
          Schema_Array(PrincipalPermissions),
        ),
        TargetDatabase: Schema_optionalKey(DatabaseIdentifier),
        FederatedDatabase: Schema_optionalKey(FederatedDatabase),
      }).annotate({ identifier: "DatabaseInput" }),
  );

export type DatabaseInput = {
  readonly Name: NameString;
  readonly Description?: DescriptionString;
  readonly LocationUri?: URI;
  readonly Parameters?: ParametersMap;
  readonly CreateTableDefaultPermissions?: ReadonlyArray<PrincipalPermissions>;
  readonly TargetDatabase?: DatabaseIdentifier;
  readonly FederatedDatabase?: FederatedDatabase;
};

export const Database: Schema_Codec<Database> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<Database> =>
    Schema_Struct({
      Name: NameString,
      Description: Schema_optionalKey(DescriptionString),
      LocationUri: Schema_optionalKey(URI),
      Parameters: Schema_optionalKey(ParametersMap),
      CreateTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CreateTableDefaultPermissions: Schema_optionalKey(
        Schema_Array(PrincipalPermissions),
      ),
      TargetDatabase: Schema_optionalKey(DatabaseIdentifier),
      CatalogId: Schema_optionalKey(CatalogIdString),
      FederatedDatabase: Schema_optionalKey(FederatedDatabase),
    }).annotate({ identifier: "Database" }),
);

export type Database = {
  readonly Name: NameString;
  readonly Description?: DescriptionString;
  readonly LocationUri?: URI;
  readonly Parameters?: ParametersMap;
  readonly CreateTime?: typeof Schema_Number.Type;
  readonly CreateTableDefaultPermissions?: ReadonlyArray<PrincipalPermissions>;
  readonly TargetDatabase?: DatabaseIdentifier;
  readonly CatalogId?: CatalogIdString;
  readonly FederatedDatabase?: FederatedDatabase;
};

export const AmazonRedshiftSource: Schema_Codec<AmazonRedshiftSource> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AmazonRedshiftSource> =>
      Schema_Struct({
        Name: Schema_optionalKey(NodeName),
        Data: Schema_optionalKey(AmazonRedshiftNodeData),
      }).annotate({ identifier: "AmazonRedshiftSource" }),
  );

export type AmazonRedshiftSource = {
  readonly Name?: NodeName;
  readonly Data?: AmazonRedshiftNodeData;
};

export const AmazonRedshiftTarget: Schema_Codec<AmazonRedshiftTarget> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AmazonRedshiftTarget> =>
      Schema_Struct({
        Name: Schema_optionalKey(NodeName),
        Data: Schema_optionalKey(AmazonRedshiftNodeData),
        Inputs: Schema_optionalKey(
          Schema_Array(NodeId).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(1),
          ),
        ),
      }).annotate({ identifier: "AmazonRedshiftTarget" }),
  );

export type AmazonRedshiftTarget = {
  readonly Name?: NodeName;
  readonly Data?: AmazonRedshiftNodeData;
  readonly Inputs?: ReadonlyArray<NodeId>;
};

export const SnowflakeTarget: Schema_Codec<SnowflakeTarget> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SnowflakeTarget> =>
      Schema_Struct({
        Name: NodeName,
        Data: SnowflakeNodeData,
        Inputs: Schema_optionalKey(
          Schema_Array(NodeId).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(1),
          ),
        ),
      }).annotate({ identifier: "SnowflakeTarget" }),
  );

export type SnowflakeTarget = {
  readonly Name: NodeName;
  readonly Data: SnowflakeNodeData;
  readonly Inputs?: ReadonlyArray<NodeId>;
};

export const DropNullFields: Schema_Codec<DropNullFields> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DropNullFields> =>
      Schema_Struct({
        Name: NodeName,
        Inputs: Schema_Array(NodeId).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
        NullCheckBoxList: Schema_optionalKey(NullCheckBoxList),
        NullTextList: Schema_optionalKey(
          Schema_Array(NullValueField).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(50),
          ),
        ),
      }).annotate({ identifier: "DropNullFields" }),
  );

export type DropNullFields = {
  readonly Name: NodeName;
  readonly Inputs: ReadonlyArray<NodeId>;
  readonly NullCheckBoxList?: NullCheckBoxList;
  readonly NullTextList?: ReadonlyArray<NullValueField>;
};

export const ProfileConfiguration: Schema_Codec<ProfileConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ProfileConfiguration> =>
      Schema_Struct({
        SessionConfiguration: Schema_optionalKey(ConfigurationMap),
        JobConfiguration: Schema_optionalKey(ConfigurationMap),
      }).annotate({ identifier: "ProfileConfiguration" }),
  );

export type ProfileConfiguration = {
  readonly SessionConfiguration?: ConfigurationMap;
  readonly JobConfiguration?: ConfigurationMap;
};

export const PropertiesMap: Schema_Codec<PropertiesMap> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<PropertiesMap> =>
      Schema_Record(Schema_String, Property).check(
        Schema_isPropertyNames(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
          ),
        ).annotate({
          identifier: "PropertiesMap",
          expected: "an object with property names matching the schema",
        }),
      ),
  );

export type PropertiesMap = Readonly<
  Record<typeof Schema_String.Type, Property>
>;

export const CursorConfiguration: Schema_Codec<CursorConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CursorConfiguration> =>
      Schema_Struct({
        NextPage: ExtractedParameter,
        LimitParameter: Schema_optionalKey(ExtractedParameter),
      }).annotate({ identifier: "CursorConfiguration" }),
  );

export type CursorConfiguration = {
  readonly NextPage: ExtractedParameter;
  readonly LimitParameter?: ExtractedParameter;
};

export const OffsetConfiguration: Schema_Codec<OffsetConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<OffsetConfiguration> =>
      Schema_Struct({
        OffsetParameter: ExtractedParameter,
        LimitParameter: ExtractedParameter,
      }).annotate({ identifier: "OffsetConfiguration" }),
  );

export type OffsetConfiguration = {
  readonly OffsetParameter: ExtractedParameter;
  readonly LimitParameter: ExtractedParameter;
};

export const FieldDefinitionMap: Schema_Codec<FieldDefinitionMap> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FieldDefinitionMap> =>
      Schema_Record(Schema_String, FieldDefinition).check(
        Schema_isPropertyNames(
          Schema_String.check(Schema_isMinLength(1)),
        ).annotate({
          identifier: "FieldDefinitionMap",
          expected: "an object with property names matching the schema",
        }),
      ),
  );

export type FieldDefinitionMap = Readonly<
  Record<typeof Schema_String.Type, FieldDefinition>
>;

export const ColumnStatistics: Schema_Codec<ColumnStatistics> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ColumnStatistics> =>
      Schema_Struct({
        ColumnName: NameString,
        ColumnType: TypeString,
        AnalyzedTime: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
        StatisticsData: ColumnStatisticsData,
      }).annotate({ identifier: "ColumnStatistics" }),
  );

export type ColumnStatistics = {
  readonly ColumnName: NameString;
  readonly ColumnType: TypeString;
  readonly AnalyzedTime: typeof Schema_Number.Type;
  readonly StatisticsData: ColumnStatisticsData;
};

export const SearchFilterClause: Schema_Codec<SearchFilterClause> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SearchFilterClause> =>
      Schema_Union(
        [
          Schema_Struct({
            AndAllFilters: Schema_Array(
              Schema_suspend(
                (): Schema_Codec<SearchFilterClause> => SearchFilterClause,
              ),
            ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
          }).annotate({ title: "AndAllFilters" }),
          Schema_Struct({
            OrAnyFilters: Schema_Array(
              Schema_suspend(
                (): Schema_Codec<SearchFilterClause> => SearchFilterClause,
              ),
            ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
          }).annotate({ title: "OrAnyFilters" }),
          Schema_Struct({
            AttributeFilter: SearchAttributeFilter,
          }).annotate({ title: "AttributeFilter" }),
          Schema_Struct({
            MapFilter: SearchMapFilter,
          }).annotate({ title: "MapFilter" }),
        ],
        {
          mode: "oneOf",
        },
      ).annotate({ identifier: "SearchFilterClause" }),
  );

export type SearchFilterClause =
  | {
      readonly AndAllFilters: ReadonlyArray<SearchFilterClause>;
    }
  | {
      readonly OrAnyFilters: ReadonlyArray<SearchFilterClause>;
    }
  | {
      readonly AttributeFilter: SearchAttributeFilter;
    }
  | {
      readonly MapFilter: SearchMapFilter;
    };

export const AuthenticationConfiguration: Schema_Codec<AuthenticationConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AuthenticationConfiguration> =>
      Schema_Struct({
        AuthenticationType: Schema_optionalKey(AuthenticationType),
        SecretArn: Schema_optionalKey(SecretArn),
        KmsKeyArn: Schema_optionalKey(KmsKeyArn),
        OAuth2Properties: Schema_optionalKey(OAuth2Properties),
      }).annotate({ identifier: "AuthenticationConfiguration" }),
  );

export type AuthenticationConfiguration = {
  readonly AuthenticationType?: AuthenticationType;
  readonly SecretArn?: SecretArn;
  readonly KmsKeyArn?: KmsKeyArn;
  readonly OAuth2Properties?: OAuth2Properties;
};

export const AuthenticationConfigurationInput: Schema_Codec<AuthenticationConfigurationInput> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AuthenticationConfigurationInput> =>
      Schema_Struct({
        AuthenticationType: Schema_optionalKey(AuthenticationType),
        OAuth2Properties: Schema_optionalKey(OAuth2PropertiesInput),
        SecretArn: Schema_optionalKey(SecretArn),
        KmsKeyArn: Schema_optionalKey(KmsKeyArn),
        BasicAuthenticationCredentials: Schema_optionalKey(
          BasicAuthenticationCredentials,
        ),
        CustomAuthenticationCredentials: Schema_optionalKey(CredentialMap),
      }).annotate({ identifier: "AuthenticationConfigurationInput" }),
  );

export type AuthenticationConfigurationInput = {
  readonly AuthenticationType?: AuthenticationType;
  readonly OAuth2Properties?: OAuth2PropertiesInput;
  readonly SecretArn?: SecretArn;
  readonly KmsKeyArn?: KmsKeyArn;
  readonly BasicAuthenticationCredentials?: BasicAuthenticationCredentials;
  readonly CustomAuthenticationCredentials?: CredentialMap;
};

export const IcebergTableMetadata: Schema_Codec<IcebergTableMetadata> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<IcebergTableMetadata> =>
      Schema_Struct({
        FormatVersion: Schema_optionalKey(VersionString),
        TableUuid: Schema_optionalKey(TableIdString),
        Location: Schema_optionalKey(LocationString),
        Properties: Schema_optionalKey(StringToStringMap),
        Schemas: Schema_optionalKey(Schema_Array(IcebergSchema)),
        CurrentSchemaId: Schema_optionalKey(
          Schema_Number.annotate({ format: "int32", default: 0 }).check(
            Schema_isInt(),
          ),
        ),
        LastColumnId: Schema_optionalKey(
          Schema_Number.annotate({ format: "int32", default: 0 }).check(
            Schema_isInt(),
          ),
        ),
        PartitionSpecs: Schema_optionalKey(Schema_Array(IcebergPartitionSpec)),
        DefaultSpecId: Schema_optionalKey(
          Schema_Number.annotate({ format: "int32", default: 0 }).check(
            Schema_isInt(),
          ),
        ),
        LastPartitionId: Schema_optionalKey(
          Schema_Number.annotate({ format: "int32", default: 0 }).check(
            Schema_isInt(),
          ),
        ),
        SortOrders: Schema_optionalKey(Schema_Array(IcebergSortOrder)),
        DefaultSortOrderId: Schema_optionalKey(
          Schema_Number.annotate({ format: "int32", default: 0 }).check(
            Schema_isInt(),
          ),
        ),
      }).annotate({ identifier: "IcebergTableMetadata" }),
  );

export type IcebergTableMetadata = {
  readonly FormatVersion?: VersionString;
  readonly TableUuid?: TableIdString;
  readonly Location?: LocationString;
  readonly Properties?: StringToStringMap;
  readonly Schemas?: ReadonlyArray<IcebergSchema>;
  readonly CurrentSchemaId?: typeof Schema_Number.Type;
  readonly LastColumnId?: typeof Schema_Number.Type;
  readonly PartitionSpecs?: ReadonlyArray<IcebergPartitionSpec>;
  readonly DefaultSpecId?: typeof Schema_Number.Type;
  readonly LastPartitionId?: typeof Schema_Number.Type;
  readonly SortOrders?: ReadonlyArray<IcebergSortOrder>;
  readonly DefaultSortOrderId?: typeof Schema_Number.Type;
};

export const CreateIcebergTableInput: Schema_Codec<CreateIcebergTableInput> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CreateIcebergTableInput> =>
      Schema_Struct({
        Location: LocationString,
        Schema: IcebergSchema,
        PartitionSpec: Schema_optionalKey(IcebergPartitionSpec),
        WriteOrder: Schema_optionalKey(IcebergSortOrder),
        Properties: Schema_optionalKey(StringToStringMap),
      }).annotate({ identifier: "CreateIcebergTableInput" }),
  );

export type CreateIcebergTableInput = {
  readonly Location: LocationString;
  readonly Schema: IcebergSchema;
  readonly PartitionSpec?: IcebergPartitionSpec;
  readonly WriteOrder?: IcebergSortOrder;
  readonly Properties?: StringToStringMap;
};

export const IcebergTableUpdate: Schema_Codec<IcebergTableUpdate> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<IcebergTableUpdate> =>
      Schema_Struct({
        Schema: IcebergSchema,
        PartitionSpec: Schema_optionalKey(IcebergPartitionSpec),
        SortOrder: Schema_optionalKey(IcebergSortOrder),
        Location: LocationString,
        Properties: Schema_optionalKey(StringToStringMap),
        Action: Schema_optionalKey(IcebergUpdateAction),
        EncryptionKey: Schema_optionalKey(IcebergEncryptedKey),
        KeyId: Schema_optionalKey(EncryptionKeyIdString),
      }).annotate({ identifier: "IcebergTableUpdate" }),
  );

export type IcebergTableUpdate = {
  readonly Schema: IcebergSchema;
  readonly PartitionSpec?: IcebergPartitionSpec;
  readonly SortOrder?: IcebergSortOrder;
  readonly Location: LocationString;
  readonly Properties?: StringToStringMap;
  readonly Action?: IcebergUpdateAction;
  readonly EncryptionKey?: IcebergEncryptedKey;
  readonly KeyId?: EncryptionKeyIdString;
};

export const AthenaConnectorSource: Schema_Codec<AthenaConnectorSource> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AthenaConnectorSource> =>
      Schema_Struct({
        Name: NodeName,
        ConnectionName: EnclosedInStringProperty,
        ConnectorName: EnclosedInStringProperty,
        ConnectionType: EnclosedInStringProperty,
        ConnectionTable: Schema_optionalKey(EnclosedInStringPropertyWithQuote),
        SchemaName: EnclosedInStringProperty,
        OutputSchemas: Schema_optionalKey(Schema_Array(GlueSchema)),
      }).annotate({ identifier: "AthenaConnectorSource" }),
  );

export type AthenaConnectorSource = {
  readonly Name: NodeName;
  readonly ConnectionName: EnclosedInStringProperty;
  readonly ConnectorName: EnclosedInStringProperty;
  readonly ConnectionType: EnclosedInStringProperty;
  readonly ConnectionTable?: EnclosedInStringPropertyWithQuote;
  readonly SchemaName: EnclosedInStringProperty;
  readonly OutputSchemas?: ReadonlyArray<GlueSchema>;
};

export const SparkConnectorSource: Schema_Codec<SparkConnectorSource> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SparkConnectorSource> =>
      Schema_Struct({
        Name: NodeName,
        ConnectionName: EnclosedInStringProperty,
        ConnectorName: EnclosedInStringProperty,
        ConnectionType: EnclosedInStringProperty,
        AdditionalOptions: Schema_optionalKey(AdditionalOptions),
        OutputSchemas: Schema_optionalKey(Schema_Array(GlueSchema)),
      }).annotate({ identifier: "SparkConnectorSource" }),
  );

export type SparkConnectorSource = {
  readonly Name: NodeName;
  readonly ConnectionName: EnclosedInStringProperty;
  readonly ConnectorName: EnclosedInStringProperty;
  readonly ConnectionType: EnclosedInStringProperty;
  readonly AdditionalOptions?: AdditionalOptions;
  readonly OutputSchemas?: ReadonlyArray<GlueSchema>;
};

export const CatalogSource: Schema_Codec<CatalogSource> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CatalogSource> =>
      Schema_Struct({
        Name: NodeName,
        Database: EnclosedInStringProperty,
        Table: EnclosedInStringProperty,
        PartitionPredicate: Schema_optionalKey(EnclosedInStringProperty),
        OutputSchemas: Schema_optionalKey(Schema_Array(GlueSchema)),
      }).annotate({ identifier: "CatalogSource" }),
  );

export type CatalogSource = {
  readonly Name: NodeName;
  readonly Database: EnclosedInStringProperty;
  readonly Table: EnclosedInStringProperty;
  readonly PartitionPredicate?: EnclosedInStringProperty;
  readonly OutputSchemas?: ReadonlyArray<GlueSchema>;
};

export const S3CsvSource: Schema_Codec<S3CsvSource> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<S3CsvSource> =>
      Schema_Struct({
        Name: NodeName,
        Paths: Schema_Array(EnclosedInStringProperty),
        CompressionType: Schema_optionalKey(CompressionType),
        Exclusions: Schema_optionalKey(Schema_Array(EnclosedInStringProperty)),
        GroupSize: Schema_optionalKey(EnclosedInStringProperty),
        GroupFiles: Schema_optionalKey(EnclosedInStringProperty),
        Recurse: Schema_optionalKey(Schema_Boolean),
        MaxBand: Schema_optionalKey(
          Schema_Number.annotate({ format: "int32" }).check(
            Schema_isInt(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        MaxFilesInBand: Schema_optionalKey(
          Schema_Number.annotate({ format: "int32" }).check(
            Schema_isInt(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        AdditionalOptions: Schema_optionalKey(S3DirectSourceAdditionalOptions),
        Separator: Separator,
        Escaper: Schema_optionalKey(EnclosedInStringPropertyWithQuote),
        QuoteChar: QuoteChar,
        Multiline: Schema_optionalKey(Schema_Boolean),
        WithHeader: Schema_optionalKey(Schema_Boolean),
        WriteHeader: Schema_optionalKey(Schema_Boolean),
        SkipFirst: Schema_optionalKey(Schema_Boolean),
        OptimizePerformance: Schema_optionalKey(
          Schema_Boolean.annotate({ default: false }),
        ),
        OutputSchemas: Schema_optionalKey(Schema_Array(GlueSchema)),
      }).annotate({ identifier: "S3CsvSource" }),
  );

export type S3CsvSource = {
  readonly Name: NodeName;
  readonly Paths: ReadonlyArray<EnclosedInStringProperty>;
  readonly CompressionType?: CompressionType;
  readonly Exclusions?: ReadonlyArray<EnclosedInStringProperty>;
  readonly GroupSize?: EnclosedInStringProperty;
  readonly GroupFiles?: EnclosedInStringProperty;
  readonly Recurse?: typeof Schema_Boolean.Type;
  readonly MaxBand?: typeof Schema_Number.Type;
  readonly MaxFilesInBand?: typeof Schema_Number.Type;
  readonly AdditionalOptions?: S3DirectSourceAdditionalOptions;
  readonly Separator: Separator;
  readonly Escaper?: EnclosedInStringPropertyWithQuote;
  readonly QuoteChar: QuoteChar;
  readonly Multiline?: typeof Schema_Boolean.Type;
  readonly WithHeader?: typeof Schema_Boolean.Type;
  readonly WriteHeader?: typeof Schema_Boolean.Type;
  readonly SkipFirst?: typeof Schema_Boolean.Type;
  readonly OptimizePerformance?: typeof Schema_Boolean.Type;
  readonly OutputSchemas?: ReadonlyArray<GlueSchema>;
};

export const S3JsonSource: Schema_Codec<S3JsonSource> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<S3JsonSource> =>
      Schema_Struct({
        Name: NodeName,
        Paths: Schema_Array(EnclosedInStringProperty),
        CompressionType: Schema_optionalKey(CompressionType),
        Exclusions: Schema_optionalKey(Schema_Array(EnclosedInStringProperty)),
        GroupSize: Schema_optionalKey(EnclosedInStringProperty),
        GroupFiles: Schema_optionalKey(EnclosedInStringProperty),
        Recurse: Schema_optionalKey(Schema_Boolean),
        MaxBand: Schema_optionalKey(
          Schema_Number.annotate({ format: "int32" }).check(
            Schema_isInt(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        MaxFilesInBand: Schema_optionalKey(
          Schema_Number.annotate({ format: "int32" }).check(
            Schema_isInt(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        AdditionalOptions: Schema_optionalKey(S3DirectSourceAdditionalOptions),
        JsonPath: Schema_optionalKey(EnclosedInStringProperty),
        Multiline: Schema_optionalKey(Schema_Boolean),
        OutputSchemas: Schema_optionalKey(Schema_Array(GlueSchema)),
      }).annotate({ identifier: "S3JsonSource" }),
  );

export type S3JsonSource = {
  readonly Name: NodeName;
  readonly Paths: ReadonlyArray<EnclosedInStringProperty>;
  readonly CompressionType?: CompressionType;
  readonly Exclusions?: ReadonlyArray<EnclosedInStringProperty>;
  readonly GroupSize?: EnclosedInStringProperty;
  readonly GroupFiles?: EnclosedInStringProperty;
  readonly Recurse?: typeof Schema_Boolean.Type;
  readonly MaxBand?: typeof Schema_Number.Type;
  readonly MaxFilesInBand?: typeof Schema_Number.Type;
  readonly AdditionalOptions?: S3DirectSourceAdditionalOptions;
  readonly JsonPath?: EnclosedInStringProperty;
  readonly Multiline?: typeof Schema_Boolean.Type;
  readonly OutputSchemas?: ReadonlyArray<GlueSchema>;
};

export const S3ParquetSource: Schema_Codec<S3ParquetSource> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<S3ParquetSource> =>
      Schema_Struct({
        Name: NodeName,
        Paths: Schema_Array(EnclosedInStringProperty),
        CompressionType: Schema_optionalKey(ParquetCompressionType),
        Exclusions: Schema_optionalKey(Schema_Array(EnclosedInStringProperty)),
        GroupSize: Schema_optionalKey(EnclosedInStringProperty),
        GroupFiles: Schema_optionalKey(EnclosedInStringProperty),
        Recurse: Schema_optionalKey(Schema_Boolean),
        MaxBand: Schema_optionalKey(
          Schema_Number.annotate({ format: "int32" }).check(
            Schema_isInt(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        MaxFilesInBand: Schema_optionalKey(
          Schema_Number.annotate({ format: "int32" }).check(
            Schema_isInt(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        AdditionalOptions: Schema_optionalKey(S3DirectSourceAdditionalOptions),
        OutputSchemas: Schema_optionalKey(Schema_Array(GlueSchema)),
      }).annotate({ identifier: "S3ParquetSource" }),
  );

export type S3ParquetSource = {
  readonly Name: NodeName;
  readonly Paths: ReadonlyArray<EnclosedInStringProperty>;
  readonly CompressionType?: ParquetCompressionType;
  readonly Exclusions?: ReadonlyArray<EnclosedInStringProperty>;
  readonly GroupSize?: EnclosedInStringProperty;
  readonly GroupFiles?: EnclosedInStringProperty;
  readonly Recurse?: typeof Schema_Boolean.Type;
  readonly MaxBand?: typeof Schema_Number.Type;
  readonly MaxFilesInBand?: typeof Schema_Number.Type;
  readonly AdditionalOptions?: S3DirectSourceAdditionalOptions;
  readonly OutputSchemas?: ReadonlyArray<GlueSchema>;
};

export const JDBCConnectorTarget: Schema_Codec<JDBCConnectorTarget> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<JDBCConnectorTarget> =>
      Schema_Struct({
        Name: NodeName,
        Inputs: Schema_Array(NodeId).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
        ConnectionName: EnclosedInStringProperty,
        ConnectionTable: EnclosedInStringPropertyWithQuote,
        ConnectorName: EnclosedInStringProperty,
        ConnectionType: EnclosedInStringProperty,
        AdditionalOptions: Schema_optionalKey(AdditionalOptions),
        OutputSchemas: Schema_optionalKey(Schema_Array(GlueSchema)),
      }).annotate({ identifier: "JDBCConnectorTarget" }),
  );

export type JDBCConnectorTarget = {
  readonly Name: NodeName;
  readonly Inputs: ReadonlyArray<NodeId>;
  readonly ConnectionName: EnclosedInStringProperty;
  readonly ConnectionTable: EnclosedInStringPropertyWithQuote;
  readonly ConnectorName: EnclosedInStringProperty;
  readonly ConnectionType: EnclosedInStringProperty;
  readonly AdditionalOptions?: AdditionalOptions;
  readonly OutputSchemas?: ReadonlyArray<GlueSchema>;
};

export const SparkConnectorTarget: Schema_Codec<SparkConnectorTarget> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SparkConnectorTarget> =>
      Schema_Struct({
        Name: NodeName,
        Inputs: Schema_Array(NodeId).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
        ConnectionName: EnclosedInStringProperty,
        ConnectorName: EnclosedInStringProperty,
        ConnectionType: EnclosedInStringProperty,
        AdditionalOptions: Schema_optionalKey(AdditionalOptions),
        OutputSchemas: Schema_optionalKey(Schema_Array(GlueSchema)),
      }).annotate({ identifier: "SparkConnectorTarget" }),
  );

export type SparkConnectorTarget = {
  readonly Name: NodeName;
  readonly Inputs: ReadonlyArray<NodeId>;
  readonly ConnectionName: EnclosedInStringProperty;
  readonly ConnectorName: EnclosedInStringProperty;
  readonly ConnectionType: EnclosedInStringProperty;
  readonly AdditionalOptions?: AdditionalOptions;
  readonly OutputSchemas?: ReadonlyArray<GlueSchema>;
};

export const S3DirectTarget: Schema_Codec<S3DirectTarget> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<S3DirectTarget> =>
      Schema_Struct({
        Name: NodeName,
        Inputs: Schema_Array(NodeId).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
        PartitionKeys: Schema_optionalKey(
          Schema_Array(Schema_Array(EnclosedInStringProperty)),
        ),
        Path: EnclosedInStringProperty,
        Compression: Schema_optionalKey(EnclosedInStringProperty),
        NumberTargetPartitions: Schema_optionalKey(Schema_String),
        Format: TargetFormat,
        SchemaChangePolicy: Schema_optionalKey(DirectSchemaChangePolicy),
        AutoDataQuality: Schema_optionalKey(AutoDataQuality),
        OutputSchemas: Schema_optionalKey(Schema_Array(GlueSchema)),
      }).annotate({ identifier: "S3DirectTarget" }),
  );

export type S3DirectTarget = {
  readonly Name: NodeName;
  readonly Inputs: ReadonlyArray<NodeId>;
  readonly PartitionKeys?: ReadonlyArray<
    ReadonlyArray<EnclosedInStringProperty>
  >;
  readonly Path: EnclosedInStringProperty;
  readonly Compression?: EnclosedInStringProperty;
  readonly NumberTargetPartitions?: typeof Schema_String.Type;
  readonly Format: TargetFormat;
  readonly SchemaChangePolicy?: DirectSchemaChangePolicy;
  readonly AutoDataQuality?: AutoDataQuality;
  readonly OutputSchemas?: ReadonlyArray<GlueSchema>;
};

export const CustomCode: Schema_Codec<CustomCode> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CustomCode> =>
      Schema_Struct({
        Name: NodeName,
        Inputs: Schema_Array(NodeId).check(Schema_isMinLength(1)),
        Code: ExtendedString,
        ClassName: EnclosedInStringProperty,
        OutputSchemas: Schema_optionalKey(Schema_Array(GlueSchema)),
      }).annotate({ identifier: "CustomCode" }),
  );

export type CustomCode = {
  readonly Name: NodeName;
  readonly Inputs: ReadonlyArray<NodeId>;
  readonly Code: ExtendedString;
  readonly ClassName: EnclosedInStringProperty;
  readonly OutputSchemas?: ReadonlyArray<GlueSchema>;
};

export const SparkSQL: Schema_Codec<SparkSQL> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<SparkSQL> =>
    Schema_Struct({
      Name: NodeName,
      Inputs: Schema_Array(NodeId).check(Schema_isMinLength(1)),
      SqlQuery: SqlQuery,
      SqlAliases: Schema_Array(SqlAlias),
      OutputSchemas: Schema_optionalKey(Schema_Array(GlueSchema)),
    }).annotate({ identifier: "SparkSQL" }),
);

export type SparkSQL = {
  readonly Name: NodeName;
  readonly Inputs: ReadonlyArray<NodeId>;
  readonly SqlQuery: SqlQuery;
  readonly SqlAliases: ReadonlyArray<SqlAlias>;
  readonly OutputSchemas?: ReadonlyArray<GlueSchema>;
};

export const DynamicTransform: Schema_Codec<DynamicTransform> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DynamicTransform> =>
      Schema_Struct({
        Name: EnclosedInStringProperty,
        TransformName: EnclosedInStringProperty,
        Inputs: Schema_Array(NodeId).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
        Parameters: Schema_optionalKey(Schema_Array(TransformConfigParameter)),
        FunctionName: EnclosedInStringProperty,
        Path: EnclosedInStringProperty,
        Version: Schema_optionalKey(EnclosedInStringProperty),
        OutputSchemas: Schema_optionalKey(Schema_Array(GlueSchema)),
      }).annotate({ identifier: "DynamicTransform" }),
  );

export type DynamicTransform = {
  readonly Name: EnclosedInStringProperty;
  readonly TransformName: EnclosedInStringProperty;
  readonly Inputs: ReadonlyArray<NodeId>;
  readonly Parameters?: ReadonlyArray<TransformConfigParameter>;
  readonly FunctionName: EnclosedInStringProperty;
  readonly Path: EnclosedInStringProperty;
  readonly Version?: EnclosedInStringProperty;
  readonly OutputSchemas?: ReadonlyArray<GlueSchema>;
};

export const S3CatalogHudiSource: Schema_Codec<S3CatalogHudiSource> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<S3CatalogHudiSource> =>
      Schema_Struct({
        Name: NodeName,
        Database: EnclosedInStringProperty,
        Table: EnclosedInStringProperty,
        AdditionalHudiOptions: Schema_optionalKey(AdditionalOptions),
        OutputSchemas: Schema_optionalKey(Schema_Array(GlueSchema)),
      }).annotate({ identifier: "S3CatalogHudiSource" }),
  );

export type S3CatalogHudiSource = {
  readonly Name: NodeName;
  readonly Database: EnclosedInStringProperty;
  readonly Table: EnclosedInStringProperty;
  readonly AdditionalHudiOptions?: AdditionalOptions;
  readonly OutputSchemas?: ReadonlyArray<GlueSchema>;
};

export const CatalogHudiSource: Schema_Codec<CatalogHudiSource> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CatalogHudiSource> =>
      Schema_Struct({
        Name: NodeName,
        Database: EnclosedInStringProperty,
        Table: EnclosedInStringProperty,
        AdditionalHudiOptions: Schema_optionalKey(AdditionalOptions),
        OutputSchemas: Schema_optionalKey(Schema_Array(GlueSchema)),
      }).annotate({ identifier: "CatalogHudiSource" }),
  );

export type CatalogHudiSource = {
  readonly Name: NodeName;
  readonly Database: EnclosedInStringProperty;
  readonly Table: EnclosedInStringProperty;
  readonly AdditionalHudiOptions?: AdditionalOptions;
  readonly OutputSchemas?: ReadonlyArray<GlueSchema>;
};

export const S3HudiSource: Schema_Codec<S3HudiSource> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<S3HudiSource> =>
      Schema_Struct({
        Name: NodeName,
        Paths: Schema_Array(EnclosedInStringProperty),
        AdditionalHudiOptions: Schema_optionalKey(AdditionalOptions),
        AdditionalOptions: Schema_optionalKey(S3DirectSourceAdditionalOptions),
        OutputSchemas: Schema_optionalKey(Schema_Array(GlueSchema)),
      }).annotate({ identifier: "S3HudiSource" }),
  );

export type S3HudiSource = {
  readonly Name: NodeName;
  readonly Paths: ReadonlyArray<EnclosedInStringProperty>;
  readonly AdditionalHudiOptions?: AdditionalOptions;
  readonly AdditionalOptions?: S3DirectSourceAdditionalOptions;
  readonly OutputSchemas?: ReadonlyArray<GlueSchema>;
};

export const S3HudiCatalogTarget: Schema_Codec<S3HudiCatalogTarget> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<S3HudiCatalogTarget> =>
      Schema_Struct({
        Name: NodeName,
        Inputs: Schema_Array(NodeId).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
        PartitionKeys: Schema_optionalKey(
          Schema_Array(Schema_Array(EnclosedInStringProperty)),
        ),
        Table: EnclosedInStringProperty,
        Database: EnclosedInStringProperty,
        AdditionalOptions: AdditionalOptions,
        SchemaChangePolicy: Schema_optionalKey(CatalogSchemaChangePolicy),
        AutoDataQuality: Schema_optionalKey(AutoDataQuality),
        OutputSchemas: Schema_optionalKey(Schema_Array(GlueSchema)),
      }).annotate({ identifier: "S3HudiCatalogTarget" }),
  );

export type S3HudiCatalogTarget = {
  readonly Name: NodeName;
  readonly Inputs: ReadonlyArray<NodeId>;
  readonly PartitionKeys?: ReadonlyArray<
    ReadonlyArray<EnclosedInStringProperty>
  >;
  readonly Table: EnclosedInStringProperty;
  readonly Database: EnclosedInStringProperty;
  readonly AdditionalOptions: AdditionalOptions;
  readonly SchemaChangePolicy?: CatalogSchemaChangePolicy;
  readonly AutoDataQuality?: AutoDataQuality;
  readonly OutputSchemas?: ReadonlyArray<GlueSchema>;
};

export const DirectJDBCSource: Schema_Codec<DirectJDBCSource> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DirectJDBCSource> =>
      Schema_Struct({
        Name: NodeName,
        Database: EnclosedInStringProperty,
        Table: EnclosedInStringProperty,
        ConnectionName: EnclosedInStringProperty,
        ConnectionType: JDBCConnectionType,
        RedshiftTmpDir: Schema_optionalKey(EnclosedInStringProperty),
        OutputSchemas: Schema_optionalKey(Schema_Array(GlueSchema)),
      }).annotate({ identifier: "DirectJDBCSource" }),
  );

export type DirectJDBCSource = {
  readonly Name: NodeName;
  readonly Database: EnclosedInStringProperty;
  readonly Table: EnclosedInStringProperty;
  readonly ConnectionName: EnclosedInStringProperty;
  readonly ConnectionType: JDBCConnectionType;
  readonly RedshiftTmpDir?: EnclosedInStringProperty;
  readonly OutputSchemas?: ReadonlyArray<GlueSchema>;
};

export const S3CatalogDeltaSource: Schema_Codec<S3CatalogDeltaSource> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<S3CatalogDeltaSource> =>
      Schema_Struct({
        Name: NodeName,
        Database: EnclosedInStringProperty,
        Table: EnclosedInStringProperty,
        AdditionalDeltaOptions: Schema_optionalKey(AdditionalOptions),
        OutputSchemas: Schema_optionalKey(Schema_Array(GlueSchema)),
      }).annotate({ identifier: "S3CatalogDeltaSource" }),
  );

export type S3CatalogDeltaSource = {
  readonly Name: NodeName;
  readonly Database: EnclosedInStringProperty;
  readonly Table: EnclosedInStringProperty;
  readonly AdditionalDeltaOptions?: AdditionalOptions;
  readonly OutputSchemas?: ReadonlyArray<GlueSchema>;
};

export const CatalogDeltaSource: Schema_Codec<CatalogDeltaSource> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CatalogDeltaSource> =>
      Schema_Struct({
        Name: NodeName,
        Database: EnclosedInStringProperty,
        Table: EnclosedInStringProperty,
        AdditionalDeltaOptions: Schema_optionalKey(AdditionalOptions),
        OutputSchemas: Schema_optionalKey(Schema_Array(GlueSchema)),
      }).annotate({ identifier: "CatalogDeltaSource" }),
  );

export type CatalogDeltaSource = {
  readonly Name: NodeName;
  readonly Database: EnclosedInStringProperty;
  readonly Table: EnclosedInStringProperty;
  readonly AdditionalDeltaOptions?: AdditionalOptions;
  readonly OutputSchemas?: ReadonlyArray<GlueSchema>;
};

export const S3DeltaSource: Schema_Codec<S3DeltaSource> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<S3DeltaSource> =>
      Schema_Struct({
        Name: NodeName,
        Paths: Schema_Array(EnclosedInStringProperty),
        AdditionalDeltaOptions: Schema_optionalKey(AdditionalOptions),
        AdditionalOptions: Schema_optionalKey(S3DirectSourceAdditionalOptions),
        OutputSchemas: Schema_optionalKey(Schema_Array(GlueSchema)),
      }).annotate({ identifier: "S3DeltaSource" }),
  );

export type S3DeltaSource = {
  readonly Name: NodeName;
  readonly Paths: ReadonlyArray<EnclosedInStringProperty>;
  readonly AdditionalDeltaOptions?: AdditionalOptions;
  readonly AdditionalOptions?: S3DirectSourceAdditionalOptions;
  readonly OutputSchemas?: ReadonlyArray<GlueSchema>;
};

export const S3DeltaCatalogTarget: Schema_Codec<S3DeltaCatalogTarget> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<S3DeltaCatalogTarget> =>
      Schema_Struct({
        Name: NodeName,
        Inputs: Schema_Array(NodeId).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
        PartitionKeys: Schema_optionalKey(
          Schema_Array(Schema_Array(EnclosedInStringProperty)),
        ),
        Table: EnclosedInStringProperty,
        Database: EnclosedInStringProperty,
        AdditionalOptions: Schema_optionalKey(AdditionalOptions),
        SchemaChangePolicy: Schema_optionalKey(CatalogSchemaChangePolicy),
        AutoDataQuality: Schema_optionalKey(AutoDataQuality),
        OutputSchemas: Schema_optionalKey(Schema_Array(GlueSchema)),
      }).annotate({ identifier: "S3DeltaCatalogTarget" }),
  );

export type S3DeltaCatalogTarget = {
  readonly Name: NodeName;
  readonly Inputs: ReadonlyArray<NodeId>;
  readonly PartitionKeys?: ReadonlyArray<
    ReadonlyArray<EnclosedInStringProperty>
  >;
  readonly Table: EnclosedInStringProperty;
  readonly Database: EnclosedInStringProperty;
  readonly AdditionalOptions?: AdditionalOptions;
  readonly SchemaChangePolicy?: CatalogSchemaChangePolicy;
  readonly AutoDataQuality?: AutoDataQuality;
  readonly OutputSchemas?: ReadonlyArray<GlueSchema>;
};

export const SnowflakeSource: Schema_Codec<SnowflakeSource> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SnowflakeSource> =>
      Schema_Struct({
        Name: NodeName,
        Data: SnowflakeNodeData,
        OutputSchemas: Schema_optionalKey(Schema_Array(GlueSchema)),
      }).annotate({ identifier: "SnowflakeSource" }),
  );

export type SnowflakeSource = {
  readonly Name: NodeName;
  readonly Data: SnowflakeNodeData;
  readonly OutputSchemas?: ReadonlyArray<GlueSchema>;
};

export const ConnectorDataSource: Schema_Codec<ConnectorDataSource> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ConnectorDataSource> =>
      Schema_Struct({
        Name: NodeName,
        ConnectionType: EnclosedInStringProperty,
        Data: ConnectorOptions,
        OutputSchemas: Schema_optionalKey(Schema_Array(GlueSchema)),
      }).annotate({ identifier: "ConnectorDataSource" }),
  );

export type ConnectorDataSource = {
  readonly Name: NodeName;
  readonly ConnectionType: EnclosedInStringProperty;
  readonly Data: ConnectorOptions;
  readonly OutputSchemas?: ReadonlyArray<GlueSchema>;
};

export const S3CatalogIcebergSource: Schema_Codec<S3CatalogIcebergSource> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<S3CatalogIcebergSource> =>
      Schema_Struct({
        Name: NodeName,
        Database: EnclosedInStringProperty,
        Table: EnclosedInStringProperty,
        AdditionalIcebergOptions: Schema_optionalKey(AdditionalOptions),
        OutputSchemas: Schema_optionalKey(Schema_Array(GlueSchema)),
      }).annotate({ identifier: "S3CatalogIcebergSource" }),
  );

export type S3CatalogIcebergSource = {
  readonly Name: NodeName;
  readonly Database: EnclosedInStringProperty;
  readonly Table: EnclosedInStringProperty;
  readonly AdditionalIcebergOptions?: AdditionalOptions;
  readonly OutputSchemas?: ReadonlyArray<GlueSchema>;
};

export const CatalogIcebergSource: Schema_Codec<CatalogIcebergSource> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CatalogIcebergSource> =>
      Schema_Struct({
        Name: NodeName,
        Database: EnclosedInStringProperty,
        Table: EnclosedInStringProperty,
        AdditionalIcebergOptions: Schema_optionalKey(AdditionalOptions),
        OutputSchemas: Schema_optionalKey(Schema_Array(GlueSchema)),
      }).annotate({ identifier: "CatalogIcebergSource" }),
  );

export type CatalogIcebergSource = {
  readonly Name: NodeName;
  readonly Database: EnclosedInStringProperty;
  readonly Table: EnclosedInStringProperty;
  readonly AdditionalIcebergOptions?: AdditionalOptions;
  readonly OutputSchemas?: ReadonlyArray<GlueSchema>;
};

export const S3IcebergDirectTarget: Schema_Codec<S3IcebergDirectTarget> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<S3IcebergDirectTarget> =>
      Schema_Struct({
        Name: NodeName,
        Inputs: Schema_Array(NodeId).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
        PartitionKeys: Schema_optionalKey(
          Schema_Array(Schema_Array(EnclosedInStringProperty)),
        ),
        Path: EnclosedInStringProperty,
        Format: TargetFormat,
        AdditionalOptions: Schema_optionalKey(AdditionalOptions),
        SchemaChangePolicy: Schema_optionalKey(DirectSchemaChangePolicy),
        AutoDataQuality: Schema_optionalKey(AutoDataQuality),
        Compression: IcebergTargetCompressionType,
        NumberTargetPartitions: Schema_optionalKey(Schema_String),
        OutputSchemas: Schema_optionalKey(Schema_Array(GlueSchema)),
      }).annotate({ identifier: "S3IcebergDirectTarget" }),
  );

export type S3IcebergDirectTarget = {
  readonly Name: NodeName;
  readonly Inputs: ReadonlyArray<NodeId>;
  readonly PartitionKeys?: ReadonlyArray<
    ReadonlyArray<EnclosedInStringProperty>
  >;
  readonly Path: EnclosedInStringProperty;
  readonly Format: TargetFormat;
  readonly AdditionalOptions?: AdditionalOptions;
  readonly SchemaChangePolicy?: DirectSchemaChangePolicy;
  readonly AutoDataQuality?: AutoDataQuality;
  readonly Compression: IcebergTargetCompressionType;
  readonly NumberTargetPartitions?: typeof Schema_String.Type;
  readonly OutputSchemas?: ReadonlyArray<GlueSchema>;
};

export const S3ExcelSource: Schema_Codec<S3ExcelSource> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<S3ExcelSource> =>
      Schema_Struct({
        Name: NodeName,
        Paths: Schema_Array(EnclosedInStringProperty),
        CompressionType: Schema_optionalKey(ParquetCompressionType),
        Exclusions: Schema_optionalKey(Schema_Array(EnclosedInStringProperty)),
        GroupSize: Schema_optionalKey(EnclosedInStringProperty),
        GroupFiles: Schema_optionalKey(EnclosedInStringProperty),
        Recurse: Schema_optionalKey(Schema_Boolean),
        MaxBand: Schema_optionalKey(
          Schema_Number.annotate({ format: "int32" }).check(
            Schema_isInt(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        MaxFilesInBand: Schema_optionalKey(
          Schema_Number.annotate({ format: "int32" }).check(
            Schema_isInt(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        AdditionalOptions: Schema_optionalKey(S3DirectSourceAdditionalOptions),
        NumberRows: Schema_optionalKey(
          Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
        ),
        SkipFooter: Schema_optionalKey(
          Schema_Number.annotate({ format: "int32" }).check(
            Schema_isInt(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        OutputSchemas: Schema_optionalKey(Schema_Array(GlueSchema)),
      }).annotate({ identifier: "S3ExcelSource" }),
  );

export type S3ExcelSource = {
  readonly Name: NodeName;
  readonly Paths: ReadonlyArray<EnclosedInStringProperty>;
  readonly CompressionType?: ParquetCompressionType;
  readonly Exclusions?: ReadonlyArray<EnclosedInStringProperty>;
  readonly GroupSize?: EnclosedInStringProperty;
  readonly GroupFiles?: EnclosedInStringProperty;
  readonly Recurse?: typeof Schema_Boolean.Type;
  readonly MaxBand?: typeof Schema_Number.Type;
  readonly MaxFilesInBand?: typeof Schema_Number.Type;
  readonly AdditionalOptions?: S3DirectSourceAdditionalOptions;
  readonly NumberRows?: typeof Schema_Number.Type;
  readonly SkipFooter?: typeof Schema_Number.Type;
  readonly OutputSchemas?: ReadonlyArray<GlueSchema>;
};

export const S3HyperDirectTarget: Schema_Codec<S3HyperDirectTarget> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<S3HyperDirectTarget> =>
      Schema_Struct({
        Name: NodeName,
        Inputs: Schema_Array(NodeId).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
        Format: Schema_optionalKey(TargetFormat),
        PartitionKeys: Schema_optionalKey(
          Schema_Array(Schema_Array(EnclosedInStringProperty)),
        ),
        Path: EnclosedInStringProperty,
        Compression: Schema_optionalKey(HyperTargetCompressionType),
        SchemaChangePolicy: Schema_optionalKey(DirectSchemaChangePolicy),
        AutoDataQuality: Schema_optionalKey(AutoDataQuality),
        OutputSchemas: Schema_optionalKey(Schema_Array(GlueSchema)),
      }).annotate({ identifier: "S3HyperDirectTarget" }),
  );

export type S3HyperDirectTarget = {
  readonly Name: NodeName;
  readonly Inputs: ReadonlyArray<NodeId>;
  readonly Format?: TargetFormat;
  readonly PartitionKeys?: ReadonlyArray<
    ReadonlyArray<EnclosedInStringProperty>
  >;
  readonly Path: EnclosedInStringProperty;
  readonly Compression?: HyperTargetCompressionType;
  readonly SchemaChangePolicy?: DirectSchemaChangePolicy;
  readonly AutoDataQuality?: AutoDataQuality;
  readonly OutputSchemas?: ReadonlyArray<GlueSchema>;
};

export const DynamoDBELTConnectorSource: Schema_Codec<DynamoDBELTConnectorSource> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DynamoDBELTConnectorSource> =>
      Schema_Struct({
        Name: NodeName,
        ConnectionOptions: Schema_optionalKey(DDBELTConnectionOptions),
        OutputSchemas: Schema_optionalKey(Schema_Array(GlueSchema)),
      }).annotate({ identifier: "DynamoDBELTConnectorSource" }),
  );

export type DynamoDBELTConnectorSource = {
  readonly Name: NodeName;
  readonly ConnectionOptions?: DDBELTConnectionOptions;
  readonly OutputSchemas?: ReadonlyArray<GlueSchema>;
};

export const JDBCConnectorSource: Schema_Codec<JDBCConnectorSource> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<JDBCConnectorSource> =>
      Schema_Struct({
        Name: NodeName,
        ConnectionName: EnclosedInStringProperty,
        ConnectorName: EnclosedInStringProperty,
        ConnectionType: EnclosedInStringProperty,
        AdditionalOptions: Schema_optionalKey(JDBCConnectorOptions),
        ConnectionTable: Schema_optionalKey(EnclosedInStringPropertyWithQuote),
        Query: Schema_optionalKey(SqlQuery),
        OutputSchemas: Schema_optionalKey(Schema_Array(GlueSchema)),
      }).annotate({ identifier: "JDBCConnectorSource" }),
  );

export type JDBCConnectorSource = {
  readonly Name: NodeName;
  readonly ConnectionName: EnclosedInStringProperty;
  readonly ConnectorName: EnclosedInStringProperty;
  readonly ConnectionType: EnclosedInStringProperty;
  readonly AdditionalOptions?: JDBCConnectorOptions;
  readonly ConnectionTable?: EnclosedInStringPropertyWithQuote;
  readonly Query?: SqlQuery;
  readonly OutputSchemas?: ReadonlyArray<GlueSchema>;
};

export const Filter: Schema_Codec<Filter> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<Filter> =>
    Schema_Struct({
      Name: NodeName,
      Inputs: Schema_Array(NodeId).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1),
      ),
      LogicalOperator: FilterLogicalOperator,
      Filters: Schema_Array(FilterExpression),
    }).annotate({ identifier: "Filter" }),
);

export type Filter = {
  readonly Name: NodeName;
  readonly Inputs: ReadonlyArray<NodeId>;
  readonly LogicalOperator: FilterLogicalOperator;
  readonly Filters: ReadonlyArray<FilterExpression>;
};

export const GroupFilters: Schema_Codec<GroupFilters> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<GroupFilters> =>
      Schema_Struct({
        GroupName: GenericLimitedString,
        Filters: Schema_Array(FilterExpression),
        LogicalOperator: FilterLogicalOperator,
      }).annotate({ identifier: "GroupFilters" }),
  );

export type GroupFilters = {
  readonly GroupName: GenericLimitedString;
  readonly Filters: ReadonlyArray<FilterExpression>;
  readonly LogicalOperator: FilterLogicalOperator;
};

export const RecipeStep: Schema_Codec<RecipeStep> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RecipeStep> =>
      Schema_Struct({
        Action: RecipeAction,
        ConditionExpressions: Schema_optionalKey(
          Schema_Array(ConditionExpression),
        ),
      }).annotate({ identifier: "RecipeStep" }),
  );

export type RecipeStep = {
  readonly Action: RecipeAction;
  readonly ConditionExpressions?: ReadonlyArray<ConditionExpression>;
};

export const DataQualityEvaluationRunAdditionalRunOptions: Schema_Codec<DataQualityEvaluationRunAdditionalRunOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DataQualityEvaluationRunAdditionalRunOptions> =>
      Schema_Struct({
        CloudWatchMetricsEnabled: Schema_optionalKey(Schema_Boolean),
        ResultsS3Prefix: Schema_optionalKey(Schema_String),
        CompositeRuleEvaluationMethod: Schema_optionalKey(
          DQCompositeRuleEvaluationMethod,
        ),
        CustomLogGroupPrefix: Schema_optionalKey(Schema_String),
        RowLevelResults: Schema_optionalKey(RowLevelResultsOptions),
        ProfilingResults: Schema_optionalKey(ProfilingResultsOptions),
        ObservationScope: Schema_optionalKey(ObservationConfiguration),
        ObservationMode: Schema_optionalKey(ObservationMode),
        DataQualityRuleResults: Schema_optionalKey(
          DataQualityRuleResultsOptions,
        ),
        ObservationResults: Schema_optionalKey(ObservationResultsOptions),
      }).annotate({
        identifier: "DataQualityEvaluationRunAdditionalRunOptions",
      }),
  );

export type DataQualityEvaluationRunAdditionalRunOptions = {
  readonly CloudWatchMetricsEnabled?: typeof Schema_Boolean.Type;
  readonly ResultsS3Prefix?: typeof Schema_String.Type;
  readonly CompositeRuleEvaluationMethod?: DQCompositeRuleEvaluationMethod;
  readonly CustomLogGroupPrefix?: typeof Schema_String.Type;
  readonly RowLevelResults?: RowLevelResultsOptions;
  readonly ProfilingResults?: ProfilingResultsOptions;
  readonly ObservationScope?: ObservationConfiguration;
  readonly ObservationMode?: ObservationMode;
  readonly DataQualityRuleResults?: DataQualityRuleResultsOptions;
  readonly ObservationResults?: ObservationResultsOptions;
};

export const MLTransform: Schema_Codec<MLTransform> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<MLTransform> =>
      Schema_Struct({
        TransformId: Schema_optionalKey(HashString),
        Name: Schema_optionalKey(NameString),
        Description: Schema_optionalKey(DescriptionString),
        Status: Schema_optionalKey(TransformStatusType),
        CreatedOn: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        LastModifiedOn: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        InputRecordTables: Schema_optionalKey(
          Schema_Array(GlueTable).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(10),
          ),
        ),
        Parameters: Schema_optionalKey(TransformParameters),
        EvaluationMetrics: Schema_optionalKey(EvaluationMetrics),
        LabelCount: Schema_optionalKey(
          Schema_Number.annotate({ format: "int32", default: 0 }).check(
            Schema_isInt(),
          ),
        ),
        Schema: Schema_optionalKey(
          Schema_Array(SchemaColumn).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(100),
          ),
        ),
        Role: Schema_optionalKey(Schema_String),
        GlueVersion: Schema_optionalKey(GlueVersionString),
        MaxCapacity: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        WorkerType: Schema_optionalKey(WorkerType),
        NumberOfWorkers: Schema_optionalKey(
          Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
        ),
        Timeout: Schema_optionalKey(
          Schema_Number.annotate({ format: "int32" }).check(
            Schema_isInt(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
        MaxRetries: Schema_optionalKey(
          Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
        ),
        TransformEncryption: Schema_optionalKey(TransformEncryption),
      }).annotate({ identifier: "MLTransform" }),
  );

export type MLTransform = {
  readonly TransformId?: HashString;
  readonly Name?: NameString;
  readonly Description?: DescriptionString;
  readonly Status?: TransformStatusType;
  readonly CreatedOn?: typeof Schema_Number.Type;
  readonly LastModifiedOn?: typeof Schema_Number.Type;
  readonly InputRecordTables?: ReadonlyArray<GlueTable>;
  readonly Parameters?: TransformParameters;
  readonly EvaluationMetrics?: EvaluationMetrics;
  readonly LabelCount?: typeof Schema_Number.Type;
  readonly Schema?: ReadonlyArray<SchemaColumn>;
  readonly Role?: typeof Schema_String.Type;
  readonly GlueVersion?: GlueVersionString;
  readonly MaxCapacity?: typeof Schema_Number.Type;
  readonly WorkerType?: WorkerType;
  readonly NumberOfWorkers?: typeof Schema_Number.Type;
  readonly Timeout?: typeof Schema_Number.Type;
  readonly MaxRetries?: typeof Schema_Number.Type;
  readonly TransformEncryption?: TransformEncryption;
};

export const TableStatus: Schema_Codec<TableStatus> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TableStatus> =>
      Schema_Struct({
        RequestedBy: Schema_optionalKey(NameString),
        UpdatedBy: Schema_optionalKey(NameString),
        RequestTime: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        UpdateTime: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        Action: Schema_optionalKey(ResourceAction),
        State: Schema_optionalKey(ResourceState),
        Error: Schema_optionalKey(ErrorDetail),
        Details: Schema_optionalKey(StatusDetails),
      }).annotate({ identifier: "TableStatus" }),
  );

export type TableStatus = {
  readonly RequestedBy?: NameString;
  readonly UpdatedBy?: NameString;
  readonly RequestTime?: typeof Schema_Number.Type;
  readonly UpdateTime?: typeof Schema_Number.Type;
  readonly Action?: ResourceAction;
  readonly State?: ResourceState;
  readonly Error?: ErrorDetail;
  readonly Details?: StatusDetails;
};

export const DataQualityResult: Schema_Codec<DataQualityResult> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DataQualityResult> =>
      Schema_Struct({
        ResultId: Schema_optionalKey(HashString),
        ProfileId: Schema_optionalKey(HashString),
        Score: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(1).annotate({
              expected: "a value less than or equal to 1",
            }),
          ),
        ),
        DataSource: Schema_optionalKey(DataSource),
        RulesetName: Schema_optionalKey(NameString),
        EvaluationContext: Schema_optionalKey(Schema_String),
        StartedOn: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        CompletedOn: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        JobName: Schema_optionalKey(NameString),
        JobRunId: Schema_optionalKey(HashString),
        RulesetEvaluationRunId: Schema_optionalKey(HashString),
        RuleResults: Schema_optionalKey(
          Schema_Array(DataQualityRuleResult).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(2000),
          ),
        ),
        AnalyzerResults: Schema_optionalKey(
          Schema_Array(DataQualityAnalyzerResult).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(2000),
          ),
        ),
        Observations: Schema_optionalKey(
          Schema_Array(DataQualityObservation).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(50),
          ),
        ),
        AggregatedMetrics: Schema_optionalKey(DataQualityAggregatedMetrics),
      }).annotate({ identifier: "DataQualityResult" }),
  );

export type DataQualityResult = {
  readonly ResultId?: HashString;
  readonly ProfileId?: HashString;
  readonly Score?: typeof Schema_Number.Type;
  readonly DataSource?: DataSource;
  readonly RulesetName?: NameString;
  readonly EvaluationContext?: typeof Schema_String.Type;
  readonly StartedOn?: typeof Schema_Number.Type;
  readonly CompletedOn?: typeof Schema_Number.Type;
  readonly JobName?: NameString;
  readonly JobRunId?: HashString;
  readonly RulesetEvaluationRunId?: HashString;
  readonly RuleResults?: ReadonlyArray<DataQualityRuleResult>;
  readonly AnalyzerResults?: ReadonlyArray<DataQualityAnalyzerResult>;
  readonly Observations?: ReadonlyArray<DataQualityObservation>;
  readonly AggregatedMetrics?: DataQualityAggregatedMetrics;
};

export const DataQualityResultV2Item: Schema_Codec<DataQualityResultV2Item> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DataQualityResultV2Item> =>
      Schema_Struct({
        ResultId: HashString,
        DataSource: Schema_optionalKey(DataSource),
        Dimensions: Schema_optionalKey(PublishDataQualityResultDimensions),
        Tags: Schema_optionalKey(PublishDataQualityResultTags),
        ExecutionStartedOn: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        ExecutionCompletedOn: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        ResultPublishedOn: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        Score: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(1).annotate({
              expected: "a value less than or equal to 1",
            }),
          ),
        ),
        RuleResults: Schema_optionalKey(
          Schema_Array(DataQualityRuleResult).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(2000),
          ),
        ),
        AnalyzerResults: Schema_optionalKey(
          Schema_Array(DataQualityAnalyzerResult).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(2000),
          ),
        ),
        Observations: Schema_optionalKey(
          Schema_Array(DataQualityObservation).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(50),
          ),
        ),
        EvaluationContext: Schema_optionalKey(NameString),
        Descriptors: Schema_optionalKey(PublishDataQualityResultDescriptors),
        AggregatedMetrics: Schema_optionalKey(DataQualityAggregatedMetrics),
        RulesetName: Schema_optionalKey(NameString),
      }).annotate({ identifier: "DataQualityResultV2Item" }),
  );

export type DataQualityResultV2Item = {
  readonly ResultId: HashString;
  readonly DataSource?: DataSource;
  readonly Dimensions?: PublishDataQualityResultDimensions;
  readonly Tags?: PublishDataQualityResultTags;
  readonly ExecutionStartedOn?: typeof Schema_Number.Type;
  readonly ExecutionCompletedOn?: typeof Schema_Number.Type;
  readonly ResultPublishedOn?: typeof Schema_Number.Type;
  readonly Score?: typeof Schema_Number.Type;
  readonly RuleResults?: ReadonlyArray<DataQualityRuleResult>;
  readonly AnalyzerResults?: ReadonlyArray<DataQualityAnalyzerResult>;
  readonly Observations?: ReadonlyArray<DataQualityObservation>;
  readonly EvaluationContext?: NameString;
  readonly Descriptors?: PublishDataQualityResultDescriptors;
  readonly AggregatedMetrics?: DataQualityAggregatedMetrics;
  readonly RulesetName?: NameString;
};

export const DataSourceMap: Schema_Codec<DataSourceMap> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DataSourceMap> =>
      Schema_Record(Schema_String, DataSource).check(
        Schema_isPropertyNames(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_3,
          ),
        ).annotate({
          identifier: "DataSourceMap",
          expected: "an object with property names matching the schema",
        }),
      ),
  );

export type DataSourceMap = Readonly<
  Record<typeof Schema_String.Type, DataSource>
>;

export const DataQualityResultFilterCriteria: Schema_Codec<DataQualityResultFilterCriteria> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DataQualityResultFilterCriteria> =>
      Schema_Struct({
        DataSource: Schema_optionalKey(DataSource),
        JobName: Schema_optionalKey(NameString),
        JobRunId: Schema_optionalKey(HashString),
        StartedAfter: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        StartedBefore: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      }).annotate({ identifier: "DataQualityResultFilterCriteria" }),
  );

export type DataQualityResultFilterCriteria = {
  readonly DataSource?: DataSource;
  readonly JobName?: NameString;
  readonly JobRunId?: HashString;
  readonly StartedAfter?: typeof Schema_Number.Type;
  readonly StartedBefore?: typeof Schema_Number.Type;
};

export const DataQualityResultDescription: Schema_Codec<DataQualityResultDescription> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DataQualityResultDescription> =>
      Schema_Struct({
        ResultId: Schema_optionalKey(HashString),
        DataSource: Schema_optionalKey(DataSource),
        JobName: Schema_optionalKey(NameString),
        JobRunId: Schema_optionalKey(HashString),
        StartedOn: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      }).annotate({ identifier: "DataQualityResultDescription" }),
  );

export type DataQualityResultDescription = {
  readonly ResultId?: HashString;
  readonly DataSource?: DataSource;
  readonly JobName?: NameString;
  readonly JobRunId?: HashString;
  readonly StartedOn?: typeof Schema_Number.Type;
};

export const DataQualityResultsV2FilterCriteria: Schema_Codec<DataQualityResultsV2FilterCriteria> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DataQualityResultsV2FilterCriteria> =>
      Schema_Struct({
        DataSource: Schema_optionalKey(DataSource),
        PublishedAfter: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        PublishedBefore: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        Dimensions: Schema_optionalKey(PublishDataQualityResultDimensions),
        EvaluationContext: Schema_optionalKey(NameString),
      }).annotate({ identifier: "DataQualityResultsV2FilterCriteria" }),
  );

export type DataQualityResultsV2FilterCriteria = {
  readonly DataSource?: DataSource;
  readonly PublishedAfter?: typeof Schema_Number.Type;
  readonly PublishedBefore?: typeof Schema_Number.Type;
  readonly Dimensions?: PublishDataQualityResultDimensions;
  readonly EvaluationContext?: NameString;
};

export const DataQualityResultsV2Description: Schema_Codec<DataQualityResultsV2Description> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DataQualityResultsV2Description> =>
      Schema_Struct({
        ResultId: Schema_optionalKey(HashString),
        DataSource: Schema_optionalKey(DataSource),
        ResultPublishedOn: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        Dimensions: Schema_optionalKey(PublishDataQualityResultDimensions),
        EvaluationContext: Schema_optionalKey(NameString),
        Descriptors: Schema_optionalKey(PublishDataQualityResultDescriptors),
      }).annotate({ identifier: "DataQualityResultsV2Description" }),
  );

export type DataQualityResultsV2Description = {
  readonly ResultId?: HashString;
  readonly DataSource?: DataSource;
  readonly ResultPublishedOn?: typeof Schema_Number.Type;
  readonly Dimensions?: PublishDataQualityResultDimensions;
  readonly EvaluationContext?: NameString;
  readonly Descriptors?: PublishDataQualityResultDescriptors;
};

export const DataQualityRuleRecommendationRunFilter: Schema_Codec<DataQualityRuleRecommendationRunFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DataQualityRuleRecommendationRunFilter> =>
      Schema_Struct({
        DataSource: DataSource,
        StartedBefore: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        StartedAfter: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      }).annotate({ identifier: "DataQualityRuleRecommendationRunFilter" }),
  );

export type DataQualityRuleRecommendationRunFilter = {
  readonly DataSource: DataSource;
  readonly StartedBefore?: typeof Schema_Number.Type;
  readonly StartedAfter?: typeof Schema_Number.Type;
};

export const DataQualityRuleRecommendationRunDescription: Schema_Codec<DataQualityRuleRecommendationRunDescription> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DataQualityRuleRecommendationRunDescription> =>
      Schema_Struct({
        RunId: Schema_optionalKey(HashString),
        Status: Schema_optionalKey(TaskStatusType),
        StartedOn: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        DataSource: Schema_optionalKey(DataSource),
        CreatedRulesetName: Schema_optionalKey(NameString),
        RecommendationMode: Schema_optionalKey(RecommendationMode),
      }).annotate({
        identifier: "DataQualityRuleRecommendationRunDescription",
      }),
  );

export type DataQualityRuleRecommendationRunDescription = {
  readonly RunId?: HashString;
  readonly Status?: TaskStatusType;
  readonly StartedOn?: typeof Schema_Number.Type;
  readonly DataSource?: DataSource;
  readonly CreatedRulesetName?: NameString;
  readonly RecommendationMode?: RecommendationMode;
};

export const DataQualityRulesetEvaluationRunFilter: Schema_Codec<DataQualityRulesetEvaluationRunFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DataQualityRulesetEvaluationRunFilter> =>
      Schema_Struct({
        DataSource: DataSource,
        StartedBefore: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        StartedAfter: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        RulesetName: Schema_optionalKey(NameString),
      }).annotate({ identifier: "DataQualityRulesetEvaluationRunFilter" }),
  );

export type DataQualityRulesetEvaluationRunFilter = {
  readonly DataSource: DataSource;
  readonly StartedBefore?: typeof Schema_Number.Type;
  readonly StartedAfter?: typeof Schema_Number.Type;
  readonly RulesetName?: NameString;
};

export const DataQualityRulesetEvaluationRunDescription: Schema_Codec<DataQualityRulesetEvaluationRunDescription> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DataQualityRulesetEvaluationRunDescription> =>
      Schema_Struct({
        RunId: Schema_optionalKey(HashString),
        Status: Schema_optionalKey(TaskStatusType),
        StartedOn: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        DataSource: Schema_optionalKey(DataSource),
      }).annotate({ identifier: "DataQualityRulesetEvaluationRunDescription" }),
  );

export type DataQualityRulesetEvaluationRunDescription = {
  readonly RunId?: HashString;
  readonly Status?: TaskStatusType;
  readonly StartedOn?: typeof Schema_Number.Type;
  readonly DataSource?: DataSource;
};

export const TableOptimizer: Schema_Codec<TableOptimizer> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TableOptimizer> =>
      Schema_Struct({
        type: Schema_optionalKey(TableOptimizerType),
        configuration: Schema_optionalKey(TableOptimizerConfiguration),
        lastRun: Schema_optionalKey(TableOptimizerRun),
        configurationSource: Schema_optionalKey(ConfigurationSource),
      }).annotate({ identifier: "TableOptimizer" }),
  );

export type TableOptimizer = {
  readonly type?: TableOptimizerType;
  readonly configuration?: TableOptimizerConfiguration;
  readonly lastRun?: TableOptimizerRun;
  readonly configurationSource?: ConfigurationSource;
};

export const PartitionInput: Schema_Codec<PartitionInput> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<PartitionInput> =>
      Schema_Struct({
        Values: Schema_optionalKey(Schema_Array(ValueString)),
        LastAccessTime: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        StorageDescriptor: Schema_optionalKey(StorageDescriptor),
        Parameters: Schema_optionalKey(ParametersMap),
        LastAnalyzedTime: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      }).annotate({ identifier: "PartitionInput" }),
  );

export type PartitionInput = {
  readonly Values?: ReadonlyArray<ValueString>;
  readonly LastAccessTime?: typeof Schema_Number.Type;
  readonly StorageDescriptor?: StorageDescriptor;
  readonly Parameters?: ParametersMap;
  readonly LastAnalyzedTime?: typeof Schema_Number.Type;
};

export const Partition: Schema_Codec<Partition> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<Partition> =>
      Schema_Struct({
        Values: Schema_optionalKey(Schema_Array(ValueString)),
        DatabaseName: Schema_optionalKey(NameString),
        TableName: Schema_optionalKey(NameString),
        CreationTime: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        LastAccessTime: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        StorageDescriptor: Schema_optionalKey(StorageDescriptor),
        Parameters: Schema_optionalKey(ParametersMap),
        LastAnalyzedTime: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        CatalogId: Schema_optionalKey(CatalogIdString),
      }).annotate({ identifier: "Partition" }),
  );

export type Partition = {
  readonly Values?: ReadonlyArray<ValueString>;
  readonly DatabaseName?: NameString;
  readonly TableName?: NameString;
  readonly CreationTime?: typeof Schema_Number.Type;
  readonly LastAccessTime?: typeof Schema_Number.Type;
  readonly StorageDescriptor?: StorageDescriptor;
  readonly Parameters?: ParametersMap;
  readonly LastAnalyzedTime?: typeof Schema_Number.Type;
  readonly CatalogId?: CatalogIdString;
};

export const TableInput: Schema_Codec<TableInput> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TableInput> =>
      Schema_Struct({
        Name: NameString,
        Description: Schema_optionalKey(DescriptionString),
        Owner: Schema_optionalKey(NameString),
        LastAccessTime: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        LastAnalyzedTime: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        Retention: Schema_optionalKey(
          Schema_Number.annotate({ format: "int32", default: 0 }).check(
            Schema_isInt(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        StorageDescriptor: Schema_optionalKey(StorageDescriptor),
        PartitionKeys: Schema_optionalKey(Schema_Array(Column)),
        ViewOriginalText: Schema_optionalKey(ViewTextString),
        ViewExpandedText: Schema_optionalKey(ViewTextString),
        TableType: Schema_optionalKey(TableTypeString),
        Parameters: Schema_optionalKey(ParametersMap),
        TargetTable: Schema_optionalKey(TableIdentifier),
        FederatedTable: Schema_optionalKey(FederatedTable),
        ViewDefinition: Schema_optionalKey(ViewDefinitionInput),
      }).annotate({ identifier: "TableInput" }),
  );

export type TableInput = {
  readonly Name: NameString;
  readonly Description?: DescriptionString;
  readonly Owner?: NameString;
  readonly LastAccessTime?: typeof Schema_Number.Type;
  readonly LastAnalyzedTime?: typeof Schema_Number.Type;
  readonly Retention?: typeof Schema_Number.Type;
  readonly StorageDescriptor?: StorageDescriptor;
  readonly PartitionKeys?: ReadonlyArray<Column>;
  readonly ViewOriginalText?: ViewTextString;
  readonly ViewExpandedText?: ViewTextString;
  readonly TableType?: TableTypeString;
  readonly Parameters?: ParametersMap;
  readonly TargetTable?: TableIdentifier;
  readonly FederatedTable?: FederatedTable;
  readonly ViewDefinition?: ViewDefinitionInput;
};

export const CatalogInput: Schema_Codec<CatalogInput> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CatalogInput> =>
      Schema_Struct({
        Description: Schema_optionalKey(DescriptionString),
        FederatedCatalog: Schema_optionalKey(FederatedCatalog),
        Parameters: Schema_optionalKey(ParametersMap),
        TargetRedshiftCatalog: Schema_optionalKey(TargetRedshiftCatalog),
        CatalogProperties: Schema_optionalKey(CatalogProperties),
        CreateTableDefaultPermissions: Schema_optionalKey(
          Schema_Array(PrincipalPermissions),
        ),
        CreateDatabaseDefaultPermissions: Schema_optionalKey(
          Schema_Array(PrincipalPermissions),
        ),
        AllowFullTableExternalDataAccess: Schema_optionalKey(
          AllowFullTableExternalDataAccessEnum,
        ),
        OverwriteChildResourcePermissionsWithDefault: Schema_optionalKey(
          OverwriteChildResourcePermissionsWithDefaultEnum,
        ),
      }).annotate({ identifier: "CatalogInput" }),
  );

export type CatalogInput = {
  readonly Description?: DescriptionString;
  readonly FederatedCatalog?: FederatedCatalog;
  readonly Parameters?: ParametersMap;
  readonly TargetRedshiftCatalog?: TargetRedshiftCatalog;
  readonly CatalogProperties?: CatalogProperties;
  readonly CreateTableDefaultPermissions?: ReadonlyArray<PrincipalPermissions>;
  readonly CreateDatabaseDefaultPermissions?: ReadonlyArray<PrincipalPermissions>;
  readonly AllowFullTableExternalDataAccess?: AllowFullTableExternalDataAccessEnum;
  readonly OverwriteChildResourcePermissionsWithDefault?: OverwriteChildResourcePermissionsWithDefaultEnum;
};

export const Catalog: Schema_Codec<Catalog> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<Catalog> =>
    Schema_Struct({
      CatalogId: Schema_optionalKey(CatalogIdString),
      Name: CatalogNameString,
      ResourceArn: Schema_optionalKey(Schema_String),
      Description: Schema_optionalKey(DescriptionString),
      Parameters: Schema_optionalKey(ParametersMap),
      CreateTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      UpdateTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      TargetRedshiftCatalog: Schema_optionalKey(TargetRedshiftCatalog),
      FederatedCatalog: Schema_optionalKey(FederatedCatalog),
      CatalogProperties: Schema_optionalKey(CatalogPropertiesOutput),
      CreateTableDefaultPermissions: Schema_optionalKey(
        Schema_Array(PrincipalPermissions),
      ),
      CreateDatabaseDefaultPermissions: Schema_optionalKey(
        Schema_Array(PrincipalPermissions),
      ),
      AllowFullTableExternalDataAccess: Schema_optionalKey(
        AllowFullTableExternalDataAccessEnum,
      ),
    }).annotate({ identifier: "Catalog" }),
);

export type Catalog = {
  readonly CatalogId?: CatalogIdString;
  readonly Name: CatalogNameString;
  readonly ResourceArn?: typeof Schema_String.Type;
  readonly Description?: DescriptionString;
  readonly Parameters?: ParametersMap;
  readonly CreateTime?: typeof Schema_Number.Type;
  readonly UpdateTime?: typeof Schema_Number.Type;
  readonly TargetRedshiftCatalog?: TargetRedshiftCatalog;
  readonly FederatedCatalog?: FederatedCatalog;
  readonly CatalogProperties?: CatalogPropertiesOutput;
  readonly CreateTableDefaultPermissions?: ReadonlyArray<PrincipalPermissions>;
  readonly CreateDatabaseDefaultPermissions?: ReadonlyArray<PrincipalPermissions>;
  readonly AllowFullTableExternalDataAccess?: AllowFullTableExternalDataAccessEnum;
};

export const TriggerNodeDetails: Schema_Codec<TriggerNodeDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TriggerNodeDetails> =>
      Schema_Struct({
        Trigger: Schema_optionalKey(Trigger),
      }).annotate({ identifier: "TriggerNodeDetails" }),
  );

export type TriggerNodeDetails = {
  readonly Trigger?: Trigger;
};

export const ConnectorAuthenticationConfiguration: Schema_Codec<ConnectorAuthenticationConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ConnectorAuthenticationConfiguration> =>
      Schema_Struct({
        AuthenticationTypes: Schema_Array(AuthenticationType),
        OAuth2Properties: Schema_optionalKey(ConnectorOAuth2Properties),
        BasicAuthenticationProperties: Schema_optionalKey(
          BasicAuthenticationProperties,
        ),
        CustomAuthenticationProperties: Schema_optionalKey(
          CustomAuthenticationProperties,
        ),
      }).annotate({ identifier: "ConnectorAuthenticationConfiguration" }),
  );

export type ConnectorAuthenticationConfiguration = {
  readonly AuthenticationTypes: ReadonlyArray<AuthenticationType>;
  readonly OAuth2Properties?: ConnectorOAuth2Properties;
  readonly BasicAuthenticationProperties?: BasicAuthenticationProperties;
  readonly CustomAuthenticationProperties?: CustomAuthenticationProperties;
};

export const AuthConfiguration: Schema_Codec<AuthConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AuthConfiguration> =>
      Schema_Struct({
        AuthenticationType: Property,
        SecretArn: Schema_optionalKey(Property),
        OAuth2Properties: Schema_optionalKey(PropertiesMap),
        BasicAuthenticationProperties: Schema_optionalKey(PropertiesMap),
        CustomAuthenticationProperties: Schema_optionalKey(PropertiesMap),
      }).annotate({ identifier: "AuthConfiguration" }),
  );

export type AuthConfiguration = {
  readonly AuthenticationType: Property;
  readonly SecretArn?: Property;
  readonly OAuth2Properties?: PropertiesMap;
  readonly BasicAuthenticationProperties?: PropertiesMap;
  readonly CustomAuthenticationProperties?: PropertiesMap;
};

export const ComputeEnvironmentConfiguration: Schema_Codec<ComputeEnvironmentConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ComputeEnvironmentConfiguration> =>
      Schema_Struct({
        Name: ComputeEnvironmentName,
        Description: ComputeEnvironmentConfigurationDescriptionString,
        ComputeEnvironment: ComputeEnvironment,
        SupportedAuthenticationTypes: Schema_Array(AuthenticationType),
        ConnectionOptions: PropertiesMap,
        ConnectionPropertyNameOverrides: PropertyNameOverrides,
        ConnectionOptionNameOverrides: PropertyNameOverrides,
        ConnectionPropertiesRequiredOverrides: Schema_Array(
          Schema_String,
        ).annotate({ default: [] }),
        PhysicalConnectionPropertiesRequired:
          Schema_optionalKey(Schema_Boolean),
      }).annotate({ identifier: "ComputeEnvironmentConfiguration" }),
  );

export type ComputeEnvironmentConfiguration = {
  readonly Name: ComputeEnvironmentName;
  readonly Description: ComputeEnvironmentConfigurationDescriptionString;
  readonly ComputeEnvironment: ComputeEnvironment;
  readonly SupportedAuthenticationTypes: ReadonlyArray<AuthenticationType>;
  readonly ConnectionOptions: PropertiesMap;
  readonly ConnectionPropertyNameOverrides: PropertyNameOverrides;
  readonly ConnectionOptionNameOverrides: PropertyNameOverrides;
  readonly ConnectionPropertiesRequiredOverrides: ReadonlyArray<
    typeof Schema_String.Type
  >;
  readonly PhysicalConnectionPropertiesRequired?: typeof Schema_Boolean.Type;
};

export const PaginationConfiguration: Schema_Codec<PaginationConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<PaginationConfiguration> =>
      Schema_Struct({
        CursorConfiguration: Schema_optionalKey(CursorConfiguration),
        OffsetConfiguration: Schema_optionalKey(OffsetConfiguration),
      }).annotate({ identifier: "PaginationConfiguration" }),
  );

export type PaginationConfiguration = {
  readonly CursorConfiguration?: CursorConfiguration;
  readonly OffsetConfiguration?: OffsetConfiguration;
};

export const ColumnStatisticsError: Schema_Codec<ColumnStatisticsError> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ColumnStatisticsError> =>
      Schema_Struct({
        ColumnStatistics: Schema_optionalKey(ColumnStatistics),
        Error: Schema_optionalKey(ErrorDetail),
      }).annotate({ identifier: "ColumnStatisticsError" }),
  );

export type ColumnStatisticsError = {
  readonly ColumnStatistics?: ColumnStatistics;
  readonly Error?: ErrorDetail;
};

export const Connection: Schema_Codec<Connection> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<Connection> =>
      Schema_Struct({
        Name: Schema_optionalKey(NameString),
        Description: Schema_optionalKey(DescriptionString),
        ConnectionType: Schema_optionalKey(ConnectionType),
        MatchCriteria: Schema_optionalKey(
          Schema_Array(NameString).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(10),
          ),
        ),
        ConnectionProperties: Schema_optionalKey(ConnectionProperties),
        SparkProperties: Schema_optionalKey(PropertyMap),
        AthenaProperties: Schema_optionalKey(PropertyMap),
        PythonProperties: Schema_optionalKey(PropertyMap),
        PhysicalConnectionRequirements: Schema_optionalKey(
          PhysicalConnectionRequirements,
        ),
        CreationTime: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        LastUpdatedTime: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        LastUpdatedBy: Schema_optionalKey(NameString),
        Status: Schema_optionalKey(ConnectionStatus),
        StatusReason: Schema_optionalKey(LongValueString),
        LastConnectionValidationTime: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        AuthenticationConfiguration: Schema_optionalKey(
          AuthenticationConfiguration,
        ),
        ConnectionSchemaVersion: Schema_optionalKey(
          Schema_Number.annotate({ format: "int32" }).check(
            Schema_isInt(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(2).annotate({
              expected: "a value less than or equal to 2",
            }),
          ),
        ),
        CompatibleComputeEnvironments: Schema_optionalKey(
          Schema_Array(ComputeEnvironment),
        ),
      }).annotate({ identifier: "Connection" }),
  );

export type Connection = {
  readonly Name?: NameString;
  readonly Description?: DescriptionString;
  readonly ConnectionType?: ConnectionType;
  readonly MatchCriteria?: ReadonlyArray<NameString>;
  readonly ConnectionProperties?: ConnectionProperties;
  readonly SparkProperties?: PropertyMap;
  readonly AthenaProperties?: PropertyMap;
  readonly PythonProperties?: PropertyMap;
  readonly PhysicalConnectionRequirements?: PhysicalConnectionRequirements;
  readonly CreationTime?: typeof Schema_Number.Type;
  readonly LastUpdatedTime?: typeof Schema_Number.Type;
  readonly LastUpdatedBy?: NameString;
  readonly Status?: ConnectionStatus;
  readonly StatusReason?: LongValueString;
  readonly LastConnectionValidationTime?: typeof Schema_Number.Type;
  readonly AuthenticationConfiguration?: AuthenticationConfiguration;
  readonly ConnectionSchemaVersion?: typeof Schema_Number.Type;
  readonly CompatibleComputeEnvironments?: ReadonlyArray<ComputeEnvironment>;
};

export const ConnectionInput: Schema_Codec<ConnectionInput> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ConnectionInput> =>
      Schema_Struct({
        Name: NameString,
        Description: Schema_optionalKey(DescriptionString),
        ConnectionType: ConnectionType,
        MatchCriteria: Schema_optionalKey(
          Schema_Array(NameString).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(10),
          ),
        ),
        ConnectionProperties: ConnectionProperties,
        SparkProperties: Schema_optionalKey(PropertyMap),
        AthenaProperties: Schema_optionalKey(PropertyMap),
        PythonProperties: Schema_optionalKey(PropertyMap),
        PhysicalConnectionRequirements: Schema_optionalKey(
          PhysicalConnectionRequirements,
        ),
        AuthenticationConfiguration: Schema_optionalKey(
          AuthenticationConfigurationInput,
        ),
        ValidateCredentials: Schema_optionalKey(
          Schema_Boolean.annotate({ default: false }),
        ),
        ValidateForComputeEnvironments: Schema_optionalKey(
          Schema_Array(ComputeEnvironment),
        ),
      }).annotate({ identifier: "ConnectionInput" }),
  );

export type ConnectionInput = {
  readonly Name: NameString;
  readonly Description?: DescriptionString;
  readonly ConnectionType: ConnectionType;
  readonly MatchCriteria?: ReadonlyArray<NameString>;
  readonly ConnectionProperties: ConnectionProperties;
  readonly SparkProperties?: PropertyMap;
  readonly AthenaProperties?: PropertyMap;
  readonly PythonProperties?: PropertyMap;
  readonly PhysicalConnectionRequirements?: PhysicalConnectionRequirements;
  readonly AuthenticationConfiguration?: AuthenticationConfigurationInput;
  readonly ValidateCredentials?: typeof Schema_Boolean.Type;
  readonly ValidateForComputeEnvironments?: ReadonlyArray<ComputeEnvironment>;
};

export const TestConnectionInput: Schema_Codec<TestConnectionInput> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TestConnectionInput> =>
      Schema_Struct({
        ConnectionType: ConnectionType,
        ConnectionProperties: ConnectionProperties,
        AuthenticationConfiguration: Schema_optionalKey(
          AuthenticationConfigurationInput,
        ),
      }).annotate({ identifier: "TestConnectionInput" }),
  );

export type TestConnectionInput = {
  readonly ConnectionType: ConnectionType;
  readonly ConnectionProperties: ConnectionProperties;
  readonly AuthenticationConfiguration?: AuthenticationConfigurationInput;
};

export const IcebergInput: Schema_Codec<IcebergInput> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<IcebergInput> =>
      Schema_Struct({
        MetadataOperation: MetadataOperation,
        Version: Schema_optionalKey(VersionString),
        CreateIcebergTableInput: Schema_optionalKey(CreateIcebergTableInput),
      }).annotate({ identifier: "IcebergInput" }),
  );

export type IcebergInput = {
  readonly MetadataOperation: MetadataOperation;
  readonly Version?: VersionString;
  readonly CreateIcebergTableInput?: CreateIcebergTableInput;
};

export const UpdateIcebergTableInput: Schema_Codec<UpdateIcebergTableInput> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<UpdateIcebergTableInput> =>
      Schema_Struct({
        Updates: Schema_Array(IcebergTableUpdate),
      }).annotate({ identifier: "UpdateIcebergTableInput" }),
  );

export type UpdateIcebergTableInput = {
  readonly Updates: ReadonlyArray<IcebergTableUpdate>;
};

export const Route: Schema_Codec<Route> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<Route> =>
    Schema_Struct({
      Name: NodeName,
      Inputs: Schema_Array(NodeId).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1),
      ),
      GroupFiltersList: Schema_Array(GroupFilters),
    }).annotate({ identifier: "Route" }),
);

export type Route = {
  readonly Name: NodeName;
  readonly Inputs: ReadonlyArray<NodeId>;
  readonly GroupFiltersList: ReadonlyArray<GroupFilters>;
};

export const Recipe: Schema_Codec<Recipe> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<Recipe> =>
    Schema_Struct({
      Name: NodeName,
      Inputs: Schema_Array(NodeId).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1),
      ),
      RecipeReference: Schema_optionalKey(RecipeReference),
      RecipeSteps: Schema_optionalKey(Schema_Array(RecipeStep)),
    }).annotate({ identifier: "Recipe" }),
);

export type Recipe = {
  readonly Name: NodeName;
  readonly Inputs: ReadonlyArray<NodeId>;
  readonly RecipeReference?: RecipeReference;
  readonly RecipeSteps?: ReadonlyArray<RecipeStep>;
};

export const Table: Schema_Codec<Table> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<Table> =>
    Schema_Struct({
      Name: NameString,
      DatabaseName: Schema_optionalKey(NameString),
      Description: Schema_optionalKey(DescriptionString),
      Owner: Schema_optionalKey(NameString),
      CreateTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      UpdateTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastAccessTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastAnalyzedTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Retention: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      StorageDescriptor: Schema_optionalKey(StorageDescriptor),
      PartitionKeys: Schema_optionalKey(Schema_Array(Column)),
      ViewOriginalText: Schema_optionalKey(ViewTextString),
      ViewExpandedText: Schema_optionalKey(ViewTextString),
      TableType: Schema_optionalKey(TableTypeString),
      Parameters: Schema_optionalKey(ParametersMap),
      CreatedBy: Schema_optionalKey(NameString),
      IsRegisteredWithLakeFormation: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      TargetTable: Schema_optionalKey(TableIdentifier),
      CatalogId: Schema_optionalKey(CatalogIdString),
      VersionId: Schema_optionalKey(VersionString),
      FederatedTable: Schema_optionalKey(FederatedTable),
      ViewDefinition: Schema_optionalKey(ViewDefinition),
      IsMultiDialectView: Schema_optionalKey(Schema_Boolean),
      IsMaterializedView: Schema_optionalKey(Schema_Boolean),
      IcebergTableMetadata: Schema_optionalKey(IcebergTableMetadata),
      Status: Schema_optionalKey(TableStatus),
      RLSProperties: Schema_optionalKey(RLSProperties),
    }).annotate({ identifier: "Table" }),
);

export type Table = {
  readonly Name: NameString;
  readonly DatabaseName?: NameString;
  readonly Description?: DescriptionString;
  readonly Owner?: NameString;
  readonly CreateTime?: typeof Schema_Number.Type;
  readonly UpdateTime?: typeof Schema_Number.Type;
  readonly LastAccessTime?: typeof Schema_Number.Type;
  readonly LastAnalyzedTime?: typeof Schema_Number.Type;
  readonly Retention?: typeof Schema_Number.Type;
  readonly StorageDescriptor?: StorageDescriptor;
  readonly PartitionKeys?: ReadonlyArray<Column>;
  readonly ViewOriginalText?: ViewTextString;
  readonly ViewExpandedText?: ViewTextString;
  readonly TableType?: TableTypeString;
  readonly Parameters?: ParametersMap;
  readonly CreatedBy?: NameString;
  readonly IsRegisteredWithLakeFormation?: typeof Schema_Boolean.Type;
  readonly TargetTable?: TableIdentifier;
  readonly CatalogId?: CatalogIdString;
  readonly VersionId?: VersionString;
  readonly FederatedTable?: FederatedTable;
  readonly ViewDefinition?: ViewDefinition;
  readonly IsMultiDialectView?: typeof Schema_Boolean.Type;
  readonly IsMaterializedView?: typeof Schema_Boolean.Type;
  readonly IcebergTableMetadata?: IcebergTableMetadata;
  readonly Status?: TableStatus;
  readonly RLSProperties?: RLSProperties;
};

export const DataQualityRulesetEvaluationRun: Schema_Codec<DataQualityRulesetEvaluationRun> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DataQualityRulesetEvaluationRun> =>
      Schema_Struct({
        RunId: Schema_optionalKey(HashString),
        DataSource: Schema_optionalKey(DataSource),
        Role: Schema_optionalKey(Schema_String),
        NumberOfWorkers: Schema_optionalKey(
          Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
        ),
        Timeout: Schema_optionalKey(
          Schema_Number.annotate({ format: "int32" }).check(
            Schema_isInt(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
        AdditionalRunOptions: Schema_optionalKey(
          DataQualityEvaluationRunAdditionalRunOptions,
        ),
        Status: Schema_optionalKey(TaskStatusType),
        ErrorString: Schema_optionalKey(Schema_String),
        StartedOn: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        LastModifiedOn: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        CompletedOn: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        ExecutionTime: Schema_optionalKey(
          Schema_Number.annotate({ format: "int32", default: 0 }).check(
            Schema_isInt(),
          ),
        ),
        RulesetNames: Schema_optionalKey(
          Schema_Array(NameString).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(10),
          ),
        ),
        ResultIds: Schema_optionalKey(
          Schema_Array(HashString).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(10),
          ),
        ),
        AdditionalDataSources: Schema_optionalKey(DataSourceMap),
      }).annotate({ identifier: "DataQualityRulesetEvaluationRun" }),
  );

export type DataQualityRulesetEvaluationRun = {
  readonly RunId?: HashString;
  readonly DataSource?: DataSource;
  readonly Role?: typeof Schema_String.Type;
  readonly NumberOfWorkers?: typeof Schema_Number.Type;
  readonly Timeout?: typeof Schema_Number.Type;
  readonly AdditionalRunOptions?: DataQualityEvaluationRunAdditionalRunOptions;
  readonly Status?: TaskStatusType;
  readonly ErrorString?: typeof Schema_String.Type;
  readonly StartedOn?: typeof Schema_Number.Type;
  readonly LastModifiedOn?: typeof Schema_Number.Type;
  readonly CompletedOn?: typeof Schema_Number.Type;
  readonly ExecutionTime?: typeof Schema_Number.Type;
  readonly RulesetNames?: ReadonlyArray<NameString>;
  readonly ResultIds?: ReadonlyArray<HashString>;
  readonly AdditionalDataSources?: DataSourceMap;
};

export const BatchTableOptimizer: Schema_Codec<BatchTableOptimizer> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<BatchTableOptimizer> =>
      Schema_Struct({
        catalogId: Schema_optionalKey(CatalogIdString),
        databaseName: Schema_optionalKey(DatabaseNameString),
        tableName: Schema_optionalKey(TableNameString),
        tableOptimizer: Schema_optionalKey(TableOptimizer),
      }).annotate({ identifier: "BatchTableOptimizer" }),
  );

export type BatchTableOptimizer = {
  readonly catalogId?: CatalogIdString;
  readonly databaseName?: DatabaseNameString;
  readonly tableName?: TableNameString;
  readonly tableOptimizer?: TableOptimizer;
};

export const BatchUpdatePartitionRequestEntry: Schema_Codec<BatchUpdatePartitionRequestEntry> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<BatchUpdatePartitionRequestEntry> =>
      Schema_Struct({
        PartitionValueList: Schema_Array(ValueString).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
        PartitionInput: PartitionInput,
      }).annotate({ identifier: "BatchUpdatePartitionRequestEntry" }),
  );

export type BatchUpdatePartitionRequestEntry = {
  readonly PartitionValueList: ReadonlyArray<ValueString>;
  readonly PartitionInput: PartitionInput;
};

export const UnfilteredPartition: Schema_Codec<UnfilteredPartition> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<UnfilteredPartition> =>
      Schema_Struct({
        Partition: Schema_optionalKey(Partition),
        AuthorizedColumns: Schema_optionalKey(Schema_Array(NameString)),
        IsRegisteredWithLakeFormation: Schema_optionalKey(
          Schema_Boolean.annotate({ default: false }),
        ),
      }).annotate({ identifier: "UnfilteredPartition" }),
  );

export type UnfilteredPartition = {
  readonly Partition?: Partition;
  readonly AuthorizedColumns?: ReadonlyArray<NameString>;
  readonly IsRegisteredWithLakeFormation?: typeof Schema_Boolean.Type;
};

export const Node: Schema_Codec<Node> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<Node> =>
    Schema_Struct({
      Type: Schema_optionalKey(NodeType),
      Name: Schema_optionalKey(NameString),
      UniqueId: Schema_optionalKey(NameString),
      TriggerDetails: Schema_optionalKey(TriggerNodeDetails),
      JobDetails: Schema_optionalKey(JobNodeDetails),
      CrawlerDetails: Schema_optionalKey(CrawlerNodeDetails),
    }).annotate({ identifier: "Node" }),
);

export type Node = {
  readonly Type?: NodeType;
  readonly Name?: NameString;
  readonly UniqueId?: NameString;
  readonly TriggerDetails?: TriggerNodeDetails;
  readonly JobDetails?: JobNodeDetails;
  readonly CrawlerDetails?: CrawlerNodeDetails;
};

export const ComputeEnvironmentConfigurationMap: Schema_Codec<ComputeEnvironmentConfigurationMap> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ComputeEnvironmentConfigurationMap> =>
      Schema_Record(Schema_String, ComputeEnvironmentConfiguration).check(
        Schema_isPropertyNames(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
          ),
        ).annotate({
          identifier: "ComputeEnvironmentConfigurationMap",
          expected: "an object with property names matching the schema",
        }),
      ),
  );

export type ComputeEnvironmentConfigurationMap = Readonly<
  Record<typeof Schema_String.Type, ComputeEnvironmentConfiguration>
>;

export const SourceConfiguration: Schema_Codec<SourceConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SourceConfiguration> =>
      Schema_Struct({
        RequestMethod: Schema_optionalKey(HTTPMethod),
        RequestPath: Schema_optionalKey(PathString),
        RequestParameters: Schema_optionalKey(Schema_Array(ConnectorProperty)),
        ResponseConfiguration: Schema_optionalKey(ResponseConfiguration),
        PaginationConfiguration: Schema_optionalKey(PaginationConfiguration),
        FilterConfiguration: Schema_optionalKey(FilterConfiguration),
      }).annotate({ identifier: "SourceConfiguration" }),
  );

export type SourceConfiguration = {
  readonly RequestMethod?: HTTPMethod;
  readonly RequestPath?: PathString;
  readonly RequestParameters?: ReadonlyArray<ConnectorProperty>;
  readonly ResponseConfiguration?: ResponseConfiguration;
  readonly PaginationConfiguration?: PaginationConfiguration;
  readonly FilterConfiguration?: FilterConfiguration;
};

export const OpenTableFormatInput: Schema_Codec<OpenTableFormatInput> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<OpenTableFormatInput> =>
      Schema_Struct({
        IcebergInput: Schema_optionalKey(IcebergInput),
      }).annotate({ identifier: "OpenTableFormatInput" }),
  );

export type OpenTableFormatInput = {
  readonly IcebergInput?: IcebergInput;
};

export const UpdateIcebergInput: Schema_Codec<UpdateIcebergInput> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<UpdateIcebergInput> =>
      Schema_Struct({
        UpdateIcebergTableInput: UpdateIcebergTableInput,
      }).annotate({ identifier: "UpdateIcebergInput" }),
  );

export type UpdateIcebergInput = {
  readonly UpdateIcebergTableInput: UpdateIcebergTableInput;
};

export const CodeGenConfigurationNode: Schema_Codec<CodeGenConfigurationNode> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CodeGenConfigurationNode> =>
      Schema_Struct({
        AthenaConnectorSource: Schema_optionalKey(AthenaConnectorSource),
        JDBCConnectorSource: Schema_optionalKey(JDBCConnectorSource),
        SparkConnectorSource: Schema_optionalKey(SparkConnectorSource),
        CatalogSource: Schema_optionalKey(CatalogSource),
        RedshiftSource: Schema_optionalKey(RedshiftSource),
        S3CatalogSource: Schema_optionalKey(S3CatalogSource),
        S3CsvSource: Schema_optionalKey(S3CsvSource),
        S3JsonSource: Schema_optionalKey(S3JsonSource),
        S3ParquetSource: Schema_optionalKey(S3ParquetSource),
        RelationalCatalogSource: Schema_optionalKey(RelationalCatalogSource),
        DynamoDBCatalogSource: Schema_optionalKey(DynamoDBCatalogSource),
        JDBCConnectorTarget: Schema_optionalKey(JDBCConnectorTarget),
        SparkConnectorTarget: Schema_optionalKey(SparkConnectorTarget),
        CatalogTarget: Schema_optionalKey(BasicCatalogTarget),
        RedshiftTarget: Schema_optionalKey(RedshiftTarget),
        S3CatalogTarget: Schema_optionalKey(S3CatalogTarget),
        S3GlueParquetTarget: Schema_optionalKey(S3GlueParquetTarget),
        S3DirectTarget: Schema_optionalKey(S3DirectTarget),
        ApplyMapping: Schema_optionalKey(ApplyMapping),
        SelectFields: Schema_optionalKey(SelectFields),
        DropFields: Schema_optionalKey(DropFields),
        RenameField: Schema_optionalKey(RenameField),
        Spigot: Schema_optionalKey(Spigot),
        Join: Schema_optionalKey(Join),
        SplitFields: Schema_optionalKey(SplitFields),
        SelectFromCollection: Schema_optionalKey(SelectFromCollection),
        FillMissingValues: Schema_optionalKey(FillMissingValues),
        Filter: Schema_optionalKey(Filter),
        CustomCode: Schema_optionalKey(CustomCode),
        SparkSQL: Schema_optionalKey(SparkSQL),
        DirectKinesisSource: Schema_optionalKey(DirectKinesisSource),
        DirectKafkaSource: Schema_optionalKey(DirectKafkaSource),
        CatalogKinesisSource: Schema_optionalKey(CatalogKinesisSource),
        CatalogKafkaSource: Schema_optionalKey(CatalogKafkaSource),
        DropNullFields: Schema_optionalKey(DropNullFields),
        Merge: Schema_optionalKey(Merge),
        Union: Schema_optionalKey(Union),
        PIIDetection: Schema_optionalKey(PIIDetection),
        Aggregate: Schema_optionalKey(Aggregate),
        DropDuplicates: Schema_optionalKey(DropDuplicates),
        GovernedCatalogTarget: Schema_optionalKey(GovernedCatalogTarget),
        GovernedCatalogSource: Schema_optionalKey(GovernedCatalogSource),
        MicrosoftSQLServerCatalogSource: Schema_optionalKey(
          MicrosoftSQLServerCatalogSource,
        ),
        MySQLCatalogSource: Schema_optionalKey(MySQLCatalogSource),
        OracleSQLCatalogSource: Schema_optionalKey(OracleSQLCatalogSource),
        PostgreSQLCatalogSource: Schema_optionalKey(PostgreSQLCatalogSource),
        MicrosoftSQLServerCatalogTarget: Schema_optionalKey(
          MicrosoftSQLServerCatalogTarget,
        ),
        MySQLCatalogTarget: Schema_optionalKey(MySQLCatalogTarget),
        OracleSQLCatalogTarget: Schema_optionalKey(OracleSQLCatalogTarget),
        PostgreSQLCatalogTarget: Schema_optionalKey(PostgreSQLCatalogTarget),
        Route: Schema_optionalKey(Route),
        DynamicTransform: Schema_optionalKey(DynamicTransform),
        EvaluateDataQuality: Schema_optionalKey(EvaluateDataQuality),
        S3CatalogHudiSource: Schema_optionalKey(S3CatalogHudiSource),
        CatalogHudiSource: Schema_optionalKey(CatalogHudiSource),
        S3HudiSource: Schema_optionalKey(S3HudiSource),
        S3HudiCatalogTarget: Schema_optionalKey(S3HudiCatalogTarget),
        S3HudiDirectTarget: Schema_optionalKey(S3HudiDirectTarget),
        DirectJDBCSource: Schema_optionalKey(DirectJDBCSource),
        S3CatalogDeltaSource: Schema_optionalKey(S3CatalogDeltaSource),
        CatalogDeltaSource: Schema_optionalKey(CatalogDeltaSource),
        S3DeltaSource: Schema_optionalKey(S3DeltaSource),
        S3DeltaCatalogTarget: Schema_optionalKey(S3DeltaCatalogTarget),
        S3DeltaDirectTarget: Schema_optionalKey(S3DeltaDirectTarget),
        AmazonRedshiftSource: Schema_optionalKey(AmazonRedshiftSource),
        AmazonRedshiftTarget: Schema_optionalKey(AmazonRedshiftTarget),
        EvaluateDataQualityMultiFrame: Schema_optionalKey(
          EvaluateDataQualityMultiFrame,
        ),
        Recipe: Schema_optionalKey(Recipe),
        SnowflakeSource: Schema_optionalKey(SnowflakeSource),
        SnowflakeTarget: Schema_optionalKey(SnowflakeTarget),
        ConnectorDataSource: Schema_optionalKey(ConnectorDataSource),
        ConnectorDataTarget: Schema_optionalKey(ConnectorDataTarget),
        S3CatalogIcebergSource: Schema_optionalKey(S3CatalogIcebergSource),
        CatalogIcebergSource: Schema_optionalKey(CatalogIcebergSource),
        S3IcebergCatalogTarget: Schema_optionalKey(S3IcebergCatalogTarget),
        S3IcebergDirectTarget: Schema_optionalKey(S3IcebergDirectTarget),
        S3ExcelSource: Schema_optionalKey(S3ExcelSource),
        S3HyperDirectTarget: Schema_optionalKey(S3HyperDirectTarget),
        DynamoDBELTConnectorSource: Schema_optionalKey(
          DynamoDBELTConnectorSource,
        ),
      }).annotate({ identifier: "CodeGenConfigurationNode" }),
  );

export type CodeGenConfigurationNode = {
  readonly AthenaConnectorSource?: AthenaConnectorSource;
  readonly JDBCConnectorSource?: JDBCConnectorSource;
  readonly SparkConnectorSource?: SparkConnectorSource;
  readonly CatalogSource?: CatalogSource;
  readonly RedshiftSource?: RedshiftSource;
  readonly S3CatalogSource?: S3CatalogSource;
  readonly S3CsvSource?: S3CsvSource;
  readonly S3JsonSource?: S3JsonSource;
  readonly S3ParquetSource?: S3ParquetSource;
  readonly RelationalCatalogSource?: RelationalCatalogSource;
  readonly DynamoDBCatalogSource?: DynamoDBCatalogSource;
  readonly JDBCConnectorTarget?: JDBCConnectorTarget;
  readonly SparkConnectorTarget?: SparkConnectorTarget;
  readonly CatalogTarget?: BasicCatalogTarget;
  readonly RedshiftTarget?: RedshiftTarget;
  readonly S3CatalogTarget?: S3CatalogTarget;
  readonly S3GlueParquetTarget?: S3GlueParquetTarget;
  readonly S3DirectTarget?: S3DirectTarget;
  readonly ApplyMapping?: ApplyMapping;
  readonly SelectFields?: SelectFields;
  readonly DropFields?: DropFields;
  readonly RenameField?: RenameField;
  readonly Spigot?: Spigot;
  readonly Join?: Join;
  readonly SplitFields?: SplitFields;
  readonly SelectFromCollection?: SelectFromCollection;
  readonly FillMissingValues?: FillMissingValues;
  readonly Filter?: Filter;
  readonly CustomCode?: CustomCode;
  readonly SparkSQL?: SparkSQL;
  readonly DirectKinesisSource?: DirectKinesisSource;
  readonly DirectKafkaSource?: DirectKafkaSource;
  readonly CatalogKinesisSource?: CatalogKinesisSource;
  readonly CatalogKafkaSource?: CatalogKafkaSource;
  readonly DropNullFields?: DropNullFields;
  readonly Merge?: Merge;
  readonly Union?: Union;
  readonly PIIDetection?: PIIDetection;
  readonly Aggregate?: Aggregate;
  readonly DropDuplicates?: DropDuplicates;
  readonly GovernedCatalogTarget?: GovernedCatalogTarget;
  readonly GovernedCatalogSource?: GovernedCatalogSource;
  readonly MicrosoftSQLServerCatalogSource?: MicrosoftSQLServerCatalogSource;
  readonly MySQLCatalogSource?: MySQLCatalogSource;
  readonly OracleSQLCatalogSource?: OracleSQLCatalogSource;
  readonly PostgreSQLCatalogSource?: PostgreSQLCatalogSource;
  readonly MicrosoftSQLServerCatalogTarget?: MicrosoftSQLServerCatalogTarget;
  readonly MySQLCatalogTarget?: MySQLCatalogTarget;
  readonly OracleSQLCatalogTarget?: OracleSQLCatalogTarget;
  readonly PostgreSQLCatalogTarget?: PostgreSQLCatalogTarget;
  readonly Route?: Route;
  readonly DynamicTransform?: DynamicTransform;
  readonly EvaluateDataQuality?: EvaluateDataQuality;
  readonly S3CatalogHudiSource?: S3CatalogHudiSource;
  readonly CatalogHudiSource?: CatalogHudiSource;
  readonly S3HudiSource?: S3HudiSource;
  readonly S3HudiCatalogTarget?: S3HudiCatalogTarget;
  readonly S3HudiDirectTarget?: S3HudiDirectTarget;
  readonly DirectJDBCSource?: DirectJDBCSource;
  readonly S3CatalogDeltaSource?: S3CatalogDeltaSource;
  readonly CatalogDeltaSource?: CatalogDeltaSource;
  readonly S3DeltaSource?: S3DeltaSource;
  readonly S3DeltaCatalogTarget?: S3DeltaCatalogTarget;
  readonly S3DeltaDirectTarget?: S3DeltaDirectTarget;
  readonly AmazonRedshiftSource?: AmazonRedshiftSource;
  readonly AmazonRedshiftTarget?: AmazonRedshiftTarget;
  readonly EvaluateDataQualityMultiFrame?: EvaluateDataQualityMultiFrame;
  readonly Recipe?: Recipe;
  readonly SnowflakeSource?: SnowflakeSource;
  readonly SnowflakeTarget?: SnowflakeTarget;
  readonly ConnectorDataSource?: ConnectorDataSource;
  readonly ConnectorDataTarget?: ConnectorDataTarget;
  readonly S3CatalogIcebergSource?: S3CatalogIcebergSource;
  readonly CatalogIcebergSource?: CatalogIcebergSource;
  readonly S3IcebergCatalogTarget?: S3IcebergCatalogTarget;
  readonly S3IcebergDirectTarget?: S3IcebergDirectTarget;
  readonly S3ExcelSource?: S3ExcelSource;
  readonly S3HyperDirectTarget?: S3HyperDirectTarget;
  readonly DynamoDBELTConnectorSource?: DynamoDBELTConnectorSource;
};

export const TableVersion: Schema_Codec<TableVersion> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TableVersion> =>
      Schema_Struct({
        Table: Schema_optionalKey(Table),
        VersionId: Schema_optionalKey(VersionString),
      }).annotate({ identifier: "TableVersion" }),
  );

export type TableVersion = {
  readonly Table?: Table;
  readonly VersionId?: VersionString;
};

export const WorkflowGraph: Schema_Codec<WorkflowGraph> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<WorkflowGraph> =>
      Schema_Struct({
        Nodes: Schema_optionalKey(Schema_Array(Node)),
        Edges: Schema_optionalKey(Schema_Array(Edge)),
      }).annotate({ identifier: "WorkflowGraph" }),
  );

export type WorkflowGraph = {
  readonly Nodes?: ReadonlyArray<Node>;
  readonly Edges?: ReadonlyArray<Edge>;
};

export const EntityConfiguration: Schema_Codec<EntityConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<EntityConfiguration> =>
      Schema_Struct({
        SourceConfiguration: Schema_optionalKey(SourceConfiguration),
        Schema: Schema_optionalKey(FieldDefinitionMap),
      }).annotate({ identifier: "EntityConfiguration" }),
  );

export type EntityConfiguration = {
  readonly SourceConfiguration?: SourceConfiguration;
  readonly Schema?: FieldDefinitionMap;
};

export const UpdateOpenTableFormatInput: Schema_Codec<UpdateOpenTableFormatInput> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<UpdateOpenTableFormatInput> =>
      Schema_Struct({
        UpdateIcebergInput: Schema_optionalKey(UpdateIcebergInput),
      }).annotate({ identifier: "UpdateOpenTableFormatInput" }),
  );

export type UpdateOpenTableFormatInput = {
  readonly UpdateIcebergInput?: UpdateIcebergInput;
};

export const CodeGenConfigurationNodes: Schema_Codec<CodeGenConfigurationNodes> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CodeGenConfigurationNodes> =>
      Schema_Record(Schema_String, CodeGenConfigurationNode)
        .annotate({ format: "password" })
        .check(
          Schema_isPropertyNames(
            Schema_String.check(schemaPattern_14),
          ).annotate({
            identifier: "CodeGenConfigurationNodes",
            expected: "an object with property names matching the schema",
          }),
        ),
  );

export type CodeGenConfigurationNodes = Readonly<
  Record<typeof Schema_String.Type, CodeGenConfigurationNode>
>;

export const WorkflowRun: Schema_Codec<WorkflowRun> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<WorkflowRun> =>
      Schema_Struct({
        Name: Schema_optionalKey(NameString),
        WorkflowRunId: Schema_optionalKey(IdString),
        PreviousRunId: Schema_optionalKey(IdString),
        WorkflowRunProperties: Schema_optionalKey(WorkflowRunProperties),
        StartedOn: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        CompletedOn: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        Status: Schema_optionalKey(WorkflowRunStatus),
        ErrorMessage: Schema_optionalKey(Schema_String),
        Statistics: Schema_optionalKey(WorkflowRunStatistics),
        Graph: Schema_optionalKey(WorkflowGraph),
        StartingEventBatchCondition: Schema_optionalKey(
          StartingEventBatchCondition,
        ),
      }).annotate({ identifier: "WorkflowRun" }),
  );

export type WorkflowRun = {
  readonly Name?: NameString;
  readonly WorkflowRunId?: IdString;
  readonly PreviousRunId?: IdString;
  readonly WorkflowRunProperties?: WorkflowRunProperties;
  readonly StartedOn?: typeof Schema_Number.Type;
  readonly CompletedOn?: typeof Schema_Number.Type;
  readonly Status?: WorkflowRunStatus;
  readonly ErrorMessage?: typeof Schema_String.Type;
  readonly Statistics?: WorkflowRunStatistics;
  readonly Graph?: WorkflowGraph;
  readonly StartingEventBatchCondition?: StartingEventBatchCondition;
};

export const EntityConfigurationMap: Schema_Codec<EntityConfigurationMap> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<EntityConfigurationMap> =>
      Schema_Record(Schema_String, EntityConfiguration).check(
        Schema_isPropertyNames(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_35,
          ),
        ).annotate({
          identifier: "EntityConfigurationMap",
          expected: "an object with property names matching the schema",
        }),
      ),
  );

export type EntityConfigurationMap = Readonly<
  Record<typeof Schema_String.Type, EntityConfiguration>
>;

export const Job: Schema_Codec<Job> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<Job> =>
    Schema_Struct({
      Name: Schema_optionalKey(NameString),
      JobMode: Schema_optionalKey(JobMode),
      JobRunQueuingEnabled: Schema_optionalKey(Schema_Boolean),
      Description: Schema_optionalKey(DescriptionString),
      LogUri: Schema_optionalKey(Schema_String),
      Role: Schema_optionalKey(Schema_String),
      CreatedOn: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedOn: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      ExecutionProperty: Schema_optionalKey(ExecutionProperty),
      Command: Schema_optionalKey(JobCommand),
      DefaultArguments: Schema_optionalKey(GenericMap),
      NonOverridableArguments: Schema_optionalKey(GenericMap),
      Connections: Schema_optionalKey(ConnectionsList),
      MaxRetries: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
        ),
      ),
      AllocatedCapacity: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
        ),
      ),
      Timeout: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      MaxCapacity: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      WorkerType: Schema_optionalKey(WorkerType),
      NumberOfWorkers: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      SecurityConfiguration: Schema_optionalKey(NameString),
      NotificationProperty: Schema_optionalKey(NotificationProperty),
      GlueVersion: Schema_optionalKey(GlueVersionString),
      CodeGenConfigurationNodes: Schema_optionalKey(CodeGenConfigurationNodes),
      ExecutionClass: Schema_optionalKey(ExecutionClass),
      SourceControlDetails: Schema_optionalKey(SourceControlDetails),
      MaintenanceWindow: Schema_optionalKey(MaintenanceWindow),
      ProfileName: Schema_optionalKey(NameString),
    }).annotate({ identifier: "Job" }),
);

export type Job = {
  readonly Name?: NameString;
  readonly JobMode?: JobMode;
  readonly JobRunQueuingEnabled?: typeof Schema_Boolean.Type;
  readonly Description?: DescriptionString;
  readonly LogUri?: typeof Schema_String.Type;
  readonly Role?: typeof Schema_String.Type;
  readonly CreatedOn?: typeof Schema_Number.Type;
  readonly LastModifiedOn?: typeof Schema_Number.Type;
  readonly ExecutionProperty?: ExecutionProperty;
  readonly Command?: JobCommand;
  readonly DefaultArguments?: GenericMap;
  readonly NonOverridableArguments?: GenericMap;
  readonly Connections?: ConnectionsList;
  readonly MaxRetries?: typeof Schema_Number.Type;
  readonly AllocatedCapacity?: typeof Schema_Number.Type;
  readonly Timeout?: typeof Schema_Number.Type;
  readonly MaxCapacity?: typeof Schema_Number.Type;
  readonly WorkerType?: WorkerType;
  readonly NumberOfWorkers?: typeof Schema_Number.Type;
  readonly SecurityConfiguration?: NameString;
  readonly NotificationProperty?: NotificationProperty;
  readonly GlueVersion?: GlueVersionString;
  readonly CodeGenConfigurationNodes?: CodeGenConfigurationNodes;
  readonly ExecutionClass?: ExecutionClass;
  readonly SourceControlDetails?: SourceControlDetails;
  readonly MaintenanceWindow?: MaintenanceWindow;
  readonly ProfileName?: NameString;
};

export const JobUpdate: Schema_Codec<JobUpdate> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<JobUpdate> =>
      Schema_Struct({
        JobMode: Schema_optionalKey(JobMode),
        JobRunQueuingEnabled: Schema_optionalKey(Schema_Boolean),
        Description: Schema_optionalKey(DescriptionString),
        LogUri: Schema_optionalKey(Schema_String),
        Role: Schema_optionalKey(Schema_String),
        ExecutionProperty: Schema_optionalKey(ExecutionProperty),
        Command: Schema_optionalKey(JobCommand),
        DefaultArguments: Schema_optionalKey(GenericMap),
        NonOverridableArguments: Schema_optionalKey(GenericMap),
        Connections: Schema_optionalKey(ConnectionsList),
        MaxRetries: Schema_optionalKey(
          Schema_Number.annotate({ format: "int32", default: 0 }).check(
            Schema_isInt(),
          ),
        ),
        AllocatedCapacity: Schema_optionalKey(
          Schema_Number.annotate({ format: "int32", default: 0 }).check(
            Schema_isInt(),
          ),
        ),
        Timeout: Schema_optionalKey(
          Schema_Number.annotate({ format: "int32" }).check(
            Schema_isInt(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
        MaxCapacity: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        WorkerType: Schema_optionalKey(WorkerType),
        NumberOfWorkers: Schema_optionalKey(
          Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
        ),
        SecurityConfiguration: Schema_optionalKey(NameString),
        NotificationProperty: Schema_optionalKey(NotificationProperty),
        GlueVersion: Schema_optionalKey(GlueVersionString),
        CodeGenConfigurationNodes: Schema_optionalKey(
          CodeGenConfigurationNodes,
        ),
        ExecutionClass: Schema_optionalKey(ExecutionClass),
        SourceControlDetails: Schema_optionalKey(SourceControlDetails),
        MaintenanceWindow: Schema_optionalKey(MaintenanceWindow),
      }).annotate({ identifier: "JobUpdate" }),
  );

export type JobUpdate = {
  readonly JobMode?: JobMode;
  readonly JobRunQueuingEnabled?: typeof Schema_Boolean.Type;
  readonly Description?: DescriptionString;
  readonly LogUri?: typeof Schema_String.Type;
  readonly Role?: typeof Schema_String.Type;
  readonly ExecutionProperty?: ExecutionProperty;
  readonly Command?: JobCommand;
  readonly DefaultArguments?: GenericMap;
  readonly NonOverridableArguments?: GenericMap;
  readonly Connections?: ConnectionsList;
  readonly MaxRetries?: typeof Schema_Number.Type;
  readonly AllocatedCapacity?: typeof Schema_Number.Type;
  readonly Timeout?: typeof Schema_Number.Type;
  readonly MaxCapacity?: typeof Schema_Number.Type;
  readonly WorkerType?: WorkerType;
  readonly NumberOfWorkers?: typeof Schema_Number.Type;
  readonly SecurityConfiguration?: NameString;
  readonly NotificationProperty?: NotificationProperty;
  readonly GlueVersion?: GlueVersionString;
  readonly CodeGenConfigurationNodes?: CodeGenConfigurationNodes;
  readonly ExecutionClass?: ExecutionClass;
  readonly SourceControlDetails?: SourceControlDetails;
  readonly MaintenanceWindow?: MaintenanceWindow;
};

export const Workflow: Schema_Codec<Workflow> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<Workflow> =>
    Schema_Struct({
      Name: Schema_optionalKey(NameString),
      Description: Schema_optionalKey(Schema_String),
      DefaultRunProperties: Schema_optionalKey(WorkflowRunProperties),
      CreatedOn: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedOn: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastRun: Schema_optionalKey(WorkflowRun),
      Graph: Schema_optionalKey(WorkflowGraph),
      MaxConcurrentRuns: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      BlueprintDetails: Schema_optionalKey(BlueprintDetails),
    }).annotate({ identifier: "Workflow" }),
);

export type Workflow = {
  readonly Name?: NameString;
  readonly Description?: typeof Schema_String.Type;
  readonly DefaultRunProperties?: WorkflowRunProperties;
  readonly CreatedOn?: typeof Schema_Number.Type;
  readonly LastModifiedOn?: typeof Schema_Number.Type;
  readonly LastRun?: WorkflowRun;
  readonly Graph?: WorkflowGraph;
  readonly MaxConcurrentRuns?: typeof Schema_Number.Type;
  readonly BlueprintDetails?: BlueprintDetails;
};

export const RestConfiguration: Schema_Codec<RestConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RestConfiguration> =>
      Schema_Struct({
        GlobalSourceConfiguration: Schema_optionalKey(SourceConfiguration),
        ValidationEndpointConfiguration:
          Schema_optionalKey(SourceConfiguration),
        EntityConfigurations: Schema_optionalKey(EntityConfigurationMap),
      }).annotate({ identifier: "RestConfiguration" }),
  );

export type RestConfiguration = {
  readonly GlobalSourceConfiguration?: SourceConfiguration;
  readonly ValidationEndpointConfiguration?: SourceConfiguration;
  readonly EntityConfigurations?: EntityConfigurationMap;
};
