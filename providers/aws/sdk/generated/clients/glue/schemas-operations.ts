// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { Function as Fn } from "effect";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isInt as Schema_isInt,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxLength as Schema_isMaxLength,
  isMinLength as Schema_isMinLength,
  Json as Schema_Json,
  Never as Schema_Never,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";
import {
  Action,
  AdditionalPlanOptionsMap,
  AnnotationError,
  ApiVersion,
  ApplicationArn,
  ArnString,
  AssetFormMap,
  AssetId,
  AssetTypeFormsMap,
  AssetTypeId,
  AssetTypeItem,
  AssetTypeName,
  AttachmentName,
  AuditContext,
  AuthConfiguration,
  AuthTokenString,
  BatchGetTableOptimizerEntry,
  BatchGetTableOptimizerError,
  BatchStopJobRunError,
  BatchStopJobRunSuccessfulSubmission,
  BatchTableOptimizer,
  BatchUpdatePartitionFailureEntry,
  BatchUpdatePartitionRequestEntry,
  Blueprint,
  BlueprintParameters,
  BlueprintRun,
  Capabilities,
  Catalog,
  CatalogEntry,
  CatalogIdString,
  CatalogImportStatus,
  CatalogInput,
  CatalogNameString,
  Classifier,
  ClientTokenString,
  CodeGenConfigurationNodes,
  CodeGenEdge,
  CodeGenNode,
  ColumnError,
  ColumnRowFilter,
  ColumnStatistics,
  ColumnStatisticsError,
  ColumnStatisticsTaskRun,
  ColumnStatisticsTaskSettings,
  CommitIdString,
  Compatibility,
  ComputeEnvironment,
  ComputeEnvironmentConfigurationMap,
  Connection,
  ConnectionInput,
  ConnectionOptions,
  ConnectionPropertiesConfiguration,
  ConnectionStatus,
  ConnectionsList,
  ConnectionTypeBrief,
  ConnectorAuthenticationConfiguration,
  Crawler,
  CrawlerHistory,
  CrawlerMetrics,
  CrawlerSecurityConfiguration,
  CrawlerTargets,
  CrawlsFilter,
  CreateCsvClassifierRequest,
  CreateGrokClassifierRequest,
  CreateJsonClassifierRequest,
  CreateXMLClassifierRequest,
  CustomEntityType,
  Database,
  DatabaseAttributes,
  DatabaseInput,
  DataCatalogEncryptionSettings,
  DataFormat,
  DatapointInclusionAnnotation,
  DataQualityAggregatedMetrics,
  DataQualityAnalyzerResult,
  DataQualityConfigurationV2,
  DataQualityEvaluationRunAdditionalRunOptions,
  DataQualityModelStatus,
  DataQualityObservation,
  DataQualityResult,
  DataQualityResultDescription,
  DataQualityResultFilterCriteria,
  DataQualityResultsV2Description,
  DataQualityResultsV2FilterCriteria,
  DataQualityResultV2Item,
  DataQualityRuleRecommendationRunAdditionalRunOptions,
  DataQualityRuleRecommendationRunDescription,
  DataQualityRuleRecommendationRunFilter,
  DataQualityRuleResult,
  DataQualityRulesetEvaluationRun,
  DataQualityRulesetEvaluationRunDescription,
  DataQualityRulesetEvaluationRunFilter,
  DataQualityRulesetFilterCriteria,
  DataQualityRulesetListDetails,
  DataQualityRulesetString,
  DataQualityTargetTable,
  DataQualityTelemetry,
  DataSource,
  DataSourceMap,
  Description,
  DescriptionString,
  DescriptionStringRemovable,
  DevEndpoint,
  DevEndpointCustomLibraries,
  EnableHybridValues,
  EncryptionConfiguration,
  Entity,
  ErrorByName,
  EvaluationMetrics,
  EventBatchingCondition,
  ExecutionClass,
  ExecutionProperty,
  ExistCondition,
  ExportEncryptionConfiguration,
  ExportSetting,
  ExportStatus,
  FederationSourceErrorCode,
  Field,
  FilterPredicate,
  FilterString,
  FormTypeId,
  FormTypeItem,
  FormTypeName,
  FormTypeSchema,
  FunctionType,
  Generic512CharString,
  GenericMap,
  GetConnectionsFilter,
  GlossaryItem,
  GlossaryLongDescription,
  GlossaryName,
  GlossaryShortDescription,
  GlossaryTermItem,
  GlossaryTermName,
  GluePolicy,
  GlueResourceArn,
  GlueResourceType,
  GlueTable,
  GlueVersionString,
  HashString,
  IdentityCenterInstanceArn,
  IdentityCenterScope,
  IdString,
  InboundIntegration,
  InclusionAnnotationValue,
  Integration,
  IntegrationAdditionalEncryptionContextMap,
  IntegrationConfig,
  IntegrationDescription,
  IntegrationError,
  IntegrationFilter,
  IntegrationResourceProperty,
  IntegrationResourcePropertyFilter,
  IntegrationStatus,
  IntegrationTableProperties,
  IntegrationTablePropertiesFilter,
  IntegrationType,
  ItemError,
  ItemIdentifier,
  IterableFormItem,
  IterableFormListItem,
  IterableFormMap,
  IterableFormName,
  Job,
  JobBookmarkEntry,
  JobCommand,
  JobMode,
  JobRun,
  JobUpdate,
  LakeFormationConfiguration,
  Language,
  LineageConfiguration,
  Location,
  MaintenanceWindow,
  MappingEntry,
  MapValue,
  MaterializedViewRefreshTaskRun,
  MetadataDescription,
  MetadataInfoMap,
  MetadataKeyString,
  MetadataKeyValuePair,
  MetadataValueString,
  MLTransform,
  NameString,
  NextToken,
  NotificationProperty,
  OpenTableFormatInput,
  OrchestrationArgumentsMap,
  OrchestrationIAMRoleArn,
  OrchestrationMessageString,
  OrchestrationNameString,
  OrchestrationPolicyJsonString,
  OrchestrationRoleArn,
  OrchestrationS3Location,
  OrchestrationStatementCodeString,
  OrchestrationToken,
  Partition,
  PartitionError,
  PartitionIndex,
  PartitionIndexDescriptor,
  PartitionInput,
  PartitionValueList,
  Permission,
  PermissionType,
  PolicyJsonString,
  Predicate,
  PredicateString,
  ProfileConfiguration,
  PropertiesMap,
  PropertyPredicate,
  PublishDataQualityResultDescriptors,
  PublishDataQualityResultDimensions,
  PublishDataQualityResultTags,
  QuerySessionContext,
  RecommendationMode,
  RecrawlPolicy,
  RegistryId,
  RegistryListItem,
  RegistryStatus,
  ResourceShareType,
  RestConfiguration,
  RoleArn,
  SchemaChangePolicy,
  SchemaColumn,
  SchemaDefinitionDiff,
  SchemaDefinitionString,
  SchemaDiffType,
  SchemaId,
  SchemaListItem,
  SchemaRegistryNameString,
  SchemaStatus,
  SchemaValidationError,
  SchemaVersionErrorItem,
  SchemaVersionIdString,
  SchemaVersionListItem,
  SchemaVersionNumber,
  SchemaVersionStatus,
  SearchFilterClause,
  SearchResultItem,
  SearchSort,
  SearchText,
  SecurityConfiguration,
  Segment,
  SensitiveUrl,
  Session,
  SessionCommand,
  SessionEndpoint,
  SessionType,
  SortCriterion,
  SourceControlAuthStrategy,
  SourceControlDetails,
  SourceControlProvider,
  SourceProcessingProperties,
  SourceTableConfig,
  Statement,
  StatisticAnnotation,
  StatisticModelResult,
  StatisticSummary,
  String128,
  String512,
  String2048,
  String4096,
  SupportedDialect,
  Table,
  TableAttributes,
  TableError,
  TableInput,
  TableOptimizer,
  TableOptimizerConfiguration,
  TableOptimizerRun,
  TableOptimizerType,
  TablePrefix,
  TableResourceShareType,
  TableVersion,
  TableVersionError,
  Tag,
  TagKey,
  TagsMap,
  TargetProcessingProperties,
  TargetTableConfig,
  TaskRun,
  TaskRunFilterCriteria,
  TaskRunProperties,
  TaskRunSortCriteria,
  TaskStatusType,
  TestConnectionInput,
  TimestampFilter,
  TransactionIdString,
  TransformEncryption,
  TransformFilterCriteria,
  TransformParameters,
  TransformSortCriteria,
  TransformStatusType,
  Trigger,
  TriggerType,
  TriggerUpdate,
  UnfilteredPartition,
  UpdateCsvClassifierRequest,
  UpdateGrokClassifierRequest,
  UpdateJsonClassifierRequest,
  UpdateOpenTableFormatInput,
  UpdateXMLClassifierRequest,
  Url,
  UsageProfileDefinition,
  UserDefinedFunction,
  UserDefinedFunctionInput,
  UUIDv4,
  ValueString,
  VersionString,
  VersionsString,
  ViewUpdateAction,
  WorkerType,
  Workflow,
  WorkflowDescriptionString,
  WorkflowRun,
  WorkflowRunProperties,
} from "./schemas-models.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(Schema_String),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConcurrentModificationException = AccessDeniedException;

export type ConcurrentModificationException =
  typeof ConcurrentModificationException.Type;

export const EntityNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(Schema_String),
    FromFederationSource: Schema_optionalKey(Schema_Boolean),
  }),
);

export type EntityNotFoundException = typeof EntityNotFoundException.Type;

export const InvalidInputException = EntityNotFoundException;

export type InvalidInputException = typeof InvalidInputException.Type;

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const InternalServiceException = AccessDeniedException;

export type InternalServiceException = typeof InternalServiceException.Type;

export const AlreadyExistsException = AccessDeniedException;

export type AlreadyExistsException = typeof AlreadyExistsException.Type;

export const GlueEncryptionException = AccessDeniedException;

export type GlueEncryptionException = typeof GlueEncryptionException.Type;

export const OperationTimeoutException = AccessDeniedException;

export type OperationTimeoutException = typeof OperationTimeoutException.Type;

export const ResourceNumberLimitExceededException = AccessDeniedException;

export type ResourceNumberLimitExceededException =
  typeof ResourceNumberLimitExceededException.Type;

export const ResourceNotReadyException = AccessDeniedException;

export type ResourceNotReadyException = typeof ResourceNotReadyException.Type;

export const BatchGetDevEndpointsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DevEndpointNames: Schema_Array(Schema_String).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(25),
      ),
    }),
);

export type BatchGetDevEndpointsRequest =
  typeof BatchGetDevEndpointsRequest.Type;

export const FederationSourceRetryableException = AccessDeniedException;

export type FederationSourceRetryableException =
  typeof FederationSourceRetryableException.Type;

export const InvalidStateException = AccessDeniedException;

export type InvalidStateException = typeof InvalidStateException.Type;

export const IllegalSessionStateException = AccessDeniedException;

export type IllegalSessionStateException =
  typeof IllegalSessionStateException.Type;

export const ColumnStatisticsTaskRunningException = AccessDeniedException;

export type ColumnStatisticsTaskRunningException =
  typeof ColumnStatisticsTaskRunningException.Type;

export const IdempotentParameterMismatchException = AccessDeniedException;

export type IdempotentParameterMismatchException =
  typeof IdempotentParameterMismatchException.Type;

export const ValidationException = AccessDeniedException;

export type ValidationException = typeof ValidationException.Type;

export const ConflictException = AccessDeniedException;

export type ConflictException = typeof ConflictException.Type;

export const KMSKeyNotAccessibleFault = AccessDeniedException;

export type KMSKeyNotAccessibleFault = typeof KMSKeyNotAccessibleFault.Type;

export const IntegrationQuotaExceededFault = AccessDeniedException;

export type IntegrationQuotaExceededFault =
  typeof IntegrationQuotaExceededFault.Type;

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const IntegrationConflictOperationFault = AccessDeniedException;

export type IntegrationConflictOperationFault =
  typeof IntegrationConflictOperationFault.Type;

export const InternalServerException = AccessDeniedException;

export type InternalServerException = typeof InternalServerException.Type;

export const CreateScriptResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PythonScript: Schema_optionalKey(Schema_String),
    ScalaCode: Schema_optionalKey(Schema_String),
  }),
);

export type CreateScriptResponse = typeof CreateScriptResponse.Type;

export const OperationNotSupportedException = AccessDeniedException;

export type OperationNotSupportedException =
  typeof OperationNotSupportedException.Type;

export const CrawlerRunningException = AccessDeniedException;

export type CrawlerRunningException = typeof CrawlerRunningException.Type;

export const SchedulerTransitioningException = AccessDeniedException;

export type SchedulerTransitioningException =
  typeof SchedulerTransitioningException.Type;

export const DeleteDevEndpointRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EndpointName: Schema_String,
  }),
);

export type DeleteDevEndpointRequest = typeof DeleteDevEndpointRequest.Type;

export const DeleteGlossaryRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Identifier: Schema_String,
  }),
);

export type DeleteGlossaryRequest = typeof DeleteGlossaryRequest.Type;

export const DeleteGlossaryTermRequest = DeleteGlossaryRequest;

export type DeleteGlossaryTermRequest = typeof DeleteGlossaryTermRequest.Type;

export const DeleteGlueIdentityCenterConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, Schema_Never),
  );

export type DeleteGlueIdentityCenterConfigurationRequest =
  typeof DeleteGlueIdentityCenterConfigurationRequest.Type;

export const InvalidIntegrationStateFault = AccessDeniedException;

export type InvalidIntegrationStateFault =
  typeof InvalidIntegrationStateFault.Type;

export const IntegrationNotFoundFault = AccessDeniedException;

export type IntegrationNotFoundFault = typeof IntegrationNotFoundFault.Type;

export const ConditionCheckFailureException = AccessDeniedException;

export type ConditionCheckFailureException =
  typeof ConditionCheckFailureException.Type;

export const TargetResourceNotFound = AccessDeniedException;

export type TargetResourceNotFound = typeof TargetResourceNotFound.Type;

export const GetClassifiersRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MaxResults: Schema_optionalKey(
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
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type GetClassifiersRequest = typeof GetClassifiersRequest.Type;

export const GetCrawlersRequest = GetClassifiersRequest;

export type GetCrawlersRequest = typeof GetCrawlersRequest.Type;

export const GetDataCatalogExportConfigurationInput =
  DeleteGlueIdentityCenterConfigurationRequest;

export type GetDataCatalogExportConfigurationInput =
  typeof GetDataCatalogExportConfigurationInput.Type;

export const GetDataflowGraphRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PythonScript: Schema_optionalKey(Schema_String),
  }),
);

export type GetDataflowGraphRequest = typeof GetDataflowGraphRequest.Type;

export const GetDevEndpointRequest = DeleteDevEndpointRequest;

export type GetDevEndpointRequest = typeof GetDevEndpointRequest.Type;

export const GetDevEndpointsRequest = GetClassifiersRequest;

export type GetDevEndpointsRequest = typeof GetDevEndpointsRequest.Type;

export const GetGlossaryRequest = DeleteGlossaryRequest;

export type GetGlossaryRequest = typeof GetGlossaryRequest.Type;

export const GetGlossaryTermRequest = DeleteGlossaryRequest;

export type GetGlossaryTermRequest = typeof GetGlossaryTermRequest.Type;

export const GetGlueIdentityCenterConfigurationRequest =
  DeleteGlueIdentityCenterConfigurationRequest;

export type GetGlueIdentityCenterConfigurationRequest =
  typeof GetGlueIdentityCenterConfigurationRequest.Type;

export const GetJobBookmarkRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    JobName: Schema_String,
    RunId: Schema_optionalKey(Schema_String),
  }),
);

export type GetJobBookmarkRequest = typeof GetJobBookmarkRequest.Type;

export const GetJobsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(Schema_String),
    MaxResults: Schema_optionalKey(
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
  }),
);

export type GetJobsRequest = typeof GetJobsRequest.Type;

export const GetPlanResponse = CreateScriptResponse;

export type GetPlanResponse = typeof GetPlanResponse.Type;

export const GetResourcePoliciesRequest = GetJobsRequest;

export type GetResourcePoliciesRequest = typeof GetResourcePoliciesRequest.Type;

export const GetSecurityConfigurationsRequest = GetClassifiersRequest;

export type GetSecurityConfigurationsRequest =
  typeof GetSecurityConfigurationsRequest.Type;

export const PermissionTypeMismatchException = AccessDeniedException;

export type PermissionTypeMismatchException =
  typeof PermissionTypeMismatchException.Type;

export const ListAssetTypesRequest = GetClassifiersRequest;

export type ListAssetTypesRequest = typeof ListAssetTypesRequest.Type;

export const ListColumnStatisticsTaskRunsRequest = GetClassifiersRequest;

export type ListColumnStatisticsTaskRunsRequest =
  typeof ListColumnStatisticsTaskRunsRequest.Type;

export const ListFormTypesRequest = GetClassifiersRequest;

export type ListFormTypesRequest = typeof ListFormTypesRequest.Type;

export const ListGlossariesRequest = GetClassifiersRequest;

export type ListGlossariesRequest = typeof ListGlossariesRequest.Type;

export const ListGlossaryTermsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GlossaryIdentifier: Schema_String,
    MaxResults: Schema_optionalKey(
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
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type ListGlossaryTermsRequest = typeof ListGlossaryTermsRequest.Type;

export const ListRegistriesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type ListRegistriesInput = typeof ListRegistriesInput.Type;

export const ListWorkflowsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(Schema_String),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(25).annotate({
          expected: "a value less than or equal to 25",
        }),
      ),
    ),
  }),
);

export type ListWorkflowsRequest = typeof ListWorkflowsRequest.Type;

export const ResetJobBookmarkRequest = GetJobBookmarkRequest;

export type ResetJobBookmarkRequest = typeof ResetJobBookmarkRequest.Type;

export const ConcurrentRunsExceededException = AccessDeniedException;

export type ConcurrentRunsExceededException =
  typeof ConcurrentRunsExceededException.Type;

export const IllegalWorkflowStateException = AccessDeniedException;

export type IllegalWorkflowStateException =
  typeof IllegalWorkflowStateException.Type;

export const RunStatementResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
  }),
);

export type RunStatementResponse = typeof RunStatementResponse.Type;

export const IllegalBlueprintStateException = AccessDeniedException;

export type IllegalBlueprintStateException =
  typeof IllegalBlueprintStateException.Type;

export const NoScheduleException = AccessDeniedException;

export type NoScheduleException = typeof NoScheduleException.Type;

export const SchedulerRunningException = AccessDeniedException;

export type SchedulerRunningException = typeof SchedulerRunningException.Type;

export const MLTransformNotReadyException = AccessDeniedException;

export type MLTransformNotReadyException =
  typeof MLTransformNotReadyException.Type;

export const MaterializedViewRefreshTaskRunningException =
  AccessDeniedException;

export type MaterializedViewRefreshTaskRunningException =
  typeof MaterializedViewRefreshTaskRunningException.Type;

export const ColumnStatisticsTaskNotRunningException = AccessDeniedException;

export type ColumnStatisticsTaskNotRunningException =
  typeof ColumnStatisticsTaskNotRunningException.Type;

export const ColumnStatisticsTaskStoppingException = AccessDeniedException;

export type ColumnStatisticsTaskStoppingException =
  typeof ColumnStatisticsTaskStoppingException.Type;

export const CrawlerNotRunningException = AccessDeniedException;

export type CrawlerNotRunningException = typeof CrawlerNotRunningException.Type;

export const CrawlerStoppingException = AccessDeniedException;

export type CrawlerStoppingException = typeof CrawlerStoppingException.Type;

export const SchedulerNotRunningException = AccessDeniedException;

export type SchedulerNotRunningException =
  typeof SchedulerNotRunningException.Type;

export const MaterializedViewRefreshTaskNotRunningException =
  AccessDeniedException;

export type MaterializedViewRefreshTaskNotRunningException =
  typeof MaterializedViewRefreshTaskNotRunningException.Type;

export const MaterializedViewRefreshTaskStoppingException =
  AccessDeniedException;

export type MaterializedViewRefreshTaskStoppingException =
  typeof MaterializedViewRefreshTaskStoppingException.Type;

export const VersionMismatchException = AccessDeniedException;

export type VersionMismatchException = typeof VersionMismatchException.Type;

export const DeleteAssetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Identifier: AssetId,
  }),
);

export type DeleteAssetRequest = typeof DeleteAssetRequest.Type;

export const GetAssetInput = DeleteAssetRequest;

export type GetAssetInput = typeof GetAssetInput.Type;

export const UpdateAssetResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: AssetId,
    Name: Schema_optionalKey(Schema_String),
    Description: Schema_optionalKey(Schema_String),
    UpdatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type UpdateAssetResponse = typeof UpdateAssetResponse.Type;

export const ListIterableFormsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AssetIdentifier: AssetId,
    IterableFormName: IterableFormName,
    MaxResults: Schema_optionalKey(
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
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type ListIterableFormsRequest = typeof ListIterableFormsRequest.Type;

export const AssociateGlossaryTermsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AssetIdentifier: Schema_optionalKey(AssetId),
      IterableFormName: Schema_optionalKey(IterableFormName),
      ItemIdentifier: Schema_optionalKey(ItemIdentifier),
      GlossaryTerms: Schema_optionalKey(
        Schema_Array(Schema_String).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
    }),
);

