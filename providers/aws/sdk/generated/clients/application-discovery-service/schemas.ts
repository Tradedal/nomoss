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
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Literal as Schema_Literal,
  Never as Schema_Never,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\S+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\S*$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^import-task-[a-fA-F0-9]{32}$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\s\\S]*\\S[\\s\\S]*$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(^$|[\\s\\S]*\\S[\\s\\S]*)$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^($|[^\\s\\x00]( *[^\\s\\x00])*$)$", "u"),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^\\S+:\\/\\/\\S+\\/[\\s\\S]*\\S[\\s\\S]*$", "u"),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\d\\.\\-]+$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z]{2}-[a-z\\-]+-[0-9]+$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(p(\\d{1,2}|100)|AVG|SPEC|MAX)$", "u"),
  ),
);

export const HomeRegionNotSetException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(Schema_String),
  }),
);

export type HomeRegionNotSetException = typeof HomeRegionNotSetException.Type;

export const InvalidParameterException = HomeRegionNotSetException;

export type InvalidParameterException = typeof InvalidParameterException.Type;

export const InvalidParameterValueException = HomeRegionNotSetException;

export type InvalidParameterValueException =
  typeof InvalidParameterValueException.Type;

export const AuthorizationErrorException = HomeRegionNotSetException;

export type AuthorizationErrorException =
  typeof AuthorizationErrorException.Type;

export const ServerInternalErrorException = HomeRegionNotSetException;

export type ServerInternalErrorException =
  typeof ServerInternalErrorException.Type;

export const ResourceNotFoundException = HomeRegionNotSetException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const OperationNotPermittedException = HomeRegionNotSetException;

export type OperationNotPermittedException =
  typeof OperationNotPermittedException.Type;

export const Unit = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Never),
);

export type Unit = typeof Unit.Type;

export const GetDiscoverySummaryRequest = Unit;

export type GetDiscoverySummaryRequest = typeof GetDiscoverySummaryRequest.Type;

export const LimitExceededException = HomeRegionNotSetException;

export type LimitExceededException = typeof LimitExceededException.Type;

export const StartContinuousExportRequest = Unit;

export type StartContinuousExportRequest =
  typeof StartContinuousExportRequest.Type;

export const ResourceInUseException = HomeRegionNotSetException;

export type ResourceInUseException = typeof ResourceInUseException.Type;

export const ConflictErrorException = HomeRegionNotSetException;

export type ConflictErrorException = typeof ConflictErrorException.Type;

export const StopContinuousExportResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      startTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      stopTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
);

export type StopContinuousExportResponse =
  typeof StopContinuousExportResponse.Type;

export const ApplicationId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(200),
    schemaPattern.annotate({ identifier: "ApplicationId" }),
  ),
);

export type ApplicationId = typeof ApplicationId.Type;

export const ConfigurationId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(200),
    schemaPattern_2.annotate({ identifier: "ConfigurationId" }),
  ),
);

export type ConfigurationId = typeof ConfigurationId.Type;

export const ImportTaskIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(200),
    schemaPattern_3.annotate({ identifier: "ImportTaskIdentifier" }),
  ),
);

export type ImportTaskIdentifier = typeof ImportTaskIdentifier.Type;

export const ApplicationName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(127),
    schemaPattern_4.annotate({ identifier: "ApplicationName" }),
  ),
);

export type ApplicationName = typeof ApplicationName.Type;

export const ApplicationDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1000),
    schemaPattern_5.annotate({ identifier: "ApplicationDescription" }),
  ),
);

export type ApplicationDescription = typeof ApplicationDescription.Type;

export const ApplicationWave = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_6.annotate({ identifier: "ApplicationWave" }),
  ),
);

export type ApplicationWave = typeof ApplicationWave.Type;

export const String1 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(10000),
    schemaPattern_7.annotate({ identifier: "String" }),
  ),
);

export type String1 = typeof String1.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: Schema_String,
    value: Schema_String,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const AgentId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(10),
    Schema_isMaxCodePoints(20),
    schemaPattern.annotate({ identifier: "AgentId" }),
  ),
);

export type AgentId = typeof AgentId.Type;

export const UUID = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_8.annotate({ identifier: "UUID" })),
);

export type UUID = typeof UUID.Type;

export const ConfigurationsExportId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(200),
    schemaPattern_2.annotate({ identifier: "ConfigurationsExportId" }),
  ),
);

export type ConfigurationsExportId = typeof ConfigurationsExportId.Type;

export const CustomerAgentInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    activeAgents: Schema_Number.annotate({ format: "int32", default: 0 }).check(
      Schema_isInt(),
    ),
    healthyAgents: Schema_Number.annotate({
      format: "int32",
      default: 0,
    }).check(Schema_isInt()),
    blackListedAgents: Schema_Number.annotate({
      format: "int32",
      default: 0,
    }).check(Schema_isInt()),
    shutdownAgents: Schema_Number.annotate({
      format: "int32",
      default: 0,
    }).check(Schema_isInt()),
    unhealthyAgents: Schema_Number.annotate({
      format: "int32",
      default: 0,
    }).check(Schema_isInt()),
    totalAgents: Schema_Number.annotate({ format: "int32", default: 0 }).check(
      Schema_isInt(),
    ),
    unknownAgents: Schema_Number.annotate({
      format: "int32",
      default: 0,
    }).check(Schema_isInt()),
  }).annotate({ identifier: "CustomerAgentInfo" }),
);

