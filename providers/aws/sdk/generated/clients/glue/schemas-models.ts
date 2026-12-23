// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { Function as Fn } from "effect";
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
  Union as Schema_Union,
  Struct,
  suspend,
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
  schemaPattern_62,
  schemaPattern_63,
  schemaPattern_64,
  schemaPattern_65,
} from "./schemaPatterns.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);

export const AssetId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1087),
    schemaPattern.annotate({ identifier: "AssetId" }),
  ),
);

export type AssetId = typeof AssetId.Type;

export const IterableFormName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_2.annotate({ identifier: "IterableFormName" }),
  ),
);

export type IterableFormName = typeof IterableFormName.Type;

export const ItemIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1087).annotate({ identifier: "ItemIdentifier" }),
  ),
);

export type ItemIdentifier = typeof ItemIdentifier.Type;

export const GlossaryTermId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(36),
    schemaPattern_3.annotate({ identifier: "GlossaryTermId" }),
  ),
);

export type GlossaryTermId = typeof GlossaryTermId.Type;

export const HashString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_4.annotate({ identifier: "HashString" }),
  ),
);

export type HashString = typeof HashString.Type;

export const CatalogIdString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_4.annotate({ identifier: "CatalogIdString" }),
  ),
);

export type CatalogIdString = typeof CatalogIdString.Type;

export const NameString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_4.annotate({ identifier: "NameString" }),
  ),
);

export type NameString = typeof NameString.Type;

export const TransactionIdString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_5.annotate({ identifier: "TransactionIdString" }),
  ),
);

export type TransactionIdString = typeof TransactionIdString.Type;

export const VersionString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_4.annotate({ identifier: "VersionString" }),
  ),
);

export type VersionString = typeof VersionString.Type;

export const OrchestrationNameString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_6.annotate({ identifier: "OrchestrationNameString" }),
  ),
);

export type OrchestrationNameString = typeof OrchestrationNameString.Type;

export const FederationSourceErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("AccessDeniedException"),
    Literal("EntityNotFoundException"),
    Literal("InvalidCredentialsException"),
    Literal("InvalidInputException"),
    Literal("InvalidResponseException"),
    Literal("OperationTimeoutException"),
    Literal("OperationNotSupportedException"),
    Literal("InternalServiceException"),
    Literal("PartialFailureException"),
    Literal("ThrottlingException"),
  ]).annotate({ identifier: "FederationSourceErrorCode" }),
);

export type FederationSourceErrorCode = typeof FederationSourceErrorCode.Type;

export const IdString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_4.annotate({ identifier: "IdString" }),
  ),
);

export type IdString = typeof IdString.Type;

export const TaskStatusType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("STARTING"),
    Literal("RUNNING"),
    Literal("STOPPING"),
    Literal("STOPPED"),
    Literal("SUCCEEDED"),
    Literal("FAILED"),
    Literal("TIMEOUT"),
  ]).annotate({ identifier: "TaskStatusType" }),
);

export type TaskStatusType = typeof TaskStatusType.Type;

export const DataFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("AVRO"),
    Literal("JSON"),
    Literal("PROTOBUF"),
  ]).annotate({ identifier: "DataFormat" }),
);

export type DataFormat = typeof DataFormat.Type;

export const SchemaDefinitionString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(170000),
    schemaPattern_7.annotate({ identifier: "SchemaDefinitionString" }),
  ),
);

export type SchemaDefinitionString = typeof SchemaDefinitionString.Type;

export const SchemaValidationError = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(5000).annotate({ identifier: "SchemaValidationError" }),
  ),
);

export type SchemaValidationError = typeof SchemaValidationError.Type;

export const Generic512CharString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(512).annotate({ identifier: "Generic512CharString" }),
  ),
);

export type Generic512CharString = typeof Generic512CharString.Type;

export const OrchestrationS3Location = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(8192),
    schemaPattern_8.annotate({ identifier: "OrchestrationS3Location" }),
  ),
);

export type OrchestrationS3Location = typeof OrchestrationS3Location.Type;

export const CatalogNameString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_9.annotate({ identifier: "CatalogNameString" }),
  ),
);

export type CatalogNameString = typeof CatalogNameString.Type;

export const GlueResourceArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(10240),
    schemaPattern_10.annotate({ identifier: "GlueResourceArn" }),
  ),
);

export type GlueResourceArn = typeof GlueResourceArn.Type;

export const ConnectionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("READY"),
    Literal("IN_PROGRESS"),
    Literal("FAILED"),
  ]).annotate({ identifier: "ConnectionStatus" }),
);

export type ConnectionStatus = typeof ConnectionStatus.Type;

export const DescriptionString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(2048),
    schemaPattern_11.annotate({ identifier: "DescriptionString" }),
  ),
);

export type DescriptionString = typeof DescriptionString.Type;

export const TablePrefix = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(128).annotate({ identifier: "TablePrefix" }),
  ),
);

export type TablePrefix = typeof TablePrefix.Type;

export const CrawlerSecurityConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(128).annotate({
        identifier: "CrawlerSecurityConfiguration",
      }),
    ),
);

export type CrawlerSecurityConfiguration =
  typeof CrawlerSecurityConfiguration.Type;

export const DataQualityEvaluationConfigLevel =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Literal("CATALOG"),
      Literal("DATABASE"),
      Literal("TABLE"),
    ]).annotate({ identifier: "DataQualityEvaluationConfigLevel" }),
  );

export type DataQualityEvaluationConfigLevel =
  typeof DataQualityEvaluationConfigLevel.Type;

export const DataQualityEvaluationConfigManagedRuleset =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([Literal("SIMPLE"), Literal("ADVANCED")]).annotate({
      identifier: "DataQualityEvaluationConfigManagedRuleset",
    }),
  );

export type DataQualityEvaluationConfigManagedRuleset =
  typeof DataQualityEvaluationConfigManagedRuleset.Type;

export const DataQualityEvaluationConfigTrigger =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Literal("ONCE"),
      Literal("SCHEDULE"),
      Literal("METADATA_CHANGE"),
    ]).annotate({ identifier: "DataQualityEvaluationConfigTrigger" }),
  );

export type DataQualityEvaluationConfigTrigger =
  typeof DataQualityEvaluationConfigTrigger.Type;

export const DataQualityEvaluationConfigScheduleExpression =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256).annotate({
        identifier: "DataQualityEvaluationConfigScheduleExpression",
      }),
    ),
  );

export type DataQualityEvaluationConfigScheduleExpression =
  typeof DataQualityEvaluationConfigScheduleExpression.Type;

export const ClientTokenString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_12.annotate({ identifier: "ClientTokenString" }),
  ),
);

export type ClientTokenString = typeof ClientTokenString.Type;

export const DataQualityEvaluationRunMode = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([Literal("ON_DEMAND"), Literal("EVALUATION_CONFIG")]).annotate(
      { identifier: "DataQualityEvaluationRunMode" },
    ),
);

export type DataQualityEvaluationRunMode =
  typeof DataQualityEvaluationRunMode.Type;

export const DataQualityRulesetString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(65536).annotate({ identifier: "DataQualityRulesetString" }),
  ),
);

export type DataQualityRulesetString = typeof DataQualityRulesetString.Type;

export const RoleArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_13.annotate({ identifier: "RoleArn" })),
);

export type RoleArn = typeof RoleArn.Type;

export const WorkerType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("Standard"),
    Literal("G.1X"),
    Literal("G.2X"),
    Literal("G.4X"),
    Literal("G.8X"),
    Literal("G.025X"),
    Literal("Z.2X"),
    Literal("G.12X"),
    Literal("G.16X"),
    Literal("R.1X"),
    Literal("R.2X"),
    Literal("R.4X"),
    Literal("R.8X"),
    Literal("G.1X.GRAVITON"),
    Literal("G.2X.GRAVITON"),
    Literal("G.4X.GRAVITON"),
    Literal("G.8X.GRAVITON"),
    Literal("G.12X.GRAVITON"),
    Literal("G.16X.GRAVITON"),
    Literal("R.1X.GRAVITON"),
    Literal("R.2X.GRAVITON"),
    Literal("R.4X.GRAVITON"),
    Literal("R.8X.GRAVITON"),
  ]).annotate({ identifier: "WorkerType" }),
);

export type WorkerType = typeof WorkerType.Type;

export const GlueVersionString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_14.annotate({ identifier: "GlueVersionString" }),
  ),
);

export type GlueVersionString = typeof GlueVersionString.Type;

export const MapValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    isMaxProperties(100).annotate({
      expected: "a value with at most 100 entries",
    }),
    isPropertyNames(Schema_String).annotate({
      identifier: "MapValue",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type MapValue = typeof MapValue.Type;

export const GlossaryName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256).annotate({ identifier: "GlossaryName" }),
  ),
);

export type GlossaryName = typeof GlossaryName.Type;

export const MetadataDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048).annotate({ identifier: "MetadataDescription" }),
  ),
);

export type MetadataDescription = typeof MetadataDescription.Type;

export const GlossaryId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(36),
    schemaPattern_3.annotate({ identifier: "GlossaryId" }),
  ),
);

export type GlossaryId = typeof GlossaryId.Type;

export const GlossaryTermName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256).annotate({ identifier: "GlossaryTermName" }),
  ),
);

export type GlossaryTermName = typeof GlossaryTermName.Type;

export const GlossaryTermShortDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024).annotate({
        identifier: "GlossaryTermShortDescription",
      }),
    ),
);

export type GlossaryTermShortDescription =
  typeof GlossaryTermShortDescription.Type;

export const GlossaryTermLongDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(4096).annotate({
        identifier: "GlossaryTermLongDescription",
      }),
    ),
);

export type GlossaryTermLongDescription =
  typeof GlossaryTermLongDescription.Type;

export const IdentityCenterInstanceArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(10),
    isMaxCodePoints(1224).annotate({ identifier: "IdentityCenterInstanceArn" }),
  ),
);

export type IdentityCenterInstanceArn = typeof IdentityCenterInstanceArn.Type;

export const IdentityCenterScope = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(50).annotate({ identifier: "IdentityCenterScope" }),
  ),
);

export type IdentityCenterScope = typeof IdentityCenterScope.Type;

export const ApplicationArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(10),
    isMaxCodePoints(1224).annotate({ identifier: "ApplicationArn" }),
  ),
);

export type ApplicationArn = typeof ApplicationArn.Type;

export const String128 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "String128" }),
  ),
);

export type String128 = typeof String128.Type;

export const String512 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(512).annotate({ identifier: "String512" }),
  ),
);

export type String512 = typeof String512.Type;

export const IntegrationDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1000),
    schemaPattern_15.annotate({ identifier: "IntegrationDescription" }),
  ),
);

export type IntegrationDescription = typeof IntegrationDescription.Type;

export const String2048 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048).annotate({ identifier: "String2048" }),
  ),
);

export type String2048 = typeof String2048.Type;

export const IntegrationAdditionalEncryptionContextMap =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, Schema_String).check(
      isPropertyNames(Schema_String).annotate({
        identifier: "IntegrationAdditionalEncryptionContextMap",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type IntegrationAdditionalEncryptionContextMap =
  typeof IntegrationAdditionalEncryptionContextMap.Type;

export const IntegrationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("CREATING"),
    Literal("ACTIVE"),
    Literal("MODIFYING"),
    Literal("FAILED"),
    Literal("DELETING"),
    Literal("SYNCING"),
    Literal("NEEDS_ATTENTION"),
  ]).annotate({ identifier: "IntegrationStatus" }),
);

export type IntegrationStatus = typeof IntegrationStatus.Type;

export const JobMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("SCRIPT"),
    Literal("VISUAL"),
    Literal("NOTEBOOK"),
  ]).annotate({ identifier: "JobMode" }),
);

export type JobMode = typeof JobMode.Type;

export const ExecutionProperty = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MaxConcurrentRuns: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
  }).annotate({ identifier: "ExecutionProperty" }),
);

export type ExecutionProperty = typeof ExecutionProperty.Type;

export const GenericMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "GenericMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type GenericMap = typeof GenericMap.Type;

export const NotificationProperty = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NotifyDelayAfter: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
  }).annotate({ identifier: "NotificationProperty" }),
);

export type NotificationProperty = typeof NotificationProperty.Type;

export const ExecutionClass = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Literal("FLEX"), Literal("STANDARD")]).annotate({
    identifier: "ExecutionClass",
  }),
);

export type ExecutionClass = typeof ExecutionClass.Type;

export const MaintenanceWindow = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_17.annotate({ identifier: "MaintenanceWindow" }),
  ),
);

export type MaintenanceWindow = typeof MaintenanceWindow.Type;

export const SchemaRegistryNameString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_18.annotate({ identifier: "SchemaRegistryNameString" }),
  ),
);

export type SchemaRegistryNameString = typeof SchemaRegistryNameString.Type;

export const Compatibility = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("NONE"),
    Literal("DISABLED"),
    Literal("BACKWARD"),
    Literal("BACKWARD_ALL"),
    Literal("FORWARD"),
    Literal("FORWARD_ALL"),
    Literal("FULL"),
    Literal("FULL_ALL"),
  ]).annotate({ identifier: "Compatibility" }),
);

export type Compatibility = typeof Compatibility.Type;

export const SchemaStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("AVAILABLE"),
    Literal("PENDING"),
    Literal("DELETING"),
  ]).annotate({ identifier: "SchemaStatus" }),
);

export type SchemaStatus = typeof SchemaStatus.Type;

export const SchemaVersionIdString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(36),
    isMaxCodePoints(36),
    schemaPattern_19.annotate({ identifier: "SchemaVersionIdString" }),
  ),
);

export type SchemaVersionIdString = typeof SchemaVersionIdString.Type;

export const SchemaVersionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("AVAILABLE"),
    Literal("PENDING"),
    Literal("FAILURE"),
    Literal("DELETING"),
  ]).annotate({ identifier: "SchemaVersionStatus" }),
);

export type SchemaVersionStatus = typeof SchemaVersionStatus.Type;

export const Language = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Literal("PYTHON"), Literal("SCALA")]).annotate({
    identifier: "Language",
  }),
);

export type Language = typeof Language.Type;

export const OrchestrationRoleArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(20),
    isMaxCodePoints(2048),
    schemaPattern_20.annotate({ identifier: "OrchestrationRoleArn" }),
  ),
);

export type OrchestrationRoleArn = typeof OrchestrationRoleArn.Type;

export const SessionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Literal("LIVY"), Literal("SPARK_CONNECT")]).annotate({
    identifier: "SessionType",
  }),
);

export type SessionType = typeof SessionType.Type;

export const TableOptimizerType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("compaction"),
    Literal("retention"),
    Literal("orphan_file_deletion"),
  ]).annotate({ identifier: "TableOptimizerType" }),
);

export type TableOptimizerType = typeof TableOptimizerType.Type;

export const TriggerType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("SCHEDULED"),
    Literal("CONDITIONAL"),
    Literal("ON_DEMAND"),
    Literal("EVENT"),
  ]).annotate({ identifier: "TriggerType" }),
);

export type TriggerType = typeof TriggerType.Type;

export const EventBatchingCondition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BatchSize: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(100).annotate({
        expected: "a value less than or equal to 100",
      }),
    ),
    BatchWindow: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(900).annotate({
          expected: "a value less than or equal to 900",
        }),
      ),
    ),
  }).annotate({ identifier: "EventBatchingCondition" }),
);

export type EventBatchingCondition = typeof EventBatchingCondition.Type;

export const WorkflowDescriptionString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(120000).annotate({
      identifier: "WorkflowDescriptionString",
    }),
  ),
);

export type WorkflowDescriptionString = typeof WorkflowDescriptionString.Type;

export const WorkflowRunProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_4,
      ),
    ).annotate({
      identifier: "WorkflowRunProperties",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type WorkflowRunProperties = typeof WorkflowRunProperties.Type;

export const AttachmentName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_21.annotate({ identifier: "AttachmentName" }),
  ),
);

export type AttachmentName = typeof AttachmentName.Type;

export const ValueString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024).annotate({ identifier: "ValueString" }),
  ),
);

export type ValueString = typeof ValueString.Type;

export const FormTypeId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_22.annotate({ identifier: "FormTypeId" }),
  ),
);

export type FormTypeId = typeof FormTypeId.Type;

export const RegistryStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Literal("AVAILABLE"), Literal("DELETING")]).annotate({
    identifier: "RegistryStatus",
  }),
);

export type RegistryStatus = typeof RegistryStatus.Type;

export const VersionsString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(100000),
    schemaPattern_23.annotate({ identifier: "VersionsString" }),
  ),
);

export type VersionsString = typeof VersionsString.Type;

export const Description = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1024).annotate({ identifier: "Description" }),
  ),
);

export type Description = typeof Description.Type;

export const NextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048),
    schemaPattern_24.annotate({ identifier: "NextToken" }),
  ),
);

export type NextToken = typeof NextToken.Type;

export const ApiVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_25.annotate({ identifier: "ApiVersion" }),
  ),
);

export type ApiVersion = typeof ApiVersion.Type;

export const AssetName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256).annotate({ identifier: "AssetName" }),
  ),
);

export type AssetName = typeof AssetName.Type;

export const AssetDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(2048).annotate({ identifier: "AssetDescription" }),
  ),
);

export type AssetDescription = typeof AssetDescription.Type;

export const AssetTypeId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256).annotate({ identifier: "AssetTypeId" }),
  ),
);

export type AssetTypeId = typeof AssetTypeId.Type;

export const AssetTypeName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_26.annotate({ identifier: "AssetTypeName" }),
  ),
);

export type AssetTypeName = typeof AssetTypeName.Type;

export const CatalogDiscoveryMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Literal("OPTED_IN"), Literal("OPTED_OUT")]).annotate({
    identifier: "CatalogDiscoveryMode",
  }),
);

export type CatalogDiscoveryMode = typeof CatalogDiscoveryMode.Type;

export const ComputeEnvironment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("SPARK"),
    Literal("ATHENA"),
    Literal("PYTHON"),
  ]).annotate({ identifier: "ComputeEnvironment" }),
);

export type ComputeEnvironment = typeof ComputeEnvironment.Type;

export const GlueResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Literal("JOB"), Literal("SESSION")]).annotate({
    identifier: "GlueResourceType",
  }),
);

export type GlueResourceType = typeof GlueResourceType.Type;

export const SensitiveUrl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinCodePoints(0),
    isMaxCodePoints(40000).annotate({ identifier: "SensitiveUrl" }),
  ),
);

export type SensitiveUrl = typeof SensitiveUrl.Type;

export const DataQualityModelStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("RUNNING"),
    Literal("SUCCEEDED"),
    Literal("FAILED"),
  ]).annotate({ identifier: "DataQualityModelStatus" }),
);

export type DataQualityModelStatus = typeof DataQualityModelStatus.Type;

export const DataQualityAggregatedMetrics = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TotalRowsProcessed: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      TotalRowsPassed: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      TotalRowsFailed: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      TotalRulesProcessed: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      TotalRulesPassed: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      TotalRulesFailed: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "DataQualityAggregatedMetrics" }),
);

export type DataQualityAggregatedMetrics =
  typeof DataQualityAggregatedMetrics.Type;

export const DataQualityRuleRecommendationRunAdditionalRunOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CustomLogGroupPrefix: optionalKey(Schema_String),
    }).annotate({
      identifier: "DataQualityRuleRecommendationRunAdditionalRunOptions",
    }),
  );

export type DataQualityRuleRecommendationRunAdditionalRunOptions =
  typeof DataQualityRuleRecommendationRunAdditionalRunOptions.Type;

export const RecommendationMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Literal("BASIC"), Literal("ADVANCED")]).annotate({
    identifier: "RecommendationMode",
  }),
);

export type RecommendationMode = typeof RecommendationMode.Type;

export const ResourceShareType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("FOREIGN"),
    Literal("ALL"),
    Literal("FEDERATED"),
  ]).annotate({ identifier: "ResourceShareType" }),
);

export type ResourceShareType = typeof ResourceShareType.Type;

export const DatabaseAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Literal("NAME"), Literal("TARGET_DATABASE")]).annotate({
    identifier: "DatabaseAttributes",
  }),
);

export type DatabaseAttributes = typeof DatabaseAttributes.Type;

export const FilterPredicate = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(100000).annotate({ identifier: "FilterPredicate" }),
  ),
);

export type FilterPredicate = typeof FilterPredicate.Type;

export const FormTypeName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_28.annotate({ identifier: "FormTypeName" }),
  ),
);

export type FormTypeName = typeof FormTypeName.Type;

export const FormTypeSchema = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(100000).annotate({ identifier: "FormTypeSchema" }),
  ),
);

export type FormTypeSchema = typeof FormTypeSchema.Type;

export const JobBookmarkEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    JobName: optionalKey(Schema_String),
    Version: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    Run: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    Attempt: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    PreviousRunId: optionalKey(Schema_String),
    RunId: optionalKey(Schema_String),
    JobBookmark: optionalKey(Schema_String),
  }).annotate({ identifier: "JobBookmarkEntry" }),
);

export type JobBookmarkEntry = typeof JobBookmarkEntry.Type;

export const Id = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(39),
    isMaxCodePoints(39),
    schemaPattern_29.annotate({ identifier: "Id" }),
  ),
);

export type Id = typeof Id.Type;

export const Name = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_4.annotate({ identifier: "Name" }),
  ),
);

export type Name = typeof Name.Type;

export const Status = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("OBSERVING"),
    Literal("WAITING_FOR_CONSENT"),
    Literal("UPGRADING"),
    Literal("SUCCEEDED"),
    Literal("FAILED"),
    Literal("TIMEOUT"),
    Literal("STOPPED"),
  ]).annotate({ identifier: "Status" }),
);

export type Status = typeof Status.Type;

export const AnalysisType = /* @__PURE__ */ initializeSchema(() =>
  Literal("AUTO_UPGRADE").annotate({ identifier: "AnalysisType" }),
);

export type AnalysisType = typeof AnalysisType.Type;

export const LineageNodeIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2150).annotate({ identifier: "LineageNodeIdentifier" }),
  ),
);

export type LineageNodeIdentifier = typeof LineageNodeIdentifier.Type;

export const LineageNodeId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(36).annotate({ identifier: "LineageNodeId" }),
  ),
);

export type LineageNodeId = typeof LineageNodeId.Type;

export const LineageNodeTypeName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256).annotate({ identifier: "LineageNodeTypeName" }),
  ),
);

export type LineageNodeTypeName = typeof LineageNodeTypeName.Type;

export const LineageNodeSourceIdentifier = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(2150).annotate({
        identifier: "LineageNodeSourceIdentifier",
      }),
    ),
);

export type LineageNodeSourceIdentifier =
  typeof LineageNodeSourceIdentifier.Type;

export const LineageNodeName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256).annotate({ identifier: "LineageNodeName" }),
  ),
);

export type LineageNodeName = typeof LineageNodeName.Type;

export const LineageForm = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TypeName: optionalKey(Schema_String),
    Content: optionalKey(Schema_String),
  }).annotate({ identifier: "LineageForm" }),
);

export type LineageForm = typeof LineageForm.Type;

export const TransformStatusType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("NOT_READY"),
    Literal("READY"),
    Literal("DELETING"),
  ]).annotate({ identifier: "TransformStatusType" }),
);

export type TransformStatusType = typeof TransformStatusType.Type;

export const MappingEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SourceTable: optionalKey(Schema_String),
    SourcePath: optionalKey(Schema_String),
    SourceType: optionalKey(Schema_String),
    TargetTable: optionalKey(Schema_String),
    TargetPath: optionalKey(Schema_String),
    TargetType: optionalKey(Schema_String),
  }).annotate({ identifier: "MappingEntry" }),
);

export type MappingEntry = typeof MappingEntry.Type;

export const UUIDv4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_30.annotate({ identifier: "UUIDv4" })),
);

export type UUIDv4 = typeof UUIDv4.Type;

export const PredicateString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(2048),
    schemaPattern_11.annotate({ identifier: "PredicateString" }),
  ),
);

export type PredicateString = typeof PredicateString.Type;

export const Segment = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SegmentNumber: Schema_Number.annotate({
      format: "int32",
      default: 0,
    }).check(
      isInt(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    TotalSegments: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(10).annotate({
        expected: "a value less than or equal to 10",
      }),
    ),
  }).annotate({ identifier: "Segment" }),
);

export type Segment = typeof Segment.Type;

export const AdditionalPlanOptionsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "AdditionalPlanOptionsMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type AdditionalPlanOptionsMap = typeof AdditionalPlanOptionsMap.Type;

export const PolicyJsonString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(2).annotate({ identifier: "PolicyJsonString" }),
  ),
);

export type PolicyJsonString = typeof PolicyJsonString.Type;

export const SchemaVersionNumber = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LatestVersion: optionalKey(Schema_Boolean.annotate({ default: false })),
    VersionNumber: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100000).annotate({
          expected: "a value less than or equal to 100000",
        }),
      ),
    ),
  }).annotate({ identifier: "SchemaVersionNumber" }),
);

export type SchemaVersionNumber = typeof SchemaVersionNumber.Type;

export const SchemaDiffType = /* @__PURE__ */ initializeSchema(() =>
  Literal("SYNTAX_DIFF").annotate({ identifier: "SchemaDiffType" }),
);

export type SchemaDiffType = typeof SchemaDiffType.Type;

export const SchemaDefinitionDiff = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(340000),
    schemaPattern_7.annotate({ identifier: "SchemaDefinitionDiff" }),
  ),
);

export type SchemaDefinitionDiff = typeof SchemaDefinitionDiff.Type;

export const Url = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(40000).annotate({ identifier: "Url" }),
  ),
);

export type Url = typeof Url.Type;

export const SystemTableType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024).annotate({ identifier: "SystemTableType" }),
  ),
);

export type SystemTableType = typeof SystemTableType.Type;

export const ArnString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(20),
    isMaxCodePoints(2048).annotate({ identifier: "ArnString" }),
  ),
);

export type ArnString = typeof ArnString.Type;

export const TableAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("NAME"),
    Literal("TABLE_TYPE"),
    Literal("DEFAULT"),
    Literal("LATEST_ICEBERG_METADATA"),
  ]).annotate({ identifier: "TableAttributes" }),
);

export type TableAttributes = typeof TableAttributes.Type;

export const FilterString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(2048),
    schemaPattern_4.annotate({ identifier: "FilterString" }),
  ),
);

export type FilterString = typeof FilterString.Type;

export const TableResourceShareType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Literal("FEDERATED"), Literal("ALL")]).annotate({
    identifier: "TableResourceShareType",
  }),
);

export type TableResourceShareType = typeof TableResourceShareType.Type;

export const PermissionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("COLUMN_PERMISSION"),
    Literal("CELL_FILTER_PERMISSION"),
    Literal("NESTED_PERMISSION"),
    Literal("NESTED_CELL_PERMISSION"),
  ]).annotate({ identifier: "PermissionType" }),
);

export type PermissionType = typeof PermissionType.Type;

export const Permission = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("ALL"),
    Literal("SELECT"),
    Literal("ALTER"),
    Literal("DROP"),
    Literal("DELETE"),
    Literal("INSERT"),
    Literal("CREATE_DATABASE"),
    Literal("CREATE_TABLE"),
    Literal("DATA_LOCATION_ACCESS"),
  ]).annotate({ identifier: "Permission" }),
);

export type Permission = typeof Permission.Type;

export const FunctionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("REGULAR_FUNCTION"),
    Literal("AGGREGATE_FUNCTION"),
    Literal("STORED_PROCEDURE"),
  ]).annotate({ identifier: "FunctionType" }),
);

export type FunctionType = typeof FunctionType.Type;

export const TimestampFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RecordedBefore: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    RecordedAfter: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "TimestampFilter" }),
);

export type TimestampFilter = typeof TimestampFilter.Type;

export const String4096 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(4096).annotate({ identifier: "String4096" }),
  ),
);

export type String4096 = typeof String4096.Type;

export const OrchestrationToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(400000).annotate({ identifier: "OrchestrationToken" }),
  ),
);

export type OrchestrationToken = typeof OrchestrationToken.Type;

export const LineageEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinCodePoints(0),
    isMaxCodePoints(300000).annotate({ identifier: "LineageEvent" }),
  ),
);

export type LineageEvent = typeof LineageEvent.Type;

export const InclusionAnnotationValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Literal("INCLUDE"), Literal("EXCLUDE")]).annotate({
    identifier: "InclusionAnnotationValue",
  }),
);

export type InclusionAnnotationValue = typeof InclusionAnnotationValue.Type;

export const ExistCondition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("MUST_EXIST"),
    Literal("NOT_EXIST"),
    Literal("NONE"),
  ]).annotate({ identifier: "ExistCondition" }),
);

export type ExistCondition = typeof ExistCondition.Type;

export const EnableHybridValues = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Literal("TRUE"), Literal("FALSE")]).annotate({
    identifier: "EnableHybridValues",
  }),
);

export type EnableHybridValues = typeof EnableHybridValues.Type;

export const MetadataKeyString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_31.annotate({ identifier: "MetadataKeyString" }),
  ),
);

export type MetadataKeyString = typeof MetadataKeyString.Type;

export const MetadataValueString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_31.annotate({ identifier: "MetadataValueString" }),
  ),
);

export type MetadataValueString = typeof MetadataValueString.Type;

export const IntegrationType = /* @__PURE__ */ initializeSchema(() =>
  Literal("REST").annotate({ identifier: "IntegrationType" }),
);

export type IntegrationType = typeof IntegrationType.Type;

export const OrchestrationStatementCodeString =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(68000).annotate({
        identifier: "OrchestrationStatementCodeString",
      }),
    ),
  );

export type OrchestrationStatementCodeString =
  typeof OrchestrationStatementCodeString.Type;

export const OrchestrationMessageString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(400000).annotate({
      identifier: "OrchestrationMessageString",
    }),
  ),
);

export type OrchestrationMessageString = typeof OrchestrationMessageString.Type;

export const SearchText = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1000).annotate({ identifier: "SearchText" }),
  ),
);

export type SearchText = typeof SearchText.Type;

export const BlueprintParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(131072).annotate({ identifier: "BlueprintParameters" }),
  ),
);

export type BlueprintParameters = typeof BlueprintParameters.Type;

export const OrchestrationIAMRoleArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024),
    schemaPattern_20.annotate({ identifier: "OrchestrationIAMRoleArn" }),
  ),
);

export type OrchestrationIAMRoleArn = typeof OrchestrationIAMRoleArn.Type;

export const OrchestrationPolicyJsonString = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinCodePoints(2),
      isMaxCodePoints(2048).annotate({
        identifier: "OrchestrationPolicyJsonString",
      }),
    ),
);

export type OrchestrationPolicyJsonString =
  typeof OrchestrationPolicyJsonString.Type;

export const UpgradeConsent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Literal("APPROVE"), Literal("DECLINE")]).annotate({
    identifier: "UpgradeConsent",
  }),
);

export type UpgradeConsent = typeof UpgradeConsent.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const DescriptionStringRemovable = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(2048),
    schemaPattern_11.annotate({ identifier: "DescriptionStringRemovable" }),
  ),
);

export type DescriptionStringRemovable = typeof DescriptionStringRemovable.Type;

export const DevEndpointCustomLibraries = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ExtraPythonLibsS3Path: optionalKey(Schema_String),
    ExtraJarsS3Path: optionalKey(Schema_String),
  }).annotate({ identifier: "DevEndpointCustomLibraries" }),
);

export type DevEndpointCustomLibraries = typeof DevEndpointCustomLibraries.Type;

export const UpdateGlossaryDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(2048).annotate({ identifier: "UpdateGlossaryDescription" }),
  ),
);

export type UpdateGlossaryDescription = typeof UpdateGlossaryDescription.Type;

export const UpdateGlossaryTermShortDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(1024).annotate({
        identifier: "UpdateGlossaryTermShortDescription",
      }),
    ),
  );

export type UpdateGlossaryTermShortDescription =
  typeof UpdateGlossaryTermShortDescription.Type;

export const UpdateGlossaryTermLongDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(4096).annotate({
        identifier: "UpdateGlossaryTermLongDescription",
      }),
    ),
  );

export type UpdateGlossaryTermLongDescription =
  typeof UpdateGlossaryTermLongDescription.Type;

export const SourceControlProvider = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("GITHUB"),
    Literal("GITLAB"),
    Literal("BITBUCKET"),
    Literal("AWS_CODE_COMMIT"),
  ]).annotate({ identifier: "SourceControlProvider" }),
);

export type SourceControlProvider = typeof SourceControlProvider.Type;

export const CommitIdString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(40),
    schemaPattern_4.annotate({ identifier: "CommitIdString" }),
  ),
);

export type CommitIdString = typeof CommitIdString.Type;

export const SourceControlAuthStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("PERSONAL_ACCESS_TOKEN"),
    Literal("AWS_SECRETS_MANAGER"),
  ]).annotate({ identifier: "SourceControlAuthStrategy" }),
);

export type SourceControlAuthStrategy = typeof SourceControlAuthStrategy.Type;

export const AuthTokenString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_4.annotate({ identifier: "AuthTokenString" }),
  ),
);

export type AuthTokenString = typeof AuthTokenString.Type;

export const TableAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024).annotate({ identifier: "TableAction" }),
  ),
);

export type TableAction = typeof TableAction.Type;

export const ViewUpdateAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("ADD"),
    Literal("REPLACE"),
    Literal("ADD_OR_REPLACE"),
    Literal("DROP"),
  ]).annotate({ identifier: "ViewUpdateAction" }),
);

export type ViewUpdateAction = typeof ViewUpdateAction.Type;

export const BlueprintParameterSpec = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(131072).annotate({ identifier: "BlueprintParameterSpec" }),
  ),
);

export type BlueprintParameterSpec = typeof BlueprintParameterSpec.Type;

export const BlueprintStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("CREATING"),
    Literal("ACTIVE"),
    Literal("UPDATING"),
    Literal("FAILED"),
  ]).annotate({ identifier: "BlueprintStatus" }),
);

export type BlueprintStatus = typeof BlueprintStatus.Type;

export const CrawlerState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("READY"),
    Literal("RUNNING"),
    Literal("STOPPING"),
  ]).annotate({ identifier: "CrawlerState" }),
);

export type CrawlerState = typeof CrawlerState.Type;

export const AuditContextString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(2048).annotate({ identifier: "AuditContextString" }),
  ),
);

export type AuditContextString = typeof AuditContextString.Type;

export const ColumnNameString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024),
    schemaPattern_4.annotate({ identifier: "ColumnNameString" }),
  ),
);

export type ColumnNameString = typeof ColumnNameString.Type;

export const DatabaseNameString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1).annotate({ identifier: "databaseNameString" }),
  ),
);

export type DatabaseNameString = typeof DatabaseNameString.Type;

export const TableNameString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1).annotate({ identifier: "tableNameString" }),
  ),
);

export type TableNameString = typeof TableNameString.Type;

export const TriggerState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("CREATING"),
    Literal("CREATED"),
    Literal("ACTIVATING"),
    Literal("ACTIVATED"),
    Literal("DEACTIVATING"),
    Literal("DEACTIVATED"),
    Literal("DELETING"),
    Literal("UPDATING"),
  ]).annotate({ identifier: "TriggerState" }),
);

export type TriggerState = typeof TriggerState.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256).annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const TargetRedshiftCatalog = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CatalogArn: Schema_String,
  }).annotate({ identifier: "TargetRedshiftCatalog" }),
);

export type TargetRedshiftCatalog = typeof TargetRedshiftCatalog.Type;

export const AllowFullTableExternalDataAccessEnum =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([Literal("True"), Literal("False")]).annotate({
      identifier: "AllowFullTableExternalDataAccessEnum",
    }),
  );

export type AllowFullTableExternalDataAccessEnum =
  typeof AllowFullTableExternalDataAccessEnum.Type;

export const OverwriteChildResourcePermissionsWithDefaultEnum =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([Literal("Accept"), Literal("Deny")]).annotate({
      identifier: "OverwriteChildResourcePermissionsWithDefaultEnum",
    }),
  );

export type OverwriteChildResourcePermissionsWithDefaultEnum =
  typeof OverwriteChildResourcePermissionsWithDefaultEnum.Type;

export const GrokPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048),
    schemaPattern_32.annotate({ identifier: "GrokPattern" }),
  ),
);

export type GrokPattern = typeof GrokPattern.Type;

export const CustomPatterns = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(16000),
    schemaPattern_11.annotate({ identifier: "CustomPatterns" }),
  ),
);

export type CustomPatterns = typeof CustomPatterns.Type;

export const CsvColumnDelimiter = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1),
    schemaPattern_33.annotate({ identifier: "CsvColumnDelimiter" }),
  ),
);

export type CsvColumnDelimiter = typeof CsvColumnDelimiter.Type;

export const CsvQuoteSymbol = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1),
    schemaPattern_33.annotate({ identifier: "CsvQuoteSymbol" }),
  ),
);

export type CsvQuoteSymbol = typeof CsvQuoteSymbol.Type;

export const CsvHeaderOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("UNKNOWN"),
    Literal("PRESENT"),
    Literal("ABSENT"),
  ]).annotate({ identifier: "CsvHeaderOption" }),
);

export type CsvHeaderOption = typeof CsvHeaderOption.Type;

export const CsvSerdeOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("OpenCSVSerDe"),
    Literal("LazySimpleSerDe"),
    Literal("None"),
  ]).annotate({ identifier: "CsvSerdeOption" }),
);

export type CsvSerdeOption = typeof CsvSerdeOption.Type;

export const ConnectionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("JDBC"),
    Literal("SFTP"),
    Literal("MONGODB"),
    Literal("KAFKA"),
    Literal("NETWORK"),
    Literal("MARKETPLACE"),
    Literal("CUSTOM"),
    Literal("SALESFORCE"),
    Literal("VIEW_VALIDATION_REDSHIFT"),
    Literal("VIEW_VALIDATION_ATHENA"),
    Literal("GOOGLEADS"),
    Literal("GOOGLESHEETS"),
    Literal("GOOGLEANALYTICS4"),
    Literal("SERVICENOW"),
    Literal("MARKETO"),
    Literal("SAPODATA"),
    Literal("ZENDESK"),
    Literal("JIRACLOUD"),
    Literal("NETSUITEERP"),
    Literal("HUBSPOT"),
    Literal("FACEBOOKADS"),
    Literal("INSTAGRAMADS"),
    Literal("ZOHOCRM"),
    Literal("SALESFORCEPARDOT"),
    Literal("SALESFORCEMARKETINGCLOUD"),
    Literal("ADOBEANALYTICS"),
    Literal("SLACK"),
    Literal("LINKEDIN"),
    Literal("MIXPANEL"),
    Literal("ASANA"),
    Literal("STRIPE"),
    Literal("SMARTSHEET"),
    Literal("DATADOG"),
    Literal("WOOCOMMERCE"),
    Literal("INTERCOM"),
    Literal("SNAPCHATADS"),
    Literal("PAYPAL"),
    Literal("QUICKBOOKS"),
    Literal("FACEBOOKPAGEINSIGHTS"),
    Literal("FRESHDESK"),
    Literal("TWILIO"),
    Literal("DOCUSIGNMONITOR"),
    Literal("FRESHSALES"),
    Literal("ZOOM"),
    Literal("GOOGLESEARCHCONSOLE"),
    Literal("SALESFORCECOMMERCECLOUD"),
    Literal("SAPCONCUR"),
    Literal("DYNATRACE"),
    Literal("MICROSOFTDYNAMIC365FINANCEANDOPS"),
    Literal("MICROSOFTTEAMS"),
    Literal("BLACKBAUDRAISEREDGENXT"),
    Literal("MAILCHIMP"),
    Literal("GITLAB"),
    Literal("PENDO"),
    Literal("PRODUCTBOARD"),
    Literal("CIRCLECI"),
    Literal("PIPEDIVE"),
    Literal("SENDGRID"),
    Literal("AZURECOSMOS"),
    Literal("AZURESQL"),
    Literal("BIGQUERY"),
    Literal("BLACKBAUD"),
    Literal("CLOUDERAHIVE"),
    Literal("CLOUDERAIMPALA"),
    Literal("CLOUDWATCH"),
    Literal("CLOUDWATCHMETRICS"),
    Literal("CMDB"),
    Literal("DATALAKEGEN2"),
    Literal("DB2"),
    Literal("DB2AS400"),
    Literal("DOCUMENTDB"),
    Literal("DOMO"),
    Literal("DYNAMODB"),
    Literal("GOOGLECLOUDSTORAGE"),
    Literal("HBASE"),
    Literal("KUSTOMER"),
    Literal("MICROSOFTDYNAMICS365CRM"),
    Literal("MONDAY"),
    Literal("MYSQL"),
    Literal("OKTA"),
    Literal("OPENSEARCH"),
    Literal("ORACLE"),
    Literal("PIPEDRIVE"),
    Literal("POSTGRESQL"),
    Literal("SAPHANA"),
    Literal("SQLSERVER"),
    Literal("SYNAPSE"),
    Literal("TERADATA"),
    Literal("TERADATANOS"),
    Literal("TIMESTREAM"),
    Literal("TPCDS"),
    Literal("VERTICA"),
  ]).annotate({ identifier: "ConnectionType" }),
);

export type ConnectionType = typeof ConnectionType.Type;

export const S3Target = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Path: optionalKey(Schema_String),
    Exclusions: optionalKey(Schema_Array(Schema_String)),
    ConnectionName: optionalKey(Schema_String),
    SampleSize: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    EventQueueArn: optionalKey(Schema_String),
    DlqEventQueueArn: optionalKey(Schema_String),
  }).annotate({ identifier: "S3Target" }),
);

export type S3Target = typeof S3Target.Type;

export const MongoDBTarget = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ConnectionName: optionalKey(Schema_String),
    Path: optionalKey(Schema_String),
    ScanAll: optionalKey(Schema_Boolean),
  }).annotate({ identifier: "MongoDBTarget" }),
);

export type MongoDBTarget = typeof MongoDBTarget.Type;

export const DynamoDBTarget = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Path: optionalKey(Schema_String),
    scanAll: optionalKey(Schema_Boolean),
    scanRate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "DynamoDBTarget" }),
);

export type DynamoDBTarget = typeof DynamoDBTarget.Type;

export const DeltaTarget = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DeltaTables: optionalKey(Schema_Array(Schema_String)),
    ConnectionName: optionalKey(Schema_String),
    WriteManifest: optionalKey(Schema_Boolean),
    CreateNativeDeltaTable: optionalKey(Schema_Boolean),
  }).annotate({ identifier: "DeltaTarget" }),
);

export type DeltaTarget = typeof DeltaTarget.Type;

export const IcebergTarget = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Paths: optionalKey(Schema_Array(Schema_String)),
    ConnectionName: optionalKey(Schema_String),
    Exclusions: optionalKey(Schema_Array(Schema_String)),
    MaximumTraversalDepth: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
  }).annotate({ identifier: "IcebergTarget" }),
);

export type IcebergTarget = typeof IcebergTarget.Type;

export const HudiTarget = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Paths: optionalKey(Schema_Array(Schema_String)),
    ConnectionName: optionalKey(Schema_String),
    Exclusions: optionalKey(Schema_Array(Schema_String)),
    MaximumTraversalDepth: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
  }).annotate({ identifier: "HudiTarget" }),
);

export type HudiTarget = typeof HudiTarget.Type;

export const LineageTarget = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ConnectionName: Schema_String,
  }).annotate({ identifier: "LineageTarget" }),
);

export type LineageTarget = typeof LineageTarget.Type;

export const UpdateBehavior = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Literal("LOG"), Literal("UPDATE_IN_DATABASE")]).annotate({
    identifier: "UpdateBehavior",
  }),
);

export type UpdateBehavior = typeof UpdateBehavior.Type;

export const DeleteBehavior = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("LOG"),
    Literal("DELETE_FROM_DATABASE"),
    Literal("DEPRECATE_IN_DATABASE"),
  ]).annotate({ identifier: "DeleteBehavior" }),
);

export type DeleteBehavior = typeof DeleteBehavior.Type;

export const RecrawlBehavior = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("CRAWL_EVERYTHING"),
    Literal("CRAWL_NEW_FOLDERS_ONLY"),
    Literal("CRAWL_EVENT_MODE"),
  ]).annotate({ identifier: "RecrawlBehavior" }),
);

export type RecrawlBehavior = typeof RecrawlBehavior.Type;

export const CrawlerLineageSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Literal("ENABLE"), Literal("DISABLE")]).annotate({
    identifier: "CrawlerLineageSettings",
  }),
);

export type CrawlerLineageSettings = typeof CrawlerLineageSettings.Type;

export const AccountId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(12).annotate({ identifier: "AccountId" }),
  ),
);

export type AccountId = typeof AccountId.Type;

export const DQCompositeRuleEvaluationMethod = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([Literal("COLUMN"), Literal("ROW")]).annotate({
      identifier: "DQCompositeRuleEvaluationMethod",
    }),
);

export type DQCompositeRuleEvaluationMethod =
  typeof DQCompositeRuleEvaluationMethod.Type;

export const ObservationConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Literal("ALL"), Literal("NONE")]).annotate({
    identifier: "ObservationConfiguration",
  }),
);

export type ObservationConfiguration = typeof ObservationConfiguration.Type;

export const ObservationMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Literal("SCHEDULED"), Literal("FIXED")]).annotate({
    identifier: "ObservationMode",
  }),
);

export type ObservationMode = typeof ObservationMode.Type;

export const URI = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024),
    schemaPattern_11.annotate({ identifier: "URI" }),
  ),
);

export type URI = typeof URI.Type;

export const IntegrationSourcePropertiesMap = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, Schema_String).check(
      isPropertyNames(Schema_String).annotate({
        identifier: "IntegrationSourcePropertiesMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type IntegrationSourcePropertiesMap =
  typeof IntegrationSourcePropertiesMap.Type;

export const TargetNamespace = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_34.annotate({ identifier: "TargetNamespace" }),
  ),
);

export type TargetNamespace = typeof TargetNamespace.Type;

export const UnnestSpec = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("TOPLEVEL"),
    Literal("FULL"),
    Literal("NOUNNEST"),
  ]).annotate({ identifier: "UnnestSpec" }),
);

export type UnnestSpec = typeof UnnestSpec.Type;

export const ScriptLocationString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(400000).annotate({ identifier: "ScriptLocationString" }),
  ),
);

export type ScriptLocationString = typeof ScriptLocationString.Type;

export const PythonVersionString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_35.annotate({ identifier: "PythonVersionString" }),
  ),
);

export type PythonVersionString = typeof PythonVersionString.Type;

export const RuntimeNameString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(64),
    schemaPattern_36.annotate({ identifier: "RuntimeNameString" }),
  ),
);

export type RuntimeNameString = typeof RuntimeNameString.Type;

export const ConnectionString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(255).annotate({ identifier: "ConnectionString" }),
  ),
);

export type ConnectionString = typeof ConnectionString.Type;

export const TransformType = /* @__PURE__ */ initializeSchema(() =>
  Literal("FIND_MATCHES").annotate({ identifier: "TransformType" }),
);

export type TransformType = typeof TransformType.Type;

export const CodeGenIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_37.annotate({ identifier: "CodeGenIdentifier" }),
  ),
);

export type CodeGenIdentifier = typeof CodeGenIdentifier.Type;

export const CodeGenNodeArg = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String,
    Value: Schema_String,
    Param: optionalKey(Schema_Boolean.annotate({ default: false })),
  }).annotate({ identifier: "CodeGenNodeArg" }),
);

export type CodeGenNodeArg = typeof CodeGenNodeArg.Type;

export const OrchestrationArgumentsValue = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(4096),
      schemaPattern_11.annotate({ identifier: "OrchestrationArgumentsValue" }),
    ),
);

export type OrchestrationArgumentsValue =
  typeof OrchestrationArgumentsValue.Type;

export const SessionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("PROVISIONING"),
    Literal("READY"),
    Literal("FAILED"),
    Literal("TIMEOUT"),
    Literal("STOPPING"),
    Literal("STOPPED"),
  ]).annotate({ identifier: "SessionStatus" }),
);

export type SessionStatus = typeof SessionStatus.Type;

export const ViewTextString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(409600).annotate({ identifier: "ViewTextString" }),
  ),
);

export type ViewTextString = typeof ViewTextString.Type;

export const TableTypeString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(255).annotate({ identifier: "TableTypeString" }),
  ),
);

export type TableTypeString = typeof TableTypeString.Type;

export const Logical = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Literal("AND"), Literal("ANY")]).annotate({
    identifier: "Logical",
  }),
);

export type Logical = typeof Logical.Type;

export const PrincipalType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Literal("USER"), Literal("ROLE"), Literal("GROUP")]).annotate({
    identifier: "PrincipalType",
  }),
);

export type PrincipalType = typeof PrincipalType.Type;

export const GovernanceMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Literal("IAM_ONLY"), Literal("LAKE_FORMATION")]).annotate({
    identifier: "GovernanceMode",
  }),
);

export type GovernanceMode = typeof GovernanceMode.Type;

export const ErrorDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ErrorCode: optionalKey(Schema_String),
    ErrorMessage: optionalKey(Schema_String),
  }).annotate({ identifier: "ErrorDetails" }),
);

export type ErrorDetails = typeof ErrorDetails.Type;

export const AuthenticationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("BASIC"),
    Literal("OAUTH2"),
    Literal("CUSTOM"),
    Literal("IAM"),
  ]).annotate({ identifier: "AuthenticationType" }),
);

export type AuthenticationType = typeof AuthenticationType.Type;

export const DataOperation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Literal("READ"), Literal("WRITE")]).annotate({
    identifier: "DataOperation",
  }),
);

export type DataOperation = typeof DataOperation.Type;

export const FieldDataType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("INT"),
    Literal("SMALLINT"),
    Literal("BIGINT"),
    Literal("FLOAT"),
    Literal("LONG"),
    Literal("DATE"),
    Literal("BOOLEAN"),
    Literal("MAP"),
    Literal("ARRAY"),
    Literal("STRING"),
    Literal("TIMESTAMP"),
    Literal("DECIMAL"),
    Literal("BYTE"),
    Literal("SHORT"),
    Literal("DOUBLE"),
    Literal("STRUCT"),
    Literal("BINARY"),
    Literal("UNION"),
  ]).annotate({ identifier: "FieldDataType" }),
);

export type FieldDataType = typeof FieldDataType.Type;

export const FieldFilterOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("LESS_THAN"),
    Literal("GREATER_THAN"),
    Literal("BETWEEN"),
    Literal("EQUAL_TO"),
    Literal("NOT_EQUAL_TO"),
    Literal("GREATER_THAN_OR_EQUAL_TO"),
    Literal("LESS_THAN_OR_EQUAL_TO"),
    Literal("CONTAINS"),
    Literal("ORDER_BY"),
  ]).annotate({ identifier: "FieldFilterOperator" }),
);

export type FieldFilterOperator = typeof FieldFilterOperator.Type;

export const CustomProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "CustomProperties",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type CustomProperties = typeof CustomProperties.Type;

export const BlueprintRunState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("RUNNING"),
    Literal("SUCCEEDED"),
    Literal("FAILED"),
    Literal("ROLLING_BACK"),
  ]).annotate({ identifier: "BlueprintRunState" }),
);

export type BlueprintRunState = typeof BlueprintRunState.Type;

export const CatalogDiscoveryErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(128).annotate({ identifier: "CatalogDiscoveryErrorCode" }),
  ),
);

export type CatalogDiscoveryErrorCode = typeof CatalogDiscoveryErrorCode.Type;

export const CatalogDiscoveryErrorMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(1024).annotate({
        identifier: "CatalogDiscoveryErrorMessage",
      }),
    ),
);

export type CatalogDiscoveryErrorMessage =
  typeof CatalogDiscoveryErrorMessage.Type;

export const TypeString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(20000),
    schemaPattern_4.annotate({ identifier: "TypeString" }),
  ),
);

export type TypeString = typeof TypeString.Type;

export const ComputationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Literal("FULL"), Literal("INCREMENTAL")]).annotate({
    identifier: "ComputationType",
  }),
);

export type ComputationType = typeof ComputationType.Type;

export const ColumnStatisticsState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("STARTING"),
    Literal("RUNNING"),
    Literal("SUCCEEDED"),
    Literal("FAILED"),
    Literal("STOPPED"),
  ]).annotate({ identifier: "ColumnStatisticsState" }),
);

export type ColumnStatisticsState = typeof ColumnStatisticsState.Type;

export const ScheduleType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Literal("CRON"), Literal("AUTO")]).annotate({
    identifier: "ScheduleType",
  }),
);

export type ScheduleType = typeof ScheduleType.Type;

export const SettingSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Literal("CATALOG"), Literal("TABLE")]).annotate({
    identifier: "SettingSource",
  }),
);

export type SettingSource = typeof SettingSource.Type;

export const LongValueString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(16384).annotate({ identifier: "LongValueString" }),
  ),
);

export type LongValueString = typeof LongValueString.Type;

export const ExportSetting = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Literal("ENABLED"), Literal("DISABLED")]).annotate({
    identifier: "ExportSetting",
  }),
);

export type ExportSetting = typeof ExportSetting.Type;

export const DataQualityRuleResultDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(0),
      isMaxCodePoints(2048),
      schemaPattern_11.annotate({
        identifier: "DataQualityRuleResultDescription",
      }),
    ),
  );

export type DataQualityRuleResultDescription =
  typeof DataQualityRuleResultDescription.Type;

export const DataQualityRuleResultStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([Literal("PASS"), Literal("FAIL"), Literal("ERROR")]).annotate(
      { identifier: "DataQualityRuleResultStatus" },
    ),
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
      isPropertyNames(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_4,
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
      isPropertyNames(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_4,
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
      isMinCodePoints(0),
      isMaxCodePoints(2048),
      schemaPattern_11.annotate({
        identifier: "DataQualityObservationDescription",
      }),
    ),
  );

export type DataQualityObservationDescription =
  typeof DataQualityObservationDescription.Type;

export const OptionValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_39.annotate({ identifier: "OptionValue" }),
  ),
);

export type OptionValue = typeof OptionValue.Type;

export const JobRunState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("STARTING"),
    Literal("RUNNING"),
    Literal("STOPPING"),
    Literal("STOPPED"),
    Literal("SUCCEEDED"),
    Literal("FAILED"),
    Literal("TIMEOUT"),
    Literal("ERROR"),
    Literal("WAITING"),
    Literal("EXPIRED"),
  ]).annotate({ identifier: "JobRunState" }),
);

export type JobRunState = typeof JobRunState.Type;

export const TaskType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("EVALUATION"),
    Literal("LABELING_SET_GENERATION"),
    Literal("IMPORT_LABELS"),
    Literal("EXPORT_LABELS"),
    Literal("FIND_MATCHES"),
  ]).annotate({ identifier: "TaskType" }),
);

export type TaskType = typeof TaskType.Type;

export const ImportLabelsTaskRunProperties = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InputS3Path: optionalKey(Schema_String),
      Replace: optionalKey(Schema_Boolean.annotate({ default: false })),
    }).annotate({ identifier: "ImportLabelsTaskRunProperties" }),
);

export type ImportLabelsTaskRunProperties =
  typeof ImportLabelsTaskRunProperties.Type;

export const ExportLabelsTaskRunProperties = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      OutputS3Path: optionalKey(Schema_String),
    }).annotate({ identifier: "ExportLabelsTaskRunProperties" }),
);

export type ExportLabelsTaskRunProperties =
  typeof ExportLabelsTaskRunProperties.Type;

export const LabelingSetGenerationTaskRunProperties =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      OutputS3Path: optionalKey(Schema_String),
    }).annotate({ identifier: "LabelingSetGenerationTaskRunProperties" }),
  );

export type LabelingSetGenerationTaskRunProperties =
  typeof LabelingSetGenerationTaskRunProperties.Type;

export const TaskRunSortColumnType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("TASK_RUN_TYPE"),
    Literal("STATUS"),
    Literal("STARTED"),
  ]).annotate({ identifier: "TaskRunSortColumnType" }),
);

export type TaskRunSortColumnType = typeof TaskRunSortColumnType.Type;

export const SortDirectionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Literal("DESCENDING"), Literal("ASCENDING")]).annotate({
    identifier: "SortDirectionType",
  }),
);

export type SortDirectionType = typeof SortDirectionType.Type;

export const ColumnTypeString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(131072),
    schemaPattern_4.annotate({ identifier: "ColumnTypeString" }),
  ),
);

export type ColumnTypeString = typeof ColumnTypeString.Type;

export const TransformSortColumnType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("NAME"),
    Literal("TRANSFORM_TYPE"),
    Literal("STATUS"),
    Literal("CREATED"),
    Literal("LAST_MODIFIED"),
  ]).annotate({ identifier: "TransformSortColumnType" }),
);

export type TransformSortColumnType = typeof TransformSortColumnType.Type;

export const MaterializedViewRefreshState = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Literal("STARTING"),
      Literal("RUNNING"),
      Literal("SUCCEEDED"),
      Literal("FAILED"),
      Literal("STOPPED"),
    ]).annotate({ identifier: "MaterializedViewRefreshState" }),
);

export type MaterializedViewRefreshState =
  typeof MaterializedViewRefreshState.Type;

export const MaterializedViewRefreshType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([Literal("FULL"), Literal("INCREMENTAL")]).annotate({
      identifier: "MaterializedViewRefreshType",
    }),
);

export type MaterializedViewRefreshType =
  typeof MaterializedViewRefreshType.Type;

export const PartitionIndexStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("CREATING"),
    Literal("ACTIVE"),
    Literal("DELETING"),
    Literal("FAILED"),
  ]).annotate({ identifier: "PartitionIndexStatus" }),
);

export type PartitionIndexStatus = typeof PartitionIndexStatus.Type;

export const SparkConnectEndpointUrl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(2048),
    schemaPattern_40.annotate({ identifier: "SparkConnectEndpointUrl" }),
  ),
);

export type SparkConnectEndpointUrl = typeof SparkConnectEndpointUrl.Type;

export const SensitiveString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinCodePoints(0),
    isMaxCodePoints(16384).annotate({ identifier: "SensitiveString" }),
  ),
);

export type SensitiveString = typeof SensitiveString.Type;

export const StatementState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("WAITING"),
    Literal("RUNNING"),
    Literal("AVAILABLE"),
    Literal("CANCELLING"),
    Literal("CANCELLED"),
    Literal("ERROR"),
  ]).annotate({ identifier: "StatementState" }),
);

export type StatementState = typeof StatementState.Type;

export const ConfigurationValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(16384).annotate({ identifier: "ConfigurationValue" }),
  ),
);

export type ConfigurationValue = typeof ConfigurationValue.Type;

export const ConfigurationSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Literal("catalog"), Literal("table")]).annotate({
    identifier: "ConfigurationSource",
  }),
);

export type ConfigurationSource = typeof ConfigurationSource.Type;

export const ViewDialect = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("REDSHIFT"),
    Literal("ATHENA"),
    Literal("SPARK"),
  ]).annotate({ identifier: "ViewDialect" }),
);

export type ViewDialect = typeof ViewDialect.Type;

export const ViewDialectVersionString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255).annotate({ identifier: "ViewDialectVersionString" }),
  ),
);

export type ViewDialectVersionString = typeof ViewDialectVersionString.Type;

export const WorkflowRunStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("RUNNING"),
    Literal("COMPLETED"),
    Literal("STOPPING"),
    Literal("STOPPED"),
    Literal("ERROR"),
  ]).annotate({ identifier: "WorkflowRunStatus" }),
);

export type WorkflowRunStatus = typeof WorkflowRunStatus.Type;

export const WorkflowRunStatistics = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TotalActions: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    TimeoutActions: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    FailedActions: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    StoppedActions: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    SucceededActions: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    RunningActions: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    ErroredActions: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    WaitingActions: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
  }).annotate({ identifier: "WorkflowRunStatistics" }),
);

export type WorkflowRunStatistics = typeof WorkflowRunStatistics.Type;

export const StartingEventBatchCondition = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      BatchSize: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      BatchWindow: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
    }).annotate({ identifier: "StartingEventBatchCondition" }),
);

export type StartingEventBatchCondition =
  typeof StartingEventBatchCondition.Type;

export const DisplayName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "DisplayName" }),
  ),
);

export type DisplayName = typeof DisplayName.Type;

export const Vendor = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "Vendor" }),
  ),
);

export type Vendor = typeof Vendor.Type;

export const FieldName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("CRAWL_ID"),
    Literal("STATE"),
    Literal("START_TIME"),
    Literal("END_TIME"),
    Literal("DPU_HOUR"),
  ]).annotate({ identifier: "FieldName" }),
);

export type FieldName = typeof FieldName.Type;

export const FilterOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("GT"),
    Literal("GE"),
    Literal("LT"),
    Literal("LE"),
    Literal("EQ"),
    Literal("NE"),
  ]).annotate({ identifier: "FilterOperator" }),
);

export type FilterOperator = typeof FilterOperator.Type;

export const CrawlerHistoryState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("RUNNING"),
    Literal("COMPLETED"),
    Literal("FAILED"),
    Literal("STOPPED"),
  ]).annotate({ identifier: "CrawlerHistoryState" }),
);

export type CrawlerHistoryState = typeof CrawlerHistoryState.Type;

export const CrawlerHistorySummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024),
    schemaPattern_4.annotate({ identifier: "CrawlerHistorySummary" }),
  ),
);

export type CrawlerHistorySummary = typeof CrawlerHistorySummary.Type;

export const LogGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(512),
    schemaPattern_41.annotate({ identifier: "LogGroup" }),
  ),
);

export type LogGroup = typeof LogGroup.Type;

export const LogStream = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(512),
    schemaPattern_42.annotate({ identifier: "LogStream" }),
  ),
);

export type LogStream = typeof LogStream.Type;

export const MessagePrefix = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_4.annotate({ identifier: "MessagePrefix" }),
  ),
);

export type MessagePrefix = typeof MessagePrefix.Type;

export const StatisticNameString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_43.annotate({ identifier: "StatisticNameString" }),
  ),
);

export type StatisticNameString = typeof StatisticNameString.Type;

export const StatisticEvaluationLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("Dataset"),
    Literal("Column"),
    Literal("Multicolumn"),
  ]).annotate({ identifier: "StatisticEvaluationLevel" }),
);

export type StatisticEvaluationLevel = typeof StatisticEvaluationLevel.Type;

export const TableOptimizerEventType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("starting"),
    Literal("completed"),
    Literal("failed"),
    Literal("in_progress"),
  ]).annotate({ identifier: "TableOptimizerEventType" }),
);

export type TableOptimizerEventType = typeof TableOptimizerEventType.Type;

export const RunMetrics = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NumberOfBytesCompacted: optionalKey(Schema_String),
    NumberOfFilesCompacted: optionalKey(Schema_String),
    NumberOfDpus: optionalKey(Schema_String),
    JobDurationInHour: optionalKey(Schema_String),
  }).annotate({ identifier: "RunMetrics" }),
);

export type RunMetrics = typeof RunMetrics.Type;

export const CompactionStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("binpack"),
    Literal("sort"),
    Literal("z-order"),
  ]).annotate({ identifier: "CompactionStrategy" }),
);

export type CompactionStrategy = typeof CompactionStrategy.Type;

export const DataQualityEngine = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Literal("SPARK"), Literal("PYTHON")]).annotate({
    identifier: "DataQualityEngine",
  }),
);

export type DataQualityEngine = typeof DataQualityEngine.Type;

export const SearchAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "SearchAttribute" }),
  ),
);

export type SearchAttribute = typeof SearchAttribute.Type;

export const SearchSortOrder = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Literal("ASCENDING"), Literal("DESCENDING")]).annotate({
    identifier: "SearchSortOrder",
  }),
);

export type SearchSortOrder = typeof SearchSortOrder.Type;

export const Comparator = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("EQUALS"),
    Literal("GREATER_THAN"),
    Literal("LESS_THAN"),
    Literal("GREATER_THAN_EQUALS"),
    Literal("LESS_THAN_EQUALS"),
  ]).annotate({ identifier: "Comparator" }),
);

export type Comparator = typeof Comparator.Type;

export const Sort = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Literal("ASC"), Literal("DESC")]).annotate({
    identifier: "Sort",
  }),
);

export type Sort = typeof Sort.Type;

export const LocationString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(2056),
    schemaPattern_11.annotate({ identifier: "LocationString" }),
  ),
);

export type LocationString = typeof LocationString.Type;

export const FormatString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(128),
    schemaPattern_4.annotate({ identifier: "FormatString" }),
  ),
);

export type FormatString = typeof FormatString.Type;

export const ParametersMapValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(512000).annotate({ identifier: "ParametersMapValue" }),
  ),
);

export type ParametersMapValue = typeof ParametersMapValue.Type;

export const ScheduleState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("SCHEDULED"),
    Literal("NOT_SCHEDULED"),
    Literal("TRANSITIONING"),
  ]).annotate({ identifier: "ScheduleState" }),
);

export type ScheduleState = typeof ScheduleState.Type;

export const LastCrawlStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("SUCCEEDED"),
    Literal("CANCELLED"),
    Literal("FAILED"),
  ]).annotate({ identifier: "LastCrawlStatus" }),
);

export type LastCrawlStatus = typeof LastCrawlStatus.Type;

export const AutoUpgradeStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("OBSERVING"),
    Literal("UPGRADING"),
    Literal("UPGRADE_SUCCEEDED"),
    Literal("UPGRADE_FAILED"),
    Literal("STOPPED"),
    Literal("WAITING_FOR_CONSENT"),
  ]).annotate({ identifier: "AutoUpgradeStatus" }),
);

export type AutoUpgradeStatus = typeof AutoUpgradeStatus.Type;

export const ContextValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256).annotate({ identifier: "ContextValue" }),
  ),
);

export type ContextValue = typeof ContextValue.Type;

export const FederationIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(512),
    schemaPattern_4.annotate({ identifier: "FederationIdentifier" }),
  ),
);

export type FederationIdentifier = typeof FederationIdentifier.Type;

export const PropertyValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048).annotate({ identifier: "PropertyValue" }),
  ),
);

export type PropertyValue = typeof PropertyValue.Type;

export const SecretArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_44.annotate({ identifier: "SecretArn" })),
);

export type SecretArn = typeof SecretArn.Type;

export const KmsKeyArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_45.annotate({ identifier: "KmsKeyArn" })),
);

export type KmsKeyArn = typeof KmsKeyArn.Type;

export const JdbcMetadataEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Literal("COMMENTS"), Literal("RAWTYPES")]).annotate({
    identifier: "JdbcMetadataEntry",
  }),
);

export type JdbcMetadataEntry = typeof JdbcMetadataEntry.Type;

export const PreProcessingQueryString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(51200),
    schemaPattern_11.annotate({ identifier: "PreProcessingQueryString" }),
  ),
);

export type PreProcessingQueryString = typeof PreProcessingQueryString.Type;

export const ResultTypeEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("ALL"),
    Literal("PASSED_ONLY"),
    Literal("FAILED_ONLY"),
  ]).annotate({ identifier: "ResultTypeEnum" }),
);

export type ResultTypeEnum = typeof ResultTypeEnum.Type;

export const MLUserDataEncryptionModeString = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([Literal("DISABLED"), Literal("SSE-KMS")]).annotate({
      identifier: "MLUserDataEncryptionModeString",
    }),
);

export type MLUserDataEncryptionModeString =
  typeof MLUserDataEncryptionModeString.Type;

export const S3EncryptionMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("DISABLED"),
    Literal("SSE-KMS"),
    Literal("SSE-S3"),
  ]).annotate({ identifier: "S3EncryptionMode" }),
);

export type S3EncryptionMode = typeof S3EncryptionMode.Type;

export const CloudWatchEncryptionMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Literal("DISABLED"), Literal("SSE-KMS")]).annotate({
    identifier: "CloudWatchEncryptionMode",
  }),
);

export type CloudWatchEncryptionMode = typeof CloudWatchEncryptionMode.Type;

export const JobBookmarksEncryptionMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Literal("DISABLED"), Literal("CSE-KMS")]).annotate({
    identifier: "JobBookmarksEncryptionMode",
  }),
);

export type JobBookmarksEncryptionMode = typeof JobBookmarksEncryptionMode.Type;

export const DataQualityEncryptionMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Literal("DISABLED"), Literal("SSE-KMS")]).annotate({
    identifier: "DataQualityEncryptionMode",
  }),
);

export type DataQualityEncryptionMode = typeof DataQualityEncryptionMode.Type;

export const CommentString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(255),
    schemaPattern_4.annotate({ identifier: "CommentString" }),
  ),
);

export type CommentString = typeof CommentString.Type;

export const LastRefreshType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Literal("FULL"), Literal("INCREMENTAL")]).annotate({
    identifier: "LastRefreshType",
  }),
);

export type LastRefreshType = typeof LastRefreshType.Type;

export const MetadataOperation = /* @__PURE__ */ initializeSchema(() =>
  Literal("CREATE").annotate({ identifier: "MetadataOperation" }),
);

export type MetadataOperation = typeof MetadataOperation.Type;

export const GlueConnectionNameString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1).annotate({ identifier: "glueConnectionNameString" }),
  ),
);

export type GlueConnectionNameString = typeof GlueConnectionNameString.Type;

export const IcebergRetentionConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      snapshotRetentionPeriodInDays: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      numberOfSnapshotsToRetain: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      cleanExpiredFiles: optionalKey(Schema_Boolean),
      runRateInHours: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
    }).annotate({ identifier: "IcebergRetentionConfiguration" }),
);

export type IcebergRetentionConfiguration =
  typeof IcebergRetentionConfiguration.Type;

export const IcebergOrphanFileDeletionConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      orphanFileRetentionPeriodInDays: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      location: optionalKey(Schema_String),
      runRateInHours: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
    }).annotate({ identifier: "IcebergOrphanFileDeletionConfiguration" }),
  );

export type IcebergOrphanFileDeletionConfiguration =
  typeof IcebergOrphanFileDeletionConfiguration.Type;

export const LogicalOperator = /* @__PURE__ */ initializeSchema(() =>
  Literal("EQUALS").annotate({ identifier: "LogicalOperator" }),
);

export type LogicalOperator = typeof LogicalOperator.Type;

export const CrawlState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("RUNNING"),
    Literal("CANCELLING"),
    Literal("CANCELLED"),
    Literal("SUCCEEDED"),
    Literal("FAILED"),
    Literal("ERROR"),
  ]).annotate({ identifier: "CrawlState" }),
);

export type CrawlState = typeof CrawlState.Type;

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Literal("JAR"), Literal("FILE"), Literal("ARCHIVE")]).annotate({
    identifier: "ResourceType",
  }),
);

export type ResourceType = typeof ResourceType.Type;

export const PropertyName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "PropertyName" }),
  ),
);

export type PropertyName = typeof PropertyName.Type;

export const PropertyDescriptionString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1024).annotate({ identifier: "PropertyDescriptionString" }),
  ),
);

export type PropertyDescriptionString = typeof PropertyDescriptionString.Type;

export const PropertyType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("USER_INPUT"),
    Literal("SECRET"),
    Literal("READ_ONLY"),
    Literal("UNUSED"),
    Literal("SECRET_OR_USER_INPUT"),
  ]).annotate({ identifier: "PropertyType" }),
);

export type PropertyType = typeof PropertyType.Type;

export const PropertyLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("HEADER"),
    Literal("BODY"),
    Literal("QUERY_PARAM"),
    Literal("PATH"),
  ]).annotate({ identifier: "PropertyLocation" }),
);

export type PropertyLocation = typeof PropertyLocation.Type;

export const ComputeEnvironmentName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "ComputeEnvironmentName" }),
  ),
);

export type ComputeEnvironmentName = typeof ComputeEnvironmentName.Type;

export const ComputeEnvironmentConfigurationDescriptionString =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(1024).annotate({
        identifier: "ComputeEnvironmentConfigurationDescriptionString",
      }),
    ),
  );

export type ComputeEnvironmentConfigurationDescriptionString =
  typeof ComputeEnvironmentConfigurationDescriptionString.Type;

export const HTTPMethod = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Literal("GET"), Literal("POST")]).annotate({
    identifier: "HTTPMethod",
  }),
);

export type HTTPMethod = typeof HTTPMethod.Type;

export const PathString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(512),
    schemaPattern_46.annotate({ identifier: "PathString" }),
  ),
);

export type PathString = typeof PathString.Type;

export const IterableFormTypeId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256).annotate({ identifier: "IterableFormTypeId" }),
  ),
);

export type IterableFormTypeId = typeof IterableFormTypeId.Type;

export const ColumnStatisticsType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("BOOLEAN"),
    Literal("DATE"),
    Literal("DECIMAL"),
    Literal("DOUBLE"),
    Literal("LONG"),
    Literal("STRING"),
    Literal("BINARY"),
  ]).annotate({ identifier: "ColumnStatisticsType" }),
);

export type ColumnStatisticsType = typeof ColumnStatisticsType.Type;

export const BooleanColumnStatisticsData = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NumberOfTrues: Schema_Number.annotate({
        format: "int64",
        default: 0,
      }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
      NumberOfFalses: Schema_Number.annotate({
        format: "int64",
        default: 0,
      }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
      NumberOfNulls: Schema_Number.annotate({
        format: "int64",
        default: 0,
      }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    }).annotate({ identifier: "BooleanColumnStatisticsData" }),
);

export type BooleanColumnStatisticsData =
  typeof BooleanColumnStatisticsData.Type;

export const DateColumnStatisticsData = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MinimumValue: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    MaximumValue: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    NumberOfNulls: Schema_Number.annotate({
      format: "int64",
      default: 0,
    }).check(
      isInt(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    NumberOfDistinctValues: Schema_Number.annotate({
      format: "int64",
      default: 0,
    }).check(
      isInt(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  }).annotate({ identifier: "DateColumnStatisticsData" }),
);

export type DateColumnStatisticsData = typeof DateColumnStatisticsData.Type;

export const DoubleColumnStatisticsData = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MinimumValue: optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
    MaximumValue: optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
    NumberOfNulls: Schema_Number.annotate({
      format: "int64",
      default: 0,
    }).check(
      isInt(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    NumberOfDistinctValues: Schema_Number.annotate({
      format: "int64",
      default: 0,
    }).check(
      isInt(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  }).annotate({ identifier: "DoubleColumnStatisticsData" }),
);

export type DoubleColumnStatisticsData = typeof DoubleColumnStatisticsData.Type;

export const LongColumnStatisticsData = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MinimumValue: optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
    ),
    MaximumValue: optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
    ),
    NumberOfNulls: Schema_Number.annotate({
      format: "int64",
      default: 0,
    }).check(
      isInt(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    NumberOfDistinctValues: Schema_Number.annotate({
      format: "int64",
      default: 0,
    }).check(
      isInt(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  }).annotate({ identifier: "LongColumnStatisticsData" }),
);

export type LongColumnStatisticsData = typeof LongColumnStatisticsData.Type;

export const StringColumnStatisticsData = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MaximumLength: Schema_Number.annotate({
      format: "int64",
      default: 0,
    }).check(
      isInt(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    AverageLength: Schema_Number.annotate({
      format: "double",
      default: 0,
    }).check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    NumberOfNulls: Schema_Number.annotate({
      format: "int64",
      default: 0,
    }).check(
      isInt(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    NumberOfDistinctValues: Schema_Number.annotate({
      format: "int64",
      default: 0,
    }).check(
      isInt(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  }).annotate({ identifier: "StringColumnStatisticsData" }),
);

export type StringColumnStatisticsData = typeof StringColumnStatisticsData.Type;

export const BinaryColumnStatisticsData = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MaximumLength: Schema_Number.annotate({
      format: "int64",
      default: 0,
    }).check(
      isInt(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    AverageLength: Schema_Number.annotate({
      format: "double",
      default: 0,
    }).check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    NumberOfNulls: Schema_Number.annotate({
      format: "int64",
      default: 0,
    }).check(
      isInt(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  }).annotate({ identifier: "BinaryColumnStatisticsData" }),
);

export type BinaryColumnStatisticsData = typeof BinaryColumnStatisticsData.Type;

export const ExecutionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Literal("FAILED"), Literal("STARTED")]).annotate({
    identifier: "ExecutionStatus",
  }),
);

export type ExecutionStatus = typeof ExecutionStatus.Type;

export const CatalogEncryptionMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("DISABLED"),
    Literal("SSE-KMS"),
    Literal("SSE-KMS-WITH-SERVICE-ROLE"),
  ]).annotate({ identifier: "CatalogEncryptionMode" }),
);

export type CatalogEncryptionMode = typeof CatalogEncryptionMode.Type;

export const IAMRoleArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_47.annotate({ identifier: "IAMRoleArn" })),
);

export type IAMRoleArn = typeof IAMRoleArn.Type;

export const KmsKeyArnString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_48.annotate({ identifier: "KmsKeyArnString" }),
  ),
);

export type KmsKeyArnString = typeof KmsKeyArnString.Type;

export const ExportStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("ENABLING"),
    Literal("ENABLED"),
    Literal("DISABLING"),
    Literal("DISABLED"),
    Literal("FAILED"),
  ]).annotate({ identifier: "ExportStatus" }),
);

export type ExportStatus = typeof ExportStatus.Type;

export const DataQualityMetricValues = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ActualValue: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ExpectedValue: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LowerLimit: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    UpperLimit: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "DataQualityMetricValues" }),
);

export type DataQualityMetricValues = typeof DataQualityMetricValues.Type;

export const ConfusionMatrix = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NumTruePositives: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    NumFalsePositives: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    NumTrueNegatives: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    NumFalseNegatives: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
  }).annotate({ identifier: "ConfusionMatrix" }),
);

export type ConfusionMatrix = typeof ConfusionMatrix.Type;

export const BackfillErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("ENCRYPTED_PARTITION_ERROR"),
    Literal("INTERNAL_ERROR"),
    Literal("INVALID_PARTITION_TYPE_DATA_ERROR"),
    Literal("MISSING_PARTITION_VALUE_ERROR"),
    Literal("UNSUPPORTED_PARTITION_CHARACTER_ERROR"),
  ]).annotate({ identifier: "BackfillErrorCode" }),
);

export type BackfillErrorCode = typeof BackfillErrorCode.Type;

export const StatementOutputData = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TextPlain: optionalKey(Schema_String),
  }).annotate({ identifier: "StatementOutputData" }),
);

export type StatementOutputData = typeof StatementOutputData.Type;

export const TableIdString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(100),
    schemaPattern_4.annotate({ identifier: "TableIdString" }),
  ),
);

export type TableIdString = typeof TableIdString.Type;

export const StringToStringMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "StringToStringMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type StringToStringMap = typeof StringToStringMap.Type;

export const ResourceAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Literal("UPDATE"), Literal("CREATE")]).annotate({
    identifier: "ResourceAction",
  }),
);

export type ResourceAction = typeof ResourceAction.Type;

export const ResourceState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("QUEUED"),
    Literal("IN_PROGRESS"),
    Literal("SUCCESS"),
    Literal("STOPPED"),
    Literal("FAILED"),
  ]).annotate({ identifier: "ResourceState" }),
);

export type ResourceState = typeof ResourceState.Type;

export const IcebergCompactionMetrics = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NumberOfBytesCompacted: optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
    ),
    NumberOfFilesCompacted: optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
    ),
    DpuHours: optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
    NumberOfDpus: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    JobDurationInHour: optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
  }).annotate({ identifier: "IcebergCompactionMetrics" }),
);

export type IcebergCompactionMetrics = typeof IcebergCompactionMetrics.Type;

export const IcebergRetentionMetrics = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NumberOfDataFilesDeleted: optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
    ),
    NumberOfManifestFilesDeleted: optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
    ),
    NumberOfManifestListsDeleted: optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
    ),
    DpuHours: optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
    NumberOfDpus: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    JobDurationInHour: optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
  }).annotate({ identifier: "IcebergRetentionMetrics" }),
);

export type IcebergRetentionMetrics = typeof IcebergRetentionMetrics.Type;

export const IcebergOrphanFileDeletionMetrics =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NumberOfOrphanFilesDeleted: optionalKey(
        Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
      ),
      DpuHours: optionalKey(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
      NumberOfDpus: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
      ),
      JobDurationInHour: optionalKey(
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
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_12.annotate({ identifier: "ConnectorPropertyKey" }),
  ),
);

export type ConnectorPropertyKey = typeof ConnectorPropertyKey.Type;

export const ConnectorOAuth2GrantType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("CLIENT_CREDENTIALS"),
    Literal("JWT_BEARER"),
    Literal("AUTHORIZATION_CODE"),
  ]).annotate({ identifier: "ConnectorOAuth2GrantType" }),
);

export type ConnectorOAuth2GrantType = typeof ConnectorOAuth2GrantType.Type;

export const SearchFilterComparator = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("EQUALS"),
    Literal("GREATER_THAN"),
    Literal("GREATER_THAN_OR_EQUALS"),
    Literal("LESS_THAN"),
    Literal("LESS_THAN_OR_EQUALS"),
    Literal("NOT_EXISTS"),
  ]).annotate({ identifier: "SearchFilterComparator" }),
);

export type SearchFilterComparator = typeof SearchFilterComparator.Type;

export const SearchMapKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "SearchMapKey" }),
  ),
);

export type SearchMapKey = typeof SearchMapKey.Type;

export const LocationMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "LocationMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type LocationMap = typeof LocationMap.Type;

export const NodeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("CRAWLER"),
    Literal("JOB"),
    Literal("TRIGGER"),
  ]).annotate({ identifier: "NodeType" }),
);

export type NodeType = typeof NodeType.Type;

export const DataLakePrincipalString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255).annotate({ identifier: "DataLakePrincipalString" }),
  ),
);

export type DataLakePrincipalString = typeof DataLakePrincipalString.Type;

export const OAuth2GrantType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("AUTHORIZATION_CODE"),
    Literal("CLIENT_CREDENTIALS"),
    Literal("JWT_BEARER"),
    Literal("REFRESH_TOKEN"),
    Literal("TOKEN_EXCHANGE"),
  ]).annotate({ identifier: "OAuth2GrantType" }),
);

export type OAuth2GrantType = typeof OAuth2GrantType.Type;

export const TokenUrl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256),
    schemaPattern_49.annotate({ identifier: "TokenUrl" }),
  ),
);

export type TokenUrl = typeof TokenUrl.Type;

export const CredentialProviderArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_50.annotate({ identifier: "CredentialProviderArn" }),
  ),
);

export type CredentialProviderArn = typeof CredentialProviderArn.Type;

export const ScopeValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256).annotate({ identifier: "ScopeValue" }),
  ),
);

export type ScopeValue = typeof ScopeValue.Type;

export const Username = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(512),
    schemaPattern_51.annotate({ identifier: "Username" }),
  ),
);

export type Username = typeof Username.Type;

export const Password = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinCodePoints(0),
    isMaxCodePoints(512),
    schemaPattern_36.annotate({ identifier: "Password" }),
  ),
);

export type Password = typeof Password.Type;

export const CredentialValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048).annotate({ identifier: "CredentialValue" }),
  ),
);

export type CredentialValue = typeof CredentialValue.Type;

export const NodeName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_52.annotate({ identifier: "NodeName" })),
);

export type NodeName = typeof NodeName.Type;

export const EnclosedInStringProperty = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_53.annotate({ identifier: "EnclosedInStringProperty" }),
  ),
);

export type EnclosedInStringProperty = typeof EnclosedInStringProperty.Type;

export const EnclosedInStringPropertyWithQuote =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      schemaPattern_53.annotate({
        identifier: "EnclosedInStringPropertyWithQuote",
      }),
    ),
  );

export type EnclosedInStringPropertyWithQuote =
  typeof EnclosedInStringPropertyWithQuote.Type;

export const SqlQuery = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_54.annotate({ identifier: "SqlQuery" })),
);

export type SqlQuery = typeof SqlQuery.Type;

export const S3SourceAdditionalOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BoundedSize: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    BoundedFiles: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
  }).annotate({ identifier: "S3SourceAdditionalOptions" }),
);

export type S3SourceAdditionalOptions = typeof S3SourceAdditionalOptions.Type;

export const CompressionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Literal("gzip"), Literal("bzip2")]).annotate({
    identifier: "CompressionType",
  }),
);

export type CompressionType = typeof CompressionType.Type;

export const Separator = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("comma"),
    Literal("ctrla"),
    Literal("pipe"),
    Literal("semicolon"),
    Literal("tab"),
  ]).annotate({ identifier: "Separator" }),
);

export type Separator = typeof Separator.Type;

export const QuoteChar = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("quote"),
    Literal("quillemet"),
    Literal("single_quote"),
    Literal("disabled"),
  ]).annotate({ identifier: "QuoteChar" }),
);

export type QuoteChar = typeof QuoteChar.Type;

export const ParquetCompressionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("snappy"),
    Literal("lzo"),
    Literal("gzip"),
    Literal("brotli"),
    Literal("lz4"),
    Literal("uncompressed"),
    Literal("none"),
  ]).annotate({ identifier: "ParquetCompressionType" }),
);

export type ParquetCompressionType = typeof ParquetCompressionType.Type;

export const NodeId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_16.annotate({ identifier: "NodeId" })),
);

export type NodeId = typeof NodeId.Type;

export const TargetFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("json"),
    Literal("csv"),
    Literal("avro"),
    Literal("orc"),
    Literal("parquet"),
    Literal("hudi"),
    Literal("delta"),
    Literal("iceberg"),
    Literal("hyper"),
    Literal("xml"),
  ]).annotate({ identifier: "TargetFormat" }),
);

export type TargetFormat = typeof TargetFormat.Type;

export const JoinType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("equijoin"),
    Literal("left"),
    Literal("right"),
    Literal("outer"),
    Literal("leftsemi"),
    Literal("leftanti"),
  ]).annotate({ identifier: "JoinType" }),
);

export type JoinType = typeof JoinType.Type;

export const FilterLogicalOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Literal("AND"), Literal("OR")]).annotate({
    identifier: "FilterLogicalOperator",
  }),
);

export type FilterLogicalOperator = typeof FilterLogicalOperator.Type;

export const ExtendedString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_55.annotate({ identifier: "ExtendedString" }),
  ),
);

export type ExtendedString = typeof ExtendedString.Type;

export const StreamingDataPreviewOptions = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PollingTime: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          isInt(),
          isGreaterThanOrEqualTo(10).annotate({
            expected: "a value greater than or equal to 10",
          }),
        ),
      ),
      RecordPollingLimit: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    }).annotate({ identifier: "StreamingDataPreviewOptions" }),
);

export type StreamingDataPreviewOptions =
  typeof StreamingDataPreviewOptions.Type;

export const NullCheckBoxList = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IsEmpty: optionalKey(Schema_Boolean),
    IsNullString: optionalKey(Schema_Boolean),
    IsNegOne: optionalKey(Schema_Boolean),
  }).annotate({ identifier: "NullCheckBoxList" }),
);

export type NullCheckBoxList = typeof NullCheckBoxList.Type;

export const UnionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Literal("ALL"), Literal("DISTINCT")]).annotate({
    identifier: "UnionType",
  }),
);

export type UnionType = typeof UnionType.Type;

export const PiiType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("RowAudit"),
    Literal("RowHashing"),
    Literal("RowMasking"),
    Literal("RowPartialMasking"),
    Literal("ColumnAudit"),
    Literal("ColumnHashing"),
    Literal("ColumnMasking"),
  ]).annotate({ identifier: "PiiType" }),
);

export type PiiType = typeof PiiType.Type;

export const MaskValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256),
    schemaPattern_56.annotate({ identifier: "MaskValue" }),
  ),
);

export type MaskValue = typeof MaskValue.Type;

export const GenericLimitedString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_16.annotate({ identifier: "GenericLimitedString" }),
  ),
);

export type GenericLimitedString = typeof GenericLimitedString.Type;

export const DQDLString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(65536),
    schemaPattern_57.annotate({ identifier: "DQDLString" }),
  ),
);

export type DQDLString = typeof DQDLString.Type;

export const DQTransformOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("PrimaryInput"),
    Literal("EvaluationResults"),
  ]).annotate({ identifier: "DQTransformOutput" }),
);

export type DQTransformOutput = typeof DQTransformOutput.Type;

export const HudiTargetCompressionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("gzip"),
    Literal("lzo"),
    Literal("uncompressed"),
    Literal("snappy"),
  ]).annotate({ identifier: "HudiTargetCompressionType" }),
);

export type HudiTargetCompressionType = typeof HudiTargetCompressionType.Type;

export const JDBCConnectionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("sqlserver"),
    Literal("mysql"),
    Literal("oracle"),
    Literal("postgresql"),
    Literal("redshift"),
  ]).annotate({ identifier: "JDBCConnectionType" }),
);

export type JDBCConnectionType = typeof JDBCConnectionType.Type;

export const DeltaTargetCompressionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Literal("uncompressed"), Literal("snappy")]).annotate({
    identifier: "DeltaTargetCompressionType",
  }),
);

export type DeltaTargetCompressionType = typeof DeltaTargetCompressionType.Type;

export const DQAdditionalOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isPropertyNames(
      Schema_Union([
        Literal("performanceTuning.caching"),
        Literal("observations.scope"),
        Literal("compositeRuleEvaluation.method"),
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
    isPropertyNames(Schema_String).annotate({
      identifier: "ConnectorOptions",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ConnectorOptions = typeof ConnectorOptions.Type;

export const IcebergTargetCompressionType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Literal("gzip"),
      Literal("lzo"),
      Literal("uncompressed"),
      Literal("snappy"),
    ]).annotate({ identifier: "IcebergTargetCompressionType" }),
);

export type IcebergTargetCompressionType =
  typeof IcebergTargetCompressionType.Type;

export const HyperTargetCompressionType = /* @__PURE__ */ initializeSchema(() =>
  Literal("uncompressed").annotate({
    identifier: "HyperTargetCompressionType",
  }),
);

export type HyperTargetCompressionType = typeof HyperTargetCompressionType.Type;

export const SubObjectSourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("HIVE_PARQUET"),
    Literal("HIVE_ORC"),
    Literal("HIVE_CSV"),
    Literal("HIVE_JSON"),
    Literal("PLAIN_PARQUET"),
    Literal("ICEBERG"),
  ]).annotate({ identifier: "SubObjectSourceType" }),
);

export type SubObjectSourceType = typeof SubObjectSourceType.Type;

export const SparkPipelineInfoValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(2048).annotate({ identifier: "SparkPipelineInfoValue" }),
  ),
);

export type SparkPipelineInfoValue = typeof SparkPipelineInfoValue.Type;

export const ConfigValueString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_58.annotate({ identifier: "ConfigValueString" }),
  ),
);

export type ConfigValueString = typeof ConfigValueString.Type;

export const AllowedValueDescriptionString = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(1024).annotate({
        identifier: "AllowedValueDescriptionString",
      }),
    ),
);

export type AllowedValueDescriptionString =
  typeof AllowedValueDescriptionString.Type;

export const AllowedValueValueString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "AllowedValueValueString" }),
  ),
);

export type AllowedValueValueString = typeof AllowedValueValueString.Type;

export const JsonPathString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(512),
    schemaPattern_59.annotate({ identifier: "JsonPathString" }),
  ),
);

export type JsonPathString = typeof JsonPathString.Type;

export const FilterMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Literal("QUERY_PARAMS"), Literal("FILTER_STRING")]).annotate({
    identifier: "FilterMode",
  }),
);

export type FilterMode = typeof FilterMode.Type;

export const ConnectionStringToStringMap = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, Schema_String).check(
      isPropertyNames(Schema_String).annotate({
        identifier: "ConnectionStringToStringMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type ConnectionStringToStringMap =
  typeof ConnectionStringToStringMap.Type;

export const BetweenConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LowBoundKey: optionalKey(Schema_String),
    HighBoundKey: optionalKey(Schema_String),
    Template: optionalKey(Schema_String),
  }).annotate({ identifier: "BetweenConfiguration" }),
);

export type BetweenConfiguration = typeof BetweenConfiguration.Type;

export const FilterStringConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    QueryParameterName: Schema_String,
    QuoteStringValues: optionalKey(Schema_Boolean),
    QuoteCharacter: optionalKey(Schema_String),
  }).annotate({ identifier: "FilterStringConfiguration" }),
);

export type FilterStringConfiguration = typeof FilterStringConfiguration.Type;

export const DecimalNumber = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UnscaledValue: Schema_String,
    Scale: Schema_Number.annotate({ format: "int32", default: 0 }).check(
      isInt(),
    ),
  }).annotate({ identifier: "DecimalNumber" }),
);

export type DecimalNumber = typeof DecimalNumber.Type;

export const IcebergStructTypeEnum = /* @__PURE__ */ initializeSchema(() =>
  Literal("struct").annotate({ identifier: "IcebergStructTypeEnum" }),
);

export type IcebergStructTypeEnum = typeof IcebergStructTypeEnum.Type;

export const ContentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Literal("APPLICATION_JSON"), Literal("URL_ENCODED")]).annotate({
    identifier: "ContentType",
  }),
);

export type ContentType = typeof ContentType.Type;

export const SearchFilterStringValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256).annotate({ identifier: "SearchFilterStringValue" }),
  ),
);

export type SearchFilterStringValue = typeof SearchFilterStringValue.Type;

export const SyncStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Literal("ENABLED"), Literal("DISABLED")]).annotate({
    identifier: "SyncStatus",
  }),
);

export type SyncStatus = typeof SyncStatus.Type;

export const UserManagedClientApplicationClientId =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(2048),
      schemaPattern_51.annotate({
        identifier: "UserManagedClientApplicationClientId",
      }),
    ),
  );

export type UserManagedClientApplicationClientId =
  typeof UserManagedClientApplicationClientId.Type;

export const AWSManagedClientApplicationReference =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(2048),
      schemaPattern_51.annotate({
        identifier: "AWSManagedClientApplicationReference",
      }),
    ),
  );

export type AWSManagedClientApplicationReference =
  typeof AWSManagedClientApplicationReference.Type;

export const TokenUrlParameterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(512).annotate({ identifier: "TokenUrlParameterValue" }),
  ),
);

export type TokenUrlParameterValue = typeof TokenUrlParameterValue.Type;

export const AuthorizationCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(4096),
    schemaPattern_51.annotate({ identifier: "AuthorizationCode" }),
  ),
);

export type AuthorizationCode = typeof AuthorizationCode.Type;

export const RedirectUri = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(512),
    schemaPattern_60.annotate({ identifier: "RedirectUri" }),
  ),
);

export type RedirectUri = typeof RedirectUri.Type;

export const UserManagedClientApplicationClientSecret =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(0),
      isMaxCodePoints(512),
      schemaPattern_61.annotate({
        identifier: "UserManagedClientApplicationClientSecret",
      }),
    ),
  );

export type UserManagedClientApplicationClientSecret =
  typeof UserManagedClientApplicationClientSecret.Type;

export const AccessToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinCodePoints(0),
    isMaxCodePoints(4096),
    schemaPattern_61.annotate({ identifier: "AccessToken" }),
  ),
);

export type AccessToken = typeof AccessToken.Type;

export const RefreshToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinCodePoints(0),
    isMaxCodePoints(4096),
    schemaPattern_61.annotate({ identifier: "RefreshToken" }),
  ),
);

export type RefreshToken = typeof RefreshToken.Type;

export const JwtToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinCodePoints(0),
    isMaxCodePoints(8000),
    schemaPattern_62.annotate({ identifier: "JwtToken" }),
  ),
);

export type JwtToken = typeof JwtToken.Type;

export const UpdateCatalogBehavior = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Literal("UPDATE_IN_DATABASE"), Literal("LOG")]).annotate({
    identifier: "UpdateCatalogBehavior",
  }),
);

export type UpdateCatalogBehavior = typeof UpdateCatalogBehavior.Type;

export const FilterOperation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("EQ"),
    Literal("LT"),
    Literal("GT"),
    Literal("LTE"),
    Literal("GTE"),
    Literal("REGEX"),
    Literal("ISNULL"),
  ]).annotate({ identifier: "FilterOperation" }),
);

export type FilterOperation = typeof FilterOperation.Type;

export const StartingPosition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("latest"),
    Literal("trim_horizon"),
    Literal("earliest"),
    Literal("timestamp"),
  ]).annotate({ identifier: "StartingPosition" }),
);

export type StartingPosition = typeof StartingPosition.Type;

export const AggFunction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("avg"),
    Literal("countDistinct"),
    Literal("count"),
    Literal("first"),
    Literal("last"),
    Literal("kurtosis"),
    Literal("max"),
    Literal("min"),
    Literal("skewness"),
    Literal("stddev_samp"),
    Literal("stddev_pop"),
    Literal("sum"),
    Literal("sumDistinct"),
    Literal("var_samp"),
    Literal("var_pop"),
  ]).annotate({ identifier: "AggFunction" }),
);

export type AggFunction = typeof AggFunction.Type;

export const ParamType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("str"),
    Literal("int"),
    Literal("float"),
    Literal("complex"),
    Literal("bool"),
    Literal("list"),
    Literal("null"),
  ]).annotate({ identifier: "ParamType" }),
);

export type ParamType = typeof ParamType.Type;

export const DQStopJobOnFailureTiming = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Literal("Immediate"), Literal("AfterDataLoad")]).annotate({
    identifier: "DQStopJobOnFailureTiming",
  }),
);

export type DQStopJobOnFailureTiming = typeof DQStopJobOnFailureTiming.Type;

export const AmazonRedshiftAdvancedOption = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Key: optionalKey(Schema_String),
      Value: optionalKey(Schema_String),
    }).annotate({ identifier: "AmazonRedshiftAdvancedOption" }),
);

export type AmazonRedshiftAdvancedOption =
  typeof AmazonRedshiftAdvancedOption.Type;

export const RecipeVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(16).annotate({ identifier: "RecipeVersion" }),
  ),
);

export type RecipeVersion = typeof RecipeVersion.Type;

export const DdbExportType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Literal("ddb"), Literal("s3")]).annotate({
    identifier: "DdbExportType",
  }),
);

export type DdbExportType = typeof DdbExportType.Type;

export const IcebergSortDirection = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Literal("asc"), Literal("desc")]).annotate({
    identifier: "IcebergSortDirection",
  }),
);

export type IcebergSortDirection = typeof IcebergSortDirection.Type;

export const IcebergNullOrder = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Literal("nulls-first"), Literal("nulls-last")]).annotate({
    identifier: "IcebergNullOrder",
  }),
);

export type IcebergNullOrder = typeof IcebergNullOrder.Type;

export const IcebergUpdateAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("add-schema"),
    Literal("set-current-schema"),
    Literal("add-spec"),
    Literal("set-default-spec"),
    Literal("add-sort-order"),
    Literal("set-default-sort-order"),
    Literal("set-location"),
    Literal("set-properties"),
    Literal("remove-properties"),
    Literal("add-encryption-key"),
    Literal("remove-encryption-key"),
  ]).annotate({ identifier: "IcebergUpdateAction" }),
);

export type IcebergUpdateAction = typeof IcebergUpdateAction.Type;

export const EncryptionKeyIdString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(2056),
    schemaPattern_11.annotate({ identifier: "EncryptionKeyIdString" }),
  ),
);

export type EncryptionKeyIdString = typeof EncryptionKeyIdString.Type;

export const CrawlerProvisioningStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("PROVISIONING"),
    Literal("PROVISIONED"),
    Literal("FAILED"),
  ]).annotate({ identifier: "CrawlerProvisioningStatus" }),
);

export type CrawlerProvisioningStatus = typeof CrawlerProvisioningStatus.Type;

export const GlueStudioColumnNameString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1024),
    schemaPattern_4.annotate({ identifier: "GlueStudioColumnNameString" }),
  ),
);

export type GlueStudioColumnNameString = typeof GlueStudioColumnNameString.Type;

export const GlueRecordType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Literal("DATE"),
    Literal("STRING"),
    Literal("TIMESTAMP"),
    Literal("INT"),
    Literal("FLOAT"),
    Literal("LONG"),
    Literal("BIGDECIMAL"),
    Literal("BYTE"),
    Literal("SHORT"),
    Literal("DOUBLE"),
  ]).annotate({ identifier: "GlueRecordType" }),
);

export type GlueRecordType = typeof GlueRecordType.Type;

export const FilterValueType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Literal("COLUMNEXTRACTED"), Literal("CONSTANT")]).annotate({
    identifier: "FilterValueType",
  }),
);

export type FilterValueType = typeof FilterValueType.Type;

export const Operation = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_63.annotate({ identifier: "Operation" }),
  ),
);

export type Operation = typeof Operation.Type;

export const DatabrewCondition = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_63.annotate({ identifier: "DatabrewCondition" }),
  ),
);

export type DatabrewCondition = typeof DatabrewCondition.Type;

export const DatabrewConditionValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1024).annotate({ identifier: "DatabrewConditionValue" }),
  ),
);

export type DatabrewConditionValue = typeof DatabrewConditionValue.Type;

export const TargetColumn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024).annotate({ identifier: "TargetColumn" }),
  ),
);

export type TargetColumn = typeof TargetColumn.Type;

export const DefaultValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024),
    schemaPattern_65.annotate({ identifier: "DefaultValue" }),
  ),
);

export type DefaultValue = typeof DefaultValue.Type;

export const EncryptedKeyMetadataString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(2056),
    schemaPattern_11.annotate({ identifier: "EncryptedKeyMetadataString" }),
  ),
);

export type EncryptedKeyMetadataString = typeof EncryptedKeyMetadataString.Type;

export const ParameterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(32768).annotate({ identifier: "ParameterValue" }),
  ),
);

export type ParameterValue = typeof ParameterValue.Type;

export const ItemError: Codec<ItemError> = /* @__PURE__ */ suspend(
  (): Codec<ItemError> =>
    Struct({
      ItemIdentifier: optionalKey(ItemIdentifier),
      Code: optionalKey(Schema_String),
      Message: optionalKey(Schema_String),
    }).annotate({ identifier: "ItemError" }),
);

export type ItemError = {
  readonly ItemIdentifier?: ItemIdentifier;
  readonly Code?: typeof Schema_String.Type;
  readonly Message?: typeof Schema_String.Type;
};

export const IterableFormListItem: Codec<IterableFormListItem> =
  /* @__PURE__ */ suspend(
    (): Codec<IterableFormListItem> =>
      Struct({
        ItemId: optionalKey(Schema_String),
        ItemName: optionalKey(Schema_String),
        Description: optionalKey(Schema_String),
        GlossaryTerms: optionalKey(Schema_Array(GlossaryTermId)),
      }).annotate({ identifier: "IterableFormListItem" }),
  );

export type IterableFormListItem = {
  readonly ItemId?: typeof Schema_String.Type;
  readonly ItemName?: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly GlossaryTerms?: ReadonlyArray<GlossaryTermId>;
};

export const RunIdentifier: Codec<RunIdentifier> = /* @__PURE__ */ suspend(
  (): Codec<RunIdentifier> =>
    Struct({
      RunId: optionalKey(HashString),
      JobRunId: optionalKey(HashString),
    }).annotate({ identifier: "RunIdentifier" }),
);

export type RunIdentifier = {
  readonly RunId?: HashString;
  readonly JobRunId?: HashString;
};

export const CustomEntityType: Codec<CustomEntityType> =
  /* @__PURE__ */ suspend(
    (): Codec<CustomEntityType> =>
      Struct({
        Name: NameString,
        RegexString: NameString,
        ContextWords: optionalKey(
          Schema_Array(NameString).check(isMinLength(1), isMaxLength(20)),
        ),
      }).annotate({ identifier: "CustomEntityType" }),
  );

export type CustomEntityType = {
  readonly Name: NameString;
  readonly RegexString: NameString;
  readonly ContextWords?: ReadonlyArray<NameString>;
};

export const CreateXMLClassifierRequest: Codec<CreateXMLClassifierRequest> =
  /* @__PURE__ */ suspend(
    (): Codec<CreateXMLClassifierRequest> =>
      Struct({
        Classification: Schema_String,
        Name: NameString,
        RowTag: optionalKey(Schema_String),
      }).annotate({ identifier: "CreateXMLClassifierRequest" }),
  );

export type CreateXMLClassifierRequest = {
  readonly Classification: typeof Schema_String.Type;
  readonly Name: NameString;
  readonly RowTag?: typeof Schema_String.Type;
};

export const CreateJsonClassifierRequest: Codec<CreateJsonClassifierRequest> =
  /* @__PURE__ */ suspend(
    (): Codec<CreateJsonClassifierRequest> =>
      Struct({
        Name: NameString,
        JsonPath: Schema_String,
      }).annotate({ identifier: "CreateJsonClassifierRequest" }),
  );

export type CreateJsonClassifierRequest = {
  readonly Name: NameString;
  readonly JsonPath: typeof Schema_String.Type;
};

export const DataQualityTargetTable: Codec<DataQualityTargetTable> =
  /* @__PURE__ */ suspend(
    (): Codec<DataQualityTargetTable> =>
      Struct({
        TableName: NameString,
        DatabaseName: NameString,
        CatalogId: optionalKey(NameString),
      }).annotate({ identifier: "DataQualityTargetTable" }),
  );

export type DataQualityTargetTable = {
  readonly TableName: NameString;
  readonly DatabaseName: NameString;
  readonly CatalogId?: NameString;
};

export const PartitionIndex: Codec<PartitionIndex> = /* @__PURE__ */ suspend(
  (): Codec<PartitionIndex> =>
    Struct({
      Keys: Schema_Array(NameString).check(isMinLength(1)),
      IndexName: NameString,
    }).annotate({ identifier: "PartitionIndex" }),
);

export type PartitionIndex = {
  readonly Keys: ReadonlyArray<NameString>;
  readonly IndexName: NameString;
};

export const CatalogImportStatus: Codec<CatalogImportStatus> =
  /* @__PURE__ */ suspend(
    (): Codec<CatalogImportStatus> =>
      Struct({
        ImportCompleted: optionalKey(
          Schema_Boolean.annotate({ default: false }),
        ),
        ImportTime: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        ImportedBy: optionalKey(NameString),
      }).annotate({ identifier: "CatalogImportStatus" }),
  );

export type CatalogImportStatus = {
  readonly ImportCompleted?: typeof Schema_Boolean.Type;
  readonly ImportTime?: typeof Schema_Number.Type;
  readonly ImportedBy?: NameString;
};

export const CrawlerMetrics: Codec<CrawlerMetrics> = /* @__PURE__ */ suspend(
  (): Codec<CrawlerMetrics> =>
    Struct({
      CrawlerName: optionalKey(NameString),
      TimeLeftSeconds: optionalKey(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      StillEstimating: optionalKey(Schema_Boolean.annotate({ default: false })),
      LastRuntimeSeconds: optionalKey(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      MedianRuntimeSeconds: optionalKey(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      TablesCreated: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      TablesUpdated: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      TablesDeleted: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      AssetsCreated: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      AssetsUpdated: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      AssetsDeleted: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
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
  readonly AssetsCreated?: typeof Schema_Number.Type;
  readonly AssetsUpdated?: typeof Schema_Number.Type;
  readonly AssetsDeleted?: typeof Schema_Number.Type;
};

export const PublishDataQualityResultDimensions: Codec<PublishDataQualityResultDimensions> =
  /* @__PURE__ */ suspend(
    (): Codec<PublishDataQualityResultDimensions> =>
      Schema_Record(Schema_String, NameString).check(
        isMinProperties(1).annotate({
          expected: "a value with at least 1 entry",
        }),
        isMaxProperties(10).annotate({
          expected: "a value with at most 10 entries",
        }),
        isPropertyNames(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_4,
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

export const PublishDataQualityResultTags: Codec<PublishDataQualityResultTags> =
  /* @__PURE__ */ suspend(
    (): Codec<PublishDataQualityResultTags> =>
      Schema_Record(Schema_String, NameString).check(
        isMinProperties(1).annotate({
          expected: "a value with at least 1 entry",
        }),
        isMaxProperties(5).annotate({
          expected: "a value with at most 5 entries",
        }),
        isPropertyNames(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_4,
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

export const PublishDataQualityResultDescriptors: Codec<PublishDataQualityResultDescriptors> =
  /* @__PURE__ */ suspend(
    (): Codec<PublishDataQualityResultDescriptors> =>
      Schema_Record(Schema_String, NameString).check(
        isMinProperties(0).annotate({
          expected: "a value with at least 0 entries",
        }),
        isMaxProperties(10).annotate({
          expected: "a value with at most 10 entries",
        }),
        isPropertyNames(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_4,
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

export const CatalogEntry: Codec<CatalogEntry> = /* @__PURE__ */ suspend(
  (): Codec<CatalogEntry> =>
    Struct({
      DatabaseName: NameString,
      TableName: NameString,
    }).annotate({ identifier: "CatalogEntry" }),
);

export type CatalogEntry = {
  readonly DatabaseName: NameString;
  readonly TableName: NameString;
};

export const UpdateXMLClassifierRequest: Codec<UpdateXMLClassifierRequest> =
  /* @__PURE__ */ suspend(
    (): Codec<UpdateXMLClassifierRequest> =>
      Struct({
        Name: NameString,
        Classification: optionalKey(Schema_String),
        RowTag: optionalKey(Schema_String),
      }).annotate({ identifier: "UpdateXMLClassifierRequest" }),
  );

export type UpdateXMLClassifierRequest = {
  readonly Name: NameString;
  readonly Classification?: typeof Schema_String.Type;
  readonly RowTag?: typeof Schema_String.Type;
};

export const UpdateJsonClassifierRequest: Codec<UpdateJsonClassifierRequest> =
  /* @__PURE__ */ suspend(
    (): Codec<UpdateJsonClassifierRequest> =>
      Struct({
        Name: NameString,
        JsonPath: optionalKey(Schema_String),
      }).annotate({ identifier: "UpdateJsonClassifierRequest" }),
  );

export type UpdateJsonClassifierRequest = {
  readonly Name: NameString;
  readonly JsonPath?: typeof Schema_String.Type;
};

export const PhysicalConnectionRequirements: Codec<PhysicalConnectionRequirements> =
  /* @__PURE__ */ suspend(
    (): Codec<PhysicalConnectionRequirements> =>
      Struct({
        SubnetId: optionalKey(NameString),
        SecurityGroupIdList: optionalKey(
          Schema_Array(NameString).check(isMinLength(0), isMaxLength(50)),
        ),
        AvailabilityZone: optionalKey(NameString),
      }).annotate({ identifier: "PhysicalConnectionRequirements" }),
  );

export type PhysicalConnectionRequirements = {
  readonly SubnetId?: NameString;
  readonly SecurityGroupIdList?: ReadonlyArray<NameString>;
  readonly AvailabilityZone?: NameString;
};

export const CatalogTarget: Codec<CatalogTarget> = /* @__PURE__ */ suspend(
  (): Codec<CatalogTarget> =>
    Struct({
      DatabaseName: NameString,
      Tables: Schema_Array(NameString).check(isMinLength(1)),
      ConnectionName: optionalKey(Schema_String),
      EventQueueArn: optionalKey(Schema_String),
      DlqEventQueueArn: optionalKey(Schema_String),
    }).annotate({ identifier: "CatalogTarget" }),
);

export type CatalogTarget = {
  readonly DatabaseName: NameString;
  readonly Tables: ReadonlyArray<NameString>;
  readonly ConnectionName?: typeof Schema_String.Type;
  readonly EventQueueArn?: typeof Schema_String.Type;
  readonly DlqEventQueueArn?: typeof Schema_String.Type;
};

export const DatabaseIdentifier: Codec<DatabaseIdentifier> =
  /* @__PURE__ */ suspend(
    (): Codec<DatabaseIdentifier> =>
      Struct({
        CatalogId: optionalKey(CatalogIdString),
        DatabaseName: optionalKey(NameString),
        Region: optionalKey(NameString),
      }).annotate({ identifier: "DatabaseIdentifier" }),
  );

export type DatabaseIdentifier = {
  readonly CatalogId?: CatalogIdString;
  readonly DatabaseName?: NameString;
  readonly Region?: NameString;
};

export const TableIdentifier: Codec<TableIdentifier> = /* @__PURE__ */ suspend(
  (): Codec<TableIdentifier> =>
    Struct({
      CatalogId: optionalKey(CatalogIdString),
      DatabaseName: optionalKey(NameString),
      Name: optionalKey(NameString),
      Region: optionalKey(NameString),
    }).annotate({ identifier: "TableIdentifier" }),
);

export type TableIdentifier = {
  readonly CatalogId?: CatalogIdString;
  readonly DatabaseName?: NameString;
  readonly Name?: NameString;
  readonly Region?: NameString;
};

export const XMLClassifier: Codec<XMLClassifier> = /* @__PURE__ */ suspend(
  (): Codec<XMLClassifier> =>
    Struct({
      Name: NameString,
      Classification: Schema_String,
      CreationTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastUpdated: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Version: optionalKey(
        Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
      ),
      RowTag: optionalKey(Schema_String),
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

export const JsonClassifier: Codec<JsonClassifier> = /* @__PURE__ */ suspend(
  (): Codec<JsonClassifier> =>
    Struct({
      Name: NameString,
      CreationTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastUpdated: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Version: optionalKey(
        Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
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

export const ConnectionPasswordEncryption: Codec<ConnectionPasswordEncryption> =
  /* @__PURE__ */ suspend(
    (): Codec<ConnectionPasswordEncryption> =>
      Struct({
        ReturnConnectionPasswordEncrypted: Schema_Boolean.annotate({
          default: false,
        }),
        AwsKmsKeyId: optionalKey(NameString),
      }).annotate({ identifier: "ConnectionPasswordEncryption" }),
  );

export type ConnectionPasswordEncryption = {
  readonly ReturnConnectionPasswordEncrypted: typeof Schema_Boolean.Type;
  readonly AwsKmsKeyId?: NameString;
};

export const Labels: Codec<Labels> = /* @__PURE__ */ suspend(
  (): Codec<Labels> =>
    Schema_Record(Schema_String, NameString).check(
      isPropertyNames(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_4,
        ),
      ).annotate({
        identifier: "Labels",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type Labels = Readonly<Record<typeof Schema_String.Type, NameString>>;

export const FindMatchesTaskRunProperties: Codec<FindMatchesTaskRunProperties> =
  /* @__PURE__ */ suspend(
    (): Codec<FindMatchesTaskRunProperties> =>
      Struct({
        JobId: optionalKey(HashString),
        JobName: optionalKey(NameString),
        JobRunId: optionalKey(HashString),
      }).annotate({ identifier: "FindMatchesTaskRunProperties" }),
  );

export type FindMatchesTaskRunProperties = {
  readonly JobId?: HashString;
  readonly JobName?: NameString;
  readonly JobRunId?: HashString;
};

export const RLSProperties: Codec<RLSProperties> = /* @__PURE__ */ suspend(
  (): Codec<RLSProperties> =>
    Struct({
      DefaultRLSPolicy: optionalKey(NameString),
    }).annotate({ identifier: "RLSProperties" }),
);

export type RLSProperties = {
  readonly DefaultRLSPolicy?: NameString;
};

export const DistributionData: Codec<DistributionData> =
  /* @__PURE__ */ suspend(
    (): Codec<DistributionData> =>
      Struct({
        BinEdges: optionalKey(Schema_Array(Schema_String)),
        Count: optionalKey(
          Schema_Array(
            Schema_Number.annotate({ format: "int32" }).check(isInt()),
          ),
        ),
        DataType: optionalKey(NameString),
        NullCount: optionalKey(
          Schema_Number.annotate({ format: "int32" }).check(isInt()),
        ),
        TailCount: optionalKey(
          Schema_Number.annotate({ format: "int32" }).check(isInt()),
        ),
      }).annotate({ identifier: "DistributionData" }),
  );

export type DistributionData = {
  readonly BinEdges?: ReadonlyArray<typeof Schema_String.Type>;
  readonly Count?: ReadonlyArray<typeof Schema_Number.Type>;
  readonly DataType?: NameString;
  readonly NullCount?: typeof Schema_Number.Type;
  readonly TailCount?: typeof Schema_Number.Type;
};

export const DataQualityFlagsEnabled: Codec<DataQualityFlagsEnabled> =
  /* @__PURE__ */ suspend(
    (): Codec<DataQualityFlagsEnabled> =>
      Schema_Record(Schema_String, NameString).check(
        isMinProperties(0).annotate({
          expected: "a value with at least 0 entries",
        }),
        isMaxProperties(30).annotate({
          expected: "a value with at most 30 entries",
        }),
        isPropertyNames(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_4,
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

export const Order: Codec<Order> = /* @__PURE__ */ suspend(
  (): Codec<Order> =>
    Struct({
      Column: NameString,
      SortOrder: Schema_Number.annotate({ format: "int32", default: 0 }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(1).annotate({
          expected: "a value less than or equal to 1",
        }),
      ),
    }).annotate({ identifier: "Order" }),
);

export type Order = {
  readonly Column: NameString;
  readonly SortOrder: typeof Schema_Number.Type;
};

export const Edge: Codec<Edge> = /* @__PURE__ */ suspend(
  (): Codec<Edge> =>
    Struct({
      SourceId: optionalKey(NameString),
      DestinationId: optionalKey(NameString),
    }).annotate({ identifier: "Edge" }),
);

export type Edge = {
  readonly SourceId?: NameString;
  readonly DestinationId?: NameString;
};

export const CatalogTableConfigOptions: Codec<CatalogTableConfigOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<CatalogTableConfigOptions> =>
      Struct({
        DatabaseName: optionalKey(NameString),
        TableName: optionalKey(NameString),
        S3Location: optionalKey(Schema_String),
        CatalogId: optionalKey(NameString),
      }).annotate({ identifier: "CatalogTableConfigOptions" }),
  );

export type CatalogTableConfigOptions = {
  readonly DatabaseName?: NameString;
  readonly TableName?: NameString;
  readonly S3Location?: typeof Schema_String.Type;
  readonly CatalogId?: NameString;
};

export const ColumnImportance: Codec<ColumnImportance> =
  /* @__PURE__ */ suspend(
    (): Codec<ColumnImportance> =>
      Struct({
        ColumnName: optionalKey(NameString),
        Importance: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(1).annotate({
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

export const DataQualityEvaluationConfigListGlueTables: Codec<DataQualityEvaluationConfigListGlueTables> =
  /* @__PURE__ */ suspend(
    (): Codec<DataQualityEvaluationConfigListGlueTables> =>
      Struct({
        CatalogId: NameString,
        DatabaseName: optionalKey(NameString),
        TableNamePattern: optionalKey(NameString),
      }).annotate({ identifier: "DataQualityEvaluationConfigListGlueTables" }),
  );

export type DataQualityEvaluationConfigListGlueTables = {
  readonly CatalogId: NameString;
  readonly DatabaseName?: NameString;
  readonly TableNamePattern?: NameString;
};

export const BatchStopJobRunSuccessfulSubmission: Codec<BatchStopJobRunSuccessfulSubmission> =
  /* @__PURE__ */ suspend(
    (): Codec<BatchStopJobRunSuccessfulSubmission> =>
      Struct({
        JobName: optionalKey(NameString),
        JobRunId: optionalKey(IdString),
      }).annotate({ identifier: "BatchStopJobRunSuccessfulSubmission" }),
  );

export type BatchStopJobRunSuccessfulSubmission = {
  readonly JobName?: NameString;
  readonly JobRunId?: IdString;
};

export const BlueprintDetails: Codec<BlueprintDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<BlueprintDetails> =>
      Struct({
        BlueprintName: optionalKey(OrchestrationNameString),
        RunId: optionalKey(IdString),
      }).annotate({ identifier: "BlueprintDetails" }),
  );

export type BlueprintDetails = {
  readonly BlueprintName?: OrchestrationNameString;
  readonly RunId?: IdString;
};

export const Predecessor: Codec<Predecessor> = /* @__PURE__ */ suspend(
  (): Codec<Predecessor> =>
    Struct({
      JobName: optionalKey(NameString),
      RunId: optionalKey(IdString),
    }).annotate({ identifier: "Predecessor" }),
);

export type Predecessor = {
  readonly JobName?: NameString;
  readonly RunId?: IdString;
};

export const AnnotationError: Codec<AnnotationError> = /* @__PURE__ */ suspend(
  (): Codec<AnnotationError> =>
    Struct({
      ProfileId: optionalKey(HashString),
      StatisticId: optionalKey(HashString),
      FailureReason: optionalKey(DescriptionString),
    }).annotate({ identifier: "AnnotationError" }),
);

export type AnnotationError = {
  readonly ProfileId?: HashString;
  readonly StatisticId?: HashString;
  readonly FailureReason?: DescriptionString;
};

export const UsageProfileDefinition: Codec<UsageProfileDefinition> =
  /* @__PURE__ */ suspend(
    (): Codec<UsageProfileDefinition> =>
      Struct({
        Name: optionalKey(NameString),
        Description: optionalKey(DescriptionString),
        CreatedOn: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        LastModifiedOn: optionalKey(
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

export const ErrorDetail: Codec<ErrorDetail> = /* @__PURE__ */ suspend(
  (): Codec<ErrorDetail> =>
    Struct({
      ErrorCode: optionalKey(NameString),
      ErrorMessage: optionalKey(DescriptionString),
    }).annotate({ identifier: "ErrorDetail" }),
);

export type ErrorDetail = {
  readonly ErrorCode?: NameString;
  readonly ErrorMessage?: DescriptionString;
};

export const GlueTableAdditionalOptions: Codec<GlueTableAdditionalOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<GlueTableAdditionalOptions> =>
      Schema_Record(Schema_String, DescriptionString).check(
        isMinProperties(1).annotate({
          expected: "a value with at least 1 entry",
        }),
        isMaxProperties(10).annotate({
          expected: "a value with at most 10 entries",
        }),
        isPropertyNames(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_4,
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

export const StatisticPropertiesMap: Codec<StatisticPropertiesMap> =
  /* @__PURE__ */ suspend(
    (): Codec<StatisticPropertiesMap> =>
      Schema_Record(Schema_String, DescriptionString)
        .annotate({ format: "password" })
        .check(
          isPropertyNames(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(255),
              schemaPattern_4,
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

export const DevEndpoint: Codec<DevEndpoint> = /* @__PURE__ */ suspend(
  (): Codec<DevEndpoint> =>
    Struct({
      EndpointName: optionalKey(Schema_String),
      RoleArn: optionalKey(RoleArn),
      SecurityGroupIds: optionalKey(Schema_Array(Schema_String)),
      SubnetId: optionalKey(Schema_String),
      YarnEndpointAddress: optionalKey(Schema_String),
      PrivateAddress: optionalKey(Schema_String),
      ZeppelinRemoteSparkInterpreterPort: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
      ),
      PublicAddress: optionalKey(Schema_String),
      Status: optionalKey(Schema_String),
      WorkerType: optionalKey(WorkerType),
      GlueVersion: optionalKey(GlueVersionString),
      NumberOfWorkers: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      NumberOfNodes: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
      ),
      AvailabilityZone: optionalKey(Schema_String),
      VpcId: optionalKey(Schema_String),
      ExtraPythonLibsS3Path: optionalKey(Schema_String),
      ExtraJarsS3Path: optionalKey(Schema_String),
      FailureReason: optionalKey(Schema_String),
      LastUpdateStatus: optionalKey(Schema_String),
      CreatedTimestamp: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedTimestamp: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      PublicKey: optionalKey(Schema_String),
      PublicKeys: optionalKey(
        Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(5)),
      ),
      SecurityConfiguration: optionalKey(NameString),
      Arguments: optionalKey(MapValue),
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

export const GlossaryItem: Codec<GlossaryItem> = /* @__PURE__ */ suspend(
  (): Codec<GlossaryItem> =>
    Struct({
      Id: optionalKey(GlossaryId),
      Name: optionalKey(GlossaryName),
      Description: optionalKey(MetadataDescription),
      CreatedAt: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      UpdatedAt: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "GlossaryItem" }),
);

export type GlossaryItem = {
  readonly Id?: GlossaryId;
  readonly Name?: GlossaryName;
  readonly Description?: MetadataDescription;
  readonly CreatedAt?: typeof Schema_Number.Type;
  readonly UpdatedAt?: typeof Schema_Number.Type;
};

export const GlossaryTermItem: Codec<GlossaryTermItem> =
  /* @__PURE__ */ suspend(
    (): Codec<GlossaryTermItem> =>
      Struct({
        Id: optionalKey(GlossaryTermId),
        Name: optionalKey(GlossaryTermName),
        ShortDescription: optionalKey(GlossaryTermShortDescription),
        CreatedAt: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        UpdatedAt: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      }).annotate({ identifier: "GlossaryTermItem" }),
  );

export type GlossaryTermItem = {
  readonly Id?: GlossaryTermId;
  readonly Name?: GlossaryTermName;
  readonly ShortDescription?: GlossaryTermShortDescription;
  readonly CreatedAt?: typeof Schema_Number.Type;
  readonly UpdatedAt?: typeof Schema_Number.Type;
};

export const SourceProcessingProperties: Codec<SourceProcessingProperties> =
  /* @__PURE__ */ suspend(
    (): Codec<SourceProcessingProperties> =>
      Struct({
        RoleArn: optionalKey(String128),
      }).annotate({ identifier: "SourceProcessingProperties" }),
  );

export type SourceProcessingProperties = {
  readonly RoleArn?: String128;
};

export const SourceTableConfig: Codec<SourceTableConfig> =
  /* @__PURE__ */ suspend(
    (): Codec<SourceTableConfig> =>
      Struct({
        Fields: optionalKey(Schema_Array(String128)),
        FilterPredicate: optionalKey(String128),
        PrimaryKey: optionalKey(Schema_Array(String128)),
        RecordUpdateField: optionalKey(String128),
      }).annotate({ identifier: "SourceTableConfig" }),
  );

export type SourceTableConfig = {
  readonly Fields?: ReadonlyArray<String128>;
  readonly FilterPredicate?: String128;
  readonly PrimaryKey?: ReadonlyArray<String128>;
  readonly RecordUpdateField?: String128;
};

export const IntegrationFilter: Codec<IntegrationFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<IntegrationFilter> =>
      Struct({
        Name: optionalKey(String128),
        Values: optionalKey(Schema_Array(String128)),
      }).annotate({ identifier: "IntegrationFilter" }),
  );

export type IntegrationFilter = {
  readonly Name?: String128;
  readonly Values?: ReadonlyArray<String128>;
};

export const IntegrationResourcePropertyFilter: Codec<IntegrationResourcePropertyFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<IntegrationResourcePropertyFilter> =>
      Struct({
        Name: optionalKey(String128),
        Values: optionalKey(Schema_Array(String128)),
      }).annotate({ identifier: "IntegrationResourcePropertyFilter" }),
  );

export type IntegrationResourcePropertyFilter = {
  readonly Name?: String128;
  readonly Values?: ReadonlyArray<String128>;
};

export const IntegrationTablePropertiesFilter: Codec<IntegrationTablePropertiesFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<IntegrationTablePropertiesFilter> =>
      Struct({
        Name: optionalKey(String128),
        Values: optionalKey(Schema_Array(String128)),
      }).annotate({ identifier: "IntegrationTablePropertiesFilter" }),
  );

export type IntegrationTablePropertiesFilter = {
  readonly Name?: String128;
  readonly Values?: ReadonlyArray<String128>;
};

export const IntegrationPartition: Codec<IntegrationPartition> =
  /* @__PURE__ */ suspend(
    (): Codec<IntegrationPartition> =>
      Struct({
        FieldName: optionalKey(String128),
        FunctionSpec: optionalKey(String128),
        ConversionSpec: optionalKey(String128),
      }).annotate({ identifier: "IntegrationPartition" }),
  );

export type IntegrationPartition = {
  readonly FieldName?: String128;
  readonly FunctionSpec?: String128;
  readonly ConversionSpec?: String128;
};

export const IntegrationError: Codec<IntegrationError> =
  /* @__PURE__ */ suspend(
    (): Codec<IntegrationError> =>
      Struct({
        ErrorCode: optionalKey(String128),
        ErrorMessage: optionalKey(String2048),
      }).annotate({ identifier: "IntegrationError" }),
  );

export type IntegrationError = {
  readonly ErrorCode?: String128;
  readonly ErrorMessage?: String2048;
};

export const TargetProcessingProperties: Codec<TargetProcessingProperties> =
  /* @__PURE__ */ suspend(
    (): Codec<TargetProcessingProperties> =>
      Struct({
        RoleArn: optionalKey(String128),
        KmsArn: optionalKey(String2048),
        ConnectionName: optionalKey(String128),
        EventBusArn: optionalKey(String2048),
      }).annotate({ identifier: "TargetProcessingProperties" }),
  );

export type TargetProcessingProperties = {
  readonly RoleArn?: String128;
  readonly KmsArn?: String2048;
  readonly ConnectionName?: String128;
  readonly EventBusArn?: String2048;
};

export const Action: Codec<Action> = /* @__PURE__ */ suspend(
  (): Codec<Action> =>
    Struct({
      JobName: optionalKey(NameString),
      Arguments: optionalKey(GenericMap),
      Timeout: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      SecurityConfiguration: optionalKey(NameString),
      NotificationProperty: optionalKey(NotificationProperty),
      CrawlerName: optionalKey(NameString),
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

export const RegistryId: Codec<RegistryId> = /* @__PURE__ */ suspend(
  (): Codec<RegistryId> =>
    Struct({
      RegistryName: optionalKey(SchemaRegistryNameString),
      RegistryArn: optionalKey(GlueResourceArn),
    }).annotate({ identifier: "RegistryId" }),
);

export type RegistryId = {
  readonly RegistryName?: SchemaRegistryNameString;
  readonly RegistryArn?: GlueResourceArn;
};

export const SchemaId: Codec<SchemaId> = /* @__PURE__ */ suspend(
  (): Codec<SchemaId> =>
    Struct({
      SchemaArn: optionalKey(GlueResourceArn),
      SchemaName: optionalKey(SchemaRegistryNameString),
      RegistryName: optionalKey(SchemaRegistryNameString),
    }).annotate({ identifier: "SchemaId" }),
);

export type SchemaId = {
  readonly SchemaArn?: GlueResourceArn;
  readonly SchemaName?: SchemaRegistryNameString;
  readonly RegistryName?: SchemaRegistryNameString;
};

export const SchemaListItem: Codec<SchemaListItem> = /* @__PURE__ */ suspend(
  (): Codec<SchemaListItem> =>
    Struct({
      RegistryName: optionalKey(SchemaRegistryNameString),
      SchemaName: optionalKey(SchemaRegistryNameString),
      SchemaArn: optionalKey(GlueResourceArn),
      Description: optionalKey(DescriptionString),
      SchemaStatus: optionalKey(SchemaStatus),
      CreatedTime: optionalKey(Schema_String),
      UpdatedTime: optionalKey(Schema_String),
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

export const SchemaVersionListItem: Codec<SchemaVersionListItem> =
  /* @__PURE__ */ suspend(
    (): Codec<SchemaVersionListItem> =>
      Struct({
        SchemaArn: optionalKey(GlueResourceArn),
        SchemaVersionId: optionalKey(SchemaVersionIdString),
        VersionNumber: optionalKey(
          Schema_Number.annotate({ format: "int64" }).check(
            isInt(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(100000).annotate({
              expected: "a value less than or equal to 100000",
            }),
          ),
        ),
        Status: optionalKey(SchemaVersionStatus),
        CreatedTime: optionalKey(Schema_String),
      }).annotate({ identifier: "SchemaVersionListItem" }),
  );

export type SchemaVersionListItem = {
  readonly SchemaArn?: GlueResourceArn;
  readonly SchemaVersionId?: SchemaVersionIdString;
  readonly VersionNumber?: typeof Schema_Number.Type;
  readonly Status?: SchemaVersionStatus;
  readonly CreatedTime?: typeof Schema_String.Type;
};

export const PartitionValueList: Codec<PartitionValueList> =
  /* @__PURE__ */ suspend(
    (): Codec<PartitionValueList> =>
      Struct({
        Values: Schema_Array(ValueString),
      }).annotate({ identifier: "PartitionValueList" }),
  );

export type PartitionValueList = {
  readonly Values: ReadonlyArray<ValueString>;
};

export const ConnectionProperties: Codec<ConnectionProperties> =
  /* @__PURE__ */ suspend(
    (): Codec<ConnectionProperties> =>
      Schema_Record(Schema_String, ValueString).check(
        isMinProperties(0).annotate({
          expected: "a value with at least 0 entries",
        }),
        isMaxProperties(100).annotate({
          expected: "a value with at most 100 entries",
        }),
        isPropertyNames(
          Schema_Union([
            Literal("HOST"),
            Literal("PORT"),
            Literal("USERNAME"),
            Literal("PASSWORD"),
            Literal("ENCRYPTED_PASSWORD"),
            Literal("JDBC_DRIVER_JAR_URI"),
            Literal("JDBC_DRIVER_CLASS_NAME"),
            Literal("JDBC_ENGINE"),
            Literal("JDBC_ENGINE_VERSION"),
            Literal("CONFIG_FILES"),
            Literal("INSTANCE_ID"),
            Literal("JDBC_CONNECTION_URL"),
            Literal("JDBC_ENFORCE_SSL"),
            Literal("CUSTOM_JDBC_CERT"),
            Literal("SKIP_CUSTOM_JDBC_CERT_VALIDATION"),
            Literal("CUSTOM_JDBC_CERT_STRING"),
            Literal("CONNECTION_URL"),
            Literal("KAFKA_BOOTSTRAP_SERVERS"),
            Literal("KAFKA_SSL_ENABLED"),
            Literal("KAFKA_CUSTOM_CERT"),
            Literal("KAFKA_SKIP_CUSTOM_CERT_VALIDATION"),
            Literal("KAFKA_CLIENT_KEYSTORE"),
            Literal("KAFKA_CLIENT_KEYSTORE_PASSWORD"),
            Literal("KAFKA_CLIENT_KEY_PASSWORD"),
            Literal("ENCRYPTED_KAFKA_CLIENT_KEYSTORE_PASSWORD"),
            Literal("ENCRYPTED_KAFKA_CLIENT_KEY_PASSWORD"),
            Literal("KAFKA_SASL_MECHANISM"),
            Literal("KAFKA_SASL_PLAIN_USERNAME"),
            Literal("KAFKA_SASL_PLAIN_PASSWORD"),
            Literal("ENCRYPTED_KAFKA_SASL_PLAIN_PASSWORD"),
            Literal("KAFKA_SASL_SCRAM_USERNAME"),
            Literal("KAFKA_SASL_SCRAM_PASSWORD"),
            Literal("KAFKA_SASL_SCRAM_SECRETS_ARN"),
            Literal("ENCRYPTED_KAFKA_SASL_SCRAM_PASSWORD"),
            Literal("KAFKA_SASL_GSSAPI_KEYTAB"),
            Literal("KAFKA_SASL_GSSAPI_KRB5_CONF"),
            Literal("KAFKA_SASL_GSSAPI_SERVICE"),
            Literal("KAFKA_SASL_GSSAPI_PRINCIPAL"),
            Literal("SECRET_ID"),
            Literal("CONNECTOR_URL"),
            Literal("CONNECTOR_TYPE"),
            Literal("CONNECTOR_CLASS_NAME"),
            Literal("ENDPOINT"),
            Literal("ENDPOINT_TYPE"),
            Literal("ROLE_ARN"),
            Literal("REGION"),
            Literal("WORKGROUP_NAME"),
            Literal("CLUSTER_IDENTIFIER"),
            Literal("DATABASE"),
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

export const AssetFormEntry: Codec<AssetFormEntry> = /* @__PURE__ */ suspend(
  (): Codec<AssetFormEntry> =>
    Struct({
      FormTypeId: optionalKey(FormTypeId),
      Content: optionalKey(Schema_String),
    }).annotate({ identifier: "AssetFormEntry" }),
);

export type AssetFormEntry = {
  readonly FormTypeId?: FormTypeId;
  readonly Content?: typeof Schema_String.Type;
};

export const AssetTypeFormOutput: Codec<AssetTypeFormOutput> =
  /* @__PURE__ */ suspend(
    (): Codec<AssetTypeFormOutput> =>
      Struct({
        FormTypeId: optionalKey(FormTypeId),
      }).annotate({ identifier: "AssetTypeFormOutput" }),
  );

export type AssetTypeFormOutput = {
  readonly FormTypeId?: FormTypeId;
};

export const AssetFormInput: Codec<AssetFormInput> = /* @__PURE__ */ suspend(
  (): Codec<AssetFormInput> =>
    Struct({
      FormTypeIdentifier: optionalKey(FormTypeId),
      Content: optionalKey(Schema_String),
    }).annotate({ identifier: "AssetFormInput" }),
);

export type AssetFormInput = {
  readonly FormTypeIdentifier?: FormTypeId;
  readonly Content?: typeof Schema_String.Type;
};

export const RegistryListItem: Codec<RegistryListItem> =
  /* @__PURE__ */ suspend(
    (): Codec<RegistryListItem> =>
      Struct({
        RegistryName: optionalKey(SchemaRegistryNameString),
        RegistryArn: optionalKey(GlueResourceArn),
        Description: optionalKey(DescriptionString),
        Status: optionalKey(RegistryStatus),
        CreatedTime: optionalKey(Schema_String),
        UpdatedTime: optionalKey(Schema_String),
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

export const SearchResultItem: Codec<SearchResultItem> =
  /* @__PURE__ */ suspend(
    (): Codec<SearchResultItem> =>
      Struct({
        Id: optionalKey(AssetId),
        Name: optionalKey(AssetName),
        Description: optionalKey(AssetDescription),
        CreatedAt: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        UpdatedAt: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        AssetTypeId: optionalKey(AssetTypeId),
      }).annotate({ identifier: "SearchResultItem" }),
  );

export type SearchResultItem = {
  readonly Id?: AssetId;
  readonly Name?: AssetName;
  readonly Description?: AssetDescription;
  readonly CreatedAt?: typeof Schema_Number.Type;
  readonly UpdatedAt?: typeof Schema_Number.Type;
  readonly AssetTypeId?: AssetTypeId;
};

export const AssetTypeItem: Codec<AssetTypeItem> = /* @__PURE__ */ suspend(
  (): Codec<AssetTypeItem> =>
    Struct({
      Id: optionalKey(AssetTypeId),
      Name: optionalKey(AssetTypeName),
    }).annotate({ identifier: "AssetTypeItem" }),
);

export type AssetTypeItem = {
  readonly Id?: AssetTypeId;
  readonly Name?: AssetTypeName;
};

export const FormTypeItem: Codec<FormTypeItem> = /* @__PURE__ */ suspend(
  (): Codec<FormTypeItem> =>
    Struct({
      Id: optionalKey(FormTypeId),
      Name: optionalKey(FormTypeName),
      UpdatedAt: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "FormTypeItem" }),
);

export type FormTypeItem = {
  readonly Id?: FormTypeId;
  readonly Name?: FormTypeName;
  readonly UpdatedAt?: typeof Schema_Number.Type;
};

export const LineageNodeReference: Codec<LineageNodeReference> =
  /* @__PURE__ */ suspend(
    (): Codec<LineageNodeReference> =>
      Struct({
        Id: optionalKey(LineageNodeId),
      }).annotate({ identifier: "LineageNodeReference" }),
  );

export type LineageNodeReference = {
  readonly Id?: LineageNodeId;
};

export const ColumnRowFilter: Codec<ColumnRowFilter> = /* @__PURE__ */ suspend(
  (): Codec<ColumnRowFilter> =>
    Struct({
      ColumnName: optionalKey(NameString),
      RowFilterExpression: optionalKey(PredicateString),
    }).annotate({ identifier: "ColumnRowFilter" }),
);

export type ColumnRowFilter = {
  readonly ColumnName?: NameString;
  readonly RowFilterExpression?: PredicateString;
};

export const GluePolicy: Codec<GluePolicy> = /* @__PURE__ */ suspend(
  (): Codec<GluePolicy> =>
    Struct({
      PolicyInJson: optionalKey(PolicyJsonString),
      PolicyHash: optionalKey(HashString),
      CreateTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      UpdateTime: optionalKey(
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

export const SystemTableEncryptionConfiguration: Codec<SystemTableEncryptionConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<SystemTableEncryptionConfiguration> =>
      Struct({
        EncryptionType: Schema_String,
        KmsKeyArn: optionalKey(ArnString),
      }).annotate({ identifier: "SystemTableEncryptionConfiguration" }),
  );

export type SystemTableEncryptionConfiguration = {
  readonly EncryptionType: typeof Schema_String.Type;
  readonly KmsKeyArn?: ArnString;
};

export const DatapointInclusionAnnotation: Codec<DatapointInclusionAnnotation> =
  /* @__PURE__ */ suspend(
    (): Codec<DatapointInclusionAnnotation> =>
      Struct({
        ProfileId: optionalKey(HashString),
        StatisticId: optionalKey(HashString),
        InclusionAnnotation: optionalKey(InclusionAnnotationValue),
      }).annotate({ identifier: "DatapointInclusionAnnotation" }),
  );

export type DatapointInclusionAnnotation = {
  readonly ProfileId?: HashString;
  readonly StatisticId?: HashString;
  readonly InclusionAnnotation?: InclusionAnnotationValue;
};

export const StatisticModelResult: Codec<StatisticModelResult> =
  /* @__PURE__ */ suspend(
    (): Codec<StatisticModelResult> =>
      Struct({
        LowerBound: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        UpperBound: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        PredictedValue: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        ActualValue: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        Date: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        InclusionAnnotation: optionalKey(InclusionAnnotationValue),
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

export const TimestampedInclusionAnnotation: Codec<TimestampedInclusionAnnotation> =
  /* @__PURE__ */ suspend(
    (): Codec<TimestampedInclusionAnnotation> =>
      Struct({
        Value: optionalKey(InclusionAnnotationValue),
        LastModifiedOn: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      }).annotate({ identifier: "TimestampedInclusionAnnotation" }),
  );

export type TimestampedInclusionAnnotation = {
  readonly Value?: InclusionAnnotationValue;
  readonly LastModifiedOn?: typeof Schema_Number.Type;
};

export const MetadataKeyValuePair: Codec<MetadataKeyValuePair> =
  /* @__PURE__ */ suspend(
    (): Codec<MetadataKeyValuePair> =>
      Struct({
        MetadataKey: optionalKey(MetadataKeyString),
        MetadataValue: optionalKey(MetadataValueString),
      }).annotate({ identifier: "MetadataKeyValuePair" }),
  );

export type MetadataKeyValuePair = {
  readonly MetadataKey?: MetadataKeyString;
  readonly MetadataValue?: MetadataValueString;
};

export const OtherMetadataValueListItem: Codec<OtherMetadataValueListItem> =
  /* @__PURE__ */ suspend(
    (): Codec<OtherMetadataValueListItem> =>
      Struct({
        MetadataValue: optionalKey(MetadataValueString),
        CreatedTime: optionalKey(Schema_String),
      }).annotate({ identifier: "OtherMetadataValueListItem" }),
  );

export type OtherMetadataValueListItem = {
  readonly MetadataValue?: MetadataValueString;
  readonly CreatedTime?: typeof Schema_String.Type;
};

export const SourceControlDetails: Codec<SourceControlDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<SourceControlDetails> =>
      Struct({
        Provider: optionalKey(SourceControlProvider),
        Repository: optionalKey(Generic512CharString),
        Owner: optionalKey(Generic512CharString),
        Branch: optionalKey(Generic512CharString),
        Folder: optionalKey(Generic512CharString),
        LastCommitId: optionalKey(Generic512CharString),
        AuthStrategy: optionalKey(SourceControlAuthStrategy),
        AuthToken: optionalKey(Generic512CharString),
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

export const LastActiveDefinition: Codec<LastActiveDefinition> =
  /* @__PURE__ */ suspend(
    (): Codec<LastActiveDefinition> =>
      Struct({
        Description: optionalKey(Generic512CharString),
        LastModifiedOn: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        ParameterSpec: optionalKey(BlueprintParameterSpec),
        BlueprintLocation: optionalKey(Schema_String),
        BlueprintServiceLocation: optionalKey(Schema_String),
      }).annotate({ identifier: "LastActiveDefinition" }),
  );

export type LastActiveDefinition = {
  readonly Description?: Generic512CharString;
  readonly LastModifiedOn?: typeof Schema_Number.Type;
  readonly ParameterSpec?: BlueprintParameterSpec;
  readonly BlueprintLocation?: typeof Schema_String.Type;
  readonly BlueprintServiceLocation?: typeof Schema_String.Type;
};

export const AuditContext: Codec<AuditContext> = /* @__PURE__ */ suspend(
  (): Codec<AuditContext> =>
    Struct({
      AdditionalAuditContext: optionalKey(AuditContextString),
      RequestedColumns: optionalKey(Schema_Array(ColumnNameString)),
      AllColumnsRequested: optionalKey(Schema_Boolean),
    }).annotate({ identifier: "AuditContext" }),
);

export type AuditContext = {
  readonly AdditionalAuditContext?: AuditContextString;
  readonly RequestedColumns?: ReadonlyArray<ColumnNameString>;
  readonly AllColumnsRequested?: typeof Schema_Boolean.Type;
};

export const FindMatchesParameters: Codec<FindMatchesParameters> =
  /* @__PURE__ */ suspend(
    (): Codec<FindMatchesParameters> =>
      Struct({
        PrimaryKeyColumnName: optionalKey(ColumnNameString),
        PrecisionRecallTradeoff: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(1).annotate({
              expected: "a value less than or equal to 1",
            }),
          ),
        ),
        AccuracyCostTradeoff: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(1).annotate({
              expected: "a value less than or equal to 1",
            }),
          ),
        ),
        EnforceProvidedLabels: optionalKey(Schema_Boolean),
      }).annotate({ identifier: "FindMatchesParameters" }),
  );

export type FindMatchesParameters = {
  readonly PrimaryKeyColumnName?: ColumnNameString;
  readonly PrecisionRecallTradeoff?: typeof Schema_Number.Type;
  readonly AccuracyCostTradeoff?: typeof Schema_Number.Type;
  readonly EnforceProvidedLabels?: typeof Schema_Boolean.Type;
};

export const IcebergPartitionField: Codec<IcebergPartitionField> =
  /* @__PURE__ */ suspend(
    (): Codec<IcebergPartitionField> =>
      Struct({
        SourceId: Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
        ),
        Transform: Schema_String,
        Name: ColumnNameString,
        FieldId: optionalKey(
          Schema_Number.annotate({ format: "int32", default: 0 }).check(
            isInt(),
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

export const BatchGetTableOptimizerEntry: Codec<BatchGetTableOptimizerEntry> =
  /* @__PURE__ */ suspend(
    (): Codec<BatchGetTableOptimizerEntry> =>
      Struct({
        catalogId: optionalKey(CatalogIdString),
        databaseName: optionalKey(DatabaseNameString),
        tableName: optionalKey(TableNameString),
        type: optionalKey(TableOptimizerType),
      }).annotate({ identifier: "BatchGetTableOptimizerEntry" }),
  );

export type BatchGetTableOptimizerEntry = {
  readonly catalogId?: CatalogIdString;
  readonly databaseName?: DatabaseNameString;
  readonly tableName?: TableNameString;
  readonly type?: TableOptimizerType;
};

export const TagsMap: Codec<TagsMap> = /* @__PURE__ */ suspend(
  (): Codec<TagsMap> =>
    Schema_Record(Schema_String, TagValue).check(
      isMinProperties(0).annotate({
        expected: "a value with at least 0 entries",
      }),
      isMaxProperties(50).annotate({
        expected: "a value with at most 50 entries",
      }),
      isPropertyNames(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ).annotate({
        identifier: "TagsMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type TagsMap = Readonly<Record<typeof Schema_String.Type, TagValue>>;

export const Tag: Codec<Tag> = /* @__PURE__ */ suspend(
  (): Codec<Tag> =>
    Struct({
      key: optionalKey(TagKey),
      value: optionalKey(TagValue),
    }).annotate({ identifier: "Tag" }),
);

export type Tag = {
  readonly key?: TagKey;
  readonly value?: TagValue;
};

export const CreateGrokClassifierRequest: Codec<CreateGrokClassifierRequest> =
  /* @__PURE__ */ suspend(
    (): Codec<CreateGrokClassifierRequest> =>
      Struct({
        Classification: Schema_String,
        Name: NameString,
        GrokPattern: GrokPattern,
        CustomPatterns: optionalKey(CustomPatterns),
      }).annotate({ identifier: "CreateGrokClassifierRequest" }),
  );

export type CreateGrokClassifierRequest = {
  readonly Classification: typeof Schema_String.Type;
  readonly Name: NameString;
  readonly GrokPattern: GrokPattern;
  readonly CustomPatterns?: CustomPatterns;
};

export const UpdateGrokClassifierRequest: Codec<UpdateGrokClassifierRequest> =
  /* @__PURE__ */ suspend(
    (): Codec<UpdateGrokClassifierRequest> =>
      Struct({
        Name: NameString,
        Classification: optionalKey(Schema_String),
        GrokPattern: optionalKey(GrokPattern),
        CustomPatterns: optionalKey(CustomPatterns),
      }).annotate({ identifier: "UpdateGrokClassifierRequest" }),
  );

export type UpdateGrokClassifierRequest = {
  readonly Name: NameString;
  readonly Classification?: typeof Schema_String.Type;
  readonly GrokPattern?: GrokPattern;
  readonly CustomPatterns?: CustomPatterns;
};

export const GrokClassifier: Codec<GrokClassifier> = /* @__PURE__ */ suspend(
  (): Codec<GrokClassifier> =>
    Struct({
      Name: NameString,
      Classification: Schema_String,
      CreationTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastUpdated: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Version: optionalKey(
        Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
      ),
      GrokPattern: GrokPattern,
      CustomPatterns: optionalKey(CustomPatterns),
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

export const CreateCsvClassifierRequest: Codec<CreateCsvClassifierRequest> =
  /* @__PURE__ */ suspend(
    (): Codec<CreateCsvClassifierRequest> =>
      Struct({
        Name: NameString,
        Delimiter: optionalKey(CsvColumnDelimiter),
        QuoteSymbol: optionalKey(CsvQuoteSymbol),
        ContainsHeader: optionalKey(CsvHeaderOption),
        Header: optionalKey(Schema_Array(NameString)),
        DisableValueTrimming: optionalKey(Schema_Boolean),
        AllowSingleColumn: optionalKey(Schema_Boolean),
        CustomDatatypeConfigured: optionalKey(Schema_Boolean),
        CustomDatatypes: optionalKey(Schema_Array(NameString)),
        Serde: optionalKey(CsvSerdeOption),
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

export const UpdateCsvClassifierRequest: Codec<UpdateCsvClassifierRequest> =
  /* @__PURE__ */ suspend(
    (): Codec<UpdateCsvClassifierRequest> =>
      Struct({
        Name: NameString,
        Delimiter: optionalKey(CsvColumnDelimiter),
        QuoteSymbol: optionalKey(CsvQuoteSymbol),
        ContainsHeader: optionalKey(CsvHeaderOption),
        Header: optionalKey(Schema_Array(NameString)),
        DisableValueTrimming: optionalKey(Schema_Boolean),
        AllowSingleColumn: optionalKey(Schema_Boolean),
        CustomDatatypeConfigured: optionalKey(Schema_Boolean),
        CustomDatatypes: optionalKey(Schema_Array(NameString)),
        Serde: optionalKey(CsvSerdeOption),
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

export const CsvClassifier: Codec<CsvClassifier> = /* @__PURE__ */ suspend(
  (): Codec<CsvClassifier> =>
    Struct({
      Name: NameString,
      CreationTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastUpdated: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Version: optionalKey(
        Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
      ),
      Delimiter: optionalKey(CsvColumnDelimiter),
      QuoteSymbol: optionalKey(CsvQuoteSymbol),
      ContainsHeader: optionalKey(CsvHeaderOption),
      Header: optionalKey(Schema_Array(NameString)),
      DisableValueTrimming: optionalKey(Schema_Boolean),
      AllowSingleColumn: optionalKey(Schema_Boolean),
      CustomDatatypeConfigured: optionalKey(Schema_Boolean),
      CustomDatatypes: optionalKey(Schema_Array(NameString)),
      Serde: optionalKey(CsvSerdeOption),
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

export const GetConnectionsFilter: Codec<GetConnectionsFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<GetConnectionsFilter> =>
      Struct({
        MatchCriteria: optionalKey(
          Schema_Array(NameString).check(isMinLength(0), isMaxLength(10)),
        ),
        ConnectionType: optionalKey(ConnectionType),
        ConnectionSchemaVersion: optionalKey(
          Schema_Number.annotate({ format: "int32" }).check(
            isInt(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(2).annotate({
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

export const SchemaChangePolicy: Codec<SchemaChangePolicy> =
  /* @__PURE__ */ suspend(
    (): Codec<SchemaChangePolicy> =>
      Struct({
        UpdateBehavior: optionalKey(UpdateBehavior),
        DeleteBehavior: optionalKey(DeleteBehavior),
      }).annotate({ identifier: "SchemaChangePolicy" }),
  );

export type SchemaChangePolicy = {
  readonly UpdateBehavior?: UpdateBehavior;
  readonly DeleteBehavior?: DeleteBehavior;
};

export const RecrawlPolicy: Codec<RecrawlPolicy> = /* @__PURE__ */ suspend(
  (): Codec<RecrawlPolicy> =>
    Struct({
      RecrawlBehavior: optionalKey(RecrawlBehavior),
    }).annotate({ identifier: "RecrawlPolicy" }),
);

export type RecrawlPolicy = {
  readonly RecrawlBehavior?: RecrawlBehavior;
};

export const LineageConfiguration: Codec<LineageConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<LineageConfiguration> =>
      Struct({
        CrawlerLineageSettings: optionalKey(CrawlerLineageSettings),
      }).annotate({ identifier: "LineageConfiguration" }),
  );

export type LineageConfiguration = {
  readonly CrawlerLineageSettings?: CrawlerLineageSettings;
};

export const LakeFormationConfiguration: Codec<LakeFormationConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<LakeFormationConfiguration> =>
      Struct({
        UseLakeFormationCredentials: optionalKey(Schema_Boolean),
        AccountId: optionalKey(AccountId),
      }).annotate({ identifier: "LakeFormationConfiguration" }),
  );

export type LakeFormationConfiguration = {
  readonly UseLakeFormationCredentials?: typeof Schema_Boolean.Type;
  readonly AccountId?: AccountId;
};

export const DataQualityConfigurationV2: Codec<DataQualityConfigurationV2> =
  /* @__PURE__ */ suspend(
    (): Codec<DataQualityConfigurationV2> =>
      Struct({
        ObservationsEnabled: optionalKey(ObservationConfiguration),
        ObservationMode: optionalKey(ObservationMode),
      }).annotate({ identifier: "DataQualityConfigurationV2" }),
  );

export type DataQualityConfigurationV2 = {
  readonly ObservationsEnabled?: ObservationConfiguration;
  readonly ObservationMode?: ObservationMode;
};

export const IntegrationConfig: Codec<IntegrationConfig> =
  /* @__PURE__ */ suspend(
    (): Codec<IntegrationConfig> =>
      Struct({
        RefreshInterval: optionalKey(String128),
        SourceProperties: optionalKey(IntegrationSourcePropertiesMap),
        ContinuousSync: optionalKey(Schema_Boolean),
        TargetNamespace: optionalKey(TargetNamespace),
      }).annotate({ identifier: "IntegrationConfig" }),
  );

export type IntegrationConfig = {
  readonly RefreshInterval?: String128;
  readonly SourceProperties?: IntegrationSourcePropertiesMap;
  readonly ContinuousSync?: typeof Schema_Boolean.Type;
  readonly TargetNamespace?: TargetNamespace;
};

export const SessionCommand: Codec<SessionCommand> = /* @__PURE__ */ suspend(
  (): Codec<SessionCommand> =>
    Struct({
      Name: optionalKey(NameString),
      PythonVersion: optionalKey(PythonVersionString),
    }).annotate({ identifier: "SessionCommand" }),
);

export type SessionCommand = {
  readonly Name?: NameString;
  readonly PythonVersion?: PythonVersionString;
};

export const JobCommand: Codec<JobCommand> = /* @__PURE__ */ suspend(
  (): Codec<JobCommand> =>
    Struct({
      Name: optionalKey(Schema_String),
      ScriptLocation: optionalKey(ScriptLocationString),
      PythonVersion: optionalKey(PythonVersionString),
      Runtime: optionalKey(RuntimeNameString),
    }).annotate({ identifier: "JobCommand" }),
);

export type JobCommand = {
  readonly Name?: typeof Schema_String.Type;
  readonly ScriptLocation?: ScriptLocationString;
  readonly PythonVersion?: PythonVersionString;
  readonly Runtime?: RuntimeNameString;
};

export const ConnectionsList: Codec<ConnectionsList> = /* @__PURE__ */ suspend(
  (): Codec<ConnectionsList> =>
    Struct({
      Connections: optionalKey(
        Schema_Array(ConnectionString).check(isMinLength(0), isMaxLength(1000)),
      ),
    }).annotate({ identifier: "ConnectionsList" }),
);

export type ConnectionsList = {
  readonly Connections?: ReadonlyArray<ConnectionString>;
};

export const CodeGenEdge: Codec<CodeGenEdge> = /* @__PURE__ */ suspend(
  (): Codec<CodeGenEdge> =>
    Struct({
      Source: CodeGenIdentifier,
      Target: CodeGenIdentifier,
      TargetParameter: optionalKey(Schema_String),
    }).annotate({ identifier: "CodeGenEdge" }),
);

export type CodeGenEdge = {
  readonly Source: CodeGenIdentifier;
  readonly Target: CodeGenIdentifier;
  readonly TargetParameter?: typeof Schema_String.Type;
};

export const CodeGenNode: Codec<CodeGenNode> = /* @__PURE__ */ suspend(
  (): Codec<CodeGenNode> =>
    Struct({
      Id: CodeGenIdentifier,
      NodeType: Schema_String,
      Args: Schema_Array(CodeGenNodeArg).check(isMinLength(0), isMaxLength(50)),
      LineNumber: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
      ),
    }).annotate({ identifier: "CodeGenNode" }),
);

export type CodeGenNode = {
  readonly Id: CodeGenIdentifier;
  readonly NodeType: typeof Schema_String.Type;
  readonly Args: ReadonlyArray<CodeGenNodeArg>;
  readonly LineNumber?: typeof Schema_Number.Type;
};

export const Location: Codec<Location> = /* @__PURE__ */ suspend(
  (): Codec<Location> =>
    Struct({
      Jdbc: optionalKey(
        Schema_Array(CodeGenNodeArg).check(isMinLength(0), isMaxLength(50)),
      ),
      S3: optionalKey(
        Schema_Array(CodeGenNodeArg).check(isMinLength(0), isMaxLength(50)),
      ),
      DynamoDB: optionalKey(
        Schema_Array(CodeGenNodeArg).check(isMinLength(0), isMaxLength(50)),
      ),
    }).annotate({ identifier: "Location" }),
);

export type Location = {
  readonly Jdbc?: ReadonlyArray<CodeGenNodeArg>;
  readonly S3?: ReadonlyArray<CodeGenNodeArg>;
  readonly DynamoDB?: ReadonlyArray<CodeGenNodeArg>;
};

export const OrchestrationArgumentsMap: Codec<OrchestrationArgumentsMap> =
  /* @__PURE__ */ suspend(
    (): Codec<OrchestrationArgumentsMap> =>
      Schema_Record(Schema_String, OrchestrationArgumentsValue).check(
        isMinProperties(0).annotate({
          expected: "a value with at least 0 entries",
        }),
        isMaxProperties(75).annotate({
          expected: "a value with at most 75 entries",
        }),
        isPropertyNames(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_6,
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

export const SchemaVersionErrorItem: Codec<SchemaVersionErrorItem> =
  /* @__PURE__ */ suspend(
    (): Codec<SchemaVersionErrorItem> =>
      Struct({
        VersionNumber: optionalKey(
          Schema_Number.annotate({ format: "int64" }).check(
            isInt(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(100000).annotate({
              expected: "a value less than or equal to 100000",
            }),
          ),
        ),
        ErrorDetails: optionalKey(ErrorDetails),
      }).annotate({ identifier: "SchemaVersionErrorItem" }),
  );

export type SchemaVersionErrorItem = {
  readonly VersionNumber?: typeof Schema_Number.Type;
  readonly ErrorDetails?: ErrorDetails;
};

export const Capabilities: Codec<Capabilities> = /* @__PURE__ */ suspend(
  (): Codec<Capabilities> =>
    Struct({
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

export const Field: Codec<Field> = /* @__PURE__ */ suspend(
  (): Codec<Field> =>
    Struct({
      FieldName: optionalKey(Schema_String),
      Label: optionalKey(Schema_String),
      Description: optionalKey(Schema_String),
      FieldType: optionalKey(FieldDataType),
      IsPrimaryKey: optionalKey(Schema_Boolean),
      IsNullable: optionalKey(Schema_Boolean),
      IsRetrievable: optionalKey(Schema_Boolean),
      IsFilterable: optionalKey(Schema_Boolean),
      IsPartitionable: optionalKey(Schema_Boolean),
      IsCreateable: optionalKey(Schema_Boolean),
      IsUpdateable: optionalKey(Schema_Boolean),
      IsUpsertable: optionalKey(Schema_Boolean),
      IsDefaultOnCreate: optionalKey(Schema_Boolean),
      SupportedValues: optionalKey(Schema_Array(Schema_String)),
      SupportedFilterOperators: optionalKey(Schema_Array(FieldFilterOperator)),
      ParentField: optionalKey(Schema_String),
      NativeDataType: optionalKey(Schema_String),
      CustomProperties: optionalKey(CustomProperties),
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

export const Entity: Codec<Entity> = /* @__PURE__ */ suspend(
  (): Codec<Entity> =>
    Struct({
      EntityName: optionalKey(Schema_String),
      Label: optionalKey(Schema_String),
      IsParentEntity: optionalKey(Schema_Boolean),
      Description: optionalKey(Schema_String),
      Category: optionalKey(Schema_String),
      CustomProperties: optionalKey(CustomProperties),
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

export const BlueprintRun: Codec<BlueprintRun> = /* @__PURE__ */ suspend(
  (): Codec<BlueprintRun> =>
    Struct({
      BlueprintName: optionalKey(OrchestrationNameString),
      RunId: optionalKey(IdString),
      WorkflowName: optionalKey(NameString),
      State: optionalKey(BlueprintRunState),
      StartedOn: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CompletedOn: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      ErrorMessage: optionalKey(Schema_String),
      RollbackErrorMessage: optionalKey(Schema_String),
      Parameters: optionalKey(BlueprintParameters),
      RoleArn: optionalKey(OrchestrationIAMRoleArn),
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

export const CatalogDiscoveryError: Codec<CatalogDiscoveryError> =
  /* @__PURE__ */ suspend(
    (): Codec<CatalogDiscoveryError> =>
      Struct({
        ErrorCode: optionalKey(CatalogDiscoveryErrorCode),
        ErrorMessage: optionalKey(CatalogDiscoveryErrorMessage),
      }).annotate({ identifier: "CatalogDiscoveryError" }),
  );

export type CatalogDiscoveryError = {
  readonly ErrorCode?: CatalogDiscoveryErrorCode;
  readonly ErrorMessage?: CatalogDiscoveryErrorMessage;
};

export const ColumnStatisticsTaskRun: Codec<ColumnStatisticsTaskRun> =
  /* @__PURE__ */ suspend(
    (): Codec<ColumnStatisticsTaskRun> =>
      Struct({
        CustomerId: optionalKey(AccountId),
        ColumnStatisticsTaskRunId: optionalKey(HashString),
        DatabaseName: optionalKey(Schema_String),
        TableName: optionalKey(Schema_String),
        ColumnNameList: optionalKey(Schema_Array(NameString)),
        CatalogID: optionalKey(CatalogIdString),
        Role: optionalKey(Schema_String),
        SampleSize: optionalKey(
          Schema_Number.annotate({ format: "double", default: 0 }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
        SecurityConfiguration: optionalKey(CrawlerSecurityConfiguration),
        NumberOfWorkers: optionalKey(
          Schema_Number.annotate({ format: "int32", default: 0 }).check(
            isInt(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
        WorkerType: optionalKey(NameString),
        ComputationType: optionalKey(ComputationType),
        Status: optionalKey(ColumnStatisticsState),
        CreationTime: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        LastUpdated: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        StartTime: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        EndTime: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        ErrorMessage: optionalKey(DescriptionString),
        DPUSeconds: optionalKey(
          Schema_Number.annotate({ format: "double", default: 0 }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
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

export const AssetsExport: Codec<AssetsExport> = /* @__PURE__ */ suspend(
  (): Codec<AssetsExport> =>
    Struct({
      S3TablesExport: optionalKey(ExportSetting),
    }).annotate({ identifier: "AssetsExport" }),
);

export type AssetsExport = {
  readonly S3TablesExport?: ExportSetting;
};

export const LineageExport: Codec<LineageExport> = /* @__PURE__ */ suspend(
  (): Codec<LineageExport> =>
    Struct({
      S3TablesExport: optionalKey(ExportSetting),
    }).annotate({ identifier: "LineageExport" }),
);

export type LineageExport = {
  readonly S3TablesExport?: ExportSetting;
};

export const DataQualityExport: Codec<DataQualityExport> =
  /* @__PURE__ */ suspend(
    (): Codec<DataQualityExport> =>
      Struct({
        S3TablesExport: optionalKey(ExportSetting),
      }).annotate({ identifier: "DataQualityExport" }),
  );

export type DataQualityExport = {
  readonly S3TablesExport?: ExportSetting;
};

export const ConnectionOptions: Codec<ConnectionOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<ConnectionOptions> =>
      Schema_Record(Schema_String, OptionValue).check(
        isMinProperties(0).annotate({
          expected: "a value with at least 0 entries",
        }),
        isMaxProperties(100).annotate({
          expected: "a value with at most 100 entries",
        }),
        isPropertyNames(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_27,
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

export const TaskRunFilterCriteria: Codec<TaskRunFilterCriteria> =
  /* @__PURE__ */ suspend(
    (): Codec<TaskRunFilterCriteria> =>
      Struct({
        TaskRunType: optionalKey(TaskType),
        Status: optionalKey(TaskStatusType),
        StartedBefore: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        StartedAfter: optionalKey(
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

export const TaskRunSortCriteria: Codec<TaskRunSortCriteria> =
  /* @__PURE__ */ suspend(
    (): Codec<TaskRunSortCriteria> =>
      Struct({
        Column: TaskRunSortColumnType,
        SortDirection: SortDirectionType,
      }).annotate({ identifier: "TaskRunSortCriteria" }),
  );

export type TaskRunSortCriteria = {
  readonly Column: TaskRunSortColumnType;
  readonly SortDirection: SortDirectionType;
};

export const SchemaColumn: Codec<SchemaColumn> = /* @__PURE__ */ suspend(
  (): Codec<SchemaColumn> =>
    Struct({
      Name: optionalKey(ColumnNameString),
      DataType: optionalKey(ColumnTypeString),
    }).annotate({ identifier: "SchemaColumn" }),
);

export type SchemaColumn = {
  readonly Name?: ColumnNameString;
  readonly DataType?: ColumnTypeString;
};

export const KeySchemaElement: Codec<KeySchemaElement> =
  /* @__PURE__ */ suspend(
    (): Codec<KeySchemaElement> =>
      Struct({
        Name: NameString,
        Type: ColumnTypeString,
      }).annotate({ identifier: "KeySchemaElement" }),
  );

export type KeySchemaElement = {
  readonly Name: NameString;
  readonly Type: ColumnTypeString;
};

export const TransformSortCriteria: Codec<TransformSortCriteria> =
  /* @__PURE__ */ suspend(
    (): Codec<TransformSortCriteria> =>
      Struct({
        Column: TransformSortColumnType,
        SortDirection: SortDirectionType,
      }).annotate({ identifier: "TransformSortCriteria" }),
  );

export type TransformSortCriteria = {
  readonly Column: TransformSortColumnType;
  readonly SortDirection: SortDirectionType;
};

export const MaterializedViewRefreshTaskRun: Codec<MaterializedViewRefreshTaskRun> =
  /* @__PURE__ */ suspend(
    (): Codec<MaterializedViewRefreshTaskRun> =>
      Struct({
        CustomerId: optionalKey(AccountId),
        MaterializedViewRefreshTaskRunId: optionalKey(UUIDv4),
        DatabaseName: optionalKey(Schema_String),
        TableName: optionalKey(Schema_String),
        CatalogId: optionalKey(CatalogIdString),
        Role: optionalKey(Schema_String),
        Status: optionalKey(MaterializedViewRefreshState),
        CreationTime: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        LastUpdated: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        StartTime: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        EndTime: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        ErrorMessage: optionalKey(DescriptionString),
        DPUSeconds: optionalKey(
          Schema_Number.annotate({ format: "double", default: 0 }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        RefreshType: optionalKey(MaterializedViewRefreshType),
        ProcessedBytes: optionalKey(
          Schema_Number.annotate({ format: "int64" }).check(
            isInt(),
            isGreaterThanOrEqualTo(0).annotate({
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

export const SessionEndpoint: Codec<SessionEndpoint> = /* @__PURE__ */ suspend(
  (): Codec<SessionEndpoint> =>
    Struct({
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

export const SystemTablesConfigurationMap: Codec<SystemTablesConfigurationMap> =
  /* @__PURE__ */ suspend(
    (): Codec<SystemTablesConfigurationMap> =>
      Schema_Record(Schema_String, ConfigurationValue).check(
        isMinProperties(0).annotate({
          expected: "a value with at least 0 entries",
        }),
        isMaxProperties(100).annotate({
          expected: "a value with at most 100 entries",
        }),
        isPropertyNames(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ).annotate({
          identifier: "SystemTablesConfigurationMap",
          expected: "an object with property names matching the schema",
        }),
      ),
  );

export type SystemTablesConfigurationMap = Readonly<
  Record<typeof Schema_String.Type, ConfigurationValue>
>;

export const SupportedDialect: Codec<SupportedDialect> =
  /* @__PURE__ */ suspend(
    (): Codec<SupportedDialect> =>
      Struct({
        Dialect: optionalKey(ViewDialect),
        DialectVersion: optionalKey(ViewDialectVersionString),
      }).annotate({ identifier: "SupportedDialect" }),
  );

export type SupportedDialect = {
  readonly Dialect?: ViewDialect;
  readonly DialectVersion?: ViewDialectVersionString;
};

export const ViewRepresentationInput: Codec<ViewRepresentationInput> =
  /* @__PURE__ */ suspend(
    (): Codec<ViewRepresentationInput> =>
      Struct({
        Dialect: optionalKey(ViewDialect),
        DialectVersion: optionalKey(ViewDialectVersionString),
        ViewOriginalText: optionalKey(ViewTextString),
        ValidationConnection: optionalKey(NameString),
        ViewExpandedText: optionalKey(ViewTextString),
      }).annotate({ identifier: "ViewRepresentationInput" }),
  );

export type ViewRepresentationInput = {
  readonly Dialect?: ViewDialect;
  readonly DialectVersion?: ViewDialectVersionString;
  readonly ViewOriginalText?: ViewTextString;
  readonly ValidationConnection?: NameString;
  readonly ViewExpandedText?: ViewTextString;
};

export const ViewRepresentation: Codec<ViewRepresentation> =
  /* @__PURE__ */ suspend(
    (): Codec<ViewRepresentation> =>
      Struct({
        Dialect: optionalKey(ViewDialect),
        DialectVersion: optionalKey(ViewDialectVersionString),
        ViewOriginalText: optionalKey(ViewTextString),
        ViewExpandedText: optionalKey(ViewTextString),
        ValidationConnection: optionalKey(NameString),
        IsStale: optionalKey(Schema_Boolean),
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

export const ConnectionTypeVariant: Codec<ConnectionTypeVariant> =
  /* @__PURE__ */ suspend(
    (): Codec<ConnectionTypeVariant> =>
      Struct({
        ConnectionTypeVariantName: optionalKey(DisplayName),
        DisplayName: optionalKey(DisplayName),
        Description: optionalKey(Description),
        LogoUrl: optionalKey(Schema_String),
      }).annotate({ identifier: "ConnectionTypeVariant" }),
  );

export type ConnectionTypeVariant = {
  readonly ConnectionTypeVariantName?: DisplayName;
  readonly DisplayName?: DisplayName;
  readonly Description?: Description;
  readonly LogoUrl?: typeof Schema_String.Type;
};

export const CrawlsFilter: Codec<CrawlsFilter> = /* @__PURE__ */ suspend(
  (): Codec<CrawlsFilter> =>
    Struct({
      FieldName: optionalKey(FieldName),
      FilterOperator: optionalKey(FilterOperator),
      FieldValue: optionalKey(Schema_String),
    }).annotate({ identifier: "CrawlsFilter" }),
);

export type CrawlsFilter = {
  readonly FieldName?: FieldName;
  readonly FilterOperator?: FilterOperator;
  readonly FieldValue?: typeof Schema_String.Type;
};

export const CrawlerHistory: Codec<CrawlerHistory> = /* @__PURE__ */ suspend(
  (): Codec<CrawlerHistory> =>
    Struct({
      CrawlId: optionalKey(Schema_String),
      State: optionalKey(CrawlerHistoryState),
      StartTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      EndTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Summary: optionalKey(CrawlerHistorySummary),
      ErrorMessage: optionalKey(DescriptionString),
      LogGroup: optionalKey(LogGroup),
      LogStream: optionalKey(LogStream),
      MessagePrefix: optionalKey(MessagePrefix),
      DPUHour: optionalKey(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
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
  readonly Summary?: CrawlerHistorySummary;
  readonly ErrorMessage?: DescriptionString;
  readonly LogGroup?: LogGroup;
  readonly LogStream?: LogStream;
  readonly MessagePrefix?: MessagePrefix;
  readonly DPUHour?: typeof Schema_Number.Type;
};

export const IcebergCompactionConfiguration: Codec<IcebergCompactionConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<IcebergCompactionConfiguration> =>
      Struct({
        strategy: optionalKey(CompactionStrategy),
        minInputFiles: optionalKey(
          Schema_Number.annotate({ format: "int32" }).check(isInt()),
        ),
        deleteFileThreshold: optionalKey(
          Schema_Number.annotate({ format: "int32" }).check(isInt()),
        ),
      }).annotate({ identifier: "IcebergCompactionConfiguration" }),
  );

export type IcebergCompactionConfiguration = {
  readonly strategy?: CompactionStrategy;
  readonly minInputFiles?: typeof Schema_Number.Type;
  readonly deleteFileThreshold?: typeof Schema_Number.Type;
};

export const SearchSort: Codec<SearchSort> = /* @__PURE__ */ suspend(
  (): Codec<SearchSort> =>
    Struct({
      Attribute: SearchAttribute,
      Order: optionalKey(SearchSortOrder),
    }).annotate({ identifier: "SearchSort" }),
);

export type SearchSort = {
  readonly Attribute: SearchAttribute;
  readonly Order?: SearchSortOrder;
};

export const PropertyPredicate: Codec<PropertyPredicate> =
  /* @__PURE__ */ suspend(
    (): Codec<PropertyPredicate> =>
      Struct({
        Key: optionalKey(ValueString),
        Value: optionalKey(ValueString),
        Comparator: optionalKey(Comparator),
      }).annotate({ identifier: "PropertyPredicate" }),
  );

export type PropertyPredicate = {
  readonly Key?: ValueString;
  readonly Value?: ValueString;
  readonly Comparator?: Comparator;
};

export const SortCriterion: Codec<SortCriterion> = /* @__PURE__ */ suspend(
  (): Codec<SortCriterion> =>
    Struct({
      FieldName: optionalKey(ValueString),
      Sort: optionalKey(Sort),
    }).annotate({ identifier: "SortCriterion" }),
);

export type SortCriterion = {
  readonly FieldName?: ValueString;
  readonly Sort?: Sort;
};

export const ParametersMap: Codec<ParametersMap> = /* @__PURE__ */ suspend(
  (): Codec<ParametersMap> =>
    Schema_Record(Schema_String, ParametersMapValue).check(
      isPropertyNames(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_4,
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

export const Schedule: Codec<Schedule> = /* @__PURE__ */ suspend(
  (): Codec<Schedule> =>
    Struct({
      ScheduleExpression: optionalKey(Schema_String),
      State: optionalKey(ScheduleState),
    }).annotate({ identifier: "Schedule" }),
);

export type Schedule = {
  readonly ScheduleExpression?: typeof Schema_String.Type;
  readonly State?: ScheduleState;
};

export const LastCrawlInfo: Codec<LastCrawlInfo> = /* @__PURE__ */ suspend(
  (): Codec<LastCrawlInfo> =>
    Struct({
      Status: optionalKey(LastCrawlStatus),
      ErrorMessage: optionalKey(DescriptionString),
      LogGroup: optionalKey(LogGroup),
      LogStream: optionalKey(LogStream),
      MessagePrefix: optionalKey(MessagePrefix),
      StartTime: optionalKey(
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

export const AutoUpgradeMetadata: Codec<AutoUpgradeMetadata> =
  /* @__PURE__ */ suspend(
    (): Codec<AutoUpgradeMetadata> =>
      Struct({
        TargetVersion: optionalKey(GlueVersionString),
        SourceVersion: optionalKey(GlueVersionString),
        Status: optionalKey(AutoUpgradeStatus),
        AnalysisId: optionalKey(IdString),
      }).annotate({ identifier: "AutoUpgradeMetadata" }),
  );

export type AutoUpgradeMetadata = {
  readonly TargetVersion?: GlueVersionString;
  readonly SourceVersion?: GlueVersionString;
  readonly Status?: AutoUpgradeStatus;
  readonly AnalysisId?: IdString;
};

export const AdditionalContextMap: Codec<AdditionalContextMap> =
  /* @__PURE__ */ suspend(
    (): Codec<AdditionalContextMap> =>
      Schema_Record(Schema_String, ContextValue).check(
        isPropertyNames(
          Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        ).annotate({
          identifier: "AdditionalContextMap",
          expected: "an object with property names matching the schema",
        }),
      ),
  );

export type AdditionalContextMap = Readonly<
  Record<typeof Schema_String.Type, ContextValue>
>;

export const FederatedDatabase: Codec<FederatedDatabase> =
  /* @__PURE__ */ suspend(
    (): Codec<FederatedDatabase> =>
      Struct({
        Identifier: optionalKey(FederationIdentifier),
        ConnectionName: optionalKey(NameString),
        ConnectionType: optionalKey(NameString),
      }).annotate({ identifier: "FederatedDatabase" }),
  );

export type FederatedDatabase = {
  readonly Identifier?: FederationIdentifier;
  readonly ConnectionName?: NameString;
  readonly ConnectionType?: NameString;
};

export const FederatedTable: Codec<FederatedTable> = /* @__PURE__ */ suspend(
  (): Codec<FederatedTable> =>
    Struct({
      Identifier: optionalKey(FederationIdentifier),
      DatabaseIdentifier: optionalKey(FederationIdentifier),
      ConnectionName: optionalKey(NameString),
      ConnectionType: optionalKey(NameString),
    }).annotate({ identifier: "FederatedTable" }),
);

export type FederatedTable = {
  readonly Identifier?: FederationIdentifier;
  readonly DatabaseIdentifier?: FederationIdentifier;
  readonly ConnectionName?: NameString;
  readonly ConnectionType?: NameString;
};

export const PropertyMap: Codec<PropertyMap> = /* @__PURE__ */ suspend(
  (): Codec<PropertyMap> =>
    Schema_Record(Schema_String, PropertyValue).check(
      isPropertyNames(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ).annotate({
        identifier: "PropertyMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type PropertyMap = Readonly<
  Record<typeof Schema_String.Type, PropertyValue>
>;

export const JdbcTarget: Codec<JdbcTarget> = /* @__PURE__ */ suspend(
  (): Codec<JdbcTarget> =>
    Struct({
      ConnectionName: optionalKey(Schema_String),
      Path: optionalKey(Schema_String),
      Exclusions: optionalKey(Schema_Array(Schema_String)),
      EnableAdditionalMetadata: optionalKey(Schema_Array(JdbcMetadataEntry)),
    }).annotate({ identifier: "JdbcTarget" }),
);

export type JdbcTarget = {
  readonly ConnectionName?: typeof Schema_String.Type;
  readonly Path?: typeof Schema_String.Type;
  readonly Exclusions?: ReadonlyArray<typeof Schema_String.Type>;
  readonly EnableAdditionalMetadata?: ReadonlyArray<JdbcMetadataEntry>;
};

export const MLUserDataEncryption: Codec<MLUserDataEncryption> =
  /* @__PURE__ */ suspend(
    (): Codec<MLUserDataEncryption> =>
      Struct({
        MlUserDataEncryptionMode: MLUserDataEncryptionModeString,
        KmsKeyId: optionalKey(NameString),
      }).annotate({ identifier: "MLUserDataEncryption" }),
  );

export type MLUserDataEncryption = {
  readonly MlUserDataEncryptionMode: MLUserDataEncryptionModeString;
  readonly KmsKeyId?: NameString;
};

export const S3Encryption: Codec<S3Encryption> = /* @__PURE__ */ suspend(
  (): Codec<S3Encryption> =>
    Struct({
      S3EncryptionMode: optionalKey(S3EncryptionMode),
      KmsKeyArn: optionalKey(KmsKeyArn),
    }).annotate({ identifier: "S3Encryption" }),
);

export type S3Encryption = {
  readonly S3EncryptionMode?: S3EncryptionMode;
  readonly KmsKeyArn?: KmsKeyArn;
};

export const CloudWatchEncryption: Codec<CloudWatchEncryption> =
  /* @__PURE__ */ suspend(
    (): Codec<CloudWatchEncryption> =>
      Struct({
        CloudWatchEncryptionMode: optionalKey(CloudWatchEncryptionMode),
        KmsKeyArn: optionalKey(KmsKeyArn),
      }).annotate({ identifier: "CloudWatchEncryption" }),
  );

export type CloudWatchEncryption = {
  readonly CloudWatchEncryptionMode?: CloudWatchEncryptionMode;
  readonly KmsKeyArn?: KmsKeyArn;
};

export const JobBookmarksEncryption: Codec<JobBookmarksEncryption> =
  /* @__PURE__ */ suspend(
    (): Codec<JobBookmarksEncryption> =>
      Struct({
        JobBookmarksEncryptionMode: optionalKey(JobBookmarksEncryptionMode),
        KmsKeyArn: optionalKey(KmsKeyArn),
      }).annotate({ identifier: "JobBookmarksEncryption" }),
  );

export type JobBookmarksEncryption = {
  readonly JobBookmarksEncryptionMode?: JobBookmarksEncryptionMode;
  readonly KmsKeyArn?: KmsKeyArn;
};

export const DataQualityEncryption: Codec<DataQualityEncryption> =
  /* @__PURE__ */ suspend(
    (): Codec<DataQualityEncryption> =>
      Struct({
        DataQualityEncryptionMode: optionalKey(DataQualityEncryptionMode),
        KmsKeyArn: optionalKey(KmsKeyArn),
      }).annotate({ identifier: "DataQualityEncryption" }),
  );

export type DataQualityEncryption = {
  readonly DataQualityEncryptionMode?: DataQualityEncryptionMode;
  readonly KmsKeyArn?: KmsKeyArn;
};

export const IcebergStructField: Codec<IcebergStructField> =
  /* @__PURE__ */ suspend(
    (): Codec<IcebergStructField> =>
      Struct({
        Id: Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
        ),
        Name: ColumnNameString,
        Type: Json.annotate({ expected: "JSON value" }),
        Required: Schema_Boolean.annotate({ default: false }),
        Doc: optionalKey(CommentString),
        InitialDefault: optionalKey(Json.annotate({ expected: "JSON value" })),
        WriteDefault: optionalKey(Json.annotate({ expected: "JSON value" })),
      }).annotate({ identifier: "IcebergStructField" }),
  );

export type IcebergStructField = {
  readonly Id: typeof Schema_Number.Type;
  readonly Name: ColumnNameString;
  readonly Type: typeof Json.Type;
  readonly Required: typeof Schema_Boolean.Type;
  readonly Doc?: CommentString;
  readonly InitialDefault?: typeof Json.Type;
  readonly WriteDefault?: typeof Json.Type;
};

export const TableOptimizerVpcConfiguration: Codec<TableOptimizerVpcConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<TableOptimizerVpcConfiguration> =>
      Schema_Union(
        [
          Struct({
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

export const RetentionConfiguration: Codec<RetentionConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<RetentionConfiguration> =>
      Struct({
        icebergConfiguration: optionalKey(IcebergRetentionConfiguration),
      }).annotate({ identifier: "RetentionConfiguration" }),
  );

export type RetentionConfiguration = {
  readonly icebergConfiguration?: IcebergRetentionConfiguration;
};

export const OrphanFileDeletionConfiguration: Codec<OrphanFileDeletionConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<OrphanFileDeletionConfiguration> =>
      Struct({
        icebergConfiguration: optionalKey(
          IcebergOrphanFileDeletionConfiguration,
        ),
      }).annotate({ identifier: "OrphanFileDeletionConfiguration" }),
  );

export type OrphanFileDeletionConfiguration = {
  readonly icebergConfiguration?: IcebergOrphanFileDeletionConfiguration;
};

export const Condition: Codec<Condition> = /* @__PURE__ */ suspend(
  (): Codec<Condition> =>
    Struct({
      LogicalOperator: optionalKey(LogicalOperator),
      JobName: optionalKey(NameString),
      State: optionalKey(JobRunState),
      CrawlerName: optionalKey(NameString),
      CrawlState: optionalKey(CrawlState),
    }).annotate({ identifier: "Condition" }),
);

export type Condition = {
  readonly LogicalOperator?: LogicalOperator;
  readonly JobName?: NameString;
  readonly State?: JobRunState;
  readonly CrawlerName?: NameString;
  readonly CrawlState?: CrawlState;
};

export const Crawl: Codec<Crawl> = /* @__PURE__ */ suspend(
  (): Codec<Crawl> =>
    Struct({
      State: optionalKey(CrawlState),
      StartedOn: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CompletedOn: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      ErrorMessage: optionalKey(DescriptionString),
      LogGroup: optionalKey(LogGroup),
      LogStream: optionalKey(LogStream),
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

export const ResourceUri: Codec<ResourceUri> = /* @__PURE__ */ suspend(
  (): Codec<ResourceUri> =>
    Struct({
      ResourceType: optionalKey(ResourceType),
      Uri: optionalKey(URI),
      LastModified: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "ResourceUri" }),
);

export type ResourceUri = {
  readonly ResourceType?: ResourceType;
  readonly Uri?: URI;
  readonly LastModified?: typeof Schema_Number.Type;
};

export const PropertyNameOverrides: Codec<PropertyNameOverrides> =
  /* @__PURE__ */ suspend(
    (): Codec<PropertyNameOverrides> =>
      Schema_Record(Schema_String, PropertyName).check(
        isPropertyNames(
          Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        ).annotate({
          identifier: "PropertyNameOverrides",
          expected: "an object with property names matching the schema",
        }),
      ),
  );

export type PropertyNameOverrides = Readonly<
  Record<typeof Schema_String.Type, PropertyName>
>;

export const IterableFormEntry: Codec<IterableFormEntry> =
  /* @__PURE__ */ suspend(
    (): Codec<IterableFormEntry> =>
      Struct({
        FormTypeId: optionalKey(IterableFormTypeId),
      }).annotate({ identifier: "IterableFormEntry" }),
  );

export type IterableFormEntry = {
  readonly FormTypeId?: IterableFormTypeId;
};

export const ExecutionAttempt: Codec<ExecutionAttempt> =
  /* @__PURE__ */ suspend(
    (): Codec<ExecutionAttempt> =>
      Struct({
        Status: optionalKey(ExecutionStatus),
        ColumnStatisticsTaskRunId: optionalKey(HashString),
        ExecutionTimestamp: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        ErrorMessage: optionalKey(DescriptionString),
      }).annotate({ identifier: "ExecutionAttempt" }),
  );

export type ExecutionAttempt = {
  readonly Status?: ExecutionStatus;
  readonly ColumnStatisticsTaskRunId?: HashString;
  readonly ExecutionTimestamp?: typeof Schema_Number.Type;
  readonly ErrorMessage?: DescriptionString;
};

export const EncryptionAtRest: Codec<EncryptionAtRest> =
  /* @__PURE__ */ suspend(
    (): Codec<EncryptionAtRest> =>
      Struct({
        CatalogEncryptionMode: CatalogEncryptionMode,
        SseAwsKmsKeyId: optionalKey(NameString),
        CatalogEncryptionServiceRole: optionalKey(IAMRoleArn),
      }).annotate({ identifier: "EncryptionAtRest" }),
  );

export type EncryptionAtRest = {
  readonly CatalogEncryptionMode: CatalogEncryptionMode;
  readonly SseAwsKmsKeyId?: NameString;
  readonly CatalogEncryptionServiceRole?: IAMRoleArn;
};

export const DataLakeAccessProperties: Codec<DataLakeAccessProperties> =
  /* @__PURE__ */ suspend(
    (): Codec<DataLakeAccessProperties> =>
      Struct({
        DataLakeAccess: optionalKey(
          Schema_Boolean.annotate({ default: false }),
        ),
        DataTransferRole: optionalKey(IAMRoleArn),
        KmsKey: optionalKey(Schema_String),
        CatalogType: optionalKey(NameString),
      }).annotate({ identifier: "DataLakeAccessProperties" }),
  );

export type DataLakeAccessProperties = {
  readonly DataLakeAccess?: typeof Schema_Boolean.Type;
  readonly DataTransferRole?: IAMRoleArn;
  readonly KmsKey?: typeof Schema_String.Type;
  readonly CatalogType?: NameString;
};

export const DataLakeAccessPropertiesOutput: Codec<DataLakeAccessPropertiesOutput> =
  /* @__PURE__ */ suspend(
    (): Codec<DataLakeAccessPropertiesOutput> =>
      Struct({
        DataLakeAccess: optionalKey(
          Schema_Boolean.annotate({ default: false }),
        ),
        DataTransferRole: optionalKey(IAMRoleArn),
        KmsKey: optionalKey(Schema_String),
        ManagedWorkgroupName: optionalKey(NameString),
        ManagedWorkgroupStatus: optionalKey(NameString),
        RedshiftDatabaseName: optionalKey(NameString),
        StatusMessage: optionalKey(NameString),
        CatalogType: optionalKey(NameString),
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

export const ExportEncryptionConfiguration: Codec<ExportEncryptionConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<ExportEncryptionConfiguration> =>
      Struct({
        SseAlgorithm: optionalKey(Schema_String),
        KmsKeyArn: optionalKey(KmsKeyArnString),
      }).annotate({ identifier: "ExportEncryptionConfiguration" }),
  );

export type ExportEncryptionConfiguration = {
  readonly SseAlgorithm?: typeof Schema_String.Type;
  readonly KmsKeyArn?: KmsKeyArnString;
};

export const S3TablesExportState: Codec<S3TablesExportState> =
  /* @__PURE__ */ suspend(
    (): Codec<S3TablesExportState> =>
      Struct({
        Status: optionalKey(ExportStatus),
      }).annotate({ identifier: "S3TablesExportState" }),
  );

export type S3TablesExportState = {
  readonly Status?: ExportStatus;
};

export const MetricBasedObservation: Codec<MetricBasedObservation> =
  /* @__PURE__ */ suspend(
    (): Codec<MetricBasedObservation> =>
      Struct({
        MetricName: optionalKey(NameString),
        StatisticId: optionalKey(HashString),
        MetricValues: optionalKey(DataQualityMetricValues),
        NewRules: optionalKey(Schema_Array(NameString)),
      }).annotate({ identifier: "MetricBasedObservation" }),
  );

export type MetricBasedObservation = {
  readonly MetricName?: NameString;
  readonly StatisticId?: HashString;
  readonly MetricValues?: DataQualityMetricValues;
  readonly NewRules?: ReadonlyArray<NameString>;
};

export const StatementOutput: Codec<StatementOutput> = /* @__PURE__ */ suspend(
  (): Codec<StatementOutput> =>
    Struct({
      Data: optionalKey(StatementOutputData),
      ExecutionCount: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
      ),
      Status: optionalKey(StatementState),
      ErrorName: optionalKey(Schema_String),
      ErrorValue: optionalKey(Schema_String),
      Traceback: optionalKey(Schema_Array(Schema_String)),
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

export const CompactionMetrics: Codec<CompactionMetrics> =
  /* @__PURE__ */ suspend(
    (): Codec<CompactionMetrics> =>
      Struct({
        IcebergMetrics: optionalKey(IcebergCompactionMetrics),
      }).annotate({ identifier: "CompactionMetrics" }),
  );

export type CompactionMetrics = {
  readonly IcebergMetrics?: IcebergCompactionMetrics;
};

export const RetentionMetrics: Codec<RetentionMetrics> =
  /* @__PURE__ */ suspend(
    (): Codec<RetentionMetrics> =>
      Struct({
        IcebergMetrics: optionalKey(IcebergRetentionMetrics),
      }).annotate({ identifier: "RetentionMetrics" }),
  );

export type RetentionMetrics = {
  readonly IcebergMetrics?: IcebergRetentionMetrics;
};

export const OrphanFileDeletionMetrics: Codec<OrphanFileDeletionMetrics> =
  /* @__PURE__ */ suspend(
    (): Codec<OrphanFileDeletionMetrics> =>
      Struct({
        IcebergMetrics: optionalKey(IcebergOrphanFileDeletionMetrics),
      }).annotate({ identifier: "OrphanFileDeletionMetrics" }),
  );

export type OrphanFileDeletionMetrics = {
  readonly IcebergMetrics?: IcebergOrphanFileDeletionMetrics;
};

export const ConnectorProperty: Codec<ConnectorProperty> =
  /* @__PURE__ */ suspend(
    (): Codec<ConnectorProperty> =>
      Struct({
        Name: PropertyName,
        KeyOverride: optionalKey(ConnectorPropertyKey),
        Required: Schema_Boolean,
        DefaultValue: optionalKey(Schema_String),
        AllowedValues: optionalKey(Schema_Array(Schema_String)),
        PropertyLocation: optionalKey(PropertyLocation),
        PropertyType: PropertyType,
        Format: optionalKey(Schema_String),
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

export const SkewedInfo: Codec<SkewedInfo> = /* @__PURE__ */ suspend(
  (): Codec<SkewedInfo> =>
    Struct({
      SkewedColumnNames: optionalKey(Schema_Array(NameString)),
      SkewedColumnValues: optionalKey(Schema_Array(Schema_String)),
      SkewedColumnValueLocationMaps: optionalKey(LocationMap),
    }).annotate({ identifier: "SkewedInfo" }),
);

export type SkewedInfo = {
  readonly SkewedColumnNames?: ReadonlyArray<NameString>;
  readonly SkewedColumnValues?: ReadonlyArray<typeof Schema_String.Type>;
  readonly SkewedColumnValueLocationMaps?: LocationMap;
};

export const DataLakePrincipal: Codec<DataLakePrincipal> =
  /* @__PURE__ */ suspend(
    (): Codec<DataLakePrincipal> =>
      Struct({
        DataLakePrincipalIdentifier: optionalKey(DataLakePrincipalString),
      }).annotate({ identifier: "DataLakePrincipal" }),
  );

export type DataLakePrincipal = {
  readonly DataLakePrincipalIdentifier?: DataLakePrincipalString;
};

export const CredentialBrokerProperties: Codec<CredentialBrokerProperties> =
  /* @__PURE__ */ suspend(
    (): Codec<CredentialBrokerProperties> =>
      Struct({
        CredentialProviderArn: optionalKey(CredentialProviderArn),
        OAuth2GrantType: optionalKey(OAuth2GrantType),
        Scopes: optionalKey(
          Schema_Array(ScopeValue).check(isMinLength(1), isMaxLength(20)),
        ),
      }).annotate({ identifier: "CredentialBrokerProperties" }),
  );

export type CredentialBrokerProperties = {
  readonly CredentialProviderArn?: CredentialProviderArn;
  readonly OAuth2GrantType?: OAuth2GrantType;
  readonly Scopes?: ReadonlyArray<ScopeValue>;
};

export const BasicAuthenticationCredentials: Codec<BasicAuthenticationCredentials> =
  /* @__PURE__ */ suspend(
    (): Codec<BasicAuthenticationCredentials> =>
      Struct({
        Username: optionalKey(Username),
        Password: optionalKey(Password),
      }).annotate({ identifier: "BasicAuthenticationCredentials" }),
  );

export type BasicAuthenticationCredentials = {
  readonly Username?: Username;
  readonly Password?: Password;
};

export const CredentialMap: Codec<CredentialMap> = /* @__PURE__ */ suspend(
  (): Codec<CredentialMap> =>
    Schema_Record(Schema_String, CredentialValue)
      .annotate({ format: "password" })
      .check(
        isPropertyNames(
          Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        ).annotate({
          identifier: "CredentialMap",
          expected: "an object with property names matching the schema",
        }),
      ),
);

export type CredentialMap = Readonly<
  Record<typeof Schema_String.Type, CredentialValue>
>;

export const RedshiftSource: Codec<RedshiftSource> = /* @__PURE__ */ suspend(
  (): Codec<RedshiftSource> =>
    Struct({
      Name: NodeName,
      Database: EnclosedInStringProperty,
      Table: EnclosedInStringProperty,
      RedshiftTmpDir: optionalKey(EnclosedInStringProperty),
      TmpDirIAMRole: optionalKey(EnclosedInStringProperty),
    }).annotate({ identifier: "RedshiftSource" }),
);

export type RedshiftSource = {
  readonly Name: NodeName;
  readonly Database: EnclosedInStringProperty;
  readonly Table: EnclosedInStringProperty;
  readonly RedshiftTmpDir?: EnclosedInStringProperty;
  readonly TmpDirIAMRole?: EnclosedInStringProperty;
};

export const RelationalCatalogSource: Codec<RelationalCatalogSource> =
  /* @__PURE__ */ suspend(
    (): Codec<RelationalCatalogSource> =>
      Struct({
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

export const MicrosoftSQLServerCatalogSource: Codec<MicrosoftSQLServerCatalogSource> =
  /* @__PURE__ */ suspend(
    (): Codec<MicrosoftSQLServerCatalogSource> =>
      Struct({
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

export const MySQLCatalogSource: Codec<MySQLCatalogSource> =
  /* @__PURE__ */ suspend(
    (): Codec<MySQLCatalogSource> =>
      Struct({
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

export const OracleSQLCatalogSource: Codec<OracleSQLCatalogSource> =
  /* @__PURE__ */ suspend(
    (): Codec<OracleSQLCatalogSource> =>
      Struct({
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

export const PostgreSQLCatalogSource: Codec<PostgreSQLCatalogSource> =
  /* @__PURE__ */ suspend(
    (): Codec<PostgreSQLCatalogSource> =>
      Struct({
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

export const AdditionalOptions: Codec<AdditionalOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<AdditionalOptions> =>
      Schema_Record(Schema_String, EnclosedInStringProperty).check(
        isPropertyNames(Schema_String.check(schemaPattern_53)).annotate({
          identifier: "AdditionalOptions",
          expected: "an object with property names matching the schema",
        }),
      ),
  );

export type AdditionalOptions = Readonly<
  Record<typeof Schema_String.Type, EnclosedInStringProperty>
>;

export const S3DirectSourceAdditionalOptions: Codec<S3DirectSourceAdditionalOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<S3DirectSourceAdditionalOptions> =>
      Struct({
        BoundedSize: optionalKey(
          Schema_Number.annotate({ format: "int64" }).check(isInt()),
        ),
        BoundedFiles: optionalKey(
          Schema_Number.annotate({ format: "int64" }).check(isInt()),
        ),
        EnableSamplePath: optionalKey(Schema_Boolean),
        SamplePath: optionalKey(EnclosedInStringProperty),
      }).annotate({ identifier: "S3DirectSourceAdditionalOptions" }),
  );

export type S3DirectSourceAdditionalOptions = {
  readonly BoundedSize?: typeof Schema_Number.Type;
  readonly BoundedFiles?: typeof Schema_Number.Type;
  readonly EnableSamplePath?: typeof Schema_Boolean.Type;
  readonly SamplePath?: EnclosedInStringProperty;
};

export const DDBELTCatalogAdditionalOptions: Codec<DDBELTCatalogAdditionalOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<DDBELTCatalogAdditionalOptions> =>
      Struct({
        DynamodbExport: optionalKey(EnclosedInStringProperty),
        DynamodbUnnestDDBJson: optionalKey(
          Schema_Boolean.annotate({ default: false }),
        ),
      }).annotate({ identifier: "DDBELTCatalogAdditionalOptions" }),
  );

export type DDBELTCatalogAdditionalOptions = {
  readonly DynamodbExport?: EnclosedInStringProperty;
  readonly DynamodbUnnestDDBJson?: typeof Schema_Boolean.Type;
};

export const UpsertRedshiftTargetOptions: Codec<UpsertRedshiftTargetOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<UpsertRedshiftTargetOptions> =>
      Struct({
        TableLocation: optionalKey(EnclosedInStringProperty),
        ConnectionName: optionalKey(EnclosedInStringProperty),
        UpsertKeys: optionalKey(Schema_Array(EnclosedInStringProperty)),
      }).annotate({ identifier: "UpsertRedshiftTargetOptions" }),
  );

export type UpsertRedshiftTargetOptions = {
  readonly TableLocation?: EnclosedInStringProperty;
  readonly ConnectionName?: EnclosedInStringProperty;
  readonly UpsertKeys?: ReadonlyArray<EnclosedInStringProperty>;
};

export const AutoDataQuality: Codec<AutoDataQuality> = /* @__PURE__ */ suspend(
  (): Codec<AutoDataQuality> =>
    Struct({
      IsEnabled: optionalKey(Schema_Boolean.annotate({ default: false })),
      EvaluationContext: optionalKey(EnclosedInStringProperty),
    }).annotate({ identifier: "AutoDataQuality" }),
);

export type AutoDataQuality = {
  readonly IsEnabled?: typeof Schema_Boolean.Type;
  readonly EvaluationContext?: EnclosedInStringProperty;
};

export const Mapping: Codec<Mapping> = /* @__PURE__ */ suspend(
  (): Codec<Mapping> =>
    Struct({
      ToKey: optionalKey(EnclosedInStringProperty),
      FromPath: optionalKey(Schema_Array(EnclosedInStringProperty)),
      FromType: optionalKey(EnclosedInStringProperty),
      ToType: optionalKey(EnclosedInStringProperty),
      Dropped: optionalKey(Schema_Boolean),
      Children: optionalKey(
        Schema_Array(suspend((): Codec<Mapping> => Mapping)),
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

export const JoinColumn: Codec<JoinColumn> = /* @__PURE__ */ suspend(
  (): Codec<JoinColumn> =>
    Struct({
      From: EnclosedInStringProperty,
      Keys: Schema_Array(Schema_Array(EnclosedInStringProperty)),
    }).annotate({ identifier: "JoinColumn" }),
);

export type JoinColumn = {
  readonly From: EnclosedInStringProperty;
  readonly Keys: ReadonlyArray<ReadonlyArray<EnclosedInStringProperty>>;
};

export const KafkaStreamingSourceOptions: Codec<KafkaStreamingSourceOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<KafkaStreamingSourceOptions> =>
      Struct({
        BootstrapServers: optionalKey(EnclosedInStringProperty),
        SecurityProtocol: optionalKey(EnclosedInStringProperty),
        ConnectionName: optionalKey(EnclosedInStringProperty),
        TopicName: optionalKey(EnclosedInStringProperty),
        Assign: optionalKey(EnclosedInStringProperty),
        SubscribePattern: optionalKey(EnclosedInStringProperty),
        Classification: optionalKey(EnclosedInStringProperty),
        Delimiter: optionalKey(EnclosedInStringProperty),
        StartingOffsets: optionalKey(EnclosedInStringProperty),
        EndingOffsets: optionalKey(EnclosedInStringProperty),
        PollTimeoutMs: optionalKey(
          Schema_Number.annotate({ format: "int64" }).check(
            isInt(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        NumRetries: optionalKey(
          Schema_Number.annotate({ format: "int32" }).check(
            isInt(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        RetryIntervalMs: optionalKey(
          Schema_Number.annotate({ format: "int64" }).check(
            isInt(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        MaxOffsetsPerTrigger: optionalKey(
          Schema_Number.annotate({ format: "int64" }).check(
            isInt(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        MinPartitions: optionalKey(
          Schema_Number.annotate({ format: "int32" }).check(
            isInt(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        IncludeHeaders: optionalKey(Schema_Boolean),
        AddRecordTimestamp: optionalKey(EnclosedInStringProperty),
        EmitConsumerLagMetrics: optionalKey(EnclosedInStringProperty),
        StartingTimestamp: optionalKey(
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

export const DQDLAliases: Codec<DQDLAliases> = /* @__PURE__ */ suspend(
  (): Codec<DQDLAliases> =>
    Schema_Record(Schema_String, EnclosedInStringProperty).check(
      isPropertyNames(Schema_String.check(schemaPattern_52)).annotate({
        identifier: "DQDLAliases",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type DQDLAliases = Readonly<
  Record<typeof Schema_String.Type, EnclosedInStringProperty>
>;

export const Option: Codec<Option> = /* @__PURE__ */ suspend(
  (): Codec<Option> =>
    Struct({
      Value: optionalKey(EnclosedInStringProperty),
      Label: optionalKey(EnclosedInStringProperty),
      Description: optionalKey(EnclosedInStringProperty),
    }).annotate({ identifier: "Option" }),
);

export type Option = {
  readonly Value?: EnclosedInStringProperty;
  readonly Label?: EnclosedInStringProperty;
  readonly Description?: EnclosedInStringProperty;
};

export const S3CatalogSource: Codec<S3CatalogSource> = /* @__PURE__ */ suspend(
  (): Codec<S3CatalogSource> =>
    Struct({
      Name: NodeName,
      Database: EnclosedInStringProperty,
      Table: EnclosedInStringProperty,
      PartitionPredicate: optionalKey(EnclosedInStringProperty),
      AdditionalOptions: optionalKey(S3SourceAdditionalOptions),
    }).annotate({ identifier: "S3CatalogSource" }),
);

export type S3CatalogSource = {
  readonly Name: NodeName;
  readonly Database: EnclosedInStringProperty;
  readonly Table: EnclosedInStringProperty;
  readonly PartitionPredicate?: EnclosedInStringProperty;
  readonly AdditionalOptions?: S3SourceAdditionalOptions;
};

export const GovernedCatalogSource: Codec<GovernedCatalogSource> =
  /* @__PURE__ */ suspend(
    (): Codec<GovernedCatalogSource> =>
      Struct({
        Name: NodeName,
        Database: EnclosedInStringProperty,
        Table: EnclosedInStringProperty,
        PartitionPredicate: optionalKey(EnclosedInStringProperty),
        AdditionalOptions: optionalKey(S3SourceAdditionalOptions),
      }).annotate({ identifier: "GovernedCatalogSource" }),
  );

export type GovernedCatalogSource = {
  readonly Name: NodeName;
  readonly Database: EnclosedInStringProperty;
  readonly Table: EnclosedInStringProperty;
  readonly PartitionPredicate?: EnclosedInStringProperty;
  readonly AdditionalOptions?: S3SourceAdditionalOptions;
};

export const BasicCatalogTarget: Codec<BasicCatalogTarget> =
  /* @__PURE__ */ suspend(
    (): Codec<BasicCatalogTarget> =>
      Struct({
        Name: NodeName,
        Inputs: Schema_Array(NodeId).check(isMinLength(1), isMaxLength(1)),
        PartitionKeys: optionalKey(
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

export const SelectFields: Codec<SelectFields> = /* @__PURE__ */ suspend(
  (): Codec<SelectFields> =>
    Struct({
      Name: NodeName,
      Inputs: Schema_Array(NodeId).check(isMinLength(1), isMaxLength(1)),
      Paths: Schema_Array(Schema_Array(EnclosedInStringProperty)),
    }).annotate({ identifier: "SelectFields" }),
);

export type SelectFields = {
  readonly Name: NodeName;
  readonly Inputs: ReadonlyArray<NodeId>;
  readonly Paths: ReadonlyArray<ReadonlyArray<EnclosedInStringProperty>>;
};

export const DropFields: Codec<DropFields> = /* @__PURE__ */ suspend(
  (): Codec<DropFields> =>
    Struct({
      Name: NodeName,
      Inputs: Schema_Array(NodeId).check(isMinLength(1), isMaxLength(1)),
      Paths: Schema_Array(Schema_Array(EnclosedInStringProperty)),
    }).annotate({ identifier: "DropFields" }),
);

export type DropFields = {
  readonly Name: NodeName;
  readonly Inputs: ReadonlyArray<NodeId>;
  readonly Paths: ReadonlyArray<ReadonlyArray<EnclosedInStringProperty>>;
};

export const RenameField: Codec<RenameField> = /* @__PURE__ */ suspend(
  (): Codec<RenameField> =>
    Struct({
      Name: NodeName,
      Inputs: Schema_Array(NodeId).check(isMinLength(1), isMaxLength(1)),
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

export const Spigot: Codec<Spigot> = /* @__PURE__ */ suspend(
  (): Codec<Spigot> =>
    Struct({
      Name: NodeName,
      Inputs: Schema_Array(NodeId).check(isMinLength(1), isMaxLength(1)),
      Path: EnclosedInStringProperty,
      Topk: optionalKey(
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
      Prob: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(1).annotate({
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

export const SplitFields: Codec<SplitFields> = /* @__PURE__ */ suspend(
  (): Codec<SplitFields> =>
    Struct({
      Name: NodeName,
      Inputs: Schema_Array(NodeId).check(isMinLength(1), isMaxLength(1)),
      Paths: Schema_Array(Schema_Array(EnclosedInStringProperty)),
    }).annotate({ identifier: "SplitFields" }),
);

export type SplitFields = {
  readonly Name: NodeName;
  readonly Inputs: ReadonlyArray<NodeId>;
  readonly Paths: ReadonlyArray<ReadonlyArray<EnclosedInStringProperty>>;
};

export const SelectFromCollection: Codec<SelectFromCollection> =
  /* @__PURE__ */ suspend(
    (): Codec<SelectFromCollection> =>
      Struct({
        Name: NodeName,
        Inputs: Schema_Array(NodeId).check(isMinLength(1), isMaxLength(1)),
        Index: Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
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

export const FillMissingValues: Codec<FillMissingValues> =
  /* @__PURE__ */ suspend(
    (): Codec<FillMissingValues> =>
      Struct({
        Name: NodeName,
        Inputs: Schema_Array(NodeId).check(isMinLength(1), isMaxLength(1)),
        ImputedPath: EnclosedInStringProperty,
        FilledPath: optionalKey(EnclosedInStringProperty),
      }).annotate({ identifier: "FillMissingValues" }),
  );

export type FillMissingValues = {
  readonly Name: NodeName;
  readonly Inputs: ReadonlyArray<NodeId>;
  readonly ImputedPath: EnclosedInStringProperty;
  readonly FilledPath?: EnclosedInStringProperty;
};

export const Merge: Codec<Merge> = /* @__PURE__ */ suspend(
  (): Codec<Merge> =>
    Struct({
      Name: NodeName,
      Inputs: Schema_Array(NodeId).check(isMinLength(2), isMaxLength(2)),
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

export const MicrosoftSQLServerCatalogTarget: Codec<MicrosoftSQLServerCatalogTarget> =
  /* @__PURE__ */ suspend(
    (): Codec<MicrosoftSQLServerCatalogTarget> =>
      Struct({
        Name: NodeName,
        Inputs: Schema_Array(NodeId).check(isMinLength(1), isMaxLength(1)),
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

export const MySQLCatalogTarget: Codec<MySQLCatalogTarget> =
  /* @__PURE__ */ suspend(
    (): Codec<MySQLCatalogTarget> =>
      Struct({
        Name: NodeName,
        Inputs: Schema_Array(NodeId).check(isMinLength(1), isMaxLength(1)),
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

export const OracleSQLCatalogTarget: Codec<OracleSQLCatalogTarget> =
  /* @__PURE__ */ suspend(
    (): Codec<OracleSQLCatalogTarget> =>
      Struct({
        Name: NodeName,
        Inputs: Schema_Array(NodeId).check(isMinLength(1), isMaxLength(1)),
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

export const PostgreSQLCatalogTarget: Codec<PostgreSQLCatalogTarget> =
  /* @__PURE__ */ suspend(
    (): Codec<PostgreSQLCatalogTarget> =>
      Struct({
        Name: NodeName,
        Inputs: Schema_Array(NodeId).check(isMinLength(1), isMaxLength(1)),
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

export const SqlAlias: Codec<SqlAlias> = /* @__PURE__ */ suspend(
  (): Codec<SqlAlias> =>
    Struct({
      From: NodeId,
      Alias: EnclosedInStringPropertyWithQuote,
    }).annotate({ identifier: "SqlAlias" }),
);

export type SqlAlias = {
  readonly From: NodeId;
  readonly Alias: EnclosedInStringPropertyWithQuote;
};

export const Union: Codec<Union> = /* @__PURE__ */ suspend(
  (): Codec<Union> =>
    Struct({
      Name: NodeName,
      Inputs: Schema_Array(NodeId).check(isMinLength(2), isMaxLength(2)),
      UnionType: UnionType,
    }).annotate({ identifier: "Union" }),
);

export type Union = {
  readonly Name: NodeName;
  readonly Inputs: ReadonlyArray<NodeId>;
  readonly UnionType: UnionType;
};

export const PIIDetection: Codec<PIIDetection> = /* @__PURE__ */ suspend(
  (): Codec<PIIDetection> =>
    Struct({
      Name: NodeName,
      Inputs: Schema_Array(NodeId).check(isMinLength(1), isMaxLength(1)),
      PiiType: PiiType,
      EntityTypesToDetect: Schema_Array(EnclosedInStringProperty),
      OutputColumnName: optionalKey(EnclosedInStringProperty),
      SampleFraction: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(1).annotate({
            expected: "a value less than or equal to 1",
          }),
        ),
      ),
      ThresholdFraction: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(1).annotate({
            expected: "a value less than or equal to 1",
          }),
        ),
      ),
      MaskValue: optionalKey(MaskValue),
      RedactText: optionalKey(EnclosedInStringProperty),
      RedactChar: optionalKey(EnclosedInStringProperty),
      MatchPattern: optionalKey(EnclosedInStringProperty),
      NumLeftCharsToExclude: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      NumRightCharsToExclude: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      DetectionParameters: optionalKey(EnclosedInStringProperty),
      DetectionSensitivity: optionalKey(EnclosedInStringProperty),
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

export const DropDuplicates: Codec<DropDuplicates> = /* @__PURE__ */ suspend(
  (): Codec<DropDuplicates> =>
    Struct({
      Name: NodeName,
      Inputs: Schema_Array(NodeId).check(isMinLength(1), isMaxLength(1)),
      Columns: optionalKey(Schema_Array(Schema_Array(GenericLimitedString))),
    }).annotate({ identifier: "DropDuplicates" }),
);

export type DropDuplicates = {
  readonly Name: NodeName;
  readonly Inputs: ReadonlyArray<NodeId>;
  readonly Columns?: ReadonlyArray<ReadonlyArray<GenericLimitedString>>;
};

export const DQResultsPublishingOptions: Codec<DQResultsPublishingOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<DQResultsPublishingOptions> =>
      Struct({
        EvaluationContext: optionalKey(GenericLimitedString),
        ResultsS3Prefix: optionalKey(EnclosedInStringProperty),
        CloudWatchMetricsEnabled: optionalKey(Schema_Boolean),
        ResultsPublishingEnabled: optionalKey(Schema_Boolean),
      }).annotate({ identifier: "DQResultsPublishingOptions" }),
  );

export type DQResultsPublishingOptions = {
  readonly EvaluationContext?: GenericLimitedString;
  readonly ResultsS3Prefix?: EnclosedInStringProperty;
  readonly CloudWatchMetricsEnabled?: typeof Schema_Boolean.Type;
  readonly ResultsPublishingEnabled?: typeof Schema_Boolean.Type;
};

export const Datatype: Codec<Datatype> = /* @__PURE__ */ suspend(
  (): Codec<Datatype> =>
    Struct({
      Id: GenericLimitedString,
      Label: GenericLimitedString,
    }).annotate({ identifier: "Datatype" }),
);

export type Datatype = {
  readonly Id: GenericLimitedString;
  readonly Label: GenericLimitedString;
};

export const ConnectorDataTarget: Codec<ConnectorDataTarget> =
  /* @__PURE__ */ suspend(
    (): Codec<ConnectorDataTarget> =>
      Struct({
        Name: NodeName,
        ConnectionType: EnclosedInStringProperty,
        Data: ConnectorOptions,
        Inputs: optionalKey(
          Schema_Array(NodeId).check(isMinLength(1), isMaxLength(1)),
        ),
      }).annotate({ identifier: "ConnectorDataTarget" }),
  );

export type ConnectorDataTarget = {
  readonly Name: NodeName;
  readonly ConnectionType: EnclosedInStringProperty;
  readonly Data: ConnectorOptions;
  readonly Inputs?: ReadonlyArray<NodeId>;
};

export const SubObjectStatistics: Codec<SubObjectStatistics> =
  /* @__PURE__ */ suspend(
    (): Codec<SubObjectStatistics> =>
      Struct({
        SourceType: optionalKey(SubObjectSourceType),
        GlueVersionId: optionalKey(Schema_String),
        PartitionCount: optionalKey(
          Schema_Number.annotate({ format: "int64" }).check(isInt()),
        ),
        FileCount: optionalKey(
          Schema_Number.annotate({ format: "int64" }).check(isInt()),
        ),
        TotalFileBytes: optionalKey(
          Schema_Number.annotate({ format: "int64" }).check(isInt()),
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

export const SparkPipelineInfoMap: Codec<SparkPipelineInfoMap> =
  /* @__PURE__ */ suspend(
    (): Codec<SparkPipelineInfoMap> =>
      Schema_Record(Schema_String, SparkPipelineInfoValue).check(
        isMinProperties(0).annotate({
          expected: "a value with at least 0 entries",
        }),
        isMaxProperties(50).annotate({
          expected: "a value with at most 50 entries",
        }),
        isPropertyNames(
          Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        ).annotate({
          identifier: "SparkPipelineInfoMap",
          expected: "an object with property names matching the schema",
        }),
      ),
  );

export type SparkPipelineInfoMap = Readonly<
  Record<typeof Schema_String.Type, SparkPipelineInfoValue>
>;

export const ConfigurationObject: Codec<ConfigurationObject> =
  /* @__PURE__ */ suspend(
    (): Codec<ConfigurationObject> =>
      Struct({
        DefaultValue: optionalKey(ConfigValueString),
        AllowedValues: optionalKey(Schema_Array(ConfigValueString)),
        MinValue: optionalKey(ConfigValueString),
        MaxValue: optionalKey(ConfigValueString),
      }).annotate({ identifier: "ConfigurationObject" }),
  );

export type ConfigurationObject = {
  readonly DefaultValue?: ConfigValueString;
  readonly AllowedValues?: ReadonlyArray<ConfigValueString>;
  readonly MinValue?: ConfigValueString;
  readonly MaxValue?: ConfigValueString;
};

export const AllowedValue: Codec<AllowedValue> = /* @__PURE__ */ suspend(
  (): Codec<AllowedValue> =>
    Struct({
      Description: optionalKey(AllowedValueDescriptionString),
      Value: AllowedValueValueString,
    }).annotate({ identifier: "AllowedValue" }),
);

export type AllowedValue = {
  readonly Description?: AllowedValueDescriptionString;
  readonly Value: AllowedValueValueString;
};

export const ResponseConfiguration: Codec<ResponseConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<ResponseConfiguration> =>
      Struct({
        ResultPath: JsonPathString,
        ErrorPath: optionalKey(JsonPathString),
      }).annotate({ identifier: "ResponseConfiguration" }),
  );

export type ResponseConfiguration = {
  readonly ResultPath: JsonPathString;
  readonly ErrorPath?: JsonPathString;
};

export const ResponseExtractionMapping: Codec<ResponseExtractionMapping> =
  /* @__PURE__ */ suspend(
    (): Codec<ResponseExtractionMapping> =>
      Struct({
        ContentPath: optionalKey(JsonPathString),
        HeaderKey: optionalKey(ConnectorPropertyKey),
      }).annotate({ identifier: "ResponseExtractionMapping" }),
  );

export type ResponseExtractionMapping = {
  readonly ContentPath?: JsonPathString;
  readonly HeaderKey?: ConnectorPropertyKey;
};

export const FilterOverrides: Codec<FilterOverrides> = /* @__PURE__ */ suspend(
  (): Codec<FilterOverrides> =>
    Struct({
      FieldName: optionalKey(Schema_String),
      OperatorMappings: optionalKey(ConnectionStringToStringMap),
      BetweenConfiguration: optionalKey(BetweenConfiguration),
      DateTimeFormat: optionalKey(Schema_String),
    }).annotate({ identifier: "FilterOverrides" }),
);

export type FilterOverrides = {
  readonly FieldName?: typeof Schema_String.Type;
  readonly OperatorMappings?: ConnectionStringToStringMap;
  readonly BetweenConfiguration?: BetweenConfiguration;
  readonly DateTimeFormat?: typeof Schema_String.Type;
};

export const FilterConfiguration: Codec<FilterConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<FilterConfiguration> =>
      Struct({
        FilterMode: FilterMode,
        OperatorMappings: optionalKey(ConnectionStringToStringMap),
        DateTimeFormat: optionalKey(Schema_String),
        StripQuotes: optionalKey(Schema_Boolean),
        BetweenConfiguration: optionalKey(BetweenConfiguration),
        FilterStringConfiguration: optionalKey(FilterStringConfiguration),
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

export const DecimalColumnStatisticsData: Codec<DecimalColumnStatisticsData> =
  /* @__PURE__ */ suspend(
    (): Codec<DecimalColumnStatisticsData> =>
      Struct({
        MinimumValue: optionalKey(DecimalNumber),
        MaximumValue: optionalKey(DecimalNumber),
        NumberOfNulls: Schema_Number.annotate({
          format: "int64",
          default: 0,
        }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
        NumberOfDistinctValues: Schema_Number.annotate({
          format: "int64",
          default: 0,
        }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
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

export const SearchFilterValue: Codec<SearchFilterValue> =
  /* @__PURE__ */ suspend(
    (): Codec<SearchFilterValue> =>
      Schema_Union(
        [
          Struct({
            StringValue: SearchFilterStringValue,
          }).annotate({ title: "StringValue" }),
          Struct({
            LongValue: Schema_Number.annotate({
              format: "int64",
              default: 0,
            }).check(isInt()),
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

export const SearchMapFilterValue: Codec<SearchMapFilterValue> =
  /* @__PURE__ */ suspend(
    (): Codec<SearchMapFilterValue> =>
      Schema_Union(
        [
          Struct({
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

export const OAuth2ClientApplication: Codec<OAuth2ClientApplication> =
  /* @__PURE__ */ suspend(
    (): Codec<OAuth2ClientApplication> =>
      Struct({
        UserManagedClientApplicationClientId: optionalKey(
          UserManagedClientApplicationClientId,
        ),
        AWSManagedClientApplicationReference: optionalKey(
          AWSManagedClientApplicationReference,
        ),
      }).annotate({ identifier: "OAuth2ClientApplication" }),
  );

export type OAuth2ClientApplication = {
  readonly UserManagedClientApplicationClientId?: UserManagedClientApplicationClientId;
  readonly AWSManagedClientApplicationReference?: AWSManagedClientApplicationReference;
};

export const TokenUrlParametersMap: Codec<TokenUrlParametersMap> =
  /* @__PURE__ */ suspend(
    (): Codec<TokenUrlParametersMap> =>
      Schema_Record(Schema_String, TokenUrlParameterValue).check(
        isPropertyNames(
          Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        ).annotate({
          identifier: "TokenUrlParametersMap",
          expected: "an object with property names matching the schema",
        }),
      ),
  );

export type TokenUrlParametersMap = Readonly<
  Record<typeof Schema_String.Type, TokenUrlParameterValue>
>;

export const AuthorizationCodeProperties: Codec<AuthorizationCodeProperties> =
  /* @__PURE__ */ suspend(
    (): Codec<AuthorizationCodeProperties> =>
      Struct({
        AuthorizationCode: optionalKey(AuthorizationCode),
        RedirectUri: optionalKey(RedirectUri),
      }).annotate({ identifier: "AuthorizationCodeProperties" }),
  );

export type AuthorizationCodeProperties = {
  readonly AuthorizationCode?: AuthorizationCode;
  readonly RedirectUri?: RedirectUri;
};

export const OAuth2Credentials: Codec<OAuth2Credentials> =
  /* @__PURE__ */ suspend(
    (): Codec<OAuth2Credentials> =>
      Struct({
        UserManagedClientApplicationClientSecret: optionalKey(
          UserManagedClientApplicationClientSecret,
        ),
        AccessToken: optionalKey(AccessToken),
        RefreshToken: optionalKey(RefreshToken),
        JwtToken: optionalKey(JwtToken),
      }).annotate({ identifier: "OAuth2Credentials" }),
  );

export type OAuth2Credentials = {
  readonly UserManagedClientApplicationClientSecret?: UserManagedClientApplicationClientSecret;
  readonly AccessToken?: AccessToken;
  readonly RefreshToken?: RefreshToken;
  readonly JwtToken?: JwtToken;
};

export const CatalogSchemaChangePolicy: Codec<CatalogSchemaChangePolicy> =
  /* @__PURE__ */ suspend(
    (): Codec<CatalogSchemaChangePolicy> =>
      Struct({
        EnableUpdateCatalog: optionalKey(Schema_Boolean),
        UpdateBehavior: optionalKey(UpdateCatalogBehavior),
      }).annotate({ identifier: "CatalogSchemaChangePolicy" }),
  );

export type CatalogSchemaChangePolicy = {
  readonly EnableUpdateCatalog?: typeof Schema_Boolean.Type;
  readonly UpdateBehavior?: UpdateCatalogBehavior;
};

export const DirectSchemaChangePolicy: Codec<DirectSchemaChangePolicy> =
  /* @__PURE__ */ suspend(
    (): Codec<DirectSchemaChangePolicy> =>
      Struct({
        EnableUpdateCatalog: optionalKey(Schema_Boolean),
        UpdateBehavior: optionalKey(UpdateCatalogBehavior),
        Table: optionalKey(EnclosedInStringProperty),
        Database: optionalKey(EnclosedInStringProperty),
      }).annotate({ identifier: "DirectSchemaChangePolicy" }),
  );

export type DirectSchemaChangePolicy = {
  readonly EnableUpdateCatalog?: typeof Schema_Boolean.Type;
  readonly UpdateBehavior?: UpdateCatalogBehavior;
  readonly Table?: EnclosedInStringProperty;
  readonly Database?: EnclosedInStringProperty;
};

export const KinesisStreamingSourceOptions: Codec<KinesisStreamingSourceOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<KinesisStreamingSourceOptions> =>
      Struct({
        EndpointUrl: optionalKey(EnclosedInStringProperty),
        StreamName: optionalKey(EnclosedInStringProperty),
        Classification: optionalKey(EnclosedInStringProperty),
        Delimiter: optionalKey(EnclosedInStringProperty),
        StartingPosition: optionalKey(StartingPosition),
        MaxFetchTimeInMs: optionalKey(
          Schema_Number.annotate({ format: "int64" }).check(
            isInt(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        MaxFetchRecordsPerShard: optionalKey(
          Schema_Number.annotate({ format: "int64" }).check(
            isInt(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        MaxRecordPerRead: optionalKey(
          Schema_Number.annotate({ format: "int64" }).check(
            isInt(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        AddIdleTimeBetweenReads: optionalKey(Schema_Boolean),
        IdleTimeBetweenReadsInMs: optionalKey(
          Schema_Number.annotate({ format: "int64" }).check(
            isInt(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        DescribeShardInterval: optionalKey(
          Schema_Number.annotate({ format: "int64" }).check(
            isInt(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        NumRetries: optionalKey(
          Schema_Number.annotate({ format: "int32" }).check(
            isInt(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        RetryIntervalMs: optionalKey(
          Schema_Number.annotate({ format: "int64" }).check(
            isInt(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        MaxRetryIntervalMs: optionalKey(
          Schema_Number.annotate({ format: "int64" }).check(
            isInt(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        AvoidEmptyBatches: optionalKey(Schema_Boolean),
        StreamArn: optionalKey(EnclosedInStringProperty),
        RoleArn: optionalKey(EnclosedInStringProperty),
        RoleSessionName: optionalKey(EnclosedInStringProperty),
        AddRecordTimestamp: optionalKey(EnclosedInStringProperty),
        EmitConsumerLagMetrics: optionalKey(EnclosedInStringProperty),
        StartingTimestamp: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        FanoutConsumerARN: optionalKey(EnclosedInStringProperty),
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

export const AggregateOperation: Codec<AggregateOperation> =
  /* @__PURE__ */ suspend(
    (): Codec<AggregateOperation> =>
      Struct({
        Column: Schema_Array(EnclosedInStringProperty),
        AggFunc: AggFunction,
      }).annotate({ identifier: "AggregateOperation" }),
  );

export type AggregateOperation = {
  readonly Column: ReadonlyArray<EnclosedInStringProperty>;
  readonly AggFunc: AggFunction;
};

export const TransformConfigParameter: Codec<TransformConfigParameter> =
  /* @__PURE__ */ suspend(
    (): Codec<TransformConfigParameter> =>
      Struct({
        Name: EnclosedInStringProperty,
        Type: ParamType,
        ValidationRule: optionalKey(EnclosedInStringProperty),
        ValidationMessage: optionalKey(EnclosedInStringProperty),
        Value: optionalKey(Schema_Array(EnclosedInStringProperty)),
        ListType: optionalKey(ParamType),
        IsOptional: optionalKey(Schema_Boolean),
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

export const DQStopJobOnFailureOptions: Codec<DQStopJobOnFailureOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<DQStopJobOnFailureOptions> =>
      Struct({
        StopJobOnFailureTiming: optionalKey(DQStopJobOnFailureTiming),
      }).annotate({ identifier: "DQStopJobOnFailureOptions" }),
  );

export type DQStopJobOnFailureOptions = {
  readonly StopJobOnFailureTiming?: DQStopJobOnFailureTiming;
};

export const RecipeReference: Codec<RecipeReference> = /* @__PURE__ */ suspend(
  (): Codec<RecipeReference> =>
    Struct({
      RecipeArn: EnclosedInStringProperty,
      RecipeVersion: RecipeVersion,
    }).annotate({ identifier: "RecipeReference" }),
);

export type RecipeReference = {
  readonly RecipeArn: EnclosedInStringProperty;
  readonly RecipeVersion: RecipeVersion;
};

export const DDBELTConnectionOptions: Codec<DDBELTConnectionOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<DDBELTConnectionOptions> =>
      Struct({
        DynamodbExport: optionalKey(DdbExportType),
        DynamodbUnnestDDBJson: optionalKey(
          Schema_Boolean.annotate({ default: false }),
        ),
        DynamodbTableArn: EnclosedInStringProperty,
        DynamodbS3Bucket: optionalKey(EnclosedInStringProperty),
        DynamodbS3Prefix: optionalKey(EnclosedInStringProperty),
        DynamodbS3BucketOwner: optionalKey(EnclosedInStringProperty),
        DynamodbStsRoleArn: optionalKey(EnclosedInStringProperty),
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

export const IcebergSortField: Codec<IcebergSortField> =
  /* @__PURE__ */ suspend(
    (): Codec<IcebergSortField> =>
      Struct({
        SourceId: Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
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

export const GlueStudioSchemaColumn: Codec<GlueStudioSchemaColumn> =
  /* @__PURE__ */ suspend(
    (): Codec<GlueStudioSchemaColumn> =>
      Struct({
        Name: GlueStudioColumnNameString,
        Type: optionalKey(ColumnTypeString),
        GlueStudioType: optionalKey(ColumnTypeString),
      }).annotate({ identifier: "GlueStudioSchemaColumn" }),
  );

export type GlueStudioSchemaColumn = {
  readonly Name: GlueStudioColumnNameString;
  readonly Type?: ColumnTypeString;
  readonly GlueStudioType?: ColumnTypeString;
};

export const JDBCDataTypeMapping: Codec<JDBCDataTypeMapping> =
  /* @__PURE__ */ suspend(
    (): Codec<JDBCDataTypeMapping> =>
      Schema_Record(Schema_String, GlueRecordType).check(
        isPropertyNames(
          Schema_Union([
            Literal("ARRAY"),
            Literal("BIGINT"),
            Literal("BINARY"),
            Literal("BIT"),
            Literal("BLOB"),
            Literal("BOOLEAN"),
            Literal("CHAR"),
            Literal("CLOB"),
            Literal("DATALINK"),
            Literal("DATE"),
            Literal("DECIMAL"),
            Literal("DISTINCT"),
            Literal("DOUBLE"),
            Literal("FLOAT"),
            Literal("INTEGER"),
            Literal("JAVA_OBJECT"),
            Literal("LONGNVARCHAR"),
            Literal("LONGVARBINARY"),
            Literal("LONGVARCHAR"),
            Literal("NCHAR"),
            Literal("NCLOB"),
            Literal("NULL"),
            Literal("NUMERIC"),
            Literal("NVARCHAR"),
            Literal("OTHER"),
            Literal("REAL"),
            Literal("REF"),
            Literal("REF_CURSOR"),
            Literal("ROWID"),
            Literal("SMALLINT"),
            Literal("SQLXML"),
            Literal("STRUCT"),
            Literal("TIME"),
            Literal("TIME_WITH_TIMEZONE"),
            Literal("TIMESTAMP"),
            Literal("TIMESTAMP_WITH_TIMEZONE"),
            Literal("TINYINT"),
            Literal("VARBINARY"),
            Literal("VARCHAR"),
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

export const FilterValue: Codec<FilterValue> = /* @__PURE__ */ suspend(
  (): Codec<FilterValue> =>
    Struct({
      Type: FilterValueType,
      Value: Schema_Array(EnclosedInStringProperty),
    }).annotate({ identifier: "FilterValue" }),
);

export type FilterValue = {
  readonly Type: FilterValueType;
  readonly Value: ReadonlyArray<EnclosedInStringProperty>;
};

export const ConditionExpression: Codec<ConditionExpression> =
  /* @__PURE__ */ suspend(
    (): Codec<ConditionExpression> =>
      Struct({
        Condition: DatabrewCondition,
        Value: optionalKey(DatabrewConditionValue),
        TargetColumn: TargetColumn,
      }).annotate({ identifier: "ConditionExpression" }),
  );

export type ConditionExpression = {
  readonly Condition: DatabrewCondition;
  readonly Value?: DatabrewConditionValue;
  readonly TargetColumn: TargetColumn;
};

export const IcebergEncryptedKey: Codec<IcebergEncryptedKey> =
  /* @__PURE__ */ suspend(
    (): Codec<IcebergEncryptedKey> =>
      Struct({
        KeyId: EncryptionKeyIdString,
        EncryptedKeyMetadata: EncryptedKeyMetadataString,
        EncryptedById: optionalKey(EncryptionKeyIdString),
        Properties: optionalKey(StringToStringMap),
      }).annotate({ identifier: "IcebergEncryptedKey" }),
  );

export type IcebergEncryptedKey = {
  readonly KeyId: EncryptionKeyIdString;
  readonly EncryptedKeyMetadata: EncryptedKeyMetadataString;
  readonly EncryptedById?: EncryptionKeyIdString;
  readonly Properties?: StringToStringMap;
};

export const ParameterMap: Codec<ParameterMap> = /* @__PURE__ */ suspend(
  (): Codec<ParameterMap> =>
    Schema_Record(Schema_String, ParameterValue).check(
      isPropertyNames(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_64,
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

export const DataQualityRulesetFilterCriteria: Codec<DataQualityRulesetFilterCriteria> =
  /* @__PURE__ */ suspend(
    (): Codec<DataQualityRulesetFilterCriteria> =>
      Struct({
        Name: optionalKey(NameString),
        Description: optionalKey(DescriptionString),
        CreatedBefore: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        CreatedAfter: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        LastModifiedBefore: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        LastModifiedAfter: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        TargetTable: optionalKey(DataQualityTargetTable),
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

export const DataQualityRulesetListDetails: Codec<DataQualityRulesetListDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<DataQualityRulesetListDetails> =>
      Struct({
        Name: optionalKey(NameString),
        Description: optionalKey(DescriptionString),
        CreatedOn: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        LastModifiedOn: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        TargetTable: optionalKey(DataQualityTargetTable),
        RecommendationRunId: optionalKey(HashString),
        RuleCount: optionalKey(
          Schema_Number.annotate({ format: "int32" }).check(isInt()),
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

export const DataQualityRuleResult: Codec<DataQualityRuleResult> =
  /* @__PURE__ */ suspend(
    (): Codec<DataQualityRuleResult> =>
      Struct({
        Name: optionalKey(NameString),
        Description: optionalKey(DataQualityRuleResultDescription),
        EvaluationMessage: optionalKey(DataQualityRuleResultDescription),
        Result: optionalKey(DataQualityRuleResultStatus),
        EvaluatedMetrics: optionalKey(EvaluatedMetricsMap),
        EvaluatedRule: optionalKey(DataQualityRuleResultDescription),
        RuleMetrics: optionalKey(RuleMetricsMap),
        Labels: optionalKey(Labels),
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

export const TaskRunProperties: Codec<TaskRunProperties> =
  /* @__PURE__ */ suspend(
    (): Codec<TaskRunProperties> =>
      Struct({
        TaskType: optionalKey(TaskType),
        ImportLabelsTaskRunProperties: optionalKey(
          ImportLabelsTaskRunProperties,
        ),
        ExportLabelsTaskRunProperties: optionalKey(
          ExportLabelsTaskRunProperties,
        ),
        LabelingSetGenerationTaskRunProperties: optionalKey(
          LabelingSetGenerationTaskRunProperties,
        ),
        FindMatchesTaskRunProperties: optionalKey(FindMatchesTaskRunProperties),
      }).annotate({ identifier: "TaskRunProperties" }),
  );

export type TaskRunProperties = {
  readonly TaskType?: TaskType;
  readonly ImportLabelsTaskRunProperties?: ImportLabelsTaskRunProperties;
  readonly ExportLabelsTaskRunProperties?: ExportLabelsTaskRunProperties;
  readonly LabelingSetGenerationTaskRunProperties?: LabelingSetGenerationTaskRunProperties;
  readonly FindMatchesTaskRunProperties?: FindMatchesTaskRunProperties;
};

export const EvaluatedDistributionsMap: Codec<EvaluatedDistributionsMap> =
  /* @__PURE__ */ suspend(
    (): Codec<EvaluatedDistributionsMap> =>
      Schema_Record(Schema_String, DistributionData)
        .annotate({ format: "password" })
        .check(
          isPropertyNames(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(255),
              schemaPattern_4,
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

export const DataQualityTelemetry: Codec<DataQualityTelemetry> =
  /* @__PURE__ */ suspend(
    (): Codec<DataQualityTelemetry> =>
      Struct({
        VcpuHours: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        FlagsEnabled: optionalKey(DataQualityFlagsEnabled),
        LibraryVersion: optionalKey(NameString),
        SparkVersion: optionalKey(NameString),
        HostRuntimeVersion: optionalKey(NameString),
        Engine: optionalKey(DataQualityEngine),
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

export const RowLevelResultsOptions: Codec<RowLevelResultsOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<RowLevelResultsOptions> =>
      Struct({
        MaxRowsToWrite: optionalKey(
          Schema_Number.annotate({ format: "int32" }).check(isInt()),
        ),
        ResultType: optionalKey(ResultTypeEnum),
        CatalogTableConfig: optionalKey(CatalogTableConfigOptions),
      }).annotate({ identifier: "RowLevelResultsOptions" }),
  );

export type RowLevelResultsOptions = {
  readonly MaxRowsToWrite?: typeof Schema_Number.Type;
  readonly ResultType?: ResultTypeEnum;
  readonly CatalogTableConfig?: CatalogTableConfigOptions;
};

export const DataQualityRuleResultsOptions: Codec<DataQualityRuleResultsOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<DataQualityRuleResultsOptions> =>
      Struct({
        WriteDataQualityRuleResultsEnabled: optionalKey(Schema_Boolean),
        CatalogTableConfig: optionalKey(CatalogTableConfigOptions),
      }).annotate({ identifier: "DataQualityRuleResultsOptions" }),
  );

export type DataQualityRuleResultsOptions = {
  readonly WriteDataQualityRuleResultsEnabled?: typeof Schema_Boolean.Type;
  readonly CatalogTableConfig?: CatalogTableConfigOptions;
};

export const ObservationResultsOptions: Codec<ObservationResultsOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<ObservationResultsOptions> =>
      Struct({
        WriteObservationResultsEnabled: optionalKey(Schema_Boolean),
        CatalogTableConfig: optionalKey(CatalogTableConfigOptions),
      }).annotate({ identifier: "ObservationResultsOptions" }),
  );

export type ObservationResultsOptions = {
  readonly WriteObservationResultsEnabled?: typeof Schema_Boolean.Type;
  readonly CatalogTableConfig?: CatalogTableConfigOptions;
};

export const DistributionResultsOptions: Codec<DistributionResultsOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<DistributionResultsOptions> =>
      Struct({
        WriteDistributionResultsEnabled: optionalKey(Schema_Boolean),
        CatalogTableConfig: optionalKey(CatalogTableConfigOptions),
      }).annotate({ identifier: "DistributionResultsOptions" }),
  );

export type DistributionResultsOptions = {
  readonly WriteDistributionResultsEnabled?: typeof Schema_Boolean.Type;
  readonly CatalogTableConfig?: CatalogTableConfigOptions;
};

export const FindMatchesMetrics: Codec<FindMatchesMetrics> =
  /* @__PURE__ */ suspend(
    (): Codec<FindMatchesMetrics> =>
      Struct({
        AreaUnderPRCurve: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(1).annotate({
              expected: "a value less than or equal to 1",
            }),
          ),
        ),
        Precision: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(1).annotate({
              expected: "a value less than or equal to 1",
            }),
          ),
        ),
        Recall: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(1).annotate({
              expected: "a value less than or equal to 1",
            }),
          ),
        ),
        F1: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(1).annotate({
              expected: "a value less than or equal to 1",
            }),
          ),
        ),
        ConfusionMatrix: optionalKey(ConfusionMatrix),
        ColumnImportances: optionalKey(
          Schema_Array(ColumnImportance).check(
            isMinLength(0),
            isMaxLength(100),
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

export const DataQualityEvaluationConfigListDataSource: Codec<DataQualityEvaluationConfigListDataSource> =
  /* @__PURE__ */ suspend(
    (): Codec<DataQualityEvaluationConfigListDataSource> =>
      Struct({
        GlueTables: optionalKey(DataQualityEvaluationConfigListGlueTables),
      }).annotate({ identifier: "DataQualityEvaluationConfigListDataSource" }),
  );

export type DataQualityEvaluationConfigListDataSource = {
  readonly GlueTables?: DataQualityEvaluationConfigListGlueTables;
};

export const JobRun: Codec<JobRun> = /* @__PURE__ */ suspend(
  (): Codec<JobRun> =>
    Struct({
      Id: optionalKey(IdString),
      Attempt: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
      ),
      PreviousRunId: optionalKey(IdString),
      TriggerName: optionalKey(NameString),
      JobName: optionalKey(NameString),
      JobMode: optionalKey(JobMode),
      JobRunQueuingEnabled: optionalKey(Schema_Boolean),
      StartedOn: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedOn: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CompletedOn: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      JobRunState: optionalKey(JobRunState),
      Arguments: optionalKey(GenericMap),
      ErrorMessage: optionalKey(Schema_String),
      PredecessorRuns: optionalKey(Schema_Array(Predecessor)),
      AllocatedCapacity: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
      ),
      ExecutionTime: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
      ),
      Timeout: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      MaxCapacity: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      WorkerType: optionalKey(WorkerType),
      NumberOfWorkers: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      SecurityConfiguration: optionalKey(NameString),
      LogGroupName: optionalKey(Schema_String),
      NotificationProperty: optionalKey(NotificationProperty),
      GlueVersion: optionalKey(GlueVersionString),
      DPUSeconds: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      ExecutionClass: optionalKey(ExecutionClass),
      MaintenanceWindow: optionalKey(MaintenanceWindow),
      ProfileName: optionalKey(NameString),
      StateDetail: optionalKey(OrchestrationMessageString),
      ExecutionRoleSessionPolicy: optionalKey(OrchestrationPolicyJsonString),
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

export const PartitionError: Codec<PartitionError> = /* @__PURE__ */ suspend(
  (): Codec<PartitionError> =>
    Struct({
      PartitionValues: optionalKey(Schema_Array(ValueString)),
      ErrorDetail: optionalKey(ErrorDetail),
    }).annotate({ identifier: "PartitionError" }),
);

export type PartitionError = {
  readonly PartitionValues?: ReadonlyArray<ValueString>;
  readonly ErrorDetail?: ErrorDetail;
};

export const ErrorByName: Codec<ErrorByName> = /* @__PURE__ */ suspend(
  (): Codec<ErrorByName> =>
    Schema_Record(Schema_String, ErrorDetail).check(
      isPropertyNames(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_4,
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

export const TableError: Codec<TableError> = /* @__PURE__ */ suspend(
  (): Codec<TableError> =>
    Struct({
      TableName: optionalKey(NameString),
      ErrorDetail: optionalKey(ErrorDetail),
    }).annotate({ identifier: "TableError" }),
);

export type TableError = {
  readonly TableName?: NameString;
  readonly ErrorDetail?: ErrorDetail;
};

export const TableVersionError: Codec<TableVersionError> =
  /* @__PURE__ */ suspend(
    (): Codec<TableVersionError> =>
      Struct({
        TableName: optionalKey(NameString),
        VersionId: optionalKey(VersionString),
        ErrorDetail: optionalKey(ErrorDetail),
      }).annotate({ identifier: "TableVersionError" }),
  );

export type TableVersionError = {
  readonly TableName?: NameString;
  readonly VersionId?: VersionString;
  readonly ErrorDetail?: ErrorDetail;
};

export const BatchGetTableOptimizerError: Codec<BatchGetTableOptimizerError> =
  /* @__PURE__ */ suspend(
    (): Codec<BatchGetTableOptimizerError> =>
      Struct({
        error: optionalKey(ErrorDetail),
        catalogId: optionalKey(CatalogIdString),
        databaseName: optionalKey(DatabaseNameString),
        tableName: optionalKey(TableNameString),
        type: optionalKey(TableOptimizerType),
      }).annotate({ identifier: "BatchGetTableOptimizerError" }),
  );

export type BatchGetTableOptimizerError = {
  readonly error?: ErrorDetail;
  readonly catalogId?: CatalogIdString;
  readonly databaseName?: DatabaseNameString;
  readonly tableName?: TableNameString;
  readonly type?: TableOptimizerType;
};

export const BatchStopJobRunError: Codec<BatchStopJobRunError> =
  /* @__PURE__ */ suspend(
    (): Codec<BatchStopJobRunError> =>
      Struct({
        JobName: optionalKey(NameString),
        JobRunId: optionalKey(IdString),
        ErrorDetail: optionalKey(ErrorDetail),
      }).annotate({ identifier: "BatchStopJobRunError" }),
  );

export type BatchStopJobRunError = {
  readonly JobName?: NameString;
  readonly JobRunId?: IdString;
  readonly ErrorDetail?: ErrorDetail;
};

export const BatchUpdatePartitionFailureEntry: Codec<BatchUpdatePartitionFailureEntry> =
  /* @__PURE__ */ suspend(
    (): Codec<BatchUpdatePartitionFailureEntry> =>
      Struct({
        PartitionValueList: optionalKey(
          Schema_Array(ValueString).check(isMinLength(0), isMaxLength(100)),
        ),
        ErrorDetail: optionalKey(ErrorDetail),
      }).annotate({ identifier: "BatchUpdatePartitionFailureEntry" }),
  );

export type BatchUpdatePartitionFailureEntry = {
  readonly PartitionValueList?: ReadonlyArray<ValueString>;
  readonly ErrorDetail?: ErrorDetail;
};

export const ColumnError: Codec<ColumnError> = /* @__PURE__ */ suspend(
  (): Codec<ColumnError> =>
    Struct({
      ColumnName: optionalKey(NameString),
      Error: optionalKey(ErrorDetail),
    }).annotate({ identifier: "ColumnError" }),
);

export type ColumnError = {
  readonly ColumnName?: NameString;
  readonly Error?: ErrorDetail;
};

export const ViewValidation: Codec<ViewValidation> = /* @__PURE__ */ suspend(
  (): Codec<ViewValidation> =>
    Struct({
      Dialect: optionalKey(ViewDialect),
      DialectVersion: optionalKey(ViewDialectVersionString),
      ViewValidationText: optionalKey(ViewTextString),
      UpdateTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      State: optionalKey(ResourceState),
      Error: optionalKey(ErrorDetail),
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

export const ManagedCrawlerDetails: Codec<ManagedCrawlerDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<ManagedCrawlerDetails> =>
      Struct({
        CrawlerArn: optionalKey(Schema_String),
        Status: CrawlerProvisioningStatus,
        Error: optionalKey(ErrorDetail),
      }).annotate({ identifier: "ManagedCrawlerDetails" }),
  );

export type ManagedCrawlerDetails = {
  readonly CrawlerArn?: typeof Schema_String.Type;
  readonly Status: CrawlerProvisioningStatus;
  readonly Error?: ErrorDetail;
};

export const GlueTable: Codec<GlueTable> = /* @__PURE__ */ suspend(
  (): Codec<GlueTable> =>
    Struct({
      DatabaseName: NameString,
      TableName: NameString,
      CatalogId: optionalKey(NameString),
      ConnectionName: optionalKey(NameString),
      AdditionalOptions: optionalKey(GlueTableAdditionalOptions),
    }).annotate({ identifier: "GlueTable" }),
);

export type GlueTable = {
  readonly DatabaseName: NameString;
  readonly TableName: NameString;
  readonly CatalogId?: NameString;
  readonly ConnectionName?: NameString;
  readonly AdditionalOptions?: GlueTableAdditionalOptions;
};

export const DataQualityEvaluationConfigGlueTables: Codec<DataQualityEvaluationConfigGlueTables> =
  /* @__PURE__ */ suspend(
    (): Codec<DataQualityEvaluationConfigGlueTables> =>
      Struct({
        CatalogId: NameString,
        DatabaseName: optionalKey(NameString),
        TableNamePattern: optionalKey(NameString),
        PreProcessingQuery: optionalKey(PreProcessingQueryString),
        ConnectionName: optionalKey(NameString),
        AdditionalOptions: optionalKey(GlueTableAdditionalOptions),
      }).annotate({ identifier: "DataQualityEvaluationConfigGlueTables" }),
  );

export type DataQualityEvaluationConfigGlueTables = {
  readonly CatalogId: NameString;
  readonly DatabaseName?: NameString;
  readonly TableNamePattern?: NameString;
  readonly PreProcessingQuery?: PreProcessingQueryString;
  readonly ConnectionName?: NameString;
  readonly AdditionalOptions?: GlueTableAdditionalOptions;
};

export const DataQualityGlueTable: Codec<DataQualityGlueTable> =
  /* @__PURE__ */ suspend(
    (): Codec<DataQualityGlueTable> =>
      Struct({
        DatabaseName: NameString,
        TableName: NameString,
        CatalogId: optionalKey(NameString),
        ConnectionName: optionalKey(NameString),
        AdditionalOptions: optionalKey(GlueTableAdditionalOptions),
        PreProcessingQuery: optionalKey(PreProcessingQueryString),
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

export const TargetTableConfig: Codec<TargetTableConfig> =
  /* @__PURE__ */ suspend(
    (): Codec<TargetTableConfig> =>
      Struct({
        UnnestSpec: optionalKey(UnnestSpec),
        PartitionSpec: optionalKey(Schema_Array(IntegrationPartition)),
        TargetTableName: optionalKey(String128),
        IntegrationArn: optionalKey(String128),
      }).annotate({ identifier: "TargetTableConfig" }),
  );

export type TargetTableConfig = {
  readonly UnnestSpec?: UnnestSpec;
  readonly PartitionSpec?: ReadonlyArray<IntegrationPartition>;
  readonly TargetTableName?: String128;
  readonly IntegrationArn?: String128;
};

export const IntegrationResourceProperty: Codec<IntegrationResourceProperty> =
  /* @__PURE__ */ suspend(
    (): Codec<IntegrationResourceProperty> =>
      Struct({
        ResourceArn: String512,
        ResourcePropertyArn: optionalKey(String512),
        SourceProcessingProperties: optionalKey(SourceProcessingProperties),
        TargetProcessingProperties: optionalKey(TargetProcessingProperties),
      }).annotate({ identifier: "IntegrationResourceProperty" }),
  );

export type IntegrationResourceProperty = {
  readonly ResourceArn: String512;
  readonly ResourcePropertyArn?: String512;
  readonly SourceProcessingProperties?: SourceProcessingProperties;
  readonly TargetProcessingProperties?: TargetProcessingProperties;
};

export const SchemaReference: Codec<SchemaReference> = /* @__PURE__ */ suspend(
  (): Codec<SchemaReference> =>
    Struct({
      SchemaId: optionalKey(SchemaId),
      SchemaVersionId: optionalKey(SchemaVersionIdString),
      SchemaVersionNumber: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100000).annotate({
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

export const BackfillError: Codec<BackfillError> = /* @__PURE__ */ suspend(
  (): Codec<BackfillError> =>
    Struct({
      Code: optionalKey(BackfillErrorCode),
      Partitions: optionalKey(Schema_Array(PartitionValueList)),
    }).annotate({ identifier: "BackfillError" }),
);

export type BackfillError = {
  readonly Code?: BackfillErrorCode;
  readonly Partitions?: ReadonlyArray<PartitionValueList>;
};

export const AssetFormMap: Codec<AssetFormMap> = /* @__PURE__ */ suspend(
  (): Codec<AssetFormMap> =>
    Schema_Record(Schema_String, AssetFormEntry).check(
      isPropertyNames(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ).annotate({
        identifier: "AssetFormMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type AssetFormMap = Readonly<
  Record<typeof Schema_String.Type, AssetFormEntry>
>;

export const AssetTypeFormOutputMap: Codec<AssetTypeFormOutputMap> =
  /* @__PURE__ */ suspend(
    (): Codec<AssetTypeFormOutputMap> =>
      Schema_Record(Schema_String, AssetTypeFormOutput).check(
        isPropertyNames(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_26,
          ),
        ).annotate({
          identifier: "AssetTypeFormOutputMap",
          expected: "an object with property names matching the schema",
        }),
      ),
  );

export type AssetTypeFormOutputMap = Readonly<
  Record<typeof Schema_String.Type, AssetTypeFormOutput>
>;

export const AssetFormInputMap: Codec<AssetFormInputMap> =
  /* @__PURE__ */ suspend(
    (): Codec<AssetFormInputMap> =>
      Schema_Record(Schema_String, AssetFormInput).check(
        isPropertyNames(
          Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        ).annotate({
          identifier: "AssetFormInputMap",
          expected: "an object with property names matching the schema",
        }),
      ),
  );

export type AssetFormInputMap = Readonly<
  Record<typeof Schema_String.Type, AssetFormInput>
>;

export const StatisticAnnotation: Codec<StatisticAnnotation> =
  /* @__PURE__ */ suspend(
    (): Codec<StatisticAnnotation> =>
      Struct({
        ProfileId: optionalKey(HashString),
        StatisticId: optionalKey(HashString),
        StatisticRecordedOn: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        InclusionAnnotation: optionalKey(TimestampedInclusionAnnotation),
      }).annotate({ identifier: "StatisticAnnotation" }),
  );

export type StatisticAnnotation = {
  readonly ProfileId?: HashString;
  readonly StatisticId?: HashString;
  readonly StatisticRecordedOn?: typeof Schema_Number.Type;
  readonly InclusionAnnotation?: TimestampedInclusionAnnotation;
};

export const StatisticSummary: Codec<StatisticSummary> =
  /* @__PURE__ */ suspend(
    (): Codec<StatisticSummary> =>
      Struct({
        StatisticId: optionalKey(HashString),
        ProfileId: optionalKey(HashString),
        RunIdentifier: optionalKey(RunIdentifier),
        StatisticName: optionalKey(StatisticNameString),
        DoubleValue: optionalKey(
          Schema_Number.annotate({ format: "double", default: 0 }).check(
            Schema_isFinite(),
          ),
        ),
        DistributionValue: optionalKey(DistributionData),
        EvaluationLevel: optionalKey(StatisticEvaluationLevel),
        ColumnsReferenced: optionalKey(Schema_Array(NameString)),
        ReferencedDatasets: optionalKey(Schema_Array(NameString)),
        StatisticProperties: optionalKey(StatisticPropertiesMap),
        RecordedOn: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        InclusionAnnotation: optionalKey(TimestampedInclusionAnnotation),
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

export const MetadataInfo: Codec<MetadataInfo> = /* @__PURE__ */ suspend(
  (): Codec<MetadataInfo> =>
    Struct({
      MetadataValue: optionalKey(MetadataValueString),
      CreatedTime: optionalKey(Schema_String),
      OtherMetadataValueList: optionalKey(
        Schema_Array(OtherMetadataValueListItem),
      ),
    }).annotate({ identifier: "MetadataInfo" }),
);

export type MetadataInfo = {
  readonly MetadataValue?: MetadataValueString;
  readonly CreatedTime?: typeof Schema_String.Type;
  readonly OtherMetadataValueList?: ReadonlyArray<OtherMetadataValueListItem>;
};

export const Blueprint: Codec<Blueprint> = /* @__PURE__ */ suspend(
  (): Codec<Blueprint> =>
    Struct({
      Name: optionalKey(OrchestrationNameString),
      Description: optionalKey(Generic512CharString),
      CreatedOn: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedOn: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      ParameterSpec: optionalKey(BlueprintParameterSpec),
      BlueprintLocation: optionalKey(Schema_String),
      BlueprintServiceLocation: optionalKey(Schema_String),
      Status: optionalKey(BlueprintStatus),
      ErrorMessage: optionalKey(Schema_String),
      LastActiveDefinition: optionalKey(LastActiveDefinition),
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

export const TransformParameters: Codec<TransformParameters> =
  /* @__PURE__ */ suspend(
    (): Codec<TransformParameters> =>
      Struct({
        TransformType: TransformType,
        FindMatchesParameters: optionalKey(FindMatchesParameters),
      }).annotate({ identifier: "TransformParameters" }),
  );

export type TransformParameters = {
  readonly TransformType: TransformType;
  readonly FindMatchesParameters?: FindMatchesParameters;
};

export const IcebergPartitionSpec: Codec<IcebergPartitionSpec> =
  /* @__PURE__ */ suspend(
    (): Codec<IcebergPartitionSpec> =>
      Struct({
        Fields: Schema_Array(IcebergPartitionField),
        SpecId: optionalKey(
          Schema_Number.annotate({ format: "int32", default: 0 }).check(
            isInt(),
          ),
        ),
      }).annotate({ identifier: "IcebergPartitionSpec" }),
  );

export type IcebergPartitionSpec = {
  readonly Fields: ReadonlyArray<IcebergPartitionField>;
  readonly SpecId?: typeof Schema_Number.Type;
};

export const Classifier: Codec<Classifier> = /* @__PURE__ */ suspend(
  (): Codec<Classifier> =>
    Struct({
      GrokClassifier: optionalKey(GrokClassifier),
      XMLClassifier: optionalKey(XMLClassifier),
      JsonClassifier: optionalKey(JsonClassifier),
      CsvClassifier: optionalKey(CsvClassifier),
    }).annotate({ identifier: "Classifier" }),
);

export type Classifier = {
  readonly GrokClassifier?: GrokClassifier;
  readonly XMLClassifier?: XMLClassifier;
  readonly JsonClassifier?: JsonClassifier;
  readonly CsvClassifier?: CsvClassifier;
};

export const InboundIntegration: Codec<InboundIntegration> =
  /* @__PURE__ */ suspend(
    (): Codec<InboundIntegration> =>
      Struct({
        SourceArn: String512,
        TargetArn: String512,
        IntegrationArn: String128,
        Status: IntegrationStatus,
        CreateTime: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
        IntegrationConfig: optionalKey(IntegrationConfig),
        Errors: optionalKey(Schema_Array(IntegrationError)),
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

export const Integration: Codec<Integration> = /* @__PURE__ */ suspend(
  (): Codec<Integration> =>
    Struct({
      SourceArn: String512,
      TargetArn: String512,
      Description: optionalKey(IntegrationDescription),
      IntegrationName: String128,
      IntegrationArn: String128,
      KmsKeyId: optionalKey(String2048),
      AdditionalEncryptionContext: optionalKey(
        IntegrationAdditionalEncryptionContextMap,
      ),
      Tags: optionalKey(Schema_Array(Tag)),
      Status: IntegrationStatus,
      CreateTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      IntegrationConfig: optionalKey(IntegrationConfig),
      Errors: optionalKey(Schema_Array(IntegrationError)),
      DataFilter: optionalKey(String2048),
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

export const Session: Codec<Session> = /* @__PURE__ */ suspend(
  (): Codec<Session> =>
    Struct({
      Id: optionalKey(NameString),
      CreatedOn: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Status: optionalKey(SessionStatus),
      ErrorMessage: optionalKey(DescriptionString),
      Description: optionalKey(DescriptionString),
      Role: optionalKey(OrchestrationRoleArn),
      Command: optionalKey(SessionCommand),
      DefaultArguments: optionalKey(OrchestrationArgumentsMap),
      Connections: optionalKey(ConnectionsList),
      Progress: optionalKey(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
      MaxCapacity: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      SecurityConfiguration: optionalKey(NameString),
      GlueVersion: optionalKey(GlueVersionString),
      NumberOfWorkers: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      WorkerType: optionalKey(WorkerType),
      CompletedOn: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      ExecutionTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      DPUSeconds: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      IdleTimeout: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      ProfileName: optionalKey(NameString),
      SessionType: optionalKey(SessionType),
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

export const TransformFilterCriteria: Codec<TransformFilterCriteria> =
  /* @__PURE__ */ suspend(
    (): Codec<TransformFilterCriteria> =>
      Struct({
        Name: optionalKey(NameString),
        TransformType: optionalKey(TransformType),
        Status: optionalKey(TransformStatusType),
        GlueVersion: optionalKey(GlueVersionString),
        CreatedBefore: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        CreatedAfter: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        LastModifiedBefore: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        LastModifiedAfter: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        Schema: optionalKey(
          Schema_Array(SchemaColumn).check(isMinLength(0), isMaxLength(100)),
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

export const ConnectionTypeBrief: Codec<ConnectionTypeBrief> =
  /* @__PURE__ */ suspend(
    (): Codec<ConnectionTypeBrief> =>
      Struct({
        ConnectionType: optionalKey(ConnectionType),
        DisplayName: optionalKey(DisplayName),
        Vendor: optionalKey(Vendor),
        Description: optionalKey(Description),
        Categories: optionalKey(Schema_Array(Schema_String)),
        Capabilities: optionalKey(Capabilities),
        LogoUrl: optionalKey(Schema_String),
        ConnectionTypeVariants: optionalKey(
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

export const CompactionConfiguration: Codec<CompactionConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<CompactionConfiguration> =>
      Struct({
        icebergConfiguration: optionalKey(IcebergCompactionConfiguration),
      }).annotate({ identifier: "CompactionConfiguration" }),
  );

export type CompactionConfiguration = {
  readonly icebergConfiguration?: IcebergCompactionConfiguration;
};

export const Column: Codec<Column> = /* @__PURE__ */ suspend(
  (): Codec<Column> =>
    Struct({
      Name: NameString,
      Type: optionalKey(ColumnTypeString),
      Comment: optionalKey(CommentString),
      Parameters: optionalKey(ParametersMap),
    }).annotate({ identifier: "Column" }),
);

export type Column = {
  readonly Name: NameString;
  readonly Type?: ColumnTypeString;
  readonly Comment?: CommentString;
  readonly Parameters?: ParametersMap;
};

export const SerDeInfo: Codec<SerDeInfo> = /* @__PURE__ */ suspend(
  (): Codec<SerDeInfo> =>
    Struct({
      Name: optionalKey(NameString),
      SerializationLibrary: optionalKey(NameString),
      Parameters: optionalKey(ParametersMap),
    }).annotate({ identifier: "SerDeInfo" }),
);

export type SerDeInfo = {
  readonly Name?: NameString;
  readonly SerializationLibrary?: NameString;
  readonly Parameters?: ParametersMap;
};

export const IcebergOptimizationProperties: Codec<IcebergOptimizationProperties> =
  /* @__PURE__ */ suspend(
    (): Codec<IcebergOptimizationProperties> =>
      Struct({
        RoleArn: optionalKey(IAMRoleArn),
        Compaction: optionalKey(ParametersMap),
        Retention: optionalKey(ParametersMap),
        OrphanFileDeletion: optionalKey(ParametersMap),
      }).annotate({ identifier: "IcebergOptimizationProperties" }),
  );

export type IcebergOptimizationProperties = {
  readonly RoleArn?: IAMRoleArn;
  readonly Compaction?: ParametersMap;
  readonly Retention?: ParametersMap;
  readonly OrphanFileDeletion?: ParametersMap;
};

export const IcebergOptimizationPropertiesOutput: Codec<IcebergOptimizationPropertiesOutput> =
  /* @__PURE__ */ suspend(
    (): Codec<IcebergOptimizationPropertiesOutput> =>
      Struct({
        RoleArn: optionalKey(IAMRoleArn),
        Compaction: optionalKey(ParametersMap),
        Retention: optionalKey(ParametersMap),
        OrphanFileDeletion: optionalKey(ParametersMap),
        LastUpdatedTime: optionalKey(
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

export const QuerySessionContext: Codec<QuerySessionContext> =
  /* @__PURE__ */ suspend(
    (): Codec<QuerySessionContext> =>
      Struct({
        QueryId: optionalKey(HashString),
        QueryStartTime: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        ClusterId: optionalKey(Schema_String),
        QueryAuthorizationId: optionalKey(HashString),
        AdditionalContext: optionalKey(AdditionalContextMap),
      }).annotate({ identifier: "QuerySessionContext" }),
  );

export type QuerySessionContext = {
  readonly QueryId?: HashString;
  readonly QueryStartTime?: typeof Schema_Number.Type;
  readonly ClusterId?: typeof Schema_String.Type;
  readonly QueryAuthorizationId?: HashString;
  readonly AdditionalContext?: AdditionalContextMap;
};

export const CrawlerTargets: Codec<CrawlerTargets> = /* @__PURE__ */ suspend(
  (): Codec<CrawlerTargets> =>
    Struct({
      S3Targets: optionalKey(Schema_Array(S3Target)),
      JdbcTargets: optionalKey(Schema_Array(JdbcTarget)),
      MongoDBTargets: optionalKey(Schema_Array(MongoDBTarget)),
      DynamoDBTargets: optionalKey(Schema_Array(DynamoDBTarget)),
      CatalogTargets: optionalKey(Schema_Array(CatalogTarget)),
      DeltaTargets: optionalKey(Schema_Array(DeltaTarget)),
      IcebergTargets: optionalKey(Schema_Array(IcebergTarget)),
      HudiTargets: optionalKey(Schema_Array(HudiTarget)),
      LineageTargets: optionalKey(Schema_Array(LineageTarget)),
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
  readonly LineageTargets?: ReadonlyArray<LineageTarget>;
};

export const TransformEncryption: Codec<TransformEncryption> =
  /* @__PURE__ */ suspend(
    (): Codec<TransformEncryption> =>
      Struct({
        MlUserDataEncryption: optionalKey(MLUserDataEncryption),
        TaskRunSecurityConfigurationName: optionalKey(NameString),
      }).annotate({ identifier: "TransformEncryption" }),
  );

export type TransformEncryption = {
  readonly MlUserDataEncryption?: MLUserDataEncryption;
  readonly TaskRunSecurityConfigurationName?: NameString;
};

export const EncryptionConfiguration: Codec<EncryptionConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<EncryptionConfiguration> =>
      Struct({
        S3Encryption: optionalKey(Schema_Array(S3Encryption)),
        CloudWatchEncryption: optionalKey(CloudWatchEncryption),
        JobBookmarksEncryption: optionalKey(JobBookmarksEncryption),
        DataQualityEncryption: optionalKey(DataQualityEncryption),
      }).annotate({ identifier: "EncryptionConfiguration" }),
  );

export type EncryptionConfiguration = {
  readonly S3Encryption?: ReadonlyArray<S3Encryption>;
  readonly CloudWatchEncryption?: CloudWatchEncryption;
  readonly JobBookmarksEncryption?: JobBookmarksEncryption;
  readonly DataQualityEncryption?: DataQualityEncryption;
};

export const IcebergSchema: Codec<IcebergSchema> = /* @__PURE__ */ suspend(
  (): Codec<IcebergSchema> =>
    Struct({
      SchemaId: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
      ),
      IdentifierFieldIds: optionalKey(
        Schema_Array(
          Schema_Number.annotate({ format: "int32", default: 0 }).check(
            isInt(),
          ),
        ),
      ),
      Type: optionalKey(IcebergStructTypeEnum),
      Fields: Schema_Array(IcebergStructField),
    }).annotate({ identifier: "IcebergSchema" }),
);

export type IcebergSchema = {
  readonly SchemaId?: typeof Schema_Number.Type;
  readonly IdentifierFieldIds?: ReadonlyArray<typeof Schema_Number.Type>;
  readonly Type?: IcebergStructTypeEnum;
  readonly Fields: ReadonlyArray<IcebergStructField>;
};

export const Predicate: Codec<Predicate> = /* @__PURE__ */ suspend(
  (): Codec<Predicate> =>
    Struct({
      Logical: optionalKey(Logical),
      Conditions: optionalKey(
        Schema_Array(Condition).check(isMinLength(0), isMaxLength(500)),
      ),
    }).annotate({ identifier: "Predicate" }),
);

export type Predicate = {
  readonly Logical?: Logical;
  readonly Conditions?: ReadonlyArray<Condition>;
};

export const CrawlerNodeDetails: Codec<CrawlerNodeDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<CrawlerNodeDetails> =>
      Struct({
        Crawls: optionalKey(Schema_Array(Crawl)),
      }).annotate({ identifier: "CrawlerNodeDetails" }),
  );

export type CrawlerNodeDetails = {
  readonly Crawls?: ReadonlyArray<Crawl>;
};

export const UserDefinedFunctionInput: Codec<UserDefinedFunctionInput> =
  /* @__PURE__ */ suspend(
    (): Codec<UserDefinedFunctionInput> =>
      Struct({
        FunctionName: optionalKey(NameString),
        ClassName: optionalKey(NameString),
        OwnerName: optionalKey(NameString),
        FunctionType: optionalKey(FunctionType),
        OwnerType: optionalKey(PrincipalType),
        ResourceUris: optionalKey(
          Schema_Array(ResourceUri).check(isMinLength(0), isMaxLength(1000)),
        ),
        ArtifactLocation: optionalKey(URI),
        GovernanceMode: optionalKey(GovernanceMode),
      }).annotate({ identifier: "UserDefinedFunctionInput" }),
  );

export type UserDefinedFunctionInput = {
  readonly FunctionName?: NameString;
  readonly ClassName?: NameString;
  readonly OwnerName?: NameString;
  readonly FunctionType?: FunctionType;
  readonly OwnerType?: PrincipalType;
  readonly ResourceUris?: ReadonlyArray<ResourceUri>;
  readonly ArtifactLocation?: URI;
  readonly GovernanceMode?: GovernanceMode;
};

export const UserDefinedFunction: Codec<UserDefinedFunction> =
  /* @__PURE__ */ suspend(
    (): Codec<UserDefinedFunction> =>
      Struct({
        FunctionName: optionalKey(NameString),
        DatabaseName: optionalKey(NameString),
        ClassName: optionalKey(NameString),
        OwnerName: optionalKey(NameString),
        FunctionType: optionalKey(FunctionType),
        OwnerType: optionalKey(PrincipalType),
        CreateTime: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        ResourceUris: optionalKey(
          Schema_Array(ResourceUri).check(isMinLength(0), isMaxLength(1000)),
        ),
        ArtifactLocation: optionalKey(URI),
        GovernanceMode: optionalKey(GovernanceMode),
        CatalogId: optionalKey(CatalogIdString),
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
  readonly ArtifactLocation?: URI;
  readonly GovernanceMode?: GovernanceMode;
  readonly CatalogId?: CatalogIdString;
};

export const IterableFormMap: Codec<IterableFormMap> = /* @__PURE__ */ suspend(
  (): Codec<IterableFormMap> =>
    Schema_Record(Schema_String, IterableFormEntry).check(
      isPropertyNames(Schema_String).annotate({
        identifier: "IterableFormMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type IterableFormMap = Readonly<
  Record<typeof Schema_String.Type, IterableFormEntry>
>;

export const ColumnStatisticsTaskSettings: Codec<ColumnStatisticsTaskSettings> =
  /* @__PURE__ */ suspend(
    (): Codec<ColumnStatisticsTaskSettings> =>
      Struct({
        DatabaseName: optionalKey(Schema_String),
        TableName: optionalKey(Schema_String),
        Schedule: optionalKey(Schedule),
        ColumnNameList: optionalKey(Schema_Array(NameString)),
        CatalogID: optionalKey(CatalogIdString),
        Role: optionalKey(Schema_String),
        SampleSize: optionalKey(
          Schema_Number.annotate({ format: "double", default: 0 }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
        SecurityConfiguration: optionalKey(CrawlerSecurityConfiguration),
        ScheduleType: optionalKey(ScheduleType),
        SettingSource: optionalKey(SettingSource),
        LastExecutionAttempt: optionalKey(ExecutionAttempt),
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

export const DataCatalogEncryptionSettings: Codec<DataCatalogEncryptionSettings> =
  /* @__PURE__ */ suspend(
    (): Codec<DataCatalogEncryptionSettings> =>
      Struct({
        EncryptionAtRest: optionalKey(EncryptionAtRest),
        ConnectionPasswordEncryption: optionalKey(ConnectionPasswordEncryption),
      }).annotate({ identifier: "DataCatalogEncryptionSettings" }),
  );

export type DataCatalogEncryptionSettings = {
  readonly EncryptionAtRest?: EncryptionAtRest;
  readonly ConnectionPasswordEncryption?: ConnectionPasswordEncryption;
};

export const S3TablesConfigurationResult: Codec<S3TablesConfigurationResult> =
  /* @__PURE__ */ suspend(
    (): Codec<S3TablesConfigurationResult> =>
      Struct({
        TableBucketArn: optionalKey(Schema_String),
        EncryptionConfiguration: optionalKey(ExportEncryptionConfiguration),
      }).annotate({ identifier: "S3TablesConfigurationResult" }),
  );

export type S3TablesConfigurationResult = {
  readonly TableBucketArn?: typeof Schema_String.Type;
  readonly EncryptionConfiguration?: ExportEncryptionConfiguration;
};

export const S3TablesConfiguration: Codec<S3TablesConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<S3TablesConfiguration> =>
      Struct({
        EncryptionConfiguration: optionalKey(ExportEncryptionConfiguration),
      }).annotate({ identifier: "S3TablesConfiguration" }),
  );

export type S3TablesConfiguration = {
  readonly EncryptionConfiguration?: ExportEncryptionConfiguration;
};

export const AssetsExportResult: Codec<AssetsExportResult> =
  /* @__PURE__ */ suspend(
    (): Codec<AssetsExportResult> =>
      Struct({
        S3TablesExport: optionalKey(ExportSetting),
        S3TablesExportState: optionalKey(S3TablesExportState),
      }).annotate({ identifier: "AssetsExportResult" }),
  );

export type AssetsExportResult = {
  readonly S3TablesExport?: ExportSetting;
  readonly S3TablesExportState?: S3TablesExportState;
};

export const LineageExportResult: Codec<LineageExportResult> =
  /* @__PURE__ */ suspend(
    (): Codec<LineageExportResult> =>
      Struct({
        S3TablesExport: optionalKey(ExportSetting),
        S3TablesExportState: optionalKey(S3TablesExportState),
      }).annotate({ identifier: "LineageExportResult" }),
  );

export type LineageExportResult = {
  readonly S3TablesExport?: ExportSetting;
  readonly S3TablesExportState?: S3TablesExportState;
};

export const DataQualityExportResult: Codec<DataQualityExportResult> =
  /* @__PURE__ */ suspend(
    (): Codec<DataQualityExportResult> =>
      Struct({
        S3TablesExport: optionalKey(ExportSetting),
        S3TablesExportState: optionalKey(S3TablesExportState),
      }).annotate({ identifier: "DataQualityExportResult" }),
  );

export type DataQualityExportResult = {
  readonly S3TablesExport?: ExportSetting;
  readonly S3TablesExportState?: S3TablesExportState;
};

export const DataQualityObservation: Codec<DataQualityObservation> =
  /* @__PURE__ */ suspend(
    (): Codec<DataQualityObservation> =>
      Struct({
        Description: optionalKey(DataQualityObservationDescription),
        MetricBasedObservation: optionalKey(MetricBasedObservation),
      }).annotate({ identifier: "DataQualityObservation" }),
  );

export type DataQualityObservation = {
  readonly Description?: DataQualityObservationDescription;
  readonly MetricBasedObservation?: MetricBasedObservation;
};

export const Statement: Codec<Statement> = /* @__PURE__ */ suspend(
  (): Codec<Statement> =>
    Struct({
      Id: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
      ),
      Code: optionalKey(Schema_String),
      State: optionalKey(StatementState),
      Output: optionalKey(StatementOutput),
      Progress: optionalKey(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
      StartedOn: optionalKey(
        Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
      ),
      CompletedOn: optionalKey(
        Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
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

export const TableOptimizerRun: Codec<TableOptimizerRun> =
  /* @__PURE__ */ suspend(
    (): Codec<TableOptimizerRun> =>
      Struct({
        eventType: optionalKey(TableOptimizerEventType),
        startTimestamp: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        endTimestamp: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        metrics: optionalKey(RunMetrics),
        error: optionalKey(Schema_String),
        compactionMetrics: optionalKey(CompactionMetrics),
        compactionStrategy: optionalKey(CompactionStrategy),
        retentionMetrics: optionalKey(RetentionMetrics),
        orphanFileDeletionMetrics: optionalKey(OrphanFileDeletionMetrics),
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

export const ConnectionPropertiesConfiguration: Codec<ConnectionPropertiesConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<ConnectionPropertiesConfiguration> =>
      Struct({
        Url: optionalKey(ConnectorProperty),
        AdditionalRequestParameters: optionalKey(
          Schema_Array(ConnectorProperty),
        ),
      }).annotate({ identifier: "ConnectionPropertiesConfiguration" }),
  );

export type ConnectionPropertiesConfiguration = {
  readonly Url?: ConnectorProperty;
  readonly AdditionalRequestParameters?: ReadonlyArray<ConnectorProperty>;
};

export const BasicAuthenticationProperties: Codec<BasicAuthenticationProperties> =
  /* @__PURE__ */ suspend(
    (): Codec<BasicAuthenticationProperties> =>
      Struct({
        Username: optionalKey(ConnectorProperty),
        Password: optionalKey(ConnectorProperty),
      }).annotate({ identifier: "BasicAuthenticationProperties" }),
  );

export type BasicAuthenticationProperties = {
  readonly Username?: ConnectorProperty;
  readonly Password?: ConnectorProperty;
};

export const CustomAuthenticationProperties: Codec<CustomAuthenticationProperties> =
  /* @__PURE__ */ suspend(
    (): Codec<CustomAuthenticationProperties> =>
      Struct({
        AuthenticationParameters: Schema_Array(ConnectorProperty),
      }).annotate({ identifier: "CustomAuthenticationProperties" }),
  );

export type CustomAuthenticationProperties = {
  readonly AuthenticationParameters: ReadonlyArray<ConnectorProperty>;
};

export const ClientCredentialsProperties: Codec<ClientCredentialsProperties> =
  /* @__PURE__ */ suspend(
    (): Codec<ClientCredentialsProperties> =>
      Struct({
        TokenUrl: optionalKey(ConnectorProperty),
        RequestMethod: optionalKey(HTTPMethod),
        ContentType: optionalKey(ContentType),
        ClientId: optionalKey(ConnectorProperty),
        ClientSecret: optionalKey(ConnectorProperty),
        Scope: optionalKey(ConnectorProperty),
        TokenUrlParameters: optionalKey(Schema_Array(ConnectorProperty)),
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

export const JWTBearerProperties: Codec<JWTBearerProperties> =
  /* @__PURE__ */ suspend(
    (): Codec<JWTBearerProperties> =>
      Struct({
        TokenUrl: optionalKey(ConnectorProperty),
        RequestMethod: optionalKey(HTTPMethod),
        ContentType: optionalKey(ContentType),
        JwtToken: optionalKey(ConnectorProperty),
        TokenUrlParameters: optionalKey(Schema_Array(ConnectorProperty)),
      }).annotate({ identifier: "JWTBearerProperties" }),
  );

export type JWTBearerProperties = {
  readonly TokenUrl?: ConnectorProperty;
  readonly RequestMethod?: HTTPMethod;
  readonly ContentType?: ContentType;
  readonly JwtToken?: ConnectorProperty;
  readonly TokenUrlParameters?: ReadonlyArray<ConnectorProperty>;
};

export const ConnectorAuthorizationCodeProperties: Codec<ConnectorAuthorizationCodeProperties> =
  /* @__PURE__ */ suspend(
    (): Codec<ConnectorAuthorizationCodeProperties> =>
      Struct({
        AuthorizationCodeUrl: optionalKey(ConnectorProperty),
        AuthorizationCode: optionalKey(ConnectorProperty),
        RedirectUri: optionalKey(ConnectorProperty),
        TokenUrl: optionalKey(ConnectorProperty),
        RequestMethod: optionalKey(HTTPMethod),
        ContentType: optionalKey(ContentType),
        ClientId: optionalKey(ConnectorProperty),
        ClientSecret: optionalKey(ConnectorProperty),
        Scope: optionalKey(ConnectorProperty),
        Prompt: optionalKey(ConnectorProperty),
        TokenUrlParameters: optionalKey(Schema_Array(ConnectorProperty)),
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

export const PrincipalPermissions: Codec<PrincipalPermissions> =
  /* @__PURE__ */ suspend(
    (): Codec<PrincipalPermissions> =>
      Struct({
        Principal: optionalKey(DataLakePrincipal),
        Permissions: optionalKey(Schema_Array(Permission)),
      }).annotate({ identifier: "PrincipalPermissions" }),
  );

export type PrincipalPermissions = {
  readonly Principal?: DataLakePrincipal;
  readonly Permissions?: ReadonlyArray<Permission>;
};

export const DynamoDBCatalogSource: Codec<DynamoDBCatalogSource> =
  /* @__PURE__ */ suspend(
    (): Codec<DynamoDBCatalogSource> =>
      Struct({
        Name: NodeName,
        Database: EnclosedInStringProperty,
        Table: EnclosedInStringProperty,
        PitrEnabled: optionalKey(Schema_Boolean),
        AdditionalOptions: optionalKey(DDBELTCatalogAdditionalOptions),
      }).annotate({ identifier: "DynamoDBCatalogSource" }),
  );

export type DynamoDBCatalogSource = {
  readonly Name: NodeName;
  readonly Database: EnclosedInStringProperty;
  readonly Table: EnclosedInStringProperty;
  readonly PitrEnabled?: typeof Schema_Boolean.Type;
  readonly AdditionalOptions?: DDBELTCatalogAdditionalOptions;
};

export const RedshiftTarget: Codec<RedshiftTarget> = /* @__PURE__ */ suspend(
  (): Codec<RedshiftTarget> =>
    Struct({
      Name: NodeName,
      Inputs: Schema_Array(NodeId).check(isMinLength(1), isMaxLength(1)),
      Database: EnclosedInStringProperty,
      Table: EnclosedInStringProperty,
      RedshiftTmpDir: optionalKey(EnclosedInStringProperty),
      TmpDirIAMRole: optionalKey(EnclosedInStringProperty),
      UpsertRedshiftOptions: optionalKey(UpsertRedshiftTargetOptions),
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

export const ApplyMapping: Codec<ApplyMapping> = /* @__PURE__ */ suspend(
  (): Codec<ApplyMapping> =>
    Struct({
      Name: NodeName,
      Inputs: Schema_Array(NodeId).check(isMinLength(1), isMaxLength(1)),
      Mapping: Schema_Array(Mapping),
    }).annotate({ identifier: "ApplyMapping" }),
);

export type ApplyMapping = {
  readonly Name: NodeName;
  readonly Inputs: ReadonlyArray<NodeId>;
  readonly Mapping: ReadonlyArray<Mapping>;
};

export const Join: Codec<Join> = /* @__PURE__ */ suspend(
  (): Codec<Join> =>
    Struct({
      Name: NodeName,
      Inputs: Schema_Array(NodeId).check(isMinLength(2), isMaxLength(2)),
      JoinType: JoinType,
      Columns: Schema_Array(JoinColumn).check(isMinLength(2), isMaxLength(2)),
    }).annotate({ identifier: "Join" }),
);

export type Join = {
  readonly Name: NodeName;
  readonly Inputs: ReadonlyArray<NodeId>;
  readonly JoinType: JoinType;
  readonly Columns: ReadonlyArray<JoinColumn>;
};

export const DirectKafkaSource: Codec<DirectKafkaSource> =
  /* @__PURE__ */ suspend(
    (): Codec<DirectKafkaSource> =>
      Struct({
        Name: NodeName,
        StreamingOptions: optionalKey(KafkaStreamingSourceOptions),
        WindowSize: optionalKey(
          Schema_Number.annotate({ format: "int32" }).check(
            isInt(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        DetectSchema: optionalKey(Schema_Boolean),
        DataPreviewOptions: optionalKey(StreamingDataPreviewOptions),
      }).annotate({ identifier: "DirectKafkaSource" }),
  );

export type DirectKafkaSource = {
  readonly Name: NodeName;
  readonly StreamingOptions?: KafkaStreamingSourceOptions;
  readonly WindowSize?: typeof Schema_Number.Type;
  readonly DetectSchema?: typeof Schema_Boolean.Type;
  readonly DataPreviewOptions?: StreamingDataPreviewOptions;
};

export const CatalogKafkaSource: Codec<CatalogKafkaSource> =
  /* @__PURE__ */ suspend(
    (): Codec<CatalogKafkaSource> =>
      Struct({
        Name: NodeName,
        WindowSize: optionalKey(
          Schema_Number.annotate({ format: "int32" }).check(
            isInt(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        DetectSchema: optionalKey(Schema_Boolean),
        Table: EnclosedInStringProperty,
        Database: EnclosedInStringProperty,
        StreamingOptions: optionalKey(KafkaStreamingSourceOptions),
        DataPreviewOptions: optionalKey(StreamingDataPreviewOptions),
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

export const AmazonRedshiftNodeData: Codec<AmazonRedshiftNodeData> =
  /* @__PURE__ */ suspend(
    (): Codec<AmazonRedshiftNodeData> =>
      Struct({
        AccessType: optionalKey(GenericLimitedString),
        SourceType: optionalKey(GenericLimitedString),
        Connection: optionalKey(Option),
        Schema: optionalKey(Option),
        Table: optionalKey(Option),
        CatalogDatabase: optionalKey(Option),
        CatalogTable: optionalKey(Option),
        CatalogRedshiftSchema: optionalKey(Schema_String),
        CatalogRedshiftTable: optionalKey(Schema_String),
        TempDir: optionalKey(EnclosedInStringProperty),
        IamRole: optionalKey(Option),
        AdvancedOptions: optionalKey(
          Schema_Array(AmazonRedshiftAdvancedOption),
        ),
        SampleQuery: optionalKey(Schema_String),
        PreAction: optionalKey(Schema_String),
        PostAction: optionalKey(Schema_String),
        Action: optionalKey(Schema_String),
        TablePrefix: optionalKey(GenericLimitedString),
        Upsert: optionalKey(Schema_Boolean.annotate({ default: false })),
        MergeAction: optionalKey(GenericLimitedString),
        MergeWhenMatched: optionalKey(GenericLimitedString),
        MergeWhenNotMatched: optionalKey(GenericLimitedString),
        MergeClause: optionalKey(Schema_String),
        CrawlerConnection: optionalKey(Schema_String),
        TableSchema: optionalKey(Schema_Array(Option)),
        StagingTable: optionalKey(Schema_String),
        SelectedColumns: optionalKey(Schema_Array(Option)),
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

export const SnowflakeNodeData: Codec<SnowflakeNodeData> =
  /* @__PURE__ */ suspend(
    (): Codec<SnowflakeNodeData> =>
      Struct({
        SourceType: optionalKey(GenericLimitedString),
        Connection: optionalKey(Option),
        Schema: optionalKey(Schema_String),
        Table: optionalKey(Schema_String),
        Database: optionalKey(Schema_String),
        TempDir: optionalKey(EnclosedInStringProperty),
        IamRole: optionalKey(Option),
        AdditionalOptions: optionalKey(AdditionalOptions),
        SampleQuery: optionalKey(Schema_String),
        PreAction: optionalKey(Schema_String),
        PostAction: optionalKey(Schema_String),
        Action: optionalKey(Schema_String),
        Upsert: optionalKey(Schema_Boolean.annotate({ default: false })),
        MergeAction: optionalKey(GenericLimitedString),
        MergeWhenMatched: optionalKey(GenericLimitedString),
        MergeWhenNotMatched: optionalKey(GenericLimitedString),
        MergeClause: optionalKey(Schema_String),
        StagingTable: optionalKey(Schema_String),
        SelectedColumns: optionalKey(Schema_Array(Option)),
        AutoPushdown: optionalKey(Schema_Boolean.annotate({ default: false })),
        TableSchema: optionalKey(Schema_Array(Option)),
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

export const NullValueField: Codec<NullValueField> = /* @__PURE__ */ suspend(
  (): Codec<NullValueField> =>
    Struct({
      Value: EnclosedInStringProperty,
      Datatype: Datatype,
    }).annotate({ identifier: "NullValueField" }),
);

export type NullValueField = {
  readonly Value: EnclosedInStringProperty;
  readonly Datatype: Datatype;
};

export const ViewDefinitionInput: Codec<ViewDefinitionInput> =
  /* @__PURE__ */ suspend(
    (): Codec<ViewDefinitionInput> =>
      Struct({
        IsProtected: optionalKey(Schema_Boolean),
        IsManaged: optionalKey(Schema_Boolean),
        Definer: optionalKey(ArnString),
        Representations: optionalKey(
          Schema_Array(ViewRepresentationInput).check(
            isMinLength(1),
            isMaxLength(10),
          ),
        ),
        ViewVersionId: optionalKey(
          Schema_Number.annotate({ format: "int64", default: 0 }).check(
            isInt(),
            isGreaterThanOrEqualTo(-1).annotate({
              expected: "a value greater than or equal to -1",
            }),
          ),
        ),
        ViewVersionToken: optionalKey(VersionString),
        RefreshSeconds: optionalKey(
          Schema_Number.annotate({ format: "int64" }).check(isInt()),
        ),
        LastRefreshType: optionalKey(LastRefreshType),
        SubObjects: optionalKey(
          Schema_Array(ArnString).check(isMinLength(0), isMaxLength(10)),
        ),
        SubObjectVersionIds: optionalKey(
          Schema_Array(
            Schema_Number.annotate({ format: "int64", default: 0 }).check(
              isInt(),
              isGreaterThanOrEqualTo(-1).annotate({
                expected: "a value greater than or equal to -1",
              }),
            ),
          ).check(isMinLength(0), isMaxLength(250)),
        ),
        SubObjectsStatistics: optionalKey(
          Schema_Array(SubObjectStatistics).check(
            isMinLength(0),
            isMaxLength(250),
          ),
        ),
        SparkPipelineInfo: optionalKey(SparkPipelineInfoMap),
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

export const ViewDefinition: Codec<ViewDefinition> = /* @__PURE__ */ suspend(
  (): Codec<ViewDefinition> =>
    Struct({
      IsProtected: optionalKey(Schema_Boolean),
      IsManaged: optionalKey(Schema_Boolean),
      Definer: optionalKey(ArnString),
      ViewVersionId: optionalKey(
        Schema_Number.annotate({ format: "int64", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(-1).annotate({
            expected: "a value greater than or equal to -1",
          }),
        ),
      ),
      ViewVersionToken: optionalKey(HashString),
      RefreshSeconds: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(isInt()),
      ),
      LastRefreshType: optionalKey(LastRefreshType),
      SubObjects: optionalKey(
        Schema_Array(ArnString).check(isMinLength(0), isMaxLength(10)),
      ),
      SubObjectVersionIds: optionalKey(
        Schema_Array(
          Schema_Number.annotate({ format: "int64", default: 0 }).check(
            isInt(),
            isGreaterThanOrEqualTo(-1).annotate({
              expected: "a value greater than or equal to -1",
            }),
          ),
        ).check(isMinLength(0), isMaxLength(250)),
      ),
      SubObjectsStatistics: optionalKey(
        Schema_Array(SubObjectStatistics).check(
          isMinLength(0),
          isMaxLength(250),
        ),
      ),
      Representations: optionalKey(
        Schema_Array(ViewRepresentation).check(
          isMinLength(1),
          isMaxLength(1000),
        ),
      ),
      SparkPipelineInfo: optionalKey(SparkPipelineInfoMap),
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

export const ConfigurationMap: Codec<ConfigurationMap> =
  /* @__PURE__ */ suspend(
    (): Codec<ConfigurationMap> =>
      Schema_Record(Schema_String, ConfigurationObject).check(
        isPropertyNames(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_4,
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

export const Property: Codec<Property> = /* @__PURE__ */ suspend(
  (): Codec<Property> =>
    Struct({
      Name: PropertyName,
      Description: PropertyDescriptionString,
      Required: Schema_Boolean,
      DefaultValue: optionalKey(Schema_String),
      PropertyTypes: Schema_Array(PropertyType).annotate({ default: [] }),
      AllowedValues: optionalKey(Schema_Array(AllowedValue)),
      DataOperationScopes: optionalKey(Schema_Array(DataOperation)),
      KeyOverride: optionalKey(Schema_String),
      PropertyLocation: optionalKey(PropertyLocation),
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

export const ExtractedParameter: Codec<ExtractedParameter> =
  /* @__PURE__ */ suspend(
    (): Codec<ExtractedParameter> =>
      Struct({
        Key: optionalKey(ConnectorPropertyKey),
        DefaultValue: optionalKey(DefaultValue),
        PropertyLocation: optionalKey(PropertyLocation),
        Value: optionalKey(ResponseExtractionMapping),
      }).annotate({ identifier: "ExtractedParameter" }),
  );

export type ExtractedParameter = {
  readonly Key?: ConnectorPropertyKey;
  readonly DefaultValue?: DefaultValue;
  readonly PropertyLocation?: PropertyLocation;
  readonly Value?: ResponseExtractionMapping;
};

export const FieldDefinition: Codec<FieldDefinition> = /* @__PURE__ */ suspend(
  (): Codec<FieldDefinition> =>
    Struct({
      Name: Schema_String,
      FieldDataType: FieldDataType,
      ResponseDateFormat: optionalKey(Schema_String),
      IsPartitionable: optionalKey(Schema_Boolean),
      IsNullable: optionalKey(Schema_Boolean),
      IsQueryable: optionalKey(Schema_Boolean),
      IsOrderable: optionalKey(Schema_Boolean),
      FilterOverrides: optionalKey(FilterOverrides),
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

export const ColumnStatisticsData: Codec<ColumnStatisticsData> =
  /* @__PURE__ */ suspend(
    (): Codec<ColumnStatisticsData> =>
      Struct({
        Type: ColumnStatisticsType,
        BooleanColumnStatisticsData: optionalKey(BooleanColumnStatisticsData),
        DateColumnStatisticsData: optionalKey(DateColumnStatisticsData),
        DecimalColumnStatisticsData: optionalKey(DecimalColumnStatisticsData),
        DoubleColumnStatisticsData: optionalKey(DoubleColumnStatisticsData),
        LongColumnStatisticsData: optionalKey(LongColumnStatisticsData),
        StringColumnStatisticsData: optionalKey(StringColumnStatisticsData),
        BinaryColumnStatisticsData: optionalKey(BinaryColumnStatisticsData),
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

export const SearchAttributeFilter: Codec<SearchAttributeFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<SearchAttributeFilter> =>
      Struct({
        Attribute: SearchAttribute,
        Comparator: optionalKey(SearchFilterComparator),
        Value: optionalKey(SearchFilterValue),
      }).annotate({ identifier: "SearchAttributeFilter" }),
  );

export type SearchAttributeFilter = {
  readonly Attribute: SearchAttribute;
  readonly Comparator?: SearchFilterComparator;
  readonly Value?: SearchFilterValue;
};

export const SearchMapFilter: Codec<SearchMapFilter> = /* @__PURE__ */ suspend(
  (): Codec<SearchMapFilter> =>
    Struct({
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

export const OAuth2Properties: Codec<OAuth2Properties> =
  /* @__PURE__ */ suspend(
    (): Codec<OAuth2Properties> =>
      Struct({
        OAuth2GrantType: optionalKey(OAuth2GrantType),
        OAuth2ClientApplication: optionalKey(OAuth2ClientApplication),
        TokenUrl: optionalKey(TokenUrl),
        TokenUrlParametersMap: optionalKey(TokenUrlParametersMap),
      }).annotate({ identifier: "OAuth2Properties" }),
  );

export type OAuth2Properties = {
  readonly OAuth2GrantType?: OAuth2GrantType;
  readonly OAuth2ClientApplication?: OAuth2ClientApplication;
  readonly TokenUrl?: TokenUrl;
  readonly TokenUrlParametersMap?: TokenUrlParametersMap;
};

export const OAuth2PropertiesInput: Codec<OAuth2PropertiesInput> =
  /* @__PURE__ */ suspend(
    (): Codec<OAuth2PropertiesInput> =>
      Struct({
        OAuth2GrantType: optionalKey(OAuth2GrantType),
        OAuth2ClientApplication: optionalKey(OAuth2ClientApplication),
        TokenUrl: optionalKey(TokenUrl),
        TokenUrlParametersMap: optionalKey(TokenUrlParametersMap),
        AuthorizationCodeProperties: optionalKey(AuthorizationCodeProperties),
        OAuth2Credentials: optionalKey(OAuth2Credentials),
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

export const S3CatalogTarget: Codec<S3CatalogTarget> = /* @__PURE__ */ suspend(
  (): Codec<S3CatalogTarget> =>
    Struct({
      Name: NodeName,
      Inputs: Schema_Array(NodeId).check(isMinLength(1), isMaxLength(1)),
      PartitionKeys: optionalKey(
        Schema_Array(Schema_Array(EnclosedInStringProperty)),
      ),
      Table: EnclosedInStringProperty,
      Database: EnclosedInStringProperty,
      SchemaChangePolicy: optionalKey(CatalogSchemaChangePolicy),
      AutoDataQuality: optionalKey(AutoDataQuality),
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

export const GovernedCatalogTarget: Codec<GovernedCatalogTarget> =
  /* @__PURE__ */ suspend(
    (): Codec<GovernedCatalogTarget> =>
      Struct({
        Name: NodeName,
        Inputs: Schema_Array(NodeId).check(isMinLength(1), isMaxLength(1)),
        PartitionKeys: optionalKey(
          Schema_Array(Schema_Array(EnclosedInStringProperty)),
        ),
        Table: EnclosedInStringProperty,
        Database: EnclosedInStringProperty,
        SchemaChangePolicy: optionalKey(CatalogSchemaChangePolicy),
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

export const S3IcebergCatalogTarget: Codec<S3IcebergCatalogTarget> =
  /* @__PURE__ */ suspend(
    (): Codec<S3IcebergCatalogTarget> =>
      Struct({
        Name: NodeName,
        Inputs: Schema_Array(NodeId).check(isMinLength(1), isMaxLength(1)),
        PartitionKeys: optionalKey(
          Schema_Array(Schema_Array(EnclosedInStringProperty)),
        ),
        Table: EnclosedInStringProperty,
        Database: EnclosedInStringProperty,
        AdditionalOptions: optionalKey(AdditionalOptions),
        SchemaChangePolicy: optionalKey(CatalogSchemaChangePolicy),
        AutoDataQuality: optionalKey(AutoDataQuality),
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

export const S3GlueParquetTarget: Codec<S3GlueParquetTarget> =
  /* @__PURE__ */ suspend(
    (): Codec<S3GlueParquetTarget> =>
      Struct({
        Name: NodeName,
        Inputs: Schema_Array(NodeId).check(isMinLength(1), isMaxLength(1)),
        PartitionKeys: optionalKey(
          Schema_Array(Schema_Array(EnclosedInStringProperty)),
        ),
        Path: EnclosedInStringProperty,
        Compression: optionalKey(ParquetCompressionType),
        NumberTargetPartitions: optionalKey(Schema_String),
        SchemaChangePolicy: optionalKey(DirectSchemaChangePolicy),
        AutoDataQuality: optionalKey(AutoDataQuality),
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

export const S3HudiDirectTarget: Codec<S3HudiDirectTarget> =
  /* @__PURE__ */ suspend(
    (): Codec<S3HudiDirectTarget> =>
      Struct({
        Name: NodeName,
        Inputs: Schema_Array(NodeId).check(isMinLength(1), isMaxLength(1)),
        Path: EnclosedInStringProperty,
        Compression: HudiTargetCompressionType,
        NumberTargetPartitions: optionalKey(Schema_String),
        PartitionKeys: optionalKey(
          Schema_Array(Schema_Array(EnclosedInStringProperty)),
        ),
        Format: TargetFormat,
        AdditionalOptions: AdditionalOptions,
        SchemaChangePolicy: optionalKey(DirectSchemaChangePolicy),
        AutoDataQuality: optionalKey(AutoDataQuality),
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

export const S3DeltaDirectTarget: Codec<S3DeltaDirectTarget> =
  /* @__PURE__ */ suspend(
    (): Codec<S3DeltaDirectTarget> =>
      Struct({
        Name: NodeName,
        Inputs: Schema_Array(NodeId).check(isMinLength(1), isMaxLength(1)),
        PartitionKeys: optionalKey(
          Schema_Array(Schema_Array(EnclosedInStringProperty)),
        ),
        Path: EnclosedInStringProperty,
        Compression: DeltaTargetCompressionType,
        NumberTargetPartitions: optionalKey(Schema_String),
        Format: TargetFormat,
        AdditionalOptions: optionalKey(AdditionalOptions),
        SchemaChangePolicy: optionalKey(DirectSchemaChangePolicy),
        AutoDataQuality: optionalKey(AutoDataQuality),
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

export const DirectKinesisSource: Codec<DirectKinesisSource> =
  /* @__PURE__ */ suspend(
    (): Codec<DirectKinesisSource> =>
      Struct({
        Name: NodeName,
        WindowSize: optionalKey(
          Schema_Number.annotate({ format: "int32" }).check(
            isInt(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        DetectSchema: optionalKey(Schema_Boolean),
        StreamingOptions: optionalKey(KinesisStreamingSourceOptions),
        DataPreviewOptions: optionalKey(StreamingDataPreviewOptions),
      }).annotate({ identifier: "DirectKinesisSource" }),
  );

export type DirectKinesisSource = {
  readonly Name: NodeName;
  readonly WindowSize?: typeof Schema_Number.Type;
  readonly DetectSchema?: typeof Schema_Boolean.Type;
  readonly StreamingOptions?: KinesisStreamingSourceOptions;
  readonly DataPreviewOptions?: StreamingDataPreviewOptions;
};

export const CatalogKinesisSource: Codec<CatalogKinesisSource> =
  /* @__PURE__ */ suspend(
    (): Codec<CatalogKinesisSource> =>
      Struct({
        Name: NodeName,
        WindowSize: optionalKey(
          Schema_Number.annotate({ format: "int32" }).check(
            isInt(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        DetectSchema: optionalKey(Schema_Boolean),
        Table: EnclosedInStringProperty,
        Database: EnclosedInStringProperty,
        StreamingOptions: optionalKey(KinesisStreamingSourceOptions),
        DataPreviewOptions: optionalKey(StreamingDataPreviewOptions),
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

export const Aggregate: Codec<Aggregate> = /* @__PURE__ */ suspend(
  (): Codec<Aggregate> =>
    Struct({
      Name: NodeName,
      Inputs: Schema_Array(NodeId).check(isMinLength(1), isMaxLength(1)),
      Groups: Schema_Array(Schema_Array(EnclosedInStringProperty)),
      Aggs: Schema_Array(AggregateOperation).check(
        isMinLength(1),
        isMaxLength(30),
      ),
    }).annotate({ identifier: "Aggregate" }),
);

export type Aggregate = {
  readonly Name: NodeName;
  readonly Inputs: ReadonlyArray<NodeId>;
  readonly Groups: ReadonlyArray<ReadonlyArray<EnclosedInStringProperty>>;
  readonly Aggs: ReadonlyArray<AggregateOperation>;
};

export const EvaluateDataQuality: Codec<EvaluateDataQuality> =
  /* @__PURE__ */ suspend(
    (): Codec<EvaluateDataQuality> =>
      Struct({
        Name: NodeName,
        Inputs: Schema_Array(NodeId).check(isMinLength(1), isMaxLength(1)),
        Ruleset: DQDLString,
        Output: optionalKey(DQTransformOutput),
        PublishingOptions: optionalKey(DQResultsPublishingOptions),
        StopJobOnFailureOptions: optionalKey(DQStopJobOnFailureOptions),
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

export const EvaluateDataQualityMultiFrame: Codec<EvaluateDataQualityMultiFrame> =
  /* @__PURE__ */ suspend(
    (): Codec<EvaluateDataQualityMultiFrame> =>
      Struct({
        Name: NodeName,
        Inputs: Schema_Array(NodeId).check(isMinLength(1)),
        AdditionalDataSources: optionalKey(DQDLAliases),
        Ruleset: DQDLString,
        PublishingOptions: optionalKey(DQResultsPublishingOptions),
        AdditionalOptions: optionalKey(DQAdditionalOptions),
        StopJobOnFailureOptions: optionalKey(DQStopJobOnFailureOptions),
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

export const IcebergSortOrder: Codec<IcebergSortOrder> =
  /* @__PURE__ */ suspend(
    (): Codec<IcebergSortOrder> =>
      Struct({
        OrderId: Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
        ),
        Fields: Schema_Array(IcebergSortField),
      }).annotate({ identifier: "IcebergSortOrder" }),
  );

export type IcebergSortOrder = {
  readonly OrderId: typeof Schema_Number.Type;
  readonly Fields: ReadonlyArray<IcebergSortField>;
};

export const GlueSchema: Codec<GlueSchema> = /* @__PURE__ */ suspend(
  (): Codec<GlueSchema> =>
    Struct({
      Columns: optionalKey(Schema_Array(GlueStudioSchemaColumn)),
    }).annotate({ identifier: "GlueSchema" }),
);

export type GlueSchema = {
  readonly Columns?: ReadonlyArray<GlueStudioSchemaColumn>;
};

export const JDBCConnectorOptions: Codec<JDBCConnectorOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<JDBCConnectorOptions> =>
      Struct({
        FilterPredicate: optionalKey(EnclosedInStringProperty),
        PartitionColumn: optionalKey(EnclosedInStringProperty),
        LowerBound: optionalKey(
          Schema_Number.annotate({ format: "int64" }).check(
            isInt(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        UpperBound: optionalKey(
          Schema_Number.annotate({ format: "int64" }).check(
            isInt(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        NumPartitions: optionalKey(
          Schema_Number.annotate({ format: "int64" }).check(
            isInt(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        JobBookmarkKeys: optionalKey(Schema_Array(EnclosedInStringProperty)),
        JobBookmarkKeysSortOrder: optionalKey(EnclosedInStringProperty),
        DataTypeMapping: optionalKey(JDBCDataTypeMapping),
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

export const FilterExpression: Codec<FilterExpression> =
  /* @__PURE__ */ suspend(
    (): Codec<FilterExpression> =>
      Struct({
        Operation: FilterOperation,
        Negated: optionalKey(Schema_Boolean),
        Values: Schema_Array(FilterValue),
      }).annotate({ identifier: "FilterExpression" }),
  );

export type FilterExpression = {
  readonly Operation: FilterOperation;
  readonly Negated?: typeof Schema_Boolean.Type;
  readonly Values: ReadonlyArray<FilterValue>;
};

export const RecipeAction: Codec<RecipeAction> = /* @__PURE__ */ suspend(
  (): Codec<RecipeAction> =>
    Struct({
      Operation: Operation,
      Parameters: optionalKey(ParameterMap),
    }).annotate({ identifier: "RecipeAction" }),
);

export type RecipeAction = {
  readonly Operation: Operation;
  readonly Parameters?: ParameterMap;
};

export const TaskRun: Codec<TaskRun> = /* @__PURE__ */ suspend(
  (): Codec<TaskRun> =>
    Struct({
      TransformId: optionalKey(HashString),
      TaskRunId: optionalKey(HashString),
      Status: optionalKey(TaskStatusType),
      LogGroupName: optionalKey(Schema_String),
      Properties: optionalKey(TaskRunProperties),
      ErrorString: optionalKey(Schema_String),
      StartedOn: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedOn: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CompletedOn: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      ExecutionTime: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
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

export const DataQualityAnalyzerResult: Codec<DataQualityAnalyzerResult> =
  /* @__PURE__ */ suspend(
    (): Codec<DataQualityAnalyzerResult> =>
      Struct({
        Name: optionalKey(NameString),
        Description: optionalKey(DataQualityRuleResultDescription),
        EvaluationMessage: optionalKey(DataQualityRuleResultDescription),
        EvaluatedMetrics: optionalKey(EvaluatedMetricsMap),
        EvaluatedDistributions: optionalKey(EvaluatedDistributionsMap),
      }).annotate({ identifier: "DataQualityAnalyzerResult" }),
  );

export type DataQualityAnalyzerResult = {
  readonly Name?: NameString;
  readonly Description?: DataQualityRuleResultDescription;
  readonly EvaluationMessage?: DataQualityRuleResultDescription;
  readonly EvaluatedMetrics?: EvaluatedMetricsMap;
  readonly EvaluatedDistributions?: EvaluatedDistributionsMap;
};

export const ProfilingResultsOptions: Codec<ProfilingResultsOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<ProfilingResultsOptions> =>
      Struct({
        WriteProfilingResultsEnabled: optionalKey(Schema_Boolean),
        CatalogTableConfig: optionalKey(CatalogTableConfigOptions),
        DistributionResults: optionalKey(DistributionResultsOptions),
      }).annotate({ identifier: "ProfilingResultsOptions" }),
  );

export type ProfilingResultsOptions = {
  readonly WriteProfilingResultsEnabled?: typeof Schema_Boolean.Type;
  readonly CatalogTableConfig?: CatalogTableConfigOptions;
  readonly DistributionResults?: DistributionResultsOptions;
};

export const EvaluationMetrics: Codec<EvaluationMetrics> =
  /* @__PURE__ */ suspend(
    (): Codec<EvaluationMetrics> =>
      Struct({
        TransformType: TransformType,
        FindMatchesMetrics: optionalKey(FindMatchesMetrics),
      }).annotate({ identifier: "EvaluationMetrics" }),
  );

export type EvaluationMetrics = {
  readonly TransformType: TransformType;
  readonly FindMatchesMetrics?: FindMatchesMetrics;
};

export const DataQualityEvaluationConfigListDetails: Codec<DataQualityEvaluationConfigListDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<DataQualityEvaluationConfigListDetails> =>
      Struct({
        Name: optionalKey(NameString),
        EvaluationRunMode: optionalKey(DataQualityEvaluationRunMode),
        CreatedOn: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        LastModifiedOn: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        Level: optionalKey(DataQualityEvaluationConfigLevel),
        DataSource: optionalKey(DataQualityEvaluationConfigListDataSource),
        RulesetName: optionalKey(NameString),
        ManagedRulesetName: optionalKey(
          DataQualityEvaluationConfigManagedRuleset,
        ),
        PauseRuns: optionalKey(Schema_Boolean),
      }).annotate({ identifier: "DataQualityEvaluationConfigListDetails" }),
  );

export type DataQualityEvaluationConfigListDetails = {
  readonly Name?: NameString;
  readonly EvaluationRunMode?: DataQualityEvaluationRunMode;
  readonly CreatedOn?: typeof Schema_Number.Type;
  readonly LastModifiedOn?: typeof Schema_Number.Type;
  readonly Level?: DataQualityEvaluationConfigLevel;
  readonly DataSource?: DataQualityEvaluationConfigListDataSource;
  readonly RulesetName?: NameString;
  readonly ManagedRulesetName?: DataQualityEvaluationConfigManagedRuleset;
  readonly PauseRuns?: typeof Schema_Boolean.Type;
};

export const JobNodeDetails: Codec<JobNodeDetails> = /* @__PURE__ */ suspend(
  (): Codec<JobNodeDetails> =>
    Struct({
      JobRuns: optionalKey(Schema_Array(JobRun)),
    }).annotate({ identifier: "JobNodeDetails" }),
);

export type JobNodeDetails = {
  readonly JobRuns?: ReadonlyArray<JobRun>;
};

export const StatusDetails: Codec<StatusDetails> = /* @__PURE__ */ suspend(
  (): Codec<StatusDetails> =>
    Struct({
      RequestedChange: optionalKey(suspend((): Codec<Table> => Table)),
      ViewValidations: optionalKey(Schema_Array(ViewValidation)),
    }).annotate({ identifier: "StatusDetails" }),
);

export type StatusDetails = {
  readonly RequestedChange?: Table;
  readonly ViewValidations?: ReadonlyArray<ViewValidation>;
};

export const AssetsSyncConfiguration: Codec<AssetsSyncConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<AssetsSyncConfiguration> =>
      Struct({
        Status: SyncStatus,
        RefreshIntervalMinutes: optionalKey(
          Schema_Number.annotate({ format: "int32" }).check(
            isInt(),
            isGreaterThanOrEqualTo(1440).annotate({
              expected: "a value greater than or equal to 1440",
            }),
            isLessThanOrEqualTo(10080).annotate({
              expected: "a value less than or equal to 10080",
            }),
          ),
        ),
        ManagedCrawlerDetails: optionalKey(ManagedCrawlerDetails),
      }).annotate({ identifier: "AssetsSyncConfiguration" }),
  );

export type AssetsSyncConfiguration = {
  readonly Status: SyncStatus;
  readonly RefreshIntervalMinutes?: typeof Schema_Number.Type;
  readonly ManagedCrawlerDetails?: ManagedCrawlerDetails;
};

export const LineageSyncConfiguration: Codec<LineageSyncConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<LineageSyncConfiguration> =>
      Struct({
        Status: SyncStatus,
        RefreshIntervalMinutes: optionalKey(
          Schema_Number.annotate({ format: "int32" }).check(
            isInt(),
            isGreaterThanOrEqualTo(1440).annotate({
              expected: "a value greater than or equal to 1440",
            }),
            isLessThanOrEqualTo(10080).annotate({
              expected: "a value less than or equal to 10080",
            }),
          ),
        ),
        ManagedCrawlerDetails: optionalKey(ManagedCrawlerDetails),
      }).annotate({ identifier: "LineageSyncConfiguration" }),
  );

export type LineageSyncConfiguration = {
  readonly Status: SyncStatus;
  readonly RefreshIntervalMinutes?: typeof Schema_Number.Type;
  readonly ManagedCrawlerDetails?: ManagedCrawlerDetails;
};

export const DataQualityEvaluationConfigDataSource: Codec<DataQualityEvaluationConfigDataSource> =
  /* @__PURE__ */ suspend(
    (): Codec<DataQualityEvaluationConfigDataSource> =>
      Struct({
        GlueTables: optionalKey(DataQualityEvaluationConfigGlueTables),
      }).annotate({ identifier: "DataQualityEvaluationConfigDataSource" }),
  );

export type DataQualityEvaluationConfigDataSource = {
  readonly GlueTables?: DataQualityEvaluationConfigGlueTables;
};

export const DataSource: Codec<DataSource> = /* @__PURE__ */ suspend(
  (): Codec<DataSource> =>
    Struct({
      GlueTable: optionalKey(GlueTable),
      DataQualityGlueTable: optionalKey(DataQualityGlueTable),
    }).annotate({ identifier: "DataSource" }),
);

export type DataSource = {
  readonly GlueTable?: GlueTable;
  readonly DataQualityGlueTable?: DataQualityGlueTable;
};

export const IntegrationTableProperties: Codec<IntegrationTableProperties> =
  /* @__PURE__ */ suspend(
    (): Codec<IntegrationTableProperties> =>
      Struct({
        ResourceArn: String512,
        TableName: String128,
        SourceTableConfig: optionalKey(SourceTableConfig),
        TargetTableConfig: optionalKey(TargetTableConfig),
      }).annotate({ identifier: "IntegrationTableProperties" }),
  );

export type IntegrationTableProperties = {
  readonly ResourceArn: String512;
  readonly TableName: String128;
  readonly SourceTableConfig?: SourceTableConfig;
  readonly TargetTableConfig?: TargetTableConfig;
};

export const PartitionIndexDescriptor: Codec<PartitionIndexDescriptor> =
  /* @__PURE__ */ suspend(
    (): Codec<PartitionIndexDescriptor> =>
      Struct({
        IndexName: NameString,
        Keys: Schema_Array(KeySchemaElement).check(isMinLength(1)),
        IndexStatus: PartitionIndexStatus,
        BackfillErrors: optionalKey(Schema_Array(BackfillError)),
      }).annotate({ identifier: "PartitionIndexDescriptor" }),
  );

export type PartitionIndexDescriptor = {
  readonly IndexName: NameString;
  readonly Keys: ReadonlyArray<KeySchemaElement>;
  readonly IndexStatus: PartitionIndexStatus;
  readonly BackfillErrors?: ReadonlyArray<BackfillError>;
};

export const IterableFormItem: Codec<IterableFormItem> =
  /* @__PURE__ */ suspend(
    (): Codec<IterableFormItem> =>
      Struct({
        ItemId: optionalKey(Schema_String),
        ItemName: optionalKey(Schema_String),
        GlossaryTerms: optionalKey(Schema_Array(GlossaryTermId)),
        Forms: optionalKey(AssetFormMap),
        Attachments: optionalKey(AssetFormMap),
      }).annotate({ identifier: "IterableFormItem" }),
  );

export type IterableFormItem = {
  readonly ItemId?: typeof Schema_String.Type;
  readonly ItemName?: typeof Schema_String.Type;
  readonly GlossaryTerms?: ReadonlyArray<GlossaryTermId>;
  readonly Forms?: AssetFormMap;
  readonly Attachments?: AssetFormMap;
};

export const MetadataInfoMap: Codec<MetadataInfoMap> = /* @__PURE__ */ suspend(
  (): Codec<MetadataInfoMap> =>
    Schema_Record(Schema_String, MetadataInfo).check(
      isPropertyNames(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_31,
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

export const TableOptimizerConfiguration: Codec<TableOptimizerConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<TableOptimizerConfiguration> =>
      Struct({
        roleArn: optionalKey(ArnString),
        enabled: optionalKey(Schema_Boolean),
        vpcConfiguration: optionalKey(TableOptimizerVpcConfiguration),
        compactionConfiguration: optionalKey(CompactionConfiguration),
        retentionConfiguration: optionalKey(RetentionConfiguration),
        orphanFileDeletionConfiguration: optionalKey(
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

export const StorageDescriptor: Codec<StorageDescriptor> =
  /* @__PURE__ */ suspend(
    (): Codec<StorageDescriptor> =>
      Struct({
        Columns: optionalKey(Schema_Array(Column)),
        Location: optionalKey(LocationString),
        AdditionalLocations: optionalKey(Schema_Array(LocationString)),
        InputFormat: optionalKey(FormatString),
        OutputFormat: optionalKey(FormatString),
        Compressed: optionalKey(Schema_Boolean.annotate({ default: false })),
        NumberOfBuckets: optionalKey(
          Schema_Number.annotate({ format: "int32", default: 0 }).check(
            isInt(),
          ),
        ),
        SerdeInfo: optionalKey(SerDeInfo),
        BucketColumns: optionalKey(Schema_Array(NameString)),
        SortColumns: optionalKey(Schema_Array(Order)),
        Parameters: optionalKey(ParametersMap),
        SkewedInfo: optionalKey(SkewedInfo),
        StoredAsSubDirectories: optionalKey(
          Schema_Boolean.annotate({ default: false }),
        ),
        SchemaReference: optionalKey(SchemaReference),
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

export const CatalogProperties: Codec<CatalogProperties> =
  /* @__PURE__ */ suspend(
    (): Codec<CatalogProperties> =>
      Struct({
        DataLakeAccessProperties: optionalKey(DataLakeAccessProperties),
        IcebergOptimizationProperties: optionalKey(
          IcebergOptimizationProperties,
        ),
        CustomProperties: optionalKey(ParametersMap),
      }).annotate({ identifier: "CatalogProperties" }),
  );

export type CatalogProperties = {
  readonly DataLakeAccessProperties?: DataLakeAccessProperties;
  readonly IcebergOptimizationProperties?: IcebergOptimizationProperties;
  readonly CustomProperties?: ParametersMap;
};

export const CatalogPropertiesOutput: Codec<CatalogPropertiesOutput> =
  /* @__PURE__ */ suspend(
    (): Codec<CatalogPropertiesOutput> =>
      Struct({
        DataLakeAccessProperties: optionalKey(DataLakeAccessPropertiesOutput),
        IcebergOptimizationProperties: optionalKey(
          IcebergOptimizationPropertiesOutput,
        ),
        CustomProperties: optionalKey(ParametersMap),
      }).annotate({ identifier: "CatalogPropertiesOutput" }),
  );

export type CatalogPropertiesOutput = {
  readonly DataLakeAccessProperties?: DataLakeAccessPropertiesOutput;
  readonly IcebergOptimizationProperties?: IcebergOptimizationPropertiesOutput;
  readonly CustomProperties?: ParametersMap;
};

export const Crawler: Codec<Crawler> = /* @__PURE__ */ suspend(
  (): Codec<Crawler> =>
    Struct({
      Name: optionalKey(NameString),
      Role: optionalKey(Schema_String),
      Targets: optionalKey(CrawlerTargets),
      DatabaseName: optionalKey(Schema_String),
      Description: optionalKey(DescriptionString),
      Classifiers: optionalKey(Schema_Array(NameString)),
      RecrawlPolicy: optionalKey(RecrawlPolicy),
      SchemaChangePolicy: optionalKey(SchemaChangePolicy),
      LineageConfiguration: optionalKey(LineageConfiguration),
      State: optionalKey(CrawlerState),
      TablePrefix: optionalKey(TablePrefix),
      Schedule: optionalKey(Schedule),
      CrawlElapsedTime: optionalKey(
        Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
      ),
      CreationTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastUpdated: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastCrawl: optionalKey(LastCrawlInfo),
      Version: optionalKey(
        Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
      ),
      Configuration: optionalKey(Schema_String),
      CrawlerSecurityConfiguration: optionalKey(CrawlerSecurityConfiguration),
      LakeFormationConfiguration: optionalKey(LakeFormationConfiguration),
      CatalogId: optionalKey(CatalogIdString),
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

export const SecurityConfiguration: Codec<SecurityConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<SecurityConfiguration> =>
      Struct({
        Name: optionalKey(NameString),
        CreatedTimeStamp: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        EncryptionConfiguration: optionalKey(EncryptionConfiguration),
      }).annotate({ identifier: "SecurityConfiguration" }),
  );

export type SecurityConfiguration = {
  readonly Name?: NameString;
  readonly CreatedTimeStamp?: typeof Schema_Number.Type;
  readonly EncryptionConfiguration?: EncryptionConfiguration;
};

export const Trigger: Codec<Trigger> = /* @__PURE__ */ suspend(
  (): Codec<Trigger> =>
    Struct({
      Name: optionalKey(NameString),
      WorkflowName: optionalKey(NameString),
      Id: optionalKey(IdString),
      Type: optionalKey(TriggerType),
      State: optionalKey(TriggerState),
      Description: optionalKey(DescriptionString),
      Schedule: optionalKey(Schema_String),
      Actions: optionalKey(Schema_Array(Action)),
      Predicate: optionalKey(Predicate),
      EventBatchingCondition: optionalKey(EventBatchingCondition),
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

export const TriggerUpdate: Codec<TriggerUpdate> = /* @__PURE__ */ suspend(
  (): Codec<TriggerUpdate> =>
    Struct({
      Name: optionalKey(NameString),
      Description: optionalKey(DescriptionString),
      Schedule: optionalKey(Schema_String),
      Actions: optionalKey(Schema_Array(Action)),
      Predicate: optionalKey(Predicate),
      EventBatchingCondition: optionalKey(EventBatchingCondition),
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

export const ConnectorOAuth2Properties: Codec<ConnectorOAuth2Properties> =
  /* @__PURE__ */ suspend(
    (): Codec<ConnectorOAuth2Properties> =>
      Struct({
        OAuth2GrantType: ConnectorOAuth2GrantType,
        ClientCredentialsProperties: optionalKey(ClientCredentialsProperties),
        JWTBearerProperties: optionalKey(JWTBearerProperties),
        AuthorizationCodeProperties: optionalKey(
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

export const DatabaseInput: Codec<DatabaseInput> = /* @__PURE__ */ suspend(
  (): Codec<DatabaseInput> =>
    Struct({
      Name: NameString,
      Description: optionalKey(DescriptionString),
      LocationUri: optionalKey(URI),
      Parameters: optionalKey(ParametersMap),
      CreateTableDefaultPermissions: optionalKey(
        Schema_Array(PrincipalPermissions),
      ),
      TargetDatabase: optionalKey(DatabaseIdentifier),
      FederatedDatabase: optionalKey(FederatedDatabase),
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

export const Database: Codec<Database> = /* @__PURE__ */ suspend(
  (): Codec<Database> =>
    Struct({
      Name: NameString,
      Description: optionalKey(DescriptionString),
      LocationUri: optionalKey(URI),
      Parameters: optionalKey(ParametersMap),
      CreateTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CreateTableDefaultPermissions: optionalKey(
        Schema_Array(PrincipalPermissions),
      ),
      TargetDatabase: optionalKey(DatabaseIdentifier),
      CatalogId: optionalKey(CatalogIdString),
      FederatedDatabase: optionalKey(FederatedDatabase),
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

export const AmazonRedshiftSource: Codec<AmazonRedshiftSource> =
  /* @__PURE__ */ suspend(
    (): Codec<AmazonRedshiftSource> =>
      Struct({
        Name: optionalKey(NodeName),
        Data: optionalKey(AmazonRedshiftNodeData),
      }).annotate({ identifier: "AmazonRedshiftSource" }),
  );

export type AmazonRedshiftSource = {
  readonly Name?: NodeName;
  readonly Data?: AmazonRedshiftNodeData;
};

export const AmazonRedshiftTarget: Codec<AmazonRedshiftTarget> =
  /* @__PURE__ */ suspend(
    (): Codec<AmazonRedshiftTarget> =>
      Struct({
        Name: optionalKey(NodeName),
        Data: optionalKey(AmazonRedshiftNodeData),
        Inputs: optionalKey(
          Schema_Array(NodeId).check(isMinLength(1), isMaxLength(1)),
        ),
      }).annotate({ identifier: "AmazonRedshiftTarget" }),
  );

export type AmazonRedshiftTarget = {
  readonly Name?: NodeName;
  readonly Data?: AmazonRedshiftNodeData;
  readonly Inputs?: ReadonlyArray<NodeId>;
};

export const SnowflakeTarget: Codec<SnowflakeTarget> = /* @__PURE__ */ suspend(
  (): Codec<SnowflakeTarget> =>
    Struct({
      Name: NodeName,
      Data: SnowflakeNodeData,
      Inputs: optionalKey(
        Schema_Array(NodeId).check(isMinLength(1), isMaxLength(1)),
      ),
    }).annotate({ identifier: "SnowflakeTarget" }),
);

export type SnowflakeTarget = {
  readonly Name: NodeName;
  readonly Data: SnowflakeNodeData;
  readonly Inputs?: ReadonlyArray<NodeId>;
};

export const DropNullFields: Codec<DropNullFields> = /* @__PURE__ */ suspend(
  (): Codec<DropNullFields> =>
    Struct({
      Name: NodeName,
      Inputs: Schema_Array(NodeId).check(isMinLength(1), isMaxLength(1)),
      NullCheckBoxList: optionalKey(NullCheckBoxList),
      NullTextList: optionalKey(
        Schema_Array(NullValueField).check(isMinLength(0), isMaxLength(50)),
      ),
    }).annotate({ identifier: "DropNullFields" }),
);

export type DropNullFields = {
  readonly Name: NodeName;
  readonly Inputs: ReadonlyArray<NodeId>;
  readonly NullCheckBoxList?: NullCheckBoxList;
  readonly NullTextList?: ReadonlyArray<NullValueField>;
};

export const ProfileConfiguration: Codec<ProfileConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<ProfileConfiguration> =>
      Struct({
        SessionConfiguration: optionalKey(ConfigurationMap),
        JobConfiguration: optionalKey(ConfigurationMap),
      }).annotate({ identifier: "ProfileConfiguration" }),
  );

export type ProfileConfiguration = {
  readonly SessionConfiguration?: ConfigurationMap;
  readonly JobConfiguration?: ConfigurationMap;
};

export const PropertiesMap: Codec<PropertiesMap> = /* @__PURE__ */ suspend(
  (): Codec<PropertiesMap> =>
    Schema_Record(Schema_String, Property).check(
      isPropertyNames(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ).annotate({
        identifier: "PropertiesMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type PropertiesMap = Readonly<
  Record<typeof Schema_String.Type, Property>
>;

export const CursorConfiguration: Codec<CursorConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<CursorConfiguration> =>
      Struct({
        NextPage: ExtractedParameter,
        LimitParameter: optionalKey(ExtractedParameter),
      }).annotate({ identifier: "CursorConfiguration" }),
  );

export type CursorConfiguration = {
  readonly NextPage: ExtractedParameter;
  readonly LimitParameter?: ExtractedParameter;
};

export const OffsetConfiguration: Codec<OffsetConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<OffsetConfiguration> =>
      Struct({
        OffsetParameter: ExtractedParameter,
        LimitParameter: ExtractedParameter,
      }).annotate({ identifier: "OffsetConfiguration" }),
  );

export type OffsetConfiguration = {
  readonly OffsetParameter: ExtractedParameter;
  readonly LimitParameter: ExtractedParameter;
};

export const FieldDefinitionMap: Codec<FieldDefinitionMap> =
  /* @__PURE__ */ suspend(
    (): Codec<FieldDefinitionMap> =>
      Schema_Record(Schema_String, FieldDefinition).check(
        isPropertyNames(Schema_String.check(isMinLength(1))).annotate({
          identifier: "FieldDefinitionMap",
          expected: "an object with property names matching the schema",
        }),
      ),
  );

export type FieldDefinitionMap = Readonly<
  Record<typeof Schema_String.Type, FieldDefinition>
>;

export const ColumnStatistics: Codec<ColumnStatistics> =
  /* @__PURE__ */ suspend(
    (): Codec<ColumnStatistics> =>
      Struct({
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

export const SearchFilterClause: Codec<SearchFilterClause> =
  /* @__PURE__ */ suspend(
    (): Codec<SearchFilterClause> =>
      Schema_Union(
        [
          Struct({
            AndAllFilters: Schema_Array(
              suspend((): Codec<SearchFilterClause> => SearchFilterClause),
            ).check(isMinLength(1), isMaxLength(10)),
          }).annotate({ title: "AndAllFilters" }),
          Struct({
            OrAnyFilters: Schema_Array(
              suspend((): Codec<SearchFilterClause> => SearchFilterClause),
            ).check(isMinLength(1), isMaxLength(10)),
          }).annotate({ title: "OrAnyFilters" }),
          Struct({
            AttributeFilter: SearchAttributeFilter,
          }).annotate({ title: "AttributeFilter" }),
          Struct({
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

export const AuthenticationConfiguration: Codec<AuthenticationConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<AuthenticationConfiguration> =>
      Struct({
        AuthenticationType: optionalKey(AuthenticationType),
        SecretArn: optionalKey(SecretArn),
        KmsKeyArn: optionalKey(KmsKeyArn),
        CredentialBrokerProperties: optionalKey(CredentialBrokerProperties),
        OAuth2Properties: optionalKey(OAuth2Properties),
      }).annotate({ identifier: "AuthenticationConfiguration" }),
  );

export type AuthenticationConfiguration = {
  readonly AuthenticationType?: AuthenticationType;
  readonly SecretArn?: SecretArn;
  readonly KmsKeyArn?: KmsKeyArn;
  readonly CredentialBrokerProperties?: CredentialBrokerProperties;
  readonly OAuth2Properties?: OAuth2Properties;
};

export const AuthenticationConfigurationInput: Codec<AuthenticationConfigurationInput> =
  /* @__PURE__ */ suspend(
    (): Codec<AuthenticationConfigurationInput> =>
      Struct({
        AuthenticationType: optionalKey(AuthenticationType),
        OAuth2Properties: optionalKey(OAuth2PropertiesInput),
        SecretArn: optionalKey(SecretArn),
        KmsKeyArn: optionalKey(KmsKeyArn),
        CredentialBrokerProperties: optionalKey(CredentialBrokerProperties),
        BasicAuthenticationCredentials: optionalKey(
          BasicAuthenticationCredentials,
        ),
        CustomAuthenticationCredentials: optionalKey(CredentialMap),
      }).annotate({ identifier: "AuthenticationConfigurationInput" }),
  );

export type AuthenticationConfigurationInput = {
  readonly AuthenticationType?: AuthenticationType;
  readonly OAuth2Properties?: OAuth2PropertiesInput;
  readonly SecretArn?: SecretArn;
  readonly KmsKeyArn?: KmsKeyArn;
  readonly CredentialBrokerProperties?: CredentialBrokerProperties;
  readonly BasicAuthenticationCredentials?: BasicAuthenticationCredentials;
  readonly CustomAuthenticationCredentials?: CredentialMap;
};

export const IcebergTableMetadata: Codec<IcebergTableMetadata> =
  /* @__PURE__ */ suspend(
    (): Codec<IcebergTableMetadata> =>
      Struct({
        FormatVersion: optionalKey(VersionString),
        TableUuid: optionalKey(TableIdString),
        Location: optionalKey(LocationString),
        Properties: optionalKey(StringToStringMap),
        Schemas: optionalKey(Schema_Array(IcebergSchema)),
        CurrentSchemaId: optionalKey(
          Schema_Number.annotate({ format: "int32", default: 0 }).check(
            isInt(),
          ),
        ),
        LastColumnId: optionalKey(
          Schema_Number.annotate({ format: "int32", default: 0 }).check(
            isInt(),
          ),
        ),
        PartitionSpecs: optionalKey(Schema_Array(IcebergPartitionSpec)),
        DefaultSpecId: optionalKey(
          Schema_Number.annotate({ format: "int32", default: 0 }).check(
            isInt(),
          ),
        ),
        LastPartitionId: optionalKey(
          Schema_Number.annotate({ format: "int32", default: 0 }).check(
            isInt(),
          ),
        ),
        SortOrders: optionalKey(Schema_Array(IcebergSortOrder)),
        DefaultSortOrderId: optionalKey(
          Schema_Number.annotate({ format: "int32", default: 0 }).check(
            isInt(),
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

export const CreateIcebergTableInput: Codec<CreateIcebergTableInput> =
  /* @__PURE__ */ suspend(
    (): Codec<CreateIcebergTableInput> =>
      Struct({
        Location: LocationString,
        Schema: IcebergSchema,
        PartitionSpec: optionalKey(IcebergPartitionSpec),
        WriteOrder: optionalKey(IcebergSortOrder),
        Properties: optionalKey(StringToStringMap),
      }).annotate({ identifier: "CreateIcebergTableInput" }),
  );

export type CreateIcebergTableInput = {
  readonly Location: LocationString;
  readonly Schema: IcebergSchema;
  readonly PartitionSpec?: IcebergPartitionSpec;
  readonly WriteOrder?: IcebergSortOrder;
  readonly Properties?: StringToStringMap;
};

export const IcebergTableUpdate: Codec<IcebergTableUpdate> =
  /* @__PURE__ */ suspend(
    (): Codec<IcebergTableUpdate> =>
      Struct({
        Schema: IcebergSchema,
        PartitionSpec: optionalKey(IcebergPartitionSpec),
        SortOrder: optionalKey(IcebergSortOrder),
        Location: LocationString,
        Properties: optionalKey(StringToStringMap),
        Action: optionalKey(IcebergUpdateAction),
        EncryptionKey: optionalKey(IcebergEncryptedKey),
        KeyId: optionalKey(EncryptionKeyIdString),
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

export const AthenaConnectorSource: Codec<AthenaConnectorSource> =
  /* @__PURE__ */ suspend(
    (): Codec<AthenaConnectorSource> =>
      Struct({
        Name: NodeName,
        ConnectionName: EnclosedInStringProperty,
        ConnectorName: EnclosedInStringProperty,
        ConnectionType: EnclosedInStringProperty,
        ConnectionTable: optionalKey(EnclosedInStringPropertyWithQuote),
        SchemaName: EnclosedInStringProperty,
        OutputSchemas: optionalKey(Schema_Array(GlueSchema)),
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

export const SparkConnectorSource: Codec<SparkConnectorSource> =
  /* @__PURE__ */ suspend(
    (): Codec<SparkConnectorSource> =>
      Struct({
        Name: NodeName,
        ConnectionName: EnclosedInStringProperty,
        ConnectorName: EnclosedInStringProperty,
        ConnectionType: EnclosedInStringProperty,
        AdditionalOptions: optionalKey(AdditionalOptions),
        OutputSchemas: optionalKey(Schema_Array(GlueSchema)),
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

export const CatalogSource: Codec<CatalogSource> = /* @__PURE__ */ suspend(
  (): Codec<CatalogSource> =>
    Struct({
      Name: NodeName,
      Database: EnclosedInStringProperty,
      Table: EnclosedInStringProperty,
      PartitionPredicate: optionalKey(EnclosedInStringProperty),
      OutputSchemas: optionalKey(Schema_Array(GlueSchema)),
    }).annotate({ identifier: "CatalogSource" }),
);

export type CatalogSource = {
  readonly Name: NodeName;
  readonly Database: EnclosedInStringProperty;
  readonly Table: EnclosedInStringProperty;
  readonly PartitionPredicate?: EnclosedInStringProperty;
  readonly OutputSchemas?: ReadonlyArray<GlueSchema>;
};

export const S3CsvSource: Codec<S3CsvSource> = /* @__PURE__ */ suspend(
  (): Codec<S3CsvSource> =>
    Struct({
      Name: NodeName,
      Paths: Schema_Array(EnclosedInStringProperty),
      CompressionType: optionalKey(CompressionType),
      Exclusions: optionalKey(Schema_Array(EnclosedInStringProperty)),
      GroupSize: optionalKey(EnclosedInStringProperty),
      GroupFiles: optionalKey(EnclosedInStringProperty),
      Recurse: optionalKey(Schema_Boolean),
      MaxBand: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      MaxFilesInBand: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      AdditionalOptions: optionalKey(S3DirectSourceAdditionalOptions),
      Separator: Separator,
      Escaper: optionalKey(EnclosedInStringPropertyWithQuote),
      QuoteChar: QuoteChar,
      Multiline: optionalKey(Schema_Boolean),
      WithHeader: optionalKey(Schema_Boolean),
      WriteHeader: optionalKey(Schema_Boolean),
      SkipFirst: optionalKey(Schema_Boolean),
      OptimizePerformance: optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      OutputSchemas: optionalKey(Schema_Array(GlueSchema)),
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

export const S3JsonSource: Codec<S3JsonSource> = /* @__PURE__ */ suspend(
  (): Codec<S3JsonSource> =>
    Struct({
      Name: NodeName,
      Paths: Schema_Array(EnclosedInStringProperty),
      CompressionType: optionalKey(CompressionType),
      Exclusions: optionalKey(Schema_Array(EnclosedInStringProperty)),
      GroupSize: optionalKey(EnclosedInStringProperty),
      GroupFiles: optionalKey(EnclosedInStringProperty),
      Recurse: optionalKey(Schema_Boolean),
      MaxBand: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      MaxFilesInBand: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      AdditionalOptions: optionalKey(S3DirectSourceAdditionalOptions),
      JsonPath: optionalKey(EnclosedInStringProperty),
      Multiline: optionalKey(Schema_Boolean),
      OutputSchemas: optionalKey(Schema_Array(GlueSchema)),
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

export const S3ParquetSource: Codec<S3ParquetSource> = /* @__PURE__ */ suspend(
  (): Codec<S3ParquetSource> =>
    Struct({
      Name: NodeName,
      Paths: Schema_Array(EnclosedInStringProperty),
      CompressionType: optionalKey(ParquetCompressionType),
      Exclusions: optionalKey(Schema_Array(EnclosedInStringProperty)),
      GroupSize: optionalKey(EnclosedInStringProperty),
      GroupFiles: optionalKey(EnclosedInStringProperty),
      Recurse: optionalKey(Schema_Boolean),
      MaxBand: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      MaxFilesInBand: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      AdditionalOptions: optionalKey(S3DirectSourceAdditionalOptions),
      OutputSchemas: optionalKey(Schema_Array(GlueSchema)),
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

export const JDBCConnectorTarget: Codec<JDBCConnectorTarget> =
  /* @__PURE__ */ suspend(
    (): Codec<JDBCConnectorTarget> =>
      Struct({
        Name: NodeName,
        Inputs: Schema_Array(NodeId).check(isMinLength(1), isMaxLength(1)),
        ConnectionName: EnclosedInStringProperty,
        ConnectionTable: EnclosedInStringPropertyWithQuote,
        ConnectorName: EnclosedInStringProperty,
        ConnectionType: EnclosedInStringProperty,
        AdditionalOptions: optionalKey(AdditionalOptions),
        OutputSchemas: optionalKey(Schema_Array(GlueSchema)),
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

export const SparkConnectorTarget: Codec<SparkConnectorTarget> =
  /* @__PURE__ */ suspend(
    (): Codec<SparkConnectorTarget> =>
      Struct({
        Name: NodeName,
        Inputs: Schema_Array(NodeId).check(isMinLength(1), isMaxLength(1)),
        ConnectionName: EnclosedInStringProperty,
        ConnectorName: EnclosedInStringProperty,
        ConnectionType: EnclosedInStringProperty,
        AdditionalOptions: optionalKey(AdditionalOptions),
        OutputSchemas: optionalKey(Schema_Array(GlueSchema)),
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

export const S3DirectTarget: Codec<S3DirectTarget> = /* @__PURE__ */ suspend(
  (): Codec<S3DirectTarget> =>
    Struct({
      Name: NodeName,
      Inputs: Schema_Array(NodeId).check(isMinLength(1), isMaxLength(1)),
      PartitionKeys: optionalKey(
        Schema_Array(Schema_Array(EnclosedInStringProperty)),
      ),
      Path: EnclosedInStringProperty,
      Compression: optionalKey(EnclosedInStringProperty),
      NumberTargetPartitions: optionalKey(Schema_String),
      Format: TargetFormat,
      SchemaChangePolicy: optionalKey(DirectSchemaChangePolicy),
      AutoDataQuality: optionalKey(AutoDataQuality),
      OutputSchemas: optionalKey(Schema_Array(GlueSchema)),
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

export const CustomCode: Codec<CustomCode> = /* @__PURE__ */ suspend(
  (): Codec<CustomCode> =>
    Struct({
      Name: NodeName,
      Inputs: Schema_Array(NodeId).check(isMinLength(1)),
      Code: ExtendedString,
      ClassName: EnclosedInStringProperty,
      OutputSchemas: optionalKey(Schema_Array(GlueSchema)),
    }).annotate({ identifier: "CustomCode" }),
);

export type CustomCode = {
  readonly Name: NodeName;
  readonly Inputs: ReadonlyArray<NodeId>;
  readonly Code: ExtendedString;
  readonly ClassName: EnclosedInStringProperty;
  readonly OutputSchemas?: ReadonlyArray<GlueSchema>;
};

export const SparkSQL: Codec<SparkSQL> = /* @__PURE__ */ suspend(
  (): Codec<SparkSQL> =>
    Struct({
      Name: NodeName,
      Inputs: Schema_Array(NodeId).check(isMinLength(1)),
      SqlQuery: SqlQuery,
      SqlAliases: Schema_Array(SqlAlias),
      OutputSchemas: optionalKey(Schema_Array(GlueSchema)),
    }).annotate({ identifier: "SparkSQL" }),
);

export type SparkSQL = {
  readonly Name: NodeName;
  readonly Inputs: ReadonlyArray<NodeId>;
  readonly SqlQuery: SqlQuery;
  readonly SqlAliases: ReadonlyArray<SqlAlias>;
  readonly OutputSchemas?: ReadonlyArray<GlueSchema>;
};

export const DynamicTransform: Codec<DynamicTransform> =
  /* @__PURE__ */ suspend(
    (): Codec<DynamicTransform> =>
      Struct({
        Name: EnclosedInStringProperty,
        TransformName: EnclosedInStringProperty,
        Inputs: Schema_Array(NodeId).check(isMinLength(1), isMaxLength(1)),
        Parameters: optionalKey(Schema_Array(TransformConfigParameter)),
        FunctionName: EnclosedInStringProperty,
        Path: EnclosedInStringProperty,
        Version: optionalKey(EnclosedInStringProperty),
        OutputSchemas: optionalKey(Schema_Array(GlueSchema)),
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

export const S3CatalogHudiSource: Codec<S3CatalogHudiSource> =
  /* @__PURE__ */ suspend(
    (): Codec<S3CatalogHudiSource> =>
      Struct({
        Name: NodeName,
        Database: EnclosedInStringProperty,
        Table: EnclosedInStringProperty,
        AdditionalHudiOptions: optionalKey(AdditionalOptions),
        OutputSchemas: optionalKey(Schema_Array(GlueSchema)),
      }).annotate({ identifier: "S3CatalogHudiSource" }),
  );

export type S3CatalogHudiSource = {
  readonly Name: NodeName;
  readonly Database: EnclosedInStringProperty;
  readonly Table: EnclosedInStringProperty;
  readonly AdditionalHudiOptions?: AdditionalOptions;
  readonly OutputSchemas?: ReadonlyArray<GlueSchema>;
};

export const CatalogHudiSource: Codec<CatalogHudiSource> =
  /* @__PURE__ */ suspend(
    (): Codec<CatalogHudiSource> =>
      Struct({
        Name: NodeName,
        Database: EnclosedInStringProperty,
        Table: EnclosedInStringProperty,
        AdditionalHudiOptions: optionalKey(AdditionalOptions),
        OutputSchemas: optionalKey(Schema_Array(GlueSchema)),
      }).annotate({ identifier: "CatalogHudiSource" }),
  );

export type CatalogHudiSource = {
  readonly Name: NodeName;
  readonly Database: EnclosedInStringProperty;
  readonly Table: EnclosedInStringProperty;
  readonly AdditionalHudiOptions?: AdditionalOptions;
  readonly OutputSchemas?: ReadonlyArray<GlueSchema>;
};

export const S3HudiSource: Codec<S3HudiSource> = /* @__PURE__ */ suspend(
  (): Codec<S3HudiSource> =>
    Struct({
      Name: NodeName,
      Paths: Schema_Array(EnclosedInStringProperty),
      AdditionalHudiOptions: optionalKey(AdditionalOptions),
      AdditionalOptions: optionalKey(S3DirectSourceAdditionalOptions),
      OutputSchemas: optionalKey(Schema_Array(GlueSchema)),
    }).annotate({ identifier: "S3HudiSource" }),
);

export type S3HudiSource = {
  readonly Name: NodeName;
  readonly Paths: ReadonlyArray<EnclosedInStringProperty>;
  readonly AdditionalHudiOptions?: AdditionalOptions;
  readonly AdditionalOptions?: S3DirectSourceAdditionalOptions;
  readonly OutputSchemas?: ReadonlyArray<GlueSchema>;
};

export const S3HudiCatalogTarget: Codec<S3HudiCatalogTarget> =
  /* @__PURE__ */ suspend(
    (): Codec<S3HudiCatalogTarget> =>
      Struct({
        Name: NodeName,
        Inputs: Schema_Array(NodeId).check(isMinLength(1), isMaxLength(1)),
        PartitionKeys: optionalKey(
          Schema_Array(Schema_Array(EnclosedInStringProperty)),
        ),
        Table: EnclosedInStringProperty,
        Database: EnclosedInStringProperty,
        AdditionalOptions: AdditionalOptions,
        SchemaChangePolicy: optionalKey(CatalogSchemaChangePolicy),
        AutoDataQuality: optionalKey(AutoDataQuality),
        OutputSchemas: optionalKey(Schema_Array(GlueSchema)),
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

export const DirectJDBCSource: Codec<DirectJDBCSource> =
  /* @__PURE__ */ suspend(
    (): Codec<DirectJDBCSource> =>
      Struct({
        Name: NodeName,
        Database: EnclosedInStringProperty,
        Table: EnclosedInStringProperty,
        ConnectionName: EnclosedInStringProperty,
        ConnectionType: JDBCConnectionType,
        RedshiftTmpDir: optionalKey(EnclosedInStringProperty),
        OutputSchemas: optionalKey(Schema_Array(GlueSchema)),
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

export const S3CatalogDeltaSource: Codec<S3CatalogDeltaSource> =
  /* @__PURE__ */ suspend(
    (): Codec<S3CatalogDeltaSource> =>
      Struct({
        Name: NodeName,
        Database: EnclosedInStringProperty,
        Table: EnclosedInStringProperty,
        AdditionalDeltaOptions: optionalKey(AdditionalOptions),
        OutputSchemas: optionalKey(Schema_Array(GlueSchema)),
      }).annotate({ identifier: "S3CatalogDeltaSource" }),
  );

export type S3CatalogDeltaSource = {
  readonly Name: NodeName;
  readonly Database: EnclosedInStringProperty;
  readonly Table: EnclosedInStringProperty;
  readonly AdditionalDeltaOptions?: AdditionalOptions;
  readonly OutputSchemas?: ReadonlyArray<GlueSchema>;
};

export const CatalogDeltaSource: Codec<CatalogDeltaSource> =
  /* @__PURE__ */ suspend(
    (): Codec<CatalogDeltaSource> =>
      Struct({
        Name: NodeName,
        Database: EnclosedInStringProperty,
        Table: EnclosedInStringProperty,
        AdditionalDeltaOptions: optionalKey(AdditionalOptions),
        OutputSchemas: optionalKey(Schema_Array(GlueSchema)),
      }).annotate({ identifier: "CatalogDeltaSource" }),
  );

export type CatalogDeltaSource = {
  readonly Name: NodeName;
  readonly Database: EnclosedInStringProperty;
  readonly Table: EnclosedInStringProperty;
  readonly AdditionalDeltaOptions?: AdditionalOptions;
  readonly OutputSchemas?: ReadonlyArray<GlueSchema>;
};

export const S3DeltaSource: Codec<S3DeltaSource> = /* @__PURE__ */ suspend(
  (): Codec<S3DeltaSource> =>
    Struct({
      Name: NodeName,
      Paths: Schema_Array(EnclosedInStringProperty),
      AdditionalDeltaOptions: optionalKey(AdditionalOptions),
      AdditionalOptions: optionalKey(S3DirectSourceAdditionalOptions),
      OutputSchemas: optionalKey(Schema_Array(GlueSchema)),
    }).annotate({ identifier: "S3DeltaSource" }),
);

export type S3DeltaSource = {
  readonly Name: NodeName;
  readonly Paths: ReadonlyArray<EnclosedInStringProperty>;
  readonly AdditionalDeltaOptions?: AdditionalOptions;
  readonly AdditionalOptions?: S3DirectSourceAdditionalOptions;
  readonly OutputSchemas?: ReadonlyArray<GlueSchema>;
};

export const S3DeltaCatalogTarget: Codec<S3DeltaCatalogTarget> =
  /* @__PURE__ */ suspend(
    (): Codec<S3DeltaCatalogTarget> =>
      Struct({
        Name: NodeName,
        Inputs: Schema_Array(NodeId).check(isMinLength(1), isMaxLength(1)),
        PartitionKeys: optionalKey(
          Schema_Array(Schema_Array(EnclosedInStringProperty)),
        ),
        Table: EnclosedInStringProperty,
        Database: EnclosedInStringProperty,
        AdditionalOptions: optionalKey(AdditionalOptions),
        SchemaChangePolicy: optionalKey(CatalogSchemaChangePolicy),
        AutoDataQuality: optionalKey(AutoDataQuality),
        OutputSchemas: optionalKey(Schema_Array(GlueSchema)),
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

export const SnowflakeSource: Codec<SnowflakeSource> = /* @__PURE__ */ suspend(
  (): Codec<SnowflakeSource> =>
    Struct({
      Name: NodeName,
      Data: SnowflakeNodeData,
      OutputSchemas: optionalKey(Schema_Array(GlueSchema)),
    }).annotate({ identifier: "SnowflakeSource" }),
);

export type SnowflakeSource = {
  readonly Name: NodeName;
  readonly Data: SnowflakeNodeData;
  readonly OutputSchemas?: ReadonlyArray<GlueSchema>;
};

export const ConnectorDataSource: Codec<ConnectorDataSource> =
  /* @__PURE__ */ suspend(
    (): Codec<ConnectorDataSource> =>
      Struct({
        Name: NodeName,
        ConnectionType: EnclosedInStringProperty,
        Data: ConnectorOptions,
        OutputSchemas: optionalKey(Schema_Array(GlueSchema)),
      }).annotate({ identifier: "ConnectorDataSource" }),
  );

export type ConnectorDataSource = {
  readonly Name: NodeName;
  readonly ConnectionType: EnclosedInStringProperty;
  readonly Data: ConnectorOptions;
  readonly OutputSchemas?: ReadonlyArray<GlueSchema>;
};

export const S3CatalogIcebergSource: Codec<S3CatalogIcebergSource> =
  /* @__PURE__ */ suspend(
    (): Codec<S3CatalogIcebergSource> =>
      Struct({
        Name: NodeName,
        Database: EnclosedInStringProperty,
        Table: EnclosedInStringProperty,
        AdditionalIcebergOptions: optionalKey(AdditionalOptions),
        OutputSchemas: optionalKey(Schema_Array(GlueSchema)),
      }).annotate({ identifier: "S3CatalogIcebergSource" }),
  );

export type S3CatalogIcebergSource = {
  readonly Name: NodeName;
  readonly Database: EnclosedInStringProperty;
  readonly Table: EnclosedInStringProperty;
  readonly AdditionalIcebergOptions?: AdditionalOptions;
  readonly OutputSchemas?: ReadonlyArray<GlueSchema>;
};

export const CatalogIcebergSource: Codec<CatalogIcebergSource> =
  /* @__PURE__ */ suspend(
    (): Codec<CatalogIcebergSource> =>
      Struct({
        Name: NodeName,
        Database: EnclosedInStringProperty,
        Table: EnclosedInStringProperty,
        AdditionalIcebergOptions: optionalKey(AdditionalOptions),
        OutputSchemas: optionalKey(Schema_Array(GlueSchema)),
      }).annotate({ identifier: "CatalogIcebergSource" }),
  );

export type CatalogIcebergSource = {
  readonly Name: NodeName;
  readonly Database: EnclosedInStringProperty;
  readonly Table: EnclosedInStringProperty;
  readonly AdditionalIcebergOptions?: AdditionalOptions;
  readonly OutputSchemas?: ReadonlyArray<GlueSchema>;
};

export const S3IcebergDirectTarget: Codec<S3IcebergDirectTarget> =
  /* @__PURE__ */ suspend(
    (): Codec<S3IcebergDirectTarget> =>
      Struct({
        Name: NodeName,
        Inputs: Schema_Array(NodeId).check(isMinLength(1), isMaxLength(1)),
        PartitionKeys: optionalKey(
          Schema_Array(Schema_Array(EnclosedInStringProperty)),
        ),
        Path: EnclosedInStringProperty,
        Format: TargetFormat,
        AdditionalOptions: optionalKey(AdditionalOptions),
        SchemaChangePolicy: optionalKey(DirectSchemaChangePolicy),
        AutoDataQuality: optionalKey(AutoDataQuality),
        Compression: IcebergTargetCompressionType,
        NumberTargetPartitions: optionalKey(Schema_String),
        OutputSchemas: optionalKey(Schema_Array(GlueSchema)),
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

export const S3ExcelSource: Codec<S3ExcelSource> = /* @__PURE__ */ suspend(
  (): Codec<S3ExcelSource> =>
    Struct({
      Name: NodeName,
      Paths: Schema_Array(EnclosedInStringProperty),
      CompressionType: optionalKey(ParquetCompressionType),
      Exclusions: optionalKey(Schema_Array(EnclosedInStringProperty)),
      GroupSize: optionalKey(EnclosedInStringProperty),
      GroupFiles: optionalKey(EnclosedInStringProperty),
      Recurse: optionalKey(Schema_Boolean),
      MaxBand: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      MaxFilesInBand: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      AdditionalOptions: optionalKey(S3DirectSourceAdditionalOptions),
      NumberRows: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(isInt()),
      ),
      SkipFooter: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      OutputSchemas: optionalKey(Schema_Array(GlueSchema)),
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

export const S3HyperDirectTarget: Codec<S3HyperDirectTarget> =
  /* @__PURE__ */ suspend(
    (): Codec<S3HyperDirectTarget> =>
      Struct({
        Name: NodeName,
        Inputs: Schema_Array(NodeId).check(isMinLength(1), isMaxLength(1)),
        Format: optionalKey(TargetFormat),
        PartitionKeys: optionalKey(
          Schema_Array(Schema_Array(EnclosedInStringProperty)),
        ),
        Path: EnclosedInStringProperty,
        Compression: optionalKey(HyperTargetCompressionType),
        SchemaChangePolicy: optionalKey(DirectSchemaChangePolicy),
        AutoDataQuality: optionalKey(AutoDataQuality),
        OutputSchemas: optionalKey(Schema_Array(GlueSchema)),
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

export const DynamoDBELTConnectorSource: Codec<DynamoDBELTConnectorSource> =
  /* @__PURE__ */ suspend(
    (): Codec<DynamoDBELTConnectorSource> =>
      Struct({
        Name: NodeName,
        ConnectionOptions: optionalKey(DDBELTConnectionOptions),
        OutputSchemas: optionalKey(Schema_Array(GlueSchema)),
      }).annotate({ identifier: "DynamoDBELTConnectorSource" }),
  );

export type DynamoDBELTConnectorSource = {
  readonly Name: NodeName;
  readonly ConnectionOptions?: DDBELTConnectionOptions;
  readonly OutputSchemas?: ReadonlyArray<GlueSchema>;
};

export const JDBCConnectorSource: Codec<JDBCConnectorSource> =
  /* @__PURE__ */ suspend(
    (): Codec<JDBCConnectorSource> =>
      Struct({
        Name: NodeName,
        ConnectionName: EnclosedInStringProperty,
        ConnectorName: EnclosedInStringProperty,
        ConnectionType: EnclosedInStringProperty,
        AdditionalOptions: optionalKey(JDBCConnectorOptions),
        ConnectionTable: optionalKey(EnclosedInStringPropertyWithQuote),
        Query: optionalKey(SqlQuery),
        OutputSchemas: optionalKey(Schema_Array(GlueSchema)),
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

export const Filter: Codec<Filter> = /* @__PURE__ */ suspend(
  (): Codec<Filter> =>
    Struct({
      Name: NodeName,
      Inputs: Schema_Array(NodeId).check(isMinLength(1), isMaxLength(1)),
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

export const GroupFilters: Codec<GroupFilters> = /* @__PURE__ */ suspend(
  (): Codec<GroupFilters> =>
    Struct({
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

export const RecipeStep: Codec<RecipeStep> = /* @__PURE__ */ suspend(
  (): Codec<RecipeStep> =>
    Struct({
      Action: RecipeAction,
      ConditionExpressions: optionalKey(Schema_Array(ConditionExpression)),
    }).annotate({ identifier: "RecipeStep" }),
);

export type RecipeStep = {
  readonly Action: RecipeAction;
  readonly ConditionExpressions?: ReadonlyArray<ConditionExpression>;
};

export const DataQualityEvaluationConfigAdditionalRunOptions: Codec<DataQualityEvaluationConfigAdditionalRunOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<DataQualityEvaluationConfigAdditionalRunOptions> =>
      Struct({
        CloudWatchMetricsEnabled: optionalKey(Schema_Boolean),
        ResultsS3Prefix: optionalKey(Schema_String),
        CompositeRuleEvaluationMethod: optionalKey(
          DQCompositeRuleEvaluationMethod,
        ),
        RowLevelResults: optionalKey(RowLevelResultsOptions),
        ProfilingResults: optionalKey(ProfilingResultsOptions),
        ObservationScope: optionalKey(ObservationConfiguration),
        ObservationMode: optionalKey(ObservationMode),
        DataQualityRuleResults: optionalKey(DataQualityRuleResultsOptions),
        ObservationResults: optionalKey(ObservationResultsOptions),
        CustomLogGroupPrefix: optionalKey(Schema_String),
      }).annotate({
        identifier: "DataQualityEvaluationConfigAdditionalRunOptions",
      }),
  );

export type DataQualityEvaluationConfigAdditionalRunOptions = {
  readonly CloudWatchMetricsEnabled?: typeof Schema_Boolean.Type;
  readonly ResultsS3Prefix?: typeof Schema_String.Type;
  readonly CompositeRuleEvaluationMethod?: DQCompositeRuleEvaluationMethod;
  readonly RowLevelResults?: RowLevelResultsOptions;
  readonly ProfilingResults?: ProfilingResultsOptions;
  readonly ObservationScope?: ObservationConfiguration;
  readonly ObservationMode?: ObservationMode;
  readonly DataQualityRuleResults?: DataQualityRuleResultsOptions;
  readonly ObservationResults?: ObservationResultsOptions;
  readonly CustomLogGroupPrefix?: typeof Schema_String.Type;
};

export const DataQualityEvaluationRunAdditionalRunOptions: Codec<DataQualityEvaluationRunAdditionalRunOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<DataQualityEvaluationRunAdditionalRunOptions> =>
      Struct({
        CloudWatchMetricsEnabled: optionalKey(Schema_Boolean),
        ResultsS3Prefix: optionalKey(Schema_String),
        CompositeRuleEvaluationMethod: optionalKey(
          DQCompositeRuleEvaluationMethod,
        ),
        CustomLogGroupPrefix: optionalKey(Schema_String),
        RowLevelResults: optionalKey(RowLevelResultsOptions),
        ProfilingResults: optionalKey(ProfilingResultsOptions),
        ObservationScope: optionalKey(ObservationConfiguration),
        ObservationMode: optionalKey(ObservationMode),
        DataQualityRuleResults: optionalKey(DataQualityRuleResultsOptions),
        ObservationResults: optionalKey(ObservationResultsOptions),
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

export const MLTransform: Codec<MLTransform> = /* @__PURE__ */ suspend(
  (): Codec<MLTransform> =>
    Struct({
      TransformId: optionalKey(HashString),
      Name: optionalKey(NameString),
      Description: optionalKey(DescriptionString),
      Status: optionalKey(TransformStatusType),
      CreatedOn: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedOn: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      InputRecordTables: optionalKey(
        Schema_Array(GlueTable).check(isMinLength(0), isMaxLength(10)),
      ),
      Parameters: optionalKey(TransformParameters),
      EvaluationMetrics: optionalKey(EvaluationMetrics),
      LabelCount: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
      ),
      Schema: optionalKey(
        Schema_Array(SchemaColumn).check(isMinLength(0), isMaxLength(100)),
      ),
      Role: optionalKey(Schema_String),
      GlueVersion: optionalKey(GlueVersionString),
      MaxCapacity: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      WorkerType: optionalKey(WorkerType),
      NumberOfWorkers: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      Timeout: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      MaxRetries: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      TransformEncryption: optionalKey(TransformEncryption),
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

export const TableStatus: Codec<TableStatus> = /* @__PURE__ */ suspend(
  (): Codec<TableStatus> =>
    Struct({
      RequestedBy: optionalKey(NameString),
      UpdatedBy: optionalKey(NameString),
      RequestTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      UpdateTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Action: optionalKey(ResourceAction),
      State: optionalKey(ResourceState),
      Error: optionalKey(ErrorDetail),
      Details: optionalKey(StatusDetails),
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

export const SyncConfiguration: Codec<SyncConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<SyncConfiguration> =>
      Struct({
        RoleArn: IAMRoleArn,
        AssetsSyncConfiguration: optionalKey(AssetsSyncConfiguration),
        LineageSyncConfiguration: optionalKey(LineageSyncConfiguration),
      }).annotate({ identifier: "SyncConfiguration" }),
  );

export type SyncConfiguration = {
  readonly RoleArn: IAMRoleArn;
  readonly AssetsSyncConfiguration?: AssetsSyncConfiguration;
  readonly LineageSyncConfiguration?: LineageSyncConfiguration;
};

export const DataQualityResult: Codec<DataQualityResult> =
  /* @__PURE__ */ suspend(
    (): Codec<DataQualityResult> =>
      Struct({
        ResultId: optionalKey(HashString),
        EvaluationRunMode: optionalKey(DataQualityEvaluationRunMode),
        DataQualityEvaluationConfig: optionalKey(NameString),
        ProfileId: optionalKey(HashString),
        Score: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(1).annotate({
              expected: "a value less than or equal to 1",
            }),
          ),
        ),
        DataSource: optionalKey(DataSource),
        RulesetName: optionalKey(NameString),
        EvaluationContext: optionalKey(Schema_String),
        StartedOn: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        CompletedOn: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        JobName: optionalKey(NameString),
        JobRunId: optionalKey(HashString),
        RulesetEvaluationRunId: optionalKey(HashString),
        RuleResults: optionalKey(
          Schema_Array(DataQualityRuleResult).check(
            isMinLength(0),
            isMaxLength(2000),
          ),
        ),
        AnalyzerResults: optionalKey(
          Schema_Array(DataQualityAnalyzerResult).check(
            isMinLength(0),
            isMaxLength(2000),
          ),
        ),
        Observations: optionalKey(
          Schema_Array(DataQualityObservation).check(
            isMinLength(0),
            isMaxLength(50),
          ),
        ),
        AggregatedMetrics: optionalKey(DataQualityAggregatedMetrics),
      }).annotate({ identifier: "DataQualityResult" }),
  );

export type DataQualityResult = {
  readonly ResultId?: HashString;
  readonly EvaluationRunMode?: DataQualityEvaluationRunMode;
  readonly DataQualityEvaluationConfig?: NameString;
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

export const DataQualityResultV2Item: Codec<DataQualityResultV2Item> =
  /* @__PURE__ */ suspend(
    (): Codec<DataQualityResultV2Item> =>
      Struct({
        ResultId: HashString,
        EvaluationRunMode: optionalKey(DataQualityEvaluationRunMode),
        DataQualityEvaluationConfig: optionalKey(NameString),
        DataSource: optionalKey(DataSource),
        Dimensions: optionalKey(PublishDataQualityResultDimensions),
        Tags: optionalKey(PublishDataQualityResultTags),
        ExecutionStartedOn: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        ExecutionCompletedOn: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        ResultPublishedOn: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        Score: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(1).annotate({
              expected: "a value less than or equal to 1",
            }),
          ),
        ),
        RuleResults: optionalKey(
          Schema_Array(DataQualityRuleResult).check(
            isMinLength(0),
            isMaxLength(2000),
          ),
        ),
        AnalyzerResults: optionalKey(
          Schema_Array(DataQualityAnalyzerResult).check(
            isMinLength(0),
            isMaxLength(2000),
          ),
        ),
        Observations: optionalKey(
          Schema_Array(DataQualityObservation).check(
            isMinLength(0),
            isMaxLength(50),
          ),
        ),
        EvaluationContext: optionalKey(NameString),
        Descriptors: optionalKey(PublishDataQualityResultDescriptors),
        AggregatedMetrics: optionalKey(DataQualityAggregatedMetrics),
        RulesetName: optionalKey(NameString),
      }).annotate({ identifier: "DataQualityResultV2Item" }),
  );

export type DataQualityResultV2Item = {
  readonly ResultId: HashString;
  readonly EvaluationRunMode?: DataQualityEvaluationRunMode;
  readonly DataQualityEvaluationConfig?: NameString;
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

export const DataSourceMap: Codec<DataSourceMap> = /* @__PURE__ */ suspend(
  (): Codec<DataSourceMap> =>
    Schema_Record(Schema_String, DataSource).check(
      isPropertyNames(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_4,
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

export const DataQualityResultFilterCriteria: Codec<DataQualityResultFilterCriteria> =
  /* @__PURE__ */ suspend(
    (): Codec<DataQualityResultFilterCriteria> =>
      Struct({
        DataSource: optionalKey(DataSource),
        JobName: optionalKey(NameString),
        JobRunId: optionalKey(HashString),
        StartedAfter: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        StartedBefore: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        EvaluationRunMode: optionalKey(DataQualityEvaluationRunMode),
        DataQualityEvaluationConfig: optionalKey(NameString),
      }).annotate({ identifier: "DataQualityResultFilterCriteria" }),
  );

export type DataQualityResultFilterCriteria = {
  readonly DataSource?: DataSource;
  readonly JobName?: NameString;
  readonly JobRunId?: HashString;
  readonly StartedAfter?: typeof Schema_Number.Type;
  readonly StartedBefore?: typeof Schema_Number.Type;
  readonly EvaluationRunMode?: DataQualityEvaluationRunMode;
  readonly DataQualityEvaluationConfig?: NameString;
};

export const DataQualityResultDescription: Codec<DataQualityResultDescription> =
  /* @__PURE__ */ suspend(
    (): Codec<DataQualityResultDescription> =>
      Struct({
        ResultId: optionalKey(HashString),
        EvaluationRunMode: optionalKey(DataQualityEvaluationRunMode),
        DataQualityEvaluationConfig: optionalKey(NameString),
        DataSource: optionalKey(DataSource),
        JobName: optionalKey(NameString),
        JobRunId: optionalKey(HashString),
        StartedOn: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      }).annotate({ identifier: "DataQualityResultDescription" }),
  );

export type DataQualityResultDescription = {
  readonly ResultId?: HashString;
  readonly EvaluationRunMode?: DataQualityEvaluationRunMode;
  readonly DataQualityEvaluationConfig?: NameString;
  readonly DataSource?: DataSource;
  readonly JobName?: NameString;
  readonly JobRunId?: HashString;
  readonly StartedOn?: typeof Schema_Number.Type;
};

export const DataQualityResultsV2FilterCriteria: Codec<DataQualityResultsV2FilterCriteria> =
  /* @__PURE__ */ suspend(
    (): Codec<DataQualityResultsV2FilterCriteria> =>
      Struct({
        DataSource: optionalKey(DataSource),
        PublishedAfter: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        PublishedBefore: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        Dimensions: optionalKey(PublishDataQualityResultDimensions),
        EvaluationContext: optionalKey(NameString),
        EvaluationRunMode: optionalKey(DataQualityEvaluationRunMode),
        DataQualityEvaluationConfig: optionalKey(NameString),
      }).annotate({ identifier: "DataQualityResultsV2FilterCriteria" }),
  );

export type DataQualityResultsV2FilterCriteria = {
  readonly DataSource?: DataSource;
  readonly PublishedAfter?: typeof Schema_Number.Type;
  readonly PublishedBefore?: typeof Schema_Number.Type;
  readonly Dimensions?: PublishDataQualityResultDimensions;
  readonly EvaluationContext?: NameString;
  readonly EvaluationRunMode?: DataQualityEvaluationRunMode;
  readonly DataQualityEvaluationConfig?: NameString;
};

export const DataQualityResultsV2Description: Codec<DataQualityResultsV2Description> =
  /* @__PURE__ */ suspend(
    (): Codec<DataQualityResultsV2Description> =>
      Struct({
        ResultId: optionalKey(HashString),
        EvaluationRunMode: optionalKey(DataQualityEvaluationRunMode),
        DataQualityEvaluationConfig: optionalKey(NameString),
        DataSource: optionalKey(DataSource),
        ResultPublishedOn: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        Dimensions: optionalKey(PublishDataQualityResultDimensions),
        EvaluationContext: optionalKey(NameString),
        Descriptors: optionalKey(PublishDataQualityResultDescriptors),
      }).annotate({ identifier: "DataQualityResultsV2Description" }),
  );

export type DataQualityResultsV2Description = {
  readonly ResultId?: HashString;
  readonly EvaluationRunMode?: DataQualityEvaluationRunMode;
  readonly DataQualityEvaluationConfig?: NameString;
  readonly DataSource?: DataSource;
  readonly ResultPublishedOn?: typeof Schema_Number.Type;
  readonly Dimensions?: PublishDataQualityResultDimensions;
  readonly EvaluationContext?: NameString;
  readonly Descriptors?: PublishDataQualityResultDescriptors;
};

export const DataQualityRuleRecommendationRunFilter: Codec<DataQualityRuleRecommendationRunFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<DataQualityRuleRecommendationRunFilter> =>
      Struct({
        DataSource: DataSource,
        StartedBefore: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        StartedAfter: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      }).annotate({ identifier: "DataQualityRuleRecommendationRunFilter" }),
  );

export type DataQualityRuleRecommendationRunFilter = {
  readonly DataSource: DataSource;
  readonly StartedBefore?: typeof Schema_Number.Type;
  readonly StartedAfter?: typeof Schema_Number.Type;
};

export const DataQualityRuleRecommendationRunDescription: Codec<DataQualityRuleRecommendationRunDescription> =
  /* @__PURE__ */ suspend(
    (): Codec<DataQualityRuleRecommendationRunDescription> =>
      Struct({
        RunId: optionalKey(HashString),
        Status: optionalKey(TaskStatusType),
        StartedOn: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        DataSource: optionalKey(DataSource),
        CreatedRulesetName: optionalKey(NameString),
        RecommendationMode: optionalKey(RecommendationMode),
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

export const DataQualityRulesetEvaluationRunFilter: Codec<DataQualityRulesetEvaluationRunFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<DataQualityRulesetEvaluationRunFilter> =>
      Struct({
        DataSource: DataSource,
        StartedBefore: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        StartedAfter: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        RulesetName: optionalKey(NameString),
      }).annotate({ identifier: "DataQualityRulesetEvaluationRunFilter" }),
  );

export type DataQualityRulesetEvaluationRunFilter = {
  readonly DataSource: DataSource;
  readonly StartedBefore?: typeof Schema_Number.Type;
  readonly StartedAfter?: typeof Schema_Number.Type;
  readonly RulesetName?: NameString;
};

export const DataQualityRulesetEvaluationRunDescription: Codec<DataQualityRulesetEvaluationRunDescription> =
  /* @__PURE__ */ suspend(
    (): Codec<DataQualityRulesetEvaluationRunDescription> =>
      Struct({
        RunId: optionalKey(HashString),
        Status: optionalKey(TaskStatusType),
        StartedOn: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        DataSource: optionalKey(DataSource),
      }).annotate({ identifier: "DataQualityRulesetEvaluationRunDescription" }),
  );

export type DataQualityRulesetEvaluationRunDescription = {
  readonly RunId?: HashString;
  readonly Status?: TaskStatusType;
  readonly StartedOn?: typeof Schema_Number.Type;
  readonly DataSource?: DataSource;
};

export const TableOptimizer: Codec<TableOptimizer> = /* @__PURE__ */ suspend(
  (): Codec<TableOptimizer> =>
    Struct({
      type: optionalKey(TableOptimizerType),
      configuration: optionalKey(TableOptimizerConfiguration),
      lastRun: optionalKey(TableOptimizerRun),
      configurationSource: optionalKey(ConfigurationSource),
    }).annotate({ identifier: "TableOptimizer" }),
);

export type TableOptimizer = {
  readonly type?: TableOptimizerType;
  readonly configuration?: TableOptimizerConfiguration;
  readonly lastRun?: TableOptimizerRun;
  readonly configurationSource?: ConfigurationSource;
};

export const PartitionInput: Codec<PartitionInput> = /* @__PURE__ */ suspend(
  (): Codec<PartitionInput> =>
    Struct({
      Values: optionalKey(Schema_Array(ValueString)),
      LastAccessTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      StorageDescriptor: optionalKey(StorageDescriptor),
      Parameters: optionalKey(ParametersMap),
      LastAnalyzedTime: optionalKey(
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

export const Partition: Codec<Partition> = /* @__PURE__ */ suspend(
  (): Codec<Partition> =>
    Struct({
      Values: optionalKey(Schema_Array(ValueString)),
      DatabaseName: optionalKey(NameString),
      TableName: optionalKey(NameString),
      CreationTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastAccessTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      StorageDescriptor: optionalKey(StorageDescriptor),
      Parameters: optionalKey(ParametersMap),
      LastAnalyzedTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CatalogId: optionalKey(CatalogIdString),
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

export const TableInput: Codec<TableInput> = /* @__PURE__ */ suspend(
  (): Codec<TableInput> =>
    Struct({
      Name: NameString,
      Description: optionalKey(DescriptionString),
      Owner: optionalKey(NameString),
      LastAccessTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastAnalyzedTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Retention: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      StorageDescriptor: optionalKey(StorageDescriptor),
      PartitionKeys: optionalKey(Schema_Array(Column)),
      ViewOriginalText: optionalKey(ViewTextString),
      ViewExpandedText: optionalKey(ViewTextString),
      TableType: optionalKey(TableTypeString),
      Parameters: optionalKey(ParametersMap),
      TargetTable: optionalKey(TableIdentifier),
      FederatedTable: optionalKey(FederatedTable),
      ViewDefinition: optionalKey(ViewDefinitionInput),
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

export const TriggerNodeDetails: Codec<TriggerNodeDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<TriggerNodeDetails> =>
      Struct({
        Trigger: optionalKey(Trigger),
      }).annotate({ identifier: "TriggerNodeDetails" }),
  );

export type TriggerNodeDetails = {
  readonly Trigger?: Trigger;
};

export const ConnectorAuthenticationConfiguration: Codec<ConnectorAuthenticationConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<ConnectorAuthenticationConfiguration> =>
      Struct({
        AuthenticationTypes: Schema_Array(AuthenticationType),
        OAuth2Properties: optionalKey(ConnectorOAuth2Properties),
        BasicAuthenticationProperties: optionalKey(
          BasicAuthenticationProperties,
        ),
        CustomAuthenticationProperties: optionalKey(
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

export const AuthConfiguration: Codec<AuthConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<AuthConfiguration> =>
      Struct({
        AuthenticationType: Property,
        SecretArn: optionalKey(Property),
        OAuth2Properties: optionalKey(PropertiesMap),
        BasicAuthenticationProperties: optionalKey(PropertiesMap),
        CustomAuthenticationProperties: optionalKey(PropertiesMap),
      }).annotate({ identifier: "AuthConfiguration" }),
  );

export type AuthConfiguration = {
  readonly AuthenticationType: Property;
  readonly SecretArn?: Property;
  readonly OAuth2Properties?: PropertiesMap;
  readonly BasicAuthenticationProperties?: PropertiesMap;
  readonly CustomAuthenticationProperties?: PropertiesMap;
};

export const ComputeEnvironmentConfiguration: Codec<ComputeEnvironmentConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<ComputeEnvironmentConfiguration> =>
      Struct({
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
        PhysicalConnectionPropertiesRequired: optionalKey(Schema_Boolean),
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

export const PaginationConfiguration: Codec<PaginationConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<PaginationConfiguration> =>
      Struct({
        CursorConfiguration: optionalKey(CursorConfiguration),
        OffsetConfiguration: optionalKey(OffsetConfiguration),
      }).annotate({ identifier: "PaginationConfiguration" }),
  );

export type PaginationConfiguration = {
  readonly CursorConfiguration?: CursorConfiguration;
  readonly OffsetConfiguration?: OffsetConfiguration;
};

export const ColumnStatisticsError: Codec<ColumnStatisticsError> =
  /* @__PURE__ */ suspend(
    (): Codec<ColumnStatisticsError> =>
      Struct({
        ColumnStatistics: optionalKey(ColumnStatistics),
        Error: optionalKey(ErrorDetail),
      }).annotate({ identifier: "ColumnStatisticsError" }),
  );

export type ColumnStatisticsError = {
  readonly ColumnStatistics?: ColumnStatistics;
  readonly Error?: ErrorDetail;
};

export const Connection: Codec<Connection> = /* @__PURE__ */ suspend(
  (): Codec<Connection> =>
    Struct({
      Name: optionalKey(NameString),
      Description: optionalKey(DescriptionString),
      ConnectionType: optionalKey(ConnectionType),
      MatchCriteria: optionalKey(
        Schema_Array(NameString).check(isMinLength(0), isMaxLength(10)),
      ),
      ConnectionProperties: optionalKey(ConnectionProperties),
      SparkProperties: optionalKey(PropertyMap),
      AthenaProperties: optionalKey(PropertyMap),
      PythonProperties: optionalKey(PropertyMap),
      PhysicalConnectionRequirements: optionalKey(
        PhysicalConnectionRequirements,
      ),
      CreationTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastUpdatedTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastUpdatedBy: optionalKey(NameString),
      Status: optionalKey(ConnectionStatus),
      StatusReason: optionalKey(LongValueString),
      LastConnectionValidationTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      AuthenticationConfiguration: optionalKey(AuthenticationConfiguration),
      ConnectionSchemaVersion: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(2).annotate({
            expected: "a value less than or equal to 2",
          }),
        ),
      ),
      CompatibleComputeEnvironments: optionalKey(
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

export const ConnectionInput: Codec<ConnectionInput> = /* @__PURE__ */ suspend(
  (): Codec<ConnectionInput> =>
    Struct({
      Name: NameString,
      Description: optionalKey(DescriptionString),
      ConnectionType: ConnectionType,
      MatchCriteria: optionalKey(
        Schema_Array(NameString).check(isMinLength(0), isMaxLength(10)),
      ),
      ConnectionProperties: ConnectionProperties,
      SparkProperties: optionalKey(PropertyMap),
      AthenaProperties: optionalKey(PropertyMap),
      PythonProperties: optionalKey(PropertyMap),
      PhysicalConnectionRequirements: optionalKey(
        PhysicalConnectionRequirements,
      ),
      AuthenticationConfiguration: optionalKey(
        AuthenticationConfigurationInput,
      ),
      ValidateCredentials: optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      ValidateForComputeEnvironments: optionalKey(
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

export const TestConnectionInput: Codec<TestConnectionInput> =
  /* @__PURE__ */ suspend(
    (): Codec<TestConnectionInput> =>
      Struct({
        ConnectionType: ConnectionType,
        ConnectionProperties: ConnectionProperties,
        AuthenticationConfiguration: optionalKey(
          AuthenticationConfigurationInput,
        ),
      }).annotate({ identifier: "TestConnectionInput" }),
  );

export type TestConnectionInput = {
  readonly ConnectionType: ConnectionType;
  readonly ConnectionProperties: ConnectionProperties;
  readonly AuthenticationConfiguration?: AuthenticationConfigurationInput;
};

export const IcebergInput: Codec<IcebergInput> = /* @__PURE__ */ suspend(
  (): Codec<IcebergInput> =>
    Struct({
      MetadataOperation: MetadataOperation,
      Version: optionalKey(VersionString),
      CreateIcebergTableInput: optionalKey(CreateIcebergTableInput),
    }).annotate({ identifier: "IcebergInput" }),
);

export type IcebergInput = {
  readonly MetadataOperation: MetadataOperation;
  readonly Version?: VersionString;
  readonly CreateIcebergTableInput?: CreateIcebergTableInput;
};

export const UpdateIcebergTableInput: Codec<UpdateIcebergTableInput> =
  /* @__PURE__ */ suspend(
    (): Codec<UpdateIcebergTableInput> =>
      Struct({
        Updates: Schema_Array(IcebergTableUpdate),
      }).annotate({ identifier: "UpdateIcebergTableInput" }),
  );

export type UpdateIcebergTableInput = {
  readonly Updates: ReadonlyArray<IcebergTableUpdate>;
};

export const Route: Codec<Route> = /* @__PURE__ */ suspend(
  (): Codec<Route> =>
    Struct({
      Name: NodeName,
      Inputs: Schema_Array(NodeId).check(isMinLength(1), isMaxLength(1)),
      GroupFiltersList: Schema_Array(GroupFilters),
    }).annotate({ identifier: "Route" }),
);

export type Route = {
  readonly Name: NodeName;
  readonly Inputs: ReadonlyArray<NodeId>;
  readonly GroupFiltersList: ReadonlyArray<GroupFilters>;
};

export const Recipe: Codec<Recipe> = /* @__PURE__ */ suspend(
  (): Codec<Recipe> =>
    Struct({
      Name: NodeName,
      Inputs: Schema_Array(NodeId).check(isMinLength(1), isMaxLength(1)),
      RecipeReference: optionalKey(RecipeReference),
      RecipeSteps: optionalKey(Schema_Array(RecipeStep)),
    }).annotate({ identifier: "Recipe" }),
);

export type Recipe = {
  readonly Name: NodeName;
  readonly Inputs: ReadonlyArray<NodeId>;
  readonly RecipeReference?: RecipeReference;
  readonly RecipeSteps?: ReadonlyArray<RecipeStep>;
};

export const Table: Codec<Table> = /* @__PURE__ */ suspend(
  (): Codec<Table> =>
    Struct({
      Name: NameString,
      DatabaseName: optionalKey(NameString),
      Description: optionalKey(DescriptionString),
      Owner: optionalKey(NameString),
      CreateTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      UpdateTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastAccessTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastAnalyzedTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Retention: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      StorageDescriptor: optionalKey(StorageDescriptor),
      PartitionKeys: optionalKey(Schema_Array(Column)),
      ViewOriginalText: optionalKey(ViewTextString),
      ViewExpandedText: optionalKey(ViewTextString),
      TableType: optionalKey(TableTypeString),
      Parameters: optionalKey(ParametersMap),
      CreatedBy: optionalKey(NameString),
      IsRegisteredWithLakeFormation: optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      TargetTable: optionalKey(TableIdentifier),
      CatalogId: optionalKey(CatalogIdString),
      VersionId: optionalKey(VersionString),
      FederatedTable: optionalKey(FederatedTable),
      ViewDefinition: optionalKey(ViewDefinition),
      IsMultiDialectView: optionalKey(Schema_Boolean),
      IsMaterializedView: optionalKey(Schema_Boolean),
      IcebergTableMetadata: optionalKey(IcebergTableMetadata),
      Status: optionalKey(TableStatus),
      RLSProperties: optionalKey(RLSProperties),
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

export const FederatedCatalog: Codec<FederatedCatalog> =
  /* @__PURE__ */ suspend(
    (): Codec<FederatedCatalog> =>
      Struct({
        Identifier: optionalKey(FederationIdentifier),
        ConnectionName: optionalKey(NameString),
        ConnectionType: optionalKey(NameString),
        SyncConfiguration: optionalKey(SyncConfiguration),
      }).annotate({ identifier: "FederatedCatalog" }),
  );

export type FederatedCatalog = {
  readonly Identifier?: FederationIdentifier;
  readonly ConnectionName?: NameString;
  readonly ConnectionType?: NameString;
  readonly SyncConfiguration?: SyncConfiguration;
};

export const DataQualityRulesetEvaluationRun: Codec<DataQualityRulesetEvaluationRun> =
  /* @__PURE__ */ suspend(
    (): Codec<DataQualityRulesetEvaluationRun> =>
      Struct({
        RunId: optionalKey(HashString),
        DataSource: optionalKey(DataSource),
        Role: optionalKey(Schema_String),
        NumberOfWorkers: optionalKey(
          Schema_Number.annotate({ format: "int32" }).check(isInt()),
        ),
        Timeout: optionalKey(
          Schema_Number.annotate({ format: "int32" }).check(
            isInt(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
        AdditionalRunOptions: optionalKey(
          DataQualityEvaluationRunAdditionalRunOptions,
        ),
        Status: optionalKey(TaskStatusType),
        ErrorString: optionalKey(Schema_String),
        StartedOn: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        LastModifiedOn: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        CompletedOn: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        ExecutionTime: optionalKey(
          Schema_Number.annotate({ format: "int32", default: 0 }).check(
            isInt(),
          ),
        ),
        RulesetNames: optionalKey(
          Schema_Array(NameString).check(isMinLength(1), isMaxLength(10)),
        ),
        ResultIds: optionalKey(
          Schema_Array(HashString).check(isMinLength(1), isMaxLength(10)),
        ),
        AdditionalDataSources: optionalKey(DataSourceMap),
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

export const BatchTableOptimizer: Codec<BatchTableOptimizer> =
  /* @__PURE__ */ suspend(
    (): Codec<BatchTableOptimizer> =>
      Struct({
        catalogId: optionalKey(CatalogIdString),
        databaseName: optionalKey(DatabaseNameString),
        tableName: optionalKey(TableNameString),
        tableOptimizer: optionalKey(TableOptimizer),
      }).annotate({ identifier: "BatchTableOptimizer" }),
  );

export type BatchTableOptimizer = {
  readonly catalogId?: CatalogIdString;
  readonly databaseName?: DatabaseNameString;
  readonly tableName?: TableNameString;
  readonly tableOptimizer?: TableOptimizer;
};

export const BatchUpdatePartitionRequestEntry: Codec<BatchUpdatePartitionRequestEntry> =
  /* @__PURE__ */ suspend(
    (): Codec<BatchUpdatePartitionRequestEntry> =>
      Struct({
        PartitionValueList: Schema_Array(ValueString).check(
          isMinLength(0),
          isMaxLength(100),
        ),
        PartitionInput: PartitionInput,
      }).annotate({ identifier: "BatchUpdatePartitionRequestEntry" }),
  );

export type BatchUpdatePartitionRequestEntry = {
  readonly PartitionValueList: ReadonlyArray<ValueString>;
  readonly PartitionInput: PartitionInput;
};

export const UnfilteredPartition: Codec<UnfilteredPartition> =
  /* @__PURE__ */ suspend(
    (): Codec<UnfilteredPartition> =>
      Struct({
        Partition: optionalKey(Partition),
        AuthorizedColumns: optionalKey(Schema_Array(NameString)),
        IsRegisteredWithLakeFormation: optionalKey(
          Schema_Boolean.annotate({ default: false }),
        ),
      }).annotate({ identifier: "UnfilteredPartition" }),
  );

export type UnfilteredPartition = {
  readonly Partition?: Partition;
  readonly AuthorizedColumns?: ReadonlyArray<NameString>;
  readonly IsRegisteredWithLakeFormation?: typeof Schema_Boolean.Type;
};

export const Node: Codec<Node> = /* @__PURE__ */ suspend(
  (): Codec<Node> =>
    Struct({
      Type: optionalKey(NodeType),
      Name: optionalKey(NameString),
      UniqueId: optionalKey(NameString),
      TriggerDetails: optionalKey(TriggerNodeDetails),
      JobDetails: optionalKey(JobNodeDetails),
      CrawlerDetails: optionalKey(CrawlerNodeDetails),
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

export const ComputeEnvironmentConfigurationMap: Codec<ComputeEnvironmentConfigurationMap> =
  /* @__PURE__ */ suspend(
    (): Codec<ComputeEnvironmentConfigurationMap> =>
      Schema_Record(Schema_String, ComputeEnvironmentConfiguration).check(
        isPropertyNames(
          Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        ).annotate({
          identifier: "ComputeEnvironmentConfigurationMap",
          expected: "an object with property names matching the schema",
        }),
      ),
  );

export type ComputeEnvironmentConfigurationMap = Readonly<
  Record<typeof Schema_String.Type, ComputeEnvironmentConfiguration>
>;

export const SourceConfiguration: Codec<SourceConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<SourceConfiguration> =>
      Struct({
        RequestMethod: optionalKey(HTTPMethod),
        RequestPath: optionalKey(PathString),
        RequestParameters: optionalKey(Schema_Array(ConnectorProperty)),
        ResponseConfiguration: optionalKey(ResponseConfiguration),
        PaginationConfiguration: optionalKey(PaginationConfiguration),
        FilterConfiguration: optionalKey(FilterConfiguration),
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

export const OpenTableFormatInput: Codec<OpenTableFormatInput> =
  /* @__PURE__ */ suspend(
    (): Codec<OpenTableFormatInput> =>
      Struct({
        IcebergInput: optionalKey(IcebergInput),
      }).annotate({ identifier: "OpenTableFormatInput" }),
  );

export type OpenTableFormatInput = {
  readonly IcebergInput?: IcebergInput;
};

export const UpdateIcebergInput: Codec<UpdateIcebergInput> =
  /* @__PURE__ */ suspend(
    (): Codec<UpdateIcebergInput> =>
      Struct({
        UpdateIcebergTableInput: UpdateIcebergTableInput,
      }).annotate({ identifier: "UpdateIcebergInput" }),
  );

export type UpdateIcebergInput = {
  readonly UpdateIcebergTableInput: UpdateIcebergTableInput;
};

export const CodeGenConfigurationNode: Codec<CodeGenConfigurationNode> =
  /* @__PURE__ */ suspend(
    (): Codec<CodeGenConfigurationNode> =>
      Struct({
        AthenaConnectorSource: optionalKey(AthenaConnectorSource),
        JDBCConnectorSource: optionalKey(JDBCConnectorSource),
        SparkConnectorSource: optionalKey(SparkConnectorSource),
        CatalogSource: optionalKey(CatalogSource),
        RedshiftSource: optionalKey(RedshiftSource),
        S3CatalogSource: optionalKey(S3CatalogSource),
        S3CsvSource: optionalKey(S3CsvSource),
        S3JsonSource: optionalKey(S3JsonSource),
        S3ParquetSource: optionalKey(S3ParquetSource),
        RelationalCatalogSource: optionalKey(RelationalCatalogSource),
        DynamoDBCatalogSource: optionalKey(DynamoDBCatalogSource),
        JDBCConnectorTarget: optionalKey(JDBCConnectorTarget),
        SparkConnectorTarget: optionalKey(SparkConnectorTarget),
        CatalogTarget: optionalKey(BasicCatalogTarget),
        RedshiftTarget: optionalKey(RedshiftTarget),
        S3CatalogTarget: optionalKey(S3CatalogTarget),
        S3GlueParquetTarget: optionalKey(S3GlueParquetTarget),
        S3DirectTarget: optionalKey(S3DirectTarget),
        ApplyMapping: optionalKey(ApplyMapping),
        SelectFields: optionalKey(SelectFields),
        DropFields: optionalKey(DropFields),
        RenameField: optionalKey(RenameField),
        Spigot: optionalKey(Spigot),
        Join: optionalKey(Join),
        SplitFields: optionalKey(SplitFields),
        SelectFromCollection: optionalKey(SelectFromCollection),
        FillMissingValues: optionalKey(FillMissingValues),
        Filter: optionalKey(Filter),
        CustomCode: optionalKey(CustomCode),
        SparkSQL: optionalKey(SparkSQL),
        DirectKinesisSource: optionalKey(DirectKinesisSource),
        DirectKafkaSource: optionalKey(DirectKafkaSource),
        CatalogKinesisSource: optionalKey(CatalogKinesisSource),
        CatalogKafkaSource: optionalKey(CatalogKafkaSource),
        DropNullFields: optionalKey(DropNullFields),
        Merge: optionalKey(Merge),
        Union: optionalKey(Union),
        PIIDetection: optionalKey(PIIDetection),
        Aggregate: optionalKey(Aggregate),
        DropDuplicates: optionalKey(DropDuplicates),
        GovernedCatalogTarget: optionalKey(GovernedCatalogTarget),
        GovernedCatalogSource: optionalKey(GovernedCatalogSource),
        MicrosoftSQLServerCatalogSource: optionalKey(
          MicrosoftSQLServerCatalogSource,
        ),
        MySQLCatalogSource: optionalKey(MySQLCatalogSource),
        OracleSQLCatalogSource: optionalKey(OracleSQLCatalogSource),
        PostgreSQLCatalogSource: optionalKey(PostgreSQLCatalogSource),
        MicrosoftSQLServerCatalogTarget: optionalKey(
          MicrosoftSQLServerCatalogTarget,
        ),
        MySQLCatalogTarget: optionalKey(MySQLCatalogTarget),
        OracleSQLCatalogTarget: optionalKey(OracleSQLCatalogTarget),
        PostgreSQLCatalogTarget: optionalKey(PostgreSQLCatalogTarget),
        Route: optionalKey(Route),
        DynamicTransform: optionalKey(DynamicTransform),
        EvaluateDataQuality: optionalKey(EvaluateDataQuality),
        S3CatalogHudiSource: optionalKey(S3CatalogHudiSource),
        CatalogHudiSource: optionalKey(CatalogHudiSource),
        S3HudiSource: optionalKey(S3HudiSource),
        S3HudiCatalogTarget: optionalKey(S3HudiCatalogTarget),
        S3HudiDirectTarget: optionalKey(S3HudiDirectTarget),
        DirectJDBCSource: optionalKey(DirectJDBCSource),
        S3CatalogDeltaSource: optionalKey(S3CatalogDeltaSource),
        CatalogDeltaSource: optionalKey(CatalogDeltaSource),
        S3DeltaSource: optionalKey(S3DeltaSource),
        S3DeltaCatalogTarget: optionalKey(S3DeltaCatalogTarget),
        S3DeltaDirectTarget: optionalKey(S3DeltaDirectTarget),
        AmazonRedshiftSource: optionalKey(AmazonRedshiftSource),
        AmazonRedshiftTarget: optionalKey(AmazonRedshiftTarget),
        EvaluateDataQualityMultiFrame: optionalKey(
          EvaluateDataQualityMultiFrame,
        ),
        Recipe: optionalKey(Recipe),
        SnowflakeSource: optionalKey(SnowflakeSource),
        SnowflakeTarget: optionalKey(SnowflakeTarget),
        ConnectorDataSource: optionalKey(ConnectorDataSource),
        ConnectorDataTarget: optionalKey(ConnectorDataTarget),
        S3CatalogIcebergSource: optionalKey(S3CatalogIcebergSource),
        CatalogIcebergSource: optionalKey(CatalogIcebergSource),
        S3IcebergCatalogTarget: optionalKey(S3IcebergCatalogTarget),
        S3IcebergDirectTarget: optionalKey(S3IcebergDirectTarget),
        S3ExcelSource: optionalKey(S3ExcelSource),
        S3HyperDirectTarget: optionalKey(S3HyperDirectTarget),
        DynamoDBELTConnectorSource: optionalKey(DynamoDBELTConnectorSource),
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

export const TableVersion: Codec<TableVersion> = /* @__PURE__ */ suspend(
  (): Codec<TableVersion> =>
    Struct({
      Table: optionalKey(Table),
      VersionId: optionalKey(VersionString),
    }).annotate({ identifier: "TableVersion" }),
);

export type TableVersion = {
  readonly Table?: Table;
  readonly VersionId?: VersionString;
};

export const CatalogInput: Codec<CatalogInput> = /* @__PURE__ */ suspend(
  (): Codec<CatalogInput> =>
    Struct({
      Description: optionalKey(DescriptionString),
      FederatedCatalog: optionalKey(FederatedCatalog),
      Parameters: optionalKey(ParametersMap),
      TargetRedshiftCatalog: optionalKey(TargetRedshiftCatalog),
      CatalogProperties: optionalKey(CatalogProperties),
      CreateTableDefaultPermissions: optionalKey(
        Schema_Array(PrincipalPermissions),
      ),
      CreateDatabaseDefaultPermissions: optionalKey(
        Schema_Array(PrincipalPermissions),
      ),
      AllowFullTableExternalDataAccess: optionalKey(
        AllowFullTableExternalDataAccessEnum,
      ),
      OverwriteChildResourcePermissionsWithDefault: optionalKey(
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

export const Catalog: Codec<Catalog> = /* @__PURE__ */ suspend(
  (): Codec<Catalog> =>
    Struct({
      CatalogId: optionalKey(CatalogIdString),
      Name: CatalogNameString,
      ResourceArn: optionalKey(Schema_String),
      Description: optionalKey(DescriptionString),
      Parameters: optionalKey(ParametersMap),
      CreateTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      UpdateTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      TargetRedshiftCatalog: optionalKey(TargetRedshiftCatalog),
      FederatedCatalog: optionalKey(FederatedCatalog),
      CatalogProperties: optionalKey(CatalogPropertiesOutput),
      CreateTableDefaultPermissions: optionalKey(
        Schema_Array(PrincipalPermissions),
      ),
      CreateDatabaseDefaultPermissions: optionalKey(
        Schema_Array(PrincipalPermissions),
      ),
      AllowFullTableExternalDataAccess: optionalKey(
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

export const WorkflowGraph: Codec<WorkflowGraph> = /* @__PURE__ */ suspend(
  (): Codec<WorkflowGraph> =>
    Struct({
      Nodes: optionalKey(Schema_Array(Node)),
      Edges: optionalKey(Schema_Array(Edge)),
    }).annotate({ identifier: "WorkflowGraph" }),
);

export type WorkflowGraph = {
  readonly Nodes?: ReadonlyArray<Node>;
  readonly Edges?: ReadonlyArray<Edge>;
};

export const EntityConfiguration: Codec<EntityConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<EntityConfiguration> =>
      Struct({
        SourceConfiguration: optionalKey(SourceConfiguration),
        Schema: optionalKey(FieldDefinitionMap),
      }).annotate({ identifier: "EntityConfiguration" }),
  );

export type EntityConfiguration = {
  readonly SourceConfiguration?: SourceConfiguration;
  readonly Schema?: FieldDefinitionMap;
};

export const UpdateOpenTableFormatInput: Codec<UpdateOpenTableFormatInput> =
  /* @__PURE__ */ suspend(
    (): Codec<UpdateOpenTableFormatInput> =>
      Struct({
        UpdateIcebergInput: optionalKey(UpdateIcebergInput),
      }).annotate({ identifier: "UpdateOpenTableFormatInput" }),
  );

export type UpdateOpenTableFormatInput = {
  readonly UpdateIcebergInput?: UpdateIcebergInput;
};

export const CodeGenConfigurationNodes: Codec<CodeGenConfigurationNodes> =
  /* @__PURE__ */ suspend(
    (): Codec<CodeGenConfigurationNodes> =>
      Schema_Record(Schema_String, CodeGenConfigurationNode)
        .annotate({ format: "password" })
        .check(
          isPropertyNames(Schema_String.check(schemaPattern_16)).annotate({
            identifier: "CodeGenConfigurationNodes",
            expected: "an object with property names matching the schema",
          }),
        ),
  );

export type CodeGenConfigurationNodes = Readonly<
  Record<typeof Schema_String.Type, CodeGenConfigurationNode>
>;

export const WorkflowRun: Codec<WorkflowRun> = /* @__PURE__ */ suspend(
  (): Codec<WorkflowRun> =>
    Struct({
      Name: optionalKey(NameString),
      WorkflowRunId: optionalKey(IdString),
      PreviousRunId: optionalKey(IdString),
      WorkflowRunProperties: optionalKey(WorkflowRunProperties),
      StartedOn: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CompletedOn: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Status: optionalKey(WorkflowRunStatus),
      ErrorMessage: optionalKey(Schema_String),
      Statistics: optionalKey(WorkflowRunStatistics),
      Graph: optionalKey(WorkflowGraph),
      StartingEventBatchCondition: optionalKey(StartingEventBatchCondition),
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

export const EntityConfigurationMap: Codec<EntityConfigurationMap> =
  /* @__PURE__ */ suspend(
    (): Codec<EntityConfigurationMap> =>
      Schema_Record(Schema_String, EntityConfiguration).check(
        isPropertyNames(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_38,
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

export const Job: Codec<Job> = /* @__PURE__ */ suspend(
  (): Codec<Job> =>
    Struct({
      Name: optionalKey(NameString),
      JobMode: optionalKey(JobMode),
      JobRunQueuingEnabled: optionalKey(Schema_Boolean),
      Description: optionalKey(DescriptionString),
      LogUri: optionalKey(Schema_String),
      Role: optionalKey(Schema_String),
      CreatedOn: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedOn: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      ExecutionProperty: optionalKey(ExecutionProperty),
      Command: optionalKey(JobCommand),
      DefaultArguments: optionalKey(GenericMap),
      NonOverridableArguments: optionalKey(GenericMap),
      Connections: optionalKey(ConnectionsList),
      MaxRetries: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
      ),
      AllocatedCapacity: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
      ),
      Timeout: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      MaxCapacity: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      WorkerType: optionalKey(WorkerType),
      NumberOfWorkers: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      SecurityConfiguration: optionalKey(NameString),
      NotificationProperty: optionalKey(NotificationProperty),
      GlueVersion: optionalKey(GlueVersionString),
      CodeGenConfigurationNodes: optionalKey(CodeGenConfigurationNodes),
      ExecutionClass: optionalKey(ExecutionClass),
      SourceControlDetails: optionalKey(SourceControlDetails),
      MaintenanceWindow: optionalKey(MaintenanceWindow),
      ProfileName: optionalKey(NameString),
      AutoUpgradeMetadata: optionalKey(AutoUpgradeMetadata),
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
  readonly AutoUpgradeMetadata?: AutoUpgradeMetadata;
};

export const JobUpdate: Codec<JobUpdate> = /* @__PURE__ */ suspend(
  (): Codec<JobUpdate> =>
    Struct({
      JobMode: optionalKey(JobMode),
      JobRunQueuingEnabled: optionalKey(Schema_Boolean),
      Description: optionalKey(DescriptionString),
      LogUri: optionalKey(Schema_String),
      Role: optionalKey(Schema_String),
      ExecutionProperty: optionalKey(ExecutionProperty),
      Command: optionalKey(JobCommand),
      DefaultArguments: optionalKey(GenericMap),
      NonOverridableArguments: optionalKey(GenericMap),
      Connections: optionalKey(ConnectionsList),
      MaxRetries: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
      ),
      AllocatedCapacity: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
      ),
      Timeout: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      MaxCapacity: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      WorkerType: optionalKey(WorkerType),
      NumberOfWorkers: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      SecurityConfiguration: optionalKey(NameString),
      NotificationProperty: optionalKey(NotificationProperty),
      GlueVersion: optionalKey(GlueVersionString),
      CodeGenConfigurationNodes: optionalKey(CodeGenConfigurationNodes),
      ExecutionClass: optionalKey(ExecutionClass),
      SourceControlDetails: optionalKey(SourceControlDetails),
      MaintenanceWindow: optionalKey(MaintenanceWindow),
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

export const Workflow: Codec<Workflow> = /* @__PURE__ */ suspend(
  (): Codec<Workflow> =>
    Struct({
      Name: optionalKey(NameString),
      Description: optionalKey(Schema_String),
      DefaultRunProperties: optionalKey(WorkflowRunProperties),
      CreatedOn: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedOn: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastRun: optionalKey(WorkflowRun),
      Graph: optionalKey(WorkflowGraph),
      MaxConcurrentRuns: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      BlueprintDetails: optionalKey(BlueprintDetails),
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

export const RestConfiguration: Codec<RestConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<RestConfiguration> =>
      Struct({
        GlobalSourceConfiguration: optionalKey(SourceConfiguration),
        ValidationEndpointConfiguration: optionalKey(SourceConfiguration),
        EntityConfigurations: optionalKey(EntityConfigurationMap),
      }).annotate({ identifier: "RestConfiguration" }),
  );

export type RestConfiguration = {
  readonly GlobalSourceConfiguration?: SourceConfiguration;
  readonly ValidationEndpointConfiguration?: SourceConfiguration;
  readonly EntityConfigurations?: EntityConfigurationMap;
};