export type AssociateGlossaryTermsResponse =
  typeof AssociateGlossaryTermsResponse.Type;

export const BatchGetIterableFormsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AssetIdentifier: AssetId,
      IterableFormName: IterableFormName,
      ItemIdentifiers: Schema_Array(ItemIdentifier).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
      ),
    }),
);

export type BatchGetIterableFormsRequest =
  typeof BatchGetIterableFormsRequest.Type;

export const DeleteAttachmentResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AssetIdentifier: Schema_optionalKey(AssetId),
    IterableFormName: Schema_optionalKey(IterableFormName),
    ItemIdentifier: Schema_optionalKey(ItemIdentifier),
  }),
);

export type DeleteAttachmentResponse = typeof DeleteAttachmentResponse.Type;

export const DisassociateGlossaryTermsResponse = AssociateGlossaryTermsResponse;

export type DisassociateGlossaryTermsResponse =
  typeof DisassociateGlossaryTermsResponse.Type;

export const AssociateGlossaryTermsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AssetIdentifier: AssetId,
      IterableFormName: Schema_optionalKey(IterableFormName),
      ItemIdentifier: Schema_optionalKey(ItemIdentifier),
      GlossaryTermIdentifiers: Schema_Array(Schema_String).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
      ClientToken: Schema_optionalKey(HashString),
    }),
);

export type AssociateGlossaryTermsRequest =
  typeof AssociateGlossaryTermsRequest.Type;

export const BatchGetDataQualityResultRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ResultIds: Schema_Array(HashString).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
      ),
    }),
  );

export type BatchGetDataQualityResultRequest =
  typeof BatchGetDataQualityResultRequest.Type;

export const BatchGetDataQualityResultV2Request =
  BatchGetDataQualityResultRequest;

export type BatchGetDataQualityResultV2Request =
  typeof BatchGetDataQualityResultV2Request.Type;

export const BatchGetDataQualityRulesetEvaluationRunRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RunIds: Schema_Array(HashString).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
      ),
    }),
  );

export type BatchGetDataQualityRulesetEvaluationRunRequest =
  typeof BatchGetDataQualityRulesetEvaluationRunRequest.Type;

export const CancelDataQualityRuleRecommendationRunRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RunId: HashString,
    }),
  );

export type CancelDataQualityRuleRecommendationRunRequest =
  typeof CancelDataQualityRuleRecommendationRunRequest.Type;

export const CancelDataQualityRulesetEvaluationRunRequest =
  CancelDataQualityRuleRecommendationRunRequest;

export type CancelDataQualityRulesetEvaluationRunRequest =
  typeof CancelDataQualityRulesetEvaluationRunRequest.Type;

export const CancelMLTaskRunRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TransformId: HashString,
    TaskRunId: HashString,
  }),
);

export type CancelMLTaskRunRequest = typeof CancelMLTaskRunRequest.Type;

export const CreateMLTransformResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TransformId: Schema_optionalKey(HashString),
  }),
);

export type CreateMLTransformResponse = typeof CreateMLTransformResponse.Type;

export const DeleteMLTransformRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TransformId: HashString,
  }),
);

export type DeleteMLTransformRequest = typeof DeleteMLTransformRequest.Type;

export const DeleteMLTransformResponse = CreateMLTransformResponse;

export type DeleteMLTransformResponse = typeof DeleteMLTransformResponse.Type;

export const DisassociateGlossaryTermsRequest = AssociateGlossaryTermsRequest;

export type DisassociateGlossaryTermsRequest =
  typeof DisassociateGlossaryTermsRequest.Type;

export const GetColumnStatisticsTaskRunRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ColumnStatisticsTaskRunId: HashString,
    }),
  );

export type GetColumnStatisticsTaskRunRequest =
  typeof GetColumnStatisticsTaskRunRequest.Type;

export const GetDataQualityModelRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StatisticId: Schema_optionalKey(HashString),
    ProfileId: HashString,
  }),
);

export type GetDataQualityModelRequest = typeof GetDataQualityModelRequest.Type;

export const GetDataQualityModelResultRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      StatisticId: HashString,
      ProfileId: HashString,
    }),
  );

export type GetDataQualityModelResultRequest =
  typeof GetDataQualityModelResultRequest.Type;

export const GetDataQualityResultRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ResultId: HashString,
    }),
);

export type GetDataQualityResultRequest =
  typeof GetDataQualityResultRequest.Type;

export const GetDataQualityResultV2Request = GetDataQualityResultRequest;

export type GetDataQualityResultV2Request =
  typeof GetDataQualityResultV2Request.Type;

export const GetDataQualityRuleRecommendationRunRequest =
  CancelDataQualityRuleRecommendationRunRequest;

export type GetDataQualityRuleRecommendationRunRequest =
  typeof GetDataQualityRuleRecommendationRunRequest.Type;

export const GetDataQualityRulesetEvaluationRunRequest =
  CancelDataQualityRuleRecommendationRunRequest;

export type GetDataQualityRulesetEvaluationRunRequest =
  typeof GetDataQualityRulesetEvaluationRunRequest.Type;

export const GetMLTaskRunRequest = CancelMLTaskRunRequest;

export type GetMLTaskRunRequest = typeof GetMLTaskRunRequest.Type;

export const GetMLTransformRequest = DeleteMLTransformRequest;

export type GetMLTransformRequest = typeof GetMLTransformRequest.Type;

export const ListColumnStatisticsTaskRunsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ColumnStatisticsTaskRunIds: Schema_optionalKey(
        Schema_Array(HashString).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
      NextToken: Schema_optionalKey(Schema_String),
    }),
  );

export type ListColumnStatisticsTaskRunsResponse =
  typeof ListColumnStatisticsTaskRunsResponse.Type;

export const ListMLTransformsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TransformIds: Schema_Array(HashString),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type ListMLTransformsResponse = typeof ListMLTransformsResponse.Type;

export const PublishDataQualityResultV2Response = GetDataQualityResultRequest;

export type PublishDataQualityResultV2Response =
  typeof PublishDataQualityResultV2Response.Type;

export const PutResourcePolicyResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PolicyHash: Schema_optionalKey(HashString),
  }),
);

export type PutResourcePolicyResponse = typeof PutResourcePolicyResponse.Type;

export const StartColumnStatisticsTaskRunResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ColumnStatisticsTaskRunId: Schema_optionalKey(HashString),
    }),
  );

export type StartColumnStatisticsTaskRunResponse =
  typeof StartColumnStatisticsTaskRunResponse.Type;

export const StartDataQualityRuleRecommendationRunResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RunId: Schema_optionalKey(HashString),
    }),
  );

export type StartDataQualityRuleRecommendationRunResponse =
  typeof StartDataQualityRuleRecommendationRunResponse.Type;

export const StartDataQualityRulesetEvaluationRunResponse =
  StartDataQualityRuleRecommendationRunResponse;

export type StartDataQualityRulesetEvaluationRunResponse =
  typeof StartDataQualityRulesetEvaluationRunResponse.Type;

export const StartExportLabelsTaskRunRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TransformId: HashString,
      OutputS3Path: Schema_String,
    }),
);

export type StartExportLabelsTaskRunRequest =
  typeof StartExportLabelsTaskRunRequest.Type;

export const StartExportLabelsTaskRunResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TaskRunId: Schema_optionalKey(HashString),
    }),
  );

export type StartExportLabelsTaskRunResponse =
  typeof StartExportLabelsTaskRunResponse.Type;

export const StartImportLabelsTaskRunRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TransformId: HashString,
      InputS3Path: Schema_String,
      ReplaceAllLabels: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
    }),
);

export type StartImportLabelsTaskRunRequest =
  typeof StartImportLabelsTaskRunRequest.Type;

export const StartImportLabelsTaskRunResponse =
  StartExportLabelsTaskRunResponse;

export type StartImportLabelsTaskRunResponse =
  typeof StartImportLabelsTaskRunResponse.Type;

export const StartMLEvaluationTaskRunRequest = DeleteMLTransformRequest;

export type StartMLEvaluationTaskRunRequest =
  typeof StartMLEvaluationTaskRunRequest.Type;

export const StartMLEvaluationTaskRunResponse =
  StartExportLabelsTaskRunResponse;

export type StartMLEvaluationTaskRunResponse =
  typeof StartMLEvaluationTaskRunResponse.Type;

export const StartMLLabelingSetGenerationTaskRunRequest =
  StartExportLabelsTaskRunRequest;

export type StartMLLabelingSetGenerationTaskRunRequest =
  typeof StartMLLabelingSetGenerationTaskRunRequest.Type;

export const StartMLLabelingSetGenerationTaskRunResponse =
  StartExportLabelsTaskRunResponse;

export type StartMLLabelingSetGenerationTaskRunResponse =
  typeof StartMLLabelingSetGenerationTaskRunResponse.Type;

export const UpdateAssetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Identifier: AssetId,
    Name: Schema_optionalKey(Schema_String),
    Description: Schema_optionalKey(Schema_String),
    ClientToken: Schema_optionalKey(HashString),
  }),
);

export type UpdateAssetRequest = typeof UpdateAssetRequest.Type;

export const UpdateMLTransformResponse = CreateMLTransformResponse;

export type UpdateMLTransformResponse = typeof UpdateMLTransformResponse.Type;

export const DeleteCatalogRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CatalogId: CatalogIdString,
  }),
);

export type DeleteCatalogRequest = typeof DeleteCatalogRequest.Type;

export const GetCatalogRequest = DeleteCatalogRequest;

export type GetCatalogRequest = typeof GetCatalogRequest.Type;

export const GetCatalogImportStatusRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CatalogId: Schema_optionalKey(CatalogIdString),
    }),
);

export type GetCatalogImportStatusRequest =
  typeof GetCatalogImportStatusRequest.Type;

export const GetCatalogsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ParentCatalogId: Schema_optionalKey(CatalogIdString),
    NextToken: Schema_optionalKey(Schema_String),
    MaxResults: Schema_optionalKey(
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
    Recursive: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
    IncludeRoot: Schema_optionalKey(Schema_Boolean),
    HasDatabases: Schema_optionalKey(Schema_Boolean),
  }),
);

export type GetCatalogsRequest = typeof GetCatalogsRequest.Type;

export const GetDataCatalogEncryptionSettingsRequest =
  GetCatalogImportStatusRequest;

export type GetDataCatalogEncryptionSettingsRequest =
  typeof GetDataCatalogEncryptionSettingsRequest.Type;

export const ImportCatalogToGlueRequest = GetCatalogImportStatusRequest;

export type ImportCatalogToGlueRequest = typeof ImportCatalogToGlueRequest.Type;

export const BatchDeleteConnectionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CatalogId: Schema_optionalKey(CatalogIdString),
      ConnectionNameList: Schema_Array(NameString).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(25),
      ),
    }),
);

export type BatchDeleteConnectionRequest =
  typeof BatchDeleteConnectionRequest.Type;

export const BatchGetCrawlersRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CrawlerNames: Schema_Array(NameString).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(100),
    ),
  }),
);

export type BatchGetCrawlersRequest = typeof BatchGetCrawlersRequest.Type;

export const BatchGetCustomEntityTypesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Names: Schema_Array(NameString).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(50),
      ),
    }),
  );

export type BatchGetCustomEntityTypesRequest =
  typeof BatchGetCustomEntityTypesRequest.Type;

export const BatchGetJobsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    JobNames: Schema_Array(NameString),
  }),
);

export type BatchGetJobsRequest = typeof BatchGetJobsRequest.Type;

export const BatchGetTriggersRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TriggerNames: Schema_Array(NameString),
  }),
);

export type BatchGetTriggersRequest = typeof BatchGetTriggersRequest.Type;

export const BatchGetWorkflowsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Names: Schema_Array(NameString).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(25),
    ),
    IncludeGraph: Schema_optionalKey(Schema_Boolean),
  }),
);

export type BatchGetWorkflowsRequest = typeof BatchGetWorkflowsRequest.Type;

export const CreateBlueprintResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(NameString),
  }),
);

export type CreateBlueprintResponse = typeof CreateBlueprintResponse.Type;

export const CreateCustomEntityTypeResponse = CreateBlueprintResponse;

export type CreateCustomEntityTypeResponse =
  typeof CreateCustomEntityTypeResponse.Type;

export const CreateDataQualityRulesetResponse = CreateBlueprintResponse;

export type CreateDataQualityRulesetResponse =
  typeof CreateDataQualityRulesetResponse.Type;

export const CreateJobResponse = CreateBlueprintResponse;

export type CreateJobResponse = typeof CreateJobResponse.Type;

export const CreateSecurityConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: Schema_optionalKey(NameString),
      CreatedTimestamp: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
  );

export type CreateSecurityConfigurationResponse =
  typeof CreateSecurityConfigurationResponse.Type;

export const CreateTriggerResponse = CreateBlueprintResponse;

export type CreateTriggerResponse = typeof CreateTriggerResponse.Type;

export const CreateUsageProfileResponse = CreateBlueprintResponse;

export type CreateUsageProfileResponse = typeof CreateUsageProfileResponse.Type;

export const CreateWorkflowResponse = CreateBlueprintResponse;

export type CreateWorkflowResponse = typeof CreateWorkflowResponse.Type;

export const DeleteBlueprintRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: NameString,
  }),
);

export type DeleteBlueprintRequest = typeof DeleteBlueprintRequest.Type;

export const DeleteBlueprintResponse = CreateBlueprintResponse;

export type DeleteBlueprintResponse = typeof DeleteBlueprintResponse.Type;

export const DeleteClassifierRequest = DeleteBlueprintRequest;

export type DeleteClassifierRequest = typeof DeleteClassifierRequest.Type;

export const DeleteColumnStatisticsForTableRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CatalogId: Schema_optionalKey(CatalogIdString),
      DatabaseName: NameString,
      TableName: NameString,
      ColumnName: NameString,
    }),
  );

export type DeleteColumnStatisticsForTableRequest =
  typeof DeleteColumnStatisticsForTableRequest.Type;

export const DeleteColumnStatisticsTaskSettingsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DatabaseName: NameString,
      TableName: NameString,
      CatalogID: Schema_optionalKey(CatalogIdString),
    }),
  );

export type DeleteColumnStatisticsTaskSettingsRequest =
  typeof DeleteColumnStatisticsTaskSettingsRequest.Type;

export const DeleteConnectionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CatalogId: Schema_optionalKey(CatalogIdString),
    ConnectionName: NameString,
  }),
);

export type DeleteConnectionRequest = typeof DeleteConnectionRequest.Type;

export const DeleteConnectionTypeRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ConnectionType: NameString,
    }),
);

export type DeleteConnectionTypeRequest =
  typeof DeleteConnectionTypeRequest.Type;

export const DeleteCrawlerRequest = DeleteBlueprintRequest;

export type DeleteCrawlerRequest = typeof DeleteCrawlerRequest.Type;

export const DeleteCustomEntityTypeRequest = DeleteBlueprintRequest;

export type DeleteCustomEntityTypeRequest =
  typeof DeleteCustomEntityTypeRequest.Type;

export const DeleteCustomEntityTypeResponse = CreateBlueprintResponse;

export type DeleteCustomEntityTypeResponse =
  typeof DeleteCustomEntityTypeResponse.Type;

export const DeleteDataQualityRulesetRequest = DeleteBlueprintRequest;

export type DeleteDataQualityRulesetRequest =
  typeof DeleteDataQualityRulesetRequest.Type;

export const DeleteDatabaseRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CatalogId: Schema_optionalKey(CatalogIdString),
    Name: NameString,
  }),
);

export type DeleteDatabaseRequest = typeof DeleteDatabaseRequest.Type;

export const DeleteJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    JobName: NameString,
  }),
);

export type DeleteJobRequest = typeof DeleteJobRequest.Type;

export const DeleteJobResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    JobName: Schema_optionalKey(NameString),
  }),
);

export type DeleteJobResponse = typeof DeleteJobResponse.Type;

export const DeletePartitionIndexRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CatalogId: Schema_optionalKey(CatalogIdString),
      DatabaseName: NameString,
      TableName: NameString,
      IndexName: NameString,
    }),
);

export type DeletePartitionIndexRequest =
  typeof DeletePartitionIndexRequest.Type;

export const DeleteSecurityConfigurationRequest = DeleteBlueprintRequest;

export type DeleteSecurityConfigurationRequest =
  typeof DeleteSecurityConfigurationRequest.Type;

export const DeleteSessionResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(NameString),
  }),
);

export type DeleteSessionResponse = typeof DeleteSessionResponse.Type;

export const DeleteTriggerRequest = DeleteBlueprintRequest;

export type DeleteTriggerRequest = typeof DeleteTriggerRequest.Type;

export const DeleteTriggerResponse = CreateBlueprintResponse;

export type DeleteTriggerResponse = typeof DeleteTriggerResponse.Type;

export const DeleteUsageProfileRequest = DeleteBlueprintRequest;

export type DeleteUsageProfileRequest = typeof DeleteUsageProfileRequest.Type;

export const DeleteUserDefinedFunctionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CatalogId: Schema_optionalKey(CatalogIdString),
      DatabaseName: NameString,
      FunctionName: NameString,
    }),
  );

export type DeleteUserDefinedFunctionRequest =
  typeof DeleteUserDefinedFunctionRequest.Type;

export const DeleteWorkflowRequest = DeleteBlueprintRequest;

export type DeleteWorkflowRequest = typeof DeleteWorkflowRequest.Type;

export const DeleteWorkflowResponse = CreateBlueprintResponse;

export type DeleteWorkflowResponse = typeof DeleteWorkflowResponse.Type;

export const DescribeConnectionTypeRequest = DeleteConnectionTypeRequest;

export type DescribeConnectionTypeRequest =
  typeof DescribeConnectionTypeRequest.Type;

export const GetBlueprintRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: NameString,
    IncludeBlueprint: Schema_optionalKey(Schema_Boolean),
    IncludeParameterSpec: Schema_optionalKey(Schema_Boolean),
  }),
);

export type GetBlueprintRequest = typeof GetBlueprintRequest.Type;

export const GetBlueprintRunsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BlueprintName: NameString,
    NextToken: Schema_optionalKey(Schema_String),
    MaxResults: Schema_optionalKey(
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
  }),
);

export type GetBlueprintRunsRequest = typeof GetBlueprintRunsRequest.Type;

export const GetClassifierRequest = DeleteBlueprintRequest;

export type GetClassifierRequest = typeof GetClassifierRequest.Type;

export const GetColumnStatisticsForTableRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CatalogId: Schema_optionalKey(CatalogIdString),
      DatabaseName: NameString,
      TableName: NameString,
      ColumnNames: Schema_Array(NameString).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100),
      ),
    }),
  );

export type GetColumnStatisticsForTableRequest =
  typeof GetColumnStatisticsForTableRequest.Type;

export const GetColumnStatisticsTaskRunsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DatabaseName: Schema_String,
      TableName: NameString,
      MaxResults: Schema_optionalKey(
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
      NextToken: Schema_optionalKey(Schema_String),
      CatalogID: Schema_optionalKey(CatalogIdString),
    }),
  );

export type GetColumnStatisticsTaskRunsRequest =
  typeof GetColumnStatisticsTaskRunsRequest.Type;

export const GetColumnStatisticsTaskSettingsRequest =
  DeleteColumnStatisticsTaskSettingsRequest;

export type GetColumnStatisticsTaskSettingsRequest =
  typeof GetColumnStatisticsTaskSettingsRequest.Type;

export const GetCrawlerRequest = DeleteBlueprintRequest;

export type GetCrawlerRequest = typeof GetCrawlerRequest.Type;

export const GetCrawlerMetricsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CrawlerNameList: Schema_optionalKey(
      Schema_Array(NameString).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100),
      ),
    ),
    MaxResults: Schema_optionalKey(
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
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type GetCrawlerMetricsRequest = typeof GetCrawlerMetricsRequest.Type;

export const GetCustomEntityTypeRequest = DeleteBlueprintRequest;

export type GetCustomEntityTypeRequest = typeof GetCustomEntityTypeRequest.Type;

export const GetCustomEntityTypeResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: Schema_optionalKey(NameString),
      RegexString: Schema_optionalKey(NameString),
      ContextWords: Schema_optionalKey(
        Schema_Array(NameString).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(20),
        ),
      ),
    }),
);

export type GetCustomEntityTypeResponse =
  typeof GetCustomEntityTypeResponse.Type;

export const GetDataQualityRulesetRequest = DeleteBlueprintRequest;

export type GetDataQualityRulesetRequest =
  typeof GetDataQualityRulesetRequest.Type;

export const GetDatabaseRequest = DeleteDatabaseRequest;

export type GetDatabaseRequest = typeof GetDatabaseRequest.Type;

export const GetJobRequest = DeleteJobRequest;

export type GetJobRequest = typeof GetJobRequest.Type;

export const GetJobRunsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    JobName: NameString,
    NextToken: Schema_optionalKey(Schema_String),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(200).annotate({
          expected: "a value less than or equal to 200",
        }),
      ),
    ),
  }),
);