export type CustomerAgentInfo = typeof CustomerAgentInfo.Type;

export const CustomerConnectorInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    activeConnectors: Schema_Number.annotate({
      format: "int32",
      default: 0,
    }).check(Schema_isInt()),
    healthyConnectors: Schema_Number.annotate({
      format: "int32",
      default: 0,
    }).check(Schema_isInt()),
    blackListedConnectors: Schema_Number.annotate({
      format: "int32",
      default: 0,
    }).check(Schema_isInt()),
    shutdownConnectors: Schema_Number.annotate({
      format: "int32",
      default: 0,
    }).check(Schema_isInt()),
    unhealthyConnectors: Schema_Number.annotate({
      format: "int32",
      default: 0,
    }).check(Schema_isInt()),
    totalConnectors: Schema_Number.annotate({
      format: "int32",
      default: 0,
    }).check(Schema_isInt()),
    unknownConnectors: Schema_Number.annotate({
      format: "int32",
      default: 0,
    }).check(Schema_isInt()),
  }).annotate({ identifier: "CustomerConnectorInfo" }),
);

export type CustomerConnectorInfo = typeof CustomerConnectorInfo.Type;

export const CustomerMeCollectorInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    activeMeCollectors: Schema_Number.annotate({
      format: "int32",
      default: 0,
    }).check(Schema_isInt()),
    healthyMeCollectors: Schema_Number.annotate({
      format: "int32",
      default: 0,
    }).check(Schema_isInt()),
    denyListedMeCollectors: Schema_Number.annotate({
      format: "int32",
      default: 0,
    }).check(Schema_isInt()),
    shutdownMeCollectors: Schema_Number.annotate({
      format: "int32",
      default: 0,
    }).check(Schema_isInt()),
    unhealthyMeCollectors: Schema_Number.annotate({
      format: "int32",
      default: 0,
    }).check(Schema_isInt()),
    totalMeCollectors: Schema_Number.annotate({
      format: "int32",
      default: 0,
    }).check(Schema_isInt()),
    unknownMeCollectors: Schema_Number.annotate({
      format: "int32",
      default: 0,
    }).check(Schema_isInt()),
  }).annotate({ identifier: "CustomerMeCollectorInfo" }),
);

export type CustomerMeCollectorInfo = typeof CustomerMeCollectorInfo.Type;

export const CustomerAgentlessCollectorInfo = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      activeAgentlessCollectors: Schema_Number.annotate({
        format: "int32",
        default: 0,
      }).check(Schema_isInt()),
      healthyAgentlessCollectors: Schema_Number.annotate({
        format: "int32",
        default: 0,
      }).check(Schema_isInt()),
      denyListedAgentlessCollectors: Schema_Number.annotate({
        format: "int32",
        default: 0,
      }).check(Schema_isInt()),
      shutdownAgentlessCollectors: Schema_Number.annotate({
        format: "int32",
        default: 0,
      }).check(Schema_isInt()),
      unhealthyAgentlessCollectors: Schema_Number.annotate({
        format: "int32",
        default: 0,
      }).check(Schema_isInt()),
      totalAgentlessCollectors: Schema_Number.annotate({
        format: "int32",
        default: 0,
      }).check(Schema_isInt()),
      unknownAgentlessCollectors: Schema_Number.annotate({
        format: "int32",
        default: 0,
      }).check(Schema_isInt()),
    }).annotate({ identifier: "CustomerAgentlessCollectorInfo" }),
);

export type CustomerAgentlessCollectorInfo =
  typeof CustomerAgentlessCollectorInfo.Type;

export const ConfigurationItemType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SERVER"),
    Schema_Literal("PROCESS"),
    Schema_Literal("CONNECTION"),
    Schema_Literal("APPLICATION"),
  ]).annotate({ identifier: "ConfigurationItemType" }),
);

export type ConfigurationItemType = typeof ConfigurationItemType.Type;

export const DeletionConfigurationItemType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Literal("SERVER").annotate({
      identifier: "DeletionConfigurationItemType",
    }),
);

export type DeletionConfigurationItemType =
  typeof DeletionConfigurationItemType.Type;

export const DataSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("AGENT").annotate({ identifier: "DataSource" }),
);

export type DataSource = typeof DataSource.Type;

export const ExportDataFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("CSV").annotate({ identifier: "ExportDataFormat" }),
);

export type ExportDataFormat = typeof ExportDataFormat.Type;

export const ClientRequestToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(100).annotate({ identifier: "ClientRequestToken" }),
  ),
);