export type GetJobRunsRequest = typeof GetJobRunsRequest.Type;

export const GetPartitionIndexesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CatalogId: Schema_optionalKey(CatalogIdString),
    DatabaseName: NameString,
    TableName: NameString,
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type GetPartitionIndexesRequest = typeof GetPartitionIndexesRequest.Type;

export const GetSecurityConfigurationRequest = DeleteBlueprintRequest;

export type GetSecurityConfigurationRequest =
  typeof GetSecurityConfigurationRequest.Type;

export const GetSessionEndpointRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SessionId: NameString,
  }),
);

export type GetSessionEndpointRequest = typeof GetSessionEndpointRequest.Type;

export const GetSystemLogsForSessionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Id: NameString,
    }),
);

export type GetSystemLogsForSessionRequest =
  typeof GetSystemLogsForSessionRequest.Type;

export const GetTriggerRequest = DeleteBlueprintRequest;

export type GetTriggerRequest = typeof GetTriggerRequest.Type;

export const GetTriggersRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(Schema_String),
    DependentJobName: Schema_optionalKey(NameString),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(200).annotate({
          expected: "a value less than or equal to 200",
        }),
      ),
    ),
  }),
);

export type GetTriggersRequest = typeof GetTriggersRequest.Type;

export const GetUsageProfileRequest = DeleteBlueprintRequest;

export type GetUsageProfileRequest = typeof GetUsageProfileRequest.Type;

export const GetUserDefinedFunctionRequest = DeleteUserDefinedFunctionRequest;

export type GetUserDefinedFunctionRequest =
  typeof GetUserDefinedFunctionRequest.Type;

export const GetWorkflowRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: NameString,
    IncludeGraph: Schema_optionalKey(Schema_Boolean),
  }),
);

export type GetWorkflowRequest = typeof GetWorkflowRequest.Type;

export const GetWorkflowRunsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: NameString,
    IncludeGraph: Schema_optionalKey(Schema_Boolean),
    NextToken: Schema_optionalKey(Schema_String),
    MaxResults: Schema_optionalKey(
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
  }),
);

export type GetWorkflowRunsRequest = typeof GetWorkflowRunsRequest.Type;

export const ListCrawlersResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CrawlerNames: Schema_optionalKey(
      Schema_Array(NameString).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100),
      ),
    ),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type ListCrawlersResponse = typeof ListCrawlersResponse.Type;

export const ListDevEndpointsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DevEndpointNames: Schema_optionalKey(Schema_Array(NameString)),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type ListDevEndpointsResponse = typeof ListDevEndpointsResponse.Type;

export const ListJobsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    JobNames: Schema_optionalKey(Schema_Array(NameString)),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type ListJobsResponse = typeof ListJobsResponse.Type;

export const ListMaterializedViewRefreshTaskRunsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CatalogId: CatalogIdString,
      DatabaseName: Schema_optionalKey(NameString),
      TableName: Schema_optionalKey(NameString),
      MaxResults: Schema_optionalKey(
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
      NextToken: Schema_optionalKey(Schema_String),
    }),
  );

export type ListMaterializedViewRefreshTaskRunsRequest =
  typeof ListMaterializedViewRefreshTaskRunsRequest.Type;

export const ListTriggersResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TriggerNames: Schema_optionalKey(Schema_Array(NameString)),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type ListTriggersResponse = typeof ListTriggersResponse.Type;

export const ListWorkflowsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Workflows: Schema_optionalKey(
      Schema_Array(NameString).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(25),
      ),
    ),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type ListWorkflowsResponse = typeof ListWorkflowsResponse.Type;

export const StartColumnStatisticsTaskRunRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DatabaseName: NameString,
      TableName: NameString,
      ColumnNameList: Schema_optionalKey(Schema_Array(NameString)),
      Role: NameString,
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
      CatalogID: Schema_optionalKey(CatalogIdString),
      SecurityConfiguration: Schema_optionalKey(NameString),
    }),
  );

export type StartColumnStatisticsTaskRunRequest =
  typeof StartColumnStatisticsTaskRunRequest.Type;

export const StartColumnStatisticsTaskRunScheduleRequest =
  DeleteColumnStatisticsTaskSettingsRequest;

export type StartColumnStatisticsTaskRunScheduleRequest =
  typeof StartColumnStatisticsTaskRunScheduleRequest.Type;

export const StartCrawlerRequest = DeleteBlueprintRequest;

export type StartCrawlerRequest = typeof StartCrawlerRequest.Type;

export const StartCrawlerScheduleRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CrawlerName: NameString,
    }),
);

export type StartCrawlerScheduleRequest =
  typeof StartCrawlerScheduleRequest.Type;

export const StartMaterializedViewRefreshTaskRunRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CatalogId: CatalogIdString,
      DatabaseName: NameString,
      TableName: NameString,
      FullRefresh: Schema_optionalKey(Schema_Boolean),
    }),
  );

export type StartMaterializedViewRefreshTaskRunRequest =
  typeof StartMaterializedViewRefreshTaskRunRequest.Type;

export const StartTriggerRequest = DeleteBlueprintRequest;

export type StartTriggerRequest = typeof StartTriggerRequest.Type;

export const StartTriggerResponse = CreateBlueprintResponse;

export type StartTriggerResponse = typeof StartTriggerResponse.Type;

export const StopColumnStatisticsTaskRunRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DatabaseName: Schema_String,
      TableName: NameString,
      CatalogID: Schema_optionalKey(CatalogIdString),
    }),
  );

export type StopColumnStatisticsTaskRunRequest =
  typeof StopColumnStatisticsTaskRunRequest.Type;

export const StopColumnStatisticsTaskRunScheduleRequest =
  DeleteColumnStatisticsTaskSettingsRequest;

export type StopColumnStatisticsTaskRunScheduleRequest =
  typeof StopColumnStatisticsTaskRunScheduleRequest.Type;

export const StopCrawlerRequest = DeleteBlueprintRequest;

export type StopCrawlerRequest = typeof StopCrawlerRequest.Type;

export const StopCrawlerScheduleRequest = StartCrawlerScheduleRequest;

export type StopCrawlerScheduleRequest = typeof StopCrawlerScheduleRequest.Type;

export const StopMaterializedViewRefreshTaskRunRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CatalogId: CatalogIdString,
      DatabaseName: NameString,
      TableName: NameString,
    }),
  );

export type StopMaterializedViewRefreshTaskRunRequest =
  typeof StopMaterializedViewRefreshTaskRunRequest.Type;

export const StopSessionResponse = DeleteSessionResponse;

export type StopSessionResponse = typeof StopSessionResponse.Type;

export const StopTriggerRequest = DeleteBlueprintRequest;

export type StopTriggerRequest = typeof StopTriggerRequest.Type;

export const StopTriggerResponse = CreateBlueprintResponse;

export type StopTriggerResponse = typeof StopTriggerResponse.Type;

export const UpdateBlueprintResponse = CreateBlueprintResponse;

export type UpdateBlueprintResponse = typeof UpdateBlueprintResponse.Type;

export const UpdateColumnStatisticsTaskSettingsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DatabaseName: NameString,
      TableName: NameString,
      Role: Schema_optionalKey(NameString),
      Schedule: Schema_optionalKey(Schema_String),
      ColumnNameList: Schema_optionalKey(Schema_Array(NameString)),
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
      CatalogID: Schema_optionalKey(CatalogIdString),
      SecurityConfiguration: Schema_optionalKey(NameString),
    }),
  );

export type UpdateColumnStatisticsTaskSettingsRequest =
  typeof UpdateColumnStatisticsTaskSettingsRequest.Type;

export const UpdateCrawlerScheduleRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CrawlerName: NameString,
      Schedule: Schema_optionalKey(Schema_String),
    }),
);

export type UpdateCrawlerScheduleRequest =
  typeof UpdateCrawlerScheduleRequest.Type;

export const UpdateJobResponse = DeleteJobResponse;

export type UpdateJobResponse = typeof UpdateJobResponse.Type;

export const UpdateJobFromSourceControlResponse = DeleteJobResponse;

export type UpdateJobFromSourceControlResponse =
  typeof UpdateJobFromSourceControlResponse.Type;

export const UpdateSourceControlFromJobResponse = DeleteJobResponse;

export type UpdateSourceControlFromJobResponse =
  typeof UpdateSourceControlFromJobResponse.Type;

export const UpdateUsageProfileResponse = CreateBlueprintResponse;

export type UpdateUsageProfileResponse = typeof UpdateUsageProfileResponse.Type;

export const UpdateWorkflowResponse = CreateBlueprintResponse;

export type UpdateWorkflowResponse = typeof UpdateWorkflowResponse.Type;

export const BatchDeleteTableRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CatalogId: Schema_optionalKey(CatalogIdString),
    DatabaseName: NameString,
    TablesToDelete: Schema_Array(NameString).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(100),
    ),
    TransactionId: Schema_optionalKey(TransactionIdString),
  }),
);

export type BatchDeleteTableRequest = typeof BatchDeleteTableRequest.Type;

export const DeleteTableRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CatalogId: Schema_optionalKey(CatalogIdString),
    DatabaseName: NameString,
    Name: NameString,
    TransactionId: Schema_optionalKey(TransactionIdString),
  }),
);

export type DeleteTableRequest = typeof DeleteTableRequest.Type;

export const BatchDeleteTableVersionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CatalogId: Schema_optionalKey(CatalogIdString),
      DatabaseName: NameString,
      TableName: NameString,
      VersionIds: Schema_Array(VersionString).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100),
      ),
    }),
);

export type BatchDeleteTableVersionRequest =
  typeof BatchDeleteTableVersionRequest.Type;

export const DeleteTableVersionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CatalogId: Schema_optionalKey(CatalogIdString),
    DatabaseName: NameString,
    TableName: NameString,
    VersionId: VersionString,
  }),
);

export type DeleteTableVersionRequest = typeof DeleteTableVersionRequest.Type;

export const BatchGetBlueprintsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Names: Schema_Array(OrchestrationNameString).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(25),
    ),
    IncludeBlueprint: Schema_optionalKey(Schema_Boolean),
    IncludeParameterSpec: Schema_optionalKey(Schema_Boolean),
  }),
);

export type BatchGetBlueprintsRequest = typeof BatchGetBlueprintsRequest.Type;

export const CancelStatementRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SessionId: NameString,
    Id: Schema_Number.annotate({ format: "int32", default: 0 }).check(
      Schema_isInt(),
    ),
    RequestOrigin: Schema_optionalKey(OrchestrationNameString),
  }),
);

export type CancelStatementRequest = typeof CancelStatementRequest.Type;

export const DeleteSessionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: NameString,
    RequestOrigin: Schema_optionalKey(OrchestrationNameString),
  }),
);

export type DeleteSessionRequest = typeof DeleteSessionRequest.Type;

export const GetSessionRequest = DeleteSessionRequest;

export type GetSessionRequest = typeof GetSessionRequest.Type;

export const GetStatementRequest = CancelStatementRequest;

export type GetStatementRequest = typeof GetStatementRequest.Type;

export const ListBlueprintsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Blueprints: Schema_optionalKey(Schema_Array(OrchestrationNameString)),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type ListBlueprintsResponse = typeof ListBlueprintsResponse.Type;

export const StopSessionRequest = DeleteSessionRequest;

export type StopSessionRequest = typeof StopSessionRequest.Type;

export const FederationSourceException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FederationSourceErrorCode: Schema_optionalKey(FederationSourceErrorCode),
    Message: Schema_optionalKey(Schema_String),
  }),
);

export type FederationSourceException = typeof FederationSourceException.Type;

export const BatchStopJobRunRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    JobName: NameString,
    JobRunIds: Schema_Array(IdString).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(25),
    ),
  }),
);

export type BatchStopJobRunRequest = typeof BatchStopJobRunRequest.Type;

export const GetBlueprintRunRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BlueprintName: OrchestrationNameString,
    RunId: IdString,
  }),
);

export type GetBlueprintRunRequest = typeof GetBlueprintRunRequest.Type;

export const GetJobRunRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    JobName: NameString,
    RunId: IdString,
    PredecessorsIncluded: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
  }),
);

export type GetJobRunRequest = typeof GetJobRunRequest.Type;

export const GetSystemLogsForJobRunRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      JobName: NameString,
      RunId: IdString,
    }),
);

export type GetSystemLogsForJobRunRequest =
  typeof GetSystemLogsForJobRunRequest.Type;

export const GetWorkflowRunRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: NameString,
    RunId: IdString,
    IncludeGraph: Schema_optionalKey(Schema_Boolean),
  }),
);

export type GetWorkflowRunRequest = typeof GetWorkflowRunRequest.Type;

export const GetWorkflowRunPropertiesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: NameString,
      RunId: IdString,
    }),
);

export type GetWorkflowRunPropertiesRequest =
  typeof GetWorkflowRunPropertiesRequest.Type;

export const ResumeWorkflowRunRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: NameString,
    RunId: IdString,
    NodeIds: Schema_Array(NameString),
  }),
);

export type ResumeWorkflowRunRequest = typeof ResumeWorkflowRunRequest.Type;

export const ResumeWorkflowRunResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RunId: Schema_optionalKey(IdString),
    NodeIds: Schema_optionalKey(Schema_Array(NameString)),
  }),
);

export type ResumeWorkflowRunResponse = typeof ResumeWorkflowRunResponse.Type;

export const StartBlueprintRunResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RunId: Schema_optionalKey(IdString),
  }),
);

export type StartBlueprintRunResponse = typeof StartBlueprintRunResponse.Type;

export const StartJobRunResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    JobRunId: Schema_optionalKey(IdString),
  }),
);

export type StartJobRunResponse = typeof StartJobRunResponse.Type;

export const StartWorkflowRunResponse = StartBlueprintRunResponse;

export type StartWorkflowRunResponse = typeof StartWorkflowRunResponse.Type;

export const StopWorkflowRunRequest = GetWorkflowRunPropertiesRequest;

export type StopWorkflowRunRequest = typeof StopWorkflowRunRequest.Type;

export const CancelMLTaskRunResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TransformId: Schema_optionalKey(HashString),
    TaskRunId: Schema_optionalKey(HashString),
    Status: Schema_optionalKey(TaskStatusType),
  }),
);

export type CancelMLTaskRunResponse = typeof CancelMLTaskRunResponse.Type;

export const CheckSchemaVersionValidityInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DataFormat: DataFormat,
      SchemaDefinition: SchemaDefinitionString,
    }),
);

export type CheckSchemaVersionValidityInput =
  typeof CheckSchemaVersionValidityInput.Type;

export const CheckSchemaVersionValidityResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Valid: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
      Error: Schema_optionalKey(SchemaValidationError),
    }),
  );

export type CheckSchemaVersionValidityResponse =
  typeof CheckSchemaVersionValidityResponse.Type;

export const UpdateBlueprintRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: OrchestrationNameString,
    Description: Schema_optionalKey(Generic512CharString),
    BlueprintLocation: OrchestrationS3Location,
  }),
);

export type UpdateBlueprintRequest = typeof UpdateBlueprintRequest.Type;

export const FederatedResourceAlreadyExistsException =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Message: Schema_optionalKey(Schema_String),
      AssociatedGlueResource: Schema_optionalKey(GlueResourceArn),
    }),
  );

export type FederatedResourceAlreadyExistsException =
  typeof FederatedResourceAlreadyExistsException.Type;

export const DeleteResourcePolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PolicyHashCondition: Schema_optionalKey(HashString),
      ResourceArn: Schema_optionalKey(GlueResourceArn),
    }),
);

export type DeleteResourcePolicyRequest =
  typeof DeleteResourcePolicyRequest.Type;

export const GetResourcePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_optionalKey(GlueResourceArn),
  }),
);

export type GetResourcePolicyRequest = typeof GetResourcePolicyRequest.Type;

export const GetTagsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: GlueResourceArn,
  }),
);

export type GetTagsRequest = typeof GetTagsRequest.Type;

export const RegisterConnectionTypeResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ConnectionTypeArn: Schema_optionalKey(GlueResourceArn),
    }),
);

export type RegisterConnectionTypeResponse =
  typeof RegisterConnectionTypeResponse.Type;

export const CreateConnectionResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CreateConnectionStatus: Schema_optionalKey(ConnectionStatus),
  }),
);

export type CreateConnectionResponse = typeof CreateConnectionResponse.Type;

export const UpdateDataQualityRulesetRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: NameString,
      Description: Schema_optionalKey(DescriptionString),
      Ruleset: Schema_optionalKey(DataQualityRulesetString),
    }),
);

export type UpdateDataQualityRulesetRequest =
  typeof UpdateDataQualityRulesetRequest.Type;

export const UpdateDataQualityRulesetResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: Schema_optionalKey(NameString),
      Description: Schema_optionalKey(DescriptionString),
      Ruleset: Schema_optionalKey(DataQualityRulesetString),
    }),
  );

export type UpdateDataQualityRulesetResponse =
  typeof UpdateDataQualityRulesetResponse.Type;

export const CreateDevEndpointResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EndpointName: Schema_optionalKey(Schema_String),
    Status: Schema_optionalKey(Schema_String),
    SecurityGroupIds: Schema_optionalKey(Schema_Array(Schema_String)),
    SubnetId: Schema_optionalKey(Schema_String),
    RoleArn: Schema_optionalKey(RoleArn),
    YarnEndpointAddress: Schema_optionalKey(Schema_String),
    ZeppelinRemoteSparkInterpreterPort: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    NumberOfNodes: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    WorkerType: Schema_optionalKey(WorkerType),
    GlueVersion: Schema_optionalKey(GlueVersionString),
    NumberOfWorkers: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    AvailabilityZone: Schema_optionalKey(Schema_String),
    VpcId: Schema_optionalKey(Schema_String),
    ExtraPythonLibsS3Path: Schema_optionalKey(Schema_String),
    ExtraJarsS3Path: Schema_optionalKey(Schema_String),
    FailureReason: Schema_optionalKey(Schema_String),
    SecurityConfiguration: Schema_optionalKey(NameString),
    CreatedTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Arguments: Schema_optionalKey(MapValue),
  }),
);

export type CreateDevEndpointResponse = typeof CreateDevEndpointResponse.Type;

export const CreateGlossaryRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: GlossaryName,
    Description: Schema_optionalKey(MetadataDescription),
    ClientToken: Schema_optionalKey(HashString),
  }),
);

export type CreateGlossaryRequest = typeof CreateGlossaryRequest.Type;

export const CreateGlossaryResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(Schema_String),
    Name: Schema_optionalKey(GlossaryName),
    Description: Schema_optionalKey(MetadataDescription),
  }),
);

export type CreateGlossaryResponse = typeof CreateGlossaryResponse.Type;

export const GetGlossaryResponse = CreateGlossaryResponse;

export type GetGlossaryResponse = typeof GetGlossaryResponse.Type;

export const UpdateGlossaryRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Identifier: Schema_String,
    Name: Schema_optionalKey(GlossaryName),
    Description: Schema_optionalKey(MetadataDescription),
    ClientToken: Schema_optionalKey(HashString),
  }),
);

export type UpdateGlossaryRequest = typeof UpdateGlossaryRequest.Type;

export const UpdateGlossaryResponse = CreateGlossaryResponse;

export type UpdateGlossaryResponse = typeof UpdateGlossaryResponse.Type;

export const CreateGlossaryTermRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GlossaryIdentifier: Schema_String,
    Name: GlossaryTermName,
    ShortDescription: Schema_optionalKey(GlossaryShortDescription),
    LongDescription: Schema_optionalKey(GlossaryLongDescription),
    ClientToken: Schema_optionalKey(HashString),
  }),
);

export type CreateGlossaryTermRequest = typeof CreateGlossaryTermRequest.Type;

export const CreateGlossaryTermResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(Schema_String),
    GlossaryId: Schema_optionalKey(Schema_String),
    Name: Schema_optionalKey(GlossaryTermName),
    ShortDescription: Schema_optionalKey(GlossaryShortDescription),
    LongDescription: Schema_optionalKey(GlossaryLongDescription),
  }),
);

export type CreateGlossaryTermResponse = typeof CreateGlossaryTermResponse.Type;

export const GetGlossaryTermResponse = CreateGlossaryTermResponse;

export type GetGlossaryTermResponse = typeof GetGlossaryTermResponse.Type;

export const UpdateGlossaryTermRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Identifier: Schema_String,
    Name: Schema_optionalKey(GlossaryTermName),
    ShortDescription: Schema_optionalKey(GlossaryShortDescription),
    LongDescription: Schema_optionalKey(GlossaryLongDescription),
    ClientToken: Schema_optionalKey(HashString),
  }),
);

export type UpdateGlossaryTermRequest = typeof UpdateGlossaryTermRequest.Type;

export const UpdateGlossaryTermResponse = CreateGlossaryTermResponse;

export type UpdateGlossaryTermResponse = typeof UpdateGlossaryTermResponse.Type;

export const CreateGlueIdentityCenterConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceArn: IdentityCenterInstanceArn,
      Scopes: Schema_optionalKey(
        Schema_Array(IdentityCenterScope).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(50),
        ),
      ),
      UserBackgroundSessionsEnabled: Schema_optionalKey(Schema_Boolean),
    }),
  );

export type CreateGlueIdentityCenterConfigurationRequest =
  typeof CreateGlueIdentityCenterConfigurationRequest.Type;

export const UpdateGlueIdentityCenterConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Scopes: Schema_optionalKey(
        Schema_Array(IdentityCenterScope).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(50),
        ),
      ),
      UserBackgroundSessionsEnabled: Schema_optionalKey(Schema_Boolean),
    }),
  );

export type UpdateGlueIdentityCenterConfigurationRequest =
  typeof UpdateGlueIdentityCenterConfigurationRequest.Type;

export const CreateGlueIdentityCenterConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ApplicationArn: Schema_optionalKey(ApplicationArn),
    }),
  );

export type CreateGlueIdentityCenterConfigurationResponse =
  typeof CreateGlueIdentityCenterConfigurationResponse.Type;

export const GetGlueIdentityCenterConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ApplicationArn: Schema_optionalKey(ApplicationArn),
      InstanceArn: Schema_optionalKey(IdentityCenterInstanceArn),
      Scopes: Schema_optionalKey(Schema_Array(Schema_String)),
      UserBackgroundSessionsEnabled: Schema_optionalKey(Schema_Boolean),
    }),
  );

export type GetGlueIdentityCenterConfigurationResponse =
  typeof GetGlueIdentityCenterConfigurationResponse.Type;

export const DeleteIntegrationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IntegrationIdentifier: String128,
  }),
);

export type DeleteIntegrationRequest = typeof DeleteIntegrationRequest.Type;

export const DeleteIntegrationResourcePropertyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ResourceArn: String512,
    }),
  );

export type DeleteIntegrationResourcePropertyRequest =
  typeof DeleteIntegrationResourcePropertyRequest.Type;

export const DeleteIntegrationTablePropertiesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ResourceArn: String512,
      TableName: String128,
    }),
  );

export type DeleteIntegrationTablePropertiesRequest =
  typeof DeleteIntegrationTablePropertiesRequest.Type;

export const DescribeInboundIntegrationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      IntegrationArn: Schema_optionalKey(String128),
      Marker: Schema_optionalKey(String128),
      MaxRecords: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      TargetArn: Schema_optionalKey(String512),
    }),
  );

export type DescribeInboundIntegrationsRequest =
  typeof DescribeInboundIntegrationsRequest.Type;

export const GetIntegrationResourcePropertyRequest =
  DeleteIntegrationResourcePropertyRequest;

export type GetIntegrationResourcePropertyRequest =
  typeof GetIntegrationResourcePropertyRequest.Type;

export const GetIntegrationTablePropertiesRequest =
  DeleteIntegrationTablePropertiesRequest;

export type GetIntegrationTablePropertiesRequest =
  typeof GetIntegrationTablePropertiesRequest.Type;

export const UpdateRegistryResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RegistryName: Schema_optionalKey(SchemaRegistryNameString),
    RegistryArn: Schema_optionalKey(GlueResourceArn),
  }),
);

export type UpdateRegistryResponse = typeof UpdateRegistryResponse.Type;

export const UpdateSchemaResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SchemaArn: Schema_optionalKey(GlueResourceArn),
    SchemaName: Schema_optionalKey(SchemaRegistryNameString),
    RegistryName: Schema_optionalKey(SchemaRegistryNameString),
  }),
);

export type UpdateSchemaResponse = typeof UpdateSchemaResponse.Type;

export const DeleteSchemaResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SchemaArn: Schema_optionalKey(GlueResourceArn),
    SchemaName: Schema_optionalKey(SchemaRegistryNameString),
    Status: Schema_optionalKey(SchemaStatus),
  }),
);

export type DeleteSchemaResponse = typeof DeleteSchemaResponse.Type;

export const GetSchemaResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RegistryName: Schema_optionalKey(SchemaRegistryNameString),
    RegistryArn: Schema_optionalKey(GlueResourceArn),
    SchemaName: Schema_optionalKey(SchemaRegistryNameString),
    SchemaArn: Schema_optionalKey(GlueResourceArn),
    Description: Schema_optionalKey(DescriptionString),
    DataFormat: Schema_optionalKey(DataFormat),
    Compatibility: Schema_optionalKey(Compatibility),
    SchemaCheckpoint: Schema_optionalKey(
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
    LatestSchemaVersion: Schema_optionalKey(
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
    NextSchemaVersion: Schema_optionalKey(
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
    SchemaStatus: Schema_optionalKey(SchemaStatus),
    CreatedTime: Schema_optionalKey(Schema_String),
    UpdatedTime: Schema_optionalKey(Schema_String),
  }),
);

export type GetSchemaResponse = typeof GetSchemaResponse.Type;

export const GetSchemaByDefinitionResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SchemaVersionId: Schema_optionalKey(SchemaVersionIdString),
      SchemaArn: Schema_optionalKey(GlueResourceArn),
      DataFormat: Schema_optionalKey(DataFormat),
      Status: Schema_optionalKey(SchemaVersionStatus),
      CreatedTime: Schema_optionalKey(Schema_String),
    }),
);

export type GetSchemaByDefinitionResponse =
  typeof GetSchemaByDefinitionResponse.Type;

export const GetSchemaVersionResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SchemaVersionId: Schema_optionalKey(SchemaVersionIdString),
    SchemaDefinition: Schema_optionalKey(SchemaDefinitionString),
    DataFormat: Schema_optionalKey(DataFormat),
    SchemaArn: Schema_optionalKey(GlueResourceArn),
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
  }),
);

export type GetSchemaVersionResponse = typeof GetSchemaVersionResponse.Type;

export const RegisterSchemaVersionResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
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
    }),
);

export type RegisterSchemaVersionResponse =
  typeof RegisterSchemaVersionResponse.Type;

export const DeleteTableOptimizerRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CatalogId: CatalogIdString,
      DatabaseName: NameString,
      TableName: NameString,
      Type: TableOptimizerType,
    }),
);

export type DeleteTableOptimizerRequest =
  typeof DeleteTableOptimizerRequest.Type;

export const GetTableOptimizerRequest = DeleteTableOptimizerRequest;

export type GetTableOptimizerRequest = typeof GetTableOptimizerRequest.Type;

export const ListTableOptimizerRunsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CatalogId: CatalogIdString,
      DatabaseName: NameString,
      TableName: NameString,
      Type: TableOptimizerType,
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
        ),
      ),
      NextToken: Schema_optionalKey(Schema_String),
    }),
);

export type ListTableOptimizerRunsRequest =
  typeof ListTableOptimizerRunsRequest.Type;

export const GetWorkflowRunPropertiesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RunProperties: Schema_optionalKey(WorkflowRunProperties),
    }),
  );

export type GetWorkflowRunPropertiesResponse =
  typeof GetWorkflowRunPropertiesResponse.Type;

export const PutWorkflowRunPropertiesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: NameString,
      RunId: IdString,
      RunProperties: WorkflowRunProperties,
    }),
);

export type PutWorkflowRunPropertiesRequest =
  typeof PutWorkflowRunPropertiesRequest.Type;

export const StartWorkflowRunRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: NameString,
    RunProperties: Schema_optionalKey(WorkflowRunProperties),
  }),
);

export type StartWorkflowRunRequest = typeof StartWorkflowRunRequest.Type;

export const UpdateWorkflowRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: NameString,
    Description: Schema_optionalKey(WorkflowDescriptionString),
    DefaultRunProperties: Schema_optionalKey(WorkflowRunProperties),
    MaxConcurrentRuns: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }),
);

export type UpdateWorkflowRequest = typeof UpdateWorkflowRequest.Type;

export const DeleteAssetTypeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Identifier: AssetTypeId,
  }),
);

export type DeleteAssetTypeRequest = typeof DeleteAssetTypeRequest.Type;

export const GetAssetTypeRequest = DeleteAssetTypeRequest;

export type GetAssetTypeRequest = typeof GetAssetTypeRequest.Type;

export const DeleteAttachmentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AssetIdentifier: AssetId,
    IterableFormName: Schema_optionalKey(IterableFormName),
    ItemIdentifier: Schema_optionalKey(ItemIdentifier),
    AttachmentName: AttachmentName,
  }),
);

export type DeleteAttachmentRequest = typeof DeleteAttachmentRequest.Type;

export const DeleteColumnStatisticsForPartitionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CatalogId: Schema_optionalKey(CatalogIdString),
      DatabaseName: NameString,
      TableName: NameString,
      PartitionValues: Schema_Array(ValueString),
      ColumnName: NameString,
    }),
  );

export type DeleteColumnStatisticsForPartitionRequest =
  typeof DeleteColumnStatisticsForPartitionRequest.Type;

export const DeletePartitionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CatalogId: Schema_optionalKey(CatalogIdString),
    DatabaseName: NameString,
    TableName: NameString,
    PartitionValues: Schema_Array(ValueString),
  }),
);

export type DeletePartitionRequest = typeof DeletePartitionRequest.Type;

export const GetColumnStatisticsForPartitionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CatalogId: Schema_optionalKey(CatalogIdString),
      DatabaseName: NameString,
      TableName: NameString,
      PartitionValues: Schema_Array(ValueString),
      ColumnNames: Schema_Array(NameString).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100),
      ),
    }),
  );

export type GetColumnStatisticsForPartitionRequest =
  typeof GetColumnStatisticsForPartitionRequest.Type;

export const DeleteFormTypeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Identifier: FormTypeId,
  }),
);

export type DeleteFormTypeRequest = typeof DeleteFormTypeRequest.Type;

export const GetFormTypeRequest = DeleteFormTypeRequest;

export type GetFormTypeRequest = typeof GetFormTypeRequest.Type;

export const PutAttachmentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AssetIdentifier: AssetId,
    IterableFormName: Schema_optionalKey(IterableFormName),
    ItemIdentifier: Schema_optionalKey(ItemIdentifier),
    AttachmentName: AttachmentName,
    Content: Schema_String,
    FormTypeId: FormTypeId,
    ClientToken: Schema_optionalKey(HashString),
  }),
);

export type PutAttachmentRequest = typeof PutAttachmentRequest.Type;

export const PutAttachmentResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AssetIdentifier: Schema_optionalKey(AssetId),
    IterableFormName: Schema_optionalKey(IterableFormName),
    ItemIdentifier: Schema_optionalKey(ItemIdentifier),
    AttachmentName: Schema_optionalKey(AttachmentName),
    FormTypeId: Schema_optionalKey(FormTypeId),
  }),
);

export type PutAttachmentResponse = typeof PutAttachmentResponse.Type;

export const DeleteRegistryResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RegistryName: Schema_optionalKey(SchemaRegistryNameString),
    RegistryArn: Schema_optionalKey(GlueResourceArn),
    Status: Schema_optionalKey(RegistryStatus),
  }),
);

export type DeleteRegistryResponse = typeof DeleteRegistryResponse.Type;

export const GetRegistryResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RegistryName: Schema_optionalKey(SchemaRegistryNameString),
    RegistryArn: Schema_optionalKey(GlueResourceArn),
    Description: Schema_optionalKey(DescriptionString),
    Status: Schema_optionalKey(RegistryStatus),
    CreatedTime: Schema_optionalKey(Schema_String),
    UpdatedTime: Schema_optionalKey(Schema_String),
  }),
);

export type GetRegistryResponse = typeof GetRegistryResponse.Type;

export const GetEntityRecordsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Records: Schema_optionalKey(
      Schema_Array(
        Schema_Json.annotate({ expected: "JSON value", format: "password" }),
      ).annotate({ format: "password" }),
    ),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type GetEntityRecordsResponse = typeof GetEntityRecordsResponse.Type;

export const ListConnectionTypesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListConnectionTypesRequest = typeof ListConnectionTypesRequest.Type;

export const DescribeEntityRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ConnectionName: NameString,
    CatalogId: Schema_optionalKey(CatalogIdString),
    EntityName: Schema_String,
    NextToken: Schema_optionalKey(NextToken),
    DataStoreApiVersion: Schema_optionalKey(ApiVersion),
  }),
);

export type DescribeEntityRequest = typeof DescribeEntityRequest.Type;

export const ListEntitiesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ConnectionName: Schema_optionalKey(NameString),
    CatalogId: Schema_optionalKey(CatalogIdString),
    ParentEntityName: Schema_optionalKey(Schema_String),
    NextToken: Schema_optionalKey(NextToken),
    DataStoreApiVersion: Schema_optionalKey(ApiVersion),
  }),
);

export type ListEntitiesRequest = typeof ListEntitiesRequest.Type;

export const GetConnectionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CatalogId: Schema_optionalKey(CatalogIdString),
    Name: NameString,
    HidePassword: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    ApplyOverrideForComputeEnvironment: Schema_optionalKey(ComputeEnvironment),
  }),
);

export type GetConnectionRequest = typeof GetConnectionRequest.Type;

export const GetDashboardUrlRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceId: NameString,
    ResourceType: GlueResourceType,
    RequestOrigin: Schema_optionalKey(OrchestrationNameString),
  }),
);

export type GetDashboardUrlRequest = typeof GetDashboardUrlRequest.Type;

export const GetDashboardUrlResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Url: SensitiveUrl,
  }),
);

export type GetDashboardUrlResponse = typeof GetDashboardUrlResponse.Type;

export const GetDataQualityModelResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Status: Schema_optionalKey(DataQualityModelStatus),
      StartedOn: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CompletedOn: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      FailureReason: Schema_optionalKey(HashString),
    }),
);

export type GetDataQualityModelResponse =
  typeof GetDataQualityModelResponse.Type;

export const GetDatabasesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CatalogId: Schema_optionalKey(CatalogIdString),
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
    ResourceShareType: Schema_optionalKey(ResourceShareType),
    AttributesToGet: Schema_optionalKey(Schema_Array(DatabaseAttributes)),
  }),
);

export type GetDatabasesRequest = typeof GetDatabasesRequest.Type;

export const GetFormTypeResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(FormTypeId),
    Name: Schema_optionalKey(FormTypeName),
    Schema: Schema_optionalKey(FormTypeSchema),
  }),
);

export type GetFormTypeResponse = typeof GetFormTypeResponse.Type;

export const PutFormTypeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: FormTypeName,
    Schema: FormTypeSchema,
    ClientToken: Schema_optionalKey(HashString),
  }),
);

export type PutFormTypeRequest = typeof PutFormTypeRequest.Type;

export const PutFormTypeResponse = GetFormTypeResponse;

export type PutFormTypeResponse = typeof PutFormTypeResponse.Type;

export const GetJobBookmarkResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    JobBookmarkEntry: Schema_optionalKey(JobBookmarkEntry),
  }),
);

export type GetJobBookmarkResponse = typeof GetJobBookmarkResponse.Type;

export const ResetJobBookmarkResponse = GetJobBookmarkResponse;

export type ResetJobBookmarkResponse = typeof ResetJobBookmarkResponse.Type;

export const GetMappingResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Mapping: Schema_Array(MappingEntry),
  }),
);

export type GetMappingResponse = typeof GetMappingResponse.Type;

export const GetMaterializedViewRefreshTaskRunRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CatalogId: CatalogIdString,
      MaterializedViewRefreshTaskRunId: UUIDv4,
    }),
  );

export type GetMaterializedViewRefreshTaskRunRequest =
  typeof GetMaterializedViewRefreshTaskRunRequest.Type;

export const StartMaterializedViewRefreshTaskRunResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MaterializedViewRefreshTaskRunId: Schema_optionalKey(UUIDv4),
    }),
  );

export type StartMaterializedViewRefreshTaskRunResponse =
  typeof StartMaterializedViewRefreshTaskRunResponse.Type;

export const GetResourcePolicyResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PolicyInJson: Schema_optionalKey(PolicyJsonString),
    PolicyHash: Schema_optionalKey(HashString),
    CreateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    UpdateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type GetResourcePolicyResponse = typeof GetResourcePolicyResponse.Type;

export const GetSchemaVersionsDiffResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Diff: Schema_optionalKey(SchemaDefinitionDiff),
    }),
);

export type GetSchemaVersionsDiffResponse =
  typeof GetSchemaVersionsDiffResponse.Type;

export const GetSystemLogsForJobRunResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SystemLogsUrl: Schema_optionalKey(Url),
    }),
);

export type GetSystemLogsForJobRunResponse =
  typeof GetSystemLogsForJobRunResponse.Type;

export const GetSystemLogsForSessionResponse = GetSystemLogsForJobRunResponse;

export type GetSystemLogsForSessionResponse =
  typeof GetSystemLogsForSessionResponse.Type;

export const GetUserDefinedFunctionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CatalogId: Schema_optionalKey(CatalogIdString),
      DatabaseName: Schema_optionalKey(NameString),
      Pattern: NameString,
      FunctionType: Schema_optionalKey(FunctionType),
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

export type GetUserDefinedFunctionsRequest =
  typeof GetUserDefinedFunctionsRequest.Type;

export const ListDataQualityStatisticAnnotationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      StatisticId: Schema_optionalKey(HashString),
      ProfileId: Schema_optionalKey(HashString),
      TimestampFilter: Schema_optionalKey(TimestampFilter),
      MaxResults: Schema_optionalKey(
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
      NextToken: Schema_optionalKey(Schema_String),
    }),
  );

export type ListDataQualityStatisticAnnotationsRequest =
  typeof ListDataQualityStatisticAnnotationsRequest.Type;

export const ListDataQualityStatisticsRequest =
  ListDataQualityStatisticAnnotationsRequest;

export type ListDataQualityStatisticsRequest =
  typeof ListDataQualityStatisticsRequest.Type;

export const ListIterableFormsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Items: Schema_optionalKey(Schema_Array(IterableFormListItem)),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type ListIterableFormsResponse = typeof ListIterableFormsResponse.Type;

export const ListStatementsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SessionId: NameString,
    RequestOrigin: Schema_optionalKey(OrchestrationNameString),
    NextToken: Schema_optionalKey(OrchestrationToken),
  }),
);

export type ListStatementsRequest = typeof ListStatementsRequest.Type;

export const ListUsageProfilesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(OrchestrationToken),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(200).annotate({
          expected: "a value less than or equal to 200",
        }),
      ),
    ),
  }),
);

export type ListUsageProfilesRequest = typeof ListUsageProfilesRequest.Type;

export const PutDataQualityProfileAnnotationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ProfileId: HashString,
      InclusionAnnotation: InclusionAnnotationValue,
    }),
  );

export type PutDataQualityProfileAnnotationRequest =
  typeof PutDataQualityProfileAnnotationRequest.Type;

export const PutResourcePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PolicyInJson: PolicyJsonString,
    ResourceArn: Schema_optionalKey(GlueResourceArn),
    PolicyHashCondition: Schema_optionalKey(HashString),
    PolicyExistsCondition: Schema_optionalKey(ExistCondition),
    EnableHybrid: Schema_optionalKey(EnableHybridValues),
  }),
);

export type PutResourcePolicyRequest = typeof PutResourcePolicyRequest.Type;

export const PutSchemaVersionMetadataResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SchemaArn: Schema_optionalKey(GlueResourceArn),
      SchemaName: Schema_optionalKey(SchemaRegistryNameString),
      RegistryName: Schema_optionalKey(SchemaRegistryNameString),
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
      SchemaVersionId: Schema_optionalKey(SchemaVersionIdString),
      MetadataKey: Schema_optionalKey(MetadataKeyString),
      MetadataValue: Schema_optionalKey(MetadataValueString),
    }),
  );

export type PutSchemaVersionMetadataResponse =
  typeof PutSchemaVersionMetadataResponse.Type;

export const RemoveSchemaVersionMetadataResponse =
  PutSchemaVersionMetadataResponse;

export type RemoveSchemaVersionMetadataResponse =
  typeof RemoveSchemaVersionMetadataResponse.Type;

export const RunStatementRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SessionId: NameString,
    Code: OrchestrationStatementCodeString,
    RequestOrigin: Schema_optionalKey(OrchestrationNameString),
  }),
);

export type RunStatementRequest = typeof RunStatementRequest.Type;

export const SessionBusyException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(OrchestrationMessageString),
  }),
);

export type SessionBusyException = typeof SessionBusyException.Type;

export const StartBlueprintRunRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BlueprintName: OrchestrationNameString,
    Parameters: Schema_optionalKey(BlueprintParameters),
    RoleArn: OrchestrationIAMRoleArn,
  }),
);

export type StartBlueprintRunRequest = typeof StartBlueprintRunRequest.Type;

export const StartJobRunRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    JobName: NameString,
    JobRunQueuingEnabled: Schema_optionalKey(Schema_Boolean),
    JobRunId: Schema_optionalKey(IdString),
    Arguments: Schema_optionalKey(GenericMap),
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
    SecurityConfiguration: Schema_optionalKey(NameString),
    NotificationProperty: Schema_optionalKey(NotificationProperty),
    WorkerType: Schema_optionalKey(WorkerType),
    NumberOfWorkers: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    ExecutionClass: Schema_optionalKey(ExecutionClass),
    ExecutionRoleSessionPolicy: Schema_optionalKey(
      OrchestrationPolicyJsonString,
    ),
  }),
);