export type ClientRequestToken = typeof ClientRequestToken.Type;

export const ImportTaskName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255),
    schemaPattern_4.annotate({ identifier: "ImportTaskName" }),
  ),
);

export type ImportTaskName = typeof ImportTaskName.Type;

export const ImportURL = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(4000),
    schemaPattern_9.annotate({ identifier: "ImportURL" }),
  ),
);

export type ImportURL = typeof ImportURL.Type;

export const DeleteAgentErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("NOT_FOUND"),
    Schema_Literal("INTERNAL_SERVER_ERROR"),
    Schema_Literal("AGENT_IN_USE"),
  ]).annotate({ identifier: "DeleteAgentErrorCode" }),
);

export type DeleteAgentErrorCode = typeof DeleteAgentErrorCode.Type;

export const BatchDeleteImportDataErrorCode = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("NOT_FOUND"),
      Schema_Literal("INTERNAL_SERVER_ERROR"),
      Schema_Literal("OVER_LIMIT"),
    ]).annotate({ identifier: "BatchDeleteImportDataErrorCode" }),
);

export type BatchDeleteImportDataErrorCode =
  typeof BatchDeleteImportDataErrorCode.Type;

export const FilterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1000),
    schemaPattern_5.annotate({ identifier: "FilterValue" }),
  ),
);

export type FilterValue = typeof FilterValue.Type;

export const Condition = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(200),
    schemaPattern.annotate({ identifier: "Condition" }),
  ),
);

export type Condition = typeof Condition.Type;

export const AgentStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("HEALTHY"),
    Schema_Literal("UNHEALTHY"),
    Schema_Literal("RUNNING"),
    Schema_Literal("UNKNOWN"),
    Schema_Literal("BLACKLISTED"),
    Schema_Literal("SHUTDOWN"),
  ]).annotate({ identifier: "AgentStatus" }),
);

export type AgentStatus = typeof AgentStatus.Type;

export const BatchDeleteConfigurationTaskStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("INITIALIZING"),
      Schema_Literal("VALIDATING"),
      Schema_Literal("DELETING"),
      Schema_Literal("COMPLETED"),
      Schema_Literal("FAILED"),
    ]).annotate({ identifier: "BatchDeleteConfigurationTaskStatus" }),
  );

export type BatchDeleteConfigurationTaskStatus =
  typeof BatchDeleteConfigurationTaskStatus.Type;

export const ContinuousExportStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("START_IN_PROGRESS"),
    Schema_Literal("START_FAILED"),
    Schema_Literal("ACTIVE"),
    Schema_Literal("ERROR"),
    Schema_Literal("STOP_IN_PROGRESS"),
    Schema_Literal("STOP_FAILED"),
    Schema_Literal("INACTIVE"),
  ]).annotate({ identifier: "ContinuousExportStatus" }),
);

export type ContinuousExportStatus = typeof ContinuousExportStatus.Type;

export const StringMax255 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255),
    schemaPattern_4.annotate({ identifier: "StringMax255" }),
  ),
);

export type StringMax255 = typeof StringMax255.Type;

export const ExportStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("FAILED"),
    Schema_Literal("SUCCEEDED"),
    Schema_Literal("IN_PROGRESS"),
  ]).annotate({ identifier: "ExportStatus" }),
);

export type ExportStatus = typeof ExportStatus.Type;

export const FilterName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1000),
    schemaPattern_4.annotate({ identifier: "FilterName" }),
  ),
);

export type FilterName = typeof FilterName.Type;

export const ImportTaskFilterName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("IMPORT_TASK_ID"),
    Schema_Literal("STATUS"),
    Schema_Literal("NAME"),
    Schema_Literal("FILE_CLASSIFICATION"),
  ]).annotate({ identifier: "ImportTaskFilterName" }),
);

export type ImportTaskFilterName = typeof ImportTaskFilterName.Type;

export const ImportTaskFilterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255).annotate({
      identifier: "ImportTaskFilterValue",
    }),
  ),
);

export type ImportTaskFilterValue = typeof ImportTaskFilterValue.Type;

export const ImportStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("IMPORT_IN_PROGRESS"),
    Schema_Literal("IMPORT_COMPLETE"),
    Schema_Literal("IMPORT_COMPLETE_WITH_ERRORS"),
    Schema_Literal("IMPORT_FAILED"),
    Schema_Literal("IMPORT_FAILED_SERVER_LIMIT_EXCEEDED"),
    Schema_Literal("IMPORT_FAILED_RECORD_LIMIT_EXCEEDED"),
    Schema_Literal("IMPORT_FAILED_UNSUPPORTED_FILE_TYPE"),
    Schema_Literal("DELETE_IN_PROGRESS"),
    Schema_Literal("DELETE_COMPLETE"),
    Schema_Literal("DELETE_FAILED"),
    Schema_Literal("DELETE_FAILED_LIMIT_EXCEEDED"),
    Schema_Literal("INTERNAL_ERROR"),
  ]).annotate({ identifier: "ImportStatus" }),
);

export type ImportStatus = typeof ImportStatus.Type;

export const FileClassification = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("MODELIZEIT_EXPORT"),
    Schema_Literal("RVTOOLS_EXPORT"),
    Schema_Literal("VMWARE_NSX_EXPORT"),
    Schema_Literal("IMPORT_TEMPLATE"),
  ]).annotate({ identifier: "FileClassification" }),
);

export type FileClassification = typeof FileClassification.Type;

export const OrderByElementFieldName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1000),
    schemaPattern_4.annotate({ identifier: "OrderByElementFieldName" }),
  ),
);

export type OrderByElementFieldName = typeof OrderByElementFieldName.Type;

export const OrderString = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("ASC"), Schema_Literal("DESC")]).annotate({
    identifier: "orderString",
  }),
);

export type OrderString = typeof OrderString.Type;

export const Tenancy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("DEDICATED"),
    Schema_Literal("SHARED"),
  ]).annotate({ identifier: "Tenancy" }),
);

export type Tenancy = typeof Tenancy.Type;

export const EC2InstanceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(25),
    schemaPattern_10.annotate({ identifier: "EC2InstanceType" }),
  ),
);

export type EC2InstanceType = typeof EC2InstanceType.Type;

export const UserPreferredRegion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(30),
    schemaPattern_11.annotate({ identifier: "UserPreferredRegion" }),
  ),
);

export type UserPreferredRegion = typeof UserPreferredRegion.Type;

export const UsageMetricBasisName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_12.annotate({ identifier: "UsageMetricBasisName" }),
  ),
);

export type UsageMetricBasisName = typeof UsageMetricBasisName.Type;

export const PurchasingOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ALL_UPFRONT"),
    Schema_Literal("PARTIAL_UPFRONT"),
    Schema_Literal("NO_UPFRONT"),
  ]).annotate({ identifier: "PurchasingOption" }),
);

export type PurchasingOption = typeof PurchasingOption.Type;

export const OfferingClass = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("STANDARD"),
    Schema_Literal("CONVERTIBLE"),
  ]).annotate({ identifier: "OfferingClass" }),
);

export type OfferingClass = typeof OfferingClass.Type;

export const TermLength = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ONE_YEAR"),
    Schema_Literal("THREE_YEAR"),
  ]).annotate({ identifier: "TermLength" }),
);

export type TermLength = typeof TermLength.Type;

export const DeleteApplicationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    configurationIds: Schema_Array(ApplicationId),
  }),
);

export type DeleteApplicationsRequest = typeof DeleteApplicationsRequest.Type;

export const AssociateConfigurationItemsToApplicationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      applicationConfigurationId: ApplicationId,
      configurationIds: Schema_Array(ConfigurationId),
    }),
  );

export type AssociateConfigurationItemsToApplicationRequest =
  typeof AssociateConfigurationItemsToApplicationRequest.Type;

export const DescribeConfigurationsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      configurationIds: Schema_Array(ConfigurationId),
    }),
);

export type DescribeConfigurationsRequest =
  typeof DescribeConfigurationsRequest.Type;

export const DisassociateConfigurationItemsFromApplicationRequest =
  AssociateConfigurationItemsToApplicationRequest;

export type DisassociateConfigurationItemsFromApplicationRequest =
  typeof DisassociateConfigurationItemsFromApplicationRequest.Type;

export const FailedConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    configurationId: Schema_optionalKey(ConfigurationId),
    errorStatusCode: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    errorMessage: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "FailedConfiguration" }),
);

export type FailedConfiguration = typeof FailedConfiguration.Type;

export const DeletionWarning = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    configurationId: Schema_optionalKey(ConfigurationId),
    warningCode: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    warningText: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "DeletionWarning" }),
);

export type DeletionWarning = typeof DeletionWarning.Type;

export const BatchDeleteImportDataRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      importTaskIds: Schema_Array(ImportTaskIdentifier).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
      deleteHistory: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
    }),
);

export type BatchDeleteImportDataRequest =
  typeof BatchDeleteImportDataRequest.Type;

export const CreateApplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: ApplicationName,
    description: Schema_optionalKey(ApplicationDescription),
    wave: Schema_optionalKey(ApplicationWave),
  }),
);

export type CreateApplicationRequest = typeof CreateApplicationRequest.Type;

export const UpdateApplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    configurationId: ApplicationId,
    name: Schema_optionalKey(ApplicationName),
    description: Schema_optionalKey(ApplicationDescription),
    wave: Schema_optionalKey(ApplicationWave),
  }),
);

export type UpdateApplicationRequest = typeof UpdateApplicationRequest.Type;

export const CreateApplicationResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    configurationId: Schema_optionalKey(String1),
  }),
);

export type CreateApplicationResponse = typeof CreateApplicationResponse.Type;