export type StartJobRunRequest = typeof StartJobRunRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: GlueResourceArn,
    TagsToRemove: Schema_Array(TagKey).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(50),
    ),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateDevEndpointRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EndpointName: Schema_String,
    PublicKey: Schema_optionalKey(Schema_String),
    AddPublicKeys: Schema_optionalKey(
      Schema_Array(Schema_String).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(5),
      ),
    ),
    DeletePublicKeys: Schema_optionalKey(
      Schema_Array(Schema_String).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(5),
      ),
    ),
    CustomLibraries: Schema_optionalKey(DevEndpointCustomLibraries),
    UpdateEtlLibraries: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    DeleteArguments: Schema_optionalKey(Schema_Array(Schema_String)),
    AddArguments: Schema_optionalKey(MapValue),
  }),
);

export type UpdateDevEndpointRequest = typeof UpdateDevEndpointRequest.Type;

export const UpdateJobFromSourceControlRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      JobName: Schema_optionalKey(NameString),
      Provider: Schema_optionalKey(SourceControlProvider),
      RepositoryName: Schema_optionalKey(NameString),
      RepositoryOwner: Schema_optionalKey(NameString),
      BranchName: Schema_optionalKey(NameString),
      Folder: Schema_optionalKey(NameString),
      CommitId: Schema_optionalKey(CommitIdString),
      AuthStrategy: Schema_optionalKey(SourceControlAuthStrategy),
      AuthToken: Schema_optionalKey(AuthTokenString),
    }),
  );

export type UpdateJobFromSourceControlRequest =
  typeof UpdateJobFromSourceControlRequest.Type;

export const UpdateSourceControlFromJobRequest =
  UpdateJobFromSourceControlRequest;

export type UpdateSourceControlFromJobRequest =
  typeof UpdateSourceControlFromJobRequest.Type;

export const BatchGetCustomEntityTypesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CustomEntityTypes: Schema_optionalKey(Schema_Array(CustomEntityType)),
      CustomEntityTypesNotFound: Schema_optionalKey(
        Schema_Array(NameString).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(50),
        ),
      ),
    }),
  );

export type BatchGetCustomEntityTypesResponse =
  typeof BatchGetCustomEntityTypesResponse.Type;

export const ListCustomEntityTypesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CustomEntityTypes: Schema_optionalKey(Schema_Array(CustomEntityType)),
      NextToken: Schema_optionalKey(Schema_String),
    }),
);

export type ListCustomEntityTypesResponse =
  typeof ListCustomEntityTypesResponse.Type;

export const GetDataQualityRulesetResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: Schema_optionalKey(NameString),
      Description: Schema_optionalKey(DescriptionString),
      Ruleset: Schema_optionalKey(DataQualityRulesetString),
      TargetTable: Schema_optionalKey(DataQualityTargetTable),
      CreatedOn: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedOn: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      RecommendationRunId: Schema_optionalKey(HashString),
      DataQualitySecurityConfiguration: Schema_optionalKey(NameString),
    }),
);

export type GetDataQualityRulesetResponse =
  typeof GetDataQualityRulesetResponse.Type;

export const CreatePartitionIndexRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CatalogId: Schema_optionalKey(CatalogIdString),
      DatabaseName: NameString,
      TableName: NameString,
      PartitionIndex: PartitionIndex,
    }),
);

export type CreatePartitionIndexRequest =
  typeof CreatePartitionIndexRequest.Type;

export const GetCatalogImportStatusResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ImportStatus: Schema_optionalKey(CatalogImportStatus),
    }),
);

export type GetCatalogImportStatusResponse =
  typeof GetCatalogImportStatusResponse.Type;

export const GetCrawlerMetricsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CrawlerMetricsList: Schema_optionalKey(Schema_Array(CrawlerMetrics)),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type GetCrawlerMetricsResponse = typeof GetCrawlerMetricsResponse.Type;

export const BatchPutDataQualityStatisticAnnotationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      FailedInclusionAnnotations: Schema_optionalKey(
        Schema_Array(AnnotationError),
      ),
    }),
  );

export type BatchPutDataQualityStatisticAnnotationResponse =
  typeof BatchPutDataQualityStatisticAnnotationResponse.Type;

export const ListUsageProfilesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Profiles: Schema_optionalKey(Schema_Array(UsageProfileDefinition)),
    NextToken: Schema_optionalKey(OrchestrationToken),
  }),
);

export type ListUsageProfilesResponse = typeof ListUsageProfilesResponse.Type;

export const BatchGetDevEndpointsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DevEndpoints: Schema_optionalKey(Schema_Array(DevEndpoint)),
      DevEndpointsNotFound: Schema_optionalKey(
        Schema_Array(Schema_String).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(25),
        ),
      ),
    }),
);

export type BatchGetDevEndpointsResponse =
  typeof BatchGetDevEndpointsResponse.Type;

export const GetDevEndpointResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DevEndpoint: Schema_optionalKey(DevEndpoint),
  }),
);

export type GetDevEndpointResponse = typeof GetDevEndpointResponse.Type;

export const GetDevEndpointsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DevEndpoints: Schema_optionalKey(Schema_Array(DevEndpoint)),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type GetDevEndpointsResponse = typeof GetDevEndpointsResponse.Type;

export const ListGlossariesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Items: Schema_optionalKey(Schema_Array(GlossaryItem)),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type ListGlossariesResponse = typeof ListGlossariesResponse.Type;

export const ListGlossaryTermsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Items: Schema_optionalKey(Schema_Array(GlossaryTermItem)),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type ListGlossaryTermsResponse = typeof ListGlossaryTermsResponse.Type;

export const DescribeIntegrationsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      IntegrationIdentifier: Schema_optionalKey(String128),
      Marker: Schema_optionalKey(String128),
      MaxRecords: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      Filters: Schema_optionalKey(Schema_Array(IntegrationFilter)),
    }),
);

export type DescribeIntegrationsRequest =
  typeof DescribeIntegrationsRequest.Type;

export const ListIntegrationResourcePropertiesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Marker: Schema_optionalKey(String4096),
      Filters: Schema_optionalKey(
        Schema_Array(IntegrationResourcePropertyFilter),
      ),
      MaxRecords: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
    }),
  );

export type ListIntegrationResourcePropertiesRequest =
  typeof ListIntegrationResourcePropertiesRequest.Type;

export const ListIntegrationTablePropertiesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Marker: Schema_optionalKey(String4096),
      Filters: Schema_optionalKey(
        Schema_Array(IntegrationTablePropertiesFilter),
      ),
      MaxRecords: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
    }),
  );

export type ListIntegrationTablePropertiesRequest =
  typeof ListIntegrationTablePropertiesRequest.Type;

export const CreateIntegrationResourcePropertyResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ResourceArn: String512,
      ResourcePropertyArn: Schema_optionalKey(String512),
      SourceProcessingProperties: Schema_optionalKey(
        SourceProcessingProperties,
      ),
      TargetProcessingProperties: Schema_optionalKey(
        TargetProcessingProperties,
      ),
    }),
  );

export type CreateIntegrationResourcePropertyResponse =
  typeof CreateIntegrationResourcePropertyResponse.Type;

export const GetIntegrationResourcePropertyResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ResourceArn: Schema_optionalKey(String512),
      ResourcePropertyArn: Schema_optionalKey(String512),
      SourceProcessingProperties: Schema_optionalKey(
        SourceProcessingProperties,
      ),
      TargetProcessingProperties: Schema_optionalKey(
        TargetProcessingProperties,
      ),
    }),
  );

export type GetIntegrationResourcePropertyResponse =
  typeof GetIntegrationResourcePropertyResponse.Type;

export const UpdateIntegrationResourcePropertyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ResourceArn: String512,
      SourceProcessingProperties: Schema_optionalKey(
        SourceProcessingProperties,
      ),
      TargetProcessingProperties: Schema_optionalKey(
        TargetProcessingProperties,
      ),
    }),
  );

export type UpdateIntegrationResourcePropertyRequest =
  typeof UpdateIntegrationResourcePropertyRequest.Type;

export const UpdateIntegrationResourcePropertyResponse =
  GetIntegrationResourcePropertyResponse;

export type UpdateIntegrationResourcePropertyResponse =
  typeof UpdateIntegrationResourcePropertyResponse.Type;

export const DeleteRegistryInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RegistryId: RegistryId,
  }),
);

export type DeleteRegistryInput = typeof DeleteRegistryInput.Type;

export const GetRegistryInput = DeleteRegistryInput;

export type GetRegistryInput = typeof GetRegistryInput.Type;

export const ListSchemasInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RegistryId: Schema_optionalKey(RegistryId),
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
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type ListSchemasInput = typeof ListSchemasInput.Type;

export const UpdateRegistryInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RegistryId: RegistryId,
    Description: DescriptionString,
  }),
);

export type UpdateRegistryInput = typeof UpdateRegistryInput.Type;

export const DeleteSchemaInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SchemaId: SchemaId,
  }),
);

export type DeleteSchemaInput = typeof DeleteSchemaInput.Type;

export const DeleteSchemaVersionsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SchemaId: SchemaId,
    Versions: VersionsString,
  }),
);

export type DeleteSchemaVersionsInput = typeof DeleteSchemaVersionsInput.Type;

export const GetSchemaInput = DeleteSchemaInput;

export type GetSchemaInput = typeof GetSchemaInput.Type;

export const GetSchemaByDefinitionInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SchemaId: SchemaId,
    SchemaDefinition: SchemaDefinitionString,
  }),
);

export type GetSchemaByDefinitionInput = typeof GetSchemaByDefinitionInput.Type;

export const GetSchemaVersionInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SchemaId: Schema_optionalKey(SchemaId),
    SchemaVersionId: Schema_optionalKey(SchemaVersionIdString),
    SchemaVersionNumber: Schema_optionalKey(SchemaVersionNumber),
  }),
);

export type GetSchemaVersionInput = typeof GetSchemaVersionInput.Type;

export const GetSchemaVersionsDiffInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SchemaId: SchemaId,
    FirstSchemaVersionNumber: SchemaVersionNumber,
    SecondSchemaVersionNumber: SchemaVersionNumber,
    SchemaDiffType: SchemaDiffType,
  }),
);

export type GetSchemaVersionsDiffInput = typeof GetSchemaVersionsDiffInput.Type;

export const ListSchemaVersionsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SchemaId: SchemaId,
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
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type ListSchemaVersionsInput = typeof ListSchemaVersionsInput.Type;

export const RegisterSchemaVersionInput = GetSchemaByDefinitionInput;

export type RegisterSchemaVersionInput = typeof RegisterSchemaVersionInput.Type;

export const UpdateSchemaInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SchemaId: SchemaId,
    SchemaVersionNumber: Schema_optionalKey(SchemaVersionNumber),
    Compatibility: Schema_optionalKey(Compatibility),
    Description: Schema_optionalKey(DescriptionString),
  }),
);

export type UpdateSchemaInput = typeof UpdateSchemaInput.Type;

export const ListSchemasResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Schemas: Schema_optionalKey(Schema_Array(SchemaListItem)),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type ListSchemasResponse = typeof ListSchemasResponse.Type;

export const ListSchemaVersionsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Schemas: Schema_optionalKey(Schema_Array(SchemaVersionListItem)),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type ListSchemaVersionsResponse = typeof ListSchemaVersionsResponse.Type;

export const SearchAssetsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Items: Schema_optionalKey(Schema_Array(SearchResultItem)),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type SearchAssetsOutput = typeof SearchAssetsOutput.Type;

export const BatchDeletePartitionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CatalogId: Schema_optionalKey(CatalogIdString),
      DatabaseName: NameString,
      TableName: NameString,
      PartitionsToDelete: Schema_Array(PartitionValueList).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(25),
      ),
    }),
);

export type BatchDeletePartitionRequest =
  typeof BatchDeletePartitionRequest.Type;

export const ListRegistriesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Registries: Schema_optionalKey(Schema_Array(RegistryListItem)),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type ListRegistriesResponse = typeof ListRegistriesResponse.Type;

export const ListAssetTypesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Items: Schema_optionalKey(Schema_Array(AssetTypeItem)),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type ListAssetTypesResponse = typeof ListAssetTypesResponse.Type;

export const ListFormTypesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Items: Schema_Array(FormTypeItem),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type ListFormTypesResponse = typeof ListFormTypesResponse.Type;

export const GetResourcePoliciesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      GetResourcePoliciesResponseList: Schema_optionalKey(
        Schema_Array(GluePolicy),
      ),
      NextToken: Schema_optionalKey(Schema_String),
    }),
);

export type GetResourcePoliciesResponse =
  typeof GetResourcePoliciesResponse.Type;

export const BatchPutDataQualityStatisticAnnotationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InclusionAnnotations: Schema_Array(DatapointInclusionAnnotation),
      ClientToken: Schema_optionalKey(HashString),
    }),
  );

export type BatchPutDataQualityStatisticAnnotationRequest =
  typeof BatchPutDataQualityStatisticAnnotationRequest.Type;

export const GetDataQualityModelResultResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CompletedOn: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Model: Schema_optionalKey(Schema_Array(StatisticModelResult)),
    }),
  );

export type GetDataQualityModelResultResponse =
  typeof GetDataQualityModelResultResponse.Type;

export const PutSchemaVersionMetadataInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SchemaId: Schema_optionalKey(SchemaId),
      SchemaVersionNumber: Schema_optionalKey(SchemaVersionNumber),
      SchemaVersionId: Schema_optionalKey(SchemaVersionIdString),
      MetadataKeyValue: MetadataKeyValuePair,
    }),
);

export type PutSchemaVersionMetadataInput =
  typeof PutSchemaVersionMetadataInput.Type;

export const QuerySchemaVersionMetadataInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SchemaId: Schema_optionalKey(SchemaId),
      SchemaVersionNumber: Schema_optionalKey(SchemaVersionNumber),
      SchemaVersionId: Schema_optionalKey(SchemaVersionIdString),
      MetadataList: Schema_optionalKey(Schema_Array(MetadataKeyValuePair)),
      MaxResults: Schema_optionalKey(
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
      NextToken: Schema_optionalKey(Schema_String),
    }),
);

export type QuerySchemaVersionMetadataInput =
  typeof QuerySchemaVersionMetadataInput.Type;

export const RemoveSchemaVersionMetadataInput = PutSchemaVersionMetadataInput;

export type RemoveSchemaVersionMetadataInput =
  typeof RemoveSchemaVersionMetadataInput.Type;

export const GetPartitionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CatalogId: Schema_optionalKey(CatalogIdString),
    DatabaseName: NameString,
    TableName: NameString,
    PartitionValues: Schema_Array(ValueString),
    AuditContext: Schema_optionalKey(AuditContext),
  }),
);

export type GetPartitionRequest = typeof GetPartitionRequest.Type;

export const GetPartitionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CatalogId: Schema_optionalKey(CatalogIdString),
    DatabaseName: NameString,
    TableName: NameString,
    Expression: Schema_optionalKey(PredicateString),
    NextToken: Schema_optionalKey(Schema_String),
    Segment: Schema_optionalKey(Segment),
    MaxResults: Schema_optionalKey(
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
    ExcludeColumnSchema: Schema_optionalKey(Schema_Boolean),
    TransactionId: Schema_optionalKey(TransactionIdString),
    QueryAsOfTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    AuditContext: Schema_optionalKey(AuditContext),
  }),
);

export type GetPartitionsRequest = typeof GetPartitionsRequest.Type;

export const GetTableRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CatalogId: Schema_optionalKey(CatalogIdString),
    DatabaseName: NameString,
    Name: NameString,
    TransactionId: Schema_optionalKey(TransactionIdString),
    QueryAsOfTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    AuditContext: Schema_optionalKey(AuditContext),
    IncludeStatusDetails: Schema_optionalKey(Schema_Boolean),
    AttributesToGet: Schema_optionalKey(Schema_Array(TableAttributes)),
  }),
);

export type GetTableRequest = typeof GetTableRequest.Type;

export const GetTableVersionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CatalogId: Schema_optionalKey(CatalogIdString),
    DatabaseName: NameString,
    TableName: NameString,
    VersionId: Schema_optionalKey(VersionString),
    AuditContext: Schema_optionalKey(AuditContext),
  }),
);

export type GetTableVersionRequest = typeof GetTableVersionRequest.Type;

export const GetTableVersionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CatalogId: Schema_optionalKey(CatalogIdString),
    DatabaseName: NameString,
    TableName: NameString,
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
    AuditContext: Schema_optionalKey(AuditContext),
  }),
);

export type GetTableVersionsRequest = typeof GetTableVersionsRequest.Type;

export const GetTablesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CatalogId: Schema_optionalKey(CatalogIdString),
    DatabaseName: NameString,
    Expression: Schema_optionalKey(FilterString),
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
    TransactionId: Schema_optionalKey(TransactionIdString),
    QueryAsOfTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    AuditContext: Schema_optionalKey(AuditContext),
    ResourceShareType: Schema_optionalKey(TableResourceShareType),
    IncludeStatusDetails: Schema_optionalKey(Schema_Boolean),
    AttributesToGet: Schema_optionalKey(Schema_Array(TableAttributes)),
  }),
);

export type GetTablesRequest = typeof GetTablesRequest.Type;

export const BatchGetTableOptimizerRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Entries: Schema_Array(BatchGetTableOptimizerEntry),
    }),
);

export type BatchGetTableOptimizerRequest =
  typeof BatchGetTableOptimizerRequest.Type;

export const CreateBlueprintRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: OrchestrationNameString,
    Description: Schema_optionalKey(Generic512CharString),
    BlueprintLocation: OrchestrationS3Location,
    Tags: Schema_optionalKey(TagsMap),
  }),
);

export type CreateBlueprintRequest = typeof CreateBlueprintRequest.Type;

export const CreateColumnStatisticsTaskSettingsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DatabaseName: NameString,
      TableName: NameString,
      Role: NameString,
      Schedule: Schema_optionalKey(Schema_String),
      ColumnNameList: Schema_optionalKey(Schema_Array(NameString)),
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
      CatalogID: Schema_optionalKey(CatalogIdString),
      SecurityConfiguration: Schema_optionalKey(NameString),
      Tags: Schema_optionalKey(TagsMap),
    }),
  );

export type CreateColumnStatisticsTaskSettingsRequest =
  typeof CreateColumnStatisticsTaskSettingsRequest.Type;

export const CreateCustomEntityTypeRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: NameString,
      RegexString: NameString,
      ContextWords: Schema_optionalKey(
        Schema_Array(NameString).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(20),
        ),
      ),
      Tags: Schema_optionalKey(TagsMap),
    }),
);

export type CreateCustomEntityTypeRequest =
  typeof CreateCustomEntityTypeRequest.Type;

export const CreateDataQualityRulesetRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: NameString,
      Description: Schema_optionalKey(DescriptionString),
      Ruleset: DataQualityRulesetString,
      Tags: Schema_optionalKey(TagsMap),
      TargetTable: Schema_optionalKey(DataQualityTargetTable),
      DataQualitySecurityConfiguration: Schema_optionalKey(NameString),
      ClientToken: Schema_optionalKey(HashString),
    }),
);

export type CreateDataQualityRulesetRequest =
  typeof CreateDataQualityRulesetRequest.Type;

export const CreateDevEndpointRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EndpointName: Schema_String,
    RoleArn: RoleArn,
    SecurityGroupIds: Schema_optionalKey(Schema_Array(Schema_String)),
    SubnetId: Schema_optionalKey(Schema_String),
    PublicKey: Schema_optionalKey(Schema_String),
    PublicKeys: Schema_optionalKey(
      Schema_Array(Schema_String).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(5),
      ),
    ),
    NumberOfNodes: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    WorkerType: Schema_optionalKey(WorkerType),
    GlueVersion: Schema_optionalKey(GlueVersionString),
    NumberOfWorkers: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    ExtraPythonLibsS3Path: Schema_optionalKey(Schema_String),
    ExtraJarsS3Path: Schema_optionalKey(Schema_String),
    SecurityConfiguration: Schema_optionalKey(NameString),
    Tags: Schema_optionalKey(TagsMap),
    Arguments: Schema_optionalKey(MapValue),
  }),
);

export type CreateDevEndpointRequest = typeof CreateDevEndpointRequest.Type;

export const CreateRegistryInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RegistryName: SchemaRegistryNameString,
    Description: Schema_optionalKey(DescriptionString),
    Tags: Schema_optionalKey(TagsMap),
  }),
);

export type CreateRegistryInput = typeof CreateRegistryInput.Type;

export const CreateRegistryResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RegistryArn: Schema_optionalKey(GlueResourceArn),
    RegistryName: Schema_optionalKey(SchemaRegistryNameString),
    Description: Schema_optionalKey(DescriptionString),
    Tags: Schema_optionalKey(TagsMap),
  }),
);

export type CreateRegistryResponse = typeof CreateRegistryResponse.Type;

export const CreateSchemaInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RegistryId: Schema_optionalKey(RegistryId),
    SchemaName: SchemaRegistryNameString,
    DataFormat: DataFormat,
    Compatibility: Schema_optionalKey(Compatibility),
    Description: Schema_optionalKey(DescriptionString),
    Tags: Schema_optionalKey(TagsMap),
    SchemaDefinition: Schema_optionalKey(SchemaDefinitionString),
  }),
);

export type CreateSchemaInput = typeof CreateSchemaInput.Type;

export const CreateSchemaResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RegistryName: Schema_optionalKey(SchemaRegistryNameString),
    RegistryArn: Schema_optionalKey(GlueResourceArn),
    SchemaName: Schema_optionalKey(SchemaRegistryNameString),
    SchemaArn: Schema_optionalKey(GlueResourceArn),
    Description: Schema_optionalKey(DescriptionString),
    DataFormat: Schema_optionalKey(DataFormat),
    Compatibility: Schema_optionalKey(Compatibility),
    SchemaCheckpoint: Schema_optionalKey(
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
    LatestSchemaVersion: Schema_optionalKey(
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
    NextSchemaVersion: Schema_optionalKey(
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
    SchemaStatus: Schema_optionalKey(SchemaStatus),
    Tags: Schema_optionalKey(TagsMap),
    SchemaVersionId: Schema_optionalKey(SchemaVersionIdString),
    SchemaVersionStatus: Schema_optionalKey(SchemaVersionStatus),
  }),
);

export type CreateSchemaResponse = typeof CreateSchemaResponse.Type;

export const CreateWorkflowRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: NameString,
    Description: Schema_optionalKey(WorkflowDescriptionString),
    DefaultRunProperties: Schema_optionalKey(WorkflowRunProperties),
    Tags: Schema_optionalKey(TagsMap),
    MaxConcurrentRuns: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }),
);

export type CreateWorkflowRequest = typeof CreateWorkflowRequest.Type;

export const GetTagsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Tags: Schema_optionalKey(TagsMap),
  }),
);

export type GetTagsResponse = typeof GetTagsResponse.Type;

export const ListBlueprintsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(Schema_String),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(25).annotate({
          expected: "a value less than or equal to 25",
        }),
      ),
    ),
    Tags: Schema_optionalKey(TagsMap),
  }),
);

export type ListBlueprintsRequest = typeof ListBlueprintsRequest.Type;

export const ListCrawlersRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MaxResults: Schema_optionalKey(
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
    NextToken: Schema_optionalKey(Schema_String),
    Tags: Schema_optionalKey(TagsMap),
  }),
);

export type ListCrawlersRequest = typeof ListCrawlersRequest.Type;

export const ListCustomEntityTypesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NextToken: Schema_optionalKey(Schema_String),
      MaxResults: Schema_optionalKey(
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
      Tags: Schema_optionalKey(TagsMap),
    }),
);

export type ListCustomEntityTypesRequest =
  typeof ListCustomEntityTypesRequest.Type;

export const ListDevEndpointsRequest = ListCustomEntityTypesRequest;

export type ListDevEndpointsRequest = typeof ListDevEndpointsRequest.Type;

export const ListJobsRequest = ListCustomEntityTypesRequest;

export type ListJobsRequest = typeof ListJobsRequest.Type;

export const ListSessionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(OrchestrationToken),
    MaxResults: Schema_optionalKey(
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
    Tags: Schema_optionalKey(TagsMap),
    RequestOrigin: Schema_optionalKey(OrchestrationNameString),
  }),
);

export type ListSessionsRequest = typeof ListSessionsRequest.Type;

export const ListTriggersRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(Schema_String),
    DependentJobName: Schema_optionalKey(NameString),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(200).annotate({
          expected: "a value less than or equal to 200",
        }),
      ),
    ),
    Tags: Schema_optionalKey(TagsMap),
  }),
);

export type ListTriggersRequest = typeof ListTriggersRequest.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: GlueResourceArn,
    TagsToAdd: TagsMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateIntegrationResourcePropertyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ResourceArn: String512,
      SourceProcessingProperties: Schema_optionalKey(
        SourceProcessingProperties,
      ),
      TargetProcessingProperties: Schema_optionalKey(
        TargetProcessingProperties,
      ),
      Tags: Schema_optionalKey(Schema_Array(Tag)),
    }),
  );

export type CreateIntegrationResourcePropertyRequest =
  typeof CreateIntegrationResourcePropertyRequest.Type;

export const DeleteIntegrationResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SourceArn: String512,
    TargetArn: String512,
    IntegrationName: String128,
    Description: Schema_optionalKey(IntegrationDescription),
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
    Errors: Schema_optionalKey(Schema_Array(IntegrationError)),
    DataFilter: Schema_optionalKey(String2048),
  }),
);

export type DeleteIntegrationResponse = typeof DeleteIntegrationResponse.Type;

export const CreateClassifierRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GrokClassifier: Schema_optionalKey(CreateGrokClassifierRequest),
    XMLClassifier: Schema_optionalKey(CreateXMLClassifierRequest),
    JsonClassifier: Schema_optionalKey(CreateJsonClassifierRequest),
    CsvClassifier: Schema_optionalKey(CreateCsvClassifierRequest),
  }),
);

export type CreateClassifierRequest = typeof CreateClassifierRequest.Type;

export const UpdateClassifierRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GrokClassifier: Schema_optionalKey(UpdateGrokClassifierRequest),
    XMLClassifier: Schema_optionalKey(UpdateXMLClassifierRequest),
    JsonClassifier: Schema_optionalKey(UpdateJsonClassifierRequest),
    CsvClassifier: Schema_optionalKey(UpdateCsvClassifierRequest),
  }),
);

export type UpdateClassifierRequest = typeof UpdateClassifierRequest.Type;

export const GetConnectionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CatalogId: Schema_optionalKey(CatalogIdString),
    Filter: Schema_optionalKey(GetConnectionsFilter),
    HidePassword: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    NextToken: Schema_optionalKey(Schema_String),
    MaxResults: Schema_optionalKey(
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
  }),
);

export type GetConnectionsRequest = typeof GetConnectionsRequest.Type;

export const CreateIntegrationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IntegrationName: String128,
    SourceArn: String512,
    TargetArn: String512,
    Description: Schema_optionalKey(IntegrationDescription),
    DataFilter: Schema_optionalKey(String2048),
    KmsKeyId: Schema_optionalKey(String2048),
    AdditionalEncryptionContext: Schema_optionalKey(
      IntegrationAdditionalEncryptionContextMap,
    ),
    Tags: Schema_optionalKey(Schema_Array(Tag)),
    IntegrationConfig: Schema_optionalKey(IntegrationConfig),
  }),
);

export type CreateIntegrationRequest = typeof CreateIntegrationRequest.Type;

export const CreateIntegrationResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SourceArn: String512,
    TargetArn: String512,
    IntegrationName: String128,
    Description: Schema_optionalKey(IntegrationDescription),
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
    Errors: Schema_optionalKey(Schema_Array(IntegrationError)),
    DataFilter: Schema_optionalKey(String2048),
    IntegrationConfig: Schema_optionalKey(IntegrationConfig),
  }),
);

export type CreateIntegrationResponse = typeof CreateIntegrationResponse.Type;

export const ModifyIntegrationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IntegrationIdentifier: String128,
    Description: Schema_optionalKey(IntegrationDescription),
    DataFilter: Schema_optionalKey(String2048),
    IntegrationConfig: Schema_optionalKey(IntegrationConfig),
    IntegrationName: Schema_optionalKey(String128),
  }),
);

export type ModifyIntegrationRequest = typeof ModifyIntegrationRequest.Type;

export const ModifyIntegrationResponse = CreateIntegrationResponse;

export type ModifyIntegrationResponse = typeof ModifyIntegrationResponse.Type;

export const CreateScriptRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DagNodes: Schema_optionalKey(Schema_Array(CodeGenNode)),
    DagEdges: Schema_optionalKey(Schema_Array(CodeGenEdge)),
    Language: Schema_optionalKey(Language),
  }),
);

export type CreateScriptRequest = typeof CreateScriptRequest.Type;

export const GetDataflowGraphResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DagNodes: Schema_optionalKey(Schema_Array(CodeGenNode)),
    DagEdges: Schema_optionalKey(Schema_Array(CodeGenEdge)),
  }),
);

export type GetDataflowGraphResponse = typeof GetDataflowGraphResponse.Type;

export const GetMappingRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Source: CatalogEntry,
    Sinks: Schema_optionalKey(Schema_Array(CatalogEntry)),
    Location: Schema_optionalKey(Location),
  }),
);

export type GetMappingRequest = typeof GetMappingRequest.Type;

export const GetPlanRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Mapping: Schema_Array(MappingEntry),
    Source: CatalogEntry,
    Sinks: Schema_optionalKey(Schema_Array(CatalogEntry)),
    Location: Schema_optionalKey(Location),
    Language: Schema_optionalKey(Language),
    AdditionalPlanOptionsMap: Schema_optionalKey(AdditionalPlanOptionsMap),
  }),
);

export type GetPlanRequest = typeof GetPlanRequest.Type;

export const CreateSessionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: NameString,
    Description: Schema_optionalKey(DescriptionString),
    Role: OrchestrationRoleArn,
    Command: SessionCommand,
    Timeout: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    IdleTimeout: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    DefaultArguments: Schema_optionalKey(OrchestrationArgumentsMap),
    Connections: Schema_optionalKey(ConnectionsList),
    MaxCapacity: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    NumberOfWorkers: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    WorkerType: Schema_optionalKey(WorkerType),
    SecurityConfiguration: Schema_optionalKey(NameString),
    GlueVersion: Schema_optionalKey(GlueVersionString),
    Tags: Schema_optionalKey(TagsMap),
    RequestOrigin: Schema_optionalKey(OrchestrationNameString),
    SessionType: Schema_optionalKey(SessionType),
  }),
);

export type CreateSessionRequest = typeof CreateSessionRequest.Type;

export const DeleteSchemaVersionsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SchemaVersionErrors: Schema_optionalKey(
        Schema_Array(SchemaVersionErrorItem),
      ),
    }),
);

export type DeleteSchemaVersionsResponse =
  typeof DeleteSchemaVersionsResponse.Type;

export const DescribeEntityResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Fields: Schema_optionalKey(Schema_Array(Field)),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type DescribeEntityResponse = typeof DescribeEntityResponse.Type;

export const ListEntitiesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Entities: Schema_optionalKey(Schema_Array(Entity)),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListEntitiesResponse = typeof ListEntitiesResponse.Type;

export const GetBlueprintRunResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BlueprintRun: Schema_optionalKey(BlueprintRun),
  }),
);

export type GetBlueprintRunResponse = typeof GetBlueprintRunResponse.Type;

export const GetBlueprintRunsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BlueprintRuns: Schema_optionalKey(Schema_Array(BlueprintRun)),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type GetBlueprintRunsResponse = typeof GetBlueprintRunsResponse.Type;

export const GetColumnStatisticsTaskRunResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ColumnStatisticsTaskRun: Schema_optionalKey(ColumnStatisticsTaskRun),
    }),
  );

export type GetColumnStatisticsTaskRunResponse =
  typeof GetColumnStatisticsTaskRunResponse.Type;

export const GetColumnStatisticsTaskRunsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ColumnStatisticsTaskRuns: Schema_optionalKey(
        Schema_Array(ColumnStatisticsTaskRun),
      ),
      NextToken: Schema_optionalKey(Schema_String),
    }),
  );

export type GetColumnStatisticsTaskRunsResponse =
  typeof GetColumnStatisticsTaskRunsResponse.Type;

export const GetDataCatalogExportConfigurationOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ExportSetting: Schema_optionalKey(ExportSetting),
      Status: Schema_optionalKey(ExportStatus),
      EncryptionConfiguration: Schema_optionalKey(
        ExportEncryptionConfiguration,
      ),
      S3TableBucketArn: Schema_optionalKey(Schema_String),
      CreatedAt: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      UpdatedAt: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
  );

export type GetDataCatalogExportConfigurationOutput =
  typeof GetDataCatalogExportConfigurationOutput.Type;

export const PutDataCatalogExportConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ExportSetting: ExportSetting,
      EncryptionConfiguration: Schema_optionalKey(
        ExportEncryptionConfiguration,
      ),
      ClientToken: Schema_optionalKey(HashString),
    }),
  );

export type PutDataCatalogExportConfigurationInput =
  typeof PutDataCatalogExportConfigurationInput.Type;

export const PutDataCatalogExportConfigurationOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ExportSetting: Schema_optionalKey(ExportSetting),
      EncryptionConfiguration: Schema_optionalKey(
        ExportEncryptionConfiguration,
      ),
    }),
  );

export type PutDataCatalogExportConfigurationOutput =
  typeof PutDataCatalogExportConfigurationOutput.Type;

export const GetEntityRecordsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ConnectionName: Schema_optionalKey(NameString),
    CatalogId: Schema_optionalKey(CatalogIdString),
    EntityName: Schema_String,
    NextToken: Schema_optionalKey(NextToken),
    DataStoreApiVersion: Schema_optionalKey(ApiVersion),
    ConnectionOptions: Schema_optionalKey(ConnectionOptions),
    FilterPredicate: Schema_optionalKey(FilterPredicate),
    Limit: Schema_Number.annotate({ format: "int64" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(1000).annotate({
        expected: "a value less than or equal to 1000",
      }),
    ),
    OrderBy: Schema_optionalKey(Schema_String),
    SelectedFields: Schema_optionalKey(
      Schema_Array(Schema_String).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1000),
      ),
    ),
  }),
);

export type GetEntityRecordsRequest = typeof GetEntityRecordsRequest.Type;

export const GetMLTaskRunsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TransformId: HashString,
    NextToken: Schema_optionalKey(Schema_String),
    MaxResults: Schema_optionalKey(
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
    Filter: Schema_optionalKey(TaskRunFilterCriteria),
    Sort: Schema_optionalKey(TaskRunSortCriteria),
  }),
);

export type GetMLTaskRunsRequest = typeof GetMLTaskRunsRequest.Type;

export const GetMaterializedViewRefreshTaskRunResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MaterializedViewRefreshTaskRun: Schema_optionalKey(
        MaterializedViewRefreshTaskRun,
      ),
    }),
  );

export type GetMaterializedViewRefreshTaskRunResponse =
  typeof GetMaterializedViewRefreshTaskRunResponse.Type;

export const ListMaterializedViewRefreshTaskRunsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MaterializedViewRefreshTaskRuns: Schema_optionalKey(
        Schema_Array(MaterializedViewRefreshTaskRun),
      ),
      NextToken: Schema_optionalKey(Schema_String),
    }),
  );

export type ListMaterializedViewRefreshTaskRunsResponse =
  typeof ListMaterializedViewRefreshTaskRunsResponse.Type;

export const GetSessionEndpointResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SparkConnect: SessionEndpoint,
  }),
);

export type GetSessionEndpointResponse = typeof GetSessionEndpointResponse.Type;

export const ListCrawlsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CrawlerName: NameString,
    MaxResults: Schema_optionalKey(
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
    Filters: Schema_optionalKey(Schema_Array(CrawlsFilter)),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type ListCrawlsRequest = typeof ListCrawlsRequest.Type;

export const ListCrawlsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Crawls: Schema_optionalKey(Schema_Array(CrawlerHistory)),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type ListCrawlsResponse = typeof ListCrawlsResponse.Type;

export const SearchTablesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CatalogId: Schema_optionalKey(CatalogIdString),
    NextToken: Schema_optionalKey(Schema_String),
    Filters: Schema_optionalKey(Schema_Array(PropertyPredicate)),
    SearchText: Schema_optionalKey(ValueString),
    SortCriteria: Schema_optionalKey(
      Schema_Array(SortCriterion).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(1),
      ),
    ),
    MaxResults: Schema_optionalKey(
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
    ResourceShareType: Schema_optionalKey(ResourceShareType),
    IncludeStatusDetails: Schema_optionalKey(Schema_Boolean),
  }),
);

export type SearchTablesRequest = typeof SearchTablesRequest.Type;

export const ListDataQualityRulesetsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NextToken: Schema_optionalKey(Schema_String),
      MaxResults: Schema_optionalKey(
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
      Filter: Schema_optionalKey(DataQualityRulesetFilterCriteria),
      Tags: Schema_optionalKey(TagsMap),
    }),
);

export type ListDataQualityRulesetsRequest =
  typeof ListDataQualityRulesetsRequest.Type;

export const ListDataQualityRulesetsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Rulesets: Schema_optionalKey(Schema_Array(DataQualityRulesetListDetails)),
      NextToken: Schema_optionalKey(Schema_String),
    }),
);

export type ListDataQualityRulesetsResponse =
  typeof ListDataQualityRulesetsResponse.Type;

export const GetMLTaskRunResponse = /* @__PURE__ */ initializeSchema(() =>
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
  }),
);

export type GetMLTaskRunResponse = typeof GetMLTaskRunResponse.Type;

export const GetJobRunResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    JobRun: Schema_optionalKey(JobRun),
  }),
);

export type GetJobRunResponse = typeof GetJobRunResponse.Type;

export const GetJobRunsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    JobRuns: Schema_optionalKey(Schema_Array(JobRun)),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type GetJobRunsResponse = typeof GetJobRunsResponse.Type;

export const BatchCreatePartitionResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Errors: Schema_optionalKey(Schema_Array(PartitionError)),
    }),
);

export type BatchCreatePartitionResponse =
  typeof BatchCreatePartitionResponse.Type;

export const BatchDeletePartitionResponse = BatchCreatePartitionResponse;

export type BatchDeletePartitionResponse =
  typeof BatchDeletePartitionResponse.Type;

export const BatchDeleteConnectionResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Succeeded: Schema_optionalKey(Schema_Array(NameString)),
      Errors: Schema_optionalKey(ErrorByName),
    }),
);

export type BatchDeleteConnectionResponse =
  typeof BatchDeleteConnectionResponse.Type;

export const BatchDeleteTableResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Errors: Schema_optionalKey(Schema_Array(TableError)),
  }),
);

export type BatchDeleteTableResponse = typeof BatchDeleteTableResponse.Type;

export const BatchDeleteTableVersionResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Errors: Schema_optionalKey(Schema_Array(TableVersionError)),
    }),
);

export type BatchDeleteTableVersionResponse =
  typeof BatchDeleteTableVersionResponse.Type;

export const BatchStopJobRunResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SuccessfulSubmissions: Schema_optionalKey(
      Schema_Array(BatchStopJobRunSuccessfulSubmission),
    ),
    Errors: Schema_optionalKey(Schema_Array(BatchStopJobRunError)),
  }),
);

export type BatchStopJobRunResponse = typeof BatchStopJobRunResponse.Type;

export const BatchUpdatePartitionResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Errors: Schema_optionalKey(
        Schema_Array(BatchUpdatePartitionFailureEntry),
      ),
    }),
);

export type BatchUpdatePartitionResponse =
  typeof BatchUpdatePartitionResponse.Type;

export const CreateIntegrationTablePropertiesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ResourceArn: String512,
      TableName: String128,
      SourceTableConfig: Schema_optionalKey(SourceTableConfig),
      TargetTableConfig: Schema_optionalKey(TargetTableConfig),
    }),
  );

export type CreateIntegrationTablePropertiesRequest =
  typeof CreateIntegrationTablePropertiesRequest.Type;

export const GetIntegrationTablePropertiesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ResourceArn: Schema_optionalKey(String512),
      TableName: Schema_optionalKey(String128),
      SourceTableConfig: Schema_optionalKey(SourceTableConfig),
      TargetTableConfig: Schema_optionalKey(TargetTableConfig),
    }),
  );

export type GetIntegrationTablePropertiesResponse =
  typeof GetIntegrationTablePropertiesResponse.Type;

export const UpdateIntegrationTablePropertiesRequest =
  CreateIntegrationTablePropertiesRequest;

export type UpdateIntegrationTablePropertiesRequest =
  typeof UpdateIntegrationTablePropertiesRequest.Type;

export const ListIntegrationResourcePropertiesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      IntegrationResourcePropertyList: Schema_optionalKey(
        Schema_Array(IntegrationResourceProperty),
      ),
      Marker: Schema_optionalKey(String4096),
    }),
  );

export type ListIntegrationResourcePropertiesResponse =
  typeof ListIntegrationResourcePropertiesResponse.Type;

export const PutAssetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AssetTypeId: AssetTypeId,
    Identifier: AssetId,
    Name: Schema_String,
    Description: Schema_optionalKey(Schema_String),
    Forms: AssetFormMap,
    ClientToken: Schema_optionalKey(HashString),
  }),
);

export type PutAssetRequest = typeof PutAssetRequest.Type;

export const PutAssetResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: AssetId,
    Name: Schema_String,
    Description: Schema_optionalKey(Schema_String),
    CreatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Forms: Schema_optionalKey(AssetFormMap),
  }),
);

export type PutAssetResponse = typeof PutAssetResponse.Type;

export const GetAssetOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: AssetId,
    Name: Schema_optionalKey(Schema_String),
    Description: Schema_optionalKey(Schema_String),
    CreatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    UpdatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    AssetTypeId: AssetTypeId,
    GlossaryTerms: Schema_optionalKey(
      Schema_Array(Schema_String).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
    ),
    Forms: Schema_optionalKey(AssetFormMap),
    Attachments: Schema_optionalKey(AssetFormMap),
    IterableForms: Schema_optionalKey(IterableFormMap),
  }),
);

export type GetAssetOutput = typeof GetAssetOutput.Type;