export const ListServerNeighborsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    configurationId: ConfigurationId,
    portInformationNeeded: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    neighborConfigurationIds: Schema_optionalKey(Schema_Array(ConfigurationId)),
    maxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    nextToken: Schema_optionalKey(String1),
  }),
);

export type ListServerNeighborsRequest = typeof ListServerNeighborsRequest.Type;

export const DescribeConfigurationsAttribute = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, String1).check(
      Schema_isPropertyNames(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(10000),
          schemaPattern_7,
        ),
      ).annotate({
        identifier: "DescribeConfigurationsAttribute",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type DescribeConfigurationsAttribute =
  typeof DescribeConfigurationsAttribute.Type;

export const Configuration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, String1).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(10000),
        schemaPattern_7,
      ),
    ).annotate({
      identifier: "Configuration",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Configuration = typeof Configuration.Type;

export const NeighborConnectionDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sourceServerId: ConfigurationId,
    destinationServerId: ConfigurationId,
    destinationPort: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    transportProtocol: Schema_optionalKey(String1),
    connectionsCount: Schema_Number.annotate({
      format: "int64",
      default: 0,
    }).check(Schema_isInt()),
  }).annotate({ identifier: "NeighborConnectionDetail" }),
);

export type NeighborConnectionDetail = typeof NeighborConnectionDetail.Type;

export const SchemaStorageConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, String1).check(
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(252)),
    ).annotate({
      identifier: "SchemaStorageConfig",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type SchemaStorageConfig = typeof SchemaStorageConfig.Type;

export const AgentConfigurationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    agentId: Schema_optionalKey(String1),
    operationSucceeded: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    description: Schema_optionalKey(String1),
  }).annotate({ identifier: "AgentConfigurationStatus" }),
);

export type AgentConfigurationStatus = typeof AgentConfigurationStatus.Type;

export const AgentNetworkInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ipAddress: Schema_optionalKey(String1),
    macAddress: Schema_optionalKey(String1),
  }).annotate({ identifier: "AgentNetworkInfo", format: "password" }),
);

export type AgentNetworkInfo = typeof AgentNetworkInfo.Type;

export const CreateTagsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    configurationIds: Schema_Array(ConfigurationId),
    tags: Schema_Array(Tag),
  }),
);

export type CreateTagsRequest = typeof CreateTagsRequest.Type;

export const DeleteTagsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    configurationIds: Schema_Array(ConfigurationId),
    tags: Schema_optionalKey(Schema_Array(Tag)),
  }),
);

export type DeleteTagsRequest = typeof DeleteTagsRequest.Type;

export const StartDataCollectionByAgentIdsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      agentIds: Schema_Array(AgentId),
    }),
  );

export type StartDataCollectionByAgentIdsRequest =
  typeof StartDataCollectionByAgentIdsRequest.Type;

export const StopDataCollectionByAgentIdsRequest =
  StartDataCollectionByAgentIdsRequest;

export type StopDataCollectionByAgentIdsRequest =
  typeof StopDataCollectionByAgentIdsRequest.Type;

export const DeleteAgent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    agentId: AgentId,
    force: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
  }).annotate({ identifier: "DeleteAgent" }),
);

export type DeleteAgent = typeof DeleteAgent.Type;

export const DescribeBatchDeleteConfigurationTaskRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      taskId: UUID,
    }),
  );

export type DescribeBatchDeleteConfigurationTaskRequest =
  typeof DescribeBatchDeleteConfigurationTaskRequest.Type;

export const StartBatchDeleteConfigurationTaskResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      taskId: Schema_optionalKey(UUID),
    }),
  );

export type StartBatchDeleteConfigurationTaskResponse =
  typeof StartBatchDeleteConfigurationTaskResponse.Type;

export const DescribeContinuousExportsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      exportIds: Schema_optionalKey(Schema_Array(ConfigurationsExportId)),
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
      nextToken: Schema_optionalKey(Schema_String),
    }),
  );

export type DescribeContinuousExportsRequest =
  typeof DescribeContinuousExportsRequest.Type;

export const DescribeExportConfigurationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      exportIds: Schema_optionalKey(Schema_Array(ConfigurationsExportId)),
      maxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
        ),
      ),
      nextToken: Schema_optionalKey(Schema_String),
    }),
  );

export type DescribeExportConfigurationsRequest =
  typeof DescribeExportConfigurationsRequest.Type;

export const ExportConfigurationsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      exportId: Schema_optionalKey(ConfigurationsExportId),
    }),
);

export type ExportConfigurationsResponse =
  typeof ExportConfigurationsResponse.Type;

export const StartExportTaskResponse = ExportConfigurationsResponse;

export type StartExportTaskResponse = typeof StartExportTaskResponse.Type;

export const StopContinuousExportRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      exportId: ConfigurationsExportId,
    }),
);

export type StopContinuousExportRequest =
  typeof StopContinuousExportRequest.Type;