export const GetAssetTypeResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(AssetTypeId),
    Name: Schema_optionalKey(AssetTypeName),
    Forms: Schema_optionalKey(AssetTypeFormsMap),
  }),
);

export type GetAssetTypeResponse = typeof GetAssetTypeResponse.Type;

export const PutAssetTypeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: AssetTypeName,
    Forms: AssetTypeFormsMap,
    ClientToken: Schema_optionalKey(HashString),
  }),
);

export type PutAssetTypeRequest = typeof PutAssetTypeRequest.Type;

export const PutAssetTypeResponse = GetAssetTypeResponse;

export type PutAssetTypeResponse = typeof PutAssetTypeResponse.Type;

export const ListDataQualityStatisticAnnotationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Annotations: Schema_optionalKey(Schema_Array(StatisticAnnotation)),
      NextToken: Schema_optionalKey(Schema_String),
    }),
  );

export type ListDataQualityStatisticAnnotationsResponse =
  typeof ListDataQualityStatisticAnnotationsResponse.Type;

export const ListDataQualityStatisticsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Statistics: Schema_optionalKey(Schema_Array(StatisticSummary)),
      NextToken: Schema_optionalKey(Schema_String),
    }),
  );

export type ListDataQualityStatisticsResponse =
  typeof ListDataQualityStatisticsResponse.Type;

export const BatchGetBlueprintsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Blueprints: Schema_optionalKey(Schema_Array(Blueprint)),
    MissingBlueprints: Schema_optionalKey(
      Schema_Array(OrchestrationNameString),
    ),
  }),
);

export type BatchGetBlueprintsResponse = typeof BatchGetBlueprintsResponse.Type;

export const GetBlueprintResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Blueprint: Schema_optionalKey(Blueprint),
  }),
);

export type GetBlueprintResponse = typeof GetBlueprintResponse.Type;

export const UpdateMLTransformRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TransformId: HashString,
    Name: Schema_optionalKey(NameString),
    Description: Schema_optionalKey(DescriptionString),
    Parameters: Schema_optionalKey(TransformParameters),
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
  }),
);

export type UpdateMLTransformRequest = typeof UpdateMLTransformRequest.Type;

export const GetClassifierResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Classifier: Schema_optionalKey(Classifier),
  }),
);

export type GetClassifierResponse = typeof GetClassifierResponse.Type;

export const GetClassifiersResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Classifiers: Schema_optionalKey(Schema_Array(Classifier)),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type GetClassifiersResponse = typeof GetClassifiersResponse.Type;

export const DescribeInboundIntegrationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InboundIntegrations: Schema_optionalKey(Schema_Array(InboundIntegration)),
      Marker: Schema_optionalKey(String128),
    }),
  );

export type DescribeInboundIntegrationsResponse =
  typeof DescribeInboundIntegrationsResponse.Type;

export const DescribeIntegrationsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Integrations: Schema_optionalKey(Schema_Array(Integration)),
      Marker: Schema_optionalKey(String128),
    }),
);

export type DescribeIntegrationsResponse =
  typeof DescribeIntegrationsResponse.Type;

export const CreateSessionResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Session: Schema_optionalKey(Session),
  }),
);

export type CreateSessionResponse = typeof CreateSessionResponse.Type;

export const GetSessionResponse = CreateSessionResponse;

export type GetSessionResponse = typeof GetSessionResponse.Type;

export const ListSessionsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Ids: Schema_optionalKey(Schema_Array(NameString)),
    Sessions: Schema_optionalKey(Schema_Array(Session)),
    NextToken: Schema_optionalKey(OrchestrationToken),
  }),
);

export type ListSessionsResponse = typeof ListSessionsResponse.Type;

export const GetMLTransformsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(Schema_String),
    MaxResults: Schema_optionalKey(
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
    Filter: Schema_optionalKey(TransformFilterCriteria),
    Sort: Schema_optionalKey(TransformSortCriteria),
  }),
);

export type GetMLTransformsRequest = typeof GetMLTransformsRequest.Type;

export const ListMLTransformsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(Schema_String),
    MaxResults: Schema_optionalKey(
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
    Filter: Schema_optionalKey(TransformFilterCriteria),
    Sort: Schema_optionalKey(TransformSortCriteria),
    Tags: Schema_optionalKey(TagsMap),
  }),
);

export type ListMLTransformsRequest = typeof ListMLTransformsRequest.Type;

export const ListConnectionTypesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ConnectionTypes: Schema_optionalKey(Schema_Array(ConnectionTypeBrief)),
      NextToken: Schema_optionalKey(NextToken),
    }),
);

export type ListConnectionTypesResponse =
  typeof ListConnectionTypesResponse.Type;

export const BatchGetPartitionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CatalogId: Schema_optionalKey(CatalogIdString),
    DatabaseName: NameString,
    TableName: NameString,
    PartitionsToGet: Schema_Array(PartitionValueList).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(1000),
    ),
    AuditContext: Schema_optionalKey(AuditContext),
    QuerySessionContext: Schema_optionalKey(QuerySessionContext),
  }),
);

export type BatchGetPartitionRequest = typeof BatchGetPartitionRequest.Type;

export const GetUnfilteredPartitionMetadataRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Region: Schema_optionalKey(ValueString),
      CatalogId: CatalogIdString,
      DatabaseName: NameString,
      TableName: NameString,
      PartitionValues: Schema_Array(ValueString),
      AuditContext: Schema_optionalKey(AuditContext),
      SupportedPermissionTypes: Schema_Array(PermissionType).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(255),
      ),
      QuerySessionContext: Schema_optionalKey(QuerySessionContext),
    }),
  );

export type GetUnfilteredPartitionMetadataRequest =
  typeof GetUnfilteredPartitionMetadataRequest.Type;

export const GetUnfilteredPartitionsMetadataRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Region: Schema_optionalKey(ValueString),
      CatalogId: CatalogIdString,
      DatabaseName: NameString,
      TableName: NameString,
      Expression: Schema_optionalKey(PredicateString),
      AuditContext: Schema_optionalKey(AuditContext),
      SupportedPermissionTypes: Schema_Array(PermissionType).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(255),
      ),
      NextToken: Schema_optionalKey(Schema_String),
      Segment: Schema_optionalKey(Segment),
      MaxResults: Schema_optionalKey(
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
      QuerySessionContext: Schema_optionalKey(QuerySessionContext),
    }),
  );

export type GetUnfilteredPartitionsMetadataRequest =
  typeof GetUnfilteredPartitionsMetadataRequest.Type;

export const GetUnfilteredTableMetadataRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Region: Schema_optionalKey(ValueString),
      CatalogId: CatalogIdString,
      DatabaseName: NameString,
      Name: NameString,
      AuditContext: Schema_optionalKey(AuditContext),
      SupportedPermissionTypes: Schema_Array(PermissionType).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(255),
      ),
      ParentResourceArn: Schema_optionalKey(ArnString),
      RootResourceArn: Schema_optionalKey(ArnString),
      SupportedDialect: Schema_optionalKey(SupportedDialect),
      Permissions: Schema_optionalKey(Schema_Array(Permission)),
      QuerySessionContext: Schema_optionalKey(QuerySessionContext),
    }),
  );

export type GetUnfilteredTableMetadataRequest =
  typeof GetUnfilteredTableMetadataRequest.Type;

export const CreateCrawlerRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: NameString,
    Role: Schema_String,
    DatabaseName: Schema_optionalKey(Schema_String),
    Description: Schema_optionalKey(DescriptionString),
    Targets: CrawlerTargets,
    Schedule: Schema_optionalKey(Schema_String),
    Classifiers: Schema_optionalKey(Schema_Array(NameString)),
    TablePrefix: Schema_optionalKey(TablePrefix),
    SchemaChangePolicy: Schema_optionalKey(SchemaChangePolicy),
    RecrawlPolicy: Schema_optionalKey(RecrawlPolicy),
    LineageConfiguration: Schema_optionalKey(LineageConfiguration),
    LakeFormationConfiguration: Schema_optionalKey(LakeFormationConfiguration),
    Configuration: Schema_optionalKey(Schema_String),
    CrawlerSecurityConfiguration: Schema_optionalKey(
      CrawlerSecurityConfiguration,
    ),
    Tags: Schema_optionalKey(TagsMap),
    CatalogId: Schema_optionalKey(CatalogIdString),
  }),
);

export type CreateCrawlerRequest = typeof CreateCrawlerRequest.Type;

export const UpdateCrawlerRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: NameString,
    Role: Schema_optionalKey(Schema_String),
    DatabaseName: Schema_optionalKey(Schema_String),
    Description: Schema_optionalKey(DescriptionStringRemovable),
    Targets: Schema_optionalKey(CrawlerTargets),
    Schedule: Schema_optionalKey(Schema_String),
    Classifiers: Schema_optionalKey(Schema_Array(NameString)),
    TablePrefix: Schema_optionalKey(TablePrefix),
    SchemaChangePolicy: Schema_optionalKey(SchemaChangePolicy),
    RecrawlPolicy: Schema_optionalKey(RecrawlPolicy),
    LineageConfiguration: Schema_optionalKey(LineageConfiguration),
    LakeFormationConfiguration: Schema_optionalKey(LakeFormationConfiguration),
    Configuration: Schema_optionalKey(Schema_String),
    CrawlerSecurityConfiguration: Schema_optionalKey(
      CrawlerSecurityConfiguration,
    ),
    CatalogId: Schema_optionalKey(CatalogIdString),
  }),
);

export type UpdateCrawlerRequest = typeof UpdateCrawlerRequest.Type;

export const CreateMLTransformRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: NameString,
    Description: Schema_optionalKey(DescriptionString),
    InputRecordTables: Schema_Array(GlueTable).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(10),
    ),
    Parameters: TransformParameters,
    Role: Schema_String,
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
    Tags: Schema_optionalKey(TagsMap),
    TransformEncryption: Schema_optionalKey(TransformEncryption),
  }),
);

export type CreateMLTransformRequest = typeof CreateMLTransformRequest.Type;

export const CreateSecurityConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: NameString,
      EncryptionConfiguration: EncryptionConfiguration,
    }),
  );

export type CreateSecurityConfigurationRequest =
  typeof CreateSecurityConfigurationRequest.Type;

export const CreateTriggerRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: NameString,
    WorkflowName: Schema_optionalKey(NameString),
    Type: TriggerType,
    Schedule: Schema_optionalKey(Schema_String),
    Predicate: Schema_optionalKey(Predicate),
    Actions: Schema_Array(Action),
    Description: Schema_optionalKey(DescriptionString),
    StartOnCreation: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    Tags: Schema_optionalKey(TagsMap),
    EventBatchingCondition: Schema_optionalKey(EventBatchingCondition),
  }),
);

export type CreateTriggerRequest = typeof CreateTriggerRequest.Type;

export const CreateUserDefinedFunctionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CatalogId: Schema_optionalKey(CatalogIdString),
      DatabaseName: NameString,
      FunctionInput: UserDefinedFunctionInput,
    }),
  );

export type CreateUserDefinedFunctionRequest =
  typeof CreateUserDefinedFunctionRequest.Type;

export const UpdateUserDefinedFunctionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CatalogId: Schema_optionalKey(CatalogIdString),
      DatabaseName: NameString,
      FunctionName: NameString,
      FunctionInput: UserDefinedFunctionInput,
    }),
  );

export type UpdateUserDefinedFunctionRequest =
  typeof UpdateUserDefinedFunctionRequest.Type;

export const GetUserDefinedFunctionResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      UserDefinedFunction: Schema_optionalKey(UserDefinedFunction),
    }),
);

export type GetUserDefinedFunctionResponse =
  typeof GetUserDefinedFunctionResponse.Type;

export const GetUserDefinedFunctionsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      UserDefinedFunctions: Schema_optionalKey(
        Schema_Array(UserDefinedFunction),
      ),
      NextToken: Schema_optionalKey(Schema_String),
    }),
);

export type GetUserDefinedFunctionsResponse =
  typeof GetUserDefinedFunctionsResponse.Type;

export const GetColumnStatisticsTaskSettingsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ColumnStatisticsTaskSettings: Schema_optionalKey(
        ColumnStatisticsTaskSettings,
      ),
    }),
  );

export type GetColumnStatisticsTaskSettingsResponse =
  typeof GetColumnStatisticsTaskSettingsResponse.Type;

export const GetDataCatalogEncryptionSettingsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DataCatalogEncryptionSettings: Schema_optionalKey(
        DataCatalogEncryptionSettings,
      ),
    }),
  );

export type GetDataCatalogEncryptionSettingsResponse =
  typeof GetDataCatalogEncryptionSettingsResponse.Type;

export const PutDataCatalogEncryptionSettingsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CatalogId: Schema_optionalKey(CatalogIdString),
      DataCatalogEncryptionSettings: DataCatalogEncryptionSettings,
    }),
  );

export type PutDataCatalogEncryptionSettingsRequest =
  typeof PutDataCatalogEncryptionSettingsRequest.Type;

export const GetStatementResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Statement: Schema_optionalKey(Statement),
  }),
);

export type GetStatementResponse = typeof GetStatementResponse.Type;

export const ListStatementsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Statements: Schema_optionalKey(Schema_Array(Statement)),
    NextToken: Schema_optionalKey(OrchestrationToken),
  }),
);

export type ListStatementsResponse = typeof ListStatementsResponse.Type;

export const ListTableOptimizerRunsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CatalogId: Schema_optionalKey(CatalogIdString),
      DatabaseName: Schema_optionalKey(NameString),
      TableName: Schema_optionalKey(NameString),
      NextToken: Schema_optionalKey(Schema_String),
      TableOptimizerRuns: Schema_optionalKey(Schema_Array(TableOptimizerRun)),
    }),
);

export type ListTableOptimizerRunsResponse =
  typeof ListTableOptimizerRunsResponse.Type;

export const GetMLTaskRunsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TaskRuns: Schema_optionalKey(Schema_Array(TaskRun)),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type GetMLTaskRunsResponse = typeof GetMLTaskRunsResponse.Type;

export const PublishDataQualityResultV2Request =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Dimensions: PublishDataQualityResultDimensions,
      Tags: Schema_optionalKey(PublishDataQualityResultTags),
      ExecutionStartedOn: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      ExecutionCompletedOn: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Score: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(1).annotate({
          expected: "a value less than or equal to 1",
        }),
      ),
      RuleResults: Schema_Array(DataQualityRuleResult).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(2000),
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
      Statistics: Schema_optionalKey(Schema_Array(StatisticSummary)),
      RunConfiguration: Schema_optionalKey(DataQualityConfigurationV2),
      ClientToken: Schema_optionalKey(ClientTokenString),
      EvaluationContext: NameString,
      Descriptors: Schema_optionalKey(PublishDataQualityResultDescriptors),
      RulesetName: Schema_optionalKey(HashString),
      DataQualitySecurityConfiguration: Schema_optionalKey(NameString),
      Telemetry: Schema_optionalKey(DataQualityTelemetry),
    }),
  );

export type PublishDataQualityResultV2Request =
  typeof PublishDataQualityResultV2Request.Type;

export const GetMLTransformResponse = /* @__PURE__ */ initializeSchema(() =>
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
  }),
);

export type GetMLTransformResponse = typeof GetMLTransformResponse.Type;

export const GetDataQualityResultResponse = /* @__PURE__ */ initializeSchema(
  () =>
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
    }),
);

export type GetDataQualityResultResponse =
  typeof GetDataQualityResultResponse.Type;

export const GetDataQualityResultV2Response = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ResultId: Schema_optionalKey(HashString),
      DataSource: Schema_optionalKey(DataSource),
      ProfileId: Schema_optionalKey(HashString),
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
    }),
);

export type GetDataQualityResultV2Response =
  typeof GetDataQualityResultV2Response.Type;

export const GetDataQualityRuleRecommendationRunResponse =
  /* @__PURE__ */ initializeSchema(() =>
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
      RecommendedRuleset: Schema_optionalKey(DataQualityRulesetString),
      CreatedRulesetName: Schema_optionalKey(NameString),
      DataQualitySecurityConfiguration: Schema_optionalKey(NameString),
      AdditionalRunOptions: Schema_optionalKey(
        DataQualityRuleRecommendationRunAdditionalRunOptions,
      ),
      RecommendationMode: Schema_optionalKey(RecommendationMode),
    }),
  );

export type GetDataQualityRuleRecommendationRunResponse =
  typeof GetDataQualityRuleRecommendationRunResponse.Type;

export const StartDataQualityRuleRecommendationRunRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DataSource: DataSource,
      Role: Schema_String,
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
      CreatedRulesetName: Schema_optionalKey(NameString),
      DataQualitySecurityConfiguration: Schema_optionalKey(NameString),
      ClientToken: Schema_optionalKey(HashString),
      AdditionalRunOptions: Schema_optionalKey(
        DataQualityRuleRecommendationRunAdditionalRunOptions,
      ),
      RecommendationMode: Schema_optionalKey(RecommendationMode),
    }),
  );

export type StartDataQualityRuleRecommendationRunRequest =
  typeof StartDataQualityRuleRecommendationRunRequest.Type;

export const ListIntegrationTablePropertiesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      IntegrationTablePropertiesList: Schema_optionalKey(
        Schema_Array(IntegrationTableProperties),
      ),
      Marker: Schema_optionalKey(String4096),
    }),
  );

export type ListIntegrationTablePropertiesResponse =
  typeof ListIntegrationTablePropertiesResponse.Type;

export const GetPartitionIndexesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PartitionIndexDescriptorList: Schema_optionalKey(
        Schema_Array(PartitionIndexDescriptor),
      ),
      NextToken: Schema_optionalKey(Schema_String),
    }),
);

export type GetPartitionIndexesResponse =
  typeof GetPartitionIndexesResponse.Type;

export const BatchGetIterableFormsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Items: Schema_optionalKey(Schema_Array(IterableFormItem)),
      Errors: Schema_optionalKey(Schema_Array(ItemError)),
    }),
);

export type BatchGetIterableFormsResponse =
  typeof BatchGetIterableFormsResponse.Type;

export const QuerySchemaVersionMetadataResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MetadataInfoMap: Schema_optionalKey(MetadataInfoMap),
      SchemaVersionId: Schema_optionalKey(SchemaVersionIdString),
      NextToken: Schema_optionalKey(Schema_String),
    }),
  );

export type QuerySchemaVersionMetadataResponse =
  typeof QuerySchemaVersionMetadataResponse.Type;

export const CreateTableOptimizerRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CatalogId: CatalogIdString,
      DatabaseName: NameString,
      TableName: NameString,
      Type: TableOptimizerType,
      TableOptimizerConfiguration: TableOptimizerConfiguration,
    }),
);

export type CreateTableOptimizerRequest =
  typeof CreateTableOptimizerRequest.Type;

export const UpdateTableOptimizerRequest = CreateTableOptimizerRequest;

export type UpdateTableOptimizerRequest =
  typeof UpdateTableOptimizerRequest.Type;

export const BatchGetCrawlersResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Crawlers: Schema_optionalKey(Schema_Array(Crawler)),
    CrawlersNotFound: Schema_optionalKey(
      Schema_Array(NameString).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100),
      ),
    ),
  }),
);

export type BatchGetCrawlersResponse = typeof BatchGetCrawlersResponse.Type;

export const GetCrawlerResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Crawler: Schema_optionalKey(Crawler),
  }),
);

export type GetCrawlerResponse = typeof GetCrawlerResponse.Type;

export const GetCrawlersResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Crawlers: Schema_optionalKey(Schema_Array(Crawler)),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type GetCrawlersResponse = typeof GetCrawlersResponse.Type;

export const GetSecurityConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SecurityConfiguration: Schema_optionalKey(SecurityConfiguration),
    }),
  );

export type GetSecurityConfigurationResponse =
  typeof GetSecurityConfigurationResponse.Type;

export const GetSecurityConfigurationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SecurityConfigurations: Schema_optionalKey(
        Schema_Array(SecurityConfiguration),
      ),
      NextToken: Schema_optionalKey(Schema_String),
    }),
  );

export type GetSecurityConfigurationsResponse =
  typeof GetSecurityConfigurationsResponse.Type;

export const BatchGetTriggersResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Triggers: Schema_optionalKey(Schema_Array(Trigger)),
    TriggersNotFound: Schema_optionalKey(Schema_Array(NameString)),
  }),
);

export type BatchGetTriggersResponse = typeof BatchGetTriggersResponse.Type;

export const GetTriggerResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Trigger: Schema_optionalKey(Trigger),
  }),
);

export type GetTriggerResponse = typeof GetTriggerResponse.Type;

export const GetTriggersResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Triggers: Schema_optionalKey(Schema_Array(Trigger)),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type GetTriggersResponse = typeof GetTriggersResponse.Type;

export const UpdateTriggerResponse = GetTriggerResponse;

export type UpdateTriggerResponse = typeof UpdateTriggerResponse.Type;

export const UpdateTriggerRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: NameString,
    TriggerUpdate: TriggerUpdate,
  }),
);

export type UpdateTriggerRequest = typeof UpdateTriggerRequest.Type;

export const CreateDatabaseRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CatalogId: Schema_optionalKey(CatalogIdString),
    DatabaseInput: DatabaseInput,
    Tags: Schema_optionalKey(TagsMap),
  }),
);