export const GetDiscoverySummaryResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      servers: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64", default: 0 }).check(
          Schema_isInt(),
        ),
      ),
      applications: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64", default: 0 }).check(
          Schema_isInt(),
        ),
      ),
      serversMappedToApplications: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64", default: 0 }).check(
          Schema_isInt(),
        ),
      ),
      serversMappedtoTags: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64", default: 0 }).check(
          Schema_isInt(),
        ),
      ),
      agentSummary: Schema_optionalKey(CustomerAgentInfo),
      connectorSummary: Schema_optionalKey(CustomerConnectorInfo),
      meCollectorSummary: Schema_optionalKey(CustomerMeCollectorInfo),
      agentlessCollectorSummary: Schema_optionalKey(
        CustomerAgentlessCollectorInfo,
      ),
    }),
);

export type GetDiscoverySummaryResponse =
  typeof GetDiscoverySummaryResponse.Type;

export const ConfigurationTag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    configurationType: Schema_optionalKey(ConfigurationItemType),
    configurationId: Schema_optionalKey(ConfigurationId),
    key: Schema_optionalKey(Schema_String),
    value: Schema_optionalKey(Schema_String),
    timeOfCreation: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "ConfigurationTag" }),
);

export type ConfigurationTag = typeof ConfigurationTag.Type;

export const StartBatchDeleteConfigurationTaskRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      configurationType: DeletionConfigurationItemType,
      configurationIds: Schema_Array(ConfigurationId),
    }),
  );

export type StartBatchDeleteConfigurationTaskRequest =
  typeof StartBatchDeleteConfigurationTaskRequest.Type;

export const StartImportTaskRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clientRequestToken: Schema_optionalKey(ClientRequestToken),
    name: ImportTaskName,
    importUrl: ImportURL,
  }),
);

export type StartImportTaskRequest = typeof StartImportTaskRequest.Type;

export const BatchDeleteAgentError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    agentId: AgentId,
    errorMessage: String1,
    errorCode: DeleteAgentErrorCode,
  }).annotate({ identifier: "BatchDeleteAgentError" }),
);

export type BatchDeleteAgentError = typeof BatchDeleteAgentError.Type;

export const BatchDeleteImportDataError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    importTaskId: Schema_optionalKey(ImportTaskIdentifier),
    errorCode: Schema_optionalKey(BatchDeleteImportDataErrorCode),
    errorDescription: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "BatchDeleteImportDataError" }),
);

export type BatchDeleteImportDataError = typeof BatchDeleteImportDataError.Type;

export const Filter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: String1,
    values: Schema_Array(FilterValue),
    condition: Condition,
  }).annotate({ identifier: "Filter" }),
);

export type Filter = typeof Filter.Type;

export const ExportInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    exportId: ConfigurationsExportId,
    exportStatus: ExportStatus,
    statusMessage: Schema_String,
    configurationsDownloadUrl: Schema_optionalKey(Schema_String),
    exportRequestTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    isTruncated: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    requestedStartTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    requestedEndTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "ExportInfo" }),
);

export type ExportInfo = typeof ExportInfo.Type;

export const ExportFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: FilterName,
    values: Schema_Array(FilterValue),
    condition: Condition,
  }).annotate({ identifier: "ExportFilter" }),
);

export type ExportFilter = typeof ExportFilter.Type;

export const TagFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: FilterName,
    values: Schema_Array(FilterValue),
  }).annotate({ identifier: "TagFilter" }),
);

export type TagFilter = typeof TagFilter.Type;

export const ImportTaskFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(ImportTaskFilterName),
    values: Schema_optionalKey(
      Schema_Array(ImportTaskFilterValue).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
      ),
    ),
  }).annotate({ identifier: "ImportTaskFilter" }),
);

export type ImportTaskFilter = typeof ImportTaskFilter.Type;

export const ImportTask = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    importTaskId: Schema_optionalKey(ImportTaskIdentifier),
    clientRequestToken: Schema_optionalKey(ClientRequestToken),
    name: Schema_optionalKey(ImportTaskName),
    importUrl: Schema_optionalKey(ImportURL),
    status: Schema_optionalKey(ImportStatus),
    importRequestTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    importCompletionTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    importDeletedTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    fileClassification: Schema_optionalKey(FileClassification),
    serverImportSuccess: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    serverImportFailure: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    applicationImportSuccess: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    applicationImportFailure: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    errorsAndFailedEntriesZip: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "ImportTask" }),
);

export type ImportTask = typeof ImportTask.Type;

export const OrderByElement = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    fieldName: OrderByElementFieldName,
    sortOrder: Schema_optionalKey(OrderString),
  }).annotate({ identifier: "OrderByElement" }),
);

export type OrderByElement = typeof OrderByElement.Type;

export const UsageMetricBasis = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(UsageMetricBasisName),
    percentageAdjust: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }).annotate({ identifier: "UsageMetricBasis" }),
);

export type UsageMetricBasis = typeof UsageMetricBasis.Type;

export const ReservedInstanceOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    purchasingOption: PurchasingOption,
    offeringClass: OfferingClass,
    termLength: TermLength,
  }).annotate({ identifier: "ReservedInstanceOptions" }),
);

export type ReservedInstanceOptions = typeof ReservedInstanceOptions.Type;

export const BatchDeleteConfigurationTask = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      taskId: Schema_optionalKey(UUID),
      status: Schema_optionalKey(BatchDeleteConfigurationTaskStatus),
      startTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      endTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      configurationType: Schema_optionalKey(DeletionConfigurationItemType),
      requestedConfigurations: Schema_optionalKey(
        Schema_Array(ConfigurationId),
      ),
      deletedConfigurations: Schema_optionalKey(Schema_Array(ConfigurationId)),
      failedConfigurations: Schema_optionalKey(
        Schema_Array(FailedConfiguration),
      ),
      deletionWarnings: Schema_optionalKey(Schema_Array(DeletionWarning)),
    }).annotate({ identifier: "BatchDeleteConfigurationTask" }),
);

export type BatchDeleteConfigurationTask =
  typeof BatchDeleteConfigurationTask.Type;

export const DescribeConfigurationsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      configurations: Schema_optionalKey(
        Schema_Array(DescribeConfigurationsAttribute),
      ),
    }),
);

export type DescribeConfigurationsResponse =
  typeof DescribeConfigurationsResponse.Type;

export const ListConfigurationsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    configurations: Schema_optionalKey(Schema_Array(Configuration)),
    nextToken: Schema_optionalKey(Schema_String),
  }),
);

export type ListConfigurationsResponse = typeof ListConfigurationsResponse.Type;

export const ListServerNeighborsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      neighbors: Schema_Array(NeighborConnectionDetail),
      nextToken: Schema_optionalKey(String1),
      knownDependencyCount: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64", default: 0 }).check(
          Schema_isInt(),
        ),
      ),
    }),
);

export type ListServerNeighborsResponse =
  typeof ListServerNeighborsResponse.Type;

export const StartContinuousExportResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      exportId: Schema_optionalKey(ConfigurationsExportId),
      s3Bucket: Schema_optionalKey(Schema_String),
      startTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      dataSource: Schema_optionalKey(DataSource),
      schemaStorageConfig: Schema_optionalKey(SchemaStorageConfig),
    }),
);

export type StartContinuousExportResponse =
  typeof StartContinuousExportResponse.Type;

export const ContinuousExportDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      exportId: Schema_optionalKey(ConfigurationsExportId),
      status: Schema_optionalKey(ContinuousExportStatus),
      statusDetail: Schema_optionalKey(StringMax255),
      s3Bucket: Schema_optionalKey(Schema_String),
      startTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      stopTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      dataSource: Schema_optionalKey(DataSource),
      schemaStorageConfig: Schema_optionalKey(SchemaStorageConfig),
    }).annotate({ identifier: "ContinuousExportDescription" }),
);

export type ContinuousExportDescription =
  typeof ContinuousExportDescription.Type;

export const StartDataCollectionByAgentIdsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      agentsConfigurationStatus: Schema_optionalKey(
        Schema_Array(AgentConfigurationStatus),
      ),
    }),
  );

export type StartDataCollectionByAgentIdsResponse =
  typeof StartDataCollectionByAgentIdsResponse.Type;

export const StopDataCollectionByAgentIdsResponse =
  StartDataCollectionByAgentIdsResponse;

export type StopDataCollectionByAgentIdsResponse =
  typeof StopDataCollectionByAgentIdsResponse.Type;

export const AgentInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    agentId: Schema_optionalKey(AgentId),
    hostName: Schema_optionalKey(String1),
    agentNetworkInfoList: Schema_optionalKey(Schema_Array(AgentNetworkInfo)),
    connectorId: Schema_optionalKey(String1),
    version: Schema_optionalKey(String1),
    health: Schema_optionalKey(AgentStatus),
    lastHealthPingTime: Schema_optionalKey(String1),
    collectionStatus: Schema_optionalKey(String1),
    agentType: Schema_optionalKey(String1),
    registeredTime: Schema_optionalKey(String1),
  }).annotate({ identifier: "AgentInfo" }),
);

export type AgentInfo = typeof AgentInfo.Type;

export const BatchDeleteAgentsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    deleteAgents: Schema_Array(DeleteAgent).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(50),
    ),
  }),
);

export type BatchDeleteAgentsRequest = typeof BatchDeleteAgentsRequest.Type;

export const DescribeTagsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    tags: Schema_optionalKey(Schema_Array(ConfigurationTag)),
    nextToken: Schema_optionalKey(Schema_String),
  }),
);

export type DescribeTagsResponse = typeof DescribeTagsResponse.Type;

export const BatchDeleteAgentsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    errors: Schema_optionalKey(Schema_Array(BatchDeleteAgentError)),
  }),
);

export type BatchDeleteAgentsResponse = typeof BatchDeleteAgentsResponse.Type;

export const BatchDeleteImportDataResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      errors: Schema_optionalKey(Schema_Array(BatchDeleteImportDataError)),
    }),
);