export type CreateDatabaseRequest = typeof CreateDatabaseRequest.Type;

export const UpdateDatabaseRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CatalogId: Schema_optionalKey(CatalogIdString),
    Name: NameString,
    DatabaseInput: DatabaseInput,
  }),
);

export type UpdateDatabaseRequest = typeof UpdateDatabaseRequest.Type;

export const GetDatabaseResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Database: Schema_optionalKey(Database),
  }),
);

export type GetDatabaseResponse = typeof GetDatabaseResponse.Type;

export const GetDatabasesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DatabaseList: Schema_Array(Database),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type GetDatabasesResponse = typeof GetDatabasesResponse.Type;

export const CreateUsageProfileRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: NameString,
    Description: Schema_optionalKey(DescriptionString),
    Configuration: ProfileConfiguration,
    Tags: Schema_optionalKey(TagsMap),
  }),
);

export type CreateUsageProfileRequest = typeof CreateUsageProfileRequest.Type;

export const GetUsageProfileResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(NameString),
    Description: Schema_optionalKey(DescriptionString),
    Configuration: Schema_optionalKey(ProfileConfiguration),
    CreatedOn: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedOn: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type GetUsageProfileResponse = typeof GetUsageProfileResponse.Type;

export const UpdateUsageProfileRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: NameString,
    Description: Schema_optionalKey(DescriptionString),
    Configuration: ProfileConfiguration,
  }),
);

export type UpdateUsageProfileRequest = typeof UpdateUsageProfileRequest.Type;

export const GetColumnStatisticsForPartitionResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ColumnStatisticsList: Schema_optionalKey(Schema_Array(ColumnStatistics)),
      Errors: Schema_optionalKey(Schema_Array(ColumnError)),
    }),
  );

export type GetColumnStatisticsForPartitionResponse =
  typeof GetColumnStatisticsForPartitionResponse.Type;

export const GetColumnStatisticsForTableResponse =
  GetColumnStatisticsForPartitionResponse;

export type GetColumnStatisticsForTableResponse =
  typeof GetColumnStatisticsForTableResponse.Type;

export const UpdateColumnStatisticsForPartitionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CatalogId: Schema_optionalKey(CatalogIdString),
      DatabaseName: NameString,
      TableName: NameString,
      PartitionValues: Schema_Array(ValueString),
      ColumnStatisticsList: Schema_Array(ColumnStatistics).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(25),
      ),
    }),
  );

export type UpdateColumnStatisticsForPartitionRequest =
  typeof UpdateColumnStatisticsForPartitionRequest.Type;

export const UpdateColumnStatisticsForTableRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CatalogId: Schema_optionalKey(CatalogIdString),
      DatabaseName: NameString,
      TableName: NameString,
      ColumnStatisticsList: Schema_Array(ColumnStatistics).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(25),
      ),
    }),
  );

export type UpdateColumnStatisticsForTableRequest =
  typeof UpdateColumnStatisticsForTableRequest.Type;

export const SearchAssetsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SearchText: Schema_optionalKey(SearchText),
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
    NextToken: Schema_optionalKey(Schema_String),
    Sort: Schema_optionalKey(SearchSort),
    FilterClause: Schema_optionalKey(SearchFilterClause),
  }),
);

export type SearchAssetsInput = typeof SearchAssetsInput.Type;

export const GetMLTransformsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Transforms: Schema_Array(MLTransform),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type GetMLTransformsResponse = typeof GetMLTransformsResponse.Type;

export const BatchGetDataQualityResultResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Results: Schema_Array(DataQualityResult),
      ResultsNotFound: Schema_optionalKey(
        Schema_Array(HashString).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
        ),
      ),
    }),
  );

export type BatchGetDataQualityResultResponse =
  typeof BatchGetDataQualityResultResponse.Type;

export const BatchGetDataQualityResultV2Response =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Results: Schema_Array(DataQualityResultV2Item).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100),
      ),
      ResultsNotFound: Schema_optionalKey(
        Schema_Array(HashString).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
        ),
      ),
    }),
  );

export type BatchGetDataQualityResultV2Response =
  typeof BatchGetDataQualityResultV2Response.Type;

export const GetDataQualityRulesetEvaluationRunResponse =
  /* @__PURE__ */ initializeSchema(() =>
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
    }),
  );

export type GetDataQualityRulesetEvaluationRunResponse =
  typeof GetDataQualityRulesetEvaluationRunResponse.Type;

export const StartDataQualityRulesetEvaluationRunRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DataSource: DataSource,
      Role: Schema_String,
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
      ClientToken: Schema_optionalKey(HashString),
      AdditionalRunOptions: Schema_optionalKey(
        DataQualityEvaluationRunAdditionalRunOptions,
      ),
      RulesetNames: Schema_Array(NameString).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
      AdditionalDataSources: Schema_optionalKey(DataSourceMap),
    }),
  );

export type StartDataQualityRulesetEvaluationRunRequest =
  typeof StartDataQualityRulesetEvaluationRunRequest.Type;

export const ListDataQualityResultsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Filter: Schema_optionalKey(DataQualityResultFilterCriteria),
      NextToken: Schema_optionalKey(Schema_String),
      MaxResults: Schema_optionalKey(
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
    }),
);

export type ListDataQualityResultsRequest =
  typeof ListDataQualityResultsRequest.Type;

export const ListDataQualityResultsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Results: Schema_Array(DataQualityResultDescription),
      NextToken: Schema_optionalKey(Schema_String),
    }),
);

export type ListDataQualityResultsResponse =
  typeof ListDataQualityResultsResponse.Type;

export const ListDataQualityResultsV2Request = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Filter: Schema_optionalKey(DataQualityResultsV2FilterCriteria),
      NextToken: Schema_optionalKey(Schema_String),
      MaxResults: Schema_optionalKey(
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
    }),
);

export type ListDataQualityResultsV2Request =
  typeof ListDataQualityResultsV2Request.Type;

export const ListDataQualityResultsV2Response =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Results: Schema_Array(DataQualityResultsV2Description).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(1000),
      ),
      NextToken: Schema_optionalKey(Schema_String),
    }),
  );

export type ListDataQualityResultsV2Response =
  typeof ListDataQualityResultsV2Response.Type;

export const ListDataQualityRuleRecommendationRunsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Filter: Schema_optionalKey(DataQualityRuleRecommendationRunFilter),
      NextToken: Schema_optionalKey(Schema_String),
      MaxResults: Schema_optionalKey(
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
      Tags: Schema_optionalKey(TagsMap),
    }),
  );

export type ListDataQualityRuleRecommendationRunsRequest =
  typeof ListDataQualityRuleRecommendationRunsRequest.Type;

export const ListDataQualityRuleRecommendationRunsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Runs: Schema_optionalKey(
        Schema_Array(DataQualityRuleRecommendationRunDescription),
      ),
      NextToken: Schema_optionalKey(Schema_String),
    }),
  );

export type ListDataQualityRuleRecommendationRunsResponse =
  typeof ListDataQualityRuleRecommendationRunsResponse.Type;

export const ListDataQualityRulesetEvaluationRunsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Filter: Schema_optionalKey(DataQualityRulesetEvaluationRunFilter),
      NextToken: Schema_optionalKey(Schema_String),
      MaxResults: Schema_optionalKey(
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
    }),
  );

export type ListDataQualityRulesetEvaluationRunsRequest =
  typeof ListDataQualityRulesetEvaluationRunsRequest.Type;

export const ListDataQualityRulesetEvaluationRunsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Runs: Schema_optionalKey(
        Schema_Array(DataQualityRulesetEvaluationRunDescription),
      ),
      NextToken: Schema_optionalKey(Schema_String),
    }),
  );

export type ListDataQualityRulesetEvaluationRunsResponse =
  typeof ListDataQualityRulesetEvaluationRunsResponse.Type;

export const GetTableOptimizerResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CatalogId: Schema_optionalKey(CatalogIdString),
    DatabaseName: Schema_optionalKey(NameString),
    TableName: Schema_optionalKey(NameString),
    TableOptimizer: Schema_optionalKey(TableOptimizer),
  }),
);

export type GetTableOptimizerResponse = typeof GetTableOptimizerResponse.Type;

export const BatchCreatePartitionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CatalogId: Schema_optionalKey(CatalogIdString),
      DatabaseName: NameString,
      TableName: NameString,
      PartitionInputList: Schema_Array(PartitionInput).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100),
      ),
    }),
);

export type BatchCreatePartitionRequest =
  typeof BatchCreatePartitionRequest.Type;

export const CreatePartitionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CatalogId: Schema_optionalKey(CatalogIdString),
    DatabaseName: NameString,
    TableName: NameString,
    PartitionInput: PartitionInput,
  }),
);

export type CreatePartitionRequest = typeof CreatePartitionRequest.Type;

export const UpdatePartitionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CatalogId: Schema_optionalKey(CatalogIdString),
    DatabaseName: NameString,
    TableName: NameString,
    PartitionValueList: Schema_Array(ValueString).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(100),
    ),
    PartitionInput: PartitionInput,
  }),
);

export type UpdatePartitionRequest = typeof UpdatePartitionRequest.Type;

export const BatchGetPartitionResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Partitions: Schema_optionalKey(Schema_Array(Partition)),
    UnprocessedKeys: Schema_optionalKey(
      Schema_Array(PartitionValueList).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(1000),
      ),
    ),
  }),
);

export type BatchGetPartitionResponse = typeof BatchGetPartitionResponse.Type;

export const GetPartitionResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Partition: Schema_optionalKey(Partition),
  }),
);

export type GetPartitionResponse = typeof GetPartitionResponse.Type;

export const GetPartitionsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Partitions: Schema_optionalKey(Schema_Array(Partition)),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type GetPartitionsResponse = typeof GetPartitionsResponse.Type;

export const GetUnfilteredPartitionMetadataResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Partition: Schema_optionalKey(Partition),
      AuthorizedColumns: Schema_optionalKey(Schema_Array(NameString)),
      IsRegisteredWithLakeFormation: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
    }),
  );

export type GetUnfilteredPartitionMetadataResponse =
  typeof GetUnfilteredPartitionMetadataResponse.Type;

export const CreateCatalogRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: CatalogNameString,
    CatalogInput: CatalogInput,
    Tags: Schema_optionalKey(TagsMap),
  }),
);

export type CreateCatalogRequest = typeof CreateCatalogRequest.Type;

export const UpdateCatalogRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CatalogId: CatalogIdString,
    CatalogInput: CatalogInput,
  }),
);

export type UpdateCatalogRequest = typeof UpdateCatalogRequest.Type;

export const GetCatalogResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Catalog: Schema_optionalKey(Catalog),
  }),
);

export type GetCatalogResponse = typeof GetCatalogResponse.Type;

export const GetCatalogsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CatalogList: Schema_Array(Catalog),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type GetCatalogsResponse = typeof GetCatalogsResponse.Type;

export const UpdateColumnStatisticsForPartitionResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Errors: Schema_optionalKey(Schema_Array(ColumnStatisticsError)),
    }),
  );

export type UpdateColumnStatisticsForPartitionResponse =
  typeof UpdateColumnStatisticsForPartitionResponse.Type;

export const UpdateColumnStatisticsForTableResponse =
  UpdateColumnStatisticsForPartitionResponse;

export type UpdateColumnStatisticsForTableResponse =
  typeof UpdateColumnStatisticsForTableResponse.Type;

export const GetConnectionResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Connection: Schema_optionalKey(Connection),
  }),
);

export type GetConnectionResponse = typeof GetConnectionResponse.Type;

export const GetConnectionsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ConnectionList: Schema_optionalKey(Schema_Array(Connection)),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type GetConnectionsResponse = typeof GetConnectionsResponse.Type;

export const CreateConnectionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CatalogId: Schema_optionalKey(CatalogIdString),
    ConnectionInput: ConnectionInput,
    Tags: Schema_optionalKey(TagsMap),
  }),
);

export type CreateConnectionRequest = typeof CreateConnectionRequest.Type;

export const UpdateConnectionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CatalogId: Schema_optionalKey(CatalogIdString),
    Name: NameString,
    ConnectionInput: ConnectionInput,
  }),
);

export type UpdateConnectionRequest = typeof UpdateConnectionRequest.Type;

export const TestConnectionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ConnectionName: Schema_optionalKey(NameString),
    CatalogId: Schema_optionalKey(CatalogIdString),
    TestConnectionInput: Schema_optionalKey(TestConnectionInput),
  }),
);

export type TestConnectionRequest = typeof TestConnectionRequest.Type;

export const GetTableResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Table: Schema_optionalKey(Table),
  }),
);

export type GetTableResponse = typeof GetTableResponse.Type;

export const GetTablesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TableList: Schema_optionalKey(Schema_Array(Table)),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type GetTablesResponse = typeof GetTablesResponse.Type;

export const GetUnfilteredTableMetadataResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Table: Schema_optionalKey(Table),
      AuthorizedColumns: Schema_optionalKey(Schema_Array(NameString)),
      IsRegisteredWithLakeFormation: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      CellFilters: Schema_optionalKey(Schema_Array(ColumnRowFilter)),
      QueryAuthorizationId: Schema_optionalKey(HashString),
      IsMultiDialectView: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      IsMaterializedView: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      ResourceArn: Schema_optionalKey(ArnString),
      IsProtected: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      Permissions: Schema_optionalKey(Schema_Array(Permission)),
      RowFilter: Schema_optionalKey(PredicateString),
    }),
  );

export type GetUnfilteredTableMetadataResponse =
  typeof GetUnfilteredTableMetadataResponse.Type;

export const SearchTablesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(Schema_String),
    TableList: Schema_optionalKey(Schema_Array(Table)),
  }),
);

export type SearchTablesResponse = typeof SearchTablesResponse.Type;

export const BatchGetDataQualityRulesetEvaluationRunResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Runs: Schema_optionalKey(Schema_Array(DataQualityRulesetEvaluationRun)),
      RunsNotFound: Schema_optionalKey(
        Schema_Array(HashString).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
        ),
      ),
    }),
  );

export type BatchGetDataQualityRulesetEvaluationRunResponse =
  typeof BatchGetDataQualityRulesetEvaluationRunResponse.Type;

export const BatchGetTableOptimizerResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TableOptimizers: Schema_optionalKey(Schema_Array(BatchTableOptimizer)),
      Failures: Schema_optionalKey(Schema_Array(BatchGetTableOptimizerError)),
    }),
);

export type BatchGetTableOptimizerResponse =
  typeof BatchGetTableOptimizerResponse.Type;

export const BatchUpdatePartitionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CatalogId: Schema_optionalKey(CatalogIdString),
      DatabaseName: NameString,
      TableName: NameString,
      Entries: Schema_Array(BatchUpdatePartitionRequestEntry).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
      ),
    }),
);

export type BatchUpdatePartitionRequest =
  typeof BatchUpdatePartitionRequest.Type;

export const GetUnfilteredPartitionsMetadataResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      UnfilteredPartitions: Schema_optionalKey(
        Schema_Array(UnfilteredPartition),
      ),
      NextToken: Schema_optionalKey(Schema_String),
    }),
  );

export type GetUnfilteredPartitionsMetadataResponse =
  typeof GetUnfilteredPartitionsMetadataResponse.Type;

export const CreateTableRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CatalogId: Schema_optionalKey(CatalogIdString),
    DatabaseName: NameString,
    Name: Schema_optionalKey(NameString),
    TableInput: Schema_optionalKey(TableInput),
    PartitionIndexes: Schema_optionalKey(Schema_Array(PartitionIndex)),
    TransactionId: Schema_optionalKey(TransactionIdString),
    OpenTableFormatInput: Schema_optionalKey(OpenTableFormatInput),
  }),
);

export type CreateTableRequest = typeof CreateTableRequest.Type;

export const GetTableVersionResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TableVersion: Schema_optionalKey(TableVersion),
  }),
);

export type GetTableVersionResponse = typeof GetTableVersionResponse.Type;

export const GetTableVersionsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TableVersions: Schema_optionalKey(Schema_Array(TableVersion)),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type GetTableVersionsResponse = typeof GetTableVersionsResponse.Type;

export const UpdateTableRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CatalogId: Schema_optionalKey(CatalogIdString),
    DatabaseName: NameString,
    Name: Schema_optionalKey(NameString),
    TableInput: Schema_optionalKey(TableInput),
    SkipArchive: Schema_optionalKey(Schema_Boolean),
    TransactionId: Schema_optionalKey(TransactionIdString),
    VersionId: Schema_optionalKey(VersionString),
    ViewUpdateAction: Schema_optionalKey(ViewUpdateAction),
    Force: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
    UpdateOpenTableFormatInput: Schema_optionalKey(UpdateOpenTableFormatInput),
  }),
);

export type UpdateTableRequest = typeof UpdateTableRequest.Type;

export const CreateJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: NameString,
    JobMode: Schema_optionalKey(JobMode),
    JobRunQueuingEnabled: Schema_optionalKey(Schema_Boolean),
    Description: Schema_optionalKey(DescriptionString),
    LogUri: Schema_optionalKey(Schema_String),
    Role: Schema_String,
    ExecutionProperty: Schema_optionalKey(ExecutionProperty),
    Command: JobCommand,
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
    SecurityConfiguration: Schema_optionalKey(NameString),
    Tags: Schema_optionalKey(TagsMap),
    NotificationProperty: Schema_optionalKey(NotificationProperty),
    GlueVersion: Schema_optionalKey(GlueVersionString),
    NumberOfWorkers: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    WorkerType: Schema_optionalKey(WorkerType),
    CodeGenConfigurationNodes: Schema_optionalKey(CodeGenConfigurationNodes),
    ExecutionClass: Schema_optionalKey(ExecutionClass),
    SourceControlDetails: Schema_optionalKey(SourceControlDetails),
    MaintenanceWindow: Schema_optionalKey(MaintenanceWindow),
  }),
);

export type CreateJobRequest = typeof CreateJobRequest.Type;

export const GetWorkflowRunResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Run: Schema_optionalKey(WorkflowRun),
  }),
);

export type GetWorkflowRunResponse = typeof GetWorkflowRunResponse.Type;

export const GetWorkflowRunsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Runs: Schema_optionalKey(
      Schema_Array(WorkflowRun).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1000),
      ),
    ),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type GetWorkflowRunsResponse = typeof GetWorkflowRunsResponse.Type;

export const BatchGetJobsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Jobs: Schema_optionalKey(Schema_Array(Job)),
    JobsNotFound: Schema_optionalKey(Schema_Array(NameString)),
  }),
);

export type BatchGetJobsResponse = typeof BatchGetJobsResponse.Type;

export const GetJobResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Job: Schema_optionalKey(Job),
  }),
);

export type GetJobResponse = typeof GetJobResponse.Type;

export const GetJobsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Jobs: Schema_optionalKey(Schema_Array(Job)),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type GetJobsResponse = typeof GetJobsResponse.Type;

export const UpdateJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    JobName: NameString,
    JobUpdate: JobUpdate,
  }),
);

export type UpdateJobRequest = typeof UpdateJobRequest.Type;

export const BatchGetWorkflowsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Workflows: Schema_optionalKey(
      Schema_Array(Workflow).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(25),
      ),
    ),
    MissingWorkflows: Schema_optionalKey(
      Schema_Array(NameString).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(25),
      ),
    ),
  }),
);

export type BatchGetWorkflowsResponse = typeof BatchGetWorkflowsResponse.Type;

export const GetWorkflowResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Workflow: Schema_optionalKey(Workflow),
  }),
);

export type GetWorkflowResponse = typeof GetWorkflowResponse.Type;

export const DescribeConnectionTypeResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ConnectionType: Schema_optionalKey(NameString),
      Description: Schema_optionalKey(Description),
      Capabilities: Schema_optionalKey(Capabilities),
      ConnectionProperties: Schema_optionalKey(PropertiesMap),
      ConnectionOptions: Schema_optionalKey(PropertiesMap),
      AuthenticationConfiguration: Schema_optionalKey(AuthConfiguration),
      ComputeEnvironmentConfigurations: Schema_optionalKey(
        ComputeEnvironmentConfigurationMap,
      ),
      PhysicalConnectionRequirements: Schema_optionalKey(PropertiesMap),
      AthenaConnectionProperties: Schema_optionalKey(PropertiesMap),
      PythonConnectionProperties: Schema_optionalKey(PropertiesMap),
      SparkConnectionProperties: Schema_optionalKey(PropertiesMap),
      RestConfiguration: Schema_optionalKey(RestConfiguration),
    }),
);

export type DescribeConnectionTypeResponse =
  typeof DescribeConnectionTypeResponse.Type;

export const RegisterConnectionTypeRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ConnectionType: NameString,
      IntegrationType: IntegrationType,
      Description: Schema_optionalKey(Description),
      ConnectionProperties: ConnectionPropertiesConfiguration,
      ConnectorAuthenticationConfiguration:
        ConnectorAuthenticationConfiguration,
      RestConfiguration: RestConfiguration,
      Tags: Schema_optionalKey(TagsMap),
    }),
);

export type RegisterConnectionTypeRequest =
  typeof RegisterConnectionTypeRequest.Type;