export type BatchDeleteImportDataResponse =
  typeof BatchDeleteImportDataResponse.Type;

export const DescribeAgentsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    agentIds: Schema_optionalKey(Schema_Array(AgentId)),
    filters: Schema_optionalKey(Schema_Array(Filter)),
    maxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    nextToken: Schema_optionalKey(Schema_String),
  }),
);

export type DescribeAgentsRequest = typeof DescribeAgentsRequest.Type;

export const DescribeExportConfigurationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      exportsInfo: Schema_optionalKey(Schema_Array(ExportInfo)),
      nextToken: Schema_optionalKey(Schema_String),
    }),
  );

export type DescribeExportConfigurationsResponse =
  typeof DescribeExportConfigurationsResponse.Type;

export const DescribeExportTasksResponse = DescribeExportConfigurationsResponse;

export type DescribeExportTasksResponse =
  typeof DescribeExportTasksResponse.Type;

export const DescribeExportTasksRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    exportIds: Schema_optionalKey(Schema_Array(ConfigurationsExportId)),
    filters: Schema_optionalKey(Schema_Array(ExportFilter)),
    maxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    nextToken: Schema_optionalKey(Schema_String),
  }),
);

export type DescribeExportTasksRequest = typeof DescribeExportTasksRequest.Type;

export const DescribeTagsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    filters: Schema_optionalKey(Schema_Array(TagFilter)),
    maxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    nextToken: Schema_optionalKey(Schema_String),
  }),
);

export type DescribeTagsRequest = typeof DescribeTagsRequest.Type;

export const DescribeImportTasksRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    filters: Schema_optionalKey(Schema_Array(ImportTaskFilter)),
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
    nextToken: Schema_optionalKey(Schema_String),
  }),
);

export type DescribeImportTasksRequest = typeof DescribeImportTasksRequest.Type;

export const DescribeImportTasksResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      nextToken: Schema_optionalKey(Schema_String),
      tasks: Schema_optionalKey(Schema_Array(ImportTask)),
    }),
);

export type DescribeImportTasksResponse =
  typeof DescribeImportTasksResponse.Type;

export const StartImportTaskResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    task: Schema_optionalKey(ImportTask),
  }),
);

export type StartImportTaskResponse = typeof StartImportTaskResponse.Type;

export const ListConfigurationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    configurationType: ConfigurationItemType,
    filters: Schema_optionalKey(Schema_Array(Filter)),
    maxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    nextToken: Schema_optionalKey(Schema_String),
    orderBy: Schema_optionalKey(Schema_Array(OrderByElement)),
  }),
);

export type ListConfigurationsRequest = typeof ListConfigurationsRequest.Type;

export const Ec2RecommendationsExportPreferences =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      enabled: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
      cpuPerformanceMetricBasis: Schema_optionalKey(UsageMetricBasis),
      ramPerformanceMetricBasis: Schema_optionalKey(UsageMetricBasis),
      tenancy: Schema_optionalKey(Tenancy),
      excludedInstanceTypes: Schema_optionalKey(Schema_Array(EC2InstanceType)),
      preferredRegion: Schema_optionalKey(UserPreferredRegion),
      reservedInstanceOptions: Schema_optionalKey(ReservedInstanceOptions),
    }).annotate({ identifier: "Ec2RecommendationsExportPreferences" }),
  );

export type Ec2RecommendationsExportPreferences =
  typeof Ec2RecommendationsExportPreferences.Type;

export const DescribeBatchDeleteConfigurationTaskResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      task: Schema_optionalKey(BatchDeleteConfigurationTask),
    }),
  );

export type DescribeBatchDeleteConfigurationTaskResponse =
  typeof DescribeBatchDeleteConfigurationTaskResponse.Type;

export const DescribeContinuousExportsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      descriptions: Schema_optionalKey(
        Schema_Array(ContinuousExportDescription),
      ),
      nextToken: Schema_optionalKey(Schema_String),
    }),
  );

export type DescribeContinuousExportsResponse =
  typeof DescribeContinuousExportsResponse.Type;

export const DescribeAgentsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    agentsInfo: Schema_optionalKey(Schema_Array(AgentInfo)),
    nextToken: Schema_optionalKey(Schema_String),
  }),
);

export type DescribeAgentsResponse = typeof DescribeAgentsResponse.Type;

export const ExportPreferences = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        ec2RecommendationsPreferences: Ec2RecommendationsExportPreferences,
      }).annotate({ title: "ec2RecommendationsPreferences" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ExportPreferences" }),
);

export type ExportPreferences = typeof ExportPreferences.Type;

export const StartExportTaskRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    exportDataFormat: Schema_optionalKey(Schema_Array(ExportDataFormat)),
    filters: Schema_optionalKey(Schema_Array(ExportFilter)),
    startTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    endTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    preferences: Schema_optionalKey(ExportPreferences),
  }),
);

export type StartExportTaskRequest = typeof StartExportTaskRequest.Type;
